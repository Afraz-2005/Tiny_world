var Hd=Object.defineProperty;var Gd=(o,t,e)=>t in o?Hd(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var fi=(o,t,e)=>Gd(o,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const pc="180",co={ROTATE:0,DOLLY:1,PAN:2},oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vd=0,kc=1,Wd=2,Uu=1,mc=2,Ri=3,ls=0,yn=1,le=2,rs=0,ui=1,Re=2,Bc=3,Hc=4,Xd=5,ys=100,Yd=101,qd=102,$d=103,Zd=104,jd=200,Kd=201,Jd=202,Qd=203,gl=204,vl=205,t0=206,e0=207,n0=208,i0=209,s0=210,o0=211,r0=212,a0=213,l0=214,xl=0,wl=1,yl=2,mo=3,Ml=4,_l=5,bl=6,Sl=7,zu=0,c0=1,h0=2,as=0,u0=1,d0=2,f0=3,gc=4,p0=5,m0=6,g0=7,Fu=300,go=301,vo=302,Tl=303,El=304,ha=306,xo=1e3,_s=1001,Al=1002,Vn=1003,v0=1004,sr=1005,li=1006,wa=1007,ns=1008,yi=1009,Nu=1010,Ou=1011,Yo=1012,vc=1013,Ps=1014,vi=1015,er=1016,xc=1017,wc=1018,qo=1020,ku=35902,Bu=35899,Hu=1021,Gu=1022,ci=1023,$o=1026,Zo=1027,yc=1028,Mc=1029,Vu=1030,_c=1031,bc=1033,Wr=33776,Xr=33777,Yr=33778,qr=33779,Cl=35840,Pl=35841,Rl=35842,Ll=35843,Dl=36196,Il=37492,Ul=37496,zl=37808,Fl=37809,Nl=37810,Ol=37811,kl=37812,Bl=37813,Hl=37814,Gl=37815,Vl=37816,Wl=37817,Xl=37818,Yl=37819,ql=37820,$l=37821,Zl=36492,jl=36494,Kl=36495,Jl=36283,Ql=36284,tc=36285,ec=36286,x0=3200,nc=3201,Wu=0,w0=1,ts="",je="srgb",wo="srgb-linear",Jr="linear",Ie="srgb",ks=7680,Gc=519,y0=512,M0=513,_0=514,Xu=515,b0=516,S0=517,T0=518,E0=519,ic=35044,A0=35048,Vc="300 es",xi=2e3,Qr=2001;class Us{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$r=Math.PI/180,sc=180/Math.PI;function Fi(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[o&255]+pn[o>>8&255]+pn[o>>16&255]+pn[o>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ve(o,t,e){return Math.max(t,Math.min(e,o))}function C0(o,t){return(o%t+t)%t}function ya(o,t,e){return(1-e)*o+e*t}function gi(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ue(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const P0={DEG2RAD:$r};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],g=s[r+2],v=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*v,x=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const E=Math.sqrt(w),T=Math.atan2(E,m*x);p=Math.sin(p*T)/E,a=Math.sin(a*T)/E}const y=a*x;if(l=l*p+d*y,c=c*p+f*y,h=h*p+g*y,u=u*p+v*y,p===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-s*l,this._y=i*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(t=0,e=0,n=0){b.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ma.copy(this).projectOnVector(t),this.sub(Ma)}reflect(t){return this.sub(Ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ma=new b,Wc=new Pe;class me{constructor(t,e,n,i,s,r,a,l,c){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c)}set(t,e,n,i,s,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],x=i[1],w=i[4],y=i[7],E=i[2],T=i[5],C=i[8];return s[0]=r*v+a*x+l*E,s[3]=r*p+a*w+l*T,s[6]=r*m+a*y+l*C,s[1]=c*v+h*x+u*E,s[4]=c*p+h*w+u*T,s[7]=c*m+h*y+u*C,s[2]=d*v+f*x+g*E,s[5]=d*p+f*w+g*T,s[8]=d*m+f*y+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*s,f=c*s-r*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new me;function Yu(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function ta(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function R0(){const o=ta("canvas");return o.style.display="block",o}const Xc={};function jo(o){o in Xc||(Xc[o]=!0,console.warn(o))}function L0(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Yc=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){const o={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ie&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ie&&(i.r=ho(i.r),i.g=ho(i.g),i.b=ho(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ts?Jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return jo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return jo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[wo]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),o}const Ae=D0();function Ni(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Bs;class I0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=ta("canvas")),Bs.width=t.width,Bs.height=t.height;const i=Bs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ta("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ni(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let U0=0;class Sc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(ba(i[r].image)):s.push(ba(i[r]))}else s=ba(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ba(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?I0.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let z0=0;const Sa=new b;class Mn extends Us{constructor(t=Mn.DEFAULT_IMAGE,e=Mn.DEFAULT_MAPPING,n=_s,i=_s,s=li,r=ns,a=ci,l=yi,c=Mn.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Fi(),this.name="",this.source=new Sc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sa).x}get height(){return this.source.getSize(Sa).y}get depth(){return this.source.getSize(Sa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Fu;Mn.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,n=0,i=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,y=(f+1)/2,E=(m+1)/2,T=(h+d)/4,C=(u+v)/4,R=(g+p)/4;return w>y&&w>E?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=T/n,s=C/n):y>E?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=T/i,s=R/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=C/s,i=R/s),this.set(n,i,s,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class F0 extends Us{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Mn(i);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Sc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends F0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qu extends Mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class N0 extends Mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zs{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ei):ei.fromBufferAttribute(s,r),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ao),rr.subVectors(this.max,Ao),Hs.subVectors(t.a,Ao),Gs.subVectors(t.b,Ao),Vs.subVectors(t.c,Ao),Vi.subVectors(Gs,Hs),Wi.subVectors(Vs,Gs),ds.subVectors(Hs,Vs);let e=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-ds.z,ds.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,ds.z,0,-ds.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-ds.y,ds.x,0];return!Ta(e,Hs,Gs,Vs,rr)||(e=[1,0,0,0,1,0,0,0,1],!Ta(e,Hs,Gs,Vs,rr))?!1:(ar.crossVectors(Vi,Wi),e=[ar.x,ar.y,ar.z],Ta(e,Hs,Gs,Vs,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Si=[new b,new b,new b,new b,new b,new b,new b,new b],ei=new b,or=new zs,Hs=new b,Gs=new b,Vs=new b,Vi=new b,Wi=new b,ds=new b,Ao=new b,rr=new b,ar=new b,fs=new b;function Ta(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){fs.fromArray(o,s);const a=i.x*Math.abs(fs.x)+i.y*Math.abs(fs.y)+i.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const O0=new zs,Co=new b,Ea=new b;class Mi{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):O0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Co.subVectors(t,this.center);const e=Co.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Co,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Co.copy(t.center).add(Ea)),this.expandByPoint(Co.copy(t.center).sub(Ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ti=new b,Aa=new b,lr=new b,Xi=new b,Ca=new b,cr=new b,Pa=new b;class nr{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Aa.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(Aa);const s=t.distanceTo(e)*.5,r=-this.direction.dot(lr),a=Xi.dot(this.direction),l=-Xi.dot(lr),c=Xi.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Aa).addScaledVector(lr,d),f}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);const n=Ti.dot(this.direction),i=Ti.dot(Ti)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,i,s){Ca.subVectors(e,t),cr.subVectors(n,t),Pa.crossVectors(Ca,cr);let r=this.direction.dot(Pa),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Xi.subVectors(this.origin,t);const l=a*this.direction.dot(cr.crossVectors(Xi,cr));if(l<0)return null;const c=a*this.direction.dot(Ca.cross(Xi));if(c<0||l+c>r)return null;const h=-a*Xi.dot(Pa);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ce{constructor(t,e,n,i,s,r,a,l,c,h,u,d,f,g,v,p){Ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c,h,u,d,f,g,v,p)}set(t,e,n,i,s,r,a,l,c,h,u,d,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ws.setFromMatrixColumn(t,0).length(),s=1/Ws.setFromMatrixColumn(t,1).length(),r=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(k0,t,B0)}lookAt(t,e,n){const i=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Yi.crossVectors(n,Bn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Yi.crossVectors(n,Bn)),Yi.normalize(),hr.crossVectors(Bn,Yi),i[0]=Yi.x,i[4]=hr.x,i[8]=Bn.x,i[1]=Yi.y,i[5]=hr.y,i[9]=Bn.y,i[2]=Yi.z,i[6]=hr.z,i[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],w=n[7],y=n[11],E=n[15],T=i[0],C=i[4],R=i[8],M=i[12],_=i[1],L=i[5],F=i[9],N=i[13],X=i[2],W=i[6],$=i[10],K=i[14],k=i[3],ct=i[7],lt=i[11],ut=i[15];return s[0]=r*T+a*_+l*X+c*k,s[4]=r*C+a*L+l*W+c*ct,s[8]=r*R+a*F+l*$+c*lt,s[12]=r*M+a*N+l*K+c*ut,s[1]=h*T+u*_+d*X+f*k,s[5]=h*C+u*L+d*W+f*ct,s[9]=h*R+u*F+d*$+f*lt,s[13]=h*M+u*N+d*K+f*ut,s[2]=g*T+v*_+p*X+m*k,s[6]=g*C+v*L+p*W+m*ct,s[10]=g*R+v*F+p*$+m*lt,s[14]=g*M+v*N+p*K+m*ut,s[3]=x*T+w*_+y*X+E*k,s[7]=x*C+w*L+y*W+E*ct,s[11]=x*R+w*F+y*$+E*lt,s[15]=x*M+w*N+y*K+E*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+v*(+e*l*f-e*c*d+s*r*d-i*r*f+i*c*h-s*l*h)+p*(+e*c*u-e*a*f-s*r*u+n*r*f+s*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=u*p*c-v*d*c+v*l*f-a*p*f-u*l*m+a*d*m,w=g*d*c-h*p*c-g*l*f+r*p*f+h*l*m-r*d*m,y=h*v*c-g*u*c+g*a*f-r*v*f-h*a*m+r*u*m,E=g*u*l-h*v*l-g*a*d+r*v*d+h*a*p-r*u*p,T=e*x+n*w+i*y+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=x*C,t[1]=(v*d*s-u*p*s-v*i*f+n*p*f+u*i*m-n*d*m)*C,t[2]=(a*p*s-v*l*s+v*i*c-n*p*c-a*i*m+n*l*m)*C,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*C,t[4]=w*C,t[5]=(h*p*s-g*d*s+g*i*f-e*p*f-h*i*m+e*d*m)*C,t[6]=(g*l*s-r*p*s-g*i*c+e*p*c+r*i*m-e*l*m)*C,t[7]=(r*d*s-h*l*s+h*i*c-e*d*c-r*i*f+e*l*f)*C,t[8]=y*C,t[9]=(g*u*s-h*v*s-g*n*f+e*v*f+h*n*m-e*u*m)*C,t[10]=(r*v*s-g*a*s+g*n*c-e*v*c-r*n*m+e*a*m)*C,t[11]=(h*a*s-r*u*s-h*n*c+e*u*c+r*n*f-e*a*f)*C,t[12]=E*C,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*p+e*u*p)*C,t[14]=(g*a*i-r*v*i-g*n*l+e*v*l+r*n*p-e*a*p)*C,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,u=a+a,d=s*c,f=s*h,g=s*u,v=r*h,p=r*u,m=a*u,x=l*c,w=l*h,y=l*u,E=n.x,T=n.y,C=n.z;return i[0]=(1-(v+m))*E,i[1]=(f+y)*E,i[2]=(g-w)*E,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(d+m))*T,i[6]=(p+x)*T,i[7]=0,i[8]=(g+w)*C,i[9]=(p-x)*C,i[10]=(1-(d+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ws.set(i[0],i[1],i[2]).length();const r=Ws.set(i[4],i[5],i[6]).length(),a=Ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ni.copy(this);const c=1/s,h=1/r,u=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=xi,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,v;if(l)g=s/(r-s),v=r*s/(r-s);else if(a===xi)g=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===Qr)g=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=xi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,v;if(l)g=1/(r-s),v=r/(r-s);else if(a===xi)g=-2/(r-s),v=-(r+s)/(r-s);else if(a===Qr)g=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ws=new b,ni=new Ce,k0=new b(0,0,0),B0=new b(1,1,1),Yi=new b,hr=new b,Bn=new b,$c=new Ce,Zc=new Pe;class Rn{constructor(t=0,e=0,n=0,i=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Tc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let H0=0;const jc=new b,Xs=new Pe,Ei=new Ce,ur=new b,Po=new b,G0=new b,V0=new Pe,Kc=new b(1,0,0),Jc=new b(0,1,0),Qc=new b(0,0,1),th={type:"added"},W0={type:"removed"},Ys={type:"childadded",child:null},Ra={type:"childremoved",child:null};class ke extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new b,e=new Rn,n=new Pe,i=new b(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ce},normalMatrix:{value:new me}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Kc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(Qc,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(Qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ur.copy(t):ur.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Po,ur,this.up):Ei.lookAt(ur,Po,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),Xs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(th),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(W0),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(th),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,G0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,V0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ke.DEFAULT_UP=new b(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ii=new b,Ai=new b,La=new b,Ci=new b,qs=new b,$s=new b,eh=new b,Da=new b,Ia=new b,Ua=new b,za=new Fe,Fa=new Fe,Na=new Fe;class Kn{constructor(t=new b,e=new b,n=new b){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ii.subVectors(t,e),i.cross(ii);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ii.subVectors(i,e),Ai.subVectors(n,e),La.subVectors(t,e);const r=ii.dot(ii),a=ii.dot(Ai),l=ii.dot(La),c=Ai.dot(Ai),h=Ai.dot(La),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ci.x),l.addScaledVector(r,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return za.setScalar(0),Fa.setScalar(0),Na.setScalar(0),za.fromBufferAttribute(t,e),Fa.fromBufferAttribute(t,n),Na.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(za,s.x),r.addScaledVector(Fa,s.y),r.addScaledVector(Na,s.z),r}static isFrontFacing(t,e,n,i){return ii.subVectors(n,e),Ai.subVectors(t,e),ii.cross(Ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ii.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Kn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,a;qs.subVectors(i,n),$s.subVectors(s,n),Da.subVectors(t,n);const l=qs.dot(Da),c=$s.dot(Da);if(l<=0&&c<=0)return e.copy(n);Ia.subVectors(t,i);const h=qs.dot(Ia),u=$s.dot(Ia);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(qs,r);Ua.subVectors(t,s);const f=qs.dot(Ua),g=$s.dot(Ua);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector($s,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return eh.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(eh,a);const m=1/(p+v+d);return r=v*m,a=d*m,e.copy(n).addScaledVector(qs,r).addScaledVector($s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Oa(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class O{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ae.workingColorSpace){if(t=C0(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Oa(r,s,t+1/3),this.g=Oa(r,s,t),this.b=Oa(r,s,t-1/3)}return Ae.colorSpaceToWorking(this,i),this}setStyle(t,e=je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Ae.workingToColorSpace(mn.copy(this),t),Math.round(ve(mn.r*255,0,255))*65536+Math.round(ve(mn.g*255,0,255))*256+Math.round(ve(mn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(mn.copy(this),e);const n=mn.r,i=mn.g,s=mn.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=je){Ae.workingToColorSpace(mn.copy(this),t);const e=mn.r,n=mn.g,i=mn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(dr);const n=ya(qi.h,dr.h,e),i=ya(qi.s,dr.s,e),s=ya(qi.l,dr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new O;O.NAMES=$u;let X0=0;class cs extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=ui,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=vl,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new O(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ui&&(n.blending=this.blending),this.side!==ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gl&&(n.blendSrc=this.blendSrc),this.blendDst!==vl&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Me extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new O(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tn=new b,fr=new ft;let Y0=0;class ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ic&&(t.usage=this.usage),t}}class Zu extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ju extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ut extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let q0=0;const $n=new Ce,ka=new ke,Zs=new b,Hn=new zs,Ro=new zs,an=new b;class ae extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?ju:Zu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return ka.lookAt(t),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ut(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){const n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Hn.min,Ro.min),Hn.expandByPoint(an),an.addVectors(Hn.max,Ro.max),Hn.expandByPoint(an)):(Hn.expandByPoint(Ro.min),Hn.expandByPoint(Ro.max))}Hn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)an.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(an));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(t,c),an.add(Zs)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new b,l[R]=new b;const c=new b,h=new b,u=new b,d=new ft,f=new ft,g=new ft,v=new b,p=new b;function m(R,M,_){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[R].add(v),a[M].add(v),a[_].add(v),l[R].add(p),l[M].add(p),l[_].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,M=x.length;R<M;++R){const _=x[R],L=_.start,F=_.count;for(let N=L,X=L+F;N<X;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const w=new b,y=new b,E=new b,T=new b;function C(R){E.fromBufferAttribute(i,R),T.copy(E);const M=a[R];w.copy(M),w.sub(E.multiplyScalar(E.dot(M))).normalize(),y.crossVectors(T,M);const L=y.dot(l[R])<0?-1:1;r.setXYZW(R,w.x,w.y,w.z,L)}for(let R=0,M=x.length;R<M;++R){const _=x[R],L=_.start,F=_.count;for(let N=L,X=L+F;N<X;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new b,s=new b,r=new b,a=new b,l=new b,c=new b,h=new b,u=new b;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ae,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nh=new Ce,ps=new nr,pr=new Mi,ih=new b,mr=new b,gr=new b,vr=new b,Ba=new b,xr=new b,sh=new b,wr=new b;class U extends ke{constructor(t=new ae,e=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){xr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Ba.fromBufferAttribute(u,t),r?xr.addScaledVector(Ba,h):xr.addScaledVector(Ba.sub(e),h))}e.add(xr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(s),ps.copy(t.ray).recast(t.near),!(pr.containsPoint(ps.origin)===!1&&(ps.intersectSphere(pr,ih)===null||ps.origin.distanceToSquared(ih)>(t.far-t.near)**2))&&(nh.copy(s).invert(),ps.copy(t.ray).applyMatrix4(nh),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,E=w;y<E;y+=3){const T=a.getX(y),C=a.getX(y+1),R=a.getX(y+2);i=yr(this,m,t,n,c,h,u,T,C,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),w=a.getX(p+1),y=a.getX(p+2);i=yr(this,r,t,n,c,h,u,x,w,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,E=w;y<E;y+=3){const T=y,C=y+1,R=y+2;i=yr(this,m,t,n,c,h,u,T,C,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,w=p+1,y=p+2;i=yr(this,r,t,n,c,h,u,x,w,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function $0(o,t,e,n,i,s,r,a){let l;if(t.side===yn?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===ls,a),l===null)return null;wr.copy(a),wr.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(wr);return c<e.near||c>e.far?null:{distance:c,point:wr.clone(),object:o}}function yr(o,t,e,n,i,s,r,a,l,c){o.getVertexPosition(a,mr),o.getVertexPosition(l,gr),o.getVertexPosition(c,vr);const h=$0(o,t,e,n,mr,gr,vr,sh);if(h){const u=new b;Kn.getBarycoord(sh,mr,gr,vr,u),i&&(h.uv=Kn.getInterpolatedAttribute(i,a,l,c,u,new ft)),s&&(h.uv1=Kn.getInterpolatedAttribute(s,a,l,c,u,new ft)),r&&(h.normal=Kn.getInterpolatedAttribute(r,a,l,c,u,new b),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new b,materialIndex:0};Kn.getNormal(mr,gr,vr,d.normal),h.face=d,h.barycoord=u}return h}class _e extends ae{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function g(v,p,m,x,w,y,E,T,C,R,M){const _=y/C,L=E/R,F=y/2,N=E/2,X=T/2,W=C+1,$=R+1;let K=0,k=0;const ct=new b;for(let lt=0;lt<$;lt++){const ut=lt*L-N;for(let Bt=0;Bt<W;Bt++){const zt=Bt*_-F;ct[v]=zt*x,ct[p]=ut*w,ct[m]=X,c.push(ct.x,ct.y,ct.z),ct[v]=0,ct[p]=0,ct[m]=T>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Bt/C),u.push(1-lt/R),K+=1}}for(let lt=0;lt<R;lt++)for(let ut=0;ut<C;ut++){const Bt=d+ut+W*lt,zt=d+ut+W*(lt+1),St=d+(ut+1)+W*(lt+1),Rt=d+(ut+1)+W*lt;l.push(Bt,zt,Rt),l.push(zt,St,Rt),k+=6}a.addGroup(f,k,M),f+=k,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function yo(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function En(o){const t={};for(let e=0;e<o.length;e++){const n=yo(o[e]);for(const i in n)t[i]=n[i]}return t}function Z0(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function Ku(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const Ju={clone:yo,merge:En};var j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hn extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yo(t.uniforms),this.uniformsGroups=Z0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Qu extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $i=new b,oh=new ft,rh=new ft;class An extends Qu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sc*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,oh,rh),e.subVectors(rh,oh)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($r*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const js=-90,Ks=1;class J0 extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new An(js,Ks,t,e);i.layers=this.layers,this.add(i);const s=new An(js,Ks,t,e);s.layers=this.layers,this.add(s);const r=new An(js,Ks,t,e);r.layers=this.layers,this.add(r);const a=new An(js,Ks,t,e);a.layers=this.layers,this.add(a);const l=new An(js,Ks,t,e);l.layers=this.layers,this.add(l);const c=new An(js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class td extends Mn{constructor(t=[],e=go,n,i,s,r,a,l,c,h){super(t,e,n,i,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Q0 extends Rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new td(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _e(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:rs});s.uniforms.tEquirect.value=e;const r=new U(i,s),a=e.minFilter;return e.minFilter===ns&&(e.minFilter=li),new J0(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class et extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tf={type:"move"};class Ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new et;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class So{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new O(t),this.density=e}clone(){return new So(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ua extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ef{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Sn=new b;class ea{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ea(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ln extends cs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new O(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Js;const Lo=new b,Qs=new b,to=new b,eo=new ft,Do=new ft,ed=new Ce,Mr=new b,Io=new b,_r=new b,ah=new ft,Ga=new ft,lh=new ft;class vn extends ke{constructor(t=new Ln){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ef(e,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new ea(n,3,0,!1)),Js.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=Js,this.material=t,this.center=new ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),ed.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-to.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;br(Mr.set(-.5,-.5,0),to,r,Qs,i,s),br(Io.set(.5,-.5,0),to,r,Qs,i,s),br(_r.set(.5,.5,0),to,r,Qs,i,s),ah.set(0,0),Ga.set(1,0),lh.set(1,1);let a=t.ray.intersectTriangle(Mr,Io,_r,!1,Lo);if(a===null&&(br(Io.set(-.5,.5,0),to,r,Qs,i,s),Ga.set(0,1),a=t.ray.intersectTriangle(Mr,_r,Io,!1,Lo),a===null))return;const l=t.ray.origin.distanceTo(Lo);l<t.near||l>t.far||e.push({distance:l,point:Lo.clone(),uv:Kn.getInterpolation(Lo,Mr,Io,_r,ah,Ga,lh,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function br(o,t,e,n,i,s){eo.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(Do.x=s*eo.x-i*eo.y,Do.y=i*eo.x+s*eo.y):Do.copy(eo),o.copy(t),o.x+=Do.x,o.y+=Do.y,o.applyMatrix4(ed)}class nf extends Mn{constructor(t=null,e=1,n=1,i,s,r,a,l,c=Vn,h=Vn,u,d){super(null,r,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ch extends ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const no=new Ce,hh=new Ce,Sr=[],uh=new zs,sf=new Ce,Uo=new U,zo=new Mi;class es extends U{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ch(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),uh.copy(t.boundingBox).applyMatrix4(no),this.boundingBox.union(uh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),zo.copy(t.boundingSphere).applyMatrix4(no),this.boundingSphere.union(zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(n),t.ray.intersectsSphere(zo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,no),hh.multiplyMatrices(n,no),Uo.matrixWorld=hh,Uo.raycast(t,Sr);for(let r=0,a=Sr.length;r<a;r++){const l=Sr[r];l.instanceId=s,l.object=this,e.push(l)}Sr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ch(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new nf(new Float32Array(i*this.count),i,this.count,yc,vi));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Va=new b,of=new b,rf=new me;class Di{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Va.subVectors(n,e).cross(of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Va),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rf.getNormalMatrix(t),i=this.coplanarPoint(Va).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ms=new Mi,af=new ft(.5,.5),Tr=new b;class Ec{constructor(t=new Di,e=new Di,n=new Di,i=new Di,s=new Di,r=new Di){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi,n=!1){const i=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],p=s[10],m=s[11],x=s[12],w=s[13],y=s[14],E=s[15];if(i[0].setComponents(c-r,f-h,m-g,E-x).normalize(),i[1].setComponents(c+r,f+h,m+g,E+x).normalize(),i[2].setComponents(c+a,f+u,m+v,E+w).normalize(),i[3].setComponents(c-a,f-u,m-v,E-w).normalize(),n)i[4].setComponents(l,d,p,y).normalize(),i[5].setComponents(c-l,f-d,m-p,E-y).normalize();else if(i[4].setComponents(c-l,f-d,m-p,E-y).normalize(),e===xi)i[5].setComponents(c+l,f+d,m+p,E+y).normalize();else if(e===Qr)i[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);const e=af.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Tr.x=i.normal.x>0?t.max.x:t.min.x,Tr.y=i.normal.y>0?t.max.y:t.min.y,Tr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class na extends cs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new O(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ia=new b,sa=new b,dh=new Ce,Fo=new nr,Er=new Mi,Wa=new b,fh=new b;class nd extends ke{constructor(t=new ae,e=new na){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ia.fromBufferAttribute(e,i-1),sa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ia.distanceTo(sa);t.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(i),Er.radius+=s,t.ray.intersectsSphere(Er)===!1)return;dh.copy(i).invert(),Fo.copy(t.ray).applyMatrix4(dh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,p=g-1;v<p;v+=c){const m=h.getX(v),x=h.getX(v+1),w=Ar(this,t,Fo,l,m,x,v);w&&e.push(w)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(f),m=Ar(this,t,Fo,l,v,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,p=g-1;v<p;v+=c){const m=Ar(this,t,Fo,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=Ar(this,t,Fo,l,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ar(o,t,e,n,i,s,r){const a=o.geometry.attributes.position;if(ia.fromBufferAttribute(a,i),sa.fromBufferAttribute(a,s),e.distanceSqToSegment(ia,sa,Wa,fh)>n)return;Wa.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(Wa);if(!(c<t.near||c>t.far))return{distance:c,point:fh.clone().applyMatrix4(o.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:o}}const ph=new b,mh=new b;class id extends nd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)ph.fromBufferAttribute(e,i),mh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ph.distanceTo(mh);t.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uo extends cs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new O(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gh=new Ce,oc=new nr,Cr=new Mi,Pr=new b;class Oi extends ke{constructor(t=new ae,e=new uo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=s,t.ray.intersectsSphere(Cr)===!1)return;gh.copy(i).invert(),oc.copy(t.ray).applyMatrix4(gh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,v=f;g<v;g++){const p=c.getX(g);Pr.fromBufferAttribute(u,p),vh(Pr,p,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,v=f;g<v;g++)Pr.fromBufferAttribute(u,g),vh(Pr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function vh(o,t,e,n,i,s,r){const a=oc.distanceSqToPoint(o);if(a<e){const l=new b;oc.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class hs extends Mn{constructor(t,e,n,i,s,r,a,l,c){super(t,e,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sd extends Mn{constructor(t,e,n=Ps,i,s,r,a=Vn,l=Vn,c,h=$o,u=1){if(h!==$o&&h!==Zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class od extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class da extends ae{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const r=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+s,v=i+1,p=new b,m=new b;for(let x=0;x<=g;x++){let w=0,y=0,E=0,T=0;if(x<=n){const M=x/n,_=M*Math.PI/2;y=-h-t*Math.cos(_),E=t*Math.sin(_),T=-t*Math.cos(_),w=M*u}else if(x<=n+s){const M=(x-n)/s;y=-h+M*e,E=t,T=0,w=u+M*d}else{const M=(x-n-s)/n,_=M*Math.PI/2;y=h+t*Math.sin(_),E=t*Math.cos(_),T=t*Math.sin(_),w=u+d+M*u}const C=Math.max(0,Math.min(1,w/f));let R=0;x===0?R=.5/i:x===g&&(R=-.5/i);for(let M=0;M<=i;M++){const _=M/i,L=_*Math.PI*2,F=Math.sin(L),N=Math.cos(L);m.x=-E*N,m.y=y,m.z=E*F,a.push(m.x,m.y,m.z),p.set(-E*N,T,E*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(_+R,C)}if(x>0){const M=(x-1)*v;for(let _=0;_<i;_++){const L=M+_,F=M+_+1,N=x*v+_,X=x*v+_+1;r.push(L,F,N),r.push(F,X,N)}}}this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ln extends ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new b,h=new ft;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class It extends ae{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],p=n/2;let m=0;x(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function x(){const y=new b,E=new b;let T=0;const C=(e-t)/n;for(let R=0;R<=s;R++){const M=[],_=R/s,L=_*(e-t)+t;for(let F=0;F<=i;F++){const N=F/i,X=N*l+a,W=Math.sin(X),$=Math.cos(X);E.x=L*W,E.y=-_*n+p,E.z=L*$,u.push(E.x,E.y,E.z),y.set(W,C,$).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-_),M.push(g++)}v.push(M)}for(let R=0;R<i;R++)for(let M=0;M<s;M++){const _=v[M][R],L=v[M+1][R],F=v[M+1][R+1],N=v[M][R+1];(t>0||M!==0)&&(h.push(_,L,N),T+=3),(e>0||M!==s-1)&&(h.push(L,F,N),T+=3)}c.addGroup(m,T,0),m+=T}function w(y){const E=g,T=new ft,C=new b;let R=0;const M=y===!0?t:e,_=y===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,p*_,0),d.push(0,_,0),f.push(.5,.5),g++;const L=g;for(let F=0;F<=i;F++){const X=F/i*l+a,W=Math.cos(X),$=Math.sin(X);C.x=M*$,C.y=p*_,C.z=M*W,u.push(C.x,C.y,C.z),d.push(0,_,0),T.x=W*.5+.5,T.y=$*.5*_+.5,f.push(T.x,T.y),g++}for(let F=0;F<i;F++){const N=E+F,X=L+F;y===!0?h.push(X,X+1,N):h.push(X+1,X,N),R+=3}c.addGroup(m,R,y===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new It(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ge extends It{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ge(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ir extends ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];a(i),c(n),h(),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(s.slice(),3)),this.setAttribute("uv",new Ut(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const w=new b,y=new b,E=new b;for(let T=0;T<e.length;T+=3)f(e[T+0],w),f(e[T+1],y),f(e[T+2],E),l(w,y,E,x)}function l(x,w,y,E){const T=E+1,C=[];for(let R=0;R<=T;R++){C[R]=[];const M=x.clone().lerp(y,R/T),_=w.clone().lerp(y,R/T),L=T-R;for(let F=0;F<=L;F++)F===0&&R===T?C[R][F]=M:C[R][F]=M.clone().lerp(_,F/L)}for(let R=0;R<T;R++)for(let M=0;M<2*(T-R)-1;M++){const _=Math.floor(M/2);M%2===0?(d(C[R][_+1]),d(C[R+1][_]),d(C[R][_])):(d(C[R][_+1]),d(C[R+1][_+1]),d(C[R+1][_]))}}function c(x){const w=new b;for(let y=0;y<s.length;y+=3)w.x=s[y+0],w.y=s[y+1],w.z=s[y+2],w.normalize().multiplyScalar(x),s[y+0]=w.x,s[y+1]=w.y,s[y+2]=w.z}function h(){const x=new b;for(let w=0;w<s.length;w+=3){x.x=s[w+0],x.y=s[w+1],x.z=s[w+2];const y=p(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;r.push(y,1-E)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const w=r[x+0],y=r[x+2],E=r[x+4],T=Math.max(w,y,E),C=Math.min(w,y,E);T>.9&&C<.1&&(w<.2&&(r[x+0]+=1),y<.2&&(r[x+2]+=1),E<.2&&(r[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,w){const y=x*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function g(){const x=new b,w=new b,y=new b,E=new b,T=new ft,C=new ft,R=new ft;for(let M=0,_=0;M<s.length;M+=9,_+=6){x.set(s[M+0],s[M+1],s[M+2]),w.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),T.set(r[_+0],r[_+1]),C.set(r[_+2],r[_+3]),R.set(r[_+4],r[_+5]),E.copy(x).add(w).add(y).divideScalar(3);const L=p(E);v(T,_+0,x,L),v(C,_+2,w,L),v(R,_+4,y,L)}}function v(x,w,y,E){E<0&&x.x===1&&(r[w]=x.x-1),y.x===0&&y.z===0&&(r[w]=E/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ir(t.vertices,t.indices,t.radius,t.details)}}class is extends ir{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new is(t.radius,t.detail)}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new ft:new b);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new b,i=[],s=[],r=[],a=new b,l=new Ce;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new b)}s[0]=new b,r[0]=new b;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ve(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(ve(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ac extends bi{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class lf extends Ac{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Cc(){let o=0,t=0,e=0,n=0;function i(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){i(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let d=(r-s)/c-(a-s)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(s){const r=s*s,a=r*s;return o+t*s+e*r+n*a}}}const Rr=new b,Xa=new Cc,Ya=new Cc,qa=new Cc;class Pc extends bi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new b){const n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Rr.subVectors(i[0],i[1]).add(i[0]),c=Rr);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Rr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Rr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Xa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,p),Ya.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,p),qa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Xa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ya.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),qa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Xa.calc(l),Ya.calc(l),qa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new b().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function xh(o,t,e,n,i){const s=(n-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*o+e}function cf(o,t){const e=1-o;return e*e*t}function hf(o,t){return 2*(1-o)*o*t}function uf(o,t){return o*o*t}function Vo(o,t,e,n){return cf(o,t)+hf(o,e)+uf(o,n)}function df(o,t){const e=1-o;return e*e*e*t}function ff(o,t){const e=1-o;return 3*e*e*o*t}function pf(o,t){return 3*(1-o)*o*o*t}function mf(o,t){return o*o*o*t}function Wo(o,t,e,n,i){return df(o,t)+ff(o,e)+pf(o,n)+mf(o,i)}class rd extends bi{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Wo(t,i.x,s.x,r.x,a.x),Wo(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ad extends bi{constructor(t=new b,e=new b,n=new b,i=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new b){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Wo(t,i.x,s.x,r.x,a.x),Wo(t,i.y,s.y,r.y,a.y),Wo(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ld extends bi{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gf extends bi{constructor(t=new b,e=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new b){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new b){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cd extends bi{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Vo(t,i.x,s.x,r.x),Vo(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rc extends bi{constructor(t=new b,e=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new b){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Vo(t,i.x,s.x,r.x),Vo(t,i.y,s.y,r.y),Vo(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hd extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(xh(a,l.x,c.x,h.x,u.x),xh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ft().fromArray(i))}return this}}var oa=Object.freeze({__proto__:null,ArcCurve:lf,CatmullRomCurve3:Pc,CubicBezierCurve:rd,CubicBezierCurve3:ad,EllipseCurve:Ac,LineCurve:ld,LineCurve3:gf,QuadraticBezierCurve:cd,QuadraticBezierCurve3:Rc,SplineCurve:hd});class vf extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new oa[i.type]().fromJSON(i))}return this}}class Ls extends vf{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ld(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new cd(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){const a=new rd(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new hd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,r,a,l),this}absellipse(t,e,n,i,s,r,a,l){const c=new Ac(t,e,n,i,s,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Pn extends Ls{constructor(t){super(t),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ls().fromJSON(i))}return this}}function xf(o,t,e=2){const n=t&&t.length,i=n?t[0]*e:o.length;let s=ud(o,0,i,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c;if(n&&(s=bf(o,t,s,e)),o.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=o[d],g=o[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ko(s,r,e,a,l,c,0),r}function ud(o,t,e,n,i){let s;if(i===Uf(o,t,e,n)>0)for(let r=t;r<e;r+=n)s=wh(r/n|0,o[r],o[r+1],s);else for(let r=e-n;r>=t;r-=n)s=wh(r/n|0,o[r],o[r+1],s);return s&&Mo(s,s.next)&&(Qo(s),s=s.next),s}function Ds(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(Mo(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Qo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ko(o,t,e,n,i,s,r){if(!o)return;!r&&s&&Cf(o,n,i,s);let a=o;for(;o.prev!==o.next;){const l=o.prev,c=o.next;if(s?yf(o,n,i,s):wf(o)){t.push(l.i,o.i,c.i),Qo(o),o=c.next,a=c.next;continue}if(o=c,o===a){r?r===1?(o=Mf(Ds(o),t),Ko(o,t,e,n,i,s,2)):r===2&&_f(o,t,e,n,i,s):Ko(Ds(o),t,e,n,i,s,1);break}}}function wf(o){const t=o.prev,e=o,n=o.next;if(Ye(t,e,n)>=0)return!1;const i=t.x,s=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,s,r),u=Math.min(a,l,c),d=Math.max(i,s,r),f=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Bo(i,a,s,l,r,c,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yf(o,t,e,n){const i=o.prev,s=o,r=o.next;if(Ye(i,s,r)>=0)return!1;const a=i.x,l=s.x,c=r.x,h=i.y,u=s.y,d=r.y,f=Math.min(a,l,c),g=Math.min(h,u,d),v=Math.max(a,l,c),p=Math.max(h,u,d),m=rc(f,g,t,e,n),x=rc(v,p,t,e,n);let w=o.prevZ,y=o.nextZ;for(;w&&w.z>=m&&y&&y.z<=x;){if(w.x>=f&&w.x<=v&&w.y>=g&&w.y<=p&&w!==i&&w!==r&&Bo(a,h,l,u,c,d,w.x,w.y)&&Ye(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==r&&Bo(a,h,l,u,c,d,y.x,y.y)&&Ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=v&&w.y>=g&&w.y<=p&&w!==i&&w!==r&&Bo(a,h,l,u,c,d,w.x,w.y)&&Ye(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==r&&Bo(a,h,l,u,c,d,y.x,y.y)&&Ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mf(o,t){let e=o;do{const n=e.prev,i=e.next.next;!Mo(n,i)&&fd(n,e,e.next,i)&&Jo(n,i)&&Jo(i,n)&&(t.push(n.i,e.i,i.i),Qo(e),Qo(e.next),e=o=i),e=e.next}while(e!==o);return Ds(e)}function _f(o,t,e,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Lf(r,a)){let l=pd(r,a);r=Ds(r,r.next),l=Ds(l,l.next),Ko(r,t,e,n,i,s,0),Ko(l,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function bf(o,t,e,n){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s]*n,l=s<r-1?t[s+1]*n:o.length,c=ud(o,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Rf(c))}i.sort(Sf);for(let s=0;s<i.length;s++)e=Tf(i[s],e);return e}function Sf(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){const n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Tf(o,t){const e=Ef(o,t);if(!e)return t;const n=pd(e,o);return Ds(n,n.next),Ds(e,e.next)}function Ef(o,t){let e=t;const n=o.x,i=o.y;let s=-1/0,r;if(Mo(o,e))return e;do{if(Mo(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&dd(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Jo(e,o)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&Af(r,e)))&&(r=e,h=u)}e=e.next}while(e!==a);return r}function Af(o,t){return Ye(o.prev,o,t.prev)<0&&Ye(t.next,o,o.next)<0}function Cf(o,t,e,n){let i=o;do i.z===0&&(i.z=rc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,Pf(i)}function Pf(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let r=n,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return o}function rc(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function Rf(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function dd(o,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function Bo(o,t,e,n,i,s,r,a){return!(o===r&&t===a)&&dd(o,t,e,n,i,s,r,a)}function Lf(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!Df(o,t)&&(Jo(o,t)&&Jo(t,o)&&If(o,t)&&(Ye(o.prev,o,t.prev)||Ye(o,t.prev,t))||Mo(o,t)&&Ye(o.prev,o,o.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function Mo(o,t){return o.x===t.x&&o.y===t.y}function fd(o,t,e,n){const i=Dr(Ye(o,t,e)),s=Dr(Ye(o,t,n)),r=Dr(Ye(e,n,o)),a=Dr(Ye(e,n,t));return!!(i!==s&&r!==a||i===0&&Lr(o,e,t)||s===0&&Lr(o,n,t)||r===0&&Lr(e,o,n)||a===0&&Lr(e,t,n))}function Lr(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function Dr(o){return o>0?1:o<0?-1:0}function Df(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&fd(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function Jo(o,t){return Ye(o.prev,o,o.next)<0?Ye(o,t,o.next)>=0&&Ye(o,o.prev,t)>=0:Ye(o,t,o.prev)<0||Ye(o,o.next,t)<0}function If(o,t){let e=o,n=!1;const i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function pd(o,t){const e=ac(o.i,o.x,o.y),n=ac(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function wh(o,t,e,n){const i=ac(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qo(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function ac(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uf(o,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}class zf{static triangulate(t,e,n=2){return xf(t,e,n)}}class Ui{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Ui.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];yh(t),Mh(n,t);let r=t.length;e.forEach(yh);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,Mh(n,e[l]);const a=zf.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function yh(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Mh(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class di extends ae{constructor(t=new Pn([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new Ut(i,3)),this.setAttribute("uv",new Ut(s,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Ff;let w,y=!1,E,T,C,R;m&&(w=m.getSpacedPoints(h),y=!0,d=!1,E=m.computeFrenetFrames(h,!1),T=new b,C=new b,R=new b),d||(p=0,f=0,g=0,v=0);const M=a.extractPoints(c);let _=M.shape;const L=M.holes;if(!Ui.isClockWise(_)){_=_.reverse();for(let Q=0,tt=L.length;Q<tt;Q++){const ot=L[Q];Ui.isClockWise(ot)&&(L[Q]=ot.reverse())}}function N(Q){const ot=10000000000000001e-36;let nt=Q[0];for(let bt=1;bt<=Q.length;bt++){const ht=bt%Q.length,Tt=Q[ht],Xt=Tt.x-nt.x,te=Tt.y-nt.y,D=Xt*Xt+te*te,S=Math.max(Math.abs(Tt.x),Math.abs(Tt.y),Math.abs(nt.x),Math.abs(nt.y)),G=ot*S*S;if(D<=G){Q.splice(ht,1),bt--;continue}nt=Tt}}N(_),L.forEach(N);const X=L.length,W=_;for(let Q=0;Q<X;Q++){const tt=L[Q];_=_.concat(tt)}function $(Q,tt,ot){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(tt,ot)}const K=_.length;function k(Q,tt,ot){let nt,bt,ht;const Tt=Q.x-tt.x,Xt=Q.y-tt.y,te=ot.x-Q.x,D=ot.y-Q.y,S=Tt*Tt+Xt*Xt,G=Tt*D-Xt*te;if(Math.abs(G)>Number.EPSILON){const q=Math.sqrt(S),rt=Math.sqrt(te*te+D*D),Z=tt.x-Xt/q,Ht=tt.y+Tt/q,vt=ot.x-D/rt,Gt=ot.y+te/rt,Ot=((vt-Z)*D-(Gt-Ht)*te)/(Tt*D-Xt*te);nt=Z+Tt*Ot-Q.x,bt=Ht+Xt*Ot-Q.y;const mt=nt*nt+bt*bt;if(mt<=2)return new ft(nt,bt);ht=Math.sqrt(mt/2)}else{let q=!1;Tt>Number.EPSILON?te>Number.EPSILON&&(q=!0):Tt<-Number.EPSILON?te<-Number.EPSILON&&(q=!0):Math.sign(Xt)===Math.sign(D)&&(q=!0),q?(nt=-Xt,bt=Tt,ht=Math.sqrt(S)):(nt=Tt,bt=Xt,ht=Math.sqrt(S/2))}return new ft(nt/ht,bt/ht)}const ct=[];for(let Q=0,tt=W.length,ot=tt-1,nt=Q+1;Q<tt;Q++,ot++,nt++)ot===tt&&(ot=0),nt===tt&&(nt=0),ct[Q]=k(W[Q],W[ot],W[nt]);const lt=[];let ut,Bt=ct.concat();for(let Q=0,tt=X;Q<tt;Q++){const ot=L[Q];ut=[];for(let nt=0,bt=ot.length,ht=bt-1,Tt=nt+1;nt<bt;nt++,ht++,Tt++)ht===bt&&(ht=0),Tt===bt&&(Tt=0),ut[nt]=k(ot[nt],ot[ht],ot[Tt]);lt.push(ut),Bt=Bt.concat(ut)}let zt;if(p===0)zt=Ui.triangulateShape(W,L);else{const Q=[],tt=[];for(let ot=0;ot<p;ot++){const nt=ot/p,bt=f*Math.cos(nt*Math.PI/2),ht=g*Math.sin(nt*Math.PI/2)+v;for(let Tt=0,Xt=W.length;Tt<Xt;Tt++){const te=$(W[Tt],ct[Tt],ht);yt(te.x,te.y,-bt),nt===0&&Q.push(te)}for(let Tt=0,Xt=X;Tt<Xt;Tt++){const te=L[Tt];ut=lt[Tt];const D=[];for(let S=0,G=te.length;S<G;S++){const q=$(te[S],ut[S],ht);yt(q.x,q.y,-bt),nt===0&&D.push(q)}nt===0&&tt.push(D)}}zt=Ui.triangulateShape(Q,tt)}const St=zt.length,Rt=g+v;for(let Q=0;Q<K;Q++){const tt=d?$(_[Q],Bt[Q],Rt):_[Q];y?(C.copy(E.normals[0]).multiplyScalar(tt.x),T.copy(E.binormals[0]).multiplyScalar(tt.y),R.copy(w[0]).add(C).add(T),yt(R.x,R.y,R.z)):yt(tt.x,tt.y,0)}for(let Q=1;Q<=h;Q++)for(let tt=0;tt<K;tt++){const ot=d?$(_[tt],Bt[tt],Rt):_[tt];y?(C.copy(E.normals[Q]).multiplyScalar(ot.x),T.copy(E.binormals[Q]).multiplyScalar(ot.y),R.copy(w[Q]).add(C).add(T),yt(R.x,R.y,R.z)):yt(ot.x,ot.y,u/h*Q)}for(let Q=p-1;Q>=0;Q--){const tt=Q/p,ot=f*Math.cos(tt*Math.PI/2),nt=g*Math.sin(tt*Math.PI/2)+v;for(let bt=0,ht=W.length;bt<ht;bt++){const Tt=$(W[bt],ct[bt],nt);yt(Tt.x,Tt.y,u+ot)}for(let bt=0,ht=L.length;bt<ht;bt++){const Tt=L[bt];ut=lt[bt];for(let Xt=0,te=Tt.length;Xt<te;Xt++){const D=$(Tt[Xt],ut[Xt],nt);y?yt(D.x,D.y+w[h-1].y,w[h-1].x+ot):yt(D.x,D.y,u+ot)}}}Y(),at();function Y(){const Q=i.length/3;if(d){let tt=0,ot=K*tt;for(let nt=0;nt<St;nt++){const bt=zt[nt];wt(bt[2]+ot,bt[1]+ot,bt[0]+ot)}tt=h+p*2,ot=K*tt;for(let nt=0;nt<St;nt++){const bt=zt[nt];wt(bt[0]+ot,bt[1]+ot,bt[2]+ot)}}else{for(let tt=0;tt<St;tt++){const ot=zt[tt];wt(ot[2],ot[1],ot[0])}for(let tt=0;tt<St;tt++){const ot=zt[tt];wt(ot[0]+K*h,ot[1]+K*h,ot[2]+K*h)}}n.addGroup(Q,i.length/3-Q,0)}function at(){const Q=i.length/3;let tt=0;_t(W,tt),tt+=W.length;for(let ot=0,nt=L.length;ot<nt;ot++){const bt=L[ot];_t(bt,tt),tt+=bt.length}n.addGroup(Q,i.length/3-Q,1)}function _t(Q,tt){let ot=Q.length;for(;--ot>=0;){const nt=ot;let bt=ot-1;bt<0&&(bt=Q.length-1);for(let ht=0,Tt=h+p*2;ht<Tt;ht++){const Xt=K*ht,te=K*(ht+1),D=tt+nt+Xt,S=tt+bt+Xt,G=tt+bt+te,q=tt+nt+te;Ft(D,S,G,q)}}}function yt(Q,tt,ot){l.push(Q),l.push(tt),l.push(ot)}function wt(Q,tt,ot){Lt(Q),Lt(tt),Lt(ot);const nt=i.length/3,bt=x.generateTopUV(n,i,nt-3,nt-2,nt-1);z(bt[0]),z(bt[1]),z(bt[2])}function Ft(Q,tt,ot,nt){Lt(Q),Lt(tt),Lt(nt),Lt(tt),Lt(ot),Lt(nt);const bt=i.length/3,ht=x.generateSideWallUV(n,i,bt-6,bt-3,bt-2,bt-1);z(ht[0]),z(ht[1]),z(ht[3]),z(ht[1]),z(ht[2]),z(ht[3])}function Lt(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function z(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Nf(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new oa[i.type]().fromJSON(i)),new di(n,t.options)}}const Ff={generateTopUV:function(o,t,e,n,i){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ft(s,r),new ft(a,l),new ft(c,h)]},generateSideWallUV:function(o,t,e,n,i,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new ft(r,1-l),new ft(c,1-u),new ft(d,1-g),new ft(v,1-m)]:[new ft(a,1-l),new ft(h,1-u),new ft(f,1-g),new ft(p,1-m)]}};function Nf(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){const s=o[n];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class wi extends ir{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wi(t.radius,t.detail)}}class Lc extends ae{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ve(i,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/e,u=new b,d=new ft,f=new b,g=new b,v=new b;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const w=n+x*h*i,y=Math.sin(w),E=Math.cos(w);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*E,r.push(u.x,u.y,u.z),d.x=x/e,d.y=T/(t.length-1),a.push(d.x,d.y);const C=l[3*T+0]*y,R=l[3*T+1],M=l[3*T+0]*E;c.push(C,R,M)}}for(let x=0;x<e;x++)for(let w=0;w<t.length-1;w++){const y=w+x*t.length,E=y,T=y+t.length,C=y+t.length+1,R=y+1;s.push(E,T,R),s.push(C,R,T)}this.setIndex(s),this.setAttribute("position",new Ut(r,3)),this.setAttribute("uv",new Ut(a,2)),this.setAttribute("normal",new Ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lc(t.points,t.segments,t.phiStart,t.phiLength)}}class As extends ir{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new As(t.radius,t.detail)}}class Gn extends ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const x=m*d-r;for(let w=0;w<c;w++){const y=w*u-s;g.push(y,-x,0),v.push(0,0,1),p.push(w/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const w=x+c*m,y=x+c*(m+1),E=x+1+c*(m+1),T=x+1+c*m;f.push(w,y,T),f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.width,t.height,t.widthSegments,t.heightSegments)}}class _i extends ae{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new b,g=new ft;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=s+p/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const x=m+p,w=x,y=x+n+1,E=x+n+2,T=x+1;a.push(w,y,T),a.push(y,E,T)}}this.setIndex(a),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class bs extends ae{constructor(t=new Pn([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ut(i,3)),this.setAttribute("normal",new Ut(s,3)),this.setAttribute("uv",new Ut(r,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;Ui.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const x=g[p];Ui.isClockWise(x)===!0&&(g[p]=x.reverse())}const v=Ui.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){const x=f[p];i.push(x.x,x.y,0),s.push(0,0,1),r.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){const x=v[p],w=x[0]+u,y=x[1]+u,E=x[2]+u;n.push(w,y,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Of(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const r=e[t.shapes[i]];n.push(r)}return new bs(n,t.curveSegments)}}function Of(o,t){if(t.shapes=[],Array.isArray(o))for(let e=0,n=o.length;e<n;e++){const i=o[e];t.shapes.push(i.uuid)}else t.shapes.push(o.uuid);return t}class fe extends ae{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new b,d=new b,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],w=m/n;let y=0;m===0&&r===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){const T=E/e;u.x=-t*Math.cos(i+T*s)*Math.sin(r+w*a),u.y=t*Math.cos(r+w*a),u.z=t*Math.sin(i+T*s)*Math.sin(r+w*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(T+y,1-w),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const w=h[m][x+1],y=h[m][x],E=h[m+1][x],T=h[m+1][x+1];(m!==0||r>0)&&f.push(w,y,T),(m!==n-1||l<Math.PI)&&f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Je extends ae{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new b,u=new b,d=new b;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*s,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,x=(i+1)*f+g;r.push(v,p,x),r.push(p,m,x)}this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _o extends ae{constructor(t=new Rc(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new b,l=new b,c=new ft;let h=new b;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function v(){for(let w=0;w<e;w++)p(w);p(s===!1?e:0),x(),m()}function p(w){h=t.getPointAt(w/e,h);const y=r.normals[w],E=r.binormals[w];for(let T=0;T<=i;T++){const C=T/i*Math.PI*2,R=Math.sin(C),M=-Math.cos(C);l.x=M*y.x+R*E.x,l.y=M*y.y+R*E.y,l.z=M*y.z+R*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let y=1;y<=i;y++){const E=(i+1)*(w-1)+(y-1),T=(i+1)*w+(y-1),C=(i+1)*w+y,R=(i+1)*(w-1)+y;g.push(E,T,R),g.push(T,C,R)}}function x(){for(let w=0;w<=e;w++)for(let y=0;y<=i;y++)c.x=w/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new _o(new oa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ct extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new O(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new O(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wu,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lc extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class kf extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class fa extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new O(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class md extends fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new O(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $a=new Ce,_h=new b,bh=new b;class gd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ec,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_h.setFromMatrixPosition(t.matrixWorld),e.position.copy(_h),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Sh=new Ce,No=new b,Za=new b;class Bf extends gd{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),No.setFromMatrixPosition(t.matrixWorld),n.position.copy(No),Za.copy(n.position),Za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Za),n.updateMatrixWorld(),i.makeTranslation(-No.x,-No.y,-No.z),Sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,n.coordinateSystem,n.reversedDepth)}}class Wn extends fa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vd extends Qu{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hf extends gd{constructor(){super(new vd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zr extends fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Hf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xd extends fa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Gf extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Th=new Ce;class wd{constructor(t,e,n=0,i=1/0){this.ray=new nr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Tc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(t,e=!0,n=[]){return cc(t,this,n,e),n.sort(Eh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)cc(t[i],this,n,e);return n.sort(Eh),n}}function Eh(o,t){return o.distance-t.distance}function cc(o,t,e,n){let i=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=o.children;for(let r=0,a=s.length;r<a;r++)cc(s[r],t,e,!0)}}class Ah{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Vf extends Us{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Ch(o,t,e,n){const i=Wf(n);switch(e){case Hu:return o*t;case yc:return o*t/i.components*i.byteLength;case Mc:return o*t/i.components*i.byteLength;case Vu:return o*t*2/i.components*i.byteLength;case _c:return o*t*2/i.components*i.byteLength;case Gu:return o*t*3/i.components*i.byteLength;case ci:return o*t*4/i.components*i.byteLength;case bc:return o*t*4/i.components*i.byteLength;case Wr:case Xr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Yr:case qr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Ll:return Math.max(o,16)*Math.max(t,8)/4;case Cl:case Rl:return Math.max(o,8)*Math.max(t,8)/2;case Dl:case Il:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Ul:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Zl:case jl:case Kl:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Jl:case Ql:return Math.ceil(o/4)*Math.ceil(t/4)*8;case tc:case ec:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wf(o){switch(o){case yi:case Nu:return{byteLength:1,components:1};case Yo:case Ou:case er:return{byteLength:2,components:1};case xc:case wc:return{byteLength:2,components:4};case Ps:case vc:case vi:return{byteLength:4,components:1};case ku:case Bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pc);function yd(){let o=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function Xf(o){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=o.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,a),u.length===0)o.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var Yf=`#ifdef USE_ALPHAHASH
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
#endif`,$f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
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
#endif`,tp=`#ifdef USE_BATCHING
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
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mp=`#define PI 3.141592653589793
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
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vp=`vec3 transformedNormal = objectNormal;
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
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,Wp=`struct PhysicalMaterial {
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
}`,Xp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,$m=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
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
}`,tg=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
}`,cg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,pg=`#define PHONG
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
}`,vg=`#define TOON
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
}`,xg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,bg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Yf,alphahash_pars_fragment:qf,alphamap_fragment:$f,alphamap_pars_fragment:Zf,alphatest_fragment:jf,alphatest_pars_fragment:Kf,aomap_fragment:Jf,aomap_pars_fragment:Qf,batching_pars_vertex:tp,batching_vertex:ep,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:op,bumpmap_pars_fragment:rp,clipping_planes_fragment:ap,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:dp,color_pars_vertex:fp,color_vertex:pp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:vp,displacementmap_pars_vertex:xp,displacementmap_vertex:wp,emissivemap_fragment:yp,emissivemap_pars_fragment:Mp,colorspace_fragment:_p,colorspace_pars_fragment:bp,envmap_fragment:Sp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ep,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:Op,envmap_vertex:Cp,fog_vertex:Pp,fog_pars_vertex:Rp,fog_fragment:Lp,fog_pars_fragment:Dp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Up,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Fp,lights_pars_begin:Np,lights_toon_fragment:kp,lights_toon_pars_fragment:Bp,lights_phong_fragment:Hp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:Yp,lights_fragment_end:qp,logdepthbuf_fragment:$p,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:Kp,map_fragment:Jp,map_pars_fragment:Qp,map_particle_fragment:tm,map_particle_pars_fragment:em,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:sm,morphcolor_vertex:om,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:lm,normal_fragment_begin:cm,normal_fragment_maps:hm,normal_pars_fragment:um,normal_pars_vertex:dm,normal_vertex:fm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:vm,iridescence_pars_fragment:xm,opaque_fragment:wm,packing:ym,premultiplied_alpha_fragment:Mm,project_vertex:_m,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Cm,shadowmap_vertex:Pm,shadowmask_pars_fragment:Rm,skinbase_vertex:Lm,skinning_pars_vertex:Dm,skinning_vertex:Im,skinnormal_vertex:Um,specularmap_fragment:zm,specularmap_pars_fragment:Fm,tonemapping_fragment:Nm,tonemapping_pars_fragment:Om,transmission_fragment:km,transmission_pars_fragment:Bm,uv_pars_fragment:Hm,uv_pars_vertex:Gm,uv_vertex:Vm,worldpos_vertex:Wm,background_vert:Xm,background_frag:Ym,backgroundCube_vert:qm,backgroundCube_frag:$m,cube_vert:Zm,cube_frag:jm,depth_vert:Km,depth_frag:Jm,distanceRGBA_vert:Qm,distanceRGBA_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:og,meshbasic_frag:rg,meshlambert_vert:ag,meshlambert_frag:lg,meshmatcap_vert:cg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:vg,meshtoon_frag:xg,points_vert:wg,points_frag:yg,shadow_vert:Mg,shadow_frag:_g,sprite_vert:bg,sprite_frag:Sg},kt={common:{diffuse:{value:new O(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new O(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new O(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new O(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},mi={basic:{uniforms:En([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:En([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new O(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:En([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new O(0)},specular:{value:new O(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:En([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new O(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:En([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new O(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:En([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:En([kt.points,kt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:En([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:En([kt.common,kt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:En([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:En([kt.sprite,kt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:En([kt.common,kt.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:En([kt.lights,kt.fog,{color:{value:new O(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};mi.physical={uniforms:En([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new O(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new O(0)},specularColor:{value:new O(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const Ir={r:0,b:0,g:0},gs=new Rn,Tg=new Ce;function Eg(o,t,e,n,i,s,r){const a=new O(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function v(w){let y=!1;const E=g(w);E===null?m(a,l):E&&E.isColor&&(m(E,1),y=!0);const T=o.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function p(w,y){const E=g(y);E&&(E.isCubeTexture||E.mapping===ha)?(h===void 0&&(h=new U(new _e(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:yo(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),gs.copy(y.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(gs)),h.material.toneMapped=Ae.getTransfer(E.colorSpace)!==Ie,(u!==E||d!==E.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=o.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new U(new Gn(2,2),new hn({name:"BackgroundMaterial",uniforms:yo(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(E.colorSpace)!==Ie,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=o.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,y){w.getRGB(Ir,Ku(o)),n.buffers.color.setClear(Ir.r,Ir.g,Ir.b,y,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:v,addToRenderList:p,dispose:x}}function Ag(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function a(_,L,F,N,X){let W=!1;const $=u(N,F,L);s!==$&&(s=$,c(s.object)),W=f(_,N,F,X),W&&g(_,N,F,X),X!==null&&t.update(X,o.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,y(_,L,F,N),X!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return o.createVertexArray()}function c(_){return o.bindVertexArray(_)}function h(_){return o.deleteVertexArray(_)}function u(_,L,F){const N=F.wireframe===!0;let X=n[_.id];X===void 0&&(X={},n[_.id]=X);let W=X[L.id];W===void 0&&(W={},X[L.id]=W);let $=W[N];return $===void 0&&($=d(l()),W[N]=$),$}function d(_){const L=[],F=[],N=[];for(let X=0;X<e;X++)L[X]=0,F[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:N,object:_,attributes:{},index:null}}function f(_,L,F,N){const X=s.attributes,W=L.attributes;let $=0;const K=F.getAttributes();for(const k in K)if(K[k].location>=0){const lt=X[k];let ut=W[k];if(ut===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(ut=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(ut=_.instanceColor)),lt===void 0||lt.attribute!==ut||ut&&lt.data!==ut.data)return!0;$++}return s.attributesNum!==$||s.index!==N}function g(_,L,F,N){const X={},W=L.attributes;let $=0;const K=F.getAttributes();for(const k in K)if(K[k].location>=0){let lt=W[k];lt===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor));const ut={};ut.attribute=lt,lt&&lt.data&&(ut.data=lt.data),X[k]=ut,$++}s.attributes=X,s.attributesNum=$,s.index=N}function v(){const _=s.newAttributes;for(let L=0,F=_.length;L<F;L++)_[L]=0}function p(_){m(_,0)}function m(_,L){const F=s.newAttributes,N=s.enabledAttributes,X=s.attributeDivisors;F[_]=1,N[_]===0&&(o.enableVertexAttribArray(_),N[_]=1),X[_]!==L&&(o.vertexAttribDivisor(_,L),X[_]=L)}function x(){const _=s.newAttributes,L=s.enabledAttributes;for(let F=0,N=L.length;F<N;F++)L[F]!==_[F]&&(o.disableVertexAttribArray(F),L[F]=0)}function w(_,L,F,N,X,W,$){$===!0?o.vertexAttribIPointer(_,L,F,X,W):o.vertexAttribPointer(_,L,F,N,X,W)}function y(_,L,F,N){v();const X=N.attributes,W=F.getAttributes(),$=L.defaultAttributeValues;for(const K in W){const k=W[K];if(k.location>=0){let ct=X[K];if(ct===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor)),ct!==void 0){const lt=ct.normalized,ut=ct.itemSize,Bt=t.get(ct);if(Bt===void 0)continue;const zt=Bt.buffer,St=Bt.type,Rt=Bt.bytesPerElement,Y=St===o.INT||St===o.UNSIGNED_INT||ct.gpuType===vc;if(ct.isInterleavedBufferAttribute){const at=ct.data,_t=at.stride,yt=ct.offset;if(at.isInstancedInterleavedBuffer){for(let wt=0;wt<k.locationSize;wt++)m(k.location+wt,at.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let wt=0;wt<k.locationSize;wt++)p(k.location+wt);o.bindBuffer(o.ARRAY_BUFFER,zt);for(let wt=0;wt<k.locationSize;wt++)w(k.location+wt,ut/k.locationSize,St,lt,_t*Rt,(yt+ut/k.locationSize*wt)*Rt,Y)}else{if(ct.isInstancedBufferAttribute){for(let at=0;at<k.locationSize;at++)m(k.location+at,ct.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let at=0;at<k.locationSize;at++)p(k.location+at);o.bindBuffer(o.ARRAY_BUFFER,zt);for(let at=0;at<k.locationSize;at++)w(k.location+at,ut/k.locationSize,St,lt,ut*Rt,ut/k.locationSize*at*Rt,Y)}}else if($!==void 0){const lt=$[K];if(lt!==void 0)switch(lt.length){case 2:o.vertexAttrib2fv(k.location,lt);break;case 3:o.vertexAttrib3fv(k.location,lt);break;case 4:o.vertexAttrib4fv(k.location,lt);break;default:o.vertexAttrib1fv(k.location,lt)}}}}x()}function E(){R();for(const _ in n){const L=n[_];for(const F in L){const N=L[F];for(const X in N)h(N[X].object),delete N[X];delete L[F]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const L=n[_.id];for(const F in L){const N=L[F];for(const X in N)h(N[X].object),delete N[X];delete L[F]}delete n[_.id]}function C(_){for(const L in n){const F=n[L];if(F[_.id]===void 0)continue;const N=F[_.id];for(const X in N)h(N[X].object),delete N[X];delete F[_.id]}}function R(){M(),r=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Cg(o,t,e){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(o.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Pg(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==ci&&n.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==yi&&n.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==vi&&!R)}function l(C){if(C==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),p=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),m=o.getParameter(o.MAX_VERTEX_ATTRIBS),x=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),w=o.getParameter(o.MAX_VARYING_VECTORS),y=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:E,maxSamples:T}}function Rg(o){const t=this;let e=null,n=0,i=!1,s=!1;const r=new Di,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=o.get(u);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{const x=s?0:n,w=x*4;let y=m.clippingState||null;l.value=y,y=h(g,d,w,f);for(let E=0;E!==w;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,y=f;w!==v;++w,y+=4)r.copy(u[w]).applyMatrix4(x,a),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Lg(o){let t=new WeakMap;function e(r,a){return a===Tl?r.mapping=go:a===El&&(r.mapping=vo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Tl||a===El)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Q0(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ro=4,Ph=[.125,.215,.35,.446,.526,.582],Ms=20,ja=new vd,Rh=new O;let Ka=null,Ja=0,Qa=0,tl=!1;const ws=(1+Math.sqrt(5))/2,io=1/ws,Lh=[new b(-ws,io,0),new b(ws,io,0),new b(-io,0,ws),new b(io,0,ws),new b(0,ws,-io),new b(0,ws,io),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)],Dg=new b;class Dh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:r=256,position:a=Dg}=s;Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ka,Ja,Qa),this._renderer.xr.enabled=tl,t.scissorTest=!1,Ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===go||t.mapping===vo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:li,minFilter:li,generateMipmaps:!1,type:er,format:ci,colorSpace:wo,depthBuffer:!1},i=Ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ig(s)),this._blurMaterial=Ug(s,t,e)}return i}_compileMaterial(t){const e=new U(this._lodPlanes[0],t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,n,i,s){const l=new An(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Rh),u.toneMapping=as,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new Me({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),p=new U(new _e,v);let m=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,m=!0):(v.color.copy(Rh),m=!0);for(let w=0;w<6;w++){const y=w%3;y===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[w],s.y,s.z)):y===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[w]));const E=this._cubeSize;Ur(i,y*E,w>2?E:0,E,E),u.setRenderTarget(i),m&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===go||t.mapping===vo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uh());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new U(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Ur(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,ja)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lh[(i-s-1)%Lh.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new U(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ms-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):Ms;p>Ms&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ms}`);const m=[];let x=0;for(let C=0;C<Ms;++C){const R=C/v,M=Math.exp(-R*R/2);m.push(M),C===0?x+=M:C<p&&(x+=2*M)}for(let C=0;C<m.length;C++)m[C]=m[C]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;const y=this._sizeLods[i],E=3*y*(i>w-ro?i-w+ro:0),T=4*(this._cubeSize-y);Ur(e,E,T,3*y,2*y),l.setRenderTarget(e),l.render(u,ja)}}function Ig(o){const t=[],e=[],n=[];let i=o;const s=o-ro+1+Ph.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>o-ro?l=Ph[r-o+ro-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),w=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,R=T>2?0:-1,M=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];x.set(M,v*g*T),w.set(d,p*g*T);const _=[T,T,T,T,T,T];y.set(_,m*g*T)}const E=new ae;E.setAttribute("position",new ye(x,v)),E.setAttribute("uv",new ye(w,p)),E.setAttribute("faceIndex",new ye(y,m)),t.push(E),i>ro&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ih(o,t,e){const n=new Rs(o,t,e);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ur(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function Ug(o,t,e){const n=new Float32Array(Ms),i=new b(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Uh(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function zh(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function zg(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Tl||l===El,h=l===go||l===vo;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Dh(o)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Dh(o)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Fg(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&jo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ng(o,t,e,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],o.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let w=0,y=x.length;w<y;w+=3){const E=x[w+0],T=x[w+1],C=x[w+2];d.push(E,T,T,C,C,E)}}else if(g!==void 0){const x=g.array;v=g.version;for(let w=0,y=x.length/3-1;w<y;w+=3){const E=w+0,T=w+1,C=w+2;d.push(E,T,T,C,C,E)}}else return;const p=new(Yu(d)?ju:Zu)(d,1);p.version=v;const m=s.get(u);m&&t.remove(m),s.set(u,p)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Og(o,t,e){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,f){o.drawElements(n,f,s,d*r),e.update(f,n,1)}function c(d,f,g){g!==0&&(o.drawElementsInstanced(n,f,s,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x]*v[x];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function kg(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Bg(o,t,e){const n=new WeakMap,i=new Fe;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let _=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var f=_;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),p===!0&&(y=3);let E=a.attributes.position.count*y,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*T*4*u),R=new qu(C,E,T,u);R.type=vi,R.needsUpdate=!0;const M=y*4;for(let L=0;L<u;L++){const F=m[L],N=x[L],X=w[L],W=E*T*4*L;for(let $=0;$<F.count;$++){const K=$*M;g===!0&&(i.fromBufferAttribute(F,$),C[W+K+0]=i.x,C[W+K+1]=i.y,C[W+K+2]=i.z,C[W+K+3]=0),v===!0&&(i.fromBufferAttribute(N,$),C[W+K+4]=i.x,C[W+K+5]=i.y,C[W+K+6]=i.z,C[W+K+7]=0),p===!0&&(i.fromBufferAttribute(X,$),C[W+K+8]=i.x,C[W+K+9]=i.y,C[W+K+10]=i.z,C[W+K+11]=X.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new ft(E,T)},n.set(a,d),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(o,"morphTargetBaseInfluence",v),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function Hg(o,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const Md=new Mn,Fh=new sd(1,1),_d=new qu,bd=new N0,Sd=new td,Nh=[],Oh=[],kh=new Float32Array(16),Bh=new Float32Array(9),Hh=new Float32Array(4);function To(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Nh[i];if(s===void 0&&(s=new Float32Array(i),Nh[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function on(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function rn(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function pa(o,t){let e=Oh[t];e===void 0&&(e=new Int32Array(t),Oh[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function Gg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Vg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;o.uniform2fv(this.addr,t),rn(e,t)}}function Wg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;o.uniform3fv(this.addr,t),rn(e,t)}}function Xg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;o.uniform4fv(this.addr,t),rn(e,t)}}function Yg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(on(e,n))return;Hh.set(n),o.uniformMatrix2fv(this.addr,!1,Hh),rn(e,n)}}function qg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(on(e,n))return;Bh.set(n),o.uniformMatrix3fv(this.addr,!1,Bh),rn(e,n)}}function $g(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(on(e,n))return;kh.set(n),o.uniformMatrix4fv(this.addr,!1,kh),rn(e,n)}}function Zg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function jg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;o.uniform2iv(this.addr,t),rn(e,t)}}function Kg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;o.uniform3iv(this.addr,t),rn(e,t)}}function Jg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;o.uniform4iv(this.addr,t),rn(e,t)}}function Qg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function t1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;o.uniform2uiv(this.addr,t),rn(e,t)}}function e1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;o.uniform3uiv(this.addr,t),rn(e,t)}}function n1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;o.uniform4uiv(this.addr,t),rn(e,t)}}function i1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Fh.compareFunction=Xu,s=Fh):s=Md,e.setTexture2D(t||s,i)}function s1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bd,i)}function o1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Sd,i)}function r1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_d,i)}function a1(o){switch(o){case 5126:return Gg;case 35664:return Vg;case 35665:return Wg;case 35666:return Xg;case 35674:return Yg;case 35675:return qg;case 35676:return $g;case 5124:case 35670:return Zg;case 35667:case 35671:return jg;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return r1}}function l1(o,t){o.uniform1fv(this.addr,t)}function c1(o,t){const e=To(t,this.size,2);o.uniform2fv(this.addr,e)}function h1(o,t){const e=To(t,this.size,3);o.uniform3fv(this.addr,e)}function u1(o,t){const e=To(t,this.size,4);o.uniform4fv(this.addr,e)}function d1(o,t){const e=To(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function f1(o,t){const e=To(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function p1(o,t){const e=To(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function m1(o,t){o.uniform1iv(this.addr,t)}function g1(o,t){o.uniform2iv(this.addr,t)}function v1(o,t){o.uniform3iv(this.addr,t)}function x1(o,t){o.uniform4iv(this.addr,t)}function w1(o,t){o.uniform1uiv(this.addr,t)}function y1(o,t){o.uniform2uiv(this.addr,t)}function M1(o,t){o.uniform3uiv(this.addr,t)}function _1(o,t){o.uniform4uiv(this.addr,t)}function b1(o,t,e){const n=this.cache,i=t.length,s=pa(e,i);on(n,s)||(o.uniform1iv(this.addr,s),rn(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Md,s[r])}function S1(o,t,e){const n=this.cache,i=t.length,s=pa(e,i);on(n,s)||(o.uniform1iv(this.addr,s),rn(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||bd,s[r])}function T1(o,t,e){const n=this.cache,i=t.length,s=pa(e,i);on(n,s)||(o.uniform1iv(this.addr,s),rn(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Sd,s[r])}function E1(o,t,e){const n=this.cache,i=t.length,s=pa(e,i);on(n,s)||(o.uniform1iv(this.addr,s),rn(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||_d,s[r])}function A1(o){switch(o){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return v1;case 35669:case 35673:return x1;case 5125:return w1;case 36294:return y1;case 36295:return M1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}class C1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a1(e.type)}}class P1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A1(e.type)}}class R1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const el=/(\w+)(\])?(\[|\.)?/g;function Gh(o,t){o.seq.push(t),o.map[t.id]=t}function L1(o,t,e){const n=o.name,i=n.length;for(el.lastIndex=0;;){const s=el.exec(n),r=el.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Gh(e,c===void 0?new C1(a,o,t):new P1(a,o,t));break}else{let u=e.map[a];u===void 0&&(u=new R1(a),Gh(e,u)),e=u}}}class jr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);L1(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Vh(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const D1=37297;let I1=0;function U1(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Wh=new me;function z1(o){Ae._getMatrix(Wh,Ae.workingColorSpace,o);const t=`mat3( ${Wh.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(o)){case Jr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Xh(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),s=(o.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+U1(o.getShaderSource(t),a)}else return s}function F1(o,t){const e=z1(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function N1(o,t){let e;switch(t){case u0:e="Linear";break;case d0:e="Reinhard";break;case f0:e="Cineon";break;case gc:e="ACESFilmic";break;case m0:e="AgX";break;case g0:e="Neutral";break;case p0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const zr=new b;function O1(){Ae.getLuminanceCoefficients(zr);const o=zr.x.toFixed(4),t=zr.y.toFixed(4),e=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function B1(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H1(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function Ho(o){return o!==""}function Yh(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qh(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(o){return o.replace(G1,W1)}const V1=new Map;function W1(o,t){let e=ge[t];if(e===void 0){const n=V1.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hc(e)}const X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(o){return o.replace(X1,Y1)}function Y1(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Zh(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}function q1(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Uu?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===mc?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function $1(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case go:case vo:t="ENVMAP_TYPE_CUBE";break;case ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z1(o){let t="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===vo&&(t="ENVMAP_MODE_REFRACTION"),t}function j1(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case zu:t="ENVMAP_BLENDING_MULTIPLY";break;case c0:t="ENVMAP_BLENDING_MIX";break;case h0:t="ENVMAP_BLENDING_ADD";break}return t}function K1(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function J1(o,t,e,n){const i=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=q1(e),c=$1(e),h=Z1(e),u=j1(e),d=K1(e),f=k1(e),g=B1(s),v=i.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ho).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(p=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?ge.tonemapping_pars_fragment:"",e.toneMapping!==as?N1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,F1("linearToOutputTexel",e.outputColorSpace),O1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ho).join(`
`)),r=hc(r),r=Yh(r,e),r=qh(r,e),a=hc(a),a=Yh(a,e),a=qh(a,e),r=$h(r),a=$h(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=x+p+r,y=x+m+a,E=Vh(i,i.VERTEX_SHADER,w),T=Vh(i,i.FRAGMENT_SHADER,y);i.attachShader(v,E),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(L){if(o.debug.checkShaderErrors){const F=i.getProgramInfoLog(v)||"",N=i.getShaderInfoLog(E)||"",X=i.getShaderInfoLog(T)||"",W=F.trim(),$=N.trim(),K=X.trim();let k=!0,ct=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,E,T);else{const lt=Xh(i,E,"vertex"),ut=Xh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+lt+`
`+ut)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):($===""||K==="")&&(ct=!1);ct&&(L.diagnostics={runnable:k,programLog:W,vertexShader:{log:$,prefix:p},fragmentShader:{log:K,prefix:m}})}i.deleteShader(E),i.deleteShader(T),R=new jr(i,v),M=H1(i,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,D1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let Q1=0;class tv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ev(t),e.set(t,n)),n}}class ev{constructor(t){this.id=Q1++,this.code=t,this.usedTimes=0}}function nv(o,t,e,n,i,s,r){const a=new Tc,l=new tv,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,_,L,F,N){const X=F.fog,W=N.geometry,$=M.isMeshStandardMaterial?F.environment:null,K=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),k=K&&K.mapping===ha?K.image.height:null,ct=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const lt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ut=lt!==void 0?lt.length:0;let Bt=0;W.morphAttributes.position!==void 0&&(Bt=1),W.morphAttributes.normal!==void 0&&(Bt=2),W.morphAttributes.color!==void 0&&(Bt=3);let zt,St,Rt,Y;if(ct){const Te=mi[ct];zt=Te.vertexShader,St=Te.fragmentShader}else zt=M.vertexShader,St=M.fragmentShader,l.update(M),Rt=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);const at=o.getRenderTarget(),_t=o.state.buffers.depth.getReversed(),yt=N.isInstancedMesh===!0,wt=N.isBatchedMesh===!0,Ft=!!M.map,Lt=!!M.matcap,z=!!K,Q=!!M.aoMap,tt=!!M.lightMap,ot=!!M.bumpMap,nt=!!M.normalMap,bt=!!M.displacementMap,ht=!!M.emissiveMap,Tt=!!M.metalnessMap,Xt=!!M.roughnessMap,te=M.anisotropy>0,D=M.clearcoat>0,S=M.dispersion>0,G=M.iridescence>0,q=M.sheen>0,rt=M.transmission>0,Z=te&&!!M.anisotropyMap,Ht=D&&!!M.clearcoatMap,vt=D&&!!M.clearcoatNormalMap,Gt=D&&!!M.clearcoatRoughnessMap,Ot=G&&!!M.iridescenceMap,mt=G&&!!M.iridescenceThicknessMap,Dt=q&&!!M.sheenColorMap,Jt=q&&!!M.sheenRoughnessMap,Yt=!!M.specularMap,Pt=!!M.specularColorMap,Qt=!!M.specularIntensityMap,A=rt&&!!M.transmissionMap,I=rt&&!!M.thicknessMap,B=!!M.gradientMap,xt=!!M.alphaMap,it=M.alphaTest>0,st=!!M.alphaHash,Vt=!!M.extensions;let Kt=as;M.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Kt=o.toneMapping);const Le={shaderID:ct,shaderType:M.type,shaderName:M.name,vertexShader:zt,fragmentShader:St,defines:M.defines,customVertexShaderID:Rt,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:wt,batchingColor:wt&&N._colorsTexture!==null,instancing:yt,instancingColor:yt&&N.instanceColor!==null,instancingMorph:yt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?o.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:wo,alphaToCoverage:!!M.alphaToCoverage,map:Ft,matcap:Lt,envMap:z,envMapMode:z&&K.mapping,envMapCubeUVHeight:k,aoMap:Q,lightMap:tt,bumpMap:ot,normalMap:nt,displacementMap:d&&bt,emissiveMap:ht,normalMapObjectSpace:nt&&M.normalMapType===w0,normalMapTangentSpace:nt&&M.normalMapType===Wu,metalnessMap:Tt,roughnessMap:Xt,anisotropy:te,anisotropyMap:Z,clearcoat:D,clearcoatMap:Ht,clearcoatNormalMap:vt,clearcoatRoughnessMap:Gt,dispersion:S,iridescence:G,iridescenceMap:Ot,iridescenceThicknessMap:mt,sheen:q,sheenColorMap:Dt,sheenRoughnessMap:Jt,specularMap:Yt,specularColorMap:Pt,specularIntensityMap:Qt,transmission:rt,transmissionMap:A,thicknessMap:I,gradientMap:B,opaque:M.transparent===!1&&M.blending===ui&&M.alphaToCoverage===!1,alphaMap:xt,alphaTest:it,alphaHash:st,combine:M.combine,mapUv:Ft&&v(M.map.channel),aoMapUv:Q&&v(M.aoMap.channel),lightMapUv:tt&&v(M.lightMap.channel),bumpMapUv:ot&&v(M.bumpMap.channel),normalMapUv:nt&&v(M.normalMap.channel),displacementMapUv:bt&&v(M.displacementMap.channel),emissiveMapUv:ht&&v(M.emissiveMap.channel),metalnessMapUv:Tt&&v(M.metalnessMap.channel),roughnessMapUv:Xt&&v(M.roughnessMap.channel),anisotropyMapUv:Z&&v(M.anisotropyMap.channel),clearcoatMapUv:Ht&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:vt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&v(M.sheenRoughnessMap.channel),specularMapUv:Yt&&v(M.specularMap.channel),specularColorMapUv:Pt&&v(M.specularColorMap.channel),specularIntensityMapUv:Qt&&v(M.specularIntensityMap.channel),transmissionMapUv:A&&v(M.transmissionMap.channel),thicknessMapUv:I&&v(M.thicknessMap.channel),alphaMapUv:xt&&v(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(nt||te),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(Ft||xt),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Bt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&L.length>0,shadowMapType:o.shadowMap.type,toneMapping:Kt,decodeVideoTexture:Ft&&M.map.isVideoTexture===!0&&Ae.getTransfer(M.map.colorSpace)===Ie,decodeVideoTextureEmissive:ht&&M.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(M.emissiveMap.colorSpace)===Ie,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===le,flipSided:M.side===yn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Vt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&M.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function m(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)_.push(L),_.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(x(_,M),w(_,M),_.push(o.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function x(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function w(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const _=g[M.type];let L;if(_){const F=mi[_];L=Ju.clone(F.uniforms)}else L=M.uniforms;return L}function E(M,_){let L;for(let F=0,N=h.length;F<N;F++){const X=h[F];if(X.cacheKey===_){L=X,++L.usedTimes;break}}return L===void 0&&(L=new J1(o,_,M,s),h.push(L)),L}function T(M){if(--M.usedTimes===0){const _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:R}}function iv(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function sv(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function jh(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Kh(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,g,v,p){let m=o[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},o[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,d,f,g,v,p){const m=r(u,d,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,g,v,p){const m=r(u,d,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||sv),n.length>1&&n.sort(d||jh),i.length>1&&i.sort(d||jh)}function h(){for(let u=t,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function ov(){let o=new WeakMap;function t(n,i){const s=o.get(n);let r;return s===void 0?(r=new Kh,o.set(n,[r])):i>=s.length?(r=new Kh,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function rv(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new b,color:new O};break;case"SpotLight":e={position:new b,direction:new b,color:new O,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new b,color:new O,distance:0,decay:0};break;case"HemisphereLight":e={direction:new b,skyColor:new O,groundColor:new O};break;case"RectAreaLight":e={color:new O,position:new b,halfWidth:new b,halfHeight:new b};break}return o[t.id]=e,e}}}function av(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let lv=0;function cv(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function hv(o){const t=new rv,e=av(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new b);const i=new b,s=new Ce,r=new Ce;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,w=0,y=0,E=0,T=0,C=0;c.sort(cv);for(let M=0,_=c.length;M<_;M++){const L=c[M],F=L.color,N=L.intensity,X=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],N);C++}else if(L.isDirectionalLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,k=e.get(L);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=$,f++}else if(L.isSpotLight){const $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(F).multiplyScalar(N),$.distance=X,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[v]=$;const K=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,K.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=K.matrix,L.castShadow){const k=e.get(L);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=W,y++}v++}else if(L.isRectAreaLight){const $=t.get(L);$.color.copy(F).multiplyScalar(N),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=$,p++}else if(L.isPointLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){const K=L.shadow,k=e.get(L);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=$,g++}else if(L.isHemisphereLight){const $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(N),$.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[m]=$,m++}}p>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==x||R.numPointShadows!==w||R.numSpotShadows!==y||R.numSpotMaps!==E||R.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=x,R.numPointShadows=w,R.numSpotShadows=y,R.numSpotMaps=E,R.numLightProbes=C,n.version=lv++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const w=c[m];if(w.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),u++}else if(w.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),f++}else if(w.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),r.identity(),s.copy(w.matrixWorld),s.premultiply(p),r.extractRotation(s),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(w.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),d++}else if(w.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function Jh(o){const t=new hv(o),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function uv(o){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let a;return r===void 0?(a=new Jh(o),t.set(i,[a])):s>=r.length?(a=new Jh(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`;function pv(o,t,e){let n=new Ec;const i=new ft,s=new ft,r=new Fe,a=new lc({depthPacking:nc}),l=new kf,c={},h=e.maxTextureSize,u={[ls]:yn,[yn]:ls,[le]:le},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ae;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new U(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uu;let m=this.type;this.render=function(T,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const M=o.getRenderTarget(),_=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),F=o.state;F.setBlending(rs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=m!==Ri&&this.type===Ri,X=m===Ri&&this.type!==Ri;for(let W=0,$=T.length;W<$;W++){const K=T[W],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const ct=k.getFrameExtents();if(i.multiply(ct),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ct.x),i.x=s.x*ct.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ct.y),i.y=s.y*ct.y,k.mapSize.y=s.y)),k.map===null||N===!0||X===!0){const ut=this.type!==Ri?{minFilter:Vn,magFilter:Vn}:{};k.map!==null&&k.map.dispose(),k.map=new Rs(i.x,i.y,ut),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}o.setRenderTarget(k.map),o.clear();const lt=k.getViewportCount();for(let ut=0;ut<lt;ut++){const Bt=k.getViewport(ut);r.set(s.x*Bt.x,s.y*Bt.y,s.x*Bt.z,s.y*Bt.w),F.viewport(r),k.updateMatrices(K,ut),n=k.getFrustum(),y(C,R,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===Ri&&x(k,R),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,o.setRenderTarget(M,_,L)};function x(T,C){const R=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rs(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,o.setRenderTarget(T.mapPass),o.clear(),o.renderBufferDirect(C,null,R,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,o.setRenderTarget(T.map),o.clear(),o.renderBufferDirect(C,null,R,f,v,null)}function w(T,C,R,M){let _=null;const L=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)_=L;else if(_=R.isPointLight===!0?l:a,o.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=_.uuid,N=C.uuid;let X=c[F];X===void 0&&(X={},c[F]=X);let W=X[N];W===void 0&&(W=_.clone(),X[N]=W,C.addEventListener("dispose",E)),_=W}if(_.visible=C.visible,_.wireframe=C.wireframe,M===Ri?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const F=o.properties.get(_);F.light=R}return _}function y(T,C,R,M,_){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Ri)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const N=t.update(T),X=T.material;if(Array.isArray(X)){const W=N.groups;for(let $=0,K=W.length;$<K;$++){const k=W[$],ct=X[k.materialIndex];if(ct&&ct.visible){const lt=w(T,ct,M,_);T.onBeforeShadow(o,T,C,R,N,lt,k),o.renderBufferDirect(R,null,N,lt,T,k),T.onAfterShadow(o,T,C,R,N,lt,k)}}}else if(X.visible){const W=w(T,X,M,_);T.onBeforeShadow(o,T,C,R,N,W,null),o.renderBufferDirect(R,null,N,W,T,null),T.onAfterShadow(o,T,C,R,N,W,null)}}const F=T.children;for(let N=0,X=F.length;N<X;N++)y(F[N],C,R,M,_)}function E(T){T.target.removeEventListener("dispose",E);for(const R in c){const M=c[R],_=T.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const mv={[xl]:wl,[yl]:bl,[Ml]:Sl,[mo]:_l,[wl]:xl,[bl]:yl,[Sl]:Ml,[_l]:mo};function gv(o,t){function e(){let A=!1;const I=new Fe;let B=null;const xt=new Fe(0,0,0,0);return{setMask:function(it){B!==it&&!A&&(o.colorMask(it,it,it,it),B=it)},setLocked:function(it){A=it},setClear:function(it,st,Vt,Kt,Le){Le===!0&&(it*=Kt,st*=Kt,Vt*=Kt),I.set(it,st,Vt,Kt),xt.equals(I)===!1&&(o.clearColor(it,st,Vt,Kt),xt.copy(I))},reset:function(){A=!1,B=null,xt.set(-1,0,0,0)}}}function n(){let A=!1,I=!1,B=null,xt=null,it=null;return{setReversed:function(st){if(I!==st){const Vt=t.get("EXT_clip_control");st?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),I=st;const Kt=it;it=null,this.setClear(Kt)}},getReversed:function(){return I},setTest:function(st){st?at(o.DEPTH_TEST):_t(o.DEPTH_TEST)},setMask:function(st){B!==st&&!A&&(o.depthMask(st),B=st)},setFunc:function(st){if(I&&(st=mv[st]),xt!==st){switch(st){case xl:o.depthFunc(o.NEVER);break;case wl:o.depthFunc(o.ALWAYS);break;case yl:o.depthFunc(o.LESS);break;case mo:o.depthFunc(o.LEQUAL);break;case Ml:o.depthFunc(o.EQUAL);break;case _l:o.depthFunc(o.GEQUAL);break;case bl:o.depthFunc(o.GREATER);break;case Sl:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=st}},setLocked:function(st){A=st},setClear:function(st){it!==st&&(I&&(st=1-st),o.clearDepth(st),it=st)},reset:function(){A=!1,B=null,xt=null,it=null,I=!1}}}function i(){let A=!1,I=null,B=null,xt=null,it=null,st=null,Vt=null,Kt=null,Le=null;return{setTest:function(Te){A||(Te?at(o.STENCIL_TEST):_t(o.STENCIL_TEST))},setMask:function(Te){I!==Te&&!A&&(o.stencilMask(Te),I=Te)},setFunc:function(Te,Qn,Xn){(B!==Te||xt!==Qn||it!==Xn)&&(o.stencilFunc(Te,Qn,Xn),B=Te,xt=Qn,it=Xn)},setOp:function(Te,Qn,Xn){(st!==Te||Vt!==Qn||Kt!==Xn)&&(o.stencilOp(Te,Qn,Xn),st=Te,Vt=Qn,Kt=Xn)},setLocked:function(Te){A=Te},setClear:function(Te){Le!==Te&&(o.clearStencil(Te),Le=Te)},reset:function(){A=!1,I=null,B=null,xt=null,it=null,st=null,Vt=null,Kt=null,Le=null}}}const s=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,w=null,y=null,E=null,T=null,C=new O(0,0,0),R=0,M=!1,_=null,L=null,F=null,N=null,X=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,K=0;const k=o.getParameter(o.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),$=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),$=K>=2);let ct=null,lt={};const ut=o.getParameter(o.SCISSOR_BOX),Bt=o.getParameter(o.VIEWPORT),zt=new Fe().fromArray(ut),St=new Fe().fromArray(Bt);function Rt(A,I,B,xt){const it=new Uint8Array(4),st=o.createTexture();o.bindTexture(A,st),o.texParameteri(A,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(A,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Vt=0;Vt<B;Vt++)A===o.TEXTURE_3D||A===o.TEXTURE_2D_ARRAY?o.texImage3D(I,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,it):o.texImage2D(I+Vt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,it);return st}const Y={};Y[o.TEXTURE_2D]=Rt(o.TEXTURE_2D,o.TEXTURE_2D,1),Y[o.TEXTURE_CUBE_MAP]=Rt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[o.TEXTURE_2D_ARRAY]=Rt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Y[o.TEXTURE_3D]=Rt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),at(o.DEPTH_TEST),r.setFunc(mo),ot(!1),nt(kc),at(o.CULL_FACE),Q(rs);function at(A){h[A]!==!0&&(o.enable(A),h[A]=!0)}function _t(A){h[A]!==!1&&(o.disable(A),h[A]=!1)}function yt(A,I){return u[A]!==I?(o.bindFramebuffer(A,I),u[A]=I,A===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=I),A===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=I),!0):!1}function wt(A,I){let B=f,xt=!1;if(A){B=d.get(I),B===void 0&&(B=[],d.set(I,B));const it=A.textures;if(B.length!==it.length||B[0]!==o.COLOR_ATTACHMENT0){for(let st=0,Vt=it.length;st<Vt;st++)B[st]=o.COLOR_ATTACHMENT0+st;B.length=it.length,xt=!0}}else B[0]!==o.BACK&&(B[0]=o.BACK,xt=!0);xt&&o.drawBuffers(B)}function Ft(A){return g!==A?(o.useProgram(A),g=A,!0):!1}const Lt={[ys]:o.FUNC_ADD,[Yd]:o.FUNC_SUBTRACT,[qd]:o.FUNC_REVERSE_SUBTRACT};Lt[$d]=o.MIN,Lt[Zd]=o.MAX;const z={[jd]:o.ZERO,[Kd]:o.ONE,[Jd]:o.SRC_COLOR,[gl]:o.SRC_ALPHA,[s0]:o.SRC_ALPHA_SATURATE,[n0]:o.DST_COLOR,[t0]:o.DST_ALPHA,[Qd]:o.ONE_MINUS_SRC_COLOR,[vl]:o.ONE_MINUS_SRC_ALPHA,[i0]:o.ONE_MINUS_DST_COLOR,[e0]:o.ONE_MINUS_DST_ALPHA,[o0]:o.CONSTANT_COLOR,[r0]:o.ONE_MINUS_CONSTANT_COLOR,[a0]:o.CONSTANT_ALPHA,[l0]:o.ONE_MINUS_CONSTANT_ALPHA};function Q(A,I,B,xt,it,st,Vt,Kt,Le,Te){if(A===rs){v===!0&&(_t(o.BLEND),v=!1);return}if(v===!1&&(at(o.BLEND),v=!0),A!==Xd){if(A!==p||Te!==M){if((m!==ys||y!==ys)&&(o.blendEquation(o.FUNC_ADD),m=ys,y=ys),Te)switch(A){case ui:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Re:o.blendFunc(o.ONE,o.ONE);break;case Bc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Hc:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case ui:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Re:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Bc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}x=null,w=null,E=null,T=null,C.set(0,0,0),R=0,p=A,M=Te}return}it=it||I,st=st||B,Vt=Vt||xt,(I!==m||it!==y)&&(o.blendEquationSeparate(Lt[I],Lt[it]),m=I,y=it),(B!==x||xt!==w||st!==E||Vt!==T)&&(o.blendFuncSeparate(z[B],z[xt],z[st],z[Vt]),x=B,w=xt,E=st,T=Vt),(Kt.equals(C)===!1||Le!==R)&&(o.blendColor(Kt.r,Kt.g,Kt.b,Le),C.copy(Kt),R=Le),p=A,M=!1}function tt(A,I){A.side===le?_t(o.CULL_FACE):at(o.CULL_FACE);let B=A.side===yn;I&&(B=!B),ot(B),A.blending===ui&&A.transparent===!1?Q(rs):Q(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),r.setFunc(A.depthFunc),r.setTest(A.depthTest),r.setMask(A.depthWrite),s.setMask(A.colorWrite);const xt=A.stencilWrite;a.setTest(xt),xt&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ht(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?at(o.SAMPLE_ALPHA_TO_COVERAGE):_t(o.SAMPLE_ALPHA_TO_COVERAGE)}function ot(A){_!==A&&(A?o.frontFace(o.CW):o.frontFace(o.CCW),_=A)}function nt(A){A!==Vd?(at(o.CULL_FACE),A!==L&&(A===kc?o.cullFace(o.BACK):A===Wd?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):_t(o.CULL_FACE),L=A}function bt(A){A!==F&&($&&o.lineWidth(A),F=A)}function ht(A,I,B){A?(at(o.POLYGON_OFFSET_FILL),(N!==I||X!==B)&&(o.polygonOffset(I,B),N=I,X=B)):_t(o.POLYGON_OFFSET_FILL)}function Tt(A){A?at(o.SCISSOR_TEST):_t(o.SCISSOR_TEST)}function Xt(A){A===void 0&&(A=o.TEXTURE0+W-1),ct!==A&&(o.activeTexture(A),ct=A)}function te(A,I,B){B===void 0&&(ct===null?B=o.TEXTURE0+W-1:B=ct);let xt=lt[B];xt===void 0&&(xt={type:void 0,texture:void 0},lt[B]=xt),(xt.type!==A||xt.texture!==I)&&(ct!==B&&(o.activeTexture(B),ct=B),o.bindTexture(A,I||Y[A]),xt.type=A,xt.texture=I)}function D(){const A=lt[ct];A!==void 0&&A.type!==void 0&&(o.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function S(){try{o.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function G(){try{o.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function q(){try{o.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function rt(){try{o.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Z(){try{o.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ht(){try{o.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function vt(){try{o.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Gt(){try{o.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ot(){try{o.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function mt(){try{o.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Dt(A){zt.equals(A)===!1&&(o.scissor(A.x,A.y,A.z,A.w),zt.copy(A))}function Jt(A){St.equals(A)===!1&&(o.viewport(A.x,A.y,A.z,A.w),St.copy(A))}function Yt(A,I){let B=c.get(I);B===void 0&&(B=new WeakMap,c.set(I,B));let xt=B.get(A);xt===void 0&&(xt=o.getUniformBlockIndex(I,A.name),B.set(A,xt))}function Pt(A,I){const xt=c.get(I).get(A);l.get(I)!==xt&&(o.uniformBlockBinding(I,xt,A.__bindingPointIndex),l.set(I,xt))}function Qt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},ct=null,lt={},u={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,w=null,y=null,E=null,T=null,C=new O(0,0,0),R=0,M=!1,_=null,L=null,F=null,N=null,X=null,zt.set(0,0,o.canvas.width,o.canvas.height),St.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:at,disable:_t,bindFramebuffer:yt,drawBuffers:wt,useProgram:Ft,setBlending:Q,setMaterial:tt,setFlipSided:ot,setCullFace:nt,setLineWidth:bt,setPolygonOffset:ht,setScissorTest:Tt,activeTexture:Xt,bindTexture:te,unbindTexture:D,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Ot,texImage3D:mt,updateUBOMapping:Yt,uniformBlockBinding:Pt,texStorage2D:vt,texStorage3D:Gt,texSubImage2D:q,texSubImage3D:rt,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ht,scissor:Dt,viewport:Jt,reset:Qt}}function vv(o,t,e,n,i,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,S){return f?new OffscreenCanvas(D,S):ta("canvas")}function v(D,S,G){let q=1;const rt=te(D);if((rt.width>G||rt.height>G)&&(q=G/Math.max(rt.width,rt.height)),q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Z=Math.floor(q*rt.width),Ht=Math.floor(q*rt.height);u===void 0&&(u=g(Z,Ht));const vt=S?g(Z,Ht):u;return vt.width=Z,vt.height=Ht,vt.getContext("2d").drawImage(D,0,0,Z,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Z+"x"+Ht+")."),vt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){o.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function w(D,S,G,q,rt=!1){if(D!==null){if(o[D]!==void 0)return o[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=S;if(S===o.RED&&(G===o.FLOAT&&(Z=o.R32F),G===o.HALF_FLOAT&&(Z=o.R16F),G===o.UNSIGNED_BYTE&&(Z=o.R8)),S===o.RED_INTEGER&&(G===o.UNSIGNED_BYTE&&(Z=o.R8UI),G===o.UNSIGNED_SHORT&&(Z=o.R16UI),G===o.UNSIGNED_INT&&(Z=o.R32UI),G===o.BYTE&&(Z=o.R8I),G===o.SHORT&&(Z=o.R16I),G===o.INT&&(Z=o.R32I)),S===o.RG&&(G===o.FLOAT&&(Z=o.RG32F),G===o.HALF_FLOAT&&(Z=o.RG16F),G===o.UNSIGNED_BYTE&&(Z=o.RG8)),S===o.RG_INTEGER&&(G===o.UNSIGNED_BYTE&&(Z=o.RG8UI),G===o.UNSIGNED_SHORT&&(Z=o.RG16UI),G===o.UNSIGNED_INT&&(Z=o.RG32UI),G===o.BYTE&&(Z=o.RG8I),G===o.SHORT&&(Z=o.RG16I),G===o.INT&&(Z=o.RG32I)),S===o.RGB_INTEGER&&(G===o.UNSIGNED_BYTE&&(Z=o.RGB8UI),G===o.UNSIGNED_SHORT&&(Z=o.RGB16UI),G===o.UNSIGNED_INT&&(Z=o.RGB32UI),G===o.BYTE&&(Z=o.RGB8I),G===o.SHORT&&(Z=o.RGB16I),G===o.INT&&(Z=o.RGB32I)),S===o.RGBA_INTEGER&&(G===o.UNSIGNED_BYTE&&(Z=o.RGBA8UI),G===o.UNSIGNED_SHORT&&(Z=o.RGBA16UI),G===o.UNSIGNED_INT&&(Z=o.RGBA32UI),G===o.BYTE&&(Z=o.RGBA8I),G===o.SHORT&&(Z=o.RGBA16I),G===o.INT&&(Z=o.RGBA32I)),S===o.RGB&&(G===o.UNSIGNED_INT_5_9_9_9_REV&&(Z=o.RGB9_E5),G===o.UNSIGNED_INT_10F_11F_11F_REV&&(Z=o.R11F_G11F_B10F)),S===o.RGBA){const Ht=rt?Jr:Ae.getTransfer(q);G===o.FLOAT&&(Z=o.RGBA32F),G===o.HALF_FLOAT&&(Z=o.RGBA16F),G===o.UNSIGNED_BYTE&&(Z=Ht===Ie?o.SRGB8_ALPHA8:o.RGBA8),G===o.UNSIGNED_SHORT_4_4_4_4&&(Z=o.RGBA4),G===o.UNSIGNED_SHORT_5_5_5_1&&(Z=o.RGB5_A1)}return(Z===o.R16F||Z===o.R32F||Z===o.RG16F||Z===o.RG32F||Z===o.RGBA16F||Z===o.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(D,S){let G;return D?S===null||S===Ps||S===qo?G=o.DEPTH24_STENCIL8:S===vi?G=o.DEPTH32F_STENCIL8:S===Yo&&(G=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ps||S===qo?G=o.DEPTH_COMPONENT24:S===vi?G=o.DEPTH_COMPONENT32F:S===Yo&&(G=o.DEPTH_COMPONENT16),G}function E(D,S){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==Vn&&D.minFilter!==li?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function T(D){const S=D.target;S.removeEventListener("dispose",T),R(S),S.isVideoTexture&&h.delete(S)}function C(D){const S=D.target;S.removeEventListener("dispose",C),_(S)}function R(D){const S=n.get(D);if(S.__webglInit===void 0)return;const G=D.source,q=d.get(G);if(q){const rt=q[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(D),Object.keys(q).length===0&&d.delete(G)}n.remove(D)}function M(D){const S=n.get(D);o.deleteTexture(S.__webglTexture);const G=D.source,q=d.get(G);delete q[S.__cacheKey],r.memory.textures--}function _(D){const S=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let rt=0;rt<S.__webglFramebuffer[q].length;rt++)o.deleteFramebuffer(S.__webglFramebuffer[q][rt]);else o.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&o.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)o.deleteFramebuffer(S.__webglFramebuffer[q]);else o.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&o.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&o.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&o.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&o.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=D.textures;for(let q=0,rt=G.length;q<rt;q++){const Z=n.get(G[q]);Z.__webglTexture&&(o.deleteTexture(Z.__webglTexture),r.memory.textures--),n.remove(G[q])}n.remove(D)}let L=0;function F(){L=0}function N(){const D=L;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),L+=1,D}function X(D){const S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function W(D,S){const G=n.get(D);if(D.isVideoTexture&&Tt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const q=D.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,D,S);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(o.TEXTURE_2D,G.__webglTexture,o.TEXTURE0+S)}function $(D,S){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Y(G,D,S);return}e.bindTexture(o.TEXTURE_2D_ARRAY,G.__webglTexture,o.TEXTURE0+S)}function K(D,S){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Y(G,D,S);return}e.bindTexture(o.TEXTURE_3D,G.__webglTexture,o.TEXTURE0+S)}function k(D,S){const G=n.get(D);if(D.version>0&&G.__version!==D.version){at(G,D,S);return}e.bindTexture(o.TEXTURE_CUBE_MAP,G.__webglTexture,o.TEXTURE0+S)}const ct={[xo]:o.REPEAT,[_s]:o.CLAMP_TO_EDGE,[Al]:o.MIRRORED_REPEAT},lt={[Vn]:o.NEAREST,[v0]:o.NEAREST_MIPMAP_NEAREST,[sr]:o.NEAREST_MIPMAP_LINEAR,[li]:o.LINEAR,[wa]:o.LINEAR_MIPMAP_NEAREST,[ns]:o.LINEAR_MIPMAP_LINEAR},ut={[y0]:o.NEVER,[E0]:o.ALWAYS,[M0]:o.LESS,[Xu]:o.LEQUAL,[_0]:o.EQUAL,[T0]:o.GEQUAL,[b0]:o.GREATER,[S0]:o.NOTEQUAL};function Bt(D,S){if(S.type===vi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===li||S.magFilter===wa||S.magFilter===sr||S.magFilter===ns||S.minFilter===li||S.minFilter===wa||S.minFilter===sr||S.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,ct[S.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,ct[S.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,ct[S.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,lt[S.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,lt[S.minFilter]),S.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Vn||S.minFilter!==sr&&S.minFilter!==ns||S.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");o.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function zt(D,S){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",T));const q=S.source;let rt=d.get(q);rt===void 0&&(rt={},d.set(q,rt));const Z=X(S);if(Z!==D.__cacheKey){rt[Z]===void 0&&(rt[Z]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,G=!0),rt[Z].usedTimes++;const Ht=rt[D.__cacheKey];Ht!==void 0&&(rt[D.__cacheKey].usedTimes--,Ht.usedTimes===0&&M(S)),D.__cacheKey=Z,D.__webglTexture=rt[Z].texture}return G}function St(D,S,G){return Math.floor(Math.floor(D/G)/S)}function Rt(D,S,G,q){const Z=D.updateRanges;if(Z.length===0)e.texSubImage2D(o.TEXTURE_2D,0,0,0,S.width,S.height,G,q,S.data);else{Z.sort((mt,Dt)=>mt.start-Dt.start);let Ht=0;for(let mt=1;mt<Z.length;mt++){const Dt=Z[Ht],Jt=Z[mt],Yt=Dt.start+Dt.count,Pt=St(Jt.start,S.width,4),Qt=St(Dt.start,S.width,4);Jt.start<=Yt+1&&Pt===Qt&&St(Jt.start+Jt.count-1,S.width,4)===Pt?Dt.count=Math.max(Dt.count,Jt.start+Jt.count-Dt.start):(++Ht,Z[Ht]=Jt)}Z.length=Ht+1;const vt=o.getParameter(o.UNPACK_ROW_LENGTH),Gt=o.getParameter(o.UNPACK_SKIP_PIXELS),Ot=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,S.width);for(let mt=0,Dt=Z.length;mt<Dt;mt++){const Jt=Z[mt],Yt=Math.floor(Jt.start/4),Pt=Math.ceil(Jt.count/4),Qt=Yt%S.width,A=Math.floor(Yt/S.width),I=Pt,B=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,Qt),o.pixelStorei(o.UNPACK_SKIP_ROWS,A),e.texSubImage2D(o.TEXTURE_2D,0,Qt,A,I,B,G,q,S.data)}D.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,vt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Gt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Ot)}}function Y(D,S,G){let q=o.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=o.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=o.TEXTURE_3D);const rt=zt(D,S),Z=S.source;e.bindTexture(q,D.__webglTexture,o.TEXTURE0+G);const Ht=n.get(Z);if(Z.version!==Ht.__version||rt===!0){e.activeTexture(o.TEXTURE0+G);const vt=Ae.getPrimaries(Ae.workingColorSpace),Gt=S.colorSpace===ts?null:Ae.getPrimaries(S.colorSpace),Ot=S.colorSpace===ts||vt===Gt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,S.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,S.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let mt=v(S.image,!1,i.maxTextureSize);mt=Xt(S,mt);const Dt=s.convert(S.format,S.colorSpace),Jt=s.convert(S.type);let Yt=w(S.internalFormat,Dt,Jt,S.colorSpace,S.isVideoTexture);Bt(q,S);let Pt;const Qt=S.mipmaps,A=S.isVideoTexture!==!0,I=Ht.__version===void 0||rt===!0,B=Z.dataReady,xt=E(S,mt);if(S.isDepthTexture)Yt=y(S.format===Zo,S.type),I&&(A?e.texStorage2D(o.TEXTURE_2D,1,Yt,mt.width,mt.height):e.texImage2D(o.TEXTURE_2D,0,Yt,mt.width,mt.height,0,Dt,Jt,null));else if(S.isDataTexture)if(Qt.length>0){A&&I&&e.texStorage2D(o.TEXTURE_2D,xt,Yt,Qt[0].width,Qt[0].height);for(let it=0,st=Qt.length;it<st;it++)Pt=Qt[it],A?B&&e.texSubImage2D(o.TEXTURE_2D,it,0,0,Pt.width,Pt.height,Dt,Jt,Pt.data):e.texImage2D(o.TEXTURE_2D,it,Yt,Pt.width,Pt.height,0,Dt,Jt,Pt.data);S.generateMipmaps=!1}else A?(I&&e.texStorage2D(o.TEXTURE_2D,xt,Yt,mt.width,mt.height),B&&Rt(S,mt,Dt,Jt)):e.texImage2D(o.TEXTURE_2D,0,Yt,mt.width,mt.height,0,Dt,Jt,mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){A&&I&&e.texStorage3D(o.TEXTURE_2D_ARRAY,xt,Yt,Qt[0].width,Qt[0].height,mt.depth);for(let it=0,st=Qt.length;it<st;it++)if(Pt=Qt[it],S.format!==ci)if(Dt!==null)if(A){if(B)if(S.layerUpdates.size>0){const Vt=Ch(Pt.width,Pt.height,S.format,S.type);for(const Kt of S.layerUpdates){const Le=Pt.data.subarray(Kt*Vt/Pt.data.BYTES_PER_ELEMENT,(Kt+1)*Vt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,it,0,0,Kt,Pt.width,Pt.height,1,Dt,Le)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,it,0,0,0,Pt.width,Pt.height,mt.depth,Dt,Pt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,it,Yt,Pt.width,Pt.height,mt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?B&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,it,0,0,0,Pt.width,Pt.height,mt.depth,Dt,Jt,Pt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,it,Yt,Pt.width,Pt.height,mt.depth,0,Dt,Jt,Pt.data)}else{A&&I&&e.texStorage2D(o.TEXTURE_2D,xt,Yt,Qt[0].width,Qt[0].height);for(let it=0,st=Qt.length;it<st;it++)Pt=Qt[it],S.format!==ci?Dt!==null?A?B&&e.compressedTexSubImage2D(o.TEXTURE_2D,it,0,0,Pt.width,Pt.height,Dt,Pt.data):e.compressedTexImage2D(o.TEXTURE_2D,it,Yt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?B&&e.texSubImage2D(o.TEXTURE_2D,it,0,0,Pt.width,Pt.height,Dt,Jt,Pt.data):e.texImage2D(o.TEXTURE_2D,it,Yt,Pt.width,Pt.height,0,Dt,Jt,Pt.data)}else if(S.isDataArrayTexture)if(A){if(I&&e.texStorage3D(o.TEXTURE_2D_ARRAY,xt,Yt,mt.width,mt.height,mt.depth),B)if(S.layerUpdates.size>0){const it=Ch(mt.width,mt.height,S.format,S.type);for(const st of S.layerUpdates){const Vt=mt.data.subarray(st*it/mt.data.BYTES_PER_ELEMENT,(st+1)*it/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,st,mt.width,mt.height,1,Dt,Jt,Vt)}S.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Dt,Jt,mt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Yt,mt.width,mt.height,mt.depth,0,Dt,Jt,mt.data);else if(S.isData3DTexture)A?(I&&e.texStorage3D(o.TEXTURE_3D,xt,Yt,mt.width,mt.height,mt.depth),B&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Dt,Jt,mt.data)):e.texImage3D(o.TEXTURE_3D,0,Yt,mt.width,mt.height,mt.depth,0,Dt,Jt,mt.data);else if(S.isFramebufferTexture){if(I)if(A)e.texStorage2D(o.TEXTURE_2D,xt,Yt,mt.width,mt.height);else{let it=mt.width,st=mt.height;for(let Vt=0;Vt<xt;Vt++)e.texImage2D(o.TEXTURE_2D,Vt,Yt,it,st,0,Dt,Jt,null),it>>=1,st>>=1}}else if(Qt.length>0){if(A&&I){const it=te(Qt[0]);e.texStorage2D(o.TEXTURE_2D,xt,Yt,it.width,it.height)}for(let it=0,st=Qt.length;it<st;it++)Pt=Qt[it],A?B&&e.texSubImage2D(o.TEXTURE_2D,it,0,0,Dt,Jt,Pt):e.texImage2D(o.TEXTURE_2D,it,Yt,Dt,Jt,Pt);S.generateMipmaps=!1}else if(A){if(I){const it=te(mt);e.texStorage2D(o.TEXTURE_2D,xt,Yt,it.width,it.height)}B&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,Dt,Jt,mt)}else e.texImage2D(o.TEXTURE_2D,0,Yt,Dt,Jt,mt);p(S)&&m(q),Ht.__version=Z.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function at(D,S,G){if(S.image.length!==6)return;const q=zt(D,S),rt=S.source;e.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+G);const Z=n.get(rt);if(rt.version!==Z.__version||q===!0){e.activeTexture(o.TEXTURE0+G);const Ht=Ae.getPrimaries(Ae.workingColorSpace),vt=S.colorSpace===ts?null:Ae.getPrimaries(S.colorSpace),Gt=S.colorSpace===ts||Ht===vt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,S.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,S.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);const Ot=S.isCompressedTexture||S.image[0].isCompressedTexture,mt=S.image[0]&&S.image[0].isDataTexture,Dt=[];for(let st=0;st<6;st++)!Ot&&!mt?Dt[st]=v(S.image[st],!0,i.maxCubemapSize):Dt[st]=mt?S.image[st].image:S.image[st],Dt[st]=Xt(S,Dt[st]);const Jt=Dt[0],Yt=s.convert(S.format,S.colorSpace),Pt=s.convert(S.type),Qt=w(S.internalFormat,Yt,Pt,S.colorSpace),A=S.isVideoTexture!==!0,I=Z.__version===void 0||q===!0,B=rt.dataReady;let xt=E(S,Jt);Bt(o.TEXTURE_CUBE_MAP,S);let it;if(Ot){A&&I&&e.texStorage2D(o.TEXTURE_CUBE_MAP,xt,Qt,Jt.width,Jt.height);for(let st=0;st<6;st++){it=Dt[st].mipmaps;for(let Vt=0;Vt<it.length;Vt++){const Kt=it[Vt];S.format!==ci?Yt!==null?A?B&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Vt,0,0,Kt.width,Kt.height,Yt,Kt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Vt,Qt,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Vt,0,0,Kt.width,Kt.height,Yt,Pt,Kt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Vt,Qt,Kt.width,Kt.height,0,Yt,Pt,Kt.data)}}}else{if(it=S.mipmaps,A&&I){it.length>0&&xt++;const st=te(Dt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,xt,Qt,st.width,st.height)}for(let st=0;st<6;st++)if(mt){A?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Dt[st].width,Dt[st].height,Yt,Pt,Dt[st].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Qt,Dt[st].width,Dt[st].height,0,Yt,Pt,Dt[st].data);for(let Vt=0;Vt<it.length;Vt++){const Le=it[Vt].image[st].image;A?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Vt+1,0,0,Le.width,Le.height,Yt,Pt,Le.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Vt+1,Qt,Le.width,Le.height,0,Yt,Pt,Le.data)}}else{A?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Yt,Pt,Dt[st]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Qt,Yt,Pt,Dt[st]);for(let Vt=0;Vt<it.length;Vt++){const Kt=it[Vt];A?B&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Vt+1,0,0,Yt,Pt,Kt.image[st]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+st,Vt+1,Qt,Yt,Pt,Kt.image[st])}}}p(S)&&m(o.TEXTURE_CUBE_MAP),Z.__version=rt.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function _t(D,S,G,q,rt,Z){const Ht=s.convert(G.format,G.colorSpace),vt=s.convert(G.type),Gt=w(G.internalFormat,Ht,vt,G.colorSpace),Ot=n.get(S),mt=n.get(G);if(mt.__renderTarget=S,!Ot.__hasExternalTextures){const Dt=Math.max(1,S.width>>Z),Jt=Math.max(1,S.height>>Z);rt===o.TEXTURE_3D||rt===o.TEXTURE_2D_ARRAY?e.texImage3D(rt,Z,Gt,Dt,Jt,S.depth,0,Ht,vt,null):e.texImage2D(rt,Z,Gt,Dt,Jt,0,Ht,vt,null)}e.bindFramebuffer(o.FRAMEBUFFER,D),ht(S)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,q,rt,mt.__webglTexture,0,bt(S)):(rt===o.TEXTURE_2D||rt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,q,rt,mt.__webglTexture,Z),e.bindFramebuffer(o.FRAMEBUFFER,null)}function yt(D,S,G){if(o.bindRenderbuffer(o.RENDERBUFFER,D),S.depthBuffer){const q=S.depthTexture,rt=q&&q.isDepthTexture?q.type:null,Z=y(S.stencilBuffer,rt),Ht=S.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=bt(S);ht(S)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,vt,Z,S.width,S.height):G?o.renderbufferStorageMultisample(o.RENDERBUFFER,vt,Z,S.width,S.height):o.renderbufferStorage(o.RENDERBUFFER,Z,S.width,S.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ht,o.RENDERBUFFER,D)}else{const q=S.textures;for(let rt=0;rt<q.length;rt++){const Z=q[rt],Ht=s.convert(Z.format,Z.colorSpace),vt=s.convert(Z.type),Gt=w(Z.internalFormat,Ht,vt,Z.colorSpace),Ot=bt(S);G&&ht(S)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,Gt,S.width,S.height):ht(S)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,Gt,S.width,S.height):o.renderbufferStorage(o.RENDERBUFFER,Gt,S.width,S.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function wt(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const rt=q.__webglTexture,Z=bt(S);if(S.depthTexture.format===$o)ht(S)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,rt,0,Z):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,rt,0);else if(S.depthTexture.format===Zo)ht(S)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,rt,0,Z):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Ft(D){const S=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){const q=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",rt)};q.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=q}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const q=D.texture.mipmaps;q&&q.length>0?wt(S.__webglFramebuffer[0],D):wt(S.__webglFramebuffer,D)}else if(G){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(o.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=o.createRenderbuffer(),yt(S.__webglDepthbuffer[q],D,!1);else{const rt=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[q];o.bindRenderbuffer(o.RENDERBUFFER,Z),o.framebufferRenderbuffer(o.FRAMEBUFFER,rt,o.RENDERBUFFER,Z)}}else{const q=D.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(o.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(o.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=o.createRenderbuffer(),yt(S.__webglDepthbuffer,D,!1);else{const rt=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Z),o.framebufferRenderbuffer(o.FRAMEBUFFER,rt,o.RENDERBUFFER,Z)}}e.bindFramebuffer(o.FRAMEBUFFER,null)}function Lt(D,S,G){const q=n.get(D);S!==void 0&&_t(q.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),G!==void 0&&Ft(D)}function z(D){const S=D.texture,G=n.get(D),q=n.get(S);D.addEventListener("dispose",C);const rt=D.textures,Z=D.isWebGLCubeRenderTarget===!0,Ht=rt.length>1;if(Ht||(q.__webglTexture===void 0&&(q.__webglTexture=o.createTexture()),q.__version=S.version,r.memory.textures++),Z){G.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[vt]=[];for(let Gt=0;Gt<S.mipmaps.length;Gt++)G.__webglFramebuffer[vt][Gt]=o.createFramebuffer()}else G.__webglFramebuffer[vt]=o.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let vt=0;vt<S.mipmaps.length;vt++)G.__webglFramebuffer[vt]=o.createFramebuffer()}else G.__webglFramebuffer=o.createFramebuffer();if(Ht)for(let vt=0,Gt=rt.length;vt<Gt;vt++){const Ot=n.get(rt[vt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=o.createTexture(),r.memory.textures++)}if(D.samples>0&&ht(D)===!1){G.__webglMultisampledFramebuffer=o.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let vt=0;vt<rt.length;vt++){const Gt=rt[vt];G.__webglColorRenderbuffer[vt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,G.__webglColorRenderbuffer[vt]);const Ot=s.convert(Gt.format,Gt.colorSpace),mt=s.convert(Gt.type),Dt=w(Gt.internalFormat,Ot,mt,Gt.colorSpace,D.isXRRenderTarget===!0),Jt=bt(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Dt,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.RENDERBUFFER,G.__webglColorRenderbuffer[vt])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=o.createRenderbuffer(),yt(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Z){e.bindTexture(o.TEXTURE_CUBE_MAP,q.__webglTexture),Bt(o.TEXTURE_CUBE_MAP,S);for(let vt=0;vt<6;vt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Gt=0;Gt<S.mipmaps.length;Gt++)_t(G.__webglFramebuffer[vt][Gt],D,S,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt);else _t(G.__webglFramebuffer[vt],D,S,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);p(S)&&m(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let vt=0,Gt=rt.length;vt<Gt;vt++){const Ot=rt[vt],mt=n.get(Ot);let Dt=o.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Dt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(Dt,mt.__webglTexture),Bt(Dt,Ot),_t(G.__webglFramebuffer,D,Ot,o.COLOR_ATTACHMENT0+vt,Dt,0),p(Ot)&&m(Dt)}e.unbindTexture()}else{let vt=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(vt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(vt,q.__webglTexture),Bt(vt,S),S.mipmaps&&S.mipmaps.length>0)for(let Gt=0;Gt<S.mipmaps.length;Gt++)_t(G.__webglFramebuffer[Gt],D,S,o.COLOR_ATTACHMENT0,vt,Gt);else _t(G.__webglFramebuffer,D,S,o.COLOR_ATTACHMENT0,vt,0);p(S)&&m(vt),e.unbindTexture()}D.depthBuffer&&Ft(D)}function Q(D){const S=D.textures;for(let G=0,q=S.length;G<q;G++){const rt=S[G];if(p(rt)){const Z=x(D),Ht=n.get(rt).__webglTexture;e.bindTexture(Z,Ht),m(Z),e.unbindTexture()}}}const tt=[],ot=[];function nt(D){if(D.samples>0){if(ht(D)===!1){const S=D.textures,G=D.width,q=D.height;let rt=o.COLOR_BUFFER_BIT;const Z=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ht=n.get(D),vt=S.length>1;if(vt)for(let Ot=0;Ot<S.length;Ot++)e.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);const Gt=D.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Ot=0;Ot<S.length;Ot++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=o.STENCIL_BUFFER_BIT)),vt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ht.__webglColorRenderbuffer[Ot]);const mt=n.get(S[Ot]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,mt,0)}o.blitFramebuffer(0,0,G,q,0,0,G,q,rt,o.NEAREST),l===!0&&(tt.length=0,ot.length=0,tt.push(o.COLOR_ATTACHMENT0+Ot),D.depthBuffer&&D.resolveDepthBuffer===!1&&(tt.push(Z),ot.push(Z),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,ot)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),vt)for(let Ot=0;Ot<S.length;Ot++){e.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,Ht.__webglColorRenderbuffer[Ot]);const mt=n.get(S[Ot]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,mt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const S=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[S])}}}function bt(D){return Math.min(i.maxSamples,D.samples)}function ht(D){const S=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Tt(D){const S=r.render.frame;h.get(D)!==S&&(h.set(D,S),D.update())}function Xt(D,S){const G=D.colorSpace,q=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==wo&&G!==ts&&(Ae.getTransfer(G)===Ie?(q!==ci||rt!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function te(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=$,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=Lt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ht}function xv(o,t){function e(n,i=ts){let s;const r=Ae.getTransfer(i);if(n===yi)return o.UNSIGNED_BYTE;if(n===xc)return o.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return o.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return o.BYTE;if(n===Ou)return o.SHORT;if(n===Yo)return o.UNSIGNED_SHORT;if(n===vc)return o.INT;if(n===Ps)return o.UNSIGNED_INT;if(n===vi)return o.FLOAT;if(n===er)return o.HALF_FLOAT;if(n===Hu)return o.ALPHA;if(n===Gu)return o.RGB;if(n===ci)return o.RGBA;if(n===$o)return o.DEPTH_COMPONENT;if(n===Zo)return o.DEPTH_STENCIL;if(n===yc)return o.RED;if(n===Mc)return o.RED_INTEGER;if(n===Vu)return o.RG;if(n===_c)return o.RG_INTEGER;if(n===bc)return o.RGBA_INTEGER;if(n===Wr||n===Xr||n===Yr||n===qr)if(r===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Wr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Wr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Pl||n===Rl||n===Ll)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Il||n===Ul)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Dl||n===Il)return r===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ul)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zl||n===Fl||n===Nl||n===Ol||n===kl||n===Bl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===Yl||n===ql||n===$l)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===zl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===jl||n===Kl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Zl)return r===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Ql||n===tc||n===ec)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Jl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qo?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`;class Mv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new od(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new hn({vertexShader:wv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _v extends Us{constructor(t,e){super();const n=this;let i=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new Mv,m={},x=e.getContextAttributes();let w=null,y=null;const E=[],T=[],C=new ft;let R=null;const M=new An;M.viewport=new Fe;const _=new An;_.viewport=new Fe;const L=[M,_],F=new Gf;let N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=E[Y];return at===void 0&&(at=new Ha,E[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=E[Y];return at===void 0&&(at=new Ha,E[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=E[Y];return at===void 0&&(at=new Ha,E[Y]=at),at.getHandSpace()};function W(Y){const at=T.indexOf(Y.inputSource);if(at===-1)return;const _t=E[at];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,c||r),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function $(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",K);for(let Y=0;Y<E.length;Y++){const at=T[Y];at!==null&&(T[Y]=null,E[Y].disconnect(at))}N=null,X=null,p.reset();for(const Y in m)delete m[Y];t.setRenderTarget(w),f=null,d=null,u=null,i=null,y=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",$),i.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,yt=null,wt=null;x.depth&&(wt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=x.stencil?Zo:$o,yt=x.stencil?qo:Ps);const Ft={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ft),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Rs(d.textureWidth,d.textureHeight,{format:ci,type:yi,depthTexture:new sd(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const _t={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Rs(f.framebufferWidth,f.framebufferHeight,{format:ci,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Rt.setContext(i),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Y){for(let at=0;at<Y.removed.length;at++){const _t=Y.removed[at],yt=T.indexOf(_t);yt>=0&&(T[yt]=null,E[yt].disconnect(_t))}for(let at=0;at<Y.added.length;at++){const _t=Y.added[at];let yt=T.indexOf(_t);if(yt===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=T.length){T.push(_t),yt=Ft;break}else if(T[Ft]===null){T[Ft]=_t,yt=Ft;break}if(yt===-1)break}const wt=E[yt];wt&&wt.connect(_t)}}const k=new b,ct=new b;function lt(Y,at,_t){k.setFromMatrixPosition(at.matrixWorld),ct.setFromMatrixPosition(_t.matrixWorld);const yt=k.distanceTo(ct),wt=at.projectionMatrix.elements,Ft=_t.projectionMatrix.elements,Lt=wt[14]/(wt[10]-1),z=wt[14]/(wt[10]+1),Q=(wt[9]+1)/wt[5],tt=(wt[9]-1)/wt[5],ot=(wt[8]-1)/wt[0],nt=(Ft[8]+1)/Ft[0],bt=Lt*ot,ht=Lt*nt,Tt=yt/(-ot+nt),Xt=Tt*-ot;if(at.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Xt),Y.translateZ(Tt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),wt[10]===-1)Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const te=Lt+Tt,D=z+Tt,S=bt-Xt,G=ht+(yt-Xt),q=Q*z/D*te,rt=tt*z/D*te;Y.projectionMatrix.makePerspective(S,G,q,rt,te,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ut(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let at=Y.near,_t=Y.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(_t=p.depthFar)),F.near=_.near=M.near=at,F.far=_.far=M.far=_t,(N!==F.near||X!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),N=F.near,X=F.far),F.layers.mask=Y.layers.mask|6,M.layers.mask=F.layers.mask&3,_.layers.mask=F.layers.mask&5;const yt=Y.parent,wt=F.cameras;ut(F,yt);for(let Ft=0;Ft<wt.length;Ft++)ut(wt[Ft],yt);wt.length===2?lt(F,M,_):F.projectionMatrix.copy(M.projectionMatrix),Bt(Y,F,yt)};function Bt(Y,at,_t){_t===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=sc*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Y){return m[Y]};let zt=null;function St(Y,at){if(h=at.getViewerPose(c||r),g=at,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let yt=!1;_t.length!==F.cameras.length&&(F.cameras.length=0,yt=!0);for(let z=0;z<_t.length;z++){const Q=_t[z];let tt=null;if(f!==null)tt=f.getViewport(Q);else{const nt=u.getViewSubImage(d,Q);tt=nt.viewport,z===0&&(t.setRenderTargetTextures(y,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(y))}let ot=L[z];ot===void 0&&(ot=new An,ot.layers.enable(z),ot.viewport=new Fe,L[z]=ot),ot.matrix.fromArray(Q.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Q.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(tt.x,tt.y,tt.width,tt.height),z===0&&(F.matrix.copy(ot.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),yt===!0&&F.cameras.push(ot)}const wt=i.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const z=u.getDepthInformation(_t[0]);z&&z.isValid&&z.texture&&p.init(z,i.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let z=0;z<_t.length;z++){const Q=_t[z].camera;if(Q){let tt=m[Q];tt||(tt=new od,m[Q]=tt);const ot=u.getCameraImage(Q);tt.sourceTexture=ot}}}}for(let _t=0;_t<E.length;_t++){const yt=T[_t],wt=E[_t];yt!==null&&wt!==void 0&&wt.update(yt,at,c||r)}zt&&zt(Y,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}const Rt=new yd;Rt.setAnimationLoop(St),this.setAnimationLoop=function(Y){zt=Y},this.dispose=function(){}}}const vs=new Rn,bv=new Ce;function Sv(o,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ku(o)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,w,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===yn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===yn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),w=x.envMap,y=x.envMapRotation;w&&(p.envMap.value=w,vs.copy(y),vs.x*=-1,vs.y*=-1,vs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),p.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(vs)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Tv(o,t,e,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,w){const y=w.program;n.uniformBlockBinding(x,y)}function c(x,w){let y=i[x.id];y===void 0&&(g(x),y=h(x),i[x.id]=y,x.addEventListener("dispose",p));const E=w.program;n.updateUBOMapping(x,E);const T=t.render.frame;s[x.id]!==T&&(d(x),s[x.id]=T)}function h(x){const w=u();x.__bindingPointIndex=w;const y=o.createBuffer(),E=x.__size,T=x.usage;return o.bindBuffer(o.UNIFORM_BUFFER,y),o.bufferData(o.UNIFORM_BUFFER,E,T),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,w,y),y}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const w=i[x.id],y=x.uniforms,E=x.__cache;o.bindBuffer(o.UNIFORM_BUFFER,w);for(let T=0,C=y.length;T<C;T++){const R=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,_=R.length;M<_;M++){const L=R[M];if(f(L,T,M,E)===!0){const F=L.__offset,N=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let W=0;W<N.length;W++){const $=N[W],K=v($);typeof $=="number"||typeof $=="boolean"?(L.__data[0]=$,o.bufferSubData(o.UNIFORM_BUFFER,F+X,L.__data)):$.isMatrix3?(L.__data[0]=$.elements[0],L.__data[1]=$.elements[1],L.__data[2]=$.elements[2],L.__data[3]=0,L.__data[4]=$.elements[3],L.__data[5]=$.elements[4],L.__data[6]=$.elements[5],L.__data[7]=0,L.__data[8]=$.elements[6],L.__data[9]=$.elements[7],L.__data[10]=$.elements[8],L.__data[11]=0):($.toArray(L.__data,X),X+=K.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,F,L.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(x,w,y,E){const T=x.value,C=w+"_"+y;if(E[C]===void 0)return typeof T=="number"||typeof T=="boolean"?E[C]=T:E[C]=T.clone(),!0;{const R=E[C];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return E[C]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(x){const w=x.uniforms;let y=0;const E=16;for(let C=0,R=w.length;C<R;C++){const M=Array.isArray(w[C])?w[C]:[w[C]];for(let _=0,L=M.length;_<L;_++){const F=M[_],N=Array.isArray(F.value)?F.value:[F.value];for(let X=0,W=N.length;X<W;X++){const $=N[X],K=v($),k=y%E,ct=k%K.boundary,lt=k+ct;y+=ct,lt!==0&&E-lt<K.storage&&(y+=E-lt),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=K.storage}}}const T=y%E;return T>0&&(y+=E-T),x.__size=y,x.__cache={},this}function v(x){const w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function p(x){const w=x.target;w.removeEventListener("dispose",p);const y=r.indexOf(w.__bindingPointIndex);r.splice(y,1),o.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function m(){for(const x in i)o.deleteBuffer(i[x]);r=[],i={},s={}}return{bind:l,update:c,dispose:m}}class Td{constructor(t={}){const{canvas:e=R0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const x=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let E=!1;this._outputColorSpace=je;let T=0,C=0,R=null,M=-1,_=null;const L=new Fe,F=new Fe;let N=null;const X=new O(0);let W=0,$=e.width,K=e.height,k=1,ct=null,lt=null;const ut=new Fe(0,0,$,K),Bt=new Fe(0,0,$,K);let zt=!1;const St=new Ec;let Rt=!1,Y=!1;const at=new Ce,_t=new b,yt=new Fe,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function Lt(){return R===null?k:1}let z=n;function Q(P,H){return e.getContext(P,H)}try{const P={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pc}`),e.addEventListener("webglcontextlost",B,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",it,!1),z===null){const H="webgl2";if(z=Q(H,P),z===null)throw Q(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let tt,ot,nt,bt,ht,Tt,Xt,te,D,S,G,q,rt,Z,Ht,vt,Gt,Ot,mt,Dt,Jt,Yt,Pt,Qt;function A(){tt=new Fg(z),tt.init(),Yt=new xv(z,tt),ot=new Pg(z,tt,t,Yt),nt=new gv(z,tt),ot.reversedDepthBuffer&&d&&nt.buffers.depth.setReversed(!0),bt=new kg(z),ht=new iv,Tt=new vv(z,tt,nt,ht,ot,Yt,bt),Xt=new Lg(y),te=new zg(y),D=new Xf(z),Pt=new Ag(z,D),S=new Ng(z,D,bt,Pt),G=new Hg(z,S,D,bt),mt=new Bg(z,ot,Tt),vt=new Rg(ht),q=new nv(y,Xt,te,tt,ot,Pt,vt),rt=new Sv(y,ht),Z=new ov,Ht=new uv(tt),Ot=new Eg(y,Xt,te,nt,G,f,l),Gt=new pv(y,G,ot),Qt=new Tv(z,bt,ot,nt),Dt=new Cg(z,tt,bt),Jt=new Og(z,tt,bt),bt.programs=q.programs,y.capabilities=ot,y.extensions=tt,y.properties=ht,y.renderLists=Z,y.shadowMap=Gt,y.state=nt,y.info=bt}A();const I=new _v(y,z);this.xr=I,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const P=tt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=tt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize($,K,!1))},this.getSize=function(P){return P.set($,K)},this.setSize=function(P,H,j=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=P,K=H,e.width=Math.floor(P*k),e.height=Math.floor(H*k),j===!0&&(e.style.width=P+"px",e.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set($*k,K*k).floor()},this.setDrawingBufferSize=function(P,H,j){$=P,K=H,k=j,e.width=Math.floor(P*j),e.height=Math.floor(H*j),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(ut)},this.setViewport=function(P,H,j,J){P.isVector4?ut.set(P.x,P.y,P.z,P.w):ut.set(P,H,j,J),nt.viewport(L.copy(ut).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(Bt)},this.setScissor=function(P,H,j,J){P.isVector4?Bt.set(P.x,P.y,P.z,P.w):Bt.set(P,H,j,J),nt.scissor(F.copy(Bt).multiplyScalar(k).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(P){nt.setScissorTest(zt=P)},this.setOpaqueSort=function(P){ct=P},this.setTransparentSort=function(P){lt=P},this.getClearColor=function(P){return P.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,j=!0){let J=0;if(P){let V=!1;if(R!==null){const At=R.texture.format;V=At===bc||At===_c||At===Mc}if(V){const At=R.texture.type,Wt=At===yi||At===Ps||At===Yo||At===qo||At===xc||At===wc,jt=Ot.getClearColor(),qt=Ot.getClearAlpha(),oe=jt.r,ce=jt.g,ee=jt.b;Wt?(g[0]=oe,g[1]=ce,g[2]=ee,g[3]=qt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=oe,v[1]=ce,v[2]=ee,v[3]=qt,z.clearBufferiv(z.COLOR,0,v))}else J|=z.COLOR_BUFFER_BIT}H&&(J|=z.DEPTH_BUFFER_BIT),j&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",B,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Ot.dispose(),Z.dispose(),Ht.dispose(),ht.dispose(),Xt.dispose(),te.dispose(),G.dispose(),Pt.dispose(),Qt.dispose(),q.dispose(),I.dispose(),I.removeEventListener("sessionstart",Xn),I.removeEventListener("sessionend",gt),Zt.stop()};function B(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const P=bt.autoReset,H=Gt.enabled,j=Gt.autoUpdate,J=Gt.needsUpdate,V=Gt.type;A(),bt.autoReset=P,Gt.enabled=H,Gt.autoUpdate=j,Gt.needsUpdate=J,Gt.type=V}function it(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function st(P){const H=P.target;H.removeEventListener("dispose",st),Vt(H)}function Vt(P){Kt(P),ht.remove(P)}function Kt(P){const H=ht.get(P).programs;H!==void 0&&(H.forEach(function(j){q.releaseProgram(j)}),P.isShaderMaterial&&q.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,j,J,V,At){H===null&&(H=wt);const Wt=V.isMesh&&V.matrixWorld.determinant()<0,jt=zd(P,H,j,J,V);nt.setMaterial(J,Wt);let qt=j.index,oe=1;if(J.wireframe===!0){if(qt=S.getWireframeAttribute(j),qt===void 0)return;oe=2}const ce=j.drawRange,ee=j.attributes.position;let we=ce.start*oe,De=(ce.start+ce.count)*oe;At!==null&&(we=Math.max(we,At.start*oe),De=Math.min(De,(At.start+At.count)*oe)),qt!==null?(we=Math.max(we,0),De=Math.min(De,qt.count)):ee!=null&&(we=Math.max(we,0),De=Math.min(De,ee.count));const qe=De-we;if(qe<0||qe===1/0)return;Pt.setup(V,J,jt,j,qt);let Be,Ne=Dt;if(qt!==null&&(Be=D.get(qt),Ne=Jt,Ne.setIndex(Be)),V.isMesh)J.wireframe===!0?(nt.setLineWidth(J.wireframeLinewidth*Lt()),Ne.setMode(z.LINES)):Ne.setMode(z.TRIANGLES);else if(V.isLine){let ie=J.linewidth;ie===void 0&&(ie=1),nt.setLineWidth(ie*Lt()),V.isLineSegments?Ne.setMode(z.LINES):V.isLineLoop?Ne.setMode(z.LINE_LOOP):Ne.setMode(z.LINE_STRIP)}else V.isPoints?Ne.setMode(z.POINTS):V.isSprite&&Ne.setMode(z.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)jo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const ie=V._multiDrawStarts,Ve=V._multiDrawCounts,Ee=V._multiDrawCount,On=qt?D.get(qt).bytesPerElement:1,Os=ht.get(J).currentProgram.getUniforms();for(let kn=0;kn<Ee;kn++)Os.setValue(z,"_gl_DrawID",kn),Ne.render(ie[kn]/On,Ve[kn])}else if(V.isInstancedMesh)Ne.renderInstances(we,qe,V.count);else if(j.isInstancedBufferGeometry){const ie=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ve=Math.min(j.instanceCount,ie);Ne.renderInstances(we,qe,Ve)}else Ne.render(we,qe)};function Le(P,H,j){P.transparent===!0&&P.side===le&&P.forceSinglePass===!1?(P.side=yn,P.needsUpdate=!0,Fs(P,H,j),P.side=ls,P.needsUpdate=!0,Fs(P,H,j),P.side=le):Fs(P,H,j)}this.compile=function(P,H,j=null){j===null&&(j=P),m=Ht.get(j),m.init(H),w.push(m),j.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),P!==j&&P.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const J=new Set;return P.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const At=V.material;if(At)if(Array.isArray(At))for(let Wt=0;Wt<At.length;Wt++){const jt=At[Wt];Le(jt,j,V),J.add(jt)}else Le(At,j,V),J.add(At)}),m=w.pop(),J},this.compileAsync=function(P,H,j=null){const J=this.compile(P,H,j);return new Promise(V=>{function At(){if(J.forEach(function(Wt){ht.get(Wt).currentProgram.isReady()&&J.delete(Wt)}),J.size===0){V(P);return}setTimeout(At,10)}tt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Te=null;function Qn(P){Te&&Te(P)}function Xn(){Zt.stop()}function gt(){Zt.start()}const Zt=new yd;Zt.setAnimationLoop(Qn),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(P){Te=P,I.setAnimationLoop(P),P===null?Zt.stop():Zt.start()},I.addEventListener("sessionstart",Xn),I.addEventListener("sessionend",gt),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(I.cameraAutoUpdate===!0&&I.updateCamera(H),H=I.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,H,R),m=Ht.get(P,w.length),m.init(H),w.push(m),at.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),St.setFromProjectionMatrix(at,xi,H.reversedDepth),Y=this.localClippingEnabled,Rt=vt.init(this.clippingPlanes,Y),p=Z.get(P,x.length),p.init(),x.push(p),I.enabled===!0&&I.isPresenting===!0){const At=y.xr.getDepthSensingMesh();At!==null&&de(At,H,-1/0,y.sortObjects)}de(P,H,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(ct,lt),Ft=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,Ft&&Ot.addToRenderList(p,P),this.info.render.frame++,Rt===!0&&vt.beginShadows();const j=m.state.shadowsArray;Gt.render(j,P,H),Rt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=p.opaque,V=p.transmissive;if(m.setupLights(),H.isArrayCamera){const At=H.cameras;if(V.length>0)for(let Wt=0,jt=At.length;Wt<jt;Wt++){const qt=At[Wt];Qe(J,V,P,qt)}Ft&&Ot.render(P);for(let Wt=0,jt=At.length;Wt<jt;Wt++){const qt=At[Wt];ti(p,P,qt,qt.viewport)}}else V.length>0&&Qe(J,V,P,H),Ft&&Ot.render(P),ti(p,P,H);R!==null&&C===0&&(Tt.updateMultisampleRenderTarget(R),Tt.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(y,P,H),Pt.resetDefaultState(),M=-1,_=null,w.pop(),w.length>0?(m=w[w.length-1],Rt===!0&&vt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function de(P,H,j,J){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||St.intersectsSprite(P)){J&&yt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(at);const Wt=G.update(P),jt=P.material;jt.visible&&p.push(P,Wt,jt,j,yt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||St.intersectsObject(P))){const Wt=G.update(P),jt=P.material;if(J&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),yt.copy(P.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),yt.copy(Wt.boundingSphere.center)),yt.applyMatrix4(P.matrixWorld).applyMatrix4(at)),Array.isArray(jt)){const qt=Wt.groups;for(let oe=0,ce=qt.length;oe<ce;oe++){const ee=qt[oe],we=jt[ee.materialIndex];we&&we.visible&&p.push(P,Wt,we,j,yt.z,ee)}}else jt.visible&&p.push(P,Wt,jt,j,yt.z,null)}}const At=P.children;for(let Wt=0,jt=At.length;Wt<jt;Wt++)de(At[Wt],H,j,J)}function ti(P,H,j,J){const V=P.opaque,At=P.transmissive,Wt=P.transparent;m.setupLightsView(j),Rt===!0&&vt.setGlobalState(y.clippingPlanes,j),J&&nt.viewport(L.copy(J)),V.length>0&&fn(V,H,j),At.length>0&&fn(At,H,j),Wt.length>0&&fn(Wt,H,j),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Qe(P,H,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Rs(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?er:yi,minFilter:ns,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const At=m.state.transmissionRenderTarget[J.id],Wt=J.viewport||L;At.setSize(Wt.z*y.transmissionResolutionScale,Wt.w*y.transmissionResolutionScale);const jt=y.getRenderTarget(),qt=y.getActiveCubeFace(),oe=y.getActiveMipmapLevel();y.setRenderTarget(At),y.getClearColor(X),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Ft&&Ot.render(j);const ce=y.toneMapping;y.toneMapping=as;const ee=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),Rt===!0&&vt.setGlobalState(y.clippingPlanes,J),fn(P,j,J),Tt.updateMultisampleRenderTarget(At),Tt.updateRenderTargetMipmap(At),tt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let De=0,qe=H.length;De<qe;De++){const Be=H[De],Ne=Be.object,ie=Be.geometry,Ve=Be.material,Ee=Be.group;if(Ve.side===le&&Ne.layers.test(J.layers)){const On=Ve.side;Ve.side=yn,Ve.needsUpdate=!0,Nn(Ne,j,J,ie,Ve,Ee),Ve.side=On,Ve.needsUpdate=!0,we=!0}}we===!0&&(Tt.updateMultisampleRenderTarget(At),Tt.updateRenderTargetMipmap(At))}y.setRenderTarget(jt,qt,oe),y.setClearColor(X,W),ee!==void 0&&(J.viewport=ee),y.toneMapping=ce}function fn(P,H,j){const J=H.isScene===!0?H.overrideMaterial:null;for(let V=0,At=P.length;V<At;V++){const Wt=P[V],jt=Wt.object,qt=Wt.geometry,oe=Wt.group;let ce=Wt.material;ce.allowOverride===!0&&J!==null&&(ce=J),jt.layers.test(j.layers)&&Nn(jt,H,j,qt,ce,oe)}}function Nn(P,H,j,J,V,At){P.onBeforeRender(y,H,j,J,V,At),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),V.onBeforeRender(y,H,j,J,P,At),V.transparent===!0&&V.side===le&&V.forceSinglePass===!1?(V.side=yn,V.needsUpdate=!0,y.renderBufferDirect(j,H,J,V,P,At),V.side=ls,V.needsUpdate=!0,y.renderBufferDirect(j,H,J,V,P,At),V.side=le):y.renderBufferDirect(j,H,J,V,P,At),P.onAfterRender(y,H,j,J,V,At)}function Fs(P,H,j){H.isScene!==!0&&(H=wt);const J=ht.get(P),V=m.state.lights,At=m.state.shadowsArray,Wt=V.state.version,jt=q.getParameters(P,V.state,At,H,j),qt=q.getProgramCacheKey(jt);let oe=J.programs;J.environment=P.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(P.isMeshStandardMaterial?te:Xt).get(P.envMap||J.environment),J.envMapRotation=J.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,oe===void 0&&(P.addEventListener("dispose",st),oe=new Map,J.programs=oe);let ce=oe.get(qt);if(ce!==void 0){if(J.currentProgram===ce&&J.lightsStateVersion===Wt)return Oc(P,jt),ce}else jt.uniforms=q.getUniforms(P),P.onBeforeCompile(jt,y),ce=q.acquireProgram(jt,qt),oe.set(qt,ce),J.uniforms=jt.uniforms;const ee=J.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ee.clippingPlanes=vt.uniform),Oc(P,jt),J.needsLights=Nd(P),J.lightsStateVersion=Wt,J.needsLights&&(ee.ambientLightColor.value=V.state.ambient,ee.lightProbe.value=V.state.probe,ee.directionalLights.value=V.state.directional,ee.directionalLightShadows.value=V.state.directionalShadow,ee.spotLights.value=V.state.spot,ee.spotLightShadows.value=V.state.spotShadow,ee.rectAreaLights.value=V.state.rectArea,ee.ltc_1.value=V.state.rectAreaLTC1,ee.ltc_2.value=V.state.rectAreaLTC2,ee.pointLights.value=V.state.point,ee.pointLightShadows.value=V.state.pointShadow,ee.hemisphereLights.value=V.state.hemi,ee.directionalShadowMap.value=V.state.directionalShadowMap,ee.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ee.spotShadowMap.value=V.state.spotShadowMap,ee.spotLightMatrix.value=V.state.spotLightMatrix,ee.spotLightMap.value=V.state.spotLightMap,ee.pointShadowMap.value=V.state.pointShadowMap,ee.pointShadowMatrix.value=V.state.pointShadowMatrix),J.currentProgram=ce,J.uniformsList=null,ce}function Ns(P){if(P.uniformsList===null){const H=P.currentProgram.getUniforms();P.uniformsList=jr.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Oc(P,H){const j=ht.get(P);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function zd(P,H,j,J,V){H.isScene!==!0&&(H=wt),Tt.resetTextureUnits();const At=H.fog,Wt=J.isMeshStandardMaterial?H.environment:null,jt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:wo,qt=(J.isMeshStandardMaterial?te:Xt).get(J.envMap||Wt),oe=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ce=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ee=!!j.morphAttributes.position,we=!!j.morphAttributes.normal,De=!!j.morphAttributes.color;let qe=as;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(qe=y.toneMapping);const Be=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ne=Be!==void 0?Be.length:0,ie=ht.get(J),Ve=m.state.lights;if(Rt===!0&&(Y===!0||P!==_)){const bn=P===_&&J.id===M;vt.setState(J,P,bn)}let Ee=!1;J.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==Ve.state.version||ie.outputColorSpace!==jt||V.isBatchedMesh&&ie.batching===!1||!V.isBatchedMesh&&ie.batching===!0||V.isBatchedMesh&&ie.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ie.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ie.instancing===!1||!V.isInstancedMesh&&ie.instancing===!0||V.isSkinnedMesh&&ie.skinning===!1||!V.isSkinnedMesh&&ie.skinning===!0||V.isInstancedMesh&&ie.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ie.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ie.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ie.instancingMorph===!1&&V.morphTexture!==null||ie.envMap!==qt||J.fog===!0&&ie.fog!==At||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==vt.numPlanes||ie.numIntersection!==vt.numIntersection)||ie.vertexAlphas!==oe||ie.vertexTangents!==ce||ie.morphTargets!==ee||ie.morphNormals!==we||ie.morphColors!==De||ie.toneMapping!==qe||ie.morphTargetsCount!==Ne)&&(Ee=!0):(Ee=!0,ie.__version=J.version);let On=ie.currentProgram;Ee===!0&&(On=Fs(J,H,V));let Os=!1,kn=!1,Eo=!1;const We=On.getUniforms(),Yn=ie.uniforms;if(nt.useProgram(On.program)&&(Os=!0,kn=!0,Eo=!0),J.id!==M&&(M=J.id,kn=!0),Os||_!==P){nt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),We.setValue(z,"projectionMatrix",P.projectionMatrix),We.setValue(z,"viewMatrix",P.matrixWorldInverse);const In=We.map.cameraPosition;In!==void 0&&In.setValue(z,_t.setFromMatrixPosition(P.matrixWorld)),ot.logarithmicDepthBuffer&&We.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&We.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,kn=!0,Eo=!0)}if(V.isSkinnedMesh){We.setOptional(z,V,"bindMatrix"),We.setOptional(z,V,"bindMatrixInverse");const bn=V.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),We.setValue(z,"boneTexture",bn.boneTexture,Tt))}V.isBatchedMesh&&(We.setOptional(z,V,"batchingTexture"),We.setValue(z,"batchingTexture",V._matricesTexture,Tt),We.setOptional(z,V,"batchingIdTexture"),We.setValue(z,"batchingIdTexture",V._indirectTexture,Tt),We.setOptional(z,V,"batchingColorTexture"),V._colorsTexture!==null&&We.setValue(z,"batchingColorTexture",V._colorsTexture,Tt));const qn=j.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&mt.update(V,j,On),(kn||ie.receiveShadow!==V.receiveShadow)&&(ie.receiveShadow=V.receiveShadow,We.setValue(z,"receiveShadow",V.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Yn.envMap.value=qt,Yn.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(Yn.envMapIntensity.value=H.environmentIntensity),kn&&(We.setValue(z,"toneMappingExposure",y.toneMappingExposure),ie.needsLights&&Fd(Yn,Eo),At&&J.fog===!0&&rt.refreshFogUniforms(Yn,At),rt.refreshMaterialUniforms(Yn,J,k,K,m.state.transmissionRenderTarget[P.id]),jr.upload(z,Ns(ie),Yn,Tt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(jr.upload(z,Ns(ie),Yn,Tt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&We.setValue(z,"center",V.center),We.setValue(z,"modelViewMatrix",V.modelViewMatrix),We.setValue(z,"normalMatrix",V.normalMatrix),We.setValue(z,"modelMatrix",V.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const bn=J.uniformsGroups;for(let In=0,xa=bn.length;In<xa;In++){const us=bn[In];Qt.update(us,On),Qt.bind(us,On)}}return On}function Fd(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Nd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,H,j){const J=ht.get(P);J.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ht.get(P.texture).__webglTexture=H,ht.get(P.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){const j=ht.get(P);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};const Od=z.createFramebuffer();this.setRenderTarget=function(P,H=0,j=0){R=P,T=H,C=j;let J=!0,V=null,At=!1,Wt=!1;if(P){const qt=ht.get(P);if(qt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(z.FRAMEBUFFER,null),J=!1;else if(qt.__webglFramebuffer===void 0)Tt.setupRenderTarget(P);else if(qt.__hasExternalTextures)Tt.rebindTextures(P,ht.get(P.texture).__webglTexture,ht.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ee=P.depthTexture;if(qt.__boundDepthTexture!==ee){if(ee!==null&&ht.has(ee)&&(P.width!==ee.image.width||P.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(P)}}const oe=P.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Wt=!0);const ce=ht.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ce[H])?V=ce[H][j]:V=ce[H],At=!0):P.samples>0&&Tt.useMultisampledRTT(P)===!1?V=ht.get(P).__webglMultisampledFramebuffer:Array.isArray(ce)?V=ce[j]:V=ce,L.copy(P.viewport),F.copy(P.scissor),N=P.scissorTest}else L.copy(ut).multiplyScalar(k).floor(),F.copy(Bt).multiplyScalar(k).floor(),N=zt;if(j!==0&&(V=Od),nt.bindFramebuffer(z.FRAMEBUFFER,V)&&J&&nt.drawBuffers(P,V),nt.viewport(L),nt.scissor(F),nt.setScissorTest(N),At){const qt=ht.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,qt.__webglTexture,j)}else if(Wt){const qt=H;for(let oe=0;oe<P.textures.length;oe++){const ce=ht.get(P.textures[oe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+oe,ce.__webglTexture,j,qt)}}else if(P!==null&&j!==0){const qt=ht.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qt.__webglTexture,j)}M=-1},this.readRenderTargetPixels=function(P,H,j,J,V,At,Wt,jt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Wt!==void 0&&(qt=qt[Wt]),qt){nt.bindFramebuffer(z.FRAMEBUFFER,qt);try{const oe=P.textures[jt],ce=oe.format,ee=oe.type;if(!ot.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-J&&j>=0&&j<=P.height-V&&(P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+jt),z.readPixels(H,j,J,V,Yt.convert(ce),Yt.convert(ee),At))}finally{const oe=R!==null?ht.get(R).__webglFramebuffer:null;nt.bindFramebuffer(z.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(P,H,j,J,V,At,Wt,jt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Wt!==void 0&&(qt=qt[Wt]),qt)if(H>=0&&H<=P.width-J&&j>=0&&j<=P.height-V){nt.bindFramebuffer(z.FRAMEBUFFER,qt);const oe=P.textures[jt],ce=oe.format,ee=oe.type;if(!ot.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,we),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+jt),z.readPixels(H,j,J,V,Yt.convert(ce),Yt.convert(ee),0);const De=R!==null?ht.get(R).__webglFramebuffer:null;nt.bindFramebuffer(z.FRAMEBUFFER,De);const qe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await L0(z,qe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,we),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.deleteBuffer(we),z.deleteSync(qe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,j=0){const J=Math.pow(2,-j),V=Math.floor(P.image.width*J),At=Math.floor(P.image.height*J),Wt=H!==null?H.x:0,jt=H!==null?H.y:0;Tt.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Wt,jt,V,At),nt.unbindTexture()};const kd=z.createFramebuffer(),Bd=z.createFramebuffer();this.copyTextureToTexture=function(P,H,j=null,J=null,V=0,At=null){At===null&&(V!==0?(jo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=V,V=0):At=0);let Wt,jt,qt,oe,ce,ee,we,De,qe;const Be=P.isCompressedTexture?P.mipmaps[At]:P.image;if(j!==null)Wt=j.max.x-j.min.x,jt=j.max.y-j.min.y,qt=j.isBox3?j.max.z-j.min.z:1,oe=j.min.x,ce=j.min.y,ee=j.isBox3?j.min.z:0;else{const qn=Math.pow(2,-V);Wt=Math.floor(Be.width*qn),jt=Math.floor(Be.height*qn),P.isDataArrayTexture?qt=Be.depth:P.isData3DTexture?qt=Math.floor(Be.depth*qn):qt=1,oe=0,ce=0,ee=0}J!==null?(we=J.x,De=J.y,qe=J.z):(we=0,De=0,qe=0);const Ne=Yt.convert(H.format),ie=Yt.convert(H.type);let Ve;H.isData3DTexture?(Tt.setTexture3D(H,0),Ve=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Tt.setTexture2DArray(H,0),Ve=z.TEXTURE_2D_ARRAY):(Tt.setTexture2D(H,0),Ve=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);const Ee=z.getParameter(z.UNPACK_ROW_LENGTH),On=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Os=z.getParameter(z.UNPACK_SKIP_PIXELS),kn=z.getParameter(z.UNPACK_SKIP_ROWS),Eo=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Be.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Be.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,oe),z.pixelStorei(z.UNPACK_SKIP_ROWS,ce),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ee);const We=P.isDataArrayTexture||P.isData3DTexture,Yn=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){const qn=ht.get(P),bn=ht.get(H),In=ht.get(qn.__renderTarget),xa=ht.get(bn.__renderTarget);nt.bindFramebuffer(z.READ_FRAMEBUFFER,In.__webglFramebuffer),nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,xa.__webglFramebuffer);for(let us=0;us<qt;us++)We&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.get(P).__webglTexture,V,ee+us),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.get(H).__webglTexture,At,qe+us)),z.blitFramebuffer(oe,ce,Wt,jt,we,De,Wt,jt,z.DEPTH_BUFFER_BIT,z.NEAREST);nt.bindFramebuffer(z.READ_FRAMEBUFFER,null),nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(V!==0||P.isRenderTargetTexture||ht.has(P)){const qn=ht.get(P),bn=ht.get(H);nt.bindFramebuffer(z.READ_FRAMEBUFFER,kd),nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Bd);for(let In=0;In<qt;In++)We?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qn.__webglTexture,V,ee+In):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qn.__webglTexture,V),Yn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bn.__webglTexture,At,qe+In):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bn.__webglTexture,At),V!==0?z.blitFramebuffer(oe,ce,Wt,jt,we,De,Wt,jt,z.COLOR_BUFFER_BIT,z.NEAREST):Yn?z.copyTexSubImage3D(Ve,At,we,De,qe+In,oe,ce,Wt,jt):z.copyTexSubImage2D(Ve,At,we,De,oe,ce,Wt,jt);nt.bindFramebuffer(z.READ_FRAMEBUFFER,null),nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Yn?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Ve,At,we,De,qe,Wt,jt,qt,Ne,ie,Be.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(Ve,At,we,De,qe,Wt,jt,qt,Ne,Be.data):z.texSubImage3D(Ve,At,we,De,qe,Wt,jt,qt,Ne,ie,Be):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,we,De,Wt,jt,Ne,ie,Be.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,we,De,Be.width,Be.height,Ne,Be.data):z.texSubImage2D(z.TEXTURE_2D,At,we,De,Wt,jt,Ne,ie,Be);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ee),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,On),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Os),z.pixelStorei(z.UNPACK_SKIP_ROWS,kn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Eo),At===0&&H.generateMipmaps&&z.generateMipmap(Ve),nt.unbindTexture()},this.initRenderTarget=function(P){ht.get(P).__webglFramebuffer===void 0&&Tt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Tt.setTextureCube(P,0):P.isData3DTexture?Tt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Tt.setTexture2DArray(P,0):Tt.setTexture2D(P,0),nt.unbindTexture()},this.resetState=function(){T=0,C=0,R=null,nt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}const Qh={type:"change"},Ic={type:"start"},Ed={type:"end"},Fr=new nr,tu=new Di,Ev=Math.cos(70*P0.DEG2RAD),en=new b,Un=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nl=1e-6;class Av extends Vf{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new b,this.cursor=new b,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:co.ROTATE,MIDDLE:co.DOLLY,RIGHT:co.PAN},this.touches={ONE:oo.ROTATE,TWO:oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new b,this._lastQuaternion=new Pe,this._lastTargetPosition=new b,this._quat=new Pe().setFromUnitVectors(t.up,new b(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ah,this._sphericalDelta=new Ah,this._scale=1,this._panOffset=new b,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new b,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Pv.bind(this),this._onPointerDown=Cv.bind(this),this._onPointerUp=Rv.bind(this),this._onContextMenu=Nv.bind(this),this._onMouseWheel=Iv.bind(this),this._onKeyDown=Uv.bind(this),this._onTouchStart=zv.bind(this),this._onTouchMove=Fv.bind(this),this._onMouseDown=Lv.bind(this),this._onMouseMove=Dv.bind(this),this._interceptControlDown=Ov.bind(this),this._interceptControlUp=kv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qh),this.update(),this.state=ze.NONE}update(t=null){const e=this.object.position;en.copy(e).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),i<-Math.PI?i+=Un:i>Math.PI&&(i-=Un),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),e.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=en.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new b(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new b(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Fr.origin.copy(this.object.position),Fr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fr.direction))<Ev?this.object.lookAt(this.target):(tu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fr.intersectPlane(tu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>nl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nl||this._lastTargetPosition.distanceToSquared(this.target)>nl?(this.dispatchEvent(Qh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Un/60*this.autoRotateSpeed*t:Un/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){en.setFromMatrixColumn(e,0),en.multiplyScalar(-t),this._panOffset.add(en)}_panUp(t,e){this.screenSpacePanning===!0?en.setFromMatrixColumn(e,1):(en.setFromMatrixColumn(e,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(t),this._panOffset.add(en)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;en.copy(i).sub(this.target);let s=en.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,r=n.width,a=n.height;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Cv(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function Pv(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function Rv(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ed),this.state=ze.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Lv(o){let t;switch(o.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case co.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=ze.DOLLY;break;case co.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=ze.ROTATE}break;case co.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Ic)}function Dv(o){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function Iv(o){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(o.preventDefault(),this.dispatchEvent(Ic),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Ed))}function Uv(o){this.enabled!==!1&&this._handleKeyDown(o)}function zv(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=ze.TOUCH_ROTATE;break;case oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=ze.TOUCH_DOLLY_PAN;break;case oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Ic)}function Fv(o){switch(this._trackPointer(o),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=ze.NONE}}function Nv(o){this.enabled!==!1&&o.preventDefault()}function Ov(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function kv(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ne=(o,t,e)=>Math.min(e,Math.max(t,o)),ai=(o,t,e)=>o+(t-o)*e,Bv=(o,t,e)=>ne((e-o)/(t-o),0,1),he=(o,t,e)=>{const n=Bv(o,t,e);return n*n*(3-2*n)},il=(o,t,e,n)=>ai(o,t,1-Math.exp(-e*n)),ma=o=>1-Math.pow(1-o,3),eu=o=>o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2,Hv=o=>{if(o===0||o===1)return o;const t=2*Math.PI/3;return Math.pow(2,-10*o)*Math.sin((o*10-.75)*t)+1},Mt=Math.PI*2;function Se(o){let t=o>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Is(o=1337){const t=Se(o),e=new Uint8Array(512),n=new Uint8Array(256);for(let r=0;r<256;r++)n[r]=r;for(let r=255;r>0;r--){const a=Math.floor(t()*(r+1)),l=n[r];n[r]=n[a],n[a]=l}for(let r=0;r<512;r++)e[r]=n[r&255];const i=r=>r*r*r*(r*(r*6-15)+10),s=(r,a,l)=>{switch(r&7){case 0:return a+l;case 1:return-a+l;case 2:return a-l;case 3:return-a-l;case 4:return a;case 5:return-a;case 6:return l;default:return-l}};return function(a,l){const c=Math.floor(a)&255,h=Math.floor(l)&255,u=a-Math.floor(a),d=l-Math.floor(l),f=i(u),g=i(d),v=e[e[c]+h],p=e[e[c]+h+1],m=e[e[c+1]+h],x=e[e[c+1]+h+1],w=ai(s(v,u,d),s(m,u-1,d),f),y=ai(s(p,u,d-1),s(x,u-1,d-1),f);return ai(w,y,g)*.7071}}function ki(o,t,e,n=4,i=2,s=.5){let r=1,a=1,l=0,c=0;for(let h=0;h<n;h++)l+=o(t*a,e*a)*r,c+=r,r*=s,a*=i;return l/c}function Xo(o,t,e,n,i){const s=o-e,r=t-n;return Math.exp(-(s*s+r*r)/(2*i*i))}const pe={radius:9.4,seed:20261207,topY:.12},Et={x:3.9,z:2.3,waterY:.62,radius:2.08},xn={width:.86,banks:1.65,startY:Et.waterY-.012,endY:.43},gn={x:.814,z:.581},nu=9.52,Xe={x:gn.x*nu,z:gn.z*nu,y:.43},Go=.24,so=.95,Gv=Go*Math.tan(so/2),hi={x:-2.35,z:1.7,height:1.03},Ad=[{id:"hazel",name:"Hazel Cottage",subtitle:"a warm little burrow",x:-4.25,z:2.35,rotation:.42,type:"cottage"},{id:"round",name:"The Round House",subtitle:"soup always on the stove",x:-1.5,z:3.8,rotation:.12,type:"round"},{id:"tower",name:"Fern Tower",subtitle:"where the stars come to read",x:-.7,z:.75,rotation:-.32,type:"tower"}],Jn={x:-3.55,z:-1.65},Zn={x:-6.15,z:-1.15},ao={x:-3.15,z:4.4},Ji={x:-1.35,z:-4.15},sl={x:9.5,z:4.4,y:6.3},Tn={camera:{x:17.8,y:9.6,z:21.8},target:{x:.1,y:.2,z:0},intro:{x:24.5,y:16.5,z:29.5}},ss={main:[{x:-4,z:3.25},{x:-2.85,z:3.95},{x:-1.35,z:4.3},{x:.15,z:3.7},{x:1.55,z:3.15},{x:2.85,z:2.85}],tower:[{x:-2.35,z:3.75},{x:-1.9,z:2.55},{x:-1.3,z:1.75},{x:-1,z:1.25}]},Nr=[{x:Et.x+.35,z:Et.z+.24},{x:5.5,z:3.35},{x:6.05,z:3.78},{x:6.8,z:4.5},{x:Xe.x,z:Xe.z}],iu=64,Ke=(()=>{const o=[Nr[0],...Nr,Nr[Nr.length-1]],t=o.length-3,e=[];for(let n=0;n<=iu;n++){const i=n/iu,s=i*t,r=Math.min(Math.floor(s),t-1),a=s-r,l=o[r],c=o[r+1],h=o[r+2],u=o[r+3],d=a*a,f=d*a,g=.5*(2*c.x+(-l.x+h.x)*a+(2*l.x-5*c.x+4*h.x-u.x)*d+(-l.x+3*c.x-3*h.x+u.x)*f),v=.5*(2*c.z+(-l.z+h.z)*a+(2*l.z-5*c.z+4*h.z-u.z)*d+(-l.z+3*c.z-3*h.z+u.z)*f);e.push({x:g,z:v,t:i})}return e})();function Kr(o){return xn.startY+(xn.endY-xn.startY)*he(0,1,o)}function zi(o,t){let e={dist:1/0,t:0,x:0,z:0};for(let n=0;n<Ke.length-1;n++){const i=Ke[n],s=Ke[n+1],r=s.x-i.x,a=s.z-i.z,l=r*r+a*a||1,c=ne(((o-i.x)*r+(t-i.z)*a)/l,0,1),h=i.x+r*c,u=i.z+a*c,d=Math.hypot(o-h,t-u);d<e.dist&&(e={dist:d,t:i.t+(s.t-i.t)*c,x:h,z:u})}return e}function os(o,t){return Math.hypot(o-Et.x,t-Et.z)}const ra={sunny:{label:"Sunny",blurb:"Clear skies and a soft breeze."},rainy:{label:"Rainy",blurb:"A gentle rain settles in."},snowy:{label:"Snowy",blurb:"Quiet snow drifts over the hills."},stormy:{label:"Stormy",blurb:"Thunder rolls across the island."}},xe=Mt;class Vv{constructor({container:t,lowPower:e=!1}){fi(this,"resize",()=>{const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.renderer.setPixelRatio(this.pixelRatio)});this.container=t,this.lowPower=e,this.dprCap=e?1.4:1.9,this.pixelRatio=Math.min(window.devicePixelRatio||1,this.dprCap),this.frameTimes=[],this.qualityTimer=0,this.onPixelRatioChange=null,this.renderer=new Td({antialias:!e,powerPreference:"high-performance",stencil:!1,alpha:!1}),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(t.clientWidth,t.clientHeight,!1),this.renderer.outputColorSpace=je,this.renderer.toneMapping=gc,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mc,this.renderer.domElement.classList.add("world-canvas"),this.renderer.domElement.setAttribute("aria-label","A tiny floating island. Drag to orbit, scroll to zoom."),t.appendChild(this.renderer.domElement),this.scene=new ua,this.camera=new An(41,1,.4,420),this.camera.position.set(Tn.intro.x,Tn.intro.y,Tn.intro.z),this.controls=new Av(this.camera,this.renderer.domElement),this.controls.target.set(Tn.target.x,Tn.target.y,Tn.target.z),this.controls.enableDamping=!0,this.controls.dampingFactor=.062,this.controls.enablePan=!1,this.controls.minDistance=10.5,this.controls.maxDistance=43,this.controls.minPolarAngle=.22,this.controls.maxPolarAngle=1.42,this.controls.rotateSpeed=.72,this.controls.zoomSpeed=.8,this.controls.enabled=!1,this.controls.update(),this.homePosition=new b(Tn.camera.x,Tn.camera.y,Tn.camera.z),this.homeTarget=new b(Tn.target.x,Tn.target.y,Tn.target.z),this.introActive=!0,this.introTime=0,this.introDuration=3.4,this.introFrom=new b(Tn.intro.x,Tn.intro.y,Tn.intro.z),this.introTo=this.homePosition.clone(),this.introTarget=this.homeTarget.clone(),this.tweenActive=!1,this.tweenTime=0,this.tweenDuration=1.4,this.tweenFromPos=new b,this.tweenToPos=new b,this.tweenFromTarget=new b,this.tweenToTarget=new b,this.camera.lookAt(this.controls.target),this.controls.addEventListener("start",()=>this.skipIntro()),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t),window.addEventListener("orientationchange",this.resize),this.resize()}skipIntro(){this.introActive&&(this.introActive=!1,this.camera.position.copy(this.homePosition),this.controls.target.copy(this.homeTarget),this.controls.enabled=!0,this.controls.update())}flyHome(t=1.6){this.introActive&&this.skipIntro(),this.tweenActive=!0,this.tweenTime=0,this.tweenDuration=t,this.tweenFromPos.copy(this.camera.position),this.tweenToPos.copy(this.homePosition),this.tweenFromTarget.copy(this.controls.target),this.tweenToTarget.copy(this.homeTarget),this.controls.enabled=!1}update(t){if(this.introActive){this.introTime+=t;const e=ne(this.introTime/this.introDuration,0,1),n=eu(e);this.camera.position.lerpVectors(this.introFrom,this.introTo,n),this.camera.lookAt(this.introTarget),e>=1&&(this.introActive=!1,this.controls.target.copy(this.homeTarget),this.controls.enabled=!0,this.controls.update());return}if(this.tweenActive){this.tweenTime+=t;const e=ne(this.tweenTime/this.tweenDuration,0,1),n=eu(e);this.camera.position.lerpVectors(this.tweenFromPos,this.tweenToPos,n),this.controls.target.lerpVectors(this.tweenFromTarget,this.tweenToTarget,n),this.camera.lookAt(this.controls.target),e>=1&&(this.tweenActive=!1,this.controls.enabled=!0,this.controls.update());return}this.controls.update()}render(){this.renderer.render(this.scene,this.camera)}noteFrame(t){if(this.introActive||this.tweenActive||(this.frameTimes.push(t),this.frameTimes.length>90&&this.frameTimes.shift(),this.qualityTimer+=t,this.qualityTimer<2.4||this.frameTimes.length<40))return;this.qualityTimer=0;const e=this.frameTimes.reduce((n,i)=>n+i,0)/this.frameTimes.length;e>.034&&this.pixelRatio>1?this.setPixelRatio(Math.max(1,this.pixelRatio-.3)):e<.0155&&this.pixelRatio<this.dprCap&&this.setPixelRatio(Math.min(this.dprCap,this.pixelRatio+.15)),this.frameTimes.length=0}setPixelRatio(t){const e=Math.round(t*100)/100;Math.abs(e-this.pixelRatio)<.02||(this.pixelRatio=e,this.renderer.setPixelRatio(e),this.resize(),this.onPixelRatioChange&&this.onPixelRatioChange(e))}dispose(){this.resizeObserver.disconnect(),window.removeEventListener("orientationchange",this.resize),this.controls.dispose(),this.renderer.dispose()}}const Wv=Is(pe.seed),Cd=Is(pe.seed+91),su=Is(pe.seed+411);function Xv(o,t){let e=.62;return e+=1.5*Xo(o,t,-3.4,-3.7,2.35),e+=.52*Xo(o,t,4.55,-4.05,1.75),e+=.36*Xo(o,t,-6.1,1.15,1.6),e+=.27*ki(Wv,o*.31+4.2,t*.31-2.1,4),e+=.09*ki(Cd,o*1.12,t*1.12,2),e}function $t(o,t){let e=Xv(o,t);const n=os(o,t),i=Xo(o,t,hi.x,hi.z,2.9),s=hi.height+.045*ki(Cd,o*.9,t*.9,2);e=ai(e,s,he(0,1,i)*.9);const r=1-he(2.4,4.4,n);e=ai(e,.85,r*.72);const a=Math.hypot(o,t)/pe.radius,l=Xo(o,t,Xe.x,Xe.z,1.45),c=he(.855,.995,a);if(e=ai(e,.18+.025*ki(su,o*1.7,t*1.7,2),c*(1-l*.86)*.96),n<3.1){const u=.1+.54*he(.3,2.15,n),d=1-he(1.85,3.1,n);e=ai(e,u,d*.97)}const h=zi(o,t);if(h.dist<xn.banks){const d=Kr(h.t)-.24,f=1-he(xn.width*.5,xn.banks,h.dist);e=ai(e,d+.015,f*.98),h.dist<xn.width*.6&&(e=Math.min(e,d))}if(n<2.35){const u=.025*su(o*2.2+8,t*2.2-3);e=Math.min(e,.1+.54*he(.3,2.15,n)+u*he(1.1,2.2,n))}return n<Et.radius+.2&&(e=Math.min(e,Et.waterY-.05)),Math.max(e,-.4)}function ou(o,t,e=.08){const n=$t(o-e,t),i=$t(o+e,t),s=$t(o,t-e),r=$t(o,t+e),a=n-i,l=s-r,c=2*e,h=Math.hypot(a,c,l)||1;return{x:a/h,y:c/h,z:l/h}}function Yv(o,t){const e=os(o,t),n=zi(o,t);return ne(Math.max(1-he(Et.radius-.35,Et.radius+.75,e),1-he(xn.width*.5,xn.banks,n.dist)),0,1)}function Fn(o,t=0,e={}){const n={value:t},{mode:i="dust",deadColor:s="#6d5f4d",greyColor:r="#8d8c84",snowColor:a="#dde8f2",strength:l=.9}=e;return o.userData.snowUniform=n,o.onBeforeCompile=c=>{c.uniforms.uSnow=n,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},o.customProgramCacheKey=()=>`tinysnow-${i}-${l}-${a}-${s}-${r}`,n}function qv({skyColor:o=new O("#cfe3e8"),waterColor:t=new O("#4ea3a0"),deepColor:e=new O("#1f5f6d"),sunColor:n=new O("#ffedc0")}={}){const i=Ju.merge([kt.fog,{uTime:{value:0},uSky:{value:o.clone()},uWater:{value:t.clone()},uDeep:{value:e.clone()},uSunColor:{value:n.clone()},uSunDir:{value:new b(.4,.8,.2).normalize()},uOpacity:{value:.82},uShoreFoam:{value:1},uWaves:{value:1},uRain:{value:0},uFreeze:{value:0},uSeed:{value:Math.random()*10}}]),s=`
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
  `;return new hn({uniforms:i,vertexShader:s,fragmentShader:r,transparent:!0,depthWrite:!1,side:le,fog:!0})}function Or({color:o=new O("#d9f4f4"),deep:t=new O("#7ac8cf"),top:e=new O("#8fd6d8")}={}){return new hn({uniforms:{uTime:{value:0},uColor:{value:o.clone()},uDeep:{value:t.clone()},uTop:{value:e.clone()},uOpacity:{value:1},uSpeed:{value:1},uSeed:{value:Math.random()*10},uNight:{value:0}},vertexShader:`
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
        // Stretched along the fall: the sheet is made of long, fast threads,
        // with finer droplets riding on top of them.
        float flow = vUv.y * 8.5 - t * 3.4 + uSeed;
        float bands = noise(vec2(vUv.x * 10.0, flow));
        float bands2 = noise(vec2(vUv.x * 31.0 - 2.0, flow * 2.5 + 4.0));
        float threads = smoothstep(0.32, 0.9, bands * 0.7 + bands2 * 0.45);
        float foam = smoothstep(0.6, 0.95, bands2 * 0.62 + bands * 0.5);
        float edge = smoothstep(0.0, 0.065, vUv.x) * smoothstep(1.0, 0.935, vUv.x);
        float fade = smoothstep(0.0, 0.018, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
        float centre = 1.0 - abs(vUv.x - 0.5) * 2.0;
        // The first hand-span of the fall keeps the colour of the stream so
        // the lip reads as one body of water, then aeration whitens it.
        float head = 1.0 - smoothstep(0.02, 0.2, vUv.y);
        vec3 col = mix(uDeep, uColor, 0.28 + threads * 0.5 + centre * 0.1);
        col = mix(col, uTop, head * 0.5 + centre * 0.04);
        vec3 foamColor = mix(vec3(0.95, 0.995, 0.995), vec3(0.46, 0.62, 0.69), uNight);
        col = mix(col, foamColor, foam * (0.3 + centre * 0.22) + head * 0.08);
        col *= 0.8 + centre * 0.24 + head * 0.06;
        col = mix(col, col * vec3(0.4, 0.56, 0.72), uNight);
        float alpha = edge * fade * (0.62 + threads * 0.3 + foam * 0.24 + centre * 0.08) * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:le})}function $v(){return new hn({uniforms:{uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:1}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Re})}const se=new Map;function un(o,t){const e=document.createElement("canvas");return e.width=o,e.height=t,e}function _n(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function dn(o,{repeat:t=!1}={}){const e=new hs(o);return e.colorSpace=je,e.anisotropy=8,t&&(e.wrapS=e.wrapT=xo),e}function ru(o,t,e,n,i,s,r,a=1){o.save(),o.translate(t,e),o.rotate(s),o.beginPath(),o.moveTo(0,n*.5),o.bezierCurveTo(i*.9,n*.1,i*.7,-n*.28,0,-n*.5),o.bezierCurveTo(-i*.55,-n*.2,-i*.85,n*.16,0,n*.5),o.fillStyle=r,o.globalAlpha=a,o.fill(),o.restore()}function Zv(){if(se.has("leafBrush"))return se.get("leafBrush");const o=256,t=un(o,o),e=t.getContext("2d"),n=_n(7123);e.clearRect(0,0,o,o);const i=13;for(let r=0;r<i;r++){const a=r/i*Math.PI*2+(n()-.5)*.6,l=42+n()*62,c=o*.5,h=o*.5,u=c+Math.cos(a)*l*1.16,d=h+Math.sin(a)*l*1.16;e.strokeStyle="rgba(128, 116, 92, 0.28)",e.lineWidth=1.3+n()*1.2,e.beginPath(),e.moveTo(c+Math.cos(a)*12,h+Math.sin(a)*12),e.quadraticCurveTo(c+Math.cos(a+.25)*l*.68,h+Math.sin(a+.25)*l*.68,u,d),e.stroke();const f=3+Math.floor(n()*3);for(let g=0;g<f;g++){const v=.35+g/f*.65,p=c+Math.cos(a)*l*v+(n()-.5)*24,m=h+Math.sin(a)*l*v+(n()-.5)*24,x=a+(n()-.5)*1.8,w=18+n()*24,y=7+n()*7,E=n()>.35?"rgba(255, 255, 252, 0.9)":"rgba(214, 212, 198, 0.8)";ru(e,p,m,w,y,x,E,.78+n()*.2),e.save(),e.translate(p,m),e.rotate(x),e.strokeStyle="rgba(255, 255, 255, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(0,w*.34),e.quadraticCurveTo(1.5,0,0,-w*.34),e.stroke(),e.restore()}}for(let r=0;r<120;r++){const a=n()*Math.PI*2,l=Math.sqrt(n())*o*.43,c=o*.5+Math.cos(a)*l,h=o*.5+Math.sin(a)*l,u=n()*Math.PI*2,d=11+n()*26,f=4+n()*8,g=n(),v=g>.62?`rgba(255, 255, 248, ${.6+n()*.35})`:g>.28?`rgba(224, 228, 206, ${.45+n()*.32})`:`rgba(178, 190, 160, ${.35+n()*.3})`;ru(e,c,h,d,f,u,v,.55+n()*.4),e.save(),e.translate(c,h),e.rotate(u),e.strokeStyle="rgba(255, 255, 250, 0.5)",e.lineWidth=.8,e.beginPath(),e.moveTo(0,d*.32),e.quadraticCurveTo(1.4,0,0,-d*.3),e.stroke(),e.restore()}for(let r=0;r<64;r++){const a=n()*Math.PI*2,l=Math.sqrt(n())*o*.44,c=o*.5+Math.cos(a)*l,h=o*.5+Math.sin(a)*l;e.fillStyle=n()>.4?"rgba(255,255,250,0.66)":"rgba(196,200,180,0.5)",e.beginPath(),e.ellipse(c,h,2+n()*6,1.2+n()*3.2,n()*Math.PI,0,Math.PI*2),e.fill()}const s=dn(t);return se.set("leafBrush",s),s}function kr(o="#b8583f",t="#8d3f2f"){const e=`shingle-${o}-${t}`;if(se.has(e))return se.get(e);const n=512,i=256,s=un(n,i),r=s.getContext("2d"),a=_n(3021);r.fillStyle=o,r.fillRect(0,0,n,i);const l=26;for(let h=0;h<i/l+1;h++){const u=h*l,d=h%2?22:0;for(let f=-40+d;f<n+40;f+=44){const g=(a()-.5)*4,v=38+a()*9,p=a();r.fillStyle=p>.66?`rgba(255, 214, 176, ${.05+a()*.12})`:`rgba(58, 20, 12, ${.04+a()*.12})`,r.beginPath(),r.moveTo(f+g,u+2),r.lineTo(f+v,u+3+(a()-.5)*3),r.lineTo(f+v-2,u+l-1),r.lineTo(f+1,u+l-2+(a()-.5)*2),r.closePath(),r.fill(),r.strokeStyle="rgba(50, 19, 12, 0.32)",r.lineWidth=1.2,r.beginPath(),r.moveTo(f+2,u+l-1),r.lineTo(f+v,u+l-2),r.stroke()}}for(let h=0;h<900;h++){const u=a()*n,d=a()*i,f=6+a()*26;r.strokeStyle=a()>.5?`rgba(255, 206, 162, ${.04+a()*.12})`:`rgba(55, 22, 14, ${.03+a()*.1})`,r.lineWidth=.7+a()*1.6,r.beginPath(),r.moveTo(u,d),r.quadraticCurveTo(u+f*.4,d+(a()-.5)*3,u+f,d+(a()-.5)*2),r.stroke()}r.strokeStyle="rgba(44, 18, 12, 0.24)";for(let h=0;h<i;h+=l)r.lineWidth=1.6,r.beginPath(),r.moveTo(0,h),r.bezierCurveTo(n*.3,h+1.5,n*.7,h-1.5,n,h+1),r.stroke();const c=dn(s,{repeat:!0});return c.repeat.set(2.2,1.4),se.set(e,c),c}function au(o="#bb9553",t="#8a6a3c"){const e=`thatch-${o}-${t}`;if(se.has(e))return se.get(e);const n=512,i=un(n,n),s=i.getContext("2d"),r=_n(8741);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<90;l++){const c=r()*n,h=r()*n,u=20+r()*90,d=s.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,r()>.5?"rgba(255, 234, 188, 0.12)":"rgba(83, 57, 27, 0.12)"),d.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=d,s.fillRect(c-u,h-u,u*2,u*2)}for(let l=0;l<3400;l++){const c=r()*n,h=r()*n,u=8+r()*42,d=(r()-.5)*.5,f=r();s.strokeStyle=f>.6?`rgba(255, 235, 186, ${.06+r()*.18})`:f>.25?`rgba(128, 94, 47, ${.04+r()*.14})`:`rgba(68, 49, 25, ${.05+r()*.12})`,s.lineWidth=.6+r()*1.7,s.beginPath(),s.moveTo(c,h),s.quadraticCurveTo(c+u*.4,h+d*u*.5,c+u,h+d*u),s.stroke()}for(let l=0;l<12;l++){const c=l/12*n+(r()-.5)*6;s.strokeStyle=`rgba(74, 52, 26, ${.1+r()*.12})`,s.lineWidth=2+r()*3,s.beginPath(),s.moveTo(0,c),s.bezierCurveTo(n*.3,c+5,n*.7,c-4,n,c+2),s.stroke()}const a=dn(i,{repeat:!0});return a.repeat.set(2.6,1.8),se.set(e,a),a}function Br(o="#efe4cb"){const t=`plaster-${o}`;if(se.has(t))return se.get(t);const e=256,n=un(e,e),i=n.getContext("2d"),s=_n(6623);i.fillStyle=o,i.fillRect(0,0,e,e);for(let a=0;a<70;a++){const l=s()*e,c=s()*e,h=8+s()*46,u=i.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,s()>.5?"rgba(255, 250, 232, 0.18)":"rgba(178, 158, 122, 0.1)"),u.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=u,i.fillRect(l-h,c-h,h*2,h*2)}for(let a=0;a<900;a++){const l=s()*e,c=s()*e,h=2+s()*14;i.strokeStyle=s()>.5?`rgba(255, 253, 240, ${.05+s()*.14})`:`rgba(149, 124, 85, ${.03+s()*.1})`,i.lineWidth=.6+s()*1.4,i.beginPath(),i.moveTo(l,c),i.quadraticCurveTo(l+h*.5,c+(s()-.5)*3,l+h,c+(s()-.5)*2),i.stroke()}const r=dn(n,{repeat:!0});return r.repeat.set(2.4,2.4),se.set(t,r),r}function jn(o="#8b8372"){const t=`stone-${o}`;if(se.has(t))return se.get(t);const e=512,n=un(e,e),i=n.getContext("2d"),s=_n(1357);i.fillStyle="#6b6559",i.fillRect(0,0,e,e);const r=7,a=e/r;for(let c=0;c<r;c++){const h=c*a;let u=-30+c%2*34;for(;u<e+30;){const d=46+s()*72,f=new O(o).offsetHSL((s()-.5)*.03,(s()-.5)*.05,(s()-.5)*.16);i.fillStyle=`#${f.getHexString()}`,i.beginPath(),i.moveTo(u+3,h+4+(s()-.5)*3),i.lineTo(u+d-4,h+3+(s()-.5)*4),i.lineTo(u+d-2,h+a-4+(s()-.5)*3),i.lineTo(u+2,h+a-5+(s()-.5)*2),i.closePath(),i.fill(),i.strokeStyle=`rgba(224, 216, 195, ${.1+s()*.12})`,i.lineWidth=1.4+s()*3,i.beginPath(),i.moveTo(u+6,h+6),i.lineTo(u+d-8,h+5),i.stroke(),u+=d+3}}for(let c=0;c<1600;c++){const h=s()*e,u=s()*e;i.fillStyle=s()>.5?"rgba(255, 250, 230, 0.08)":"rgba(40, 36, 28, 0.1)",i.fillRect(h,u,1+s()*4,.7+s()*1.4)}const l=dn(n,{repeat:!0});return l.repeat.set(1.6,1.6),se.set(t,l),l}function jv(){if(se.has("needleBrush"))return se.get("needleBrush");const o=256,t=un(o,o),e=t.getContext("2d"),n=_n(4801);e.clearRect(0,0,o,o);const i=o*.5,s=o*.87;for(let a=0;a<46;a++){const l=(n()-.5)*2.1,c=78+n()*122,h=i+Math.sin(l)*c*.9,u=s-Math.cos(l)*c;e.strokeStyle=n()>.25?"rgba(255, 255, 250, 0.8)":"rgba(188, 196, 176, 0.75)",e.lineWidth=1.1+n()*2.1,e.beginPath(),e.moveTo(i+(n()-.5)*18,s),e.quadraticCurveTo((i+h)*.5+(n()-.5)*20,(s+u)*.5,h,u),e.stroke()}for(let a=0;a<34;a++){const l=(n()-.5)*2.6,c=26+n()*54;e.strokeStyle="rgba(230, 235, 220, 0.55)",e.lineWidth=1+n()*1.6,e.beginPath(),e.moveTo(i,s),e.lineTo(i+Math.sin(l)*c,s-Math.cos(l)*c),e.stroke()}e.strokeStyle="rgba(120, 88, 54, 0.6)",e.lineWidth=3.4,e.beginPath(),e.moveTo(i,s+14),e.quadraticCurveTo(i-8,s-18,i+2,s-42),e.stroke();const r=dn(t);return se.set("needleBrush",r),r}function Kv(){if(se.has("grassBrush"))return se.get("grassBrush");const o=256,t=un(o,o),e=t.getContext("2d"),n=_n(9917);e.clearRect(0,0,o,o);const i=o*.93;for(let r=0;r<22;r++){const a=o*.5+(n()-.5)*86,l=(n()-.5)*.8,c=78+n()*118,h=2.4+n()*3.6,u=a+Math.sin(l)*c*.9,d=i-Math.cos(l)*c,f=n()>.3?"rgba(255,255,248,0.9)":"rgba(200,206,184,0.82)";e.strokeStyle=f,e.lineWidth=h,e.lineCap="round",e.beginPath(),e.moveTo(a,i),e.bezierCurveTo(a+Math.sin(l)*c*.2,i-c*.4,a+Math.sin(l+.24)*c*.6,i-c*.7,u,d),e.stroke(),e.strokeStyle="rgba(255,255,250,0.5)",e.lineWidth=Math.max(.8,h*.32),e.beginPath(),e.moveTo(a+1.2,i),e.quadraticCurveTo(a+Math.sin(l+.2)*c*.5,i-c*.55,u,d),e.stroke()}for(let r=0;r<12;r++){const a=o*.5+(n()-.5)*150,l=40+n()*100;e.fillStyle=n()>.45?"rgba(255,248,220,0.7)":"rgba(205,199,166,0.7)",e.beginPath(),e.ellipse(a,l,1.4+n()*2.4,2.4+n()*3.6,n()*Math.PI,0,Math.PI*2),e.fill()}const s=dn(t);return se.set("grassBrush",s),s}function Jv(){if(se.has("snowBrush"))return se.get("snowBrush");const o=512,t=un(o,o),e=t.getContext("2d"),n=_n(4811);e.fillStyle="#f7fafd",e.fillRect(0,0,o,o);for(let s=0;s<150;s++){const r=n()*o,a=n()*o,l=18+n()*96,c=e.createRadialGradient(r,a,0,r,a,l),h=n();c.addColorStop(0,h>.62?`rgba(255,253,244,${.12+n()*.18})`:`rgba(142,168,189,${.06+n()*.12})`),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(r-l,a-l,l*2,l*2)}for(let s=0;s<44;s++){const r=n()*o,a=-40+n()*o,l=90+n()*230,c=-.42+(n()-.5)*.35,h=5+n()*18,u=n()>.46;e.save(),e.translate(r,a),e.rotate(c);const d=e.createLinearGradient(-l*.5,0,l*.5,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.35,u?"rgba(255,255,250,0.46)":"rgba(160,181,198,0.24)"),d.addColorStop(.7,u?"rgba(255,255,248,0.3)":"rgba(140,163,184,0.17)"),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.beginPath(),e.ellipse(0,0,l*.5,h*.5,0,0,Math.PI*2),e.fill(),e.restore()}for(let s=0;s<1200;s++){const r=n()*o,a=n()*o,l=2+n()*12,c=-.45+(n()-.5)*.8;e.strokeStyle=n()>.5?`rgba(255,255,252,${.12+n()*.24})`:`rgba(146,171,190,${.08+n()*.18})`,e.lineWidth=.6+n()*2.2,e.beginPath(),e.moveTo(r,a),e.lineTo(r+Math.sin(c)*l,a-Math.cos(c)*l),e.stroke()}for(let s=0;s<70;s++){const r=n()*o,a=n()*o,l=16+n()*54,c=-.5+(n()-.5)*.55;e.strokeStyle=n()>.4?`rgba(255,255,251,${.18+n()*.2})`:`rgba(132,158,180,${.1+n()*.16})`,e.lineWidth=.7+n()*2.6,e.beginPath(),e.moveTo(r,a),e.quadraticCurveTo(r+Math.sin(c)*l*.5+2,a-Math.cos(c)*l*.5,r+Math.sin(c)*l,a-Math.cos(c)*l),e.stroke()}const i=dn(t,{repeat:!0});return se.set("snowBrush",i),i}function ol(o=33){const t=`bark-${o}`;if(se.has(t))return se.get(t);const e=512,n=512,i=un(e,n),s=i.getContext("2d"),r=_n(o);s.fillStyle="#6a4d35",s.fillRect(0,0,e,n);for(let l=0;l<34;l++){const c=r()*e,h=12+r()*58,u=s.createLinearGradient(c,0,c+h,0),d=r()>.5;u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.5,d?"rgba(38,24,14,0.18)":"rgba(206,170,126,0.14)"),u.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=u,s.fillRect(c,0,h,n)}for(let l=0;l<420;l++){const c=r()*e,h=-30+r()*40,u=n*(.5+r()*.8),d=-10+r()*20,f=r()>.52;s.strokeStyle=f?`rgba(38, 24, 14, ${.08+r()*.22})`:`rgba(196, 158, 112, ${.05+r()*.16})`,s.lineWidth=.7+r()*4.8,s.beginPath(),s.moveTo(c,h),s.bezierCurveTo(c+d,h+u*.3,c-d*.7,h+u*.7,c+d*.3,h+u),s.stroke()}for(let l=0;l<9;l++){const c=30+r()*(e-60),h=30+r()*(n-60),u=12+r()*30,d=24+r()*64;s.strokeStyle=`rgba(30, 18, 10, ${.25+r()*.2})`,s.lineWidth=2+r()*3,s.beginPath(),s.ellipse(c,h,u,d,(r()-.5)*.4,0,Math.PI*2),s.stroke(),s.strokeStyle="rgba(188, 148, 102, 0.2)",s.lineWidth=1.4,s.beginPath(),s.ellipse(c+2,h+2,u*.7,d*.7,0,0,Math.PI*2),s.stroke()}for(let l=0;l<210;l++){const c=r()*e,h=r()>.55?r()*n:n-r()*n*.35,u=1+r()*7;s.fillStyle=`rgba(${72+r()*34}, ${108+r()*48}, ${48+r()*30}, ${.05+r()*.2})`,s.beginPath(),s.ellipse(c,h,u,u*(.4+r()*.5),r()*Math.PI,0,Math.PI*2),s.fill()}const a=dn(i,{repeat:!0});return a.repeat.set(1.4,1.1),se.set(t,a),a}function aa(){if(se.has("paintedGround"))return se.get("paintedGround");const o=512,t=un(o,o),e=t.getContext("2d"),n=_n(6109);e.fillStyle="#f4f1e0",e.fillRect(0,0,o,o);for(let s=0;s<120;s++){const r=n()*o,a=n()*o,l=14+n()*90,c=e.createRadialGradient(r,a,0,r,a,l),h=n()>.5;c.addColorStop(0,h?"rgba(92,105,62,0.09)":"rgba(255,252,220,0.12)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(r-l,a-l,l*2,l*2)}for(let s=0;s<2600;s++){const r=n()*o,a=n()*o,l=3+n()*16,c=-Math.PI*.5+(n()-.5)*1.1,h=n()>.48;e.strokeStyle=h?`rgba(255, 255, 230, ${.06+n()*.16})`:`rgba(55, 78, 38, ${.05+n()*.14})`,e.lineWidth=.7+n()*1.5,e.beginPath(),e.moveTo(r,a),e.quadraticCurveTo(r+Math.cos(c+.4)*l*.4,a+Math.sin(c+.4)*l*.4,r+Math.cos(c)*l,a+Math.sin(c)*l),e.stroke()}for(let s=0;s<700;s++)e.fillStyle=n()>.6?"rgba(255,250,212,0.35)":"rgba(63,50,34,0.22)",e.fillRect(n()*o,n()*o,1+n()*2,1+n()*3);const i=dn(t,{repeat:!0});return i.repeat.set(4.2,4.2),se.set("paintedGround",i),i}function fo(o="#c9a77c",t="#8f6d4d"){const e=`wool-${o}-${t}`;if(se.has(e))return se.get(e);const n=256,i=un(n,n),s=i.getContext("2d"),r=_n(2287);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<46;l++){const c=l/46*n;s.strokeStyle=l%2?`rgba(255,255,255,${.025+r()*.05})`:`rgba(60,42,26,${.02+r()*.05})`,s.lineWidth=1,s.beginPath(),s.moveTo(0,c),s.lineTo(n,c+(r()-.5)*3),s.stroke()}for(let l=0;l<90;l++){const c=r()*n,h=r()*n,u=8+r()*30;s.strokeStyle=r()>.5?t:"rgba(255,246,224,0.25)",s.globalAlpha=.08+r()*.16,s.lineWidth=.8+r()*2.2,s.beginPath(),s.moveTo(c,h),s.quadraticCurveTo(c+u*.5,h+(r()-.5)*7,c+u,h+(r()-.5)*3),s.stroke()}s.globalAlpha=1;for(let l=0;l<420;l++)s.fillStyle=r()>.4?"rgba(255,248,230,0.3)":"rgba(70,48,30,0.18)",s.fillRect(r()*n,r()*n,.8+r()*2,.8+r()*1.4);const a=dn(i,{repeat:!0});return a.repeat.set(2,2),se.set(e,a),a}function uc(o="#9c5b4c",t="#6e3a31"){const e=`cloth-${o}-${t}`;if(se.has(e))return se.get(e);const n=256,i=un(n,n),s=i.getContext("2d"),r=_n(5519);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<70;l++){const c=r()*n;s.strokeStyle=r()>.5?t:"rgba(255,238,210,0.14)",s.globalAlpha=.05+r()*.12,s.lineWidth=2+r()*6,s.beginPath(),s.moveTo(-10,c),s.wavy=!0,s.bezierCurveTo(n*.3,c+(r()-.5)*6,n*.66,c+(r()-.5)*6,n+10,c),s.stroke()}s.globalAlpha=1;for(let l=0;l<800;l++)s.fillStyle=r()>.5?"rgba(255,240,215,0.12)":"rgba(40,24,18,0.12)",s.fillRect(r()*n,r()*n,1,1+r()*2);const a=dn(i,{repeat:!0});return a.repeat.set(1.6,1.6),se.set(e,a),a}function wn(o="#7d5638",t="#523522"){const e=`paintedWood-${o}-${t}`;if(se.has(e))return se.get(e);const n=512,i=256,s=un(n,i),r=s.getContext("2d"),a=_n(1871);r.fillStyle=o,r.fillRect(0,0,n,i);for(let c=0;c<360;c++){const h=a()*i,u=-30+a()*80,d=n*(.45+a()*.7);r.strokeStyle=a()>.45?`rgba(43, 26, 14, ${.04+a()*.16})`:`rgba(228, 190, 140, ${.03+a()*.12})`,r.lineWidth=.6+a()*3,r.beginPath(),r.moveTo(u,h),r.bezierCurveTo(u+d*.3,h+(a()-.5)*12,u+d*.65,h+(a()-.5)*16,u+d,h+(a()-.5)*8),r.stroke()}for(let c=0;c<5;c++){const h=a()*n,u=a()*i;for(let d=5;d<22;d+=4)r.strokeStyle=`rgba(48, 28, 15, ${.18-d*.004})`,r.lineWidth=1.2,r.beginPath(),r.ellipse(h,u,d*1.8,d*.6,0,0,Math.PI*2),r.stroke()}for(let c=1;c<4;c++){const h=c/4*i+(a()-.5)*4;r.strokeStyle="rgba(35, 20, 10, 0.3)",r.lineWidth=2,r.beginPath(),r.moveTo(0,h),r.lineTo(n,h+(a()-.5)*2),r.stroke()}for(let c=0;c<900;c++)r.fillStyle=a()>.5?"rgba(255,232,190,0.08)":"rgba(40,22,12,0.07)",r.fillRect(a()*n,a()*i,2+a()*8,.8);const l=dn(s,{repeat:!0});return l.repeat.set(1.2,1.2),se.set(e,l),l}function lu(o="#3b3732",t="#7b5134"){const e=`iron-${o}-${t}`;if(se.has(e))return se.get(e);const n=256,i=un(n,n),s=i.getContext("2d"),r=_n(4417);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<180;l++){const c=r()*n,h=r()*n,u=2+r()*22,d=s.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,r()>.3?"rgba(8,8,8,0.22)":"rgba(200,190,170,0.08)"),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(c-u,h-u,u*2,u*2)}for(let l=0;l<46;l++){const c=r()*n,h=r()*n;s.fillStyle=`rgba(123, 81, 52, ${.05+r()*.22})`,s.beginPath(),s.ellipse(c,h,2+r()*9,1+r()*4,r()*Math.PI,0,Math.PI*2),s.fill()}for(let l=0;l<120;l++)s.strokeStyle=`rgba(220, 210, 192, ${.025+r()*.07})`,s.lineWidth=.6+r(),s.beginPath(),s.moveTo(r()*n,r()*n),s.lineTo(r()*n,r()*n),s.stroke();const a=dn(i,{repeat:!0});return a.repeat.set(2,2),se.set(e,a),a}function Qv(o="day"){const t=`windowGlass-${o}`;if(se.has(t))return se.get(t);const e=256,n=320,i=un(e,n),s=i.getContext("2d"),r=_n(6621),a=o==="night",l=s.createLinearGradient(0,0,0,n);if(a?(l.addColorStop(0,"#0b1630"),l.addColorStop(.45,"#243b58"),l.addColorStop(.78,"#68757c"),l.addColorStop(1,"#9b8d78")):(l.addColorStop(0,"#79a8cf"),l.addColorStop(.38,"#b6d1da"),l.addColorStop(.66,"#efd0a0"),l.addColorStop(.83,"#dc9d72"),l.addColorStop(1,"#7b7d58")),s.fillStyle=l,s.fillRect(0,0,e,n),a){for(let f=0;f<70;f++){const g=r()*e,v=r()*n*.62;s.fillStyle=`rgba(240,246,255,${.3+r()*.65})`,s.beginPath(),s.arc(g,v,.4+r()*1.2,0,Math.PI*2),s.fill()}const d=s.createRadialGradient(e*.72,n*.23,1,e*.72,n*.23,24);d.addColorStop(0,"rgba(255,250,232,0.95)"),d.addColorStop(.35,"rgba(240,238,218,0.55)"),d.addColorStop(1,"rgba(240,238,218,0)"),s.fillStyle=d,s.beginPath(),s.arc(e*.72,n*.23,24,0,Math.PI*2),s.fill()}else for(let d=0;d<8;d++){const f=r()*e,g=n*(.2+r()*.42),v=24+r()*60,p=6+r()*12,m=s.createRadialGradient(f,g,0,f,g,v);m.addColorStop(0,"rgba(255,250,240,0.28)"),m.addColorStop(1,"rgba(255,250,240,0)"),s.save(),s.translate(f,g),s.scale(1,p/v),s.fillStyle=m,s.beginPath(),s.arc(0,0,v,0,Math.PI*2),s.fill(),s.restore()}s.fillStyle=a?"rgba(23,32,38,0.6)":"rgba(96,112,80,0.42)",s.beginPath(),s.moveTo(0,n*.77);for(let d=0;d<=e;d+=16)s.lineTo(d,n*.77+Math.sin(d*.035+1.2)*10+Math.sin(d*.09)*4);s.lineTo(e,n),s.lineTo(0,n),s.closePath(),s.fill(),s.fillStyle=a?"rgba(17,24,27,0.7)":"rgba(73,88,58,0.55)",s.beginPath(),s.moveTo(0,n*.85);for(let d=0;d<=e;d+=14)s.lineTo(d,n*.85+Math.sin(d*.055+.4)*12);s.lineTo(e,n),s.lineTo(0,n),s.closePath(),s.fill();for(let d=0;d<16;d++){const f=r()*e,g=n*(.78+r()*.13),v=3+r()*8;s.fillStyle=a?"rgba(12,18,18,0.8)":"rgba(53,67,43,0.75)",s.beginPath(),s.ellipse(f,g,v,v*.8,0,0,Math.PI*2),s.fill(),s.fillRect(f-.7,g,1.4,v*1.3)}s.save(),s.globalCompositeOperation="screen";const c=s.createLinearGradient(0,0,e,n);c.addColorStop(0,"rgba(255,255,255,0.18)"),c.addColorStop(.22,"rgba(255,255,255,0.05)"),c.addColorStop(.24,"rgba(255,255,255,0)"),c.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=c,s.fillRect(0,0,e,n),s.strokeStyle="rgba(255,255,255,0.16)",s.lineWidth=7,s.beginPath(),s.moveTo(-20,n*.15),s.lineTo(e*.5,-20),s.stroke(),s.restore();const h=s.createLinearGradient(0,n-38,0,n);h.addColorStop(0,"rgba(255, 198, 118, 0)"),h.addColorStop(1,"rgba(255, 198, 118, 0.28)"),s.fillStyle=h,s.fillRect(0,n-38,e,38);const u=dn(i);return se.set(t,u),u}function t2(){if(se.has("lampGlass"))return se.get("lampGlass");const o=128,t=un(o,o),e=t.getContext("2d"),n=e.createRadialGradient(o*.5,o*.62,4,o*.5,o*.5,o*.72);n.addColorStop(0,"#fff5cf"),n.addColorStop(.35,"#ffd989"),n.addColorStop(.7,"#e9a84e"),n.addColorStop(1,"#9b5b2c"),e.fillStyle=n,e.fillRect(0,0,o,o);for(let s=0;s<40;s++)e.fillStyle=`rgba(90,54,28,${.03+Math.random()*.08})`,e.beginPath(),e.arc(Math.random()*o,Math.random()*o,2+Math.random()*14,0,Math.PI*2),e.fill();e.fillStyle="rgba(255,252,226,0.7)",e.beginPath(),e.ellipse(o*.5,o*.55,4,10,0,0,Math.PI*2),e.fill();const i=dn(t,{repeat:!1});return se.set("lampGlass",i),i}function e2(o=0){const t=`koi-${o}`;if(se.has(t))return se.get(t);const e=256,n=128,i=un(e,n),s=i.getContext("2d"),r=_n(3300+o*71),a=[{base:"#f6e9d2",patch:"#e46f35",patch2:"#c94a2d",fin:"#eaa272"},{base:"#f2dcae",patch:"#d1402c",patch2:"#a92722",fin:"#de8a62"},{base:"#efe6d6",patch:"#2f2c2a",patch2:"#5b554d",fin:"#7a7066"},{base:"#f4e6c8",patch:"#e9a23c",patch2:"#d78124",fin:"#f0bf74"}],l=a[o%a.length];s.fillStyle=l.base,s.fillRect(0,0,e,n);for(let u=0;u<22;u++){const d=r()*e,f=r()*n,g=16+r()*48,v=8+r()*22,p=s.createRadialGradient(d,f,0,d,f,g),m=r()>.4?l.patch:l.patch2;p.addColorStop(0,m),p.addColorStop(.62,m),p.addColorStop(.86,`${m}99`),p.addColorStop(1,"rgba(255,255,255,0)"),s.globalAlpha=.72+r()*.28,s.save(),s.translate(d,f),s.scale(1,v/g),s.fillStyle=p,s.beginPath(),s.arc(0,0,g,0,Math.PI*2),s.fill(),s.restore()}for(let u=0;u<16;u++){const d=r()*e,f=n*(.18+r()*.34),g=4+r()*13;s.globalAlpha=.45+r()*.4,s.fillStyle=r()>.5?l.patch2:l.patch,s.beginPath(),s.ellipse(d,f,g*(1.2+r()),g*.55,(r()-.5)*.7,0,Math.PI*2),s.fill()}s.globalAlpha=1;const c=s.createLinearGradient(0,0,0,n);c.addColorStop(0,"rgba(44,38,32,0.28)"),c.addColorStop(.32,"rgba(44,38,32,0.04)"),c.addColorStop(.66,"rgba(255,252,240,0.06)"),c.addColorStop(1,"rgba(255,252,240,0.34)"),s.fillStyle=c,s.fillRect(0,0,e,n);for(let u=8;u<n;u+=9)for(let d=u/9%2?4:10;d<e;d+=14)s.strokeStyle=r()>.5?"rgba(255,248,230,0.17)":"rgba(72,48,32,0.12)",s.lineWidth=.8,s.beginPath(),s.arc(d,u,4.2,-.2,Math.PI+.2),s.stroke();for(let u=0;u<60;u++)s.fillStyle=`rgba(255, 252, 235, ${.05+r()*.13})`,s.beginPath(),s.ellipse(r()*e,r()*n,1+r()*5,.5+r()*1.5,0,0,Math.PI*2),s.fill();const h=dn(i,{repeat:!0});return h.repeat.set(1,1),se.set(t,h),h}const n2=Is(pe.seed+771),cu=Is(pe.seed+4077);function hu(o,t,e){let n=1/0;for(let i=0;i<e.length-1;i++){const s=e[i],r=e[i+1],a=r.x-s.x,l=r.z-s.z,c=a*a+l*l||1,h=ne(((o-s.x)*a+(t-s.z)*l)/c,0,1),u=s.x+a*h,d=s.z+l*h;n=Math.min(n,Math.hypot(o-u,t-d))}return n}class i2{constructor({lowPower:t=!1}={}){this.segments=t?150:200,this.rings=t?78:104,this.group=new et,this.group.name="terrain",this.build()}build(){const t=this.segments,e=this.rings,n=pe.radius,i=[],s=[],r=[];i.push(0,$t(0,0),0),r.push(.5,.5);for(let f=1;f<=e;f++){const g=f/e*n;for(let v=0;v<t;v++){const p=v/t*Math.PI*2,m=1+.0045*Math.sin(p*7+1.7)+.003*Math.sin(p*13-.8),x=g*m,w=Math.cos(p)*x,y=Math.sin(p)*x;i.push(w,$t(w,y),y),r.push(w/(n*2)+.5,y/(n*2)+.5)}}const a=[],l=f=>1+(f-1)*t;for(let f=0;f<t;f++){const g=f,v=(f+1)%t;a.push(0,l(1)+v,l(1)+g)}for(let f=1;f<e;f++){const g=l(f),v=l(f+1);for(let p=0;p<t;p++){const m=(p+1)%t,x=g+p,w=g+m,y=v+p,E=v+m;a.push(x,w,y),a.push(w,E,y)}}const c=new ae;c.setAttribute("position",new Ut(i,3)),c.setAttribute("uv",new Ut(r,2)),c.setIndex(a),c.computeVertexNormals(),this.colorize(c,s),c.setAttribute("color",new Ut(s,3)),c.computeBoundingSphere();const h=aa(),u=new Ct({vertexColors:!0,map:h,roughness:.96,metalness:0,dithering:!0});this.snowUniform=Fn(u),this.material=u,this.geometry=c;const d=new U(c,u);d.name="island-ground",d.castShadow=!0,d.receiveShadow=!0,this.mesh=d,this.group.add(d)}colorize(t,e){const n=t.attributes.position,i=t.attributes.normal,s=new O("#6e9a4f"),r=new O("#8ab764"),a=new O("#537b3d"),l=new O("#a3a45f"),c=new O("#948b78"),h=new O("#6d6758"),u=new O("#b3a273"),d=new O("#655743"),f=new O("#6e563d"),g=new O,v=new O;for(let p=0;p<n.count;p++){const m=n.getX(p),x=n.getY(p),w=n.getZ(p),y=i.getY(p),E=ki(n2,m*.55,w*.55,3)*.5+.5,T=cu(m*2.35,w*2.35)*.5+.5,C=ki(cu,m*.19+8,w*.19-4,2)*.5+.5;g.copy(s).lerp(r,ne(E*.9+T*.15,0,1)),g.lerp(a,ne((C-.54)*1.8,0,1)*.55),g.lerp(r,he(1.5,2.6,x)*.32);const R=1-he(2.2,4.3,Math.hypot(m- -2.35,w-1.7));g.lerp(l,R*.28);const M=(1-he(.6,.82,y))*(.45+T*.25);v.copy(h).lerp(c,T),g.lerp(v,M);const _=Yv(m,w);g.lerp(u,_*.55);const L=os(m,w),F=zi(m,w),N=Math.max(Et.waterY-x,0)*(L<Et.radius+.4?1:.35);(N>.01||F.dist<xn.width&&Et.waterY-x>0)&&g.lerp(d,ne(N*2.4,0,.75));const X=Math.hypot(m,w)/pe.radius;g.lerp(f,he(.9,.995,X)*.55);const W=(T-.5)*.06;g.r=ne(g.r+W,0,1),g.g=ne(g.g+W*.8,0,1),g.b=ne(g.b+W*.5,0,1),e.push(g.r,g.g,g.b)}}getHeightAt(t,e){return $t(t,e)}getNormalAt(t,e){return ou(t,e)}isInside(t,e,n=.45){return Math.hypot(t,e)<=pe.radius-n}isPlantable(t,e,n="tree"){if(!this.isInside(t,e,n==="tree"?.5:.38)||ou(t,e).y<(n==="tree"?.76:.68))return!1;const s=n==="tree"?.32:.14;if(os(t,e)<Et.radius+s||zi(t,e).dist<xn.width+(n==="tree"?.42:.2))return!1;for(const l of Ad){const c=n==="tree"?1.5:1.15;if(Math.hypot(t-l.x,e-l.z)<c)return!1}return!(Math.hypot(t-ao.x,e-ao.z)<.95||Math.hypot(t-Ji.x,e-Ji.z)<1.5||Math.hypot(t-Jn.x,e-Jn.z)<.75||Math.min(hu(t,e,ss.main),hu(t,e,ss.tower))<(n==="tree"?.75:.35))}update(t,e){}dispose(){this.geometry.dispose(),this.material.dispose()}}function Ze(o,t=!1){const e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,l=new ae;let c=0;for(let h=0;h<o.length;++h){const u=o[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<o.length;++d){const f=o[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=o[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=uu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][d]);const g=uu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function uu(o){let t,e,n,i=-1,s=0;for(let c=0;c<o.length;++c){const h=o[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const r=new t(s),a=new ye(r,e,n);let l=0;for(let c=0;c<o.length;++c){const h=o[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const Dn=new Map;function ga(o=64){const t=document.createElement("canvas");return t.width=o,t.height=o,t}function po(){if(Dn.has("softDot"))return Dn.get("softDot");const o=ga(128),t=o.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.72)"),e.addColorStop(.7,"rgba(255,255,255,0.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new hs(o);return n.colorSpace=je,Dn.set("softDot",n),n}function va(){if(Dn.has("glow"))return Dn.get("glow");const o=ga(256),t=o.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.15,"rgba(255,255,255,0.5)"),e.addColorStop(.45,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=new hs(o);return n.colorSpace=je,Dn.set("glow",n),n}function s2(){if(Dn.has("sun"))return Dn.get("sun");const o=256,t=ga(o),e=t.getContext("2d"),n=e.createRadialGradient(128,128,0,128,128,128);n.addColorStop(0,"rgba(255,255,245,1)"),n.addColorStop(.18,"rgba(255,248,214,1)"),n.addColorStop(.27,"rgba(255,226,158,0.96)"),n.addColorStop(.45,"rgba(255,196,120,0.32)"),n.addColorStop(.75,"rgba(255,186,110,0.08)"),n.addColorStop(1,"rgba(255,186,110,0)"),e.fillStyle=n,e.fillRect(0,0,o,o);const i=new hs(t);return i.colorSpace=je,Dn.set("sun",i),i}function o2(){if(Dn.has("moon"))return Dn.get("moon");const o=256,t=ga(o),e=t.getContext("2d"),n=e.createRadialGradient(128,128,40,128,128,128);n.addColorStop(0,"rgba(250,250,245,1)"),n.addColorStop(.24,"rgba(244,245,236,1)"),n.addColorStop(.3,"rgba(236,240,232,0.55)"),n.addColorStop(.55,"rgba(220,232,245,0.12)"),n.addColorStop(1,"rgba(220,232,245,0)"),e.fillStyle=n,e.fillRect(0,0,o,o),e.fillStyle="rgba(175,186,192,0.35)";for(const[s,r,a]of[[112,110,10],[145,138,7],[126,155,5],[150,100,4]])e.beginPath(),e.arc(s,r,a,0,Math.PI*2),e.fill();const i=new hs(t);return i.colorSpace=je,Dn.set("moon",i),i}function r2(){if(Dn.has("streakGlow"))return Dn.get("streakGlow");const o=document.createElement("canvas");o.width=256,o.height=32;const t=o.getContext("2d"),e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.55,"rgba(255,255,255,0.6)"),e.addColorStop(.8,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.filter="blur(2px)",t.fillRect(0,13,256,6);const n=new hs(o);return n.colorSpace=je,Dn.set("streakGlow",n),n}const rl=[{r:1,d:0,kind:"grass"},{r:1.025,d:.22,kind:"grass"},{r:.985,d:.72,kind:"soil"},{r:.945,d:1.35,kind:"rock"},{r:.89,d:2.15,kind:"rock"},{r:.81,d:3.05,kind:"rock"},{r:.7,d:3.95,kind:"rock"},{r:.56,d:4.85,kind:"rock"},{r:.41,d:5.7,kind:"rock"},{r:.27,d:6.45,kind:"rock"},{r:.14,d:7.1,kind:"rock"},{r:.045,d:7.65,kind:"rock"}];function al(o,t,e){if(o==="grass")return new O("#6e9350").lerp(new O("#7d9856"),t());if(o==="soil")return new O("#7d6446").lerp(new O("#5f4a34"),t());const n=new O("#9b8b74").lerp(new O("#786a59"),t()).lerp(new O("#544a41"),he(1,6,e)*.3);return t()>.82&&n.lerp(new O("#63764c"),.35),n}class a2{constructor({terrain:t,lowPower:e=!1}={}){this.group=new et,this.group.name="island",this.terrain=t,this.lowPower=e,this.floatingRocks=[],this.floatingTreeSpots=[],this.floatingGrassSpots=[],this.random=Se(pe.seed+55),this.buildMaterials(),this.buildUnderside(),this.buildRimSkirt(),this.buildRimDrapes(),this.buildRoots(),this.buildCrystals(),this.buildFloatingRocks(),this.buildDistantIslands()}buildMaterials(){const t=jn("#7d7464");this.rockTexture=t,this.underMaterial=new Ct({vertexColors:!0,map:t,bumpMap:t,bumpScale:.04,roughness:1,metalness:0,flatShading:!0,emissive:new O("#2d3b44"),emissiveIntensity:.4}),this.rockMaterial=new Ct({map:t,bumpMap:t,bumpScale:.035,color:"#b9ad99",roughness:1,metalness:0,flatShading:!0}),this.snowUniform=Fn(this.underMaterial),this.rockDropMaterial=new Ct({vertexColors:!0,map:t,bumpMap:t,bumpScale:.04,roughness:1,metalness:0,flatShading:!0});const e=aa();this.mossMaterial=new Ct({map:e,bumpMap:e,bumpScale:.018,color:"#d7e3bd",roughness:1,metalness:0}),this.rockSnow=Fn(this.rockMaterial),this.rockDropSnow=Fn(this.rockDropMaterial),this.mossSnow=Fn(this.mossMaterial,0,{mode:"dust",snowColor:"#e4edf4",strength:.92})}buildUnderside(){const t=this.lowPower?80:120,e=[],n=[],i=[],s=[],r=this.random,a=[];for(let f=0;f<rl.length;f++){const g=rl[f],v=e.length/3;a.push(v);for(let p=0;p<t;p++){const m=p/t*xe,x=1+(r()-.5)*(f>2?.16:.055),w=pe.radius*g.r*x,y=g.d-(r()-.5)*(f>1?.4:.08);let E;f===0?E=$t(Math.cos(m)*(pe.radius-.1),Math.sin(m)*(pe.radius-.1))-.035:f===1?E=$t(Math.cos(m)*(pe.radius-.1),Math.sin(m)*(pe.radius-.1))-g.d:E=pe.topY-y,e.push(Math.cos(m)*w,E,Math.sin(m)*w),i.push(p/t*4,1-Math.min(g.d/8.2,1)*2.6);const T=al(g.kind,r,g.d);n.push(T.r,T.g,T.b)}}const l=e.length/3;e.push(0,pe.topY-8.1,0),i.push(.5,0);const c=new O("#4a4038");n.push(c.r,c.g,c.b);for(let f=0;f<rl.length-1;f++){const g=a[f],v=a[f+1];for(let p=0;p<t;p++){const m=(p+1)%t,x=g+p,w=g+m,y=v+p,E=v+m;s.push(x,w,y),s.push(w,E,y)}}const h=a[a.length-1];for(let f=0;f<t;f++){const g=(f+1)%t;s.push(h+f,h+g,l)}const u=new ae;u.setAttribute("position",new Ut(e,3)),u.setAttribute("color",new Ut(n,3)),u.setAttribute("uv",new Ut(i,2)),u.setIndex(s),u.computeVertexNormals();const d=new U(u,this.underMaterial);d.castShadow=!0,d.receiveShadow=!0,d.name="island-underside",this.underMesh=d,this.group.add(d)}buildRimSkirt(){const t=this.lowPower?96:144,e=Se(pe.seed+211),n=[{r:1.034,d:.15,kind:"grass"},{r:1.024,d:.005,kind:"grass"},{r:1.012,d:-.17,kind:"grass"},{r:1.003,d:-.36,kind:"soil",grassy:.28},{r:.997,d:-.6,kind:"soil",grassy:.14},{r:.991,d:-.88,kind:"soil"},{r:.985,d:-1.2,kind:"soil"},{r:.978,d:-1.58,kind:"rock"},{r:.971,d:-2,kind:"rock"},{r:.963,d:-2.48,kind:"rock"}],i=[],s=[],r=[],a=[],l=[];for(let u=0;u<n.length;u++){const d=n[u];l.push(i.length/3);for(let f=0;f<t;f++){const g=f/t*xe,v=1+.0045*Math.sin(g*7+1.7)+.003*Math.sin(g*13-.8),p=pe.radius*d.r*v,m=$t(Math.cos(g)*(pe.radius-.02),Math.sin(g)*(pe.radius-.02)),x=u===0?0:(e()-.5)*(u>2?.16:.05);i.push(Math.cos(g)*p,m+d.d+x,Math.sin(g)*p),r.push(f/t*5,1-Math.min(u/3,1));const w=new O("#89a860"),y=new O("#6b8849"),E=new O("#6a553b"),T=new O("#4c3f2f");let C;if(d.kind==="grass"){C=w.clone().lerp(y,e()*.6);const R=ne(-d.d/.3,0,1);C.lerp(E,R*.16+e()*.05)}else d.kind==="soil"?(C=E.clone().lerp(T,e()*.55),d.grassy&&C.lerp(y,d.grassy*(.6+e()*.4)),e()>.72&&C.lerp(new O("#63764c"),.18+e()*.2)):(C=al("rock",e,d.d<-2.1?2.8:1.6),e()>.86&&C.lerp(new O("#5f7249"),.22));s.push(C.r,C.g,C.b)}}for(let u=0;u<n.length-1;u++){const d=l[u],f=l[u+1];for(let g=0;g<t;g++){const v=(g+1)%t,p=d+g,m=d+v,x=f+g,w=f+v;a.push(p,m,x),a.push(m,w,x)}}const c=new ae;c.setAttribute("position",new Ut(i,3)),c.setAttribute("color",new Ut(s,3)),c.setAttribute("uv",new Ut(r,2)),c.setIndex(a),c.computeVertexNormals();const h=new U(c,this.underMaterial);h.castShadow=!0,h.receiveShadow=!0,h.name="island-rim-skirt",this.rimSkirt=h,this.group.add(h)}buildRimDrapes(){const t=Se(pe.seed+733),e=[],n=this.lowPower?28:48,i=["#597741","#68884b","#4c6a37","#748f52"],s=new b(0,1,0);for(let h=0;h<n;h++){const u=t()*xe,d=pe.radius*(1.002+t()*.012),f=Math.cos(u)*d,g=Math.sin(u)*d,v=$t(Math.cos(u)*(pe.radius-.02),Math.sin(u)*(pe.radius-.02)),p=new fe(1,this.lowPower?6:8,4,0,xe,0,Math.PI*.54);p.scale(.17+t()*.24,.06+t()*.08,.15+t()*.2);const m=new b(Math.cos(u),-.3-t()*.35,Math.sin(u)).normalize();p.applyQuaternion(new Pe().setFromUnitVectors(s,m)),p.translate(f,v-.12-t()*.42,g);const x=new O(i[Math.floor(t()*i.length)]);x.offsetHSL(0,0,(t()-.5)*.06);const w=[];for(let y=0;y<p.attributes.position.count;y++)w.push(x.r,x.g,x.b);p.setAttribute("color",new Ut(w,3)),e.push(p)}const r=Ze(e,!1);e.forEach(h=>h.dispose());const a=aa(),l=new Ct({vertexColors:!0,map:a,bumpMap:a,bumpScale:.02,roughness:1,metalness:0});this.drapeSnow=Fn(l,0,{mode:"dust",snowColor:"#e2ecf3",strength:.7});const c=new U(r,l);c.name="island-rim-drapes",c.castShadow=!0,c.receiveShadow=!0,this.group.add(c),this.rimDrapes=c}buildRoots(){const t=[],e=Se(pe.seed+9),n=new Ct({vertexColors:!0,roughness:.95,metalness:0});for(let i=0;i<18;i++){const s=e()*xe,r=pe.radius*(.55+e()*.35),a=Math.cos(s)*r,l=Math.sin(s)*r,c=$t(a,l)-.15,h=1.2+e()*2.8,u=(e()-.5)*1.2,d=[],f=4;for(let x=0;x<=f;x++){const w=x/f;d.push(new b(a+Math.sin(s)*.2*w+u*w*w,c-h*w-.3*Math.sin(w*Math.PI),l+Math.cos(s)*.2*w+u*.4*w*w))}const g=new Pc(d),v=new _o(g,8,.035+e()*.05,4,!1),p=new O("#4d3726").lerp(new O("#6b5239"),e()),m=[];for(let x=0;x<v.attributes.position.count;x++)m.push(p.r,p.g,p.b);v.setAttribute("color",new Ut(m,3)),t.push(v)}if(t.length){const i=Ze(t,!1);t.forEach(r=>r.dispose());const s=new U(i,n);s.castShadow=!0,s.name="hanging-roots",this.group.add(s)}}buildCrystals(){const t=Se(pe.seed+133),e=[],n=new Ln({map:va(),color:"#7ee8d7",transparent:!0,blending:Re,depthWrite:!1,opacity:.75});for(let a=0;a<7;a++){const l=t()*xe,c=pe.radius*(.45+t()*.35),h=Math.cos(l)*c,u=Math.sin(l)*c,d=pe.topY-(1.8+t()*4.2),f=new As(.12+t()*.2,0);f.scale(.7,2.4+t()*1.6,.7),f.rotateZ((t()-.5)*.5),f.translate(h,d,u),e.push(f);const g=new vn(n.clone());g.position.set(h,d,u),g.scale.setScalar(.8+t()*.6),g.material.opacity=.32+t()*.25,this.group.add(g)}const i=Ze(e,!1);e.forEach(a=>a.dispose());const s=new Ct({color:"#8af0dd",emissive:"#2fb8ab",emissiveIntensity:1.4,roughness:.2,metalness:.1,transparent:!0,opacity:.9}),r=new U(i,s);this.group.add(r)}makeRockGeometry(t,e){const n=new is(e,1),i=n.attributes.position;for(let s=0;s<i.count;s++){const r=i.getX(s),a=i.getY(s),l=i.getZ(s),c=1+Math.sin(r/e*3.4+t)*Math.cos(a/e*2.9+t*1.7)*Math.sin(l/e*3.1+t*.6)*.17;i.setXYZ(s,r*c,a*c*.8,l*c)}return n.computeVertexNormals(),n}makeRockDropGeometry(t,e,n,i=16){const s=Se(n),r=[{r:1,d:0,kind:"rock"},{r:.97,d:.07,kind:"rock"},{r:.88,d:.22,kind:"rock"},{r:.72,d:.43,kind:"rock"},{r:.51,d:.64,kind:"rock"},{r:.28,d:.82,kind:"rock"},{r:.08,d:.95,kind:"rock"}],a=[],l=[],c=[],h=[],u=[];for(let p=0;p<r.length;p++){const m=r[p];u.push(a.length/3);for(let x=0;x<i;x++){const w=x/i*xe,y=p===0?1:1+(s()-.5)*.2,E=t*m.r*y,T=-e*m.d+(p>0?(s()-.5)*e*.06:0);a.push(Math.cos(w)*E,T,Math.sin(w)*E),c.push(x/i*3.5,1-m.d*2.2);const C=al(m.kind,s,m.d*e);l.push(C.r,C.g,C.b)}}const d=a.length/3;a.push(0,-e,0),c.push(.5,0);const f=new O("#4a4038");l.push(f.r,f.g,f.b);for(let p=0;p<r.length-1;p++){const m=u[p],x=u[p+1];for(let w=0;w<i;w++){const y=(w+1)%i,E=m+w,T=m+y,C=x+w,R=x+y;h.push(E,T,C),h.push(T,R,C)}}const g=u[u.length-1];for(let p=0;p<i;p++){const m=(p+1)%i;h.push(g+p,g+m,d)}const v=new ae;return v.setAttribute("position",new Ut(a,3)),v.setAttribute("color",new Ut(l,3)),v.setAttribute("uv",new Ut(c,2)),v.setIndex(h),v.computeVertexNormals(),v}makeFloatingRock({x:t,y:e,z:n,scale:i=1,seed:s=1,tree:r=!1,crystal:a=!1,relic:l=!1}){const c=new et;c.position.set(t,e,n);const h=Se(s),u=new U(this.makeRockGeometry(s,i),this.rockMaterial);u.castShadow=!0,u.receiveShadow=!0,c.add(u);const d=new U(this.makeRockDropGeometry(i*.78,i*1.34,s+17),this.rockDropMaterial);d.position.y=-i*.16,d.castShadow=!0,d.receiveShadow=!0,c.add(d);const f=new fe(i*.86,9,5,0,xe,0,Math.PI*.45);f.scale(1.08,.44,1.08);const g=new U(f,this.mossMaterial);if(g.position.y=i*.44,g.castShadow=!0,g.receiveShadow=!0,c.add(g),this.floatingGrassSpots.push({parent:c,radius:i*.89,baseY:i*.44,domeHeight:i*.3784,size:i*1.7}),r&&this.floatingTreeSpots.push({parent:c,x:(h()-.5)*i*.16,y:i*.67,z:(h()-.5)*i*.16,size:i*.52,type:h()>.45?"broadleaf":"blossom",variant:Math.floor(h()*3),rotation:h()*xe}),a){const p=new Ct({color:"#9ae9ff",emissive:"#348ca3",emissiveIntensity:1.4,roughness:.15});for(let m=0;m<3;m++){const x=new U(new As(i*.12,0),p);x.scale.set(.6,2.1,.6),x.position.set((h()-.5)*i*.45,i*(.5+h()*.2),(h()-.5)*i*.45),x.rotation.z=(h()-.5)*.5,c.add(x)}}const v=new U(new fe(i*1.45,8,6),new Me({transparent:!0,opacity:0,depthWrite:!1}));return v.userData.floatingRock=c,c.add(v),c.userData={baseY:e,phase:h()*xe,bobSpeed:.35+h()*.3,bobAmount:.12+h()*.18,spin:(h()-.5)*.08,relic:l},c.traverse(p=>{p.isMesh&&(p.castShadow=!0,p.receiveShadow=!0)}),this.group.add(c),this.floatingRocks.push(c),l&&(this.majorRock=c,c.userData.basePosition=new b(t,e,n)),c}buildFloatingRocks(){this.makeFloatingRock({x:sl.x,y:sl.y,z:sl.z,scale:1.25,seed:22,tree:!0,relic:!0}),this.makeFloatingRock({x:-12.3,y:3.4,z:4.6,scale:.7,seed:33,crystal:!0}),this.makeFloatingRock({x:10.7,y:-2.2,z:-7.5,scale:.9,seed:44,tree:!1}),this.makeFloatingRock({x:-10.6,y:-3.8,z:-5.9,scale:.55,seed:55}),this.makeFloatingRock({x:13.4,y:.6,z:-3.1,scale:.45,seed:66,crystal:!0}),this.makeFloatingRock({x:-8.3,y:6.2,z:8.2,scale:.5,seed:77,tree:!0})}makeMossyDistantIsland(t,e){const n=new et,i=Se(e),s=new U(this.makeRockGeometry(e,t*.68),this.rockMaterial);s.scale.y=.66,s.position.y=-t*.04,s.castShadow=!0,s.receiveShadow=!0,n.add(s);const r=new U(this.makeRockDropGeometry(t*.53,t*.95,e+31,14),this.rockDropMaterial);r.position.y=-t*.26,r.castShadow=!0,r.receiveShadow=!0,n.add(r);const a=new fe(t*.62,10,5,0,xe,0,Math.PI*.44);a.scale(1.1,.4,1.1);const l=new U(a,this.mossMaterial);l.position.y=t*.1,l.castShadow=!0,l.receiveShadow=!0,n.add(l),this.floatingGrassSpots.push({parent:n,radius:t*.65,baseY:t*.1,domeHeight:t*.248,size:t*1.2});const c=3+Math.floor(i()*2);for(let h=0;h<c;h++){const u=i()*xe,d=i()*t*.42;this.floatingTreeSpots.push({parent:n,x:Math.cos(u)*d,y:t*.16,z:Math.sin(u)*d,size:t*(.2+i()*.08),type:i()>.55?"pine":"broadleaf",variant:Math.floor(i()*3),rotation:i()*xe})}return n.userData.phase=i()*xe,n.userData.baseY=0,n}buildDistantIslands(){this.distant=[],[{x:-42,y:3.2,z:-36,s:3.4},{x:46,y:-2,z:-22,s:2.3},{x:38,y:13,z:48,s:1.5}].forEach((e,n)=>{const i=this.makeMossyDistantIsland(e.s,500+n);i.position.set(e.x,e.y,e.z),i.userData.baseY=e.y,this.distant.push(i),this.group.add(i)})}attachTreeSource(t){this.treeSource=t;for(const e of this.floatingTreeSpots){if(e.added)continue;const n=t.createTreeDisplay({type:e.type,scale:e.size,variant:e.variant});n.position.set(e.x,e.y,e.z),n.rotation.y=e.rotation,e.parent.add(n),e.added=n}}getRelicParent(){return this.majorRock}update(t,e,{wind:n=0,snow:i=0}={}){this.snowUniform&&(this.snowUniform.value=i),this.rockSnow&&(this.rockSnow.value=i),this.rockDropSnow&&(this.rockDropSnow.value=i),this.mossSnow&&(this.mossSnow.value=i),this.drapeSnow&&(this.drapeSnow.value=i);for(const s of this.floatingRocks){const{baseY:r,phase:a,bobSpeed:l,bobAmount:c,spin:h}=s.userData;s.position.y=r+Math.sin(e*l+a)*c,s.rotation.y+=h*t,s.rotation.z=Math.sin(e*.3+a)*.015}for(const s of this.distant||[])s.position.y=s.userData.baseY+Math.sin(e*.15+s.userData.phase)*.5,s.rotation.y+=t*.008}}function l2(o,t=22,e=88){const n=[],i=[],s=[];n.push(0,0,0),i.push(.5,.5);for(let l=1;l<=t;l++){const c=l/t*o;for(let h=0;h<e;h++){const u=h/e*xe;n.push(Math.cos(u)*c,Math.sin(u)*c,0),i.push(Math.cos(u)*c/(o*2)+.5,Math.sin(u)*c/(o*2)+.5)}}const r=l=>1+(l-1)*e;for(let l=0;l<e;l++){const c=(l+1)%e;s.push(0,r(1)+l,r(1)+c)}for(let l=1;l<t;l++){const c=r(l),h=r(l+1);for(let u=0;u<e;u++){const d=(u+1)%e;s.push(c+u,h+u,c+d),s.push(c+d,h+u,h+d)}}const a=new ae;return a.setAttribute("position",new Ut(n,3)),a.setAttribute("uv",new Ut(i,2)),a.setIndex(s),a.computeVertexNormals(),a}function c2(){return new hn({uniforms:{uTime:{value:0},uWater:{value:new O("#5fb8b1")},uDeep:{value:new O("#2b7d8b")},uSky:{value:new O("#cfe3e8")},uSun:{value:new O("#fff1c6")},uRain:{value:0},uFreeze:{value:0},uOpacity:{value:.9},uNight:{value:0}},vertexShader:`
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
        float lip = smoothstep(0.925, 1.0, vUv.y);
        float spill = smoothstep(0.97, 1.14, vUv.y);
        // The first third of the stream lies inside the pond. Fade it in over
        // that whole run and match the pond's colour at the mouth, so the flow
        // is fed by the lake instead of appearing as a ribbon laid on top of it.
        float mouth = smoothstep(0.0, 0.5, vUv.y);
        float centre = 1.0 - abs(vUv.x - 0.5) * 1.7;
        vec3 hi = mix(vec3(0.84, 0.97, 0.96), vec3(0.45, 0.61, 0.65), uNight);
        vec3 foamCol = mix(vec3(0.9, 0.99, 0.98), vec3(0.5, 0.66, 0.7), uNight);
        vec3 base = mix(uDeep, uWater, 0.5 + n * 0.5);
        base = mix(base, uSky, 0.16 + 0.06 * n);
        vec3 col = base * (0.9 + centre * 0.12);
        col = mix(col, hi, stripe * 0.22 + edgeFoam * 0.18 + sparkle * 0.85 + streak * 0.55);
        col = mix(col, foamCol, lip * (0.12 + stripe * 0.14) + spill * 0.28 + edgeFoam * 0.05);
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
        alpha *= mouth;
        alpha = mix(alpha, 0.98, ice);
        // Feather the banks so the water sinks into the soil rather than
        // ending on a cut-out edge.
        float edgeSoft = smoothstep(0.0, 0.075, min(vUv.x, 1.0 - vUv.x));
        alpha *= mix(0.45, 1.0, edgeSoft);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:le})}class h2{constructor({lowPower:t=!1}={}){this.group=new et,this.group.name="water",this.random=Se(771),this.lowPower=t,this.mats=[],this.foamMats=[],this.foamNight=new O("#a3bec4"),this.buildPond(),this.buildPondBed(),this.buildStream(),this.buildOutlet(),this.buildStreamStones(),this.buildWaterfall(),this.buildShoreDetails(),this.buildPondBorder(),this.buildKoi(),this.buildMist()}buildPond(){const t=qv();this.pondMaterial=t,this.mats.push(t);const e=l2(Et.radius,this.lowPower?16:24,this.lowPower?64:88),n=new U(e,t);n.rotation.x=-Math.PI/2,n.position.set(Et.x,Et.waterY,Et.z),n.name="pond",n.renderOrder=2,this.group.add(n),this.pond=n}buildStream(){const t=[],e=[],n=[],i=this.lowPower?3:5,s=this.lowPower?5:8,r=Ke[Ke.length-1],a=Ke[Ke.length-2],l=r.x-a.x,c=r.z-a.z,h=Math.hypot(l,c)||1,u=l/h,d=c/h,f=-d,g=u,v=(C,R,M,_,L)=>{for(let F=0;F<i;F++){const N=(F/(i-1)-.5)*_,X=F===1||F===i-2?.006:0;t.push(C+f*N,M+X,R+g*N),e.push(F/(i-1),L)}};for(let C=0;C<Ke.length;C++){const R=Ke[C],M=Ke[Math.max(0,C-1)],_=Ke[Math.min(Ke.length-1,C+1)],L=_.x-M.x,F=_.z-M.z,N=Math.hypot(L,F)||1,X=-F/N,W=L/N,$=.28*he(.16,.3,R.t)*(1-he(.45,.62,R.t)),K=xn.width*(.95+.05*Math.sin(R.t*Math.PI*2)+$+.035*Math.sin(R.t*29+1.2));for(let k=0;k<i;k++){const ct=(k/(i-1)-.5)*K,lt=R.x+X*ct,ut=R.z+W*ct,Bt=k===1?.012:0;t.push(lt,Kr(R.t)+.012+Bt,ut),e.push(k/(i-1),R.t)}}const p=xn.width*(.95+.035*Math.sin(29+1.2)),m=p*.985,x=Go/Math.sin(so);for(let C=1;C<=s;C++){const R=C/s,M=R*so,_=x*Math.sin(M),L=x*(1-Math.cos(M)),F=p+(m-p)*he(0,1,R);v(r.x+u*_,r.z+d*_,Kr(1)+.012-L,F,1+R*.16)}const w=Ke.length+s;for(let C=0;C<w-1;C++)for(let R=0;R<i-1;R++){const M=C*i+R,_=C*i+R+1,L=(C+1)*i+R,F=(C+1)*i+R+1;n.push(M,L,_),n.push(_,L,F)}const y=new ae;y.setAttribute("position",new Ut(t,3)),y.setAttribute("uv",new Ut(e,2)),y.setIndex(n),y.computeVertexNormals();const E=c2();this.streamMaterial=E,this.mats.push(E);const T=new U(y,E);T.renderOrder=3,this.stream=T,this.group.add(T)}sampleStream(t){const e=ne(t,0,1),n=e*(Ke.length-1),i=Math.min(Math.floor(n),Ke.length-2),s=n-i,r=Ke[i],a=Ke[i+1],l=r.x+(a.x-r.x)*s,c=r.z+(a.z-r.z)*s,h=a.x-r.x,u=a.z-r.z,d=Math.hypot(h,u)||1;return{x:l,z:c,nx:-u/d,nz:h/d,y:Kr(e)}}buildOutlet(){const t=Ke[2].x-Et.x,e=Ke[2].z-Et.z,n=Math.atan2(e,t),i=new Me({color:"#eafaf5",transparent:!0,opacity:.42,depthWrite:!1,side:le}),s=new U(new _i(Et.radius-.18,Et.radius+.2,34,1,-n-.62,1.24),i);s.rotation.x=-Math.PI/2,s.position.set(Et.x,Et.waterY+.04,Et.z),s.renderOrder=3,this.foamMats.push({mat:i,base:i.color.clone(),baseOpacity:i.opacity}),this.group.add(s),this.outletArc=s;for(let M=0;M<7;M++){const _=n+(M/6-.5)*.85,L=Et.radius+.03+this.random()*.18,F=new Me({color:"#f4fffb",transparent:!0,opacity:.28+this.random()*.22,depthWrite:!1}),N=new U(new ln(.06+this.random()*.08,8),F);this.foamMats.push({mat:F,base:F.color.clone(),baseOpacity:F.opacity}),N.rotation.x=-Math.PI/2,N.position.set(Et.x+Math.cos(_)*L,Et.waterY+.038,Et.z+Math.sin(_)*L),N.scale.y=.55,this.group.add(N)}const r=16,a=4,l=[],c=[],h=[],u=Math.cos(n),d=Math.sin(n),f=-d,g=u;for(let M=0;M<r;M++){const _=M/(r-1),L=.55+_*(Et.radius+.12-.55),F=.34+_*1.05;for(let N=0;N<a;N++){const X=N/(a-1),W=(X-.5)*F;l.push(Et.x+u*L+f*W,Et.waterY+.018-_*.018,Et.z+d*L+g*W),c.push(X,_)}}for(let M=0;M<r-1;M++)for(let _=0;_<a-1;_++){const L=M*a+_,F=M*a+_+1,N=(M+1)*a+_,X=(M+1)*a+_+1;h.push(L,N,F,F,N,X)}const v=new ae;v.setAttribute("position",new Ut(l,3)),v.setAttribute("uv",new Ut(c,2)),v.setIndex(h);const p=new hn({uniforms:{uTime:{value:0},uNight:{value:0},uColor:{value:new O("#e8fbf6")}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uNight;
        uniform vec3 uColor;
        varying vec2 vUv;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
                     mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
        }
        void main() {
          float flow = vUv.y * 5.5 - uTime * 1.05;
          float streak = noise(vec2(vUv.x * 7.0, flow));
          float fine = noise(vec2(vUv.x * 23.0, flow * 2.0 + 3.0));
          float edgeX = smoothstep(0.0, 0.24, min(vUv.x, 1.0 - vUv.x));
          float edgeY = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
          float a = edgeX * edgeY * (0.05 + smoothstep(0.56, 0.94, streak) * 0.26 + smoothstep(0.72, 0.98, fine) * 0.12);
          vec3 col = mix(uColor, uColor * 0.62, uNight);
          gl_FragColor = vec4(col, a);
        }
      `,transparent:!0,depthWrite:!1,side:le}),m=new U(v,p);m.renderOrder=4,this.outletCurrent=m,this.outletCurrentMaterial=p,this.group.add(m);const x=new Ct({map:jn("#7c7466"),bumpMap:jn("#7c7466"),bumpScale:.03,color:"#cfc7b4",roughness:1,flatShading:!0}),w=-Math.sin(n),y=Math.cos(n);for(const M of[-1,1]){const _=Et.radius+.22,L=new U(new is(.19,0),x);L.position.set(Et.x+Math.cos(n)*_+w*M*.62,Et.waterY+.02,Et.z+Math.sin(n)*_+y*M*.62),L.scale.set(1.1,.68,.95),L.rotation.set(this.random(),this.random()*Mt,this.random()),L.castShadow=!0,L.receiveShadow=!0,this.group.add(L)}const E=this.lowPower?22:42,T=new Float32Array(E*3);this.outletFlecks=[];for(let M=0;M<E;M++)this.outletFlecks.push({t:.28+this.random()*.2,side:(this.random()-.5)*.9,speed:.02+this.random()*.035,phase:this.random()*Mt});const C=new ae;C.setAttribute("position",new ye(T,3));const R=new uo({size:.06,map:po(),transparent:!0,opacity:.6,color:"#f2fffb",depthWrite:!1,blending:Re});this.outletFoam=new Oi(C,R),this.outletFoam.renderOrder=5,this.group.add(this.outletFoam),this.updateOutletFlecks(0,0)}buildStreamStones(){const t=jn("#837c6d"),e=new Ct({map:t,bumpMap:t,bumpScale:.02,color:"#c9c0aa",roughness:1,flatShading:!0}),n=this.lowPower?12:22,i=new es(new is(1,0),e,n),s=new ke;for(let r=0;r<n;r++){const a=.34+r/n*.6+(this.random()-.5)*.015,l=this.sampleStream(a),c=r%2===0?1:-1,h=xn.width*.5+.06+this.random()*.24,u=.05+this.random()*.085,d=l.x+l.nx*c*h,f=l.z+l.nz*c*h,g=$t(d,f);s.position.set(d,g+u*.24,f),s.rotation.set(this.random()*Math.PI,this.random()*Mt,this.random()*Math.PI),s.scale.set(u*(1.1+this.random()*.4),u*(.6+this.random()*.35),u*(.9+this.random()*.3)),s.updateMatrix(),i.setMatrixAt(r,s.matrix)}i.castShadow=!0,i.receiveShadow=!0,this.group.add(i)}updateOutletFlecks(t,e){if(!this.outletFoam)return;const n=this.outletFoam.geometry.attributes.position.array;for(let i=0;i<this.outletFlecks.length;i++){const s=this.outletFlecks[i];s.t+=e*s.speed,s.t>.48&&(s.t-=.2);const r=this.sampleStream(s.t),a=Math.sin(t*2.1+s.phase)*.045;n[i*3]=r.x+r.nx*(s.side+a),n[i*3+1]=r.y+.035+Math.sin(t*3+s.phase)*.006,n[i*3+2]=r.z+r.nz*(s.side+a)}this.outletFoam.geometry.attributes.position.needsUpdate=!0}buildWaterfall(){const i=.95*Math.tan(so);this.crestSpillY=Xe.y+.012-Gv,this.fallBottomY=this.crestSpillY-i*1.3-.5*9.8*1.3*1.3,this.fallDrift=Go+.95*1.3;const s=this.lowPower?26:46,r=this.lowPower?3:7,a=-.581,l=gn.x,c=(St,Rt=1,Y=0,at=1)=>{const _t=St*1.3*at,yt=Math.max(0,1-St/.11),wt=Go+.95*_t+Y-yt*.045;return{x:Xe.x+gn.x*wt,z:Xe.z+gn.z*wt,y:this.crestSpillY+yt*.035-i*_t-.5*9.8*_t*_t,width:xn.width*Rt*(1.03+.22*St)}},h=({widthScale:St,outward:Rt,timeScale:Y=1,bowScale:at=1})=>{const _t=[],yt=[],wt=[];for(let Lt=0;Lt<=s;Lt++){const z=Lt/s,Q=c(z,St,Rt,Y);for(let tt=0;tt<r;tt++){const ot=tt/(r-1),nt=(ot-.5)*Q.width,bt=Math.cos((ot-.5)*Math.PI)*.085*at*(1-z*.32)*he(0,.1,z),ht=Math.pow((ot-.5)*2,2)*.012*(1-z*.6)*he(0,.08,z);_t.push(Q.x+a*nt+gn.x*bt,Q.y-ht,Q.z+l*nt+gn.z*bt),yt.push(ot,z)}}for(let Lt=0;Lt<s;Lt++)for(let z=0;z<r-1;z++){const Q=Lt*r+z,tt=Lt*r+z+1,ot=(Lt+1)*r+z,nt=(Lt+1)*r+z+1;wt.push(Q,ot,tt),wt.push(tt,ot,nt)}const Ft=new ae;return Ft.setAttribute("position",new Ut(_t,3)),Ft.setAttribute("uv",new Ut(yt,2)),Ft.setIndex(wt),Ft.computeVertexNormals(),Ft},u=Or({color:new O("#93d6d8"),deep:new O("#357884"),top:new O("#6dbcc1")});u.uniforms.uOpacity.value=.5,u.uniforms.uSpeed.value=.74,this.waterfallBackMaterial=u,this.mats.push(u);const d=new U(h({widthScale:1.03,outward:-.09,timeScale:1.045,bowScale:.6}),u);d.renderOrder=3,this.group.add(d);const f=Or({color:new O("#d4f4f2"),deep:new O("#3f96a1"),top:new O("#7ccbce")});f.uniforms.uOpacity.value=.97,this.waterfallMaterial=f,this.mats.push(f);const g=new U(h({widthScale:.95,outward:0}),f);g.renderOrder=4,this.group.add(g);const v=Or({color:new O("#f2ffff"),deep:new O("#a8dcdf"),top:new O("#dffcff")});v.uniforms.uOpacity.value=.4,v.uniforms.uSpeed.value=1.22,this.waterfallFrontMaterial=v,this.mats.push(v);const p=new U(h({widthScale:.82,outward:.085,timeScale:1.02,bowScale:1.35}),v);p.renderOrder=5,this.group.add(p),this.waterfallMeshes=[d,g,p];const m=Or({color:new O("#9edcdd"),deep:new O("#3d8591"),top:new O("#68b4ba")});m.uniforms.uOpacity.value=.8,m.uniforms.uSpeed.value=.86,this.waterfallSideMaterial=m,this.mats.push(m);const x=St=>{const Rt=[],Y=[],at=[];for(let yt=0;yt<=s;yt++){const wt=yt/s,Ft=c(wt,1.03,-.09,1.045),Lt=c(wt,.82,.085,1.02),z=(St<0?0:1)-.5,Q=(St<0?0:1)-.5;Rt.push(Ft.x+a*z*Ft.width,Ft.y,Ft.z+l*z*Ft.width,Lt.x+a*Q*Lt.width,Lt.y,Lt.z+l*Q*Lt.width),Y.push(0,wt,1,wt)}for(let yt=0;yt<s;yt++){const wt=yt*2;at.push(wt,wt+1,wt+2,wt+1,wt+3,wt+2)}const _t=new ae;return _t.setAttribute("position",new Ut(Rt,3)),_t.setAttribute("uv",new Ut(Y,2)),_t.setIndex(at),_t.computeVertexNormals(),_t};for(const St of[-1,1]){const Rt=new U(x(St),m);Rt.renderOrder=4,this.group.add(Rt),this.waterfallMeshes.push(Rt)}const w=[],y=new O("#575347"),E=new O("#837b68"),T=new O("#b7ae97"),C=new O("#6d6d60"),R=new O("#71894c"),M=new O,_=new b(a,0,l),L=new b(1,0,0),F=(St,Rt)=>{let Y=St;if(Y.index){const Lt=Y.toNonIndexed();Y.dispose(),Y=Lt}const at=Y.attributes.position,_t=Y.attributes.normal;for(let Lt=0;Lt<at.count;Lt++){const z=new b().fromBufferAttribute(at,Lt),Q=new b().fromBufferAttribute(_t,Lt),tt=Math.sin(z.x*4.1+Rt*1.3)*Math.cos(z.z*3.7-Rt)*.032+Math.sin((z.x+z.y+z.z)*6.3+Rt*2.1)*.014;z.addScaledVector(Q,tt),at.setXYZ(Lt,z.x,z.y,z.z)}Y.computeVertexNormals();const yt=[],wt=Y.attributes.position,Ft=Y.attributes.normal;for(let Lt=0;Lt<wt.count;Lt++){const z=wt.getX(Lt),Q=wt.getY(Lt),tt=wt.getZ(Lt),ot=Ft.getY(Lt),nt=Math.sin(z*8.3+Rt)*Math.cos(tt*7.1-Rt*.7)*.5+.5;M.copy(y).lerp(T,.28+nt*.58),M.lerp(E,.25);const bt=he(.26,.74,ot)*(.35+nt*.65);bt>.18&&M.lerp(R,Math.min(.72,bt)),Q<.5&&M.lerp(C,.5*he(.5,.32,Q)),yt.push(M.r,M.g,M.b)}Y.setAttribute("color",new Ut(yt,3)),w.push(Y)},N=Go/Math.sin(so),X=new It(N*.97,N*1.06,1.55,14,3);X.rotateZ(Math.PI/2),X.applyQuaternion(new Pe().setFromUnitVectors(L,_)),X.translate(Xe.x,Xe.y+.012-N,Xe.z),F(X,2.7);const W=[{side:-1,across:.74,along:.03,sx:.34,sy:.3,sz:.34,seed:4.2},{side:1,across:.72,along:-.02,sx:.36,sy:.28,sz:.38,seed:7.6},{side:-1,across:1.02,along:-.14,sx:.25,sy:.22,sz:.28,seed:11.3},{side:1,across:1,along:.1,sx:.24,sy:.2,sz:.27,seed:15.8},{side:-1,across:.52,along:-.3,sx:.2,sy:.17,sz:.22,seed:19.4},{side:1,across:.58,along:-.26,sx:.18,sy:.16,sz:.2,seed:23.1}];for(const St of W){const Rt=new is(1,0);Rt.scale(St.sx,St.sy,St.sz),Rt.rotateY(St.seed*1.7%Mt);const Y=Xe.x+a*St.side*St.across+gn.x*St.along,at=Xe.z+l*St.side*St.across+gn.z*St.along,yt=Math.max($t(Y,at),.2)+St.sy*.48;Rt.translate(Y,yt,at),F(Rt,St.seed)}const $=Ze(w,!1);w.forEach(St=>St.dispose());const K=jn("#7d7564"),k=new Ct({map:K,bumpMap:K,bumpScale:.035,vertexColors:!0,roughness:.95,metalness:0,flatShading:!0});this.sillSnow=Fn(k,0,{strength:.7,mode:"dust"});const ct=new U($,k);ct.name="waterfall-sill",ct.castShadow=!0,ct.receiveShadow=!0,this.group.add(ct),this.waterfallSill=ct;const lt=[];for(let St=0;St<34;St++){const Rt=this.random()*so,Y=N*Math.sin(Rt),at=N*(1-Math.cos(Rt)),_t=(this.random()-.5)*xn.width*.78;lt.push(Xe.x+gn.x*Y+a*_t,Xe.y+.012-at+.016+this.random()*.02,Xe.z+gn.z*Y+l*_t)}const ut=new ae;ut.setAttribute("position",new Ut(lt,3));const Bt=new uo({size:.056,map:po(),transparent:!0,opacity:.55,color:"#f2ffff",depthWrite:!1,blending:Re}),zt=new Oi(ut,Bt);zt.renderOrder=6,this.group.add(zt),this.crestFoam=zt}buildShoreDetails(){const t=new Ct({color:"#5e8a4e",roughness:.9,side:le}),e=new Ct({color:"#f1c3cf",roughness:.8,emissive:"#4f1c2b",emissiveIntensity:.15});this.lilyMeshes=[];for(let r=0;r<10;r++){const a=this.random()*Mt,l=.65+this.random()*1.15,c=new U(new ln(.14+this.random()*.14,10,.4,Math.PI*1.8),t);if(c.rotation.x=-Math.PI/2,c.rotation.z=this.random()*Mt,c.position.set(Et.x+Math.cos(a)*l,Et.waterY+.032,Et.z+Math.sin(a)*l),this.group.add(c),this.lilyMeshes.push(c),r<4){const h=new et;for(let u=0;u<5;u++){const d=new U(new Ge(.035,.12,4),e);d.position.set(Math.cos(u/5*Mt)*.04,.05,Math.sin(u/5*Mt)*.04),d.rotation.z=Math.cos(u/5*Mt)*.6,d.rotation.x=Math.sin(u/5*Mt)*.6,h.add(d)}h.position.copy(c.position),this.group.add(h),this.lilyMeshes.push(h)}}const n=[],i=[],s=new O("#617a3f");for(let r=0;r<38;r++){const a=this.random()*Mt,l=Et.radius+.05+this.random()*.7,c=Et.x+Math.cos(a)*l,h=Et.z+Math.sin(a)*l,u=Math.max($t(c,h),Et.waterY-.1),d=.4+this.random()*.8,f=new It(.01,.017,d,4);f.translate(c,u+d/2,h);const g=[],v=s.clone().offsetHSL(0,0,(this.random()-.5)*.08);for(let p=0;p<f.attributes.position.count;p++)g.push(v.r,v.g,v.b);if(f.setAttribute("color",new Ut(g,3)),n.push(f),this.random()>.45){const p=new It(.028,.032,.12,5);p.translate(c+(this.random()-.5)*.05,u+d+.04,h+(this.random()-.5)*.05),i.push(p)}}if(n.length){const r=Ze(n,!1);n.forEach(l=>l.dispose());const a=new U(r,new Ct({vertexColors:!0,roughness:.9}));a.castShadow=!0,this.group.add(a),this.reedMesh=a,this.reedBaseColors=r.attributes.color.array.slice()}if(i.length){const r=Ze(i,!1);i.forEach(l=>l.dispose());const a=new U(r,new Ct({color:"#6c4b2f",roughness:.9}));a.castShadow=!0,this.group.add(a)}}buildPondBed(){const t=Is(7711),e=Is(9931),n=this.lowPower?10:18,i=this.lowPower?48:96,s=Et.radius,r=[],a=[],l=[],c=new O("#5b4a34"),h=new O("#927a56"),u=new O("#78964a"),d=new O("#8d9b57"),f=new O("#3e3527"),g=new O,v=(k,ct)=>{const lt=$t(k,ct)+.006;r.push(k,lt,ct);const ut=k-Et.x,Bt=ct-Et.z,zt=Math.hypot(ut,Bt),St=ki(t,ut*1.5+1.7,Bt*1.5-2.2,3)*.5+.5,Rt=e(ut*6.2,Bt*6.2)*.5+.5,Y=ki(e,ut*.8+5,Bt*.8+3,2)*.5+.5;g.copy(c).lerp(h,he(.35,.85,Rt)*.55),g.lerp(f,(1-St)*.5);const at=ki(t,ut*2.1-3,Bt*2.1+7,2)*.5+.5,_t=he(.46,.64,at*.75+Y*.25)*(.3+.7*he(.9,1.95,zt));g.lerp(u,_t*.95),g.lerp(h,he(1.76,2.05,zt)*he(.25,.7,Rt)*.5),g.lerp(d,he(1.6,2.05,zt)*he(.45,.86,Rt)*.28);const yt=ne(Et.waterY-lt,0,.6);g.multiplyScalar(.9+yt*.12),g.r=ne(g.r+(Rt-.5)*.08,0,1),g.g=ne(g.g+(Rt-.5)*.07,0,1),g.b=ne(g.b+(Rt-.5)*.04,0,1),a.push(g.r,g.g,g.b),l.push(ut/(s*2)+.5,Bt/(s*2)+.5)};v(Et.x,Et.z);for(let k=1;k<=n;k++){const ct=k/n*s;for(let lt=0;lt<i;lt++){const ut=lt/i*Mt;v(Et.x+Math.cos(ut)*ct,Et.z+Math.sin(ut)*ct)}}const p=[],m=k=>1+(k-1)*i;for(let k=0;k<i;k++){const ct=(k+1)%i;p.push(0,m(1)+k,m(1)+ct)}for(let k=1;k<n;k++){const ct=m(k),lt=m(k+1);for(let ut=0;ut<i;ut++){const Bt=(ut+1)%i;p.push(ct+ut,lt+ut,ct+Bt),p.push(ct+Bt,lt+ut,lt+Bt)}}const x=new ae;x.setAttribute("position",new Ut(r,3)),x.setAttribute("color",new Ut(a,3)),x.setAttribute("uv",new Ut(l,2)),x.setIndex(p),x.computeVertexNormals();const w=aa().clone();w.repeat.set(4.4,4.4),w.needsUpdate=!0;const y=new Ct({vertexColors:!0,map:w,bumpMap:w,bumpScale:.03,roughness:.98,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),E=new U(x,y);E.name="pond-bed",E.receiveShadow=!0,this.group.add(E),this.pondBed=E;const T=new Ct({map:jn("#6f6858"),bumpMap:jn("#6f6858"),bumpScale:.02,color:"#9b937f",roughness:1,flatShading:!0}),C=this.lowPower?16:28,R=new es(new is(1,0),T,C),M=new Ce,_=new Pe,L=new b,F=new b;for(let k=0;k<C;k++){const ct=this.random()*Mt,lt=.35+this.random()*1.35,ut=.032+this.random()*.045,Bt=Et.x+Math.cos(ct)*lt,zt=Et.z+Math.sin(ct)*lt;L.set(Bt,$t(Bt,zt)+ut*.5,zt),_.setFromEuler(new Rn(this.random()*.5,this.random()*Mt,this.random()*.5)),F.set(ut*(.9+this.random()*.4),ut*.62,ut),M.compose(L,_,F),R.setMatrixAt(k,M)}R.receiveShadow=!0,this.group.add(R),this.pondPebbles=R;const N=["#789a4d","#86a45a","#6a8b45","#91a45e"],X=new Ct({color:"#ffffff",roughness:1,flatShading:!0}),W=this.lowPower?16:30,$=new es(new wi(1,1),X,W),K=new O;for(let k=0;k<W;k++){const ct=this.random()*Mt,lt=.55+this.random()*1.35,ut=.09+this.random()*.16,Bt=Et.x+Math.cos(ct)*lt,zt=Et.z+Math.sin(ct)*lt;L.set(Bt,$t(Bt,zt)+ut*.1,zt),_.setFromEuler(new Rn(0,this.random()*Mt,0)),F.set(ut,ut*.24,ut*(.7+this.random()*.45)),M.compose(L,_,F),$.setMatrixAt(k,M),K.set(N[Math.floor(this.random()*N.length)]),$.setColorAt(k,K)}$.receiveShadow=!0,this.group.add($),this.pondMoss=$}buildPondBorder(){const t=Se(6187),e=Math.atan2(-.2,-2.09),n=Math.atan2(Ke[4].z-Et.z,Ke[4].x-Et.x),i=Math.atan2(2.56-Et.z,6.47-Et.x),s=(w,y)=>{const E=Math.abs(w-y)%Mt;return Math.min(E,Mt-E)},r=[],a=new O("#6a6557"),l=new O("#d9d1bd"),c=new O("#8f8878"),h=new O("#7f9465"),u=new O,d=(w,y,E,T)=>{const C=Et.x+Math.cos(w)*y,R=Et.z+Math.sin(w)*y,_=Math.max($t(C,R),Et.waterY-.17)+E*.3,L=new wi(1,1),F=L.attributes.position,N=new b;for(let K=0;K<F.count;K++){N.fromBufferAttribute(F,K);const k=Math.sin(N.x*3.9+T*1.7)*Math.cos(N.z*3.1-T*.9)*.13+Math.sin((N.x+N.y+N.z)*5.3+T)*.06;N.multiplyScalar(1+k),F.setXYZ(K,N.x,N.y,N.z)}L.scale(E*(1.06+t()*.28),E*(.58+t()*.2),E*(.88+t()*.28)),L.rotateY(t()*Mt),L.rotateZ((t()-.5)*.16),L.rotateX((t()-.5)*.12),L.translate(C,_,R),L.computeVertexNormals();const X=L.attributes.normal,W=L.attributes.position,$=[];for(let K=0;K<W.count;K++){const k=W.getX(K),ct=W.getY(K),lt=W.getZ(K),ut=X.getY(K),Bt=Math.sin(k*7.1+T*2.3)*Math.cos(lt*6.7-T*1.1)*.5+.5;u.copy(c).lerp(l,.35+Bt*.6);const zt=he(.24,.82,ut)*(.3+Bt*.7);zt>.16&&u.lerp(h,Math.min(.8,zt)),ct<Et.waterY+.035&&u.lerp(a,.42),$.push(u.r,u.g,u.b)}L.setAttribute("color",new Ut($,3)),r.push(L)},f=this.lowPower?18:30;for(let w=0;w<f;w++){const y=w/f*Mt+(t()-.5)*.07;if(s(y,e)<.46||s(y,n)<.4||s(y,i)<.2)continue;const E=Et.radius+.04+t()*.36,T=.125+t()*.18+(t()>.84?.09:0);d(y,E,T,t()*40)}const g=[.86,1.6,2.38,4.02,5.12];for(const w of g)s(w,e)<.5||s(w,n)<.45||d(w+(t()-.5)*.12,Et.radius+.16+t()*.24,.3+t()*.16,t()*40);const v=Ze(r,!1);r.forEach(w=>w.dispose());const p=jn("#8b8474"),m=new Ct({map:p,bumpMap:p,bumpScale:.035,vertexColors:!0,color:"#ffffff",roughness:1,metalness:0,flatShading:!0});this.shoreSnow=Fn(m,0,{strength:.86});const x=new U(v,m);x.name="pond-border",x.castShadow=!0,x.receiveShadow=!0,this.group.add(x),this.pondBorder=x}buildKoi(){this.koi=[];const t=this.lowPower?3:5,e=["#eaa272","#de8a62","#8b8178","#f0bf74","#eaa272"];for(let n=0;n<t;n++){const i=new et,s=new Ct({map:e2(n%4),roughness:.34,metalness:.12,emissive:new O("#3a1d10"),emissiveIntensity:.04}),r=new Ct({color:e[n%e.length],roughness:.62,metalness:.02,transparent:!0,opacity:.92,side:le}),a=new Ct({color:"#161311",roughness:.35}),l=[[0,.205],[.028,.19],[.05,.16],[.064,.115],[.072,.06],[.074,.005],[.069,-.05],[.055,-.105],[.038,-.15],[.019,-.182],[0,-.2]],c=new Lc(l.map(([C,R])=>new ft(C,R)),14,0,Mt);c.rotateZ(-Math.PI/2),c.scale(1,.72,.9);const h=new U(c,s);h.castShadow=!1,i.add(h);for(const C of[-1,1]){const R=new U(new fe(.0095,7,6),new Ct({color:"#c9a04e",roughness:.35,metalness:.25}));R.scale.set(.75,1,.55),R.position.set(.137,.019,C*.047),i.add(R);const M=new U(new fe(.0062,6,5),a);M.position.set(.141,.019,C*.053),i.add(M);const _=new U(new fe(.0018,4,3),new Me({color:"#fff6dd",toneMapped:!1}));_.position.set(.146,.023,C*.056),i.add(_)}const u=new U(new Je(.009,.0022,4,8,Math.PI),a);u.position.set(.199,-.002,0),u.rotation.y=Math.PI/2,u.rotation.z=-Math.PI/2,i.add(u);const d=new Pn;d.moveTo(.055,.038),d.quadraticCurveTo(0,.1,-.075,.082),d.quadraticCurveTo(-.115,.055,-.12,.03),d.lineTo(-.05,.025),d.closePath();const f=new U(new bs(d,8),r);f.position.z=0,i.add(f);const g=[];for(const C of[-1,1]){const R=new et;R.position.set(.068,-.035,C*.048);const M=new Pn;M.moveTo(0,0),M.bezierCurveTo(.03,.02,.072,.03,.098,.004),M.bezierCurveTo(.072,-.015,.03,-.02,0,0);const _=new bs(M,7);_.rotateX(-Math.PI/2);const L=new U(_,r);L.rotation.z=C*.25,R.add(L),R.rotation.z=C*-.2,i.add(R),g.push({pivot:R,side:C})}for(const C of[-1,1]){const R=new Pn;R.moveTo(0,0),R.quadraticCurveTo(-.05,-.04,-.085,-.015),R.quadraticCurveTo(-.05,-.005,0,0);const M=new bs(R,5);M.rotateX(-Math.PI/2);const _=new U(M,r);_.position.set(-.085,-.045,C*.035),_.rotation.x=C*.55,i.add(_)}const v=new et;v.position.x=-.185;const p=new Pn;p.moveTo(0,0),p.bezierCurveTo(-.04,.045,-.11,.11,-.2,.095),p.quadraticCurveTo(-.16,.02,-.205,0),p.quadraticCurveTo(-.16,-.02,-.2,-.095),p.bezierCurveTo(-.11,-.11,-.04,-.045,0,0);const m=new U(new bs(p,10),r);m.scale.set(.82,.88,.88),v.add(m),i.add(v);for(let C=0;C<5;C++){const R=new U(new ln(.012,5),new Me({color:"#fff4dc",transparent:!0,opacity:.18}));R.position.set(.07-C*.028,.043,0),R.rotation.x=-Math.PI/2,i.add(R)}const x=this.random()*Mt,w=.5+this.random()*.8,y=Et.waterY-.13-this.random()*.04;i.position.set(Et.x+Math.cos(x)*w,y,Et.z+Math.sin(x)*w),i.rotation.y=-x+Math.PI/2,i.userData={offset:x,radius:w,speed:.12+this.random()*.14,phase:this.random()*10,y,body:h,tailPivot:v,pectorals:g,ripple:this.random()},this.group.add(i),this.koi.push(i);const E=new Me({color:"#e7fbf4",transparent:!0,opacity:0,depthWrite:!1,side:le,blending:Re}),T=new U(new _i(.1,.125,22),E);T.rotation.x=-Math.PI/2,T.position.set(i.position.x,Et.waterY+.012,i.position.z),T.renderOrder=4,T.userData={fish:i,mat:E},this.group.add(T),i.userData.rippleMesh=T}}buildMist(){this.mist=[];const t=va(),e=this.fallBottomY??-7.8,n=Xe.x+gn.x*((this.fallDrift??1.2)-.08),i=Xe.z+gn.z*((this.fallDrift??1.2)-.08);for(let l=0;l<7;l++){const c=new Ln({map:t,color:"#dff8f5",transparent:!0,opacity:.12+this.random()*.12,depthWrite:!1,blending:Re}),h=new vn(c);h.position.set(n+(this.random()-.5)*1.6,e+.2+this.random()*2.7,i+(this.random()-.5)*1.6);const u=1.4+this.random()*2.4;h.scale.set(u,u,1),h.userData={baseOpacity:c.opacity,phase:this.random()*Mt,speed:.2+this.random()*.3,bottom:e},this.group.add(h),this.mist.push(h)}const s=[];for(let l=0;l<60;l++)s.push(n+(this.random()-.5)*2.6,e+.2+this.random()*4.2,i+(this.random()-.5)*2.4);const r=new ae;r.setAttribute("position",new Ut(s,3));const a=new uo({size:.09,map:po(),transparent:!0,opacity:.45,color:"#dff8f5",depthWrite:!1,blending:Re});this.spray=new Oi(r,a),this.spray.userData={basePositions:s.slice(),baseX:n,baseZ:i,bottom:e},this.group.add(this.spray)}sync({skyColor:t,sunColor:e,sunDir:n,rain:i=0,night:s=0,time:r=0,freeze:a=0,snow:l=0}){this.nightLevel=s;const c=ne((a-.12)/.6,0,1),h=1-he(.18,.62,a);if(this.freezeLevel=c,this.pondMaterial){const d=this.pondMaterial.uniforms;d.uTime.value=r,d.uSky.value.copy(t),d.uSunColor.value.copy(e),d.uSunDir.value.copy(n).normalize(),d.uRain.value=i*h,d.uFreeze.value=c,d.uWater.value.setHSL(.49,.4-s*.12-c*.2,.48-s*.18+c*.14),d.uDeep.value.setHSL(.54,.5-s*.18-c*.22,.26-s*.1+c*.2),d.uOpacity.value=.52+c*.46}if(this.streamMaterial){const d=this.streamMaterial.uniforms,f=1-he(.26,.46,a);d.uTime.value=r,d.uRain.value=i*h,d.uFreeze.value=c,d.uOpacity.value=(.95+c*.04)*f,this.stream&&(this.stream.visible=f>.02),d.uSky.value.copy(t),d.uWater.value.setHSL(.49,.4-s*.12-c*.2,.48-s*.18+c*.14),d.uDeep.value.setHSL(.54,.5-s*.18-c*.22,.26-s*.1+c*.2),d.uSun.value.copy(e),d.uNight.value=s}if(this.outletCurrentMaterial&&(this.outletCurrentMaterial.uniforms.uTime.value=r,this.outletCurrentMaterial.uniforms.uNight.value=s,this.outletCurrent.visible=h>.02),this.waterfallMeshes){const d=a<.42;for(const f of this.waterfallMeshes)f.visible=d;this.crestFoam&&(this.crestFoam.visible=d)}if(this.mist)for(const d of this.mist)d.visible=h>.02;this.spray&&(this.spray.visible=h>.02),this.outletArc&&(this.outletArc.visible=h>.02),this.outletFoam&&(this.outletFoam.visible=h>.02);const u=he(.12,.78,a);if(this.shoreSnow&&(this.shoreSnow.value=ne(l,0,1)),this.lilyMeshes)for(const d of this.lilyMeshes)d.visible=h>.3;if(this.pondMoss&&(this.pondMoss.visible=h>.28),this.pondPebbles&&(this.pondPebbles.visible=h>.18),this.reedMesh&&this.reedBaseColors){const d=this.reedMesh.geometry.attributes.color,f=d.array;for(let g=0;g<f.length;g+=3)f[g]=this.reedBaseColors[g]+(.56-this.reedBaseColors[g])*u,f[g+1]=this.reedBaseColors[g+1]+(.47-this.reedBaseColors[g+1])*u,f[g+2]=this.reedBaseColors[g+2]+(.29-this.reedBaseColors[g+2])*u;d.needsUpdate=!0}this.waterfallMaterial&&(this.waterfallMaterial.uniforms.uTime.value=r,this.waterfallMaterial.uniforms.uNight.value=s),this.waterfallBackMaterial&&(this.waterfallBackMaterial.uniforms.uNight.value=s),this.waterfallFrontMaterial&&(this.waterfallFrontMaterial.uniforms.uNight.value=s),this.waterfallSideMaterial&&(this.waterfallSideMaterial.uniforms.uNight.value=s),this.sillSnow&&(this.sillSnow.value=ne(l,0,1));for(const d of this.foamMats)d.mat.color.copy(d.base).lerp(this.foamNight,s*.85),d.mat.opacity=(d.baseOpacity??.4)*h;this.mist.forEach(d=>{const f=d.userData;d.material.opacity=f.baseOpacity*(.75+Math.sin(r*f.speed+f.phase)*.25)*(1-s*.32)})}update(t,e){this.pondMaterial&&(this.pondMaterial.uniforms.uTime.value=e),this.streamMaterial&&(this.streamMaterial.uniforms.uTime.value=e),this.waterfallMaterial&&(this.waterfallMaterial.uniforms.uTime.value=e),this.waterfallBackMaterial&&(this.waterfallBackMaterial.uniforms.uTime.value=e),this.waterfallFrontMaterial&&(this.waterfallFrontMaterial.uniforms.uTime.value=e),this.waterfallSideMaterial&&(this.waterfallSideMaterial.uniforms.uTime.value=e),this.updateOutletFlecks(e,t),this.outletArc&&(this.outletArc.material.opacity=.4+Math.sin(e*1.8)*.08,this.outletArc.scale.setScalar(1+Math.sin(e*1.3)*.012));const n=(this.freezeLevel||0)>.4;for(const i of this.koi){const s=i.userData;if(i.visible=!n,s.rippleMesh&&(s.rippleMesh.visible=!n),n)continue;const r=s.offset+e*s.speed;i.position.x=Et.x+Math.cos(r)*s.radius,i.position.z=Et.z+Math.sin(r)*s.radius,i.position.y=Et.waterY-.17+Math.sin(e*1.7+s.phase)*.025,i.rotation.y=-r-Math.PI/2+Math.sin(e*2+s.phase)*.15;const a=e*(2.1+s.speed*6)+s.phase;if(s.tailPivot&&(s.tailPivot.rotation.y=Math.sin(a)*.42+Math.sin(a*2.1)*.06,s.tailPivot.rotation.z=Math.sin(a+.7)*.1),s.body&&(s.body.rotation.y=Math.sin(a-.5)*.055,s.body.rotation.z=Math.sin(e*.9+s.phase)*.035),s.pectorals)for(const l of s.pectorals)l.pivot.rotation.x=Math.sin(a*.9+l.side*1.6)*.22,l.pivot.rotation.z=l.side*-.2+Math.sin(a*.7)*.07;if(s.rippleMesh){const l=s.rippleMesh,c=(e*.55+s.ripple)%1;l.position.x=i.position.x,l.position.z=i.position.z,l.position.y=Et.waterY+.012,l.scale.setScalar(.55+c*1.35),l.material.opacity=(1-c)*.34*(1-(this.nightLevel||0)*.5)}}if(this.mist){const i=this.fallBottomY??-7.8;for(const s of this.mist){const r=s.userData;s.position.x+=Math.sin(e*.3+r.phase)*t*.04,s.position.y+=t*.05,s.position.y>i+3.1&&(s.position.y=i-.1)}}if(this.spray){const i=this.spray.geometry.attributes.position.array,s=this.spray.userData.basePositions,r=this.spray.userData.bottom??-7.8;for(let a=0;a<i.length;a+=3)i[a+1]+=t*(.12+a%7*.018),i[a+1]>r+3.8&&(i[a+1]=r+.2),i[a]=s[a]+Math.sin(e*.5+a)*.08;this.spray.geometry.attributes.position.needsUpdate=!0}}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}const du=[["#f9f1dc","#f5d28a","#f7b5c8"],["#f3a6bc","#f7dbe2","#ffc9d6"],["#f6d05c","#f0b23f","#fae39b"],["#b9a5e8","#d3c7f2","#fff0f4"]],Ki=new b(0,1,0),ll=new b(0,0,1),fu=["#4a7834","#58883d","#679747","#75a452","#3e692c","#7eab59"],cl=["#39613d","#446e46","#4f7c50","#315636","#5c8a5b"],u2=["#e9a6ba","#f1bccb","#f6d3de","#dd93aa","#fbe6ec"],pu=["#446f33","#517e3b","#5f8d45","#3d642d"];function Pi(o,t){const e=t instanceof O?t:new O(t),n=new Float32Array(o.attributes.position.count*3);for(let i=0;i<o.attributes.position.count;i++)n[i*3]=e.r,n[i*3+1]=e.g,n[i*3+2]=e.b;return o.setAttribute("color",new ye(n,3)),o}function d2(o,t,e,n,i=5){const s=new b().subVectors(t,o),r=s.length(),a=new It(n,e,r,i,1);a.translate(0,r/2,0);const l=new Pe().setFromUnitVectors(Ki,s.clone().normalize());return a.applyQuaternion(l),a.translate(o.x,o.y,o.z),a}function pi(o,t,e=6){const n=[];for(let i=0;i<o.length-1;i++)n.push(d2(o[i],o[i+1],t[i],t[i+1],e));return Ze(n,!1)}function Oo(){const s=[];for(let a=0;a<3;a++){const l=a/3*Math.PI,c=[],h=[],u=[],d=Math.cos(l),f=Math.sin(l);for(let p=0;p<=4;p++){const m=p/4,x=Math.sin(m*Math.PI*.9)*.045;for(let w=0;w<=2;w++){const y=w/2,E=(y-.5)*.56,T=m*.52;c.push(E*d+x*f,T,-E*f+x*d),h.push(y,m)}}for(let p=0;p<4;p++)for(let m=0;m<2;m++){const x=p*3+m,w=x+1,y=x+2+1,E=y+1;u.push(x,y,w,w,y,E)}const g=new ae;g.setAttribute("position",new Ut(c,3)),g.setAttribute("uv",new Ut(h,2)),g.setIndex(u),g.computeVertexNormals();const v=g.attributes.normal;for(let p=0;p<v.count;p++)v.setXYZ(p,0,1,0);v.needsUpdate=!0,s.push(g)}const r=Ze(s,!1);return s.forEach(a=>a.dispose()),r}class f2{constructor({terrain:t,lowPower:e=!1,interactions:n}={}){this.terrain=t,this.lowPower=e,this.root=new et,this.root.name="vegetation",this.planted=[],this.treeAgents=[],this.treeColliders=[],this.plantCounts={tree:0,flower:0,grass:0},this.caps={tree:e?28:48,flower:e?42:80,grass:e?90:180},this.grassClumps=[],this.addedGrassMesh=null,this.removableTrees=[],this.removedTrees=[],this.time=0,this.interactions=n,this.timeUniform={value:0},this.flowerTimeUniform={value:0},this.random=Se(pe.seed+853),this.buildMaterials(),this.buildVariants(),this.placeInitialTrees(),this.buildOldOak(),this.buildBushes(),this.buildMushrooms(),this.buildFallenLog(),this.buildGrass(),this.buildRimGrass(),this.buildAddedGrass(),this.buildWildflowers(),this.buildGhosts()}buildMaterials(){this.leafTexture=Zv(),this.leafMaterial=new Ct({map:this.leafTexture,vertexColors:!0,alphaTest:.3,side:le,roughness:.94,metalness:0}),this.leafSnow=Fn(this.leafMaterial,0,{mode:"leaf",deadColor:"#7b6a4e",greyColor:"#9b988c",strength:.8}),this.leafDepthMaterial=new lc({depthPacking:nc,map:this.leafTexture,alphaTest:.3}),this.needleTexture=jv(),this.needleMaterial=new Ct({map:this.needleTexture,vertexColors:!0,alphaTest:.3,side:le,roughness:.96,metalness:0,emissive:new O("#1b2f1c"),emissiveIntensity:.22}),this.needleSnow=Fn(this.needleMaterial,0,{mode:"pine",greyColor:"#7c857e",strength:.92}),this.needleDepthMaterial=new lc({depthPacking:nc,map:this.needleTexture,alphaTest:.3}),this.barkMaterial=new Ct({map:ol(),bumpMap:ol(),bumpScale:.035,color:"#c9b08f",roughness:.98,metalness:0}),this.coreMaterial=new Ct({vertexColors:!0,roughness:.98,metalness:0,flatShading:!0}),this.grassTexture=Kv(),this.grassMaterial=new Ct({map:this.grassTexture,alphaTest:.32,side:le,roughness:1,metalness:0,transparent:!1}),this.grassSnow=Fn(this.grassMaterial),this.grassMaterial.onBeforeCompile=t=>{t.uniforms.uTime=this.timeUniform,t.uniforms.uSnow=this.grassSnow,t.vertexShader=`uniform float uTime;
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
        }`)},this.grassMaterial.customProgramCacheKey=()=>"tinygrassbrush-snow",this.flowerMaterial=new Ct({vertexColors:!0,roughness:.9,metalness:0,side:le,transparent:!0,opacity:1}),this.flowerMaterial.onBeforeCompile=t=>{t.uniforms.uTime=this.flowerTimeUniform,t.vertexShader=`uniform float uTime;
${t.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
        float swayF = smoothstep(0.0, 0.35, transformed.y);
        transformed.x += sin(uTime * 1.9 + transformed.y * 5.0 + position.x * 10.0) * 0.02 * swayF;
        transformed.z += cos(uTime * 1.5 + position.z * 8.0) * 0.014 * swayF;`)},this.flowerMaterial.customProgramCacheKey=()=>"tinyflowers"}makeLeafCard(t,e,n,i,s){const r=new Gn(n*i,n,1,1),a=new Pe().setFromUnitVectors(ll,e),l=new Pe().setFromEuler(new Rn(Math.random()*Mt,Math.random()*Mt,Math.random()*Mt));return a.slerp(l,.28+Math.random()*.18),r.applyQuaternion(a),r.translate(t.x,t.y,t.z),Pi(r,s)}makeCanopy({seed:t,center:e,radius:n,count:i,minSize:s,maxSize:r,palette:a,aspect:l=1,shell:c=.38,depthTint:h=.38}){const u=Se(t),d=[],f=new b,g=new b,v=new O;for(let p=0;p<i;p++){const m=u()*2-1,x=u()*xe,w=Math.sqrt(Math.max(0,1-m*m)),y=Math.pow(u(),c);f.set(e.x+Math.cos(x)*w*n.x*y,e.y+m*n.y*y,e.z+Math.sin(x)*w*n.z*y),g.set(f.x-e.x,(f.y-e.y)*.8,f.z-e.z),g.lengthSq()<1e-4&&g.set(0,1,0),g.normalize(),g.x+=(u()-.5)*.8,g.y+=(u()-.5)*.7,g.z+=(u()-.5)*.8,g.normalize(),v.set(a[Math.floor(u()*a.length)]),v.offsetHSL((u()-.5)*.025,(u()-.5)*.12,(u()-.5)*.09);const E=1-y,T=(f.y-e.y)/(n.y||1),C=.72+y*h+T*.06+(u()-.5)*.12-E*.1;v.multiplyScalar(ne(C,.45,1.3));const R=s+u()*(r-s);d.push(this.makeLeafCard(f,g,R,l,v))}return Ze(d,!1)}makeBroadleaf(t){const e=Se(t),n=[];n.push(pi([new b(0,0,0),new b(.03,.5,.02),new b(.11,1.02,.04),new b(.06,1.45,.02),new b(.15,1.9,0)],[.17,.14,.11,.085,.055],6));const i=[[[.08,1.2,.02],[.42,1.55,.12],[.7,2.05,.24],[.64,2.42,.18]],[[.05,1.35,0],[-.38,1.6,-.16],[-.62,2,-.2],[-.5,2.38,-.1]],[[.09,1.6,.03],[.12,1.92,.26],[.05,2.24,.44],[.12,2.48,.36]],[[.04,1.05,-.02],[-.18,1.32,-.34],[-.12,1.72,-.44]]];for(const a of i)n.push(pi(a.map(l=>new b(l[0],l[1],l[2])),[.06,.043,.028,.014].slice(0,a.length),5));for(let a=0;a<4;a++){const l=a/4*xe+e()*.5;n.push(pi([new b(Math.cos(l)*.08,.22,Math.sin(l)*.08),new b(Math.cos(l)*.34,.07,Math.sin(l)*.34),new b(Math.cos(l)*.52,.015,Math.sin(l)*.52)],[.075,.045,.012],5))}const s=Ze(n,!1),r=this.makeCanopy({seed:t*13+3,center:new b(0,2.18,0),radius:new b(.94,.66,.94),count:this.lowPower?420:680,minSize:.2,maxSize:.4,palette:fu,aspect:1.15,depthTint:.4});return{trunk:s,leaves:r,leafMaterial:this.leafMaterial,depthMaterial:this.leafDepthMaterial,height:3.05,radius:.26}}makePine(t){const e=Se(t),n=[];n.push(pi([new b(0,0,0),new b(.02,.65,.02),new b(-.02,1.3,0),new b(.04,1.95,-.02),new b(.02,2.5,0)],[.13,.105,.082,.055,.03],5));for(let u=0;u<5;u++){const d=u/5*xe+e(),f=.85+u*.32;n.push(pi([new b(0,f,0),new b(Math.cos(d)*.2,f+.06,Math.sin(d)*.2),new b(Math.cos(d)*.37,f+.03,Math.sin(d)*.37)],[.045,.028,.01],4))}const i=[],s=5;for(let u=0;u<s;u++){const d=u/(s-1),f=1.02+u*.36,g=(.62-d*.4)*(.92+e()*.14),v=new Ge(g*.72,.5,7,1);v.translate((e()-.5)*.04,f,(e()-.5)*.04);const p=new O(cl[3]).multiplyScalar(.9+d*.12);Pi(v,p),i.push(v)}const r=[],a=new b,l=new b,c=new O,h=this.lowPower?300:480;for(let u=0;u<h;u++){const d=Math.floor(e()*s),f=d/(s-1),g=1.02+d*.36+(e()-.5)*.2,v=(.2+e()*.45)*(1-f*.45),p=e()*xe;a.set(Math.cos(p)*v,g+(e()-.5)*.12,Math.sin(p)*v),l.set(Math.cos(p),-.12-e()*.4,Math.sin(p)).normalize();const m=.28+e()*.26,x=new Gn(m,m*(.9+e()*.3),1,1),w=new Pe().setFromUnitVectors(Ki,l),y=new Pe().setFromAxisAngle(l,e()*xe);w.premultiply(y),x.applyQuaternion(w),x.translate(a.x+l.x*m*.36,a.y+l.y*m*.36,a.z+l.z*m*.36),c.set(cl[Math.floor(e()*cl.length)]),c.offsetHSL(0,(e()-.5)*.08,(e()-.5)*.08),c.multiplyScalar(.82+e()*.38+f*.14),r.push(Pi(x,c))}return{trunk:Ze(n,!1),leaves:Ze(r,!1),core:Ze(i,!1),leafMaterial:this.needleMaterial,depthMaterial:this.needleDepthMaterial,height:3.2,radius:.23}}makeBlossom(t){const e=[];e.push(pi([new b(0,0,0),new b(-.03,.45,.02),new b(.04,.95,.03),new b(.01,1.4,0)],[.13,.1,.075,.045],6));const n=[[[.02,.9,.02],[.32,1.2,.15],[.52,1.55,.2]],[[.01,1,0],[-.28,1.26,-.14],[-.46,1.62,-.16]],[[.03,1.2,.02],[.08,1.5,.1],[.14,1.8,.06]]];for(const a of n)e.push(pi(a.map(l=>new b(l[0],l[1],l[2])),[.045,.03,.012],5));const i=this.makeCanopy({seed:t*17+5,center:new b(0,1.68,0),radius:new b(.82,.56,.82),count:this.lowPower?340:540,minSize:.18,maxSize:.34,palette:u2,aspect:1.1,depthTint:.35}),s=this.makeCanopy({seed:t*31+7,center:new b(0,1.78,0),radius:new b(.78,.5,.78),count:this.lowPower?60:110,minSize:.12,maxSize:.2,palette:["#fff5f8","#ffe6ef","#fbd0de"],depthTint:.2}),r=Ze([i,s],!1);return i.dispose(),s.dispose(),{trunk:Ze(e,!1),leaves:r,leafMaterial:this.leafMaterial,depthMaterial:this.leafDepthMaterial,height:2.7,radius:.23}}buildVariants(){this.variants={broadleaf:[this.makeBroadleaf(11),this.makeBroadleaf(23),this.makeBroadleaf(37)],pine:[this.makePine(51),this.makePine(68)],blossom:[this.makeBlossom(81),this.makeBlossom(97)]}}createTreeDisplay({type:t="broadleaf",scale:e=1,variant:n=0}={}){const i=this.variants[t]||this.variants.broadleaf,s=i[n%i.length],r=new et,a=new U(s.trunk,this.barkMaterial),l=new U(s.leaves,s.leafMaterial);if(a.castShadow=!0,a.receiveShadow=!0,l.castShadow=!0,l.receiveShadow=!0,l.customDepthMaterial=s.depthMaterial,r.add(a),s.core){const c=new U(s.core,this.coreMaterial);c.castShadow=!0,c.receiveShadow=!0,r.add(c)}return r.add(l),r.scale.setScalar(e),r}addTree(t,e,{type:n="broadleaf",scale:i=1,variant:s=0,planted:r=!1}={}){const a=this.createTreeDisplay({type:n,scale:i,variant:s});a.position.set(t,$t(t,e)-.02,e),a.rotation.y=this.random()*xe,a.userData.baseScale=i,this.root.add(a);const l={group:a,phase:this.random()*Mt,strength:.75+this.random()*.5,baseScale:i,planted:r,x:t,z:e,type:n,variant:s};return a.userData.treeAgent=l,this.treeAgents.push(l),this.treeColliders.push({x:t,z:e,radius:.34*i,planted:r,agent:l}),a}isFarFromTrees(t,e,n=.75){return this.treeColliders.every(i=>Math.hypot(t-i.x,e-i.z)>n+i.radius)}placeInitialTrees(){const t=[{x:-4.6,z:-3.6,radius:2.2,count:7,types:["pine","pine","broadleaf"]},{x:-6.4,z:-1.2,radius:1.8,count:4,types:["broadleaf","broadleaf","blossom"]},{x:4.6,z:-3.7,radius:1.8,count:4,types:["pine","broadleaf"]},{x:-5.6,z:3.4,radius:1.4,count:3,types:["blossom","broadleaf"]},{x:.5,z:-1.6,radius:1.4,count:2,types:["broadleaf"]}];for(const e of t){let n=0,i=0;for(;n<e.count&&i<100;){i++;const s=this.random()*xe,r=Math.sqrt(this.random())*e.radius,a=e.x+Math.cos(s)*r,l=e.z+Math.sin(s)*r;if(!this.terrain.isPlantable(a,l,"tree")||!this.isFarFromTrees(a,l,.7)||Math.hypot(a-Jn.x,l-Jn.z)<2)continue;const c=e.types[Math.floor(this.random()*e.types.length)],h=.82+this.random()*.46;this.addTree(a,l,{type:c,scale:h,variant:Math.floor(this.random()*this.variants[c].length)}),n++}}for(let e=0;e<10;e++){const n=e/10*xe+this.random()*.3,i=7.4+this.random()*1.3,s=Math.cos(n)*i,r=Math.sin(n)*i;if(os(s,r)<Et.radius+1.6||zi(s,r).dist<1.8||!this.terrain.isPlantable(s,r,"tree")||!this.isFarFromTrees(s,r,.8))continue;const a=this.random()>.45?"pine":"broadleaf";this.addTree(s,r,{type:a,scale:.7+this.random()*.4,variant:Math.floor(this.random()*this.variants[a].length)})}}buildOldOak(){const t=[];t.push(pi([new b(0,0,0),new b(.02,.55,0),new b(.1,1.15,.03),new b(.04,1.7,0),new b(.16,2.2,-.02)],[.42,.36,.29,.23,.15],7));const e=[];for(let p=0;p<6;p++){const m=p/6*xe+.3;e.push(pi([new b(Math.cos(m)*.12,.5,Math.sin(m)*.12),new b(Math.cos(m)*.52,.12,Math.sin(m)*.52),new b(Math.cos(m)*.86,.02,Math.sin(m)*.86)],[.14,.08,.02],5))}t.push(...e);const n=[[[.14,1.75,0],[.72,2.12,.26],[1.24,2.54,.4],[1.32,2.82,.36]],[[.12,1.68,0],[-.62,2,-.24],[-1.08,2.42,-.34],[-1.18,2.7,-.26]],[[.1,1.95,0],[.3,2.28,-.5],[.52,2.62,-.88],[.46,2.9,-.92]],[[.1,1.9,0],[-.28,2.28,.56],[-.42,2.6,.98]]];for(const p of n)t.push(pi(p.map(m=>new b(m[0],m[1],m[2])),[.14,.095,.055,.025].slice(0,p.length),6));const i=Ze(t,!1),s=this.makeCanopy({seed:611,center:new b(0,3.35,0),radius:new b(1.65,1.12,1.6),count:this.lowPower?900:1500,minSize:.22,maxSize:.44,palette:[...fu,"#86b260","#416b2e"],aspect:1.2,shell:.34,depthTint:.42}),r=new et,a=new U(i,this.barkMaterial),l=new U(s,this.leafMaterial);a.castShadow=!0,a.receiveShadow=!0,l.castShadow=!0,l.receiveShadow=!0,l.customDepthMaterial=this.leafDepthMaterial,r.add(a,l);const c=Jn.x,h=Jn.z,u=$t(c,h);r.position.set(c,u-.04,h),r.rotation.y=.6,this.root.add(r),this.treeColliders.push({x:c,z:h,radius:.8,planted:!1});const d=new et;d.position.set(1.2,2.54,.38),r.add(d);const f=new Ct({color:"#b39a6a",roughness:1}),g=new Ct({map:uc("#8a5c3b","#6b442c"),color:"#d8c3a6",roughness:.95});for(const p of[-.3,.3]){const m=new U(new It(.018,.018,1.5,4),f);m.position.set(p,-.75,0),d.add(m)}const v=new U(new _e(.75,.08,.25),g);v.position.set(0,-1.5,0),v.castShadow=!0,d.add(v),this.swing=d,this.treeAgents.push({group:r,phase:1.2,strength:.5,baseScale:1,planted:!1})}makeBush(t,e=1){const n=Se(t),i=[],s=Math.round((this.lowPower?70:115)*e),r=new O,a=new b,l=new b;for(let c=0;c<s;c++){const h=n()*xe,u=Math.pow(n(),.4),d=n()*2-1,f=Math.sqrt(Math.max(0,1-d*d)),g=.3+u*.12;a.set(Math.cos(h)*f*g,.24+d*.24*u,Math.sin(h)*f*g),l.set(Math.cos(h)*f,d*.7+.3,Math.sin(h)*f).normalize(),r.set(pu[Math.floor(n()*pu.length)]),r.offsetHSL(0,(n()-.5)*.1,(n()-.5)*.1),r.multiplyScalar(.7+n()*.4);const v=.14+n()*.14,p=new Gn(v,v,1,1),m=new Pe().setFromUnitVectors(ll,l);m.slerp(new Pe().setFromEuler(new Rn(n()*Mt,n()*Mt,n()*Mt)),.4),p.applyQuaternion(m),p.translate(a.x,a.y,a.z),i.push(Pi(p,r))}if(n()>.55)for(let c=0;c<5;c++){const h=new fe(.032,5,4);h.translate((n()-.5)*.5,.28+n()*.2,(n()-.5)*.5),Pi(h,"#c24c46"),i.push(h)}return Ze(i,!1)}buildBushes(){const t=this.makeBush(442),e=this.makeBush(119),n=[[-5.4,1.1],[-5.9,2.7],[.2,4.6],[-.2,-2.2],[2.6,-1.4],[5.2,.5],[6.6,-1.7],[-6.8,-3.6],[1.6,5.6],[-3,-3],[6.9,3],[-7.2,0]];for(let r=0;r<n.length;r++){const[a,l]=n[r];if(!this.terrain.isPlantable(a,l,"flower"))continue;const c=new U(r%2?t:e,this.leafMaterial);c.position.set(a,$t(a,l),l),c.rotation.y=this.random()*Mt,c.scale.setScalar(.85+this.random()*.5),c.castShadow=!0,c.receiveShadow=!0,c.customDepthMaterial=this.leafDepthMaterial,this.root.add(c)}const i=6.47,s=2.56;if(this.terrain.isPlantable(i,s,"flower")){const r=new U(this.makeBush(913,1.5),this.leafMaterial);r.position.set(i,$t(i,s),s),r.rotation.y=2.35,r.scale.setScalar(1.3),r.castShadow=!0,r.receiveShadow=!0,r.customDepthMaterial=this.leafDepthMaterial,this.root.add(r)}}buildMushrooms(){const t=new Ct({color:"#c75a4b",roughness:.85}),e=new Ct({color:"#e8dcc2",roughness:.9}),n=new Ct({color:"#f5e8cf",roughness:.9}),i=[[Zn.x+.7,Zn.z+.5],[Zn.x+1.1,Zn.z+.1],[Zn.x+.2,Zn.z+1],[-5,-2.4],[2,-2.2],[5.8,1],[-6.5,-2]];for(const[s,r]of i){if(!this.terrain.isPlantable(s,r,"flower"))continue;const a=new et,l=.14+this.random()*.14,c=new U(new It(.025,.04,l,6),e);c.position.y=l/2;const h=new U(new fe(.1+this.random()*.07,8,4,0,Mt,0,Math.PI/2),t);h.position.y=l,h.scale.y=.55,a.add(c,h);for(let d=0;d<3;d++){const f=new U(new fe(.014,4,3),n),g=this.random()*Mt;f.position.set(Math.cos(g)*.06,l+.02,Math.sin(g)*.06),a.add(f)}a.position.set(s,$t(s,r),r),a.rotation.y=this.random()*Mt;const u=.8+this.random()*.6;a.scale.setScalar(u),this.root.add(a)}}buildFallenLog(){const t=new Ct({map:ol(33),color:"#d8c4a8",roughness:1}),e=new U(new It(.16,.2,1.5,7),t),n=Zn.x+1.9,i=Zn.z-1.1,s=$t(n,i);e.position.set(n,s+.16,i),e.rotation.z=Math.PI/2,e.rotation.y=.4,e.castShadow=!0,e.receiveShadow=!0,this.root.add(e);const r=Se(788),a=[],l=new O;for(let h=0;h<34;h++){const u=r(),d=n-.7+u*1.4,f=i+(r()-.5)*.16,g=s+.28+r()*.04,v=.08+r()*.1,p=new Gn(v,v),m=new b((r()-.5)*.5,1,(r()-.5)*.5).normalize(),x=new Pe().setFromUnitVectors(ll,m);x.slerp(new Pe().setFromEuler(new Rn(r()*Mt,r()*Mt,r()*Mt)),.35),p.applyQuaternion(x),p.translate(d,g,f),l.set(r()>.5?"#6f8f45":"#53753a").multiplyScalar(.8+r()*.35),a.push(Pi(p,l))}const c=new U(Ze(a,!1),this.leafMaterial);c.castShadow=!0,c.receiveShadow=!0,this.root.add(c)}buildGrass(){const t=Se(pe.seed+3001),e=Oo(),n=this.lowPower?2200:4600,i=new es(e,this.grassMaterial,n),s=new ke,r=new O,a=new b,l=new Pe,c=new Pe;let h=0,u=0;for(;h<n&&u<n*7;){u++;const d=t()*xe,f=Math.sqrt(t())*(pe.radius-.2),g=Math.cos(d)*f,v=Math.sin(d)*f;if(os(g,v)<Et.radius+.02||zi(g,v).dist<.82)continue;let p=!1;for(const T of[ss.main,ss.tower])for(let C=0;C<T.length-1&&!p;C++){const R=T[C],M=T[C+1],_=M.x-R.x,L=M.z-R.z,F=_*_+L*L||1,N=ne(((g-R.x)*_+(v-R.z)*L)/F,0,1);Math.hypot(g-(R.x+_*N),v-(R.z+L*N))<.3&&(p=!0)}if(p)continue;const m=this.terrain.getNormalAt(g,v);if(m.y<.62)continue;a.set(m.x,m.y,m.z).normalize(),l.setFromUnitVectors(Ki,a),c.setFromAxisAngle(Ki,t()*xe),s.quaternion.copy(l).multiply(c),s.position.set(g,$t(g,v)-.015,v);const w=Math.min(os(g,v)-Et.radius,zi(g,v).dist)<1.1?.62:1,y=(.82+t()*.55)*w;s.scale.set(y,y*(.72+t()*.38),y),s.updateMatrix(),i.setMatrixAt(h,s.matrix);const E=Math.sin(g*.52+v*.31)*.5+.5;r.setHSL(.235+t()*.055,.38+t()*.22,.34+t()*.17+E*.04),i.setColorAt(h,r),h++}i.count=h,i.receiveShadow=!0,i.castShadow=!1,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.computeBoundingSphere(),this.root.add(i),this.grassMesh=i}buildRimGrass(){const t=Se(pe.seed+4471),e=Oo(),n=this.lowPower?120:230,i=new es(e,this.grassMaterial,n),s=new ke,r=new O,a=new b,l=new Pe,c=new Pe;let h=0;for(let u=0;u<n;u++){const d=u/n*xe+(t()-.5)*.05,f=pe.radius*(.966+t()*.024),g=Math.cos(d)*f,v=Math.sin(d)*f;if(Math.hypot(g-Xe.x,v-Xe.z)<1.3)continue;const p=this.terrain.getNormalAt(Math.cos(d)*(pe.radius-.12),Math.sin(d)*(pe.radius-.12));a.set(p.x,Math.max(.3,p.y),p.z).normalize(),l.setFromUnitVectors(Ki,a),c.setFromAxisAngle(Ki,t()*xe),s.quaternion.copy(l).multiply(c),s.position.set(g,$t(g,v)-.03,v);const m=.6+t()*.42;s.scale.set(m,m*(.72+t()*.4),m),s.updateMatrix(),i.setMatrixAt(h++,s.matrix),r.setHSL(.235+t()*.05,.34+t()*.2,.27+t()*.12),i.setColorAt(h-1,r)}i.count=h,i.receiveShadow=!0,i.castShadow=!1,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.computeBoundingSphere(),this.root.add(i),this.rimGrassMesh=i}plantFloatingGrass(t=[]){const e=Oo(),n=Se(pe.seed+5521);for(const i of t){const s=this.lowPower?9:16,r=new es(e,this.grassMaterial,s),a=new ke,l=new O;for(let c=0;c<s;c++){const h=n()*xe,u=Math.sqrt(n())*i.radius*.9,d=Math.sqrt(Math.max(0,1-(u/i.radius)**2)),f=i.size*(.23+n()*.16);a.position.set(Math.cos(h)*u,i.baseY+i.domeHeight*d-Math.max(.012,f*.12),Math.sin(h)*u),a.rotation.set(0,n()*xe,0),a.scale.set(f,f*(.8+n()*.35),f),a.updateMatrix(),r.setMatrixAt(c,a.matrix),l.setHSL(.235+n()*.055,.36+n()*.2,.28+n()*.12),r.setColorAt(c,l)}r.receiveShadow=!0,r.castShadow=!1,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),i.parent.add(r)}}buildAddedGrass(){const t=Oo(),e=this.caps.grass,n=new es(t,this.grassMaterial,e);n.count=0,n.receiveShadow=!0,n.castShadow=!1,n.frustumCulled=!1,n.instanceMatrix.setUsage(A0),this.root.add(n),this.addedGrassMesh=n}addGrassAt(t,e){const n=this.addedGrassMesh;if(!n)return!1;const i=this.grassClumps.length;if(i>=this.caps.grass)return!1;const s=this.terrain.getNormalAt(t,e),r=new b(s.x,s.y,s.z).normalize(),a=new Pe().setFromUnitVectors(Ki,r),l=new Pe().setFromAxisAngle(Ki,this.random()*xe),c=new ke;c.quaternion.copy(a).multiply(l),c.position.set(t,$t(t,e)-.015,e);const h=1.05+this.random()*.75;c.scale.set(h,h*(.8+this.random()*.5),h),c.updateMatrix(),n.setMatrixAt(i,c.matrix);const u=new O,d=Math.sin(t*.52+e*.31)*.5+.5;return u.setHSL(.235+this.random()*.055,.4+this.random()*.2,.35+this.random()*.16+d*.04),n.setColorAt(i,u),n.count=i+1,n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.computeBoundingSphere(),this.grassClumps.push({x:t,z:e}),this.plantCounts.grass=this.grassClumps.length,!0}removeGrassIndex(t){const e=this.addedGrassMesh;if(!e||t<0||t>=this.grassClumps.length)return!1;const n=this.grassClumps.length-1,i=new Ce,s=new O;return t!==n&&(e.getMatrixAt(n,i),e.setMatrixAt(t,i),e.instanceColor&&(e.getColorAt(n,s),e.setColorAt(t,s)),this.grassClumps[t]=this.grassClumps[n]),this.grassClumps.pop(),e.count=this.grassClumps.length,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.computeBoundingSphere(),this.plantCounts.grass=this.grassClumps.length,!0}clearAddedGrass(){this.addedGrassMesh&&(this.addedGrassMesh.count=0,this.addedGrassMesh.computeBoundingSphere()),this.grassClumps.length=0,this.plantCounts.grass=0}isClearForHouse(t,e){for(const n of this.treeColliders)if(Math.hypot(t-n.x,e-n.z)<n.radius+.95)return!1;return!0}findRemovable(t,e,n=.55){let i=null,s=1/0;for(const r of this.treeAgents){const a=n+(r.baseScale||1)*.16,l=Math.hypot(t-r.x,e-r.z);l<a&&l<s&&(s=l,i={kind:"tree",agent:r,x:r.x,z:r.z})}for(let r=0;r<this.grassClumps.length;r++){const a=this.grassClumps[r],l=Math.hypot(t-a.x,e-a.z);l<n*.8&&l<s&&(s=l,i={kind:"grass",index:r,clump:a,x:a.x,z:a.z})}for(const r of this.planted){if(r.kind!=="flower")continue;const a=Math.hypot(t-r.x,e-r.z);a<n*.8&&a<s&&(s=a,i={kind:"flower",item:r,x:r.x,z:r.z})}return i}removeTarget(t){if(!t)return null;if(t.kind==="tree"){const e=t.agent,n=this.treeAgents.indexOf(e);if(n<0)return null;this.treeAgents.splice(n,1),this.root.remove(e.group),e.planted||this.removedTrees.push(e);const i=this.treeColliders.findIndex(r=>r.agent===e);i>=0&&this.treeColliders.splice(i,1);const s=this.planted.findIndex(r=>r.kind==="tree"&&r.group===e.group);return s>=0&&this.planted.splice(s,1),e.planted&&(this.plantCounts.tree=Math.max(0,this.plantCounts.tree-1)),{kind:"tree",x:t.x,z:t.z}}if(t.kind==="grass")return this.removeGrassIndex(t.index)?{kind:"grass",x:t.x,z:t.z}:null;if(t.kind==="flower"){const e=this.planted.indexOf(t.item);return e<0?null:(this.planted.splice(e,1),this.root.remove(t.item.group),t.item.group.traverse(n=>{n.isMesh&&n.geometry&&n.geometry.dispose()}),this.plantCounts.flower=Math.max(0,this.plantCounts.flower-1),{kind:"flower",x:t.x,z:t.z})}return null}makeFlowerClump(t){const e=Se(t),n=[];for(let i=0;i<3;i++){const s=e()*Mt,r=.05+e()*.1,a=Math.cos(s)*r,l=Math.sin(s)*r,c=.16+e()*.18,h=new It(.006,.011,c,4);h.translate(a,c/2,l),Pi(h,"#6c9148"),n.push(h);const u=du[Math.floor(e()*du.length)],d=new O(u[Math.floor(e()*u.length)]),f=5;for(let v=0;v<f;v++){const p=v/f*Mt,m=new fe(.028+e()*.012,5,4);m.scale(1,.35,.65),m.rotateY(p),m.translate(a+Math.cos(p)*.04,c+.01,l+Math.sin(p)*.04),Pi(m,d),n.push(m)}const g=new fe(.018,5,4);g.translate(a,c+.012,l),Pi(g,"#efc74e"),n.push(g)}return Ze(n,!1)}buildWildflowers(){const t=Se(pe.seed+611),e=[this.makeFlowerClump(101),this.makeFlowerClump(211),this.makeFlowerClump(307),this.makeFlowerClump(419)],n=Math.floor((this.lowPower?150:280)/e.length),i=new ke,s=new O;this.flowerMeshes=[];for(let r=0;r<e.length;r++){const a=new es(e[r],this.flowerMaterial,n);let l=0,c=0;for(;l<n&&c<n*8;){c++;const h=t()*xe,u=Math.sqrt(t())*(pe.radius-.5),d=Math.cos(h)*u,f=Math.sin(h)*u;os(d,f)<Et.radius+.15||zi(d,f).dist<1||this.terrain.getNormalAt(d,f).y<.7||t()>.55&&Math.hypot(d- -2.3,f-1.7)>4.2&&Math.hypot(d- -4.2,f-3.6)>3.2||(i.position.set(d,$t(d,f)-.01,f),i.rotation.y=t()*Mt,i.scale.setScalar(.8+t()*.8),i.updateMatrix(),a.setMatrixAt(l,i.matrix),s.setHSL(.16+t()*.1,.2+t()*.2,.85+t()*.1),a.setColorAt(l,s),l++)}a.count=l,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.receiveShadow=!0,a.castShadow=!1,a.computeBoundingSphere(),this.root.add(a),this.flowerMeshes.push(a)}}buildGhosts(){this.ghosts={};const t=this.variants.broadleaf[0],e=new Me({map:this.leafTexture,color:"#9ce59a",transparent:!0,opacity:.38,alphaTest:.22,depthWrite:!1,side:le}),n=new Me({color:"#eef5c8",transparent:!0,opacity:.26,depthWrite:!1}),i=new et;i.add(new U(t.leaves,e)),i.add(new U(t.trunk,n));const s=this.makeGhostRing();i.add(s),i.visible=!1,this.root.add(i),this.ghosts.tree={group:i,ring:s,leafMat:e,barkMat:n};const r=this.makeFlowerClump(777),a=new et,l=new Me({color:"#ffe9a5",transparent:!0,opacity:.55,depthWrite:!1,side:le});a.add(new U(r,l));const c=this.makeGhostRing(.22,.28);a.add(c),a.scale.setScalar(2.1),a.visible=!1,this.root.add(a),this.ghosts.flower={group:a,ring:c,leafMat:l,barkMat:l};const h=Oo(),u=new Me({map:this.grassTexture,color:"#a9e69a",transparent:!0,opacity:.5,alphaTest:.2,depthWrite:!1,side:le}),d=new et;d.add(new U(h,u));const f=this.makeGhostRing(.24,.33);d.add(f),d.scale.setScalar(1.7),d.visible=!1,this.root.add(d),this.ghosts.grass={group:d,ring:f,leafMat:u,barkMat:u}}makeGhostRing(t=.38,e=.48){const n=new U(new _i(t,e,40),new Me({color:"#a8e6a0",transparent:!0,opacity:.85,side:le,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.03,n}showGhost(t,e,n,i){const s=this.ghosts[t];if(!s)return;this.hideGhosts(),s.group.visible=!0,s.group.position.set(e,$t(e,n)+.01,n),s.group.rotation.y=this.time*.5;const r=i?"#9ce59a":"#e79a8a";s.ring.material.color.set(r),s.leafMat.color.set(r),s.leafMat.opacity=i?.38:.24,this.ghostValid=i}hideGhosts(){Object.values(this.ghosts).forEach(t=>{t.group.visible=!1})}canPlant(t,e,n){if(!this.terrain.isPlantable(e,n,t))return!1;if(t==="tree"){if(!this.isFarFromTrees(e,n,.8))return!1}else if(t==="grass"){for(const i of this.grassClumps)if(Math.hypot(e-i.x,n-i.z)<.2)return!1;for(const i of this.planted)if(Math.hypot(e-i.x,n-i.z)<.2)return!1;for(const i of this.treeColliders)if(Math.hypot(e-i.x,n-i.z)<i.radius+.08)return!1}else{for(const i of this.treeColliders)if(Math.hypot(e-i.x,n-i.z)<i.radius+.28)return!1;for(const i of this.planted)if(Math.hypot(e-i.x,n-i.z)<.3)return!1}return!0}plant(t,e,n){if(t==="grass")return this.plantCounts.grass>=this.caps.grass?{ok:!1,reason:"cap"}:this.canPlant("grass",e,n)?this.addGrassAt(e,n)?{ok:!0,grass:!0,item:{kind:"grass",x:e,z:n}}:{ok:!1,reason:"cap"}:{ok:!1,reason:"invalid"};if(this.plantCounts[t]>=this.caps[t])return{ok:!1,reason:"cap"};if(!this.canPlant(t,e,n))return{ok:!1,reason:"invalid"};const i=new et,s=$t(e,n)-.02;i.position.set(e,s,n),i.rotation.y=this.random()*Mt;let r;if(t==="tree"){const l=["broadleaf","broadleaf","pine","blossom"],c=l[Math.floor(this.random()*l.length)],h=this.variants[c][Math.floor(this.random()*this.variants[c].length)],u=new U(h.trunk,this.barkMaterial),d=new U(h.leaves,h.leafMaterial);if(u.castShadow=!0,d.castShadow=!0,d.receiveShadow=!0,d.customDepthMaterial=h.depthMaterial,i.add(u),h.core){const f=new U(h.core,this.coreMaterial);f.castShadow=!0,i.add(f)}i.add(d),r=.85+this.random()*.4,this.treeColliders.push({x:e,z:n,radius:.3,planted:!0}),this.treeAgents.push({group:i,phase:this.random()*Mt,strength:.8,baseScale:r,planted:!0,x:e,z:n,type:c,variant:0}),this.plantCounts.tree++}else{const l=[101,211,307,419],c=this.makeFlowerClump(l[Math.floor(this.random()*l.length)]),h=new U(c,this.flowerMaterial);h.castShadow=!0,i.add(h),r=1.25+this.random()*.9,this.plantCounts.flower++,this.flowerGeoDisposables=this.flowerGeoDisposables||[],this.flowerGeoDisposables.push(c)}i.scale.setScalar(.01),this.root.add(i);const a={kind:t,group:i,x:e,z:n,targetScale:r,t:0,duration:t==="tree"?1.35:.9,delay:0};return this.planted.push(a),{ok:!0,item:a}}clearPlanted(){for(const t of this.planted)this.root.remove(t.group),t.kind==="flower"&&t.group.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()});this.planted.length=0,this.plantCounts.tree=0,this.plantCounts.flower=0,this.treeAgents=this.treeAgents.filter(t=>!t.planted),this.treeColliders=this.treeColliders.filter(t=>!t.planted),this.restoreRemovedTrees(),this.clearAddedGrass(),this.hideGhosts()}restoreRemovedTrees(){if(this.removedTrees.length){for(const t of this.removedTrees)t.group.parent!==this.root&&this.root.add(t.group),this.treeAgents.includes(t)||this.treeAgents.push(t),this.treeColliders.some(e=>e.agent===t)||this.treeColliders.push({x:t.x,z:t.z,radius:.34*(t.baseScale||1),planted:!1,agent:t});this.removedTrees.length=0}}update(t,e,{wind:n=1,snow:i=0}={}){this.time=e,this.timeUniform.value=e,this.flowerTimeUniform.value=e,this.leafSnow.value=i,this.needleSnow.value=i,this.grassSnow.value=i;const s=Math.min(1,Math.max(0,(i-.28)/.34));this.flowerMaterial.opacity=1-s,this.flowerMaterial.depthWrite=s<.55;const r=.008+n*.008;for(const a of this.treeAgents){const l=Math.sin(e*.9+a.phase)*r*a.strength;a.group.rotation.z=l,a.group.rotation.x=Math.cos(e*.7+a.phase)*l*.55}if(this.swing&&(this.swing.rotation.x=Math.sin(e*1.35)*.055*(.35+n*.4),this.swing.rotation.z=Math.cos(e*.9)*.025),this.ghostValid!==void 0){for(const a of Object.values(this.ghosts))if(a.group.visible){const l=1+Math.sin(e*3.2)*.06;a.ring.scale.setScalar(l),a.ring.rotation.z=e*.6}}for(const a of this.planted){if(a.t>=1)continue;a.t=Math.min(1,a.t+t/a.duration);const l=Hv(a.t),c=Math.max(.01,a.targetScale*l);a.group.scale.setScalar(c),a.group.position.y=$t(a.x,a.z)-.02+(1-ma(Math.min(1,a.t*2)))*.08,a.t>=1&&a.group.scale.setScalar(a.targetScale)}}removePlantedAt(t,e,n){const i=this.planted.find(s=>s.kind===t&&Math.abs(s.x-e)<.01);return i?(this.root.remove(i.group),this.planted.splice(this.planted.indexOf(i),1),this.plantCounts[t]--,!0):!1}dispose(){this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}const mu="#8b8372",gu="#efe4cb";function vu(o){const t=new fe(1,14,9),e=t.attributes.position,n=new b;for(let i=0;i<e.count;i++){n.fromBufferAttribute(e,i);const s=Math.sin(n.x*4.3+o*1.7)*Math.cos(n.z*5.1-o*.9)*.55+Math.sin(n.y*6.4+o*3.1)*.3+Math.sin((n.x+n.z)*8.7+o)*.15,r=1+s*.17;if(n.x*=r,n.z*=r,n.y*=1+s*.1,n.y<-.18){const a=Math.min(1,(-.18-n.y)/.82);n.y=-.18-a*.06,n.x*=1+a*.08,n.z*=1+a*.08}e.setXYZ(i,n.x,n.y,n.z)}return e.needsUpdate=!0,t.computeVertexNormals(),t}const hl=new b(0,1,0),xu=new b(0,0,1);function wu(o,t,e){if(o.kind==="gable"){const c=Math.max(.05,o.halfWidth),h=ne(t,-c,c),u=o.height/c,d=o.baseY+o.height*(1-Math.abs(h)/c),f=1/Math.hypot(u,1),g=h<-1e-5?-1:1;return{x:h,y:d,z:e,nx:g*u*f,ny:f,nz:0}}const n=Math.max(.05,o.radius),i=Math.min(Math.hypot(t,e),n),s=Math.atan2(e,t),r=o.height/n,a=1/Math.hypot(r,1),l=o.baseY+o.height*(1-i/n);return{x:Math.cos(s)*i,y:l,z:Math.sin(s)*i,nx:Math.cos(s)*r*a,ny:a,nz:Math.sin(s)*r*a}}function p2(o,t,e){const n=-o/2,i=-t/2,s=new Pn;return s.moveTo(n+e,i),s.lineTo(n+o-e,i),s.quadraticCurveTo(n+o,i,n+o,i+e),s.lineTo(n+o,i+t-e),s.quadraticCurveTo(n+o,i+t,n+o-e,i+t),s.lineTo(n+e,i+t),s.quadraticCurveTo(n,i+t,n,i+t-e),s.lineTo(n,i+e),s.quadraticCurveTo(n,i,n+e,i),s}function yu(o,t,e,n){const i=p2(o,t,.045),s=new Ls;return s.moveTo(-e/2,-n/2),s.lineTo(-e/2,n/2),s.lineTo(e/2,n/2),s.lineTo(e/2,-n/2),s.closePath(),i.holes.push(s),new di(i,{depth:.05,bevelEnabled:!0,bevelThickness:.008,bevelSize:.01,bevelSegments:2,curveSegments:6})}function Hr(o,t,e,n,i,s=5){const r=new b().subVectors(e,t),a=r.length(),l=new U(new It(n,n,a,s),i);return l.position.copy(t).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new b(0,1,0),r.normalize()),o.add(l),l}const ul=["cottage","round","tower"],m2={cottage:["Bramble Cottage","Clover Nook","Acorn Rest","Mossy Hollow","Pip’s Cottage"],round:["The Dumpling House","Hearth Circle","Roundabout","Button House","Soup Lodge"],tower:["Lark Tower","Fern Spire","The Tall Cupboard","Watchful Tower","Mosslight Tower"]},g2={cottage:["a crooked little home","smoke curling from the chimney","warm windows and a low door"],round:["soup always on the stove","a house with no corners","round walls, round welcome"],tower:["a room with a long view","stairs that creak kindly","high windows full of sky"]};function Mu(o,t,e){let n=1/0;for(let i=0;i<e.length-1;i++){const s=e[i],r=e[i+1],a=r.x-s.x,l=r.z-s.z,c=a*a+l*l||1,h=ne(((o-s.x)*a+(t-s.z)*l)/c,0,1),u=s.x+a*h,d=s.z+l*h;n=Math.min(n,Math.hypot(o-u,t-d))}return n}function Oe(o,t=!0,e=!0){return o.castShadow=t,o.receiveShadow=e,o}class v2{constructor({lowPower:t=!1}={}){this.group=new et,this.group.name="village",this.lowPower=t,this.houses=[],this.housesById={},this.interactiveMeshes=[],this.lanternSprites=[],this.roofSnowUniforms=[],this.snowCaps=[],this.random=Se(4102),this.smokePuffs=[],this.hoveredHouse=null,this.addedHouseCount=0,this.houseSerial=0,this.houseCap=t?4:7,this.houseTypeCursor=0,this.buildMaterials(),this.buildPaths(),this.buildHouses(),this.buildHouseGhosts(),this.buildDock(),this.buildWell(),this.buildWindmill(),this.buildPathLanterns(),this.buildFencesAndGarden(),this.buildProps(),this.buildNightLights()}buildMaterials(){this.plasterMat=new Ct({map:Br(gu),bumpMap:Br(gu),bumpScale:.012,color:"#ffffff",roughness:.95}),this.plasterWarmMat=new Ct({map:Br("#e8d6b4"),bumpMap:Br("#e8d6b4"),bumpScale:.012,color:"#ffffff",roughness:.95}),this.woodMat=new Ct({map:wn("#7d5638","#523522"),bumpMap:wn("#7d5638","#523522"),bumpScale:.018,color:"#f0e0c8",roughness:.9}),this.darkWoodMat=new Ct({map:wn("#4b3320","#2b1a0e"),bumpMap:wn("#4b3320","#2b1a0e"),bumpScale:.018,color:"#e2d3bd",roughness:.92}),this.stoneMat=new Ct({map:jn(mu),bumpMap:jn(mu),bumpScale:.028,color:"#ffffff",roughness:1,flatShading:!0}),this.stoneDarkMat=new Ct({map:jn("#6e675a"),bumpMap:jn("#6e675a"),bumpScale:.028,color:"#d8d2c4",roughness:1,flatShading:!0}),this.ironMat=new Ct({map:lu(),bumpMap:lu(),bumpScale:.012,color:"#cfc6b8",roughness:.62,metalness:.42}),this.brassMat=new Ct({color:"#b48c45",roughness:.4,metalness:.55}),this.thatchMat=new Ct({map:au(),bumpMap:au(),bumpScale:.035,color:"#ffffff",roughness:1}),this.greenMat=new Ct({color:"#617f45",roughness:1}),this.waterDarkMat=new Ct({color:"#244b51",roughness:.25,metalness:.1,transparent:!0,opacity:.9}),this.windowMat=new Ct({color:"#f5cd8d",emissive:new O("#ffb45a"),emissiveIntensity:.15,roughness:.35,metalness:.05});const t=Qv("day");this.windowGlassMat=new Ct({map:t,emissiveMap:t,emissive:new O("#fff3dc"),emissiveIntensity:.5,color:"#ffffff",roughness:.3,metalness:.05,side:le}),this.windowRevealMat=new Ct({color:"#3a3024",roughness:1,metalness:0}),this.lampMat=new Ct({color:"#ffe2a0",emissive:new O("#ffb44e"),emissiveIntensity:.1,roughness:.35});const e=t2();this.lampGlassMat=new Ct({map:e,emissiveMap:e,emissive:new O("#ffb45a"),emissiveIntensity:.2,color:"#f6ead2",roughness:.18,metalness:.12,transparent:!0,opacity:.82,side:le,depthWrite:!1});const n=va();this.windowGlowMat=new Ln({map:n,color:"#ffc271",transparent:!0,opacity:0,depthWrite:!1,blending:Re}),this.lanternGlowMat=new Ln({map:n,color:"#ffb25a",transparent:!0,opacity:0,depthWrite:!1,blending:Re}),this.roofCottage=new Ct({map:kr(),bumpMap:kr(),bumpScale:.022,color:"#ffffff",roughness:.92}),this.roofTower=new Ct({map:kr("#416f6a","#2b4a47"),bumpMap:kr("#416f6a","#2b4a47"),bumpScale:.022,color:"#ffffff",roughness:.85}),this.roofRound=this.thatchMat,this.roofSnowUniforms.push(Fn(this.roofCottage),Fn(this.roofTower),Fn(this.roofRound));const i=Jv();i.repeat.set(1.8,1.8),this.snowMat=new Ct({map:i,bumpMap:i,bumpScale:.18,color:"#f7fbfe",roughness:.94,metalness:0,emissive:new O("#93aec2"),emissiveIntensity:.04}),this.snowLumpGeos=[vu(3),vu(11)]}addRoofSnow(t,e,n){const i=new et,s=[],r=this.snowLumpGeos.length,a=(c,h,u,d,f,{spin:g=0,tilt:v=0,droop:p=null}={})=>{const m=wu(e,c,h),x=new b(m.nx,m.ny,m.nz),w=new U(this.snowLumpGeos[s.length%r],this.snowMat),y=new Pe().setFromUnitVectors(hl,x);g&&y.multiply(new Pe().setFromAxisAngle(hl,g)),w.quaternion.copy(y),v&&w.quaternion.premultiply(new Pe().setFromAxisAngle(xu,v));const E=new b(u,d,f);w.scale.copy(E);const T=new b(m.x,m.y,m.z),C=d*.17,R=p?new b(p[0],p[1],p[2]):null;w.position.copy(T).addScaledVector(x,C),R&&w.position.add(R),w.castShadow=!1,w.receiveShadow=!0,i.add(w),s.push({mesh:w,baseScale:E,anchor:T,normal:x,lift:C,droop:R,phase:s.length*1.7})},l=(c,h,u,d,f,g,v,p)=>{const m=wu(e,c,h),x=new b(m.nx,m.ny,m.nz),w=new U(this.snowLumpGeos[s.length%r],this.snowMat),y=new Pe().setFromUnitVectors(hl,x);y.premultiply(new Pe().setFromAxisAngle(xu,g)),w.quaternion.copy(y);const E=new b(u,d,f);w.scale.copy(E);const T=new b(m.x,m.y,m.z),C=d*.1,R=new b(v*u*.24,-d*.46,p*f*.3);w.position.copy(T).addScaledVector(x,C).add(R),w.castShadow=!1,w.receiveShadow=!0,i.add(w),s.push({mesh:w,baseScale:E,anchor:T,normal:x,lift:C,droop:R,phase:s.length*1.7})};return n.forEach((c,h)=>{const u=h*.73+.2,d=e.kind==="gable";if(d&&Math.abs(c.x)<c.sx*.74){const f=Math.max(.07,c.sx*.4);a(c.x-f,c.z-.018,c.sx*.64,c.sy,c.sz,{spin:u}),a(c.x+f,c.z+.022,c.sx*.66,c.sy*.98,c.sz,{spin:u+1.2});return}if(!d&&Math.hypot(c.x,c.z)<Math.max(c.sx,c.sz)*.8){for(let g=0;g<4;g++){const v=u+g/4*Mt,p=Math.max(.05,Math.min(c.sx,c.sz)*.46);a(Math.cos(v)*p,Math.sin(v)*p,c.sx*.66,c.sy,c.sz*.66,{spin:v+.6})}return}if(a(c.x,c.z,c.sx,c.sy,c.sz,{spin:u}),d){const f=e.halfWidth,g=c.x<0?-1:1,v=f-Math.abs(c.x);if(Math.abs(c.x)>f*.45&&v<c.sx*1.45){const p=g*Math.min(f*.93,Math.abs(c.x)+c.sx*.58);Math.abs(p)>Math.abs(c.x)+.03&&a(p,c.z+c.sz*.16,c.sx*.55,c.sy*.9,c.sz*.62,{spin:u+.8});const m=c.sx*.5,x=c.sy*.92,w=c.sz*.62;l(g*f*.995,c.z+c.sz*.04,m,x,w,-g*.55,g,0)}}else{const f=e.radius,g=Math.atan2(c.z,c.x),v=Math.hypot(c.x,c.z),p=f-v;if(v>f*.42&&p<Math.max(c.sx,c.sz)*1.5){const m=Math.min(f*.93,v+Math.max(c.sx,c.sz)*.55);m>v+.03&&a(Math.cos(g)*m,Math.sin(g)*m,c.sx*.55,c.sy*.9,c.sz*.55,{spin:u+.9}),l(Math.cos(g)*f*.995,Math.sin(g)*f*.995,c.sx*.5,c.sy*.9,c.sz*.5,0,Math.cos(g),Math.sin(g))}}}),i.userData.parts=s,i.visible=!1,t.add(i),this.snowCaps.push(i),i}addBox(t,e,n,i,s,r,a,l,c=0,h=0){const u=new U(new _e(e,n,i),s);return u.position.set(r,a,l),u.rotation.y=c,u.rotation.z=h,Oe(u),t.add(u),u}addWindow(t,e,n,i,s,r=.24,a=.26,l=1){const c=new et;c.position.set(e,n,i),c.rotation.y=s;const h=new U(new _e(r+.08,a+.08,.055),this.windowRevealMat);h.position.z=-.055,c.add(h);const u=new U(yu(r+.15,a+.15,r+.015,a+.015),this.stoneMat);u.position.z=-.028,Oe(u,!1,!0),c.add(u);const d=new U(yu(r+.045,a+.045,r-.008,a-.008),this.darkWoodMat);d.position.z=.012,c.add(d);const f=new U(new Gn(r,a),this.windowGlassMat);f.position.z=.006,c.add(f);const g=new U(new _e(.02,a,.022),this.darkWoodMat);g.position.z=.035,c.add(g);const v=new U(new _e(r,.02,.022),this.darkWoodMat);v.position.z=.035,c.add(v);const p=new U(new _e(r+.24,.035,.11),this.stoneDarkMat);p.position.set(0,-(a+.15)/2-.03,.045),p.rotation.x=.16,Oe(p,!0,!0),c.add(p);const m=new U(new _e(r+.2,.038,.085),this.stoneDarkMat);if(m.position.set(0,(a+.15)/2+.024,.03),c.add(m),r>=.22&&n<.95){const w=new U(new _e(r+.07,.06,.075),this.woodMat);w.position.set(0,-(a+.15)/2-.08,.075),Oe(w,!0,!0),c.add(w);const y=new Ct({color:"#557a43",roughness:1,flatShading:!0}),E=new Ct({color:"#d8876f",roughness:.9,flatShading:!0});for(let T=0;T<9;T++){const C=(T+.5)/9,R=new U(new wi(.007+T%3*.0018,0),y);if(R.scale.set(1.3,.65,.8),R.position.set((C-.5)*(r+.02),-(a+.15)/2-.047+T%2*.005,.078),R.rotation.z=(T%2?1:-1)*.5,c.add(R),T%3===0){const M=new U(new It(.0016,.002,.03,3),y);M.position.set((C-.5)*(r+.02)+.006,-(a+.15)/2-.034,.086),c.add(M);const _=new U(new wi(.0045,0),E);_.position.set((C-.5)*(r+.02)+.006,-(a+.15)/2-.018,.09),c.add(_)}}}const x=new vn(this.windowGlowMat);return x.position.set(0,0,.14),x.scale.setScalar(r*3.2*l),c.add(x),t.add(c),c}addRoundWindow(t,e,n,i,s=.15){const r=new et;r.position.set(Math.sin(e)*n,i,Math.cos(e)*n),r.rotation.y=e;const a=new U(new It(s+.012,s+.012,.075,22,1,!0),this.windowRevealMat);a.rotation.x=Math.PI/2,a.position.z=-.02,r.add(a);const l=new U(new ln(s,24),this.windowGlassMat);l.position.z=.004,r.add(l);const c=new U(new Je(s+.032,.038,7,26),this.stoneMat);c.position.z=.012,Oe(c,!0,!0),r.add(c);const h=new U(new Je(s+.004,.012,5,24),this.darkWoodMat);h.position.z=.04,r.add(h);const u=new U(new _e(s*2,.016,.022),this.darkWoodMat);u.position.z=.032,r.add(u);const d=new U(new _e(.016,s*2,.022),this.darkWoodMat);d.position.z=.032,r.add(d);const f=new U(new It(s*.92,s*1.02,.038,16,1,!1,Math.PI*.08,Math.PI*.84),this.stoneDarkMat);f.position.set(0,-s-.035,.05),f.rotation.x=.12,Oe(f,!0,!0),r.add(f);const g=new vn(this.windowGlowMat);return g.position.z=.15,g.scale.setScalar(s*6),r.add(g),t.add(r),r}addArchedDoor(t,e,n,i,s,r=.38,a=.62){const l=(w,y)=>{const E=w/2,T=new Pn;return T.moveTo(-E,0),T.lineTo(E,0),T.lineTo(E,y-E),T.absarc(0,y-E,E,0,Math.PI,!1),T.lineTo(-E,0),T},c=new et;c.position.set(e,n,i),c.rotation.y=s;const h=new di(l(r+.09,a+.07),{depth:.055,bevelEnabled:!1,curveSegments:8}),u=new U(h,this.darkWoodMat);u.position.set(0,-.02,-.02),Oe(u,!1,!0),c.add(u);const d=new di(l(r,a),{depth:.06,bevelEnabled:!1,curveSegments:8}),f=new U(d,this.woodMat);f.position.z=.035,c.add(f);const g=new U(new _e(r*.7,.012,.012),this.darkWoodMat);g.position.set(0,a*.46,.102),c.add(g);const v=new U(new fe(.021,8,6),this.brassMat);v.position.set(r*.28,a*.42,.11),c.add(v);const p=new U(new Gn(r*.8,.02),new Me({color:"#ffca7b",transparent:!0,opacity:.6}));p.position.set(0,.012,.11),c.add(p),t.add(c);const m=new U(new It(r*.75,r*.85,.07,8),this.stoneMat);m.scale.z=.7,m.position.set(0,-.04,.13),m.rotation.y=s,m.position.applyAxisAngle(new b(0,1,0),0);const x=new b(0,0,.14).applyAxisAngle(new b(0,1,0),s);return m.position.set(e+x.x,n-.03,i+x.z),Oe(m,!1,!0),t.add(m),c}makeLanternFrame(t=1,e="square"){const n=new et,i=e==="hex"?6:4,s=.062,r=.135,a=new U(new It(s*.96,s*1.02,r,i,1,!0),this.lampGlassMat);n.add(a);const l=new U(new fe(.022,6,5),this.lampMat);l.scale.set(.8,1.5,.8),l.position.y=-.012,n.add(l);const c=e==="hex"?0:Math.PI/4;for(let m=0;m<i;m++){const x=c+m/i*xe,w=new U(new It(.0055,.0065,r+.012,4),this.ironMat);w.position.set(Math.sin(x)*s,0,Math.cos(x)*s),n.add(w)}const h=new U(new It(s+.009,s+.009,.014,i),this.ironMat);h.position.y=r/2,n.add(h);const u=new U(new It(s+.012,s+.012,.018,i),this.ironMat);if(u.position.y=-r/2,n.add(u),e!=="hex")for(let m=0;m<i;m++){const x=c+m/i*xe,w=c+(m+1)/i*xe,y=Math.sin(x)*s,E=Math.cos(x)*s,T=Math.sin(w)*s,C=Math.cos(w)*s;Hr(n,new b(y,-r/2+.012,E),new b(T,r/2-.012,C),.0026,this.ironMat,3),Hr(n,new b(y,r/2-.012,E),new b(T,-r/2+.012,C),.0026,this.ironMat,3)}const d=new U(new Ge(s*1.45,.085,i),this.ironMat);d.position.y=r/2+.043,d.rotation.y=e==="hex"?0:Math.PI/4,n.add(d);const f=new U(new It(.005,.007,.035,4),this.ironMat);f.position.y=r/2+.1,n.add(f);const g=new U(new fe(.013,6,4),this.brassMat);g.position.y=r/2+.12,n.add(g);const v=new U(new Ge(.02,.05,5),this.ironMat);v.position.y=-r/2-.035,v.rotation.x=Math.PI,n.add(v);const p=new vn(this.lanternGlowMat);return p.position.y=-.005,p.scale.setScalar(.62),n.add(p),n.scale.setScalar(t),n}addWallLantern(t,e,n,i,s=0){const r=new et;r.position.set(e,n,i),r.rotation.y=s;const a=new U(new It(.038,.042,.018,8),this.ironMat);a.rotation.x=Math.PI/2,a.position.z=.005,r.add(a);const l=new U(new fe(.018,7,5),this.brassMat);l.position.z=.016,r.add(l);const c=new Rc(new b(0,.055,.01),new b(0,.235,.05),new b(0,.19,.255)),h=new U(new _o(c,14,.0085,5,!1),this.ironMat);r.add(h),Hr(r,new b(0,.005,.012),new b(0,.125,.13),.0055,this.ironMat,4);const u=new U(new Je(.026,.0045,4,12,Math.PI*1.45),this.ironMat);u.position.set(0,.17,.175),u.rotation.set(Math.PI/2,.3,.6),r.add(u);for(const[f,g]of[[.182,.255],[.163,.255]]){const v=new U(new Je(.011,.003,4,8),this.ironMat);v.position.set(0,f,g),v.rotation.x=Math.PI/2,r.add(v)}const d=this.makeLanternFrame(.82,"square");return d.position.set(0,.088,.255),r.add(d),t.add(r),r}makeLampPost(t=1,e="square"){const n=new et,i=new U(new It(.082,.1,.07,8),this.stoneDarkMat);i.position.y=.035,Oe(i,!0,!0),n.add(i);const s=new U(new It(.055,.075,.06,8),this.stoneMat);s.position.y=.095,Oe(s,!0,!0),n.add(s);const r=Math.max(.4,t-.28),a=new U(new It(.025,.04,r,7),this.woodMat);a.position.y=.11+r/2,Oe(a),n.add(a);for(const v of[.14,.11+r*.55,.08+r]){const p=new U(new Je(.031,.0075,4,12),this.ironMat);p.rotation.x=Math.PI/2,p.position.y=v,n.add(p)}const l=.11+r,c=new ad(new b(0,l-.04,0),new b(.02,l+.09,0),new b(.2,l+.1,0),new b(.235,l-.005,0)),h=new U(new _o(c,16,.0085,5,!1),this.ironMat);n.add(h),Hr(n,new b(0,l-.1,0),new b(.13,l+.055,0),.005,this.ironMat,4);const u=new U(new Je(.034,.005,4,14,Math.PI*1.6),this.ironMat);u.position.set(.09,l+.005,0),u.rotation.set(0,Math.PI/2,-.4),n.add(u);const d=this.makeLanternFrame(.95,e);d.position.set(.235,l-.105,0),n.add(d);const f=new U(new Je(.011,.0032,4,8),this.ironMat);f.position.set(.235,l-.012,0),n.add(f);const g=new U(new fe(.018,6,5),this.brassMat);return g.position.y=l+.065,n.add(g),n}addChimney(t,e,n,i,s=.5){const r=this.addBox(t,.16,s,.16,this.stoneMat,e,n,i),a=this.addBox(t,.2,.05,.2,this.stoneDarkMat,e,n+s/2+.02,i);return{chimney:r,rim:a,top:new b(e,n+s/2+.05,i)}}addSmoke(t,e){const n=new et;n.position.copy(e),t.add(n);const i=po();for(let s=0;s<5;s++){const r=new Ln({map:i,color:"#dedad0",transparent:!0,opacity:0,depthWrite:!1}),a=new vn(r),l=s/5;a.userData={t:l,speed:.13+this.random()*.04,phase:this.random()*Mt},a.scale.setScalar(.14),n.add(a),this.smokePuffs.push(a)}}buildCottage(t){const e=new et,n=1.55,i=1.25,s=1.02;e.position.set(t.x,$t(t.x,t.z)-.02,t.z),e.rotation.y=t.rotation,this.addBox(e,n+.34,.18,i+.3,this.stoneMat,0,.09,0),this.addBox(e,n,s,i,this.plasterMat,0,.18+s/2,0);const r=this.darkWoodMat;for(const T of[-1,1])this.addBox(e,.07,s,.06,r,T*(n/2-.02),.18+s/2,i/2+.01),this.addBox(e,.07,s,.06,r,T*(n/2-.02),.18+s/2,-i/2-.01),this.addBox(e,.06,s,.07,r,n/2+.01,.18+s/2,T*(i/2-.02));this.addBox(e,n+.02,.055,.06,r,0,.22,i/2+.012),this.addBox(e,n+.02,.055,.06,r,0,.18+s-.03,i/2+.012),this.addBox(e,n+.02,.045,i+.02,r,0,.18+s-.02,0),this.addBox(e,.05,.62,.05,r,.46,.58,i/2+.03,0,.35),this.addBox(e,.05,.62,.05,r,-.06,.58,i/2+.03,0,-.35);const a=n+.36,l=i+.38,c=.63,h=new Pn;h.moveTo(-a/2,0),h.lineTo(a/2,0),h.lineTo(0,c),h.lineTo(-a/2,0);const u=new di(h,{depth:l,bevelEnabled:!1});u.translate(0,0,-l/2);const d=new U(u,this.roofCottage);d.position.y=.18+s,Oe(d),e.add(d),this.addBox(e,.08,.045,l+.02,this.darkWoodMat,0,.18+s+c,0);const f=new U(new It(.035,.035,l+.06,6),this.stoneDarkMat);f.rotation.x=Math.PI/2,f.position.set(0,.18+s+c+.02,0),e.add(f),this.addRoofSnow(e,{kind:"gable",baseY:.18+s,height:c,halfWidth:a/2,depth:l},[{x:0,z:-.55,sx:.33,sy:.085,sz:.22},{x:0,z:.02,sx:.4,sy:.095,sz:.27},{x:0,z:.58,sx:.3,sy:.075,sz:.2},{x:-.31,z:.18,sx:.24,sy:.06,sz:.2},{x:.31,z:-.34,sx:.24,sy:.06,sz:.2},{x:-.68,z:.5,sx:.23,sy:.072,sz:.18},{x:.68,z:-.2,sx:.23,sy:.072,sz:.18},{x:-.66,z:-.52,sx:.2,sy:.062,sz:.16},{x:.67,z:.58,sx:.2,sy:.062,sz:.16}]);const g=new U(new Je(.11,.025,5,18),this.darkWoodMat);g.position.set(0,.18+s+.28,l/2+.01),e.add(g);const v=new U(new It(.095,.095,.02,18),this.windowMat);v.rotation.x=Math.PI/2,v.position.set(0,.18+s+.28,l/2),e.add(v);const p=new vn(this.windowGlowMat);p.scale.setScalar(.5),p.position.set(0,.18+s+.28,l/2+.12),e.add(p),this.addArchedDoor(e,.22,.18,i/2+.03,0,.37,.61),this.addWindow(e,-.48,.68,i/2+.03,0,.26,.28),this.addWindow(e,n/2+.02,.68,-.12,Math.PI/2,.24,.26);const m=this.addBox(e,.72,.05,.42,this.darkWoodMat,.22,.88,i/2+.22);m.rotation.x=-.36;const x=new U(new It(.018,.018,.36,4),this.darkWoodMat);x.position.set(-.1,.7,i/2+.18),x.rotation.x=.5,e.add(x);const w=x.clone();w.position.x=.54,e.add(w),this.addWallLantern(e,-.16,.67,i/2+.04,0);const y=this.addChimney(e,.38,.18+s+.42,-.25,.5);this.addSmoke(e,y.top);const E=new U(new It(.13,.15,.24,9),this.woodMat);E.position.set(n/2+.26,.14,.4),E.castShadow=!0,e.add(E);for(let T=0;T<3;T++){const C=new U(new It(.035,.035,.35,5),this.woodMat);C.rotation.z=Math.PI/2,C.position.set(-n/2-.18,.04+T*.065,.3+T%2*.06),C.castShadow=!0,e.add(C)}return e.traverse(T=>{T.isMesh&&Oe(T,!0,!0)}),{group:e,smokeOrigins:1}}buildRoundHouse(t){const e=new et;e.position.set(t.x,$t(t.x,t.z)-.02,t.z),e.rotation.y=t.rotation;const n=new U(new It(.84,.9,.46,12),this.stoneMat);n.position.y=.23,Oe(n),e.add(n);const i=new U(new Je(.84,.035,6,18),this.stoneDarkMat);i.rotation.x=Math.PI/2,i.position.y=.45,e.add(i);const s=new U(new It(.73,.77,.72,12),this.plasterWarmMat);s.position.y=.83,Oe(s),e.add(s);const r=new U(new Je(.75,.025,5,20),this.darkWoodMat);r.rotation.x=Math.PI/2,r.position.y=1.1,e.add(r);const a=new U(new Ge(1.08,.98,12,1),this.roofRound);a.position.y=1.19+.49,Oe(a),e.add(a);const l=new U(new Je(1.02,.045,6,22),this.darkWoodMat);l.rotation.x=Math.PI/2,l.position.y=1.2,e.add(l);const c=new U(new fe(.075,8,6),this.brassMat);c.position.y=1.7,e.add(c),this.addRoofSnow(e,{kind:"cone",baseY:1.19,height:.98,radius:1.08},[{x:0,z:0,sx:.28,sy:.18,sz:.28},{x:.52,z:.18,sx:.22,sy:.14,sz:.2},{x:-.45,z:-.1,sx:.24,sy:.15,sz:.22},{x:.08,z:-.55,sx:.2,sy:.13,sz:.18},{x:-.68,z:.42,sx:.18,sy:.07,sz:.16},{x:.35,z:.75,sx:.17,sy:.066,sz:.15},{x:-.28,z:-.8,sx:.17,sy:.066,sz:.15},{x:.78,z:-.25,sx:.16,sy:.062,sz:.14}]);const h=.15,u=this.addArchedDoor(e,Math.sin(h)*.77,.46,Math.cos(h)*.77,h,.4,.62);u.position.y=.46,this.addRoundWindow(e,h-1.55,.74,.95,.135),this.addRoundWindow(e,h+1.55,.74,.98,.135),this.addRoundWindow(e,h+3,.74,.82,.11),this.addWallLantern(e,-.43,.7,.63,.35);const d=this.addBox(e,.72,.05,.42,this.darkWoodMat,.1,1.17,.81);d.rotation.x=-.22;const f=this.addChimney(e,-.48,2,-.36,.4);this.addSmoke(e,f.top);const g=new U(new It(.14,.17,.18,8),this.woodMat);return g.position.set(.82,.09,.45),g.castShadow=!0,e.add(g),e.traverse(v=>{v.isMesh&&Oe(v,!0,!0)}),{group:e,smokeOrigins:1}}buildTower(t){const e=new et;e.position.set(t.x,$t(t.x,t.z)-.02,t.z),e.rotation.y=t.rotation;const n=new U(new It(.68,.74,.22,12),this.stoneMat);n.position.y=.11,Oe(n),e.add(n);const i=new U(new It(.54,.64,1.72,12),this.stoneMat);i.position.y=1.05,Oe(i),e.add(i);for(let x=0;x<4;x++){const w=new U(new Je(.6-x*.015,.018,4,18),this.stoneDarkMat);w.rotation.x=Math.PI/2,w.position.y=.35+x*.38,w.scale.z=.9,e.add(w)}const s=new U(new It(.81,.81,.07,12),this.woodMat);s.position.y=1.52,Oe(s),e.add(s);for(let x=0;x<11;x++){const w=x/11*xe,y=new U(new It(.018,.022,.31,4),this.darkWoodMat);y.position.set(Math.sin(w)*.77,1.72,Math.cos(w)*.77),e.add(y)}const r=new U(new Je(.77,.018,4,28),this.darkWoodMat);r.rotation.x=Math.PI/2,r.position.y=1.87,e.add(r);const a=new U(new It(.53,.54,.36,12),this.plasterWarmMat);a.position.y=1.92,e.add(a);const l=new U(new Ge(.78,.8,12,1),this.roofTower);l.position.y=2.1+.4,Oe(l),e.add(l);const c=new U(new Je(.72,.033,5,20),this.ironMat);c.rotation.x=Math.PI/2,c.position.y=2.12,e.add(c),this.addRoofSnow(e,{kind:"cone",baseY:2.1,height:.8,radius:.78},[{x:0,z:0,sx:.22,sy:.15,sz:.22},{x:.34,z:.16,sx:.17,sy:.11,sz:.16},{x:-.35,z:-.14,sx:.16,sy:.1,sz:.15},{x:.05,z:-.5,sx:.14,sy:.08,sz:.13},{x:-.58,z:.22,sx:.13,sy:.055,sz:.12},{x:.22,z:.6,sx:.12,sy:.052,sz:.11},{x:.45,z:-.48,sx:.12,sy:.05,sz:.11},{x:-.3,z:-.55,sx:.11,sy:.05,sz:.1}]);const h=new U(new It(.012,.012,.55,4),this.ironMat);h.position.y=2.92,e.add(h);const u=new et;u.position.y=3.14;const d=new U(new _e(.32,.02,.02),this.ironMat);u.add(d);const f=new U(new Ge(.05,.12,4),this.ironMat);f.rotation.z=-Math.PI/2,f.position.x=.2,u.add(f);const g=new U(new _e(.08,.09,.01),this.ironMat);g.position.x=-.16,u.add(g),e.add(u),this.vane=u,this.addArchedDoor(e,0,.2,.64,0,.34,.55),this.addWindow(e,0,1,.61,0,.24,.28),this.addWindow(e,.58,1.3,0,Math.PI/2,.18,.22),this.addWindow(e,0,1.92,.55,0,.2,.2);const v=new Ct({color:"#4c7341",roughness:.95,flatShading:!0});for(let x=0;x<12;x++){const w=this.random()*Mt,y=.34+this.random()*1,E=new U(new wi(.05+this.random()*.035,0),v);E.scale.y=.6,E.position.set(Math.sin(w)*.64,y,Math.cos(w)*.64),E.rotation.set(this.random(),this.random(),this.random()),e.add(E)}const p=new et;p.position.set(.35,1.6,.46),p.rotation.y=-.8;const m=new U(new It(.035,.05,.38,8),this.brassMat);m.rotation.x=Math.PI/2.4,m.position.y=.2,p.add(m);for(let x=0;x<3;x++){const w=new U(new It(.008,.008,.24,4),this.darkWoodMat);w.position.set(Math.cos(x/3*Mt)*.08,.1,Math.sin(x/3*Mt)*.08),w.rotation.z=Math.cos(x/3*Mt)*.35,w.rotation.x=Math.sin(x/3*Mt)*.35,p.add(w)}return e.add(p),this.addWallLantern(e,-.33,.66,.45,.55),e.traverse(x=>{x.isMesh&&Oe(x,!0,!0)}),{group:e,smokeOrigins:0}}createHouse(t){let e;t.type==="cottage"?e=this.buildCottage(t):t.type==="round"?e=this.buildRoundHouse(t):e=this.buildTower(t);const n=e.group;this.group.add(n);const i=new Me({color:"#ffd99a",transparent:!0,opacity:0,depthWrite:!1,blending:Re,side:le}),s=new U(new _i(.78,1.04,44),i);s.rotation.x=-Math.PI/2,s.position.set(t.x,$t(t.x,t.z)+.055,t.z),s.userData.ignoreRay=!0,this.group.add(s);const r=new U(new _e(2.35,3.5,2.35),new Me({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));r.position.y=1.68,r.userData.houseId=t.id,n.add(r),this.interactiveMeshes.push(r),n.traverse(l=>{l.isSprite&&(l.raycast=()=>{})});const a={...t,group:n,halo:s,haloMaterial:i,hitMesh:r,hover:0};return this.houses.push(a),this.housesById[t.id]=a,a}buildHouses(){for(const t of Ad)this.createHouse({...t,interiorId:t.id,added:!1})}buildHouseGhosts(){this.houseGhostMat=new Me({color:"#9ce59a",transparent:!0,opacity:.3,depthWrite:!1,side:le}),this.houseGhostRingMat=new Me({color:"#9ce59a",transparent:!0,opacity:.7,depthWrite:!1,side:le}),this.houseGhosts={};const t={cottage:[{geo:new _e(1.75,1.05,1.45),y:.56},{geo:new Ge(1.32,.74,4),y:1.45,ry:Math.PI/4}],round:[{geo:new It(.86,.92,1,12),y:.52},{geo:new Ge(1.1,.95,12),y:1.5}],tower:[{geo:new It(.58,.68,1.7,10),y:.87},{geo:new Ge(.82,.72,10),y:2.08}]};for(const e of ul){const n=new et;for(const s of t[e]){const r=new U(s.geo,this.houseGhostMat);r.position.y=s.y,s.ry&&(r.rotation.y=s.ry),n.add(r)}const i=new U(new _i(1.12,1.3,44),this.houseGhostRingMat);i.rotation.x=-Math.PI/2,i.position.y=.035,n.add(i),n.visible=!1,this.group.add(n),this.houseGhosts[e]=n}}getNextHouseType(){return ul[this.houseTypeCursor%ul.length]}canPlaceHouse(t,e){if(Math.hypot(t,e)>pe.radius-1.05)return!1;let n=$t(t,e),i=n;for(let s=0;s<8;s++){const r=s/8*xe,a=$t(t+Math.cos(r)*.85,e+Math.sin(r)*.85);a<n&&(n=a),a>i&&(i=a)}if(i-n>.36||Math.hypot(t-Et.x,e-Et.z)<Et.radius+1||zi(t,e).dist<1.5)return!1;for(const s of this.houses)if(Math.hypot(t-s.x,e-s.z)<2.15)return!1;return!(Math.hypot(t-ao.x,e-ao.z)<1.7||Math.hypot(t-Ji.x,e-Ji.z)<2.5||Math.hypot(t-Jn.x,e-Jn.z)<1.5||Math.hypot(t-Xe.x,e-Xe.z)<2.3||this.dock&&Math.hypot(t-this.dock.position.x,e-this.dock.position.z)<2.1||Mu(t,e,ss.main)<.7||Mu(t,e,ss.tower)<.7)}showHouseGhost(t,e,n,i){this.hideHouseGhost();const s=this.houseGhosts[t]||this.houseGhosts.cottage;if(!s)return;s.visible=!0,s.position.set(e,$t(e,n)+.005,n);const r=i?"#a8e6a0":"#e79a8a";this.houseGhostMat.color.set(r),this.houseGhostMat.opacity=i?.3:.2,this.houseGhostRingMat.color.set(r)}hideHouseGhost(){if(this.houseGhosts)for(const t of Object.values(this.houseGhosts))t.visible=!1}addHouse(t,e){if(this.addedHouseCount>=this.houseCap)return{ok:!1,reason:"cap"};if(!this.canPlaceHouse(t,e))return{ok:!1,reason:"invalid"};const n=this.getNextHouseType();this.houseTypeCursor++;const i=++this.houseSerial,s=m2[n],r=(i-1)%s.length,a=i>s.length?` ${Math.floor((i-1)/s.length)+1}`:"",l=g2[n],c={id:`added-${n}-${i}`,name:s[r]+a,subtitle:l[(i-1)%l.length],x:t,z:e,rotation:0,type:n,added:!0,interiorId:n==="cottage"?"hazel":n==="round"?"round":"tower"},h=this.createHouse(c);return this.addedHouseCount++,{ok:!0,house:h}}removeHouse(t){const e=this.housesById[t];if(!e)return null;this.group.remove(e.group),this.group.remove(e.halo),e.halo.geometry.dispose(),e.haloMaterial.dispose(),e.group.traverse(s=>{s.isMesh&&s.geometry&&s.geometry.dispose()});const n=this.interactiveMeshes.indexOf(e.hitMesh);n>=0&&this.interactiveMeshes.splice(n,1);const i=this.houses.indexOf(e);return i>=0&&this.houses.splice(i,1),delete this.housesById[t],this.hoveredHouse===t&&(this.hoveredHouse=null),e.added&&(this.addedHouseCount=Math.max(0,this.addedHouseCount-1)),this.smokePuffs=this.smokePuffs.filter(s=>{let r=s;for(;r;){if(r===e.group)return!1;r=r.parent}return!0}),e}resetHouses(){for(const t of[...this.houses])this.removeHouse(t.id);this.addedHouseCount=0,this.houseSerial=0,this.houseTypeCursor=0,this.buildHouses()}buildPaths(){const t=[],e=n=>{for(let i=0;i<n.length-1;i++){const s=n[i],r=n[i+1],a=r.x-s.x,l=r.z-s.z,c=Math.hypot(a,l),h=Math.max(2,Math.round(c/.34));for(let u=0;u<h;u++){const d=u/h,f=s.x+a*d+(this.random()-.5)*.16,g=s.z+l*d+(this.random()-.5)*.16,v=$t(f,g)+.018,p=new is(.14+this.random()*.08,0);p.scale(1.15,.22,.85+this.random()*.3),p.rotateY(this.random()*Mt),p.translate(f,v,g);const m=new O("#a39a88").offsetHSL(0,0,(this.random()-.5)*.12),x=[];for(let w=0;w<p.attributes.position.count;w++)x.push(m.r,m.g,m.b);p.setAttribute("color",new Ut(x,3)),t.push(p)}}};if(e(ss.main),e(ss.tower),t.length){const n=Ze(t,!1);t.forEach(r=>r.dispose());const i=new Ct({vertexColors:!0,roughness:1,flatShading:!0}),s=new U(n,i);s.receiveShadow=!0,s.castShadow=!0,s.name="stepping-stones",this.group.add(s)}}buildDock(){const t=new b(Et.x-hi.x,0,Et.z-hi.z).normalize(),e=new et,n=Math.atan2(t.x,t.z),i=Et.x-t.x*2.1,s=Et.z-t.z*2.1;e.position.set(i,Et.waterY+.22,s),e.rotation.y=n,this.group.add(e);for(let u=0;u<9;u++){const d=this.addBox(e,.95,.045,.18,u%2?this.woodMat:this.darkWoodMat,0,.02,-.8+u*.2);d.castShadow=!0}this.addBox(e,1.02,.05,.08,this.darkWoodMat,0,.05,-.86);for(const u of[-.8,.82])for(const d of[-.42,.42]){const f=new U(new It(.045,.05,.8,6),this.darkWoodMat);f.position.set(d,-.4,u),f.castShadow=!0,e.add(f)}const r=this.makeLampPost(.82,"square");r.position.set(.38,.02,.82),r.rotation.y=-.35,e.add(r);const a=new et;a.position.set(1.15,-.2,.3),a.rotation.y=.2;const l=new U(new da(.17,.42,4,8),this.woodMat);l.rotation.z=Math.PI/2,l.scale.set(1,.62,.55),l.castShadow=!0,a.add(l);const c=new U(new ln(.22,12),this.waterDarkMat);c.rotation.x=-Math.PI/2,c.scale.y=.5,c.position.y=.08,a.add(c);for(const u of[-.15,.15]){const d=new U(new _e(.07,.02,.24),this.darkWoodMat);d.position.set(u,.11,0),a.add(d)}const h=new U(new It(.012,.012,.6,4),this.darkWoodMat);h.position.set(.12,.13,.1),h.rotation.z=.3,h.rotation.x=.2,a.add(h),e.add(a),this.boat=a,this.dock=e}buildWell(){const t=new et,e=ao.x,n=ao.z;t.position.set(e,$t(e,n)-.02,n),this.group.add(t);for(let u=0;u<12;u++){const d=u/12*Mt,f=new U(new _e(.27,.34,.18),u%2?this.stoneMat:this.stoneDarkMat);f.position.set(Math.cos(d)*.46,.2,Math.sin(d)*.46),f.rotation.y=-d,f.rotation.z=(this.random()-.5)*.08,f.castShadow=!0,f.receiveShadow=!0,t.add(f)}const i=new U(new ln(.38,16),this.waterDarkMat);i.rotation.x=-Math.PI/2,i.position.y=.26,t.add(i);const s=new U(new Je(.46,.06,6,18),this.stoneMat);s.rotation.x=Math.PI/2,s.position.y=.38,t.add(s);for(const u of[-1,1]){const d=new U(new It(.045,.055,1,6),this.darkWoodMat);d.position.set(u*.5,.75,0),d.castShadow=!0,t.add(d)}const r=new U(new It(.035,.035,1.1,6),this.woodMat);r.rotation.z=Math.PI/2,r.position.y=1.16,t.add(r);const a=new U(new _e(.75,.045,.9),this.roofCottage);a.position.set(-.2,1.38,0),a.rotation.z=.5,t.add(a);const l=new U(new _e(.75,.045,.9),this.roofCottage);l.position.set(.2,1.38,0),l.rotation.z=-.5,t.add(l);const c=new U(new It(.008,.008,.62,4),this.darkWoodMat);c.position.set(0,.85,0),t.add(c);const h=new U(new It(.08,.065,.13,8),this.woodMat);h.position.set(0,.52,0),t.add(h),this.addWallLantern(t,.62,.62,.2,.3);for(let u=0;u<3;u++){const d=new U(new fe(.035,5,4),this.greenMat);d.position.set(.4+u*.06,.02,.42-u*.08),t.add(d)}}buildWindmill(){const t=new et,e=$t(Ji.x,Ji.z);t.position.set(Ji.x,e-.02,Ji.z),t.rotation.y=.6,this.group.add(t);const n=new U(new It(.42,.56,1.3,10),this.stoneMat);n.position.y=.65,Oe(n),t.add(n);const i=new U(new It(.34,.42,.8,10),this.plasterWarmMat);i.position.y=1.65,Oe(i),t.add(i);const s=new U(new Ge(.48,.55,10),this.roofTower);s.position.y=2.3,Oe(s),t.add(s),this.addArchedDoor(t,0,.1,.55,0,.28,.52),this.addWindow(t,0,1.7,.34,0,.2,.2),this.addWallLantern(t,-.33,.75,.35,.4);const r=new et;r.position.set(0,2.05,.48),t.add(r);const a=new U(new It(.07,.07,.2,6),this.ironMat);a.rotation.x=Math.PI/2,r.add(a);for(let l=0;l<4;l++){const c=new et;c.rotation.z=l/4*Mt;const h=new U(new _e(.045,1.05,.035),this.darkWoodMat);h.position.y=.55,c.add(h);const u=new U(new _e(.3,.82,.012),this.plasterMat);u.position.set(.18,.58,.01),Oe(u,!0,!1),c.add(u),r.add(c)}this.windmillBlades=r,this.windmillWindAdd=0}makeLantern(t,e,n=1){const i=this.makeLampPost(n,this.random()>.5?"hex":"square");return i.position.set(t,$t(t,e),e),i.rotation.y=(this.random()-.5)*.7,this.group.add(i),i}buildPathLanterns(){const t=[[.05,2.95],[-2.5,4.55],[1.7,3.7],[1.15,4.45]];for(const[e,n]of t)this.makeLantern(e,n,.95+this.random()*.2)}buildFencesAndGarden(){const t=(n,i,s,r)=>{const a=s-n,l=r-i,c=Math.hypot(a,l),h=Math.max(2,Math.round(c/.38));for(let u=0;u<=h;u++){const d=u/h,f=n+a*d,g=i+l*d,v=new U(new _e(.04,.34,.04),this.woodMat);if(v.position.set(f,$t(f,g)+.17,g),v.rotation.y=Math.atan2(a,l),v.castShadow=!0,this.group.add(v),u<h){const p=new U(new _e(.035,.035,c/h),this.woodMat);p.position.set(f+a/h/2,$t(f,g)+.22,g+l/h/2),p.rotation.y=Math.atan2(a,l),p.rotation.x=Math.atan2($t(s,r)-$t(n,i),c),p.castShadow=!0,this.group.add(p)}}};t(0,4.45,1,4.45),t(1,4.45,1,5.18),t(0,4.45,0,5.18),t(0,5.18,1,5.18);const e=3;for(let n=0;n<e;n++)for(let i=0;i<4;i++){const s=.22+i*.18,r=4.62+n*.16,a=new U(new wi(.055,0),this.greenMat);a.position.set(s,$t(s,r)+.05,r),a.scale.set(1,.8,1),this.group.add(a)}for(let n=0;n<3;n++){const i=new et,s=1.15,r=4.6+n*.22;i.position.set(s,$t(s,r),r);const a=new U(new It(.012,.016,.55,4),this.greenMat);a.position.y=.275,i.add(a);const l=new U(new fe(.075,7,5),new Ct({color:"#e8b845",roughness:.9}));l.scale.z=.35,l.position.y=.58,i.add(l),this.group.add(i)}}buildProps(){const t=new et,e=-4.3,n=4.2;t.position.set(e,$t(e,n),n),t.rotation.y=.35,this.addBox(t,.75,.05,.25,this.woodMat,0,.25,0),this.addBox(t,.75,.22,.035,this.woodMat,0,.42,-.11);for(const m of[-.3,.3])this.addBox(t,.04,.25,.2,this.darkWoodMat,m,.12,0);this.group.add(t);const i=new U(new It(.16,.19,.32,10),this.woodMat);i.position.set(-.55,$t(-.55,4.55)+.16,4.55),i.castShadow=!0,this.group.add(i),this.addBox(this.group,.24,.22,.24,this.woodMat,.05,$t(.05,4.75)+.11,4.75,.4);const s=new et,r=2.05,a=1.45;s.position.set(r,$t(r,a),a),s.rotation.y=-.55;const l=new U(new It(.028,.038,.65,5),this.darkWoodMat);l.position.y=.32,s.add(l);const c=new U(new _e(.36,.16,.03),this.woodMat);c.position.set(.12,.57,0),s.add(c);const h=new U(new Ge(.055,.11,3),this.darkWoodMat);h.rotation.z=-Math.PI/2,h.position.set(.32,.57,.021),s.add(h),this.group.add(s);const u=new et,d=3.85,f=-1.25;u.position.set(d,$t(d,f),f);const g=new U(new It(.025,.04,.9,5),this.darkWoodMat);g.position.y=.45,u.add(g),this.addBox(u,.22,.2,.2,this.woodMat,0,.98,0);const v=new U(new ln(.04,10),this.darkWoodMat);v.position.set(0,1,.101),u.add(v);const p=new U(new Ge(.19,.14,4),this.roofCottage);p.position.y=1.16,p.rotation.y=Math.PI/4,u.add(p),this.group.add(u);for(let m=0;m<5;m++){const x=new U(new It(.045,.045,.38,5),this.woodMat);x.rotation.z=Math.PI/2,x.position.set(-1.55,$t(-1.55,1.4)+.06+m%2*.08,1.35+Math.floor(m/2)*.1),x.castShadow=!0,this.group.add(x)}}buildNightLights(){this.villageLight=new Wn("#ffb96a",0,9,2),this.villageLight.position.set(hi.x,2.2,hi.z+1.8),this.group.add(this.villageLight),this.dockLight=new Wn("#ffc37a",0,4.2,2),this.dockLight.position.set(this.dock.position.x,this.dock.position.y+1.1,this.dock.position.z),this.group.add(this.dockLight)}setHoveredHouse(t){this.hoveredHouse!==t&&(this.hoveredHouse=t)}update(t,e,{wind:n=1,night:i=0,snow:s=0}={}){for(const a of this.houses){const l=this.hoveredHouse===a.id?1:0;a.hover+=(l-a.hover)*Math.min(1,t*9),a.haloMaterial.opacity=a.hover*(.28+Math.sin(e*3)*.06),a.halo.scale.setScalar(1+a.hover*.04+Math.sin(e*2+a.hover)*.005)}this.windowMat.emissiveIntensity=.12+i*2.4,this.windowGlassMat.emissiveIntensity=.42+i*1.5,this.windowGlassMat.emissive.setRGB(1-i*.02,.94-i*.16,.84-i*.33),this.windowGlassMat.color.setRGB(1-i*.34,1-i*.3,1-i*.2),this.lampMat.emissiveIntensity=.1+i*2.6,this.lampGlassMat.emissiveIntensity=.18+i*2.1,this.windowGlowMat.opacity=i*.44,this.lanternGlowMat.opacity=i*.5,this.villageLight.intensity=i*4.2,this.dockLight.intensity=i*1.8;for(const a of this.roofSnowUniforms)a.value=s;const r=ne((s-.02)/.55,0,1);for(const a of this.snowCaps)if(a.visible=r>.02,!!a.visible)for(const l of a.userData.parts||[]){const c=.32+r*.68;l.mesh.scale.set(l.baseScale.x*c,l.baseScale.y*c,l.baseScale.z*c),l.mesh.position.copy(l.anchor).addScaledVector(l.normal,l.lift*c),l.droop&&l.mesh.position.addScaledVector(l.droop,c)}for(const a of this.smokePuffs){const l=a.userData;l.t+=t*l.speed,l.t>1&&(l.t-=1);const c=l.t;a.position.set(Math.sin(e*.6+l.phase)*.1+c*c*n*.22,c*1.05,Math.cos(e*.5+l.phase)*.06),a.scale.setScalar(.12+c*.42);const h=Math.sin(Math.PI*ne(c*1.4,0,1));a.material.opacity=h*.3,a.material.rotation=c*.5+l.phase}this.windmillBlades&&(this.windmillBlades.rotation.z+=t*(.5+n*.75)),this.vane&&(this.vane.rotation.y=Math.sin(e*.15)*.8+.4),this.boat&&(this.boat.position.y=-.2+Math.sin(e*.9)*.018,this.boat.rotation.z=Math.sin(e*.8+1)*.025,this.boat.rotation.x=Math.cos(e*.7)*.014)}getHouse(t){return this.housesById[t]}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}function _u(o,t){const e=new Float32Array(o.attributes.position.count*3);for(let n=0;n<o.attributes.position.count;n++)e[n*3]=t.r,e[n*3+1]=t.g,e[n*3+2]=t.b;return o.setAttribute("color",new ye(e,3)),o}class x2{constructor({lowPower:t=!1}={}){this.group=new et,this.group.name="clouds",this.lowPower=t,this.clouds=[],this.raycastMeshes=[],this.random=Se(8771),this.material=new Ct({vertexColors:!0,roughness:.96,metalness:0,flatShading:!1,emissive:new O("#e7eef1"),emissiveIntensity:.38}),this.buildClouds()}makeCloudGeometry(t,e){const n=Se(e),i=[],s=this.lowPower?5:7+Math.floor(n()*3),r=new O("#ffffff"),a=new O("#e2e9ed");for(let c=0;c<s;c++){const h=n()*Mt,u=c===0?0:Math.sqrt(n())*1.65,d=(.75+n()*.7)*(c===0?1.2:1),f=Math.cos(h)*u,g=Math.sin(h)*u*.65,v=(c===0?.15:n()*.55)+.2,p=new wi(d,1);p.scale(1.15,.74,.95),p.translate(f,v,g);const m=ne((v+d*.5)/1.4,0,1),x=a.clone().lerp(r,he(0,.95,m));x.offsetHSL(0,0,(n()-.5)*.02),_u(p,x),i.push(p)}for(let c=0;c<(this.lowPower?1:2);c++){const h=.5+n()*.35,u=new wi(h,1);u.scale(1.1,.7,.9),u.translate((n()-.5)*2.1,.75+n()*.25,(n()-.5)*.8),_u(u,new O("#fbfdff")),i.push(u)}const l=Ze(i,!1);return i.forEach(c=>c.dispose()),l.scale(t,t,t),l}createCloud(t,e,n,i,s,r,a){const l=new et,c=this.makeCloudGeometry(i,s),h=new U(c,this.material);return h.castShadow=!0,h.receiveShadow=!1,l.add(h),l.position.set(t,e,n),l.userData={baseY:e,initialX:t,initialZ:n,phase:this.random()*Mt,driftX:r,driftZ:a,dragging:!1,seed:s,nudge:0},h.userData.cloud=l,this.raycastMeshes.push(h),this.group.add(l),this.clouds.push(l),l}buildClouds(){[{x:2,y:8.8,z:-31,s:1.25,dx:.15,dz:-.06},{x:-17,y:7.6,z:-30,s:1.1,dx:.09,dz:.12},{x:17,y:8.2,z:-30,s:1,dx:-.08,dz:.14},{x:-30,y:4.6,z:-6,s:.9,dx:-.12,dz:-.07},{x:32,y:6.2,z:-8,s:.9,dx:.11,dz:.06},{x:9,y:14.5,z:18,s:.75,dx:.055,dz:-.1},{x:-10,y:15.8,z:22,s:.7,dx:-.07,dz:.09},{x:25,y:12.2,z:-25,s:.8,dx:.12,dz:.035}].forEach((e,n)=>{this.createCloud(e.x,e.y,e.z,e.s,300+n*73,e.dx,e.dz)})}setDragging(t,e){t.userData.dragging=e}nudge(t){t.userData.nudge=1}reset(){for(const t of this.clouds)t.position.set(t.userData.initialX,t.userData.baseY,t.userData.initialZ),t.userData.dragging=!1,t.userData.nudge=0}update(t,e,n){const i=n?n.wind:.4,s=n?n.cloud:.05,r=n?n.night:0,a=n?n.time:15,l=he(15.8,17.6,a)*(1-he(18.7,20.2,a)),c=new O("#ffffff").lerp(new O("#c3cbd1"),ne(s*.7,0,.7)).lerp(new O("#ffd7b0"),l*.26).lerp(new O("#7086a6"),r*.62).multiplyScalar(1-r*.7);this.material.color.copy(c),this.material.emissive.set("#dfe9ec").lerp(new O("#44506a"),r),this.material.emissiveIntensity=.3*(1-r*.9)+(n?n.flash*.5:0);for(const h of this.clouds){const u=h.userData;u.dragging||(h.position.x+=u.driftX*t*(.55+i*1.1),h.position.z+=u.driftZ*t*(.55+i*1.1),Math.hypot(h.position.x,h.position.z)>27&&(u.driftX*=-1,u.driftZ*=-1),u.nudge=Math.max(0,u.nudge-t*2.2));const d=Math.sin(e*.22+u.phase)*.22+Math.sin(e*.53+u.phase*1.7)*.08;h.position.y=u.baseY+d+u.nudge*.18}}}const xs=[{id:"acorn",name:"Golden Acorn",clue:"The old oak keeps a secret in its roots.",found:"The Golden Acorn hums with autumn warmth.",color:"#f1c45c",icon:"acorn"},{id:"star",name:"Star Shard",clue:"A splinter of sky rests on a wandering stone.",found:"The Star Shard is cold, and faintly singing.",color:"#9edcff",icon:"star"},{id:"moonstone",name:"Moonstone",clue:"Look where the water leaps and never lands.",found:"The Moonstone glows like a swallowed moon.",color:"#a9c9ff",icon:"moon"},{id:"bell",name:"Brass Bell",clue:"A little bell is tied near the old pier.",found:"The Brass Bell rings, though nothing touched it.",color:"#e6b764",icon:"bell"},{id:"mushroom",name:"Dream Mushroom",clue:"It glows where the grove grows quiet.",found:"The Dream Mushroom smells of rain and honey.",color:"#c69cf0",icon:"mushroom"}];function w2(o,t=1){const e=new Ln({map:va(),color:o,transparent:!0,opacity:.55,depthWrite:!1,blending:Re}),n=new vn(e);return n.scale.setScalar(t),n}class y2{constructor({scene:t,island:e,onCollect:n,onAllFound:i}={}){this.group=new et,this.group.name="collectibles",t.add(this.group),this.scene=t,this.island=e,this.items=[],this.byId={},this.raycastMeshes=[],this.hovered=null,this.foundCount=0,this.onCollect=n,this.onAllFound=i,this.random=Se(717171),this.build()}getData(){return xs}addItem(t,e,n,i){e.position.copy(n),i.add(e);const s=w2(t.color,1.15);e.add(s);const r=new U(new fe(.5,8,6),new Me({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));r.userData.collectibleId=t.id,e.add(r),this.raycastMeshes.push(r);const a={...t,group:e,halo:s,hit:r,basePos:n.clone(),baseParent:i,found:!1,collecting:-1,hover:0,spin:this.random()*Mt,bobPhase:this.random()*Mt,worldPosition:new b};this.items.push(a),this.byId[t.id]=a}build(){this.buildAcorn(),this.buildStar(),this.buildMoonstone(),this.buildBell(),this.buildMushroom()}buildAcorn(){const t=new et,e=new Ct({color:"#e9b955",emissive:new O("#b47922"),emissiveIntensity:.55,roughness:.3,metalness:.45}),n=new Ct({color:"#b27a3b",roughness:.55,metalness:.2}),i=new U(new fe(.15,12,10),e);i.scale.set(1,1.18,1),i.position.y=.17,t.add(i);const s=new U(new fe(.165,12,6,0,Mt,0,Math.PI*.55),n);s.position.y=.24,t.add(s);const r=new U(new It(.02,.025,.11,5),n);r.position.y=.37,t.add(r),t.traverse(h=>{h.isMesh&&(h.castShadow=!0)});const a=Jn.x+1.25,l=Jn.z+.75,c=new b(a,$t(a,l)+.12,l);this.addItem(xs[0],t,c,this.group)}buildStar(){const t=new et,e=new Ct({color:"#c7efff",emissive:new O("#67bde0"),emissiveIntensity:1.35,roughness:.15,metalness:.2,flatShading:!0}),n=new U(new As(.18,0),e);n.scale.set(.72,1.5,.72),t.add(n);const i=new U(new As(.1,0),new Me({color:"#e9fbff",transparent:!0,opacity:.9}));i.scale.set(.6,1.3,.6),t.add(i);const s=this.island.getRelicParent(),r=new b(.78,1.28,.52);this.addItem(xs[1],t,r,s)}buildMoonstone(){const t=new et,e=new Ct({color:"#b7d5ff",emissive:new O("#5c88de"),emissiveIntensity:.9,roughness:.12,metalness:.15,transparent:!0,opacity:.92}),n=new U(new As(.17,1),e);n.scale.set(1,1.25,1),t.add(n);const i=-.581,s=gn.x,r=Xe.x-gn.x*1.25+i*1.1,a=Xe.z-gn.z*1.25+s*1.1,l=new b(r,$t(r,a)+.36,a);this.addItem(xs[2],t,l,this.group)}buildBell(){const t=new et,e=new Ct({color:"#dca85a",emissive:new O("#8a571f"),emissiveIntensity:.5,roughness:.28,metalness:.75}),n=new U(new It(.075,.14,.2,12,1,!0),e);n.position.y=.18,t.add(n);const i=new U(new fe(.075,10,6,0,Mt,0,Math.PI/2),e);i.position.y=.28,t.add(i);const s=new U(new fe(.032,6,5),e);s.position.y=.09,t.add(s);const r=new U(new Je(.035,.012,5,12),e);r.position.y=.36,t.add(r),t.traverse(d=>{d.isMesh&&(d.castShadow=!0)});const a=new ft(hi.x-Et.x,hi.z-Et.z).normalize(),l=new ft(-a.y,a.x),c=Et.x+a.x*2.02+l.x*.85,h=Et.z+a.y*2.02+l.y*.85,u=new b(c,Et.waterY+.28,h);this.addItem(xs[3],t,u,this.group)}buildMushroom(){const t=new et,e=new Ct({color:"#efe4f7",roughness:.85}),n=new Ct({color:"#b78ae8",emissive:new O("#6e3fa9"),emissiveIntensity:.85,roughness:.6}),i=new U(new It(.055,.08,.25,7),e);i.position.y=.12,t.add(i);const s=new U(new fe(.22,12,7,0,Mt,0,Math.PI/2),n);s.position.y=.25,s.scale.y=.65,t.add(s);const r=new Me({color:"#efe2ff"});for(let h=0;h<4;h++){const u=h/4*Mt+.3,d=new U(new fe(.03,5,4),r);d.position.set(Math.cos(u)*.12,.28,Math.sin(u)*.12),t.add(d)}t.traverse(h=>{h.isMesh&&(h.castShadow=!0)});const a=Zn.x-.4,l=Zn.z-.85,c=new b(a,$t(a,l)+.15,l);this.addItem(xs[4],t,c,this.group)}setHovered(t){this.hovered=t}collect(t){const e=this.byId[t];return!e||e.found||e.collecting>=0?null:(e.collecting=0,e.found=!0,e.collectingPos=new b,e.group.getWorldPosition(e.collectingPos),this.foundCount++,this.onCollect&&this.onCollect(e,e.collectingPos.clone()),this.foundCount===xs.length&&this.onAllFound&&this.onAllFound(),e)}reset(){this.foundCount=0;for(const t of this.items){t.found=!1,t.collecting=-1,t.group.visible=!0,t.group.scale.setScalar(1),t.group.position.copy(t.basePos);const e=t.baseParent||this.group;t.group.parent!==e&&e.add(t.group),t.halo.material.opacity=.55}}update(t,e,n){const i=n?n.night:0;for(const s of this.items){if(s.collecting>=0){s.collecting+=t/.55;const h=ne(s.collecting,0,1),u=1-ma(h);s.group.scale.setScalar(Math.max(.001,u)),s.group.rotation.y+=t*10,s.halo.material.opacity=(1-h)*.95,h>=1&&(s.collecting=-1,s.group.visible=!1);continue}if(s.found)continue;const r=this.hovered===s.id?1:0;s.hover+=(r-s.hover)*Math.min(1,t*8),s.spin+=t*.55,s.baseParent===this.island.getRelicParent()?s.group.position.set(s.basePos.x,s.basePos.y+Math.sin(e*1.1+s.bobPhase)*.06,s.basePos.z):s.group.position.set(s.basePos.x,s.basePos.y+Math.sin(e*1.2+s.bobPhase)*.07,s.basePos.z),s.group.rotation.y=s.spin,s.group.rotation.z=Math.sin(e*.8+s.bobPhase)*.08;const a=.88+Math.sin(e*2.3+s.bobPhase)*.12,l=(1+s.hover*.2)*a;s.group.scale.setScalar(l),s.halo.material.opacity=(.4+i*.28+s.hover*.25)*a;const c=(1.1+s.hover*.35)*a;s.halo.scale.setScalar(c)}}}const bu=new Ct({color:"#565248",roughness:.86,metalness:.04}),Su=new Ct({color:"#b7a98d",roughness:.9,metalness:0}),ko=new Ct({color:"#47453f",roughness:.92,metalness:.03,side:le}),Tu=new Ct({color:"#8d836f",roughness:.94,metalness:0,side:le}),M2=new Ct({color:"#c2a566",roughness:.55,metalness:.05}),_2=new Ct({color:"#14110e",roughness:.3,metalness:.1});function Eu(o,t){const n=[],i=[];for(let r=0;r<=4;r++){const a=r/4,l=t*Math.sin(Math.PI*(.12+a*.88))*(1-a*.35),c=a*o,h=Math.sin(a*Math.PI)*t*.22;if(n.push(c,h,l,c,h,-l),r<4){const u=r*2;i.push(u,u+1,u+2,u+1,u+3,u+2)}}const s=new ae;return s.setAttribute("position",new Ut(n,3)),s.setIndex(i),s.computeVertexNormals(),s}function Au(o){const t=o,e=[],n=[],i=5;for(let r=0;r<=i;r++){const a=r/i,l=a*.19,c=.055-a*.035,h=-.07+a*.02,u=Math.sin(a*Math.PI)*.012;if(e.push(t*l,u,c,t*l,u,h),r<i){const d=r*2;n.push(d,d+2,d+1,d+1,d+2,d+3)}}const s=new ae;return s.setAttribute("position",new Ut(e,3)),s.setIndex(n),s.computeVertexNormals(),s}function Cu(o){const t=o,e=new Float32Array([0,0,.025,t*.2,.008,-.005,t*.3,.014,-.06,0,0,-.045]),n=new ae;return n.setAttribute("position",new ye(e,3)),n.setIndex([0,1,3,1,2,3]),n.computeVertexNormals(),n}function b2(){const o=[],t=[],e=[[-.055,-.01],[0,-.002],[.055,-.01]];for(const[i,s]of e){const r=o.length/3;o.push(-i*.25,.006,-.12,i*.4,.004,-.305,s*2.5,.002,-.2),t.push(r,r+1,r+2)}const n=new ae;return n.setAttribute("position",new Ut(o,3)),n.setIndex(t),n.computeVertexNormals(),n}class S2{constructor(t,{radius:e,height:n,speed:i,centerX:s=0,centerZ:r=0,direction:a=1,scale:l=1}){const c=Se(t);this.group=new et,this.radius=e+(c()-.5)*2.4,this.height=n+(c()-.5)*1.3,this.speed=i,this.centerX=s,this.centerZ=r,this.direction=a,this.phase=c()*Mt,this.bobPhase=c()*Mt,this.flapPhase=c()*Mt,this.glideBias=.45+c()*.4,this.scale=l*(.9+c()*.35),this.group.scale.setScalar(this.scale);const h=new U(new fe(1,9,7),bu);h.scale.set(.052,.054,.19),h.position.z=.005,this.group.add(h),this.body=h;const u=new U(new fe(1,8,6),Su);u.scale.set(.04,.034,.142),u.position.set(0,-.028,.012),this.group.add(u);const d=new U(new fe(.038,8,6),bu);d.scale.set(1,.94,1.15),d.position.set(0,.016,.155),this.group.add(d);const f=new U(new fe(.023,7,5),Su);f.scale.set(1,.7,1.1),f.position.set(0,-.008,.168),this.group.add(f);const g=new U(new Ge(.011,.045,5),M2);g.rotation.x=Math.PI/2,g.position.set(0,.012,.198),this.group.add(g);for(const p of[-1,1]){const m=new U(new fe(.0065,5,4),_2);m.position.set(p*.024,.026,.172),this.group.add(m)}const v=new U(b2(),ko);v.position.z=.01,this.group.add(v),this.tail=v,this.wings=[];for(const p of[-1,1]){const m=new et;m.position.set(p*.03,.026,.025);const x=new U(Au(p),ko);m.add(x);const w=new U(Au(p),ko);w.scale.set(.55,1,.5),w.position.set(p*.003,-.003,.002),m.add(w);const y=new et;y.position.set(p*.19,0,0);const E=new U(Cu(p),ko);y.add(E);const T=new U(Cu(p),Tu);T.scale.set(.98,-.45,.55),y.add(T);for(let R=0;R<5;R++){const M=new U(Eu(.075+R*.019,.0125-R*.001),ko);M.position.set(p*(.035+R*.008),.001+R*.001,-.01-R*.008),M.rotation.y=p*(-.26-R*.09),M.rotation.z=p*(.05-R*.015),y.add(M)}const C=new U(Eu(.1,.02),Tu);C.position.set(p*.03,-.006,-.01),C.rotation.y=p*-.5,y.add(C),m.add(y),this.group.add(m),this.wings.push({shoulder:m,wrist:y,side:p})}this.group.traverse(p=>{p.isMesh&&(p.frustumCulled=!1)})}update(t){const e=t*this.speed*this.direction+this.phase,n=this.centerX+Math.cos(e)*this.radius,i=this.centerZ+Math.sin(e)*this.radius,s=this.height+Math.sin(e*2.1+this.bobPhase)*.7;this.group.position.set(n,s,i),this.group.rotation.y=-e*this.direction+(this.direction>0?0:Math.PI);const r=Math.sin(e+.8)*.1;this.group.rotation.z=this.direction*.2+r,this.group.rotation.x=Math.cos(e*2.1+this.bobPhase)*.045;const a=Math.sin(t*.55+this.flapPhase),l=he(this.glideBias,this.glideBias+.35,a),c=Math.sin(t*8.2+this.flapPhase*3)*.62,h=(1-l)*c-.1-l*.16;for(const{shoulder:u,wrist:d,side:f}of this.wings)u.rotation.z=f>0?h:-h,u.rotation.x=f*Math.sin(t*8.2+this.flapPhase*3+.5)*.1*(1-l),d.rotation.z=f*(h*.45-.08),d.rotation.y=f*(.1+Math.sin(t*2.4+this.flapPhase)*.06);this.tail&&(this.tail.rotation.x=Math.sin(e*2.7)*.08,this.tail.rotation.y=Math.sin(e*1.8+.6)*.1),this.body.rotation.z=-this.group.rotation.z*.22}}class T2{constructor({lowPower:t=!1}={}){this.lowPower=t,this.group=new et,this.group.name="wildlife",this.random=Se(33221),this.birds=[],this.butterflies=[],this.time=0,this.buildBirds(),this.buildButterflies(),this.buildFireflies(),this.buildPollen()}buildBirds(){this.birdGroup=new et,this.group.add(this.birdGroup);const t=this.lowPower?[{count:4,radius:14,height:8.5,speed:.1,direction:1}]:[{count:5,radius:14.5,height:8.2,speed:.11,direction:1},{count:4,radius:20.5,height:12,speed:.075,direction:-1}];let e=441;for(const n of t)for(let i=0;i<n.count;i++){const s=new S2(e++,{...n,scale:i===0?1.15:.9+this.random()*.25});this.birdGroup.add(s.group),this.birds.push({bird:s,lane:i})}}makeButterfly(t,e){const n=Se(e),i=new et,s=new Ct({color:t,roughness:.7,side:le,transparent:!0,opacity:.92,emissive:new O(t),emissiveIntensity:.08}),r=new Me({color:"#fff7e4",side:le,transparent:!0,opacity:.8}),a=[];for(const c of[-1,1]){const h=new et,u=new Pn;u.moveTo(0,0),u.bezierCurveTo(.1,.12,.19,.1,.17,-.04),u.bezierCurveTo(.14,-.15,.05,-.15,0,-.07),u.lineTo(0,0);const d=new bs(u,6);d.rotateX(-Math.PI/2),d.scale(c,1,1);const f=new U(d,s);h.add(f);const g=new U(new ln(.018,6),r);g.rotation.x=-Math.PI/2,g.position.set(c*.1,.002,-.015),h.add(g),i.add(h),a.push({pivot:h,side:c})}const l=new U(new da(.012,.09,3,5),new Ct({color:"#3a302c",roughness:.9}));return l.rotation.x=Math.PI/2,i.add(l),i.scale.setScalar(.8+n()*.4),{group:i,wings:a,random:n}}buildButterflies(){this.butterflyGroup=new et,this.group.add(this.butterflyGroup);const t=["#f0a24a","#f4d06b","#e88fa8","#9bc3ec","#f3e8c8","#b898e6","#f2b36e"],e=[{x:-2,z:4.6,r:1.5,base:.5},{x:.6,z:4.9,r:1.1,base:.5},{x:4.9,z:4.9,r:1.4,base:1.2},{x:-4.6,z:.8,r:1.5,base:1.4},{x:-6.1,z:.3,r:1.3,base:1.1},{x:1.2,z:-1,r:1.6,base:1.5},{x:-.4,z:2.9,r:1.2,base:.4}],n=this.lowPower?4:e.length;for(let i=0;i<n;i++){const s=this.makeButterfly(t[i%t.length],800+i*47),r=e[i%e.length],a=s.random()*Mt;s.group.position.set(r.x+Math.cos(a)*r.r*s.random(),$t(r.x,r.z)+r.base,r.z+Math.sin(a)*r.r*s.random()),this.butterflyGroup.add(s.group),this.butterflies.push({...s,zone:r,angle:a,speed:.55+s.random()*.5,radius:r.r*(.4+s.random()*.7),height:r.base+s.random()*1.1,phase:s.random()*Mt,flap:12+s.random()*6})}}buildFireflies(){this.fireflies=[];const t=this.lowPower?70:130,e=new Float32Array(t*3),n=new Float32Array(t*3),i=new Float32Array(t),s=new Float32Array(t),r=["#ffe38a","#ffd06e","#fff2b8","#cdf2b0"],a=new O;for(let h=0;h<t;h++){let u;const d=this.random();d<.34?u={x:Zn.x+(this.random()-.5)*3.4,z:Zn.z+(this.random()-.5)*3.4}:d<.62?u={x:Et.x-.4+(this.random()-.5)*3.2,z:Et.z+(this.random()-.5)*2.8}:d<.82?u={x:Jn.x+(this.random()-.5)*2.8,z:Jn.z+(this.random()-.5)*2.8}:u={x:hi.x+(this.random()-.5)*4.2,z:hi.z+(this.random()-.5)*3.4};const f=$t(u.x,u.z)+.35+this.random()*1.9;e[h*3]=u.x,e[h*3+1]=f,e[h*3+2]=u.z,a.set(r[Math.floor(this.random()*r.length)]),n[h*3]=a.r,n[h*3+1]=a.g,n[h*3+2]=a.b,i[h]=.045+this.random()*.055,s[h]=this.random()*Mt}const l=new ae;l.setAttribute("position",new ye(e,3)),l.setAttribute("aColor",new ye(n,3)),l.setAttribute("aSize",new ye(i,1)),l.setAttribute("aPhase",new ye(s,1)),l.boundingSphere=new Mi(new b(0,2,0),14),this.fireflyMaterial=new hn({uniforms:{uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Re,toneMapped:!1});const c=new Oi(l,this.fireflyMaterial);c.frustumCulled=!1,c.renderOrder=4,this.fireflyPoints=c,this.group.add(c)}buildPollen(){const t=this.lowPower?60:110,e=new Float32Array(t*3),n=new Float32Array(t);for(let r=0;r<t;r++){const a=this.random()*Mt,l=Math.sqrt(this.random())*9.2;e[r*3]=Math.cos(a)*l,e[r*3+2]=Math.sin(a)*l,e[r*3+1]=$t(e[r*3],e[r*3+2])+.3+this.random()*3.4,n[r]=this.random()*Mt}const i=new ae;i.setAttribute("position",new ye(e,3)),i.setAttribute("aPhase",new ye(n,1)),i.boundingSphere=new Mi(new b(0,2,0),14),this.pollenMaterial=new hn({uniforms:{uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Re,toneMapped:!1});const s=new Oi(i,this.pollenMaterial);s.frustumCulled=!1,this.pollen=s,this.group.add(s)}setPixelRatio(t){this.fireflyMaterial.uniforms.uPixelRatio.value=t,this.pollenMaterial.uniforms.uPixelRatio.value=t}update(t,e,n={}){const{night:i=0,daylight:s=1,rain:r=0,snow:a=0,wind:l=.4}=n;this.time=e;const c=ne(1-r*.75-a*.5,0,1),h=r<.05&&a<.05;this.birdGroup.visible=s>.18&&h;for(const d of this.birds)d.bird.update(e+d.lane*.12);const u=s>.3&&r<.35&&a<.3;if(this.butterflyGroup.visible=u,u)for(const d of this.butterflies){d.angle+=t*d.speed*(.7+l*.4);const f=d.zone.x+Math.cos(d.angle)*d.radius,g=d.zone.z+Math.sin(d.angle*1.13+.6)*d.radius*.8,v=$t(f,g)+d.height+Math.sin(e*1.7+d.phase)*.24,p=-Math.sin(d.angle)*d.radius,m=Math.cos(d.angle*1.13+.6)*d.radius*.8*1.13;d.group.position.set(f,v,g),d.group.rotation.y=Math.atan2(p,m);const x=Math.sin(e*d.flap+d.phase)*.95;d.wings[0].pivot.rotation.z=x,d.wings[1].pivot.rotation.z=-x,d.group.rotation.z=Math.sin(e*2.1+d.phase)*.12}this.fireflyMaterial.uniforms.uTime.value=e,this.fireflyMaterial.uniforms.uOpacity.value=i*c,this.fireflyPoints.visible=i>.03,this.pollenMaterial.uniforms.uTime.value=e,this.pollenMaterial.uniforms.uOpacity.value=ne(s-r*.6-a*.7,0,1)*.55,this.pollen.visible=s>.2&&r<.5&&a<.4}}const Zi=[{t:0,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.34,exposure:1.03},{t:4.9,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.33,exposure:1.03},{t:6,top:"#3a5179",mid:"#8b7f99",horizon:"#f0ad83",fog:"#a38982",sun:"#ffc28f",hemiSky:"#5d6f92",hemiGround:"#3b3a2c",hemi:.46,exposure:1.05},{t:7.4,top:"#5b95cd",mid:"#a1c8df",horizon:"#eadfc8",fog:"#c8d7d9",sun:"#ffedc8",hemiSky:"#8db7d5",hemiGround:"#414b2e",hemi:.62,exposure:1.04},{t:11.5,top:"#4c90d0",mid:"#9ccde6",horizon:"#deeddd",fog:"#c9dfe2",sun:"#fff8e6",hemiSky:"#9cc8df",hemiGround:"#44502e",hemi:.72,exposure:1.1},{t:15.2,top:"#5f9acd",mid:"#a6cee2",horizon:"#ecdfc4",fog:"#d0d8d0",sun:"#fff1cf",hemiSky:"#a8c9dd",hemiGround:"#4d5b35",hemi:.82,exposure:1.13},{t:17.15,top:"#7098c1",mid:"#a9c1d0",horizon:"#ffd7a2",fog:"#ddc4a8",sun:"#ffce8c",hemiSky:"#b9b8b0",hemiGround:"#6d583a",hemi:.92,exposure:1.14},{t:18.5,top:"#3f4e79",mid:"#a57186",horizon:"#ff9c66",fog:"#a5756d",sun:"#ffaf74",hemiSky:"#84778d",hemiGround:"#594a34",hemi:.64,exposure:1.05},{t:19.9,top:"#1b2644",mid:"#3d4968",horizon:"#8a5d68",fog:"#554657",sun:"#ffb691",hemiSky:"#4a5777",hemiGround:"#2e2c26",hemi:.38,exposure:1.02},{t:21.2,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.33,exposure:1.03},{t:24,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.34,exposure:1.03}],Gr={sunny:{cloud:.04,rain:0,snow:0,wind:.35,storm:0},rainy:{cloud:.8,rain:1,snow:0,wind:.85,storm:.04},snowy:{cloud:.62,rain:0,snow:1,wind:.45,storm:0},stormy:{cloud:1,rain:1.55,snow:0,wind:1.7,storm:1}},dl={};function zn(o){return dl[o]||(dl[o]=new O(o)),dl[o]}const E2=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,A2=`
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
`;class C2{constructor({scene:t,renderer:e,lowPower:n=!1}={}){this.scene=t,this.renderer=e,this.lowPower=n,this.time=17.05,this.auto=!0,this.dayLength=1200,this.mode="sunny",this.flashAmount=0,this.flashSeed=0,this.random=Se(2026),this.target={...Gr.sunny},this.current={...Gr.sunny},this.weatherState={mode:"sunny",cloud:.04,rain:0,snow:0,wind:.35,storm:0},this.palette={},this.sunDir=new b,this.moonDir=new b,this.lightDir=new b,this.state={time:this.time,skyColor:new O,midColor:new O,horizonColor:new O,fogColor:new O,sunColor:new O,sunDir:new b(0,1,0),night:0,daylight:1,windowGlow:0,rain:0,snow:0,wind:.35,cloud:.04,storm:0,flash:0,nightGlow:0},this.buildSky(),this.buildLights(),this.buildStars(),this.buildBodies(),this.buildShootingStar(),this.scene.fog=new So("#cbdad8",.0049),this.applyPalette(!0)}buildSky(){const t=new fe(155,48,28);this.skyMaterial=new hn({uniforms:{uTop:{value:new O},uMid:{value:new O},uHorizon:{value:new O},uBottom:{value:new O},uSunDir:{value:new b(.2,.4,.3)},uSunColor:{value:new O("#ffd8a0")},uMoonDir:{value:new b(-.3,-.2,.1)},uMoonColor:{value:new O("#c8d8ff")},uSunGlow:{value:1},uMoonGlow:{value:0},uFlash:{value:0}},vertexShader:E2,fragmentShader:A2,side:yn,depthWrite:!1,depthTest:!1,fog:!1});const e=new U(t,this.skyMaterial);e.frustumCulled=!1,e.renderOrder=-100,e.name="sky-dome",this.scene.add(e),this.sky=e}buildLights(){this.hemi=new md("#a5c8e2","#4b4b33",.6),this.scene.add(this.hemi),this.sun=new Zr("#fff3d0",2.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(this.lowPower?1024:2048,this.lowPower?1024:2048),this.sun.shadow.camera.left=-17,this.sun.shadow.camera.right=17,this.sun.shadow.camera.top=18,this.sun.shadow.camera.bottom=-14,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=90,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=2,this.sun.target.position.set(0,1,0),this.scene.add(this.sun.target),this.scene.add(this.sun),this.fill=new Zr("#9db8de",.18),this.fill.position.set(8,9,-10),this.scene.add(this.fill),this.bounce=new Zr("#ffd0a0",.24),this.bounce.position.set(4,-7,9),this.scene.add(this.bounce),this.ambient=new xd("#dbe9f0",.08),this.scene.add(this.ambient)}buildStars(){const t=Se(9271),e=this.lowPower?700:1300,n=new Float32Array(e*3),i=new Float32Array(e),s=new Float32Array(e);for(let l=0;l<e;l++){let c,h,u;if(l<e*.72){const f=t()*Mt;h=-.24+t()*1.16;const g=Math.sqrt(Math.max(0,1-h*h));c=Math.cos(f)*g,u=Math.sin(f)*g}else{const f=t()*Mt,g=new b(.4,.45,-.8).normalize(),p=new b(-.7,.18,-.44).normalize().clone().multiplyScalar(Math.cos(f)*.55);p.add(new b(.2,.32,.2).normalize().multiplyScalar(Math.sin(f)*.22)),p.add(g),p.normalize(),c=p.x,h=Math.max(-.12,p.y),u=p.z}const d=132;n[l*3]=c*d,n[l*3+1]=h*d,n[l*3+2]=u*d,i[l]=1+Math.pow(t(),3)*3.2,s[l]=t()}const r=new ae;r.setAttribute("position",new ye(n,3)),r.setAttribute("aSize",new ye(i,1)),r.setAttribute("aPhase",new ye(s,1)),this.starMaterial=$v(),this.starMaterial.uniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2);const a=new Oi(r,this.starMaterial);a.frustumCulled=!1,a.renderOrder=-90,this.scene.add(a),this.stars=a}buildBodies(){this.sunSpriteMat=new Ln({map:s2(),color:"#ffe6b5",transparent:!0,depthWrite:!1,blending:Re,fog:!1}),this.sunSprite=new vn(this.sunSpriteMat),this.sunSprite.scale.setScalar(19),this.sunSprite.renderOrder=-80,this.scene.add(this.sunSprite),this.moonSpriteMat=new Ln({map:o2(),color:"#eef4ff",transparent:!0,depthWrite:!1,blending:ui,opacity:0,fog:!1}),this.moonSprite=new vn(this.moonSpriteMat),this.moonSprite.scale.setScalar(11),this.moonSprite.renderOrder=-80,this.scene.add(this.moonSprite)}buildShootingStar(){this.shootingStar=new vn(new Ln({map:r2(),color:"#e8f1ff",transparent:!0,opacity:0,depthWrite:!1,blending:Re,rotation:-.45})),this.shootingStar.scale.set(9,.5,1),this.scene.add(this.shootingStar),this.shootingStarTimer=10+this.random()*18,this.shootingStarProgress=-1,this.shootingStarStart=new b,this.shootingStarEnd=new b}resolvePalette(t){let e=Zi[0],n=Zi[Zi.length-1];for(let d=0;d<Zi.length-1;d++)if(t>=Zi[d].t&&t<=Zi[d+1].t){e=Zi[d],n=Zi[d+1];break}const i=n.t===e.t?0:he(0,1,(t-e.t)/(n.t-e.t)),s=zn(e.top).clone().lerp(zn(n.top),i),r=zn(e.mid).clone().lerp(zn(n.mid),i),a=zn(e.horizon).clone().lerp(zn(n.horizon),i),l=zn(e.fog).clone().lerp(zn(n.fog),i),c=zn(e.sun).clone().lerp(zn(n.sun),i),h=zn(e.hemiSky).clone().lerp(zn(n.hemiSky),i),u=zn(e.hemiGround).clone().lerp(zn(n.hemiGround),i);return{top:s,mid:r,horizon:a,fog:l,sun:c,hemiSky:h,hemiGround:u,hemi:ai(e.hemi,n.hemi,i),exposure:ai(e.exposure,n.exposure,i)}}setTime(t){this.time=(t%24+24)%24,this.applyPalette()}setAuto(t){this.auto=t}setWeather(t){Gr[t]&&(this.mode=t,this.target={...Gr[t]},this.weatherState.mode=t,t==="stormy"&&(this.flashAmount=Math.max(this.flashAmount,.35)))}flash(t=1){this.flashAmount=Math.max(this.flashAmount,ne(t,0,1.4))}getSunDirection(t=this.time,e=new b){const n=(t-6.2)/12*Math.PI,i=-Math.cos(n)*.98,s=Math.sin(n),r=.34-Math.cos(n)*.16;return e.set(i,s,r).normalize()}getMoonDirection(t=this.time,e=new b){const n=(t-18.2)/12*Math.PI;return e.set(Math.cos(n)*.95,Math.sin(n),-.22).normalize()}applyPalette(t=!1){const e=this.time,n=this.resolvePalette(e);this.palette=n;const i=this.getSunDirection(e,this.sunDir),s=this.getMoonDirection(e,this.moonDir),r=i.y,a=he(-.12,.16,r),l=1-he(-.2,.02,r),c=1-he(0,.42,r),h=this.current,u=ne(h.cloud,0,1),d=ne(h.storm,0,1),f=ne(h.snow,0,1),g=new O("#717d86"),v=new O("#a9bcc8"),p=new O("#c8d7e0"),m=he(.04,.8,f),x=g.clone().lerp(v,ne(f*.85,0,1)),w=ne(u*.82+d*.08,0,.94),y=n.top.clone().lerp(x,w*.55).multiplyScalar(1-u*.08-d*.16),E=n.mid.clone().lerp(x,w*.76),T=n.horizon.clone().lerp(x,w*.7),C=n.fog.clone().lerp(x,w*.6).lerp(p,m*.28),R=n.sun.clone().lerp(new O("#d5dde1"),u*.5).lerp(new O("#eef5fb"),m*.42),M=this.flashAmount,_=.0046+u*.0048+d*.0027+f*.0031;this.state.time=e,this.state.skyColor.copy(E),this.state.midColor.copy(E),this.state.horizonColor.copy(T),this.state.fogColor.copy(C).lerp(new O("#d9e5ea"),M*.35),this.state.sunColor.copy(R),this.state.night=l,this.state.nightGlow=c,this.state.daylight=a,this.state.windowGlow=c,this.state.rain=h.rain,this.state.snow=h.snow,this.state.wind=h.wind,this.state.cloud=u,this.state.storm=d,this.state.flash=M,this.state.mode=this.mode,this.state.lightning=this.flashAmount;const L=this.skyMaterial.uniforms;L.uTop.value.copy(y),L.uMid.value.copy(E),L.uHorizon.value.copy(T),L.uBottom.value.copy(C),L.uSunDir.value.copy(i),L.uMoonDir.value.copy(s),L.uSunColor.value.copy(n.sun),L.uMoonColor.value.set("#b8cbff"),L.uSunGlow.value=ne(a*1.1+.06,0,1.2)*(1-u*.72),L.uMoonGlow.value=l*(1-u*.85),L.uFlash.value=M,this.scene.fog.color.copy(this.state.fogColor),this.scene.fog.density=il(this.scene.fog.density,_,2.2,1/60),this.sunSprite.position.copy(i).multiplyScalar(122),this.moonSprite.position.copy(s).multiplyScalar(124),this.sunSpriteMat.opacity=ne(he(-.06,.05,r),0,1)*(1-u*.8)*(1-d*.2),this.sunSpriteMat.color.copy(n.sun),this.moonSpriteMat.opacity=l*(1-u*.75);const F=m;this.hemi.color.copy(n.hemiSky).lerp(x,u*.45).lerp(new O("#c8dbea"),F*.55),this.hemi.groundColor.copy(n.hemiGround).lerp(new O("#77807a"),.34).lerp(new O("#9aabb5"),F*.55),this.hemi.intensity=n.hemi*(1-u*.18-d*.1)*(1+F*.7)+M*.6,this.ambient.intensity=.022+a*.028+F*.045+M*.18;let N=i,X,W;if(r>-.025){N=i.clone(),N.y=Math.max(N.y,.07),N.normalize();const $=he(-.02,.55,r);X=(.72+Math.max(0,r)*2.55)*(.82+$*.18)*(1-u*.55-d*.14)*(1-F*.34),W=R}else N=s.clone(),N.y=Math.max(N.y,.12),N.normalize(),X=.42*l*(1-u*.6)*(1+F*.35),W=new O("#bcd0ff");this.lightDir.copy(N),this.state.sunDir.copy(N),this.sun.position.copy(N).multiplyScalar(34),this.sun.target.position.set(0,.8,0),this.sun.target.updateMatrixWorld(),this.sun.intensity=X+M*1.2,this.sun.color.copy(W),this.fill.color.copy(a>.4?new O("#aebfe0"):new O("#6e86b3")).lerp(new O("#d2e2ee"),F*.45),this.fill.intensity=.08+a*.15+l*.03+F*.2,this.fill.position.copy(N).multiplyScalar(-12),this.fill.position.y=9,this.bounce.color.copy(new O("#d9bb96")).lerp(new O("#a7bdcd"),(1-a)*.85).lerp(new O("#c9dbe6"),F*.85),this.bounce.intensity=.5+a*.78+l*.1+F*.5,this.bounce.position.set(N.x*8,-7,N.z*8+4),this.starMaterial.uniforms.uOpacity.value=l*(1-u*.9)*(1-d*.2),this.starMaterial.uniforms.uTime.value=this.state.time*3,this.renderer.toneMappingExposure=n.exposure*(1-u*.13-d*.04)*(1+F*.06)+M*.15,this.stars.rotation.y=e*.004,this.sunSpriteMat.needsUpdate=!0,this.moonSpriteMat.needsUpdate=!0}update(t){this.auto&&(this.time+=t*24/this.dayLength,this.time>=24&&(this.time-=24));const e=1.6;for(const n of Object.keys(this.target))this.current[n]=il(this.current[n],this.target[n],e,t);if(this.weatherState.mode=this.mode,this.weatherState.cloud=this.current.cloud,this.weatherState.rain=this.current.rain,this.weatherState.snow=this.current.snow,this.weatherState.wind=this.current.wind,this.weatherState.storm=this.current.storm,this.flashAmount=Math.max(0,this.flashAmount-t*5.2),this.flashAmount<.005&&(this.flashAmount=0),this.applyPalette(),this.scene.fog.density=il(this.scene.fog.density,this.scene.fog.density,1,t),this.skyMaterial.uniforms.uFlash.value=this.flashAmount,this.shootingStarProgress>=0)if(this.shootingStarProgress+=t/.95,this.shootingStarProgress>=1)this.shootingStarProgress=-1,this.shootingStar.material.opacity=0,this.shootingStarTimer=14+this.random()*22;else{const n=this.shootingStarProgress,i=this.shootingStarStart.clone().lerp(this.shootingStarEnd,n);this.shootingStar.position.copy(i),this.shootingStar.material.opacity=Math.sin(n*Math.PI)*.9*this.state.night,this.shootingStar.material.rotation=-.55}else if(this.state.night>.25&&(this.shootingStarTimer-=t,this.shootingStarTimer<=0)){this.shootingStarProgress=0;const n=this.random()*Mt;this.shootingStarStart.set(Math.cos(n)*100,50+this.random()*35,Math.sin(n)*100),this.shootingStarEnd.copy(this.shootingStarStart).add(new b(-35,-22,-12)),this.shootingStarEnd.setLength(130)}return this.starMaterial.uniforms.uTime.value+=t,this.starMaterial.uniforms.uOpacity.value=this.state.night*(1-this.weatherState.cloud*.9),this.state}getClockString(){const t=Math.floor(this.time),e=Math.floor((this.time-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}getTimeLabel(){const t=this.time;return t<5.4?"Deep night":t<6.8?"Dawn":t<10.5?"Morning":t<15.8?"Afternoon":t<17.8?"Golden hour":t<19.2?"Sunset":t<20.8?"Dusk":"Starry night"}}class P2{constructor({scene:t,lowPower:e=!1,onFlash:n}={}){this.scene=t,this.lowPower=e,this.onFlash=n,this.random=Se(55021),this.rainGroup=new et,this.snowGroup=new et,this.scene.add(this.rainGroup,this.snowGroup),this.rainAmount=0,this.snowAmount=0,this.stormAmount=0,this.lightningTimer=4,this.flashProgress=-1,this.rainDrops=[],this.snowFlakes=[],this.buildRain(),this.buildSnow(),this.buildLightning()}buildRain(){const t=this.lowPower?700:1500,e=new Float32Array(t*6),n=new Float32Array(t*6),i=new na({color:"#cfe4f0",transparent:!0,opacity:0,depthWrite:!1,blending:ui}),s=new ae;s.setAttribute("position",new ye(e,3)),s.setAttribute("color",new ye(n,3));const r=new id(s,i);r.frustumCulled=!1,this.rainGroup.add(r),this.rainLines=r,this.rainMaterial=i,this.rainPositions=e;for(let a=0;a<t;a++){const l=this.makeDrop();l.ground=this.groundAt(l.x,l.z),this.positionDrop(l,0),this.rainDrops.push(l);const c=.7+this.random()*.3;n[a*6]=c*.8,n[a*6+1]=c*.9,n[a*6+2]=c,n[a*6+3]=c*.8,n[a*6+4]=c*.9,n[a*6+5]=c}s.attributes.color.needsUpdate=!0}makeDrop(){const t=this.random()*Mt,e=Math.sqrt(this.random())*14;return{x:Math.cos(t)*e,y:4+this.random()*18,z:Math.sin(t)*e,speed:14+this.random()*9,length:.28+this.random()*.42,ground:-2,drift:(this.random()-.5)*.8}}groundAt(t,e){return Math.hypot(t,e)<9.4?$t(t,e):-2.5}resetDrop(t){const e=this.random()*Mt,n=Math.sqrt(this.random())*14;t.x=Math.cos(e)*n,t.z=Math.sin(e)*n,t.y=9+this.random()*14,t.ground=this.groundAt(t.x,t.z)}positionDrop(t,e,n=.4){const i=e*6,s=t.drift*.035+n*.06,r=n*.025;this.rainPositions[i]=t.x,this.rainPositions[i+1]=t.y,this.rainPositions[i+2]=t.z,this.rainPositions[i+3]=t.x+s*t.length*4,this.rainPositions[i+4]=t.y-t.length,this.rainPositions[i+5]=t.z+r*t.length*4}buildSnow(){const t=this.lowPower?600:1200,e=new Float32Array(t*3),n=new Float32Array(t),i=new Float32Array(t);for(let l=0;l<t;l++){const c=this.random()*Mt,h=Math.sqrt(this.random())*13,u={x:Math.cos(c)*h,y:2+this.random()*16,z:Math.sin(c)*h,speed:.8+this.random()*1.4,sway:.2+this.random()*.5,phase:this.random()*Mt};this.snowFlakes.push(u),e[l*3]=u.x,e[l*3+1]=u.y,e[l*3+2]=u.z,n[l]=.06+this.random()*.1,i[l]=u.phase}const s=new ae;s.setAttribute("position",new ye(e,3));const r=new uo({map:po(),color:"#f4f8ff",size:.15,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,blending:ui}),a=new Oi(s,r);a.frustumCulled=!1,this.snowGroup.add(a),this.snowPoints=a,this.snowMaterial=r,this.snowPositions=e}buildLightning(){this.flashLight=new Zr("#dce9ff",0),this.flashLight.position.set(-16,26,10),this.flashLight.target.position.set(0,1,0),this.scene.add(this.flashLight,this.flashLight.target),this.bolt=new et,this.bolt.visible=!1,this.boltLines=[];for(let t=0;t<3;t++){const e=new ae;e.setAttribute("position",new ye(new Float32Array(90),3));const n=new na({color:"#eaf4ff",transparent:!0,opacity:0,blending:Re,depthWrite:!1,fog:!1}),i=new nd(e,n);i.frustumCulled=!1,this.boltLines.push(i),this.bolt.add(i)}this.scene.add(this.bolt)}makeBolt(){const t=this.random()*Mt,e=26+this.random()*18,n=Math.cos(t)*e,i=Math.sin(t)*e;for(let s=0;s<this.boltLines.length;s++){const r=this.boltLines[s].geometry.attributes.position.array,a=9+s*2;let l=n,c=i,h=30+this.random()*8;for(let u=0;u<=a&&u<30;u++)if(l+=(this.random()-.5)*(u===0?.2:3.2)+(s-1)*.06,c+=(this.random()-.5)*2.4,h-=(18+this.random()*6)/a,r[u*3]=l,r[u*3+1]=h,r[u*3+2]=c,u===a)for(let d=u+1;d<30;d++)r[d*3]=l,r[d*3+1]=h,r[d*3+2]=c;this.boltLines[s].geometry.attributes.position.needsUpdate=!0,this.boltLines[s].geometry.setDrawRange(0,a+1)}this.flashLight.position.set(n*.7,22,i*.7),this.flashLight.target.position.set(0,1,0),this.flashLight.target.updateMatrixWorld()}triggerLightning(){this.makeBolt(),this.flashProgress=0,this.bolt.visible=!0,this.onFlash&&this.onFlash(.9)}update(t,e,n){this.rainAmount=n.rain,this.snowAmount=n.snow,this.stormAmount=n.storm;const i=n.wind,s=this.rainAmount>.015;if(this.rainGroup.visible=s,this.rainLines.material.opacity=ne(this.rainAmount,0,1)*.48,s){const a=Math.floor(this.rainDrops.length*ne(this.rainAmount,0,1));this.rainLines.geometry.setDrawRange(0,a*2);for(let l=0;l<a;l++){const c=this.rainDrops[l];c.y-=c.speed*t,c.x+=c.drift*t+i*t*.8,c.z+=i*t*.25,c.y<c.ground&&this.resetDrop(c),this.positionDrop(c,l,i)}this.rainLines.geometry.attributes.position.needsUpdate=!0}const r=this.snowAmount>.015;if(this.snowGroup.visible=r,this.snowMaterial.opacity=ne(this.snowAmount,0,1)*.85,this.snowMaterial.size=.13+this.snowAmount*.05,r){const a=Math.floor(this.snowFlakes.length*ne(this.snowAmount,0,1));this.snowPoints.geometry.setDrawRange(0,a);for(let l=0;l<a;l++){const c=this.snowFlakes[l];if(c.y-=c.speed*t,c.x+=Math.sin(e*c.sway+c.phase)*t*.22+i*t*.25,c.z+=Math.cos(e*c.sway*.8+c.phase)*t*.15,Math.hypot(c.x,c.z)>13&&(c.x*=.96,c.z*=.96),c.y<.4){const u=this.random()*Mt,d=Math.sqrt(this.random())*13;c.x=Math.cos(u)*d,c.z=Math.sin(u)*d,c.y=12+this.random()*8}this.snowPositions[l*3]=c.x,this.snowPositions[l*3+1]=c.y,this.snowPositions[l*3+2]=c.z}this.snowPoints.geometry.attributes.position.needsUpdate=!0}if(this.flashProgress>=0){this.flashProgress+=t/.7;const a=this.flashProgress,l=Math.max(0,Math.sin(a*Math.PI*4))*Math.max(0,1-a);this.flashLight.intensity=l*7.5;for(const c of this.boltLines)c.material.opacity=Math.max(0,1-a)*(.35+l*.65);a>=1&&(this.flashProgress=-1,this.bolt.visible=!1,this.flashLight.intensity=0)}else this.stormAmount>.35?(this.lightningTimer-=t,this.lightningTimer<=0&&(this.triggerLightning(),this.lightningTimer=4.2+this.random()*7)):this.lightningTimer=3+this.random()*4}reset(){this.flashProgress=-1,this.bolt.visible=!1,this.flashLight.intensity=0,this.rainAmount=0,this.snowAmount=0,this.lightningTimer=5,this.rainGroup.visible=!1,this.snowGroup.visible=!1}}const R2=`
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
`,L2=`
  uniform sampler2D uMap;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * vAlpha;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(vColor * tex.rgb, alpha);
  }
`;class Pu{constructor({scene:t,capacity:e,blending:n,pixelRatio:i,sizeScale:s=1}){this.capacity=e,this.cursor=0,this.sizeScale=s,this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e),this.alphas=new Float32Array(e),this.velocities=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.baseSize=new Float32Array(e),this.gravity=new Float32Array(e),this.drag=new Float32Array(e),this.phase=new Float32Array(e),this.active=new Uint8Array(e);const r=new ae;r.setAttribute("position",new ye(this.positions,3)),r.setAttribute("aColor",new ye(this.colors,3)),r.setAttribute("aSize",new ye(this.sizes,1)),r.setAttribute("aAlpha",new ye(this.alphas,1)),r.setDrawRange(0,e),r.boundingSphere=new Mi(new b(0,4,0),40),this.material=new hn({uniforms:{uMap:{value:po()},uPixelRatio:{value:i}},vertexShader:R2,fragmentShader:L2,transparent:!0,depthWrite:!1,blending:n,toneMapped:!1}),this.geometry=r,this.points=new Oi(r,this.material),this.points.frustumCulled=!1,this.points.renderOrder=6,t.add(this.points)}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}spawn({x:t,y:e,z:n,vx:i=0,vy:s=0,vz:r=0,color:a,size:l=.16,life:c=.9,gravity:h=-1.6,drag:u=1.6,alpha:d=1}){let f=-1;for(let g=0;g<this.capacity;g++){const v=(this.cursor+g)%this.capacity;if(!this.active[v]){f=v;break}}f<0&&(f=this.cursor),this.cursor=(f+1)%this.capacity,this.active[f]=1,this.positions[f*3]=t,this.positions[f*3+1]=e,this.positions[f*3+2]=n,this.velocities[f*3]=i,this.velocities[f*3+1]=s,this.velocities[f*3+2]=r,this.colors[f*3]=a.r,this.colors[f*3+1]=a.g,this.colors[f*3+2]=a.b,this.baseSize[f]=l*this.sizeScale,this.sizes[f]=this.baseSize[f],this.alphas[f]=d,this.life[f]=0,this.maxLife[f]=c,this.gravity[f]=h,this.drag[f]=u,this.phase[f]=Math.random()*Math.PI*2}update(t){let e=!1;for(let n=0;n<this.capacity;n++){if(!this.active[n])continue;e=!0,this.life[n]+=t;const i=this.life[n]/this.maxLife[n];if(i>=1){this.active[n]=0,this.alphas[n]=0,this.sizes[n]=0;continue}const s=Math.exp(-this.drag[n]*t);this.velocities[n*3]*=s,this.velocities[n*3+1]=this.velocities[n*3+1]*s+this.gravity[n]*t,this.velocities[n*3+2]*=s,this.positions[n*3]+=this.velocities[n*3]*t,this.positions[n*3+1]+=this.velocities[n*3+1]*t,this.positions[n*3+2]+=this.velocities[n*3+2]*t;const r=1-ma(ne(i,0,1));this.alphas[n]=r;const a=Math.sin(Math.min(1,i*2.4)*Math.PI*.5);this.sizes[n]=this.baseSize[n]*(.55+a*.75)}e&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aAlpha.needsUpdate=!0)}}class D2{constructor({scene:t,lowPower:e=!1}={}){this.scene=t,this.lowPower=e,this.random=Se(91833);const n=Math.min(window.devicePixelRatio||1,2);this.magic=new Pu({scene:t,capacity:e?180:360,blending:Re,pixelRatio:n,sizeScale:1}),this.soft=new Pu({scene:t,capacity:e?120:220,blending:ui,pixelRatio:n,sizeScale:1}),this.collectBursts=[]}setPixelRatio(t){this.magic.setPixelRatio(t),this.soft.setPixelRatio(t)}burst(t,e="#ffd98f",n=26,i=2.2){const s=new O(e),r=new O;for(let a=0;a<n;a++){const l=this.random()*Math.PI*2,c=this.random()*Math.PI*.62,h=i*(.35+this.random()*.95);r.copy(s).offsetHSL((this.random()-.5)*.07,0,(this.random()-.5)*.12),this.magic.spawn({x:t.x+(this.random()-.5)*.12,y:t.y+(this.random()-.5)*.12,z:t.z+(this.random()-.5)*.12,vx:Math.cos(l)*Math.cos(c)*h,vy:Math.sin(c)*h+.7,vz:Math.sin(l)*Math.cos(c)*h,color:r,size:.15+this.random()*.2,life:.75+this.random()*.9,gravity:-2.1,drag:2.4})}}sparkle(t,e="#eaf6ff",n=8){const i=new O(e);for(let s=0;s<n;s++)this.magic.spawn({x:t.x+(this.random()-.5)*.4,y:t.y+(this.random()-.5)*.4,z:t.z+(this.random()-.5)*.4,vx:(this.random()-.5)*.3,vy:.3+this.random()*.5,vz:(this.random()-.5)*.3,color:i,size:.05+this.random()*.07,life:.6+this.random()*.7,gravity:.2,drag:.6})}plantPuff(t,e="#b99f78",n=14){const i=new O(e),s=new O;for(let r=0;r<n;r++){const a=this.random()*Math.PI*2;s.copy(i).offsetHSL(0,0,(this.random()-.5)*.1),this.soft.spawn({x:t.x+(this.random()-.5)*.18,y:t.y+.04,z:t.z+(this.random()-.5)*.18,vx:Math.cos(a)*(.25+this.random()*.5),vy:.3+this.random()*.55,vz:Math.sin(a)*(.25+this.random()*.5),color:s,size:.1+this.random()*.14,life:.55+this.random()*.5,gravity:-.6,drag:2.6,alpha:.6})}}smokeWisp(t,e="#d8d4ca",n=4){const i=new O(e);for(let s=0;s<n;s++)this.soft.spawn({x:t.x+(this.random()-.5)*.1,y:t.y,z:t.z+(this.random()-.5)*.1,vx:(this.random()-.5)*.08,vy:.24+this.random()*.2,vz:(this.random()-.5)*.08,color:i,size:.18+this.random()*.18,life:1.2+this.random()*.8,gravity:.04,drag:.5,alpha:.22})}fireflyFlourish(t){const e=["#ffd76e","#fff3b8","#ffe6a1"];for(let n=0;n<34;n++){const i=this.random()*Math.PI*2,s=this.random()*3.2;this.magic.spawn({x:t.x+Math.cos(i)*s,y:t.y+.5+this.random()*2.2,z:t.z+Math.sin(i)*s,vx:Math.cos(i)*.2,vy:.35+this.random()*.4,vz:Math.sin(i)*.2,color:new O(e[n%e.length]),size:.07+this.random()*.08,life:2.2+this.random()*1.6,gravity:.02,drag:.25})}}update(t){this.magic.update(t),this.soft.update(t)}}const fl=33;class I2{constructor({engine:t,terrain:e,village:n,collectibles:i,clouds:s,vegetation:r,effects:a,isBlocked:l,onHouseClick:c,onCollect:h,onPlant:u,onBuild:d,onRemove:f,onCloudGrab:g,onTooltip:v,onPointerIdle:p,onHint:m}){fi(this,"handlePointerDown",t=>{if(!this.enabled||this.isBlocked())return;if(t.pointerType==="touch"&&(this.isTouch=!0),this.updatePointer(t),this.engine.introActive){this.engine.skipIntro(),this.suppressClick=!0;return}this.suppressClick=!1,this.pointerDown={x:t.clientX,y:t.clientY,time:performance.now(),id:t.pointerId};const e=this.raycast();e&&e.type==="cloud"&&this.beginCloudDrag(e.cloud,t)});fi(this,"handlePointerMove",t=>{if(!this.enabled||this.isBlocked())return;if(this.updatePointer(t),this.draggedCloud){this.raycaster.setFromCamera(this.pointer,this.engine.camera);const n=new b;if(this.raycaster.ray.intersectPlane(this.dragPlane,n)){n.add(this.dragOffset);const i=Math.hypot(n.x,n.z);i>fl&&(n.x*=fl/i,n.z*=fl/i),this.draggedCloud.position.x=n.x,this.draggedCloud.position.z=n.z}return}if(t.pointerType==="touch"||this.suppressClick)return;const e=performance.now();if(e-this.lastHoverAt<55){this.hoverQueued=!0;return}this.lastHoverAt=e,this.hoverQueued=!1,this.updateHover()});fi(this,"handlePointerUp",t=>{if(!this.enabled){this.pointerDown=null;return}if(this.draggedCloud){const r=this.draggedCloud;r.userData.dragging=!1,this.clouds.nudge(r),this.draggedCloud=null,this.engine.controls.enabled=!0,this.dom.style.cursor="grab",this.suppressClick=!0,this.onHint?.("The cloud drifts where you leave it."),this.updateHover();return}const e=this.pointerDown;if(this.pointerDown=null,!e||this.suppressClick){this.suppressClick=!1;return}const n=Math.hypot(t.clientX-e.x,t.clientY-e.y),i=performance.now()-e.time;if(n>8||i>620||this.isBlocked())return;this.updatePointer(t);const s=this.raycast();if(s)if(s.type==="collectible"){const r=this.collectibles.byId[s.id];r&&!r.found&&(this.collectibles.setHovered(null),this.onCollect&&this.onCollect(s.id))}else if(s.type==="house"){const r=this.village.getHouse(s.id);if(!r)return;this.tool==="remove"?(this.village.removeHouse(s.id),this.effects.plantPuff(s.point.clone(),"#d8c7a6",24),this.onRemove({kind:"house",house:r}),this.hovered=null,this.hideRemoveRing(),this.updateHover()):this.onHouseClick&&this.onHouseClick(r)}else s.type==="cloud"?(this.clouds.nudge(s.cloud),this.updateHover()):s.type==="ground"&&(this.tool==="remove"?this.removeAt(s.point):this.tool==="house"?this.buildHouseAt(s.point):(this.tool==="tree"||this.tool==="flower"||this.tool==="grass")&&this.plantAt(s.point))});fi(this,"handlePointerCancel",()=>{this.pointerDown=null,this.draggedCloud&&(this.draggedCloud.userData.dragging=!1,this.draggedCloud=null,this.engine.controls.enabled=!0),this.hideHover()});fi(this,"handlePointerLeave",()=>{this.draggedCloud||this.hideHover()});this.engine=t,this.terrain=e,this.village=n,this.collectibles=i,this.clouds=s,this.vegetation=r,this.effects=a,this.isBlocked=l||(()=>!1),this.onHouseClick=c,this.onCollect=h,this.onPlant=u,this.onBuild=d||(()=>{}),this.onRemove=f||(()=>{}),this.onCloudGrab=g,this.onTooltip=v||(()=>{}),this.onPointerIdle=p||(()=>{}),this.onHint=m||(()=>{}),this.raycaster=new wd,this.raycaster.far=220,this.pointer=new ft(0,0),this.hasPointer=!1,this.isTouch=!1,this.pointerDown=null,this.draggedCloud=null,this.dragOffset=new b,this.dragPlane=new Di,this.dragPlanePoint=new b,this.suppressClick=!1,this.tool="explore",this.hovered=null,this.lastHoverAt=0,this.hoverQueued=!1,this.hintCooldown=0,this.enabled=!0,this.dom=t.renderer.domElement,this.removeRing=new U(new _i(.92,1,48),new Me({color:"#ffb09a",transparent:!0,opacity:.9,side:le,depthWrite:!1})),this.removeRing.rotation.x=-Math.PI/2,this.removeRing.visible=!1,this.removeRing.renderOrder=8,this.removeRingRadius=.7,t.scene.add(this.removeRing),this.bind()}bind(){this.dom.addEventListener("pointerdown",this.handlePointerDown,{passive:!0}),this.dom.addEventListener("pointermove",this.handlePointerMove,{passive:!0}),this.dom.addEventListener("pointerup",this.handlePointerUp,{passive:!0}),this.dom.addEventListener("pointercancel",this.handlePointerCancel,{passive:!0}),this.dom.addEventListener("pointerleave",this.handlePointerLeave,{passive:!0}),this.dom.addEventListener("contextmenu",t=>t.preventDefault())}setEnabled(t){this.enabled=t,t||(this.hideHover(),this.dom.style.cursor="default")}setTool(t){this.tool=t,this.vegetation.hideGhosts(),this.village.hideHouseGhost(),this.hideRemoveRing(),this.hovered&&this.hovered.type==="ground"&&this.updateGhost(this.hovered.point,!0),this.dom.style.cursor=t==="explore"?"grab":t==="remove"?"default":"crosshair"}updatePointer(t){const e=this.dom.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.screenX=t.clientX,this.screenY=t.clientY}raycast(){this.raycaster.setFromCamera(this.pointer,this.engine.camera),this.raycaster.ray;const t=[],e=this.raycaster.intersectObjects(this.collectibles.raycastMeshes,!1);e.length&&t.push({type:"collectible",distance:e[0].distance,hit:e[0]});const n=this.raycaster.intersectObjects(this.village.interactiveMeshes,!1);n.length&&t.push({type:"house",distance:n[0].distance,hit:n[0]});const i=this.raycaster.intersectObjects(this.clouds.raycastMeshes,!1);i.length&&t.push({type:"cloud",distance:i[0].distance,hit:i[0]});const s=this.raycaster.intersectObject(this.terrain.mesh,!1);if(s.length&&t.push({type:"ground",distance:s[0].distance,hit:s[0]}),!t.length)return null;t.sort((a,l)=>a.distance-l.distance);const r=t[0];if(r.type==="collectible"){let l=r.hit.object;for(;l&&!l.userData.collectibleId;)l=l.parent;return l?{type:"collectible",id:l.userData.collectibleId,point:r.hit.point.clone(),distance:r.distance}:null}if(r.type==="house"){let l=r.hit.object;for(;l&&!l.userData.houseId;)l=l.parent;return l?{type:"house",id:l.userData.houseId,point:r.hit.point.clone(),distance:r.distance}:null}if(r.type==="cloud"){const a=r.hit.object;return{type:"cloud",object:a,cloud:a.userData.cloud,point:r.hit.point.clone(),distance:r.distance}}return{type:"ground",point:r.hit.point.clone(),distance:r.distance,object:r.hit.object}}beginCloudDrag(t,e){this.draggedCloud=t,this.engine.controls.enabled=!1,t.userData.dragging=!0,this.dom.style.cursor="grabbing",this.onTooltip(null),this.dragPlane.setFromNormalAndCoplanarPoint(new b(0,1,0),t.position),this.raycaster.setFromCamera(this.pointer,this.engine.camera);const n=new b;this.raycaster.ray.intersectPlane(this.dragPlane,n)?this.dragOffset.copy(t.position).sub(n):this.dragOffset.set(0,0,0);try{this.dom.setPointerCapture(e.pointerId)}catch{}this.onCloudGrab&&this.onCloudGrab(t)}updateHover(){const t=this.raycast();if(!t){this.hideHover();return}if(this.hovered&&t.type!=="ground"&&this.hovered.type===t.type&&this.hovered.id===t.id&&this.hovered.object===t.object){this.hovered.point.copy(t.point);return}if(this.hideHover(),t.type==="house"){const e=this.village.getHouse(t.id);if(!e)return;this.hovered=t,this.tool==="remove"?(this.village.setHoveredHouse(null),this.showRemoveRing(e.x,e.z,1.18,e.halo.position.y),this.dom.style.cursor="pointer",this.onTooltip({title:`Remove ${e.name}`,subtitle:"Click to clear this house",x:this.screenX,y:this.screenY,kind:"remove",valid:!1})):(this.village.setHoveredHouse(t.id),this.dom.style.cursor="pointer",this.onTooltip({title:e.name,subtitle:"Click to step inside",x:this.screenX,y:this.screenY,kind:"house"}))}else if(t.type==="collectible"){const e=this.collectibles.byId[t.id];if(!e||e.found)return;this.collectibles.setHovered(t.id),this.hovered=t,this.dom.style.cursor="pointer",this.onTooltip({title:e.name,subtitle:"Click to collect",x:this.screenX,y:this.screenY,kind:"relic"})}else if(t.type==="cloud")this.hovered=t,this.dom.style.cursor="grab",this.onTooltip({title:"A wandering cloud",subtitle:"Drag to move it",x:this.screenX,y:this.screenY,kind:"cloud"});else if(t.type==="ground"){this.hovered=t,this.updateGhost(t.point,!1);const e=t.point.x,n=t.point.z;if(this.tool==="house"){const i=this.canBuildHouse(t.point),s=this.village.getNextHouseType(),r=s==="round"?"a round house":s==="tower"?"a little tower":"a cottage";this.dom.style.cursor=i?"crosshair":"not-allowed",this.onTooltip({title:i?`Raise ${r}`:"Not here",subtitle:i?"Click to build · the next house changes style":"Too steep, too close, or in the water",x:this.screenX,y:this.screenY,kind:"ground",valid:i})}else if(this.tool==="grass"){const i=this.vegetation.canPlant("grass",e,n);this.dom.style.cursor=i?"crosshair":"not-allowed",this.onTooltip({title:i?"Plant a tuft of grass":"Not here",subtitle:i?"Click to grow":"Too steep or already taken",x:this.screenX,y:this.screenY,kind:"ground",valid:i})}else if(this.tool==="remove"){const i=this.vegetation.findRemovable(e,n,.68);if(i){const s=i.kind==="tree"?.62:.3;this.showRemoveRing(i.x,i.z,s,t.point.y+.035),this.dom.style.cursor="pointer",this.onTooltip({title:`Remove ${this.removeLabel(i)}`,subtitle:"Click to clear it away",x:this.screenX,y:this.screenY,kind:"remove",valid:!1})}else this.hideRemoveRing(),this.dom.style.cursor="not-allowed",this.onTooltip({title:"Nothing to remove here",subtitle:"Houses, trees, flowers and grass can be cleared",x:this.screenX,y:this.screenY,kind:"remove",valid:!1})}else if(this.tool==="tree"||this.tool==="flower"){const i=this.tool,s=this.vegetation.canPlant(i,e,n);this.dom.style.cursor=s?"crosshair":"not-allowed",this.onTooltip({title:s?this.tool==="tree"?"Plant a tree here":"Plant wildflowers here":"Not here",subtitle:s?"Click to grow":"Too steep or already taken",x:this.screenX,y:this.screenY,kind:"ground",valid:s})}}}canBuildHouse(t){return this.village.canPlaceHouse(t.x,t.z)&&this.vegetation.isClearForHouse(t.x,t.z)}removeLabel(t){return t.kind==="tree"?"this tree":t.kind==="grass"?"this grass":"these wildflowers"}showRemoveRing(t,e,n,i){this.removeRing&&(this.removeRingRadius=n,this.removeRing.position.set(t,i,e),this.removeRing.scale.setScalar(n),this.removeRing.visible=!0)}hideRemoveRing(){this.removeRing&&(this.removeRing.visible=!1)}updateGhost(t,e){if(this.tool==="explore"||this.tool==="remove"){this.vegetation.hideGhosts(),this.village.hideHouseGhost();return}if(this.tool==="house"){this.vegetation.hideGhosts();const s=this.canBuildHouse(t);this.village.showHouseGhost(this.village.getNextHouseType(),t.x,t.z,s),e&&!s&&this.onHint?.("A house needs a flat, open patch of meadow.");return}this.village.hideHouseGhost();const n=this.tool==="tree"?"tree":this.tool==="grass"?"grass":"flower",i=this.vegetation.canPlant(n,t.x,t.z);if(this.vegetation.showGhost(n,t.x,t.z,i),e&&!i){const s={tree:"A tree needs flatter, open ground.",grass:"Grass needs a little open ground.",flower:"Wildflowers need a little open ground."};this.onHint?.(s[n])}}hideHover(){this.hovered=null,this.hoverQueued=!1,this.village.setHoveredHouse(null),this.collectibles.setHovered(null),this.vegetation.hideGhosts(),this.village.hideHouseGhost(),this.hideRemoveRing(),this.draggedCloud||(this.dom.style.cursor=this.tool==="explore"||this.tool==="remove"?"default":"crosshair"),this.onTooltip(null)}plantAt(t){let e="flower";this.tool==="tree"?e="tree":this.tool==="grass"?e="grass":this.tool==="flower"&&(e="flower");const n=this.vegetation.plant(e,t.x,t.z);if(n.ok)e==="grass"?this.effects.plantPuff(t,"#9fc46a",9):this.effects.plantPuff(t,e==="tree"?"#8a6a49":"#b9a179",e==="tree"?20:10),e==="tree"&&this.effects.sparkle(new b(t.x,t.y+.4,t.z),"#d9f2b0",10),this.onPlant&&this.onPlant(e,t),this.tool!=="explore"&&this.updateHover();else if(n.reason==="cap"){const i={tree:"The island has as many trees as it can hold.",grass:"The meadow is already deep enough in grass here.",flower:"This meadow is already full of flowers."};this.onHint?.(i[e]||"The island is full here.")}else this.tool!=="explore"&&this.onHint?.("That spot is too steep or already taken.")}buildHouseAt(t){const e=this.village.addHouse(t.x,t.z);e.ok?(this.effects.plantPuff(t.clone(),"#d8c6a2",26),this.effects.sparkle(new b(t.x,t.y+.8,t.z),"#ffe6b0",14),this.onBuild("house",e.house),this.hovered=null,this.updateHover()):e.reason==="cap"?this.onHint?.("The village has no room for another house."):this.onHint?.("A house needs a flatter, more open patch of meadow.")}removeAt(t){const e=this.vegetation.findRemovable(t.x,t.z,.72);if(!e){this.onHint?.("Nothing to clear here.");return}const n=this.vegetation.removeTarget(e);n&&(this.effects.plantPuff(t.clone(),"#cbb894",n.kind==="tree"?22:12),this.onRemove(n),this.hovered=null,this.updateHover())}update(t){if(this.hintCooldown=Math.max(0,this.hintCooldown-t),this.hoverQueued&&this.enabled&&!this.isBlocked()&&performance.now()-this.lastHoverAt>=55&&(this.hoverQueued=!1,this.lastHoverAt=performance.now(),this.updateHover()),this.removeRing&&this.removeRing.visible){const e=1+Math.sin(performance.now()*.005)*.055;this.removeRing.scale.setScalar(this.removeRingRadius*e),this.removeRing.material.opacity=.7+Math.sin(performance.now()*.005)*.16}}dispose(){this.dom.removeEventListener("pointerdown",this.handlePointerDown),this.dom.removeEventListener("pointermove",this.handlePointerMove),this.dom.removeEventListener("pointerup",this.handlePointerUp),this.dom.removeEventListener("pointercancel",this.handlePointerCancel),this.dom.removeEventListener("pointerleave",this.handlePointerLeave)}}const U2={acorn:"❖",star:"✦",moonstone:"◐",bell:"♢",mushroom:"❧"};class z2{constructor({onTool:t,onWeather:e,onTime:n,onAuto:i,onReset:s,onInteriorClose:r}={}){this.onTool=t||(()=>{}),this.onWeather=e||(()=>{}),this.onTime=n||(()=>{}),this.onAuto=i||(()=>{}),this.onReset=s||(()=>{}),this.onInteriorClose=r||(()=>{}),this.weather="sunny",this.tool="explore",this.auto=!0,this.scrubbing=!1,this.lastClock="",this.lastLabel="",this.lastSlider=-1,this.clockTimer=0,this.interiorActions=[],this.interiorActionHandler=null,this.toasts=[],this.relicItems=[],this.foundIds=new Set,this.helpOpen=!1,this.cacheElements(),this.bind()}cacheElements(){const t=e=>document.getElementById(e);this.root=document.getElementById("app"),this.loading=t("loading"),this.loadingFill=t("loading-fill"),this.clockEl=t("clock"),this.timeLabelEl=t("time-label"),this.timeRange=t("time-range"),this.autoBtn=t("auto-btn"),this.autoLabel=t("auto-label"),this.weatherBlurb=t("weather-blurb"),this.weatherButtons=Array.from(document.querySelectorAll(".weather-btn")),this.toolButtons=Array.from(document.querySelectorAll(".tool-btn")),this.hintEl=t("hint"),this.tooltipEl=t("tooltip"),this.toastStack=t("toast-stack"),this.relicsBtn=t("relics-btn"),this.relicsCountEl=t("relic-count"),this.relicsPanel=t("relics-panel"),this.relicsCloseBtn=t("relics-close"),this.relicList=t("relic-list"),this.panelScrim=t("panel-scrim"),this.resetBtn=t("reset-btn"),this.helpBtn=t("help-btn"),this.helpModal=t("help-modal"),this.interiorModal=t("interior-modal"),this.interiorTitle=t("interior-title"),this.interiorSubtitle=t("interior-subtitle"),this.interiorKicker=t("interior-kicker"),this.interiorHint=t("interior-hint"),this.interiorActions=t("interior-actions"),this.interiorClose=t("interior-close"),this.interiorStage=document.querySelector(".interior-stage"),this.interiorTooltip=t("interior-tooltip"),this.interiorLoading=t("interior-loading")}bind(){this.weatherButtons.forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.weather;e!==this.weather&&(this.setWeather(e),this.onWeather(e))})}),this.toolButtons.forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.tool;this.setTool(e),this.onTool(e)})}),this.autoBtn.addEventListener("click",()=>{this.onAuto(!this.auto)}),this.timeRange.addEventListener("pointerdown",()=>{this.scrubbing=!0}),window.addEventListener("pointerup",()=>{this.scrubbing=!1}),this.timeRange.addEventListener("input",()=>{const t=Number(this.timeRange.value);this.onTime(t)}),this.resetBtn.addEventListener("click",()=>{this.onReset()}),this.relicsBtn.addEventListener("click",()=>this.toggleRelics()),this.relicsCloseBtn.addEventListener("click",()=>this.closeRelics()),this.panelScrim.addEventListener("click",()=>this.closeRelics()),this.interiorClose.addEventListener("click",()=>this.onInteriorClose()),this.interiorModal.querySelector(".interior-backdrop").addEventListener("click",()=>this.onInteriorClose()),this.helpBtn.addEventListener("click",()=>this.toggleHelp()),this.helpModal.addEventListener("click",t=>{(t.target===this.helpModal||t.target.closest("[data-close-help]"))&&this.toggleHelp(!1)}),window.addEventListener("keydown",t=>{t.key==="Escape"&&(this.interiorModal.hidden?this.helpOpen?this.toggleHelp(!1):this.relicsPanel.classList.contains("open")&&this.closeRelics():this.onInteriorClose())})}setWeather(t){this.weather=t;for(const e of this.weatherButtons){const n=e.dataset.weather===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",String(n))}this.weatherBlurb&&ra[t]&&(this.weatherBlurb.textContent=ra[t].blurb,this.weatherBlurb.classList.remove("pop"),this.weatherBlurb.offsetWidth,this.weatherBlurb.classList.add("pop"))}setTool(t){this.tool=t;for(const n of this.toolButtons){const i=n.dataset.tool===t;n.classList.toggle("active",i),n.setAttribute("aria-pressed",String(i))}const e={explore:"Drag to orbit · scroll to zoom · click a cottage to step inside",tree:"Click open grass to plant a tree · click a house to step inside",grass:"Click the meadow to grow tufts of grass",flower:"Click the meadow to scatter wildflowers · click a house to step inside",house:"Click a flat, open patch to raise a house · the style changes with each build",remove:"Click a house, tree, flower or tuft of grass to clear it away"};this.setHint(e[t]||e.explore)}setHint(t){this.hintEl&&(this.hintEl.textContent=t,this.hintEl.classList.remove("flash"),this.hintEl.offsetWidth,this.hintEl.classList.add("flash"))}setAuto(t){this.auto=t,this.autoBtn.classList.toggle("on",t),this.autoBtn.setAttribute("aria-pressed",String(t)),this.autoLabel.textContent=t?"Cycle: on":"Cycle: paused"}update(t){if(!t)return;this.clockTimer+=1;const e=performance.now();if(this.lastUiUpdate||(this.lastUiUpdate=0),e-this.lastUiUpdate<90)return;this.lastUiUpdate=e;const n=t.time,i=Math.floor(n),s=Math.floor((n-i)*60),r=`${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`;r!==this.lastClock&&(this.lastClock=r,this.clockEl.textContent=r);const a=this.stateLabel(n);a!==this.lastLabel&&(this.lastLabel=a,this.timeLabelEl.textContent=a),!this.scrubbing&&Math.abs(this.timeRange.value-n)>.02&&(this.timeRange.value=String(n)),t.mode&&t.mode!==this.weather&&this.setWeather(t.mode)}stateLabel(t){return t<5.2?"Deep night":t<6.6?"Dawn":t<10.4?"Morning":t<15.7?"Afternoon":t<17.8?"Golden hour":t<19.25?"Sunset":t<20.9?"Dusk":"Starry night"}setLoadingProgress(t){this.loadingFill&&(this.loadingFill.style.width=`${ne(t,0,1)*100}%`)}hideLoading(){this.loading&&(this.loading.classList.add("done"),window.setTimeout(()=>{this.loading&&(this.loading.hidden=!0)},1100))}showTooltip(t){if(!t){this.tooltipEl.hidden=!0,this.tooltipEl.classList.remove("visible");return}this.tooltipEl.hidden=!1,this.tooltipEl.innerHTML=`
      <span class="tt-title">${t.title}</span>
      <span class="tt-sub">${t.subtitle||""}</span>
    `,this.tooltipEl.dataset.kind=t.kind||"",t.valid===!1?this.tooltipEl.dataset.valid="false":delete this.tooltipEl.dataset.valid;const e=16;this.tooltipEl.style.left="0px",this.tooltipEl.style.top="0px";const n=this.tooltipEl.getBoundingClientRect();let i=t.x+18,s=t.y+20;i+n.width+e>window.innerWidth&&(i=t.x-n.width-18),s+n.height+e>window.innerHeight&&(s=t.y-n.height-16),this.tooltipEl.style.transform=`translate3d(${Math.round(i)}px, ${Math.round(s)}px, 0)`,this.tooltipEl.classList.add("visible")}hideTooltip(){this.tooltipEl.hidden=!0,this.tooltipEl.classList.remove("visible")}toast(t,{kind:e="default",icon:n="",duration:i=3800}={}){if(!this.toastStack)return;const s=document.createElement("div");for(s.className=`toast toast-${e}`,s.innerHTML=`${n?`<span class="toast-icon">${n}</span>`:""}<span>${t}</span>`,this.toastStack.appendChild(s);this.toastStack.children.length>3;)this.toastStack.removeChild(this.toastStack.firstChild);requestAnimationFrame(()=>s.classList.add("show"));const r=window.setTimeout(()=>{s.classList.remove("show"),window.setTimeout(()=>s.remove(),420)},i);this.toasts.push({el:s,timer:r})}setRelicItems(t){this.relicItems=t,this.relicList.innerHTML="";for(const e of t){const n=document.createElement("li");n.className="relic-item",n.dataset.id=e.id,n.innerHTML=`
        <div class="relic-glyph" style="--relic:${e.color}">${U2[e.icon]||"✦"}</div>
        <div class="relic-copy">
          <div class="relic-name">???</div>
          <p class="relic-text">${e.clue}</p>
        </div>
        <span class="relic-check" aria-hidden="true">✓</span>
      `,this.relicList.appendChild(n)}this.updateRelicCount()}setRelicFound(t){const e=this.relicItems.find(i=>i.id===t),n=this.relicList.querySelector(`[data-id="${t}"]`);!e||!n||(this.foundIds.add(t),n.classList.add("found"),n.querySelector(".relic-name").textContent=e.name,n.querySelector(".relic-text").textContent=e.found,this.updateRelicCount())}resetRelics(){this.foundIds.clear();const t=this.relicItems;this.setRelicItems(t)}updateRelicCount(){const t=this.relicItems.length||5,e=this.foundIds.size;this.relicsCountEl.textContent=`${e}/${t}`,this.relicsBtn.classList.toggle("complete",e===t)}toggleRelics(t){const e=t===void 0?!this.relicsPanel.classList.contains("open"):t;this.relicsPanel.classList.toggle("open",e),this.panelScrim.hidden=!e,this.relicsBtn.setAttribute("aria-expanded",String(e)),this.relicsPanel.setAttribute("aria-hidden",String(!e))}closeRelics(){this.toggleRelics(!1)}toggleHelp(t){const e=t===void 0?this.helpModal.hidden:t;this.helpOpen=e,this.helpModal.hidden=!e,document.body.classList.toggle("help-open",e)}openInterior(t,{kicker:e="Inside the village",hint:n=""}={}){this.interiorTitle.textContent=t.name,this.interiorSubtitle.textContent=t.subtitle||"",this.interiorKicker.textContent=e,this.interiorHint.textContent=n,this.interiorTooltip.hidden=!0,this.interiorModal.hidden=!1,this.interiorModal.classList.remove("ready"),this.interiorLoading.hidden=!1,requestAnimationFrame(()=>{this.interiorModal.classList.add("open")}),document.body.classList.add("interior-open"),this.closeRelics()}setInteriorReady(){this.interiorModal.classList.add("ready"),this.interiorLoading.hidden=!0}setInteriorKicker(t){this.interiorKicker.textContent=t}closeInterior(){this.interiorModal.classList.remove("open"),document.body.classList.remove("interior-open"),this.interiorTooltip.hidden=!0,window.setTimeout(()=>{this.interiorModal.hidden=!0,this.interiorModal.classList.remove("ready")},340)}setInteriorActions(t,e){this.interiorActions.innerHTML="",this.interiorActionHandler=e;for(const n of t){const i=document.createElement("button");i.className="interior-action",i.type="button",i.textContent=n.label,i.addEventListener("click",()=>{this.interiorActionHandler&&this.interiorActionHandler(n.id)}),this.interiorActions.appendChild(i)}}showInteriorTooltip(t){if(!t){this.interiorTooltip.hidden=!0,this.interiorTooltip.classList.remove("visible");return}this.interiorTooltip.hidden=!1,this.interiorTooltip.innerHTML=`<strong>${t.title}</strong><span>${t.subtitle||""}</span>`;const e=this.interiorStage.getBoundingClientRect(),n=t.x-e.left,i=t.y-e.top,s=this.interiorTooltip.getBoundingClientRect();let r=n+16,a=i-s.height-10;r+s.width+16>e.width&&(r=n-s.width-16),a<12&&(a=i+18),this.interiorTooltip.style.left=`${Math.round(r)}px`,this.interiorTooltip.style.top=`${Math.round(a)}px`,this.interiorTooltip.classList.add("visible")}setInteriorHint(t){this.interiorHint.textContent=t,this.interiorHint.classList.remove("pulse"),this.interiorHint.offsetWidth,this.interiorHint.classList.add("pulse")}}function Bi(o,t){const e=document.createElement("canvas");return e.width=o,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function Hi(o,{repeatX:t=1,repeatY:e=1,filter:n=!0}={}){const i=new hs(o);return i.colorSpace=je,i.wrapS=xo,i.wrapT=xo,i.repeat.set(t,e),n&&(i.minFilter=ns,i.magFilter=li),i.anisotropy=4,i}const pl=new Map;function Gi(o,t){return pl.has(o)||pl.set(o,t()),pl.get(o)}function la(){return Gi("floor",()=>{const{canvas:o,ctx:t}=Bi(512,512);t.fillStyle="#8a5f3a",t.fillRect(0,0,512,512);const e=512/8;for(let n=0;n<8;n++){const i=n*e,s=.82+Math.abs(Math.sin(n*12.9898)*.25);t.fillStyle=`rgb(${Math.round(138*s)}, ${Math.round(95*s)}, ${Math.round(58*s)})`,t.fillRect(0,i+2,512,e-4),t.fillStyle="rgba(49, 31, 19, 0.55)",t.fillRect(0,i,512,3),t.fillRect(0,i+e-1.5,512,1.5);const r=n%2?150:340;t.fillRect(r,i,2.5,e),t.fillRect((r+256)%512,i,1.5,e),t.strokeStyle="rgba(68, 44, 26, 0.24)",t.lineWidth=1;for(let a=0;a<15;a++){const l=i+7+(a*37+n*53)%(e-14);t.beginPath(),t.moveTo(0,l);for(let c=0;c<=512;c+=32)t.lineTo(c,l+Math.sin((c+a*31)*.03)*1.7);t.stroke()}for(let a=0;a<2;a++){const l=(n*191+a*233)%480+16,c=i+e*.45+a*12;t.strokeStyle="rgba(58, 36, 21, 0.35)",t.beginPath(),t.ellipse(l,c,11,4.5,.2,0,Math.PI*2),t.stroke()}}for(let n=0;n<1600;n++){const i=Math.random()*512,s=Math.random()*512;t.strokeStyle=Math.random()>.5?`rgba(238, 194, 141, ${.02+Math.random()*.06})`:`rgba(50, 30, 16, ${.02+Math.random()*.07})`,t.lineWidth=.6+Math.random()*2.2,t.beginPath();const r=8+Math.random()*34;t.moveTo(i,s),t.quadraticCurveTo(i+r*.5,s+(Math.random()-.5)*2.4,i+r,s+(Math.random()-.5)*1.6),t.stroke()}return Hi(o,{repeatX:2.2,repeatY:2.2})})}function dc(){return Gi("wall",()=>{const{canvas:o,ctx:t}=Bi(512,512);t.fillStyle="#e8dcc4",t.fillRect(0,0,512,512);for(let e=0;e<2600;e++){const n=Math.random()*512,i=Math.random()*512,s=Math.random()*.05;t.fillStyle=Math.random()>.5?`rgba(255,248,228,${s})`:`rgba(120,96,66,${s})`,t.fillRect(n,i,2+Math.random()*3,2+Math.random()*3)}t.strokeStyle="rgba(154, 126, 88, 0.12)";for(let e=0;e<8;e++)t.beginPath(),t.moveTo(0,e*64+Math.random()*20),t.bezierCurveTo(160,e*64+30,330,e*64-20,512,e*64+12),t.stroke();return Hi(o,{repeatX:2,repeatY:1.4})})}function ca(){return Gi("stoneWall",()=>{const{canvas:o,ctx:t}=Bi(512,512);t.fillStyle="#6f716c",t.fillRect(0,0,512,512);const e=7,n=512/e;for(let i=0;i<e;i++){let s=i%2?-40:0;for(;s<512;){const r=55+Math.random()*55,a=.72+Math.random()*.34;t.fillStyle=`rgb(${Math.round(116*a)}, ${Math.round(116*a)}, ${Math.round(107*a)})`,t.beginPath();const l=i*n+4,c=n-8;t.roundRect(s+3,l,r-6,c,8),t.fill(),t.strokeStyle="rgba(48, 47, 42, 0.5)",t.lineWidth=2,t.stroke(),t.strokeStyle="rgba(224, 216, 197, 0.1)",t.beginPath(),t.moveTo(s+10,l+8),t.lineTo(s+r-14,l+6),t.stroke(),s+=r}}return Hi(o,{repeatX:1.8,repeatY:1.2})})}function bo(o="#974d3d"){return Gi(`rug-${o}`,()=>{const{canvas:t,ctx:e}=Bi(512,512);e.fillStyle=o,e.fillRect(0,0,512,512),e.strokeStyle="#e6c98c",e.lineWidth=12,e.strokeRect(16,16,480,480),e.strokeStyle="rgba(48, 26, 26, 0.65)",e.lineWidth=4,e.strokeRect(32,32,448,448),e.strokeStyle="rgba(237, 210, 154, 0.85)",e.lineWidth=3,e.strokeRect(44,44,424,424),e.fillStyle="rgba(240, 218, 170, 0.8)";for(let n=0;n<24;n++){const i=n/24*Math.PI*2,s=256+Math.cos(i)*220,r=256+Math.sin(i)*220;e.save(),e.translate(s,r),e.rotate(i),e.beginPath(),e.moveTo(0,-9),e.lineTo(7,0),e.lineTo(0,9),e.lineTo(-7,0),e.closePath(),e.fill(),e.restore()}e.strokeStyle="rgba(240, 218, 170, 0.7)",e.lineWidth=5,e.beginPath(),e.arc(256,256,120,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(256,256,54,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(72, 38, 34, 0.65)";for(let n=0;n<8;n++){const i=n/8*Math.PI*2+.3;e.beginPath(),e.ellipse(256+Math.cos(i)*84,256+Math.sin(i)*84,13,6,i,0,Math.PI*2),e.fill()}e.fillStyle="rgba(243, 221, 173, 0.9)",e.beginPath();for(let n=0;n<10;n++){const i=n/10*Math.PI*2-Math.PI/2,s=n%2===0?44:18,r=256+Math.cos(i)*s,a=256+Math.sin(i)*s;n===0?e.moveTo(r,a):e.lineTo(r,a)}e.closePath(),e.fill();for(let n=0;n<500;n++)e.fillStyle=`rgba(30, 18, 15, ${Math.random()*.08})`,e.fillRect(Math.random()*512,Math.random()*512,2,2);for(let n=0;n<512;n+=4)e.strokeStyle=n%8===0?"rgba(255, 240, 212, 0.045)":"rgba(32, 18, 14, 0.05)",e.lineWidth=1,e.beginPath(),e.moveTo(0,n),e.lineTo(512,n+Math.sin(n*.3)*1.2),e.stroke();for(let n=0;n<512;n+=5)e.strokeStyle="rgba(28, 16, 12, 0.035)",e.lineWidth=1,e.beginPath(),e.moveTo(n,0),e.lineTo(n+Math.sin(n*.2)*1.4,512),e.stroke();for(let n=0;n<1800;n++){const i=Math.random()*512,s=Math.random()*512;e.strokeStyle=Math.random()>.5?`rgba(255, 235, 196, ${.04+Math.random()*.1})`:`rgba(40, 22, 18, ${.04+Math.random()*.1})`,e.lineWidth=.7+Math.random()*1.2;const r=2+Math.random()*7;e.beginPath(),e.moveTo(i,s),e.lineTo(i+(Math.random()-.5)*2,s+r),e.stroke()}return Hi(t)})}function Ru(){return Gi("quilt",()=>{const{canvas:o,ctx:t}=Bi(512,512),e=["#a85c50","#d8b071","#7e9c7b","#d9d2b8","#8a6d9b","#c38763"],n=4,i=4,s=512/n;for(let r=0;r<i;r++)for(let a=0;a<n;a++){const l=e[(r*n+a+r)%e.length];t.fillStyle=l,t.fillRect(a*s,r*s,s,s),t.strokeStyle="rgba(246, 236, 208, 0.6)",t.lineWidth=3,t.setLineDash([7,7]),t.strokeRect(a*s+8,r*s+8,s-16,s-16),t.setLineDash([]),t.fillStyle="rgba(255, 246, 220, 0.45)";for(let c=0;c<5;c++){const h=a*s+20+Math.random()*(s-40),u=r*s+20+Math.random()*(s-40);t.beginPath(),t.arc(h,u,2.2,0,Math.PI*2),t.fill()}}t.strokeStyle="rgba(70, 44, 34, 0.25)";for(let r=0;r<60;r++)t.beginPath(),t.moveTo(Math.random()*512,Math.random()*512),t.lineTo(Math.random()*512,Math.random()*512),t.stroke();for(let r=0;r<512;r+=3)t.strokeStyle=r%6===0?"rgba(255, 249, 228, 0.06)":"rgba(52, 34, 26, 0.045)",t.lineWidth=.8,t.beginPath(),t.moveTo(0,r),t.lineTo(512,r+Math.sin(r*.18)*.8),t.stroke();for(let r=0;r<512;r+=3)t.strokeStyle="rgba(46, 30, 24, 0.035)",t.lineWidth=.7,t.beginPath(),t.moveTo(r,0),t.lineTo(r+Math.sin(r*.21)*.6,512),t.stroke();for(let r=0;r<700;r++){const a=Math.random()*512,l=Math.random()*512;t.fillStyle=Math.random()>.5?"rgba(255, 248, 226, 0.1)":"rgba(54, 36, 28, 0.08)",t.fillRect(a,l,1+Math.random()*2,1+Math.random()*2)}return Hi(o)})}function F2(){return Gi("starChart",()=>{const{canvas:o,ctx:t}=Bi(512,512),e=t.createRadialGradient(256,256,20,256,256,320);e.addColorStop(0,"#223452"),e.addColorStop(1,"#101a2e"),t.fillStyle=e,t.fillRect(0,0,512,512),t.strokeStyle="rgba(154, 188, 218, 0.14)",t.lineWidth=1;for(let s=0;s<12;s++)t.beginPath(),t.arc(256,256,30+s*19,0,Math.PI*2),t.stroke();const n=[];for(let s=0;s<70;s++)n.push({x:20+Math.random()*472,y:20+Math.random()*472,r:Math.random()*1.8+.5});const i=[[0,12,24,35,41],[3,9,17,28,33],[50,58,63,59,47]];t.strokeStyle="rgba(214, 229, 255, 0.4)";for(const s of i)t.beginPath(),s.forEach((r,a)=>{const l=n[r];a===0?t.moveTo(l.x,l.y):t.lineTo(l.x,l.y)}),t.stroke();for(const s of n)t.fillStyle="rgba(240, 246, 255, 0.9)",t.beginPath(),t.arc(s.x,s.y,s.r,0,Math.PI*2),t.fill(),t.fillStyle="rgba(160, 200, 255, 0.22)",t.beginPath(),t.arc(s.x,s.y,s.r*3.2,0,Math.PI*2),t.fill();return t.strokeStyle="rgba(188, 209, 238, 0.35)",t.lineWidth=1,t.strokeRect(14,14,484,484),t.fillStyle="rgba(219, 230, 246, 0.65)",t.font="italic 16px Georgia",t.fillText("a chart of small heavens",30,490),Hi(o)})}function Pd(){return Gi("painting",()=>{const{canvas:o,ctx:t}=Bi(320,240),e=t.createLinearGradient(0,0,0,240);e.addColorStop(0,"#9dbfd3"),e.addColorStop(.6,"#f2d3a1"),e.addColorStop(1,"#b6945d"),t.fillStyle=e,t.fillRect(0,0,320,240),t.fillStyle="#e8c386",t.beginPath(),t.arc(240,70,28,0,Math.PI*2),t.fill();const n=[["#6d835a",130],["#566c49",155],["#3f5236",180]];for(const[i,s]of n)t.fillStyle=i,t.beginPath(),t.moveTo(0,240),t.lineTo(0,s),t.quadraticCurveTo(70,s-30,150,s+4),t.quadraticCurveTo(235,s+35,320,s-8),t.lineTo(320,240),t.closePath(),t.fill();t.fillStyle="#3b4a31",t.beginPath(),t.arc(98,145,34,0,Math.PI*2),t.fill(),t.fillRect(95,155,6,34),t.fillStyle="rgba(243, 231, 202, 0.65)";for(let i=0;i<40;i++)t.fillRect(Math.random()*320,40+Math.random()*160,1.5,4);return t.strokeStyle="rgba(64, 48, 29, 0.3)",t.lineWidth=2,t.strokeRect(2,2,316,236),Hi(o)})}function N2(){return Gi("tile",()=>{const{canvas:o,ctx:t}=Bi(512,512);t.fillStyle="#514f4a",t.fillRect(0,0,512,512);const e=128;for(let n=0;n<4;n++)for(let i=0;i<4;i++){const s=.8+Math.random()*.3;t.fillStyle=`rgb(${Math.round(100*s)}, ${Math.round(101*s)}, ${Math.round(95*s)})`,t.beginPath(),t.roundRect(i*e+4,n*e+4,e-8,e-8,5),t.fill(),t.strokeStyle="rgba(230, 224, 208, 0.08)",t.strokeRect(i*e+12,n*e+12,e-24,e-24);for(let r=0;r<6;r++)t.strokeStyle="rgba(36, 35, 32, 0.18)",t.beginPath(),t.moveTo(i*e+15+Math.random()*90,n*e+15),t.lineTo(i*e+15+Math.random()*90,n*e+e-15),t.stroke()}return Hi(o,{repeatX:1.6,repeatY:1.6})})}function Uc(){return Gi("glow",()=>{const{canvas:o,ctx:t}=Bi(128,128),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,240,200,0.85)"),e.addColorStop(.7,"rgba(255,200,120,0.25)"),e.addColorStop(1,"rgba(255,190,100,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Hi(o)})}function pt(o,t={}){return new Ct({color:o,roughness:.88,metalness:0,...t})}function dt(o,t,e,n,i,s,r,a,l={}){const c=new U(new _e(t,e,n),i);return c.position.set(s,r,a),c.rotation.set(l.rx||0,l.ry||0,l.rz||0),c.castShadow=l.castShadow!==!1,c.receiveShadow=l.receiveShadow!==!1,o.add(c),c}function Nt(o,t,e,n,i,s,r,a,l={}){const c=new U(new It(t,e,n,l.segments||14,1,l.openEnded||!1),i);return c.position.set(s,r,a),c.rotation.set(l.rx||0,l.ry||0,l.rz||0),c.castShadow=l.castShadow!==!1,c.receiveShadow=l.receiveShadow!==!1,o.add(c),c}function ue(o,t,e,n,i,s,r={}){const a=new U(new fe(t,r.widthSegments||16,r.heightSegments||12),e);return a.position.set(n,i,s),a.scale.set(r.sx||1,r.sy||1,r.sz||1),a.castShadow=r.castShadow!==!1,a.receiveShadow=r.receiveShadow!==!1,o.add(a),a}function be(o,t,e,n,i,s,r,a={}){const l=new U(new Je(t,e,a.radialSegments||8,a.tubularSegments||24),n);return l.position.set(i,s,r),l.rotation.set(a.rx||0,a.ry||0,a.rz||0),l.castShadow=a.castShadow!==!1,l.receiveShadow=a.receiveShadow!==!1,o.add(l),l}const O2=new Me({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1});function Cn(o,{id:t,x:e,y:n,z:i,radius:s=.4,title:r,subtitle:a,label:l,actionId:c}){const h=new U(new fe(s,8,6),O2);return h.position.set(e,n,i),h.userData.hotspot={id:t,title:r,subtitle:a,label:l,actionId:c||t},h.renderOrder=0,o.add(h),h}function k2(o,t,e=.03){const n=o/2,i=new Pn;i.moveTo(-n,0),i.lineTo(n,0),i.lineTo(n,t-n),i.absarc(0,t-n,n,0,Math.PI,!1),i.lineTo(-n,0);const s=new di(i,{depth:e,bevelEnabled:!1,curveSegments:18});s.translate(0,-t/2,-e/2);const r=s.attributes.position,a=s.attributes.uv;for(let l=0;l<r.count;l++)a.setXY(l,r.getX(l)/o+.5,r.getY(l)/t+.5);return a.needsUpdate=!0,s}function B2(o,t,e,n,i=.03){const s=o/2,r=e/2,a=(o-e)/2,l=new Pn;l.moveTo(-s,0),l.lineTo(s,0),l.lineTo(s,t-s),l.absarc(0,t-s,s,0,Math.PI,!1),l.lineTo(-s,0);const c=new Ls,h=a;c.moveTo(-r,h),c.lineTo(r,h),c.lineTo(r,h+n-r),c.absarc(0,h+n-r,r,0,Math.PI,!1),c.lineTo(-r,h),l.holes.push(c);const u=new di(l,{depth:i,bevelEnabled:!1,curveSegments:20});return u.translate(0,-t/2,-i/2),u}function Rd({width:o=1.25,height:t=1.9,glassMaterial:e,frameMaterial:n,depth:i=.08}){const s=new et,r=new U(B2(o+.16,t+.16,o,t,Math.max(.14,i)),n);r.position.z=-.085,r.castShadow=!0,s.add(r);const a=new U(k2(o,t,.02),e);a.position.z=.018,a.receiveShadow=!0,s.add(a);const l=new U(new _e(.045,t*.9,.04),n);l.position.set(0,-.03,.05),s.add(l);const c=new U(new _e(o*.92,.045,.04),n);c.position.set(0,.06,.05),s.add(c);const h=new U(new _e(o+.28,.08,.24),n);return h.position.set(0,-t/2-.06,.04),h.castShadow=!0,s.add(h),{group:s,glass:a}}function zc(o,{x:t=0,y:e=0,z:n=0,scale:i=1,light:s=!0,lightColor:r="#ff9c4a",intensity:a=2.2}={}){const l=new et;l.position.set(t,e,n),o.add(l);const c=[{color:"#ffdd9a",h:.34,r:.1,opacity:.95},{color:"#ffac4d",h:.44,r:.13,opacity:.8},{color:"#e8622e",h:.52,r:.17,opacity:.55}],h=[];for(const f of c){const g=new U(new Ge(f.r,f.h,7),new Me({color:f.color,transparent:!0,opacity:f.opacity,blending:Re,depthWrite:!1,toneMapped:!1}));g.position.y=f.h/2,l.add(g),h.push(g)}l.scale.setScalar(i);let u=null;s&&(u=new Wn(r,a,5.5,2),u.position.set(0,.35*i,0),l.add(u));function d(f,g=1){const v=.85+Math.sin(f*9.1)*.09+Math.sin(f*17.3+1.7)*.06;for(let p=0;p<h.length;p++){const m=h[p],x=Math.sin(f*(7+p*2.3)+p*2.1)*.08;m.scale.set(.9+x*.3+(g-1)*.16,v*(1+p*.07)*g,.9+x*.3),m.rotation.z=Math.sin(f*4.3+p)*.08,m.rotation.x=Math.cos(f*3.7+p*1.3)*.07}u&&(u.intensity=a*v*g)}return{group:l,update:d,light:u,flames:h}}function Ld(o,{x:t=0,y:e=0,z:n=0,count:i=10,color:s="#eee7db",size:r=.34,rise:a=1.25,spread:l=.2,speed:c=.22,opacity:h=.24}={}){const u=new et;u.position.set(t,e,n),o.add(u);const d=[];for(let g=0;g<i;g++){const v=new Ln({map:Uc(),color:s,transparent:!0,opacity:0,depthWrite:!1,blending:ui}),p=new vn(v);p.userData.phase=g/i*.9+Math.random()*.1,p.userData.speed=c*(.8+Math.random()*.4),p.userData.sway=.15+Math.random()*.2,p.userData.phase2=Math.random()*Mt,u.add(p),d.push(p)}function f(g,v=1){for(const p of d){const m=(g*p.userData.speed+p.userData.phase)%1,x=p.userData.sway;p.position.set(Math.sin(g*.7+p.userData.phase2)*x*(.3+m)+(p.userData.phase2-Math.PI)*.02,m*a,Math.cos(g*.53+p.userData.phase2)*x*.4);const w=r*(.35+m*1.65);p.scale.setScalar(w),p.material.opacity=Math.sin(Math.PI*Math.min(1,m*1.08))*h*v,p.material.rotation=g*.12+p.userData.phase2}}return{group:u,update:f}}function Cs(o,t="48px Georgia"){const e=`glyph:${o}:${t}`;if(Cs.cache.has(e))return Cs.cache.get(e);const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d");i.clearRect(0,0,128,128),i.font=t,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffffff",i.shadowColor="rgba(255, 235, 190, 0.85)",i.shadowBlur=12,i.fillText(o,64,68);const s=new hs(n);return s.colorSpace=je,Cs.cache.set(e,s),s}Cs.cache=new Map;function Dd(o,{glyphs:t=["♪","♫"],color:e="#ffe2a2",count:n=7,origin:i=new b,rise:s=1.7,radius:r=.5,speed:a=.35,size:l=.22}={}){const c=new et;c.position.copy(i),o.add(c);const h=[];for(let d=0;d<n;d++){const f=new Ln({map:Cs(t[d%t.length]),color:e,transparent:!0,opacity:0,depthWrite:!1,blending:Re,toneMapped:!1}),g=new vn(f);g.userData.phase=d/n+Math.random()*.08,g.userData.angle=Math.random()*Mt,g.userData.radius=r*(.4+Math.random()*.8),g.userData.speed=a*(.8+Math.random()*.5),c.add(g),h.push(g)}function u(d,f=1){for(const g of h){const v=(d*g.userData.speed+g.userData.phase)%1,p=g.userData.angle+v*2.4;g.position.set(Math.cos(p)*g.userData.radius*(.7+v*.7),v*s,Math.sin(p)*g.userData.radius*.55),g.scale.setScalar(l*(.7+v*.8)),g.material.opacity=Math.sin(Math.PI*Math.min(1,v*1.05))*f,g.material.rotation=Math.sin(d*1.2+g.userData.angle)*.15}}return{group:c,update:u}}function H2(o){const t=new et;o.add(t);const e=pt("#c98248",{roughness:.95}),n=pt("#e3b37a",{roughness:.95}),i=pt("#5c3a28",{roughness:.9}),s=ue(t,.23,e,0,.16,0,{sx:1.25,sy:.82,sz:.95});ue(t,.16,n,.02,.1,.13,{sx:1.1,sy:.55,sz:.5});const r=new et;r.position.set(.19,.28,.12),t.add(r),ue(r,.14,e,0,0,0,{sx:1,sy:.92,sz:.94}),ue(r,.08,n,.025,-.035,.09,{sy:.8,sz:.65});for(const f of[-1,1]){const g=new U(new Ge(.055,.11,4),e);g.position.set(.13*f,.12,-.02),g.rotation.z=-.22*f,r.add(g);const v=new U(new Ge(.028,.06,4),n);v.position.set(.13*f,.12,.006),v.rotation.z=-.22*f,r.add(v);const p=dt(r,.035,.012,.01,i,.085*f,.02,.13,{castShadow:!1});p.rotation.z=.25*f;for(let m=0;m<2;m++){const x=new U(new It(.0025,.0025,.16,3),i);x.position.set(.11*f,-.025+m*.025,.12),x.rotation.z=Math.PI/2+f*(m?.2:-.2),x.rotation.y=.4*f,r.add(x)}}const a=new Pc([new b(-.22,.12,.02),new b(-.38,.1,.12),new b(-.44,.2,.26),new b(-.32,.32,.32)]),l=new U(new _o(a,12,.035,5,!1),e);l.castShadow=!0,t.add(l);for(let f=0;f<4;f++){const g=ue(t,.05,n,.24+f%2*.1,.035,-.12+Math.floor(f/2)*.22,{sx:1.5,sy:.55,sz:.9});g.castShadow=!0}const c=Dd(t,{glyphs:["♥"],color:"#ff9db0",count:5,origin:new b(.1,.3,.1),rise:.9,radius:.35,speed:.33,size:.15}),h={pet:-1,stretch:0};function u(){h.pet=0,h.stretch=0}function d(f,g){const v=1+Math.sin(f*1.3)*.025;if(s.scale.set(1.25*v,.82*v,.95),l.rotation.y=Math.sin(f*.8)*.12,r.rotation.x=Math.sin(f*.35)*.05,h.pet>=0){h.pet+=g;const p=ne(h.pet/1.9,0,1),m=Math.sin(ne(p*5,0,Math.PI))*.05;t.position.y=m,r.rotation.z=Math.sin(f*10)*.12*(1-p),c.update(f*1.8,Math.sin(Math.PI*p)),p>=1&&(h.pet=-1)}else t.position.y=0,r.rotation.z=0,c.update(f,0)}return{group:t,update:d,trigger:u,state:h}}function Fc(o,{warm:t="#ffbd7c",intensity:e=2.2,windowColor:n="#ffd9a3",windowIntensity:i=.7}={}){const s=new md("#ffe4c4","#40342c",.62);o.add(s);const r=new xd("#ffe9cf",.28);o.add(r);const a=new Wn(t,e,13,2);a.position.set(0,2.75,1.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.bias=-.0015,a.shadow.normalBias=.03,a.shadow.camera.far=12,o.add(a);const l=new Wn(n,i,8,2);l.position.set(0,2,-2.2),o.add(l);const c=new Wn("#ffd7a8",4.2,12,2);return c.position.set(0,2.15,3.2),o.add(c),{hemi:s,ambient:r,main:a,windowLight:l,fill:c}}function Lu({count:o=100,width:t=2.5,height:e=1.8,z:n=0,color:i="#dbe9ff",seed:s=1}={}){const r=(()=>{let p=s;return()=>(p=p*16807%2147483647,(p-1)/2147483646)})(),a=new et,l=new Float32Array(o*3);for(let p=0;p<o;p++)l[p*3]=(r()-.5)*t,l[p*3+1]=(r()-.5)*e,l[p*3+2]=n+(r()-.5)*.1;const c=new ae;c.setAttribute("position",new ye(l,3));const h=new uo({color:i,size:.035,transparent:!0,opacity:0,depthWrite:!1,blending:Re,map:Uc(),sizeAttenuation:!0,toneMapped:!1}),u=new Oi(c,h);a.add(u);const d=new na({color:"#9dc4ff",transparent:!0,opacity:0,blending:Re,depthWrite:!1,toneMapped:!1}),f=new et,g=[[0,7,15,24,32],[4,12,21,27,38],[55,64,72,81,90]];for(const p of g){const m=[];for(let w=0;w<p.length-1;w++){const y=p[w]%o,E=p[w+1]%o;m.push(l[y*3],l[y*3+1],l[y*3+2]),m.push(l[E*3],l[E*3+1],l[E*3+2])}const x=new ae;x.setAttribute("position",new Ut(m,3)),f.add(new id(x,d.clone()))}a.add(f);function v(p){h.opacity=p;for(const m of f.children)m.material.opacity=p*.65;a.visible=p>.005}return v(0),{group:a,points:u,lines:f,setOpacity:v,material:h}}function G2(o={}){const t=new ua;t.fog=new So("#261d17",.026);const e=pt("#d9c4a7",{map:wn("#7d5638","#523522"),bumpMap:wn("#7d5638","#523522"),bumpScale:.02,roughness:.9}),n=pt("#e2d3bd",{map:wn("#4b3320","#2b1a0e"),bumpMap:wn("#4b3320","#2b1a0e"),bumpScale:.02,roughness:.92}),i=pt("#ffffff",{map:la(),bumpMap:la(),bumpScale:.012,roughness:.86}),s=pt("#ffffff",{map:dc(),roughness:.97}),r=pt("#d7bf99",{roughness:.98}),a=pt("#d8cec0",{map:ca(),roughness:.95}),l=pt("#8a6a45",{roughness:.9}),c=pt("#3b3833",{roughness:.5,metalness:.55}),h=pt("#bd9552",{roughness:.36,metalness:.6}),u=pt("#b56e42",{roughness:.4,metalness:.5}),d=pt("#efe2c9",{roughness:.9}),f=pt("#ffffff",{map:uc("#f1e6d0","#d8c9ad"),roughness:1}),g=dt(t,7.2,.24,6.2,i,0,-.12,0,{receiveShadow:!0});g.receiveShadow=!0,dt(t,7.2,3.3,.25,s,0,1.65,-3.1),dt(t,.25,3.3,6.2,s,-3.6,1.65,0);const v=-.55,p=.705,m=.98,x=v-p,w=v+p;dt(t,.25,3.3,x+3.1,s,3.6,1.65,(-3.1+x)/2),dt(t,.25,3.3,3.1-w,s,3.6,1.65,(3.1+w)/2),dt(t,.25,.97,p*2,s,3.6,.485,v),dt(t,.25,.37,p*2,s,3.6,3.115,v);{const I=new Pn;I.moveTo(-p,-m),I.lineTo(p,-m),I.lineTo(p,m),I.lineTo(-p,m),I.closePath();const B=p*2,xt=m*2,it=B/2,st=new Ls;st.moveTo(-it,-xt/2),st.lineTo(it,-xt/2),st.lineTo(it,xt/2-it),st.absarc(0,xt/2-it,it,0,Math.PI,!1),st.lineTo(-it,-xt/2),I.holes.push(st);const Vt=new di(I,{depth:.02,bevelEnabled:!1,curveSegments:20}),Kt=new U(Vt,s);Kt.rotation.y=-Math.PI/2,Kt.position.set(3.7,1.95,v),Kt.receiveShadow=!0,t.add(Kt)}dt(t,7.2,.18,6.2,r,0,3.4,0);for(const I of[-3.55,-1.9,.1,2,3.55])dt(t,.16,3.26,.18,n,I,1.63,-2.96);dt(t,7.1,.2,.22,n,0,2.62,-2.96),dt(t,7.1,.16,.22,n,0,.16,-2.94);for(const I of[-2.4,-.65,1.15,2.75])dt(t,.15,3.28,.16,n,-3.47,1.64,I),(I<x||I>w)&&dt(t,.15,3.28,.16,n,3.47,1.64,I);dt(t,.2,.22,6,n,-3.46,2.65,0),dt(t,.2,.22,x+3,n,3.46,2.65,(-3+x)/2),dt(t,.2,.22,3-w,n,3.46,2.65,(3+w)/2);for(const I of[-1.55,.4,2.2])dt(t,7.02,.17,.2,n,0,3.24,I);dt(t,.18,.16,5.8,n,0,3.16,0),dt(t,7.02,.08,.08,l,0,.05,-2.98);const y=new et;t.add(y),dt(y,2.4,.18,.95,a,-1.45,.09,-2.55),dt(y,.42,1.32,.6,a,-2.44,.75,-2.72),dt(y,.42,1.32,.6,a,-.46,.75,-2.72),dt(y,2.4,.38,.62,a,-1.45,1.48,-2.72),dt(y,2.1,1.7,.52,a,-1.45,2.53,-2.8),dt(y,1.18,.92,.16,pt("#171310",{roughness:1}),-1.45,.5,-2.96),dt(y,1.86,.1,.68,n,-1.45,1.7,-2.6),dt(y,.1,1.1,.7,n,-2.2,.55,-2.6),dt(y,.1,1.1,.7,n,-.7,.55,-2.6);for(let I=0;I<5;I++){const B=Nt(y,.07,.08+Math.random()*.02,.65,e,-1.45+(Math.random()-.5)*.2,.2+I*.045,-2.42+I%2*.08,{rx:Math.PI/2,rz:Math.PI/2,segments:7});B.rotation.z=Math.PI/2}for(let I=0;I<5;I++)dt(y,.02,.44,.02,c,-1.8+I*.17,.38,-2.32);const E=zc(y,{x:-1.45,y:.16,z:-2.45,scale:1.35,intensity:2.5});dt(y,.08,.08,1.1,c,-1.45,1.68,-2.55,{rz:0}),Nt(y,.012,.012,.44,c,-1.45,1.44,-2.15);const T=new et;T.position.set(-1.45,1.13,-2.15),y.add(T),ue(T,.23,u,0,0,0,{sy:.88,sz:1.05}),Nt(T,.21,.23,.06,u,0,.1,0,{segments:18}),Nt(T,.05,.06,.1,u,0,.16,0);const C=Nt(T,.035,.055,.32,u,.24,.06,0,{rz:-.9,segments:8});C.rotation.z=-1.05,be(T,.2,.018,c,0,.23,0,{rx:Math.PI/2,rz:0,tubularSegments:20}),ue(T,.035,h,0,.23,0);const R=Ld(T,{x:.28,y:.1,z:.02,count:9,size:.27,rise:1.1,speed:.28,opacity:.2,color:"#f2ebdf"}),M=Cn(T,{id:"kettle",x:0,y:.03,z:0,radius:.33,title:"The copper kettle",subtitle:"Still warm from this morning.",label:"Put the kettle on"});Nt(y,.055,.06,.13,h,-2.05,1.8,-2.56),Nt(y,.05,.055,.22,pt("#6d8b79",{roughness:.85}),-1.92,1.85,-2.55);const _=new et;_.position.set(-2.45,1.76,-2.5),y.add(_),Nt(_,.045,.05,.17,d,0,.085,0);const L=new U(new Ge(.025,.075,6),new Me({color:"#ffd88f",transparent:!0,opacity:.95,blending:Re,depthWrite:!1,toneMapped:!1}));L.position.y=.21,_.add(L);const F=new Wn("#ffb562",.4,3,2);F.position.set(-2.45,2.05,-2.45),y.add(F);for(let I=0;I<3;I++)ue(y,.05,pt(["#8c5d3d","#6e4a34","#b07949"][I],{roughness:1}),-1.05+I*.12,1.8,-2.55);const N=new et;N.position.set(-1.45,2.16,-3.02),y.add(N),Nt(N,.2,.2,.055,d,0,0,0,{rx:Math.PI/2,segments:24}),be(N,.2,.025,n,0,0,.02,{rx:0,ry:0,rz:0});for(let I=0;I<12;I++){const B=I/12*Math.PI*2;dt(N,.012,.035,.012,n,Math.cos(B)*.15,Math.sin(B)*.15,.045,{rz:-B})}dt(N,.018,.1,.012,n,0,.03,.055,{rz:.5}),dt(N,.014,.14,.012,n,0,.05,.058,{rz:0});const X=new et;X.position.set(3.46,1.95,-.55),X.rotation.y=-Math.PI/2,t.add(X);const W=new Ct({color:"#e9f6f1",transparent:!0,opacity:.11,roughness:.08,metalness:.04,emissive:new O("#cfe7e3"),emissiveIntensity:.03,depthWrite:!1,side:le}),$=Rd({width:1.25,height:1.8,glassMaterial:W,frameMaterial:n,depth:.1});X.add($.group);const K=pt("#ffffff",{map:uc("#c58c62","#9a6848"),roughness:1,side:le});for(const I of[-1,1]){const B=dt(X,.34,2.15,.08,K,I*.73,.02,.16);B.rotation.z=I*.05,be(X,.05,.018,h,I*.76,-.12,.2,{rx:Math.PI/2})}Nt(X,.022,.022,1.75,n,0,1.08,.13,{rz:Math.PI/2}),Nt(X,.07,.1,.17,pt("#b46c4f",{roughness:.9}),.45,-.98,.06);const k=new et;k.position.set(.45,-.9,.1),X.add(k);for(let I=0;I<5;I++){const B=ue(k,.08,pt("#57784f",{roughness:.95}),Math.cos(I*2.2)*.06,.08+I*.015,Math.sin(I*2.2)*.06,{sx:1.4,sy:.55,sz:.8});B.rotation.z=.4}const ct=Cn(X,{id:"window",x:0,y:0,z:.2,radius:.75,title:"The little window",subtitle:"The island keeps drifting by.",label:"Look outside"}),lt=new et;lt.position.set(-2.35,0,-1.18),t.add(lt),dt(lt,2,.22,1.5,n,0,.3,0),dt(lt,.14,1.05,1.62,n,-1.04,.6,0),dt(lt,1.78,.27,1.32,f,0,.51,0),dt(lt,1.5,.08,1.35,pt("#ffffff",{map:Ru(),bumpMap:Ru(),bumpScale:.012,roughness:1}),.13,.68,0),dt(lt,.2,.16,1.24,f,-.77,.68,0);for(const I of[-.32,.32])dt(lt,.48,.15,.5,f,-.53,.78,I,{ry:.02});dt(lt,2.06,.09,1.58,n,0,.19,0),dt(lt,.75,.05,1.44,pt("#ffffff",{map:fo("#ba6c58","#94513f"),roughness:1}),.62,.72,0),be(lt,.11,.015,n,-1.04,1.1,0,{rx:0,ry:Math.PI/2,rz:0,tubularSegments:18});const ut=new et;ut.position.set(-3.28,2.35,-.4),t.add(ut),be(ut,.21,.014,n,0,0,0,{ry:Math.PI/2,rx:0}),be(ut,.13,.008,h,0,0,0,{ry:Math.PI/2,rx:0});for(let I=0;I<7;I++){const B=I/7*Math.PI*2;dt(ut,.02,.17,.02,d,Math.cos(B)*.17,Math.sin(B)*.17-.07,.02,{rz:B+.2})}const Bt=Cn(lt,{id:"bed",x:0,y:.75,z:0,radius:.8,title:"A quilted nest",subtitle:"Smells of lavender and woodsmoke.",label:"Rest a moment"}),zt=new U(new ln(1,48),new Ct({map:bo(),bumpMap:bo(),bumpScale:.014,roughness:1,side:le,polygonOffset:!0,polygonOffsetFactor:-1}));zt.rotation.x=-Math.PI/2,zt.scale.set(2,1.32,1),zt.position.set(.55,.015,.1),zt.receiveShadow=!0,t.add(zt);const St=new et;St.position.set(.5,0,-1.42),St.rotation.y=.62,t.add(St);const Rt=pt("#ffffff",{map:fo("#8b5541","#6e4030"),roughness:1}),Y=pt("#ffffff",{map:fo("#b3735a","#8f5743"),roughness:1});dt(St,.95,.24,.85,Rt,0,.35,0),dt(St,.82,.12,.72,Y,0,.5,.02),dt(St,.95,.85,.22,Rt,0,.8,-.37,{rx:-.13}),dt(St,.92,.13,.2,Y,0,.78,-.24,{rx:-.13});for(const I of[-1,1])dt(St,.18,.42,.82,Rt,I*.5,.55,.02),dt(St,.19,.08,.76,Y,I*.5,.77,.02),dt(St,.08,.2,.08,n,I*.37,.1,.28),dt(St,.08,.2,.08,n,I*.37,.1,-.28);dt(St,1.2,.05,.95,pt("#6e8b78",{roughness:1}),-.04,.57,.16,{ry:.15});const at=H2(St);at.group.position.set(-.04,.56,.15),at.group.rotation.y=-.5,at.group.scale.setScalar(.92);const _t=Cn(St,{id:"cat",x:-.02,y:.78,z:.15,radius:.36,title:"Marmalade",subtitle:"A cat with nowhere to be.",label:"Pet the cat"}),yt=new et;yt.position.set(1.55,0,.9),t.add(yt),Nt(yt,.68,.68,.07,e,0,.79,0,{segments:24}),Nt(yt,.09,.12,.72,n,0,.4,0),Nt(yt,.38,.44,.05,n,0,.045,0,{segments:16}),Nt(yt,.5,.5,.012,d,0,.833,0,{segments:24});const wt=new et;wt.position.set(1.32,.89,.82),t.add(wt),ue(wt,.12,pt("#7f9b90",{roughness:.5}),0,.06,0,{sy:.78}),Nt(wt,.04,.05,.09,pt("#7f9b90",{roughness:.5}),.1,.09,0,{rz:-.7}),be(wt,.06,.012,pt("#7f9b90",{roughness:.5}),-.11,.08,0,{rx:0,rz:0});const Ft=new et;Ft.position.set(1.82,.87,1.13),t.add(Ft),Nt(Ft,.05,.042,.09,d,0,.045,0,{segments:12}),be(Ft,.032,.009,d,.055,.05,0,{rz:0,rx:0});const Lt=Ft.clone();Lt.position.set(1.45,.87,1.28),t.add(Lt),dt(yt,.3,.025,.2,d,-.2,.86,.28,{ry:.3}),ue(yt,.05,pt("#a87845",{roughness:1}),-.2,.9,.28,{sy:.7});const z=new et;z.position.set(1.55,.86,.86),t.add(z),Nt(z,.04,.045,.16,d,0,.08,0);const Q=new U(new Ge(.022,.065,7),new Me({color:"#ffd68f",transparent:!0,opacity:.95,blending:Re,depthWrite:!1,toneMapped:!1}));Q.position.y=.19,z.add(Q);const tt=new Wn("#ffbb66",.5,3,2);tt.position.y=.22,z.add(tt);const ot=Cn(z,{id:"candle",x:0,y:.15,z:0,radius:.25,title:"A squat candle",subtitle:"It has burned for years without shortening.",label:"Touch the flame"});for(const[I,B,xt]of[[.62,1.35,.4],[2.2,1.55,-.3]]){const it=new et;it.position.set(I,0,B),it.rotation.y=xt,t.add(it),Nt(it,.2,.22,.06,Y,0,.46,0,{segments:14});for(const[st,Vt]of[[-.13,.13],[.13,.13],[-.13,-.13],[.13,-.13]])dt(it,.035,.46,.035,n,st,.23,Vt)}Nt(t,.012,.012,.62,c,1.55,2.96,.9);const nt=new et;nt.position.set(1.55,2.56,.9),t.add(nt),be(nt,.2,.02,c,0,0,0,{rx:Math.PI/2,rz:0}),ue(nt,.13,pt("#ffdc9d",{emissive:new O("#ffae57"),emissiveIntensity:1.5,roughness:.4}),0,-.14,0),Nt(nt,.02,.1,.13,u,0,.03,0);const bt=new Wn("#ffbe74",1.1,5.5,2);bt.position.set(1.55,2.35,.9),t.add(bt),dt(t,.6,.07,.6,e,1.55,2.72,.9);const ht=new et;ht.position.set(1.55,0,-2.92),t.add(ht),dt(ht,2.6,.08,.32,e,0,1.62,0),dt(ht,2.6,.08,.32,e,0,2.25,0);for(const I of[-1.15,.1,1.15])dt(ht,.07,.5,.25,n,I,1.86,0);const Tt=["#8c5a4a","#5f7d6a","#b28b4f","#6b6b8c","#a8743f","#7d5b70"];for(let I=0;I<10;I++){const B=.22+Math.random()*.12;dt(ht,.07+Math.random()*.035,B,.2,pt(Tt[I%Tt.length],{roughness:.9}),-1.1+I*.115,1.66+B/2,.02,{rz:I===5?-.12:0})}for(let I=0;I<3;I++){const B=new et;B.position.set(-.2+I*.38,2.3,.01),ht.add(B),Nt(B,.08,.085,.19,pt("#a8c4b0",{roughness:.15,transparent:!0,opacity:.45}),0,.095,0,{segments:14}),Nt(B,.09,.09,.035,h,0,.21,0),ue(B,.055,pt(["#cf9b5e","#8fa86c","#a4b68b"][I],{roughness:1}),0,.07,0,{sy:.75})}Nt(ht,.08,.1,.14,pt("#9a6b4e",{roughness:.9}),.85,1.72,.02);for(let I=0;I<4;I++)ue(ht,.09,pt("#5f7c50",{roughness:.95}),.85+Math.cos(I*2.1)*.08,1.9+I*.035,.02+Math.sin(I*2.1)*.06,{sx:1.3,sy:.4,sz:.8});const Xt=new et;Xt.position.set(2.35,2.72,-3),t.add(Xt),dt(Xt,.82,.62,.06,n,0,0,0);const te=new U(new Gn(.72,.52),new Ct({map:Pd(),roughness:.85}));te.position.z=.035,Xt.add(te);const D=Cn(Xt,{id:"painting",x:0,y:0,z:.1,radius:.38,title:"A small painting",subtitle:"The island, from a little farther away.",label:"Study the painting"});Nt(t,.22,.18,.24,pt("#b99a6e",{roughness:1}),2.75,.12,2.35,{segments:12}),be(t,.18,.022,n,2.75,.24,2.35,{rx:Math.PI/2});for(const[I,B,xt]of[[-2.5,2.3,.25],[-2.2,2.36,-.1]]){const it=new et;it.position.set(I,0,B),it.rotation.y=xt,t.add(it),dt(it,.15,.34,.17,n,0,.17,0),dt(it,.15,.12,.34,n,0,.06,.09),be(it,.07,.015,pt("#8a6a45",{roughness:1}),0,.33,0,{rx:Math.PI/2})}dt(t,1.1,.025,.6,pt("#a9885f",{roughness:1}),.35,.015,2.72);const S=pt("#5f7a4e",{roughness:.95}),G=pt("#b85d44",{roughness:.8});for(let I=0;I<30;I++){const B=-3.1+I/29*6.2,xt=-1.55+Math.sin(I*.9)*.28,it=ue(t,.055,S,B,3.1+Math.sin(I*1.7)*.04,xt,{sx:1.7,sy:.4,sz:.7,castShadow:!1});it.rotation.z=Math.sin(I)*.8,I%4===0&&ue(t,.025,G,B,3.07,xt,{castShadow:!1})}for(let I=0;I<8;I++){const B=-2.8+I*.8,xt=new U(new fe(.026,6,5),new Me({color:"#ffd69a",toneMapped:!1}));xt.position.set(B,2.99,-1.25+Math.sin(I*2.1)*.2),t.add(xt)}const q=Fc(t,{warm:"#ffbd7c",intensity:2.35,windowColor:"#ffd7a0",windowIntensity:.8});q.windowLight.position.set(2.7,2.1,-.4);let rt=1,Z=0,Ht=0,vt=!1,Gt=0,Ot=!0,mt=1;const Dt=[{id:"kettle",label:"Put the kettle on"},{id:"fire",label:"Stoke the fire"},{id:"cat",label:"Pet the cat"},{id:"window",label:"Look outside"}],Jt={kettle:"The kettle begins to murmur, then sing.",fire:"The fire leans up the chimney and settles, content.",cat:"Marmalade stretches, purrs, and pretends not to notice you.",window:"The window holds a small, moving piece of the sky.",bed:"The quilt is warm. The pillow smells of summer.",candle:"The flame bends toward you, as if listening.",painting:"The island in the painting has one more tree than it should."};function Yt(I){return I==="kettle"?(Ht=4.6,rt=Math.max(rt,1.15)):I==="fire"?(Z=4.2,rt=1.65):I==="cat"?at.trigger():I==="window"?(vt=!vt,Gt=1,q.windowLight.color.set(vt?"#a9c5ff":"#ffd7a0")):I==="candle"&&(Ot=!Ot,Q.visible=Ot,tt.intensity=Ot?.5:0),Jt[I]||"The cottage breathes quietly around you."}function Pt(I,B){Z=Math.max(0,Z-I),rt+=((Z>0?1.55:1)-rt)*Math.min(1,I*2.4),E.update(B,rt);const xt=.85+Math.sin(B*11)*.1+Math.sin(B*23.1)*.05;L.scale.set(.9,xt,.9),F.intensity=Ot?.4*xt:.1,Q.scale.set(1,.85+Math.sin(B*12.3)*.12,1),Q.visible=Ot,mt=Ot?.85+Math.sin(B*13.7)*.12:0,tt.intensity=mt*.55,bt.intensity=1.05+Math.sin(B*1.7)*.07,Ht=Math.max(0,Ht-I);const it=Ht>0?1.1:.35;R.update(B,it);const st=Ht>0?Math.sin(B*9)*.012:Math.sin(B*1.1)*.005;T.position.y=1.13+st,T.rotation.z=Ht>0?Math.sin(B*15)*.025:0,at.update(B,I),X.children.forEach((Vt,Kt)=>{Vt.isMesh&&Vt.geometry.type==="BoxGeometry"&&Vt.material===K&&(Vt.rotation.x=Math.sin(B*.7+Kt)*.02)}),Gt=Math.max(0,Gt-I*.55),q.windowLight.intensity=.8+Gt*1.4+Math.sin(B*1.3)*.05,A(B)}let Qt=q.main.intensity;function A(I){q.main.intensity=Qt+Math.sin(I*1.9)*.06}return{scene:t,camera:{radius:6.3,theta:.06,phi:1.31,target:new b(0,1.2,-.1)},hotspots:[M,_t,ct,Bt,ot,D],allHotspots:t.children,actions:Dt,trigger:Yt,update:Pt,hint:"The cottage smells of tea and woodsmoke. Click the kettle, the fire, the window — or the cat.",kicker:"Hazel Cottage · inside",dispose(){}}}function Vr(o,t,e,n,i,s=6){const r=new b().subVectors(e,t),a=r.length(),l=new U(new It(n,n,a,s),i);return l.position.copy(t).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new b(0,1,0),r.normalize()),l.castShadow=!0,l.receiveShadow=!0,o.add(l),l}function V2(o={}){const t=new ua;t.fog=new So("#2a2118",.03);const e=pt("#d9c4a7",{map:wn("#7d5638","#523522"),bumpMap:wn("#7d5638","#523522"),bumpScale:.018,roughness:.9}),n=pt("#e2d3bd",{map:wn("#4b3320","#2b1a0e"),bumpMap:wn("#4b3320","#2b1a0e"),bumpScale:.018,roughness:.94}),i=pt("#ffffff",{map:la(),bumpMap:la(),bumpScale:.012,roughness:.88});pt("#ffffff",{map:dc(),roughness:.97}),pt("#ffffff",{map:ca(),roughness:.97});const s=pt("#393733",{roughness:.48,metalness:.6}),r=pt("#c39c56",{roughness:.35,metalness:.65}),a=pt("#b56e45",{roughness:.4,metalness:.5}),l=pt("#efe0c3",{roughness:.9}),c=pt("#a85c42",{roughness:.92}),h=pt("#5c7d4f",{roughness:.95}),u=pt("#789b5d",{roughness:.95}),d=Math.PI*2-1.3,f=.65,g=new U(new ln(3.5,64),i);g.rotation.x=-Math.PI/2,g.receiveShadow=!0,t.add(g);const v=new U(new _i(3.35,3.52,64),n);v.rotation.x=-Math.PI/2,v.position.y=.01,t.add(v);const p=new U(new It(3.48,3.52,1.15,40,1,!0,f,d),pt("#ffffff",{map:ca(),roughness:.98,side:le}));p.position.y=.575,p.receiveShadow=!0,p.castShadow=!0,t.add(p);const m=pt("#ffffff",{map:dc(),roughness:.98,side:le}),x=.215,w=new U(new It(3.44,3.46,1.95,40,1,!0,f,Math.PI-x-f),m);w.position.y=2.125,w.receiveShadow=!0,t.add(w);const y=new U(new It(3.44,3.46,1.95,40,1,!0,Math.PI+x,f+d-Math.PI-x),m);y.position.y=2.125,y.receiveShadow=!0,t.add(y);const E=1.37,T=2.79,C=new U(new It(3.44,3.46,E-1.15,40,1,!0,Math.PI-x,x*2),m);C.position.y=(1.15+E)/2,C.receiveShadow=!0,t.add(C);const R=new U(new It(3.44,3.46,3.1-T,40,1,!0,Math.PI-x,x*2),m);R.position.y=(T+3.1)/2,R.receiveShadow=!0,t.add(R);{const A=new Pn,I=.72;A.moveTo(-I,-I),A.lineTo(I,-I),A.lineTo(I,I),A.lineTo(-I,I),A.closePath();const B=new Ls;B.absarc(0,0,.7,0,Math.PI*2,!0),A.holes.push(B);const xt=new di(A,{depth:.02,bevelEnabled:!1,curveSegments:24}),it=new U(xt,m);it.position.set(0,2.08,-3.44),it.receiveShadow=!0,t.add(it)}const M=new U(new It(3.5,3.5,.14,40,1,!0,f,d),e);M.position.y=1.16,t.add(M);const _=new U(new It(3.52,3.52,.12,40,1,!0,f,d),n);_.position.y=3.06,t.add(_);const L=new U(new Ge(3.8,1.7,32,1,!0),pt("#7d5c3b",{side:yn,roughness:1}));L.position.y=3.1+.85,L.receiveShadow=!0,t.add(L);const F=new et;t.add(F);for(let A=0;A<10;A++){const I=f+.2+A/9*(d-.4),B=new b(Math.sin(I)*3.38,3.08,Math.cos(I)*3.38);Vr(F,new b(0,4.48,0),B,.045,n,5)}be(F,3.32,.05,n,0,3.06,0,{rx:Math.PI/2,rz:f+.1,tubularSegments:40});for(const A of[-1,1])Nt(t,.1,.13,3.15,n,A*2.72,1.57,2.35);dt(t,5.8,.2,.22,n,0,3.12,2.35);for(const A of[-1,1])dt(t,.07,.07,1,n,A*2.3,2.93,2.05,{rx:-.55,ry:A*.65});const N=new et;N.position.set(0,2.08,-3.33),t.add(N),be(N,.62,.075,n,0,0,0,{tubularSegments:32});const X=new Ct({color:"#eaf4ff",transparent:!0,opacity:.1,roughness:.06,metalness:.05,emissive:new O("#a9c4ff"),emissiveIntensity:.03,depthWrite:!1,side:le}),W=new U(new ln(.55,36),X);W.position.z=.012,N.add(W),dt(N,.045,1.05,.035,n,0,0,.04),dt(N,1.05,.045,.035,n,0,0,.04),dt(N,1.5,.09,.3,e,0,-.68,.02);for(let A=0;A<3;A++)Nt(N,.05,.055,.11,pt(["#9c6345","#789a66","#c79d58"][A],{roughness:1}),-.34+A*.3,-.59,.06);const $=Cn(N,{id:"window",x:0,y:0,z:.15,radius:.66,title:"The round window",subtitle:"The pond flashes between the leaves.",label:"Look at the pond"}),K=new U(new ln(1.9,48),new Ct({map:bo("#4f7062"),bumpMap:bo("#4f7062"),bumpScale:.014,roughness:1,side:le,polygonOffset:!0,polygonOffsetFactor:-1}));K.rotation.x=-Math.PI/2,K.scale.set(1.2,1,1),K.position.set(.2,.018,.1),K.receiveShadow=!0,t.add(K);const k=new et;k.position.set(.15,0,-.25),t.add(k);for(let A=0;A<12;A++){const I=A/12*Mt,B=ue(k,.19,pt(A%2?"#7c7a72":"#969287",{roughness:1}),Math.cos(I)*.9,.1,Math.sin(I)*.9,{sx:1.35,sy:.62,sz:1});B.rotation.y=I}Nt(k,.82,.9,.12,pt("#5a5750",{roughness:1}),0,.07,0,{segments:24});for(let A=0;A<4;A++)Nt(k,.06,.075,.85,e,0,.18+A*.04,0,{rx:Math.PI/2,rz:Math.PI/2+A*.5,segments:6});const ct=zc(k,{x:0,y:.12,z:0,scale:1.15,intensity:2.3}),lt=new et;lt.position.set(.15,.95,-.25),t.add(lt);const ut=new U(new fe(.52,24,16,0,Mt,0,Math.PI*.62),pt("#35322e",{roughness:.55,metalness:.55,side:le}));ut.scale.y=.78,ut.castShadow=!0,lt.add(ut),be(lt,.475,.045,s,0,.29,0,{rx:Math.PI/2,tubularSegments:32});for(let A=0;A<3;A++){const I=A/3*Mt+.5;Vr(t,new b(.15+Math.cos(I)*.42,1.15,-.25+Math.sin(I)*.42),new b(.15+Math.cos(I)*.68,.16,-.25+Math.sin(I)*.68),.022,s,5)}const Bt=new Ct({color:"#b68650",roughness:.55,emissive:new O("#6e4b24"),emissiveIntensity:.35}),zt=new U(new ln(.43,24),Bt);zt.rotation.x=-Math.PI/2,zt.position.y=.285,lt.add(zt);const St=[];for(let A=0;A<11;A++){const I=Math.random()*Mt,B=Math.sqrt(Math.random())*.32,xt=ue(lt,.035+Math.random()*.03,pt("#e4d3a8",{roughness:.4}),Math.cos(I)*B,.29,Math.sin(I)*B,{castShadow:!1});xt.userData={phase:Math.random(),speed:.18+Math.random()*.18,x:Math.cos(I)*B,z:Math.sin(I)*B,size:.7+Math.random()*.6},St.push(xt)}for(let A=0;A<8;A++){const I=Math.random()*Mt,B=Math.random()*.28;ue(lt,.024,pt(A%2?"#8f9a5e":"#d79251",{roughness:1}),Math.cos(I)*B,.3,Math.sin(I)*B,{sy:.35,castShadow:!1})}const Rt=new et;Rt.position.set(0,.25,0),lt.add(Rt);const Y=new et;Rt.add(Y),Nt(Y,.018,.018,1,n,.28,.38,0,{rz:-.55}),ue(Y,.09,s,.52,.12,0,{sy:.45});const at=Ld(lt,{x:0,y:.32,z:0,count:12,color:"#f4ecdc",size:.35,rise:1.35,speed:.2,opacity:.24}),_t=Cn(lt,{id:"cauldron",x:0,y:.3,z:0,radius:.56,title:"The soup pot",subtitle:"Something root-and-honey is simmering.",label:"Stir the soup"}),yt=new et;yt.position.set(.15,3.05,-.15),t.add(yt),Nt(yt,.014,.014,.9,s,0,.45,0),be(yt,.48,.03,s,0,-.02,0,{rx:Math.PI/2,tubularSegments:24});for(let A=0;A<6;A++){const I=A/6*Mt;Nt(yt,.028,.033,.14,l,Math.cos(I)*.46,.06,Math.sin(I)*.46);const B=new U(new Ge(.022,.07,6),new Me({color:"#ffdda0",transparent:!0,opacity:.95,blending:Re,depthWrite:!1,toneMapped:!1}));B.position.set(Math.cos(I)*.46,.17,Math.sin(I)*.46),yt.add(B)}const wt=new Wn("#ffbc73",.8,6,2);wt.position.set(.15,2.75,-.15),t.add(wt);const Ft=new et;Ft.position.set(-2.05,0,.5),Ft.rotation.y=.38,t.add(Ft),dt(Ft,2,.09,1,e,0,.86,0);for(const[A,I]of[[-.85,-.38],[.85,-.38],[-.85,.38],[.85,.38]])dt(Ft,.07,.82,.07,n,A,.43,I);dt(Ft,1.5,.035,.4,n,.02,.92,.02,{ry:.03});for(let A=0;A<3;A++)Nt(Ft,.035,.045,.18,pt("#e08a4e",{roughness:.9}),-.45+A*.11,.96,.08,{rz:Math.PI/2,segments:7});ue(Ft,.12,pt("#8ba25e",{roughness:.95}),.05,1.02,.02,{sy:.75}),ue(Ft,.07,pt("#b44f3f",{roughness:.9}),.33,.99,.12),dt(Ft,.32,.02,.1,pt("#b8b2a2",{roughness:.6,metalness:.3}),-.2,.945,-.25),dt(Ft,.2,.02,.05,n,-.2,.955,-.36),Nt(Ft,.2,.13,.12,l,.48,.985,-.08,{segments:20}),be(Ft,.15,.018,l,.48,1.02,-.08,{rx:Math.PI/2}),Nt(Ft,.16,.16,.02,pt("#a48347",{roughness:1}),.48,.94,-.08),Nt(Ft,.24,.27,.09,n,-.3,.49,.85,{segments:12});for(let A=0;A<3;A++){const I=A/3*Mt+.3;dt(Ft,.05,.46,.05,n,-.3+Math.cos(I)*.16,.24,.85+Math.sin(I)*.16)}const Lt=new et;Lt.position.set(2.15,0,.85),Lt.rotation.y=-.55,t.add(Lt),dt(Lt,1,.7,.62,n,0,.6,0),dt(Lt,1.06,.06,.68,e,0,.98,0);for(const[A,I]of[[-.38,-.2],[.38,-.2],[-.38,.2],[.38,.2]])dt(Lt,.06,.25,.06,n,A,.14,I);const z=Nt(Lt,.28,.28,.03,pt("#2f2b27",{roughness:.3,metalness:.15}),0,1.03,0,{segments:24});Nt(z,.055,.055,.035,pt("#a66c46",{roughness:.6}),0,1.02,0,{segments:16}),Nt(Lt,.012,.012,.4,r,.12,1.12,-.12,{rz:1.1,rx:.4});const Q=new et;Q.position.set(-.1,1.22,.12),Q.rotation.set(.25,.35,-.15),Lt.add(Q);const tt=new U(new It(.32,.065,.55,16,1,!0),pt("#bd8c45",{roughness:.35,metalness:.7,side:le}));tt.rotation.z=-.8,tt.position.set(-.12,.18,0),Q.add(tt),be(Q,.32,.02,r,-.3,.45,0,{rx:Math.PI/2,rz:.1,ry:.3}),Nt(Q,.03,.05,.22,r,-.02,.02,0,{rz:.5});const ot=Nt(Lt,.014,.014,.18,r,.52,.82,0,{rz:Math.PI/2});ot.rotation.z=Math.PI/2;const nt=Dd(Lt,{glyphs:["♪","♫","♩"],color:"#ffdda0",count:9,origin:new b(-.3,1.5,.1),rise:1.9,radius:.75,speed:.32,size:.22}),bt=Cn(Lt,{id:"gramophone",x:0,y:1.1,z:.1,radius:.55,title:"The gramophone",subtitle:"A record of rain and faraway fiddles.",label:"Wind the gramophone"}),ht=new et;ht.position.set(-2.55,0,-1.85),t.add(ht),Nt(ht,.3,.22,.46,c,0,.23,0,{segments:16}),be(ht,.3,.035,c,0,.45,0,{rx:Math.PI/2});const Tt=new et;Tt.position.y=.43,ht.add(Tt);for(let A=0;A<9;A++){const I=A/9*Mt,B=ue(Tt,.09,A%2?h:u,Math.cos(I)*.24,.28+Math.random()*.14,Math.sin(I)*.24,{sx:1.5,sy:.18,sz:.9});B.rotation.y=-I,B.rotation.z=.5}for(let A=0;A<6;A++){const I=A/6*Mt+.4;Vr(Tt,new b(0,.02,0),new b(Math.cos(I)*.55,.65+A%3*.08,Math.sin(I)*.55),.012,h,4);for(let B=0;B<4;B++){const xt=.35+B*.15;ue(Tt,.06,B%2?h:u,Math.cos(I)*.55*xt,.02+(.65+A%3*.08)*xt,Math.sin(I)*.55*xt,{sx:1.6,sy:.25,sz:.55,castShadow:!1}).rotation.y=-I}}const Xt=new et;Xt.position.y=.62,Tt.add(Xt);for(let A=0;A<7;A++){const I=A/7*Mt,B=new et;B.position.set(Math.cos(I)*.2,.15+Math.sin(A*2.2)*.2,Math.sin(I)*.2),Xt.add(B);for(let xt=0;xt<5;xt++){const it=xt/5*Mt;ue(B,.035,pt("#e5a1b0",{roughness:.9}),Math.cos(it)*.035,0,Math.sin(it)*.035,{sx:1,sy:.35,sz:1,castShadow:!1})}ue(B,.02,pt("#f3d884",{roughness:.8}),0,.005,0,{castShadow:!1})}Xt.scale.setScalar(.01);const te=Cn(ht,{id:"fern",x:0,y:.9,z:0,radius:.55,title:"The potted fern",subtitle:"It has been waiting for a drink.",label:"Water the fern"}),D=new et;D.position.set(-1.7,2.78,-.25),t.add(D),Nt(D,.012,.012,.45,n,0,.22,0);const S=new et;S.position.y=-.02,D.add(S);for(let A=0;A<5;A++){const I=A/5*Mt;Vr(S,new b(0,0,0),new b(Math.cos(I)*.1,-.28-A%2*.1,Math.sin(I)*.1),.008,h,4);for(let B=0;B<4;B++){const xt=ue(S,.035,B%2?h:u,Math.cos(I)*(.06+B*.02),-.1-B*.06,Math.sin(I)*(.06+B*.02),{sx:1.4,sy:.25,sz:.55,castShadow:!1});xt.rotation.y=-I}}for(let A=0;A<3;A++){const I=A/3*Mt+.5;ue(S,.028,pt("#b4614a",{roughness:.8}),Math.cos(I)*.05,-.3,Math.sin(I)*.05,{castShadow:!1})}const G=Cn(D,{id:"herbs",x:0,y:-.14,z:0,radius:.34,title:"Bundles of thyme",subtitle:"A little dusty, very fragrant.",label:"Breathe in the herbs"}),q=new et;q.position.set(0,0,-2.9),t.add(q),dt(q,1.9,.78,.5,e,0,.39,0),dt(q,1.98,.07,.56,n,0,.8,0);for(const A of[-.55,.55])dt(q,.6,.5,.03,n,A,.41,.27),ue(q,.025,r,A,.41,.3);for(let A=0;A<4;A++)Nt(q,.07+A%2*.02,.08+A%2*.02,.18+A%3*.03,pt(["#c5aa77","#8c9a76","#b98f6b","#aeb5a4"][A],{roughness:.8}),-.62+A*.34,.92,.02,{segments:12}),Nt(q,.06,.06,.02,l,-.62+A*.34,1.01+A%3*.015,.02,{segments:10});for(let A=0;A<2;A++)ue(q,.1,pt("#cf9a4f",{roughness:.95}),.75,.91+A*.13,.02,{sy:.75});for(let A=0;A<3;A++){const I=2.35+A*.33,B=new et;B.position.set(Math.sin(I)*3.3,2.2+A*.22,Math.cos(I)*3.3),B.rotation.y=-I,t.add(B),Nt(B,.2,.2,.045,a,0,0,0,{rx:Math.PI/2}),be(B,.2,.02,r,0,0,.02),Nt(B,.018,.018,.2,s,0,.27,0)}const rt=new et;rt.position.set(-2.2,2.42,-2.2),rt.rotation.y=.8,t.add(rt);for(let A=0;A<6;A++)ue(rt,.055,l,Math.sin(A*1.9)*.07,-A*.11,Math.cos(A*1.9)*.04,{sy:1.15});Nt(rt,.006,.006,.5,h,0,.3,0);const Z=new et;Z.position.set(2.75,0,2),t.add(Z),Nt(Z,.33,.24,.4,pt("#b18a57",{roughness:1}),0,.2,0,{segments:14}),be(Z,.31,.025,pt("#8a673d",{roughness:1}),0,.4,0,{rx:Math.PI/2}),be(Z,.2,.02,pt("#8a673d",{roughness:1}),0,.55,0,{rx:0,ry:0,rz:0});for(let A=0;A<4;A++)ue(Z,.07,pt(["#b36a3d","#d69c4e","#8e9a57"][A%3],{roughness:1}),-.1+A*.07,.42,.02,{sy:.8});for(let A=0;A<2;A++)ue(t,.17,pt(A?"#d18c3e":"#b76839",{roughness:.95}),-2.9+A*.4,.17,1.95,{sy:.7}),Nt(t,.025,.025,.09,h,-2.9+A*.4,.31,1.95);Nt(t,.26,.29,.42,n,1.5,.21,1.75,{segments:12});for(let A=0;A<7;A++)ue(t,.035,pt("#b84d37",{roughness:.9}),-2.6+Math.sin(A)*.1,2.7-A*.13,-2.3,{sy:1.4});for(let A=0;A<12;A++){const I=f+.35+A/11*(d-.7),B=Math.sin(I)*3.32,xt=Math.cos(I)*3.32,it=new U(new fe(.026,5,4),new Me({color:"#ffd69a",toneMapped:!1}));it.position.set(B,2.9,xt),t.add(it)}const Ht=Fc(t,{warm:"#ffbc74",intensity:2.15,windowColor:"#ffd39a",windowIntensity:.85});Ht.windowLight.position.set(0,2.1,-2.6);let vt=0,Gt=!1,Ot=0,mt=0;const Dt=[{id:"cauldron",label:"Stir the soup"},{id:"gramophone",label:"Wind the gramophone"},{id:"fern",label:"Water the fern"},{id:"herbs",label:"Breathe the herbs"}],Jt={cauldron:"The ladle turns. The soup answers with a bubble and a sigh.",gramophone:"The record crackles; a small orchestra of rain begins.",fern:"The fern unfurls tiny pink stars, one by one.",herbs:"Thyme, rosemary, and something sweeter. Your shoulders drop.",window:"Beyond the glass, the pond is all little silver coins."};function Yt(A){if(A==="cauldron"){vt=4.2;for(const I of St)I.userData.phase=Math.random()}else A==="gramophone"?Gt=!Gt:A==="fern"?Ot=1:A==="herbs"&&(mt=3.2);return Jt[A]||"The round house settles around you like a held breath."}const Pt=Ht.main.intensity;function Qt(A,I){vt=Math.max(0,vt-A),mt=Math.max(0,mt-A),ct.update(I,vt>0?1.25:1),wt.intensity=.78+Math.sin(I*1.4)*.06,Ht.main.intensity=Pt+Math.sin(I*1.1)*.04;for(const it of St){const st=it.userData;st.phase+=A*st.speed*(vt>0?2.4:1),st.phase>1&&(st.phase-=1);const Vt=st.phase,Kt=Math.sin(Math.PI*Vt);it.position.set(st.x,.29+Vt*.035,st.z),it.scale.setScalar(Math.max(.001,Kt)*st.size)}at.update(I,vt>0?1.5:.8);const B=vt>0?Math.sin(I*5.2)*.5+I*.9:Math.sin(I*.5)*.08;Rt.rotation.y+=(B-Rt.rotation.y)*Math.min(1,A*6),Y.rotation.x=vt>0?Math.sin(I*4)*.16:0,Bt.emissiveIntensity=.3+Math.sin(I*1.2)*.08+(vt>0?.12:0),z.rotation.y+=A*(Gt?3.4:.15),nt.update(I,Gt?1:0),Lt.rotation.z=Gt?Math.sin(I*.8)*.003:0,Ot=Math.max(0,Ot-A*.06);const xt=Ot>.02?1:.01;Xt.scale.setScalar(Xt.scale.x+(xt-Xt.scale.x)*Math.min(1,A*2.2)),Tt.rotation.z=Math.sin(I*.9)*.012,D.rotation.z=Math.sin(I*1.1)*(.02+(mt>0?.06:0)),S.rotation.x=Math.sin(I*1.4+.6)*.025,yt.rotation.y=Math.sin(I*.25)*.03,N.rotation.z=Math.sin(I*.6)*.002}return{scene:t,camera:{radius:6.6,theta:.04,phi:1.3,target:new b(.1,1.15,-.2)},hotspots:[_t,bt,te,G,$],actions:Dt,trigger:Yt,update:Qt,hint:"Soup nudges the lid. The gramophone is quiet. The fern could use a drink.",kicker:"The Round House · inside",dispose(){}}}function Du(o,t,e,n,i,s=6){const r=new b().subVectors(e,t),a=r.length(),l=new U(new It(n,n,a,s),i);return l.position.copy(t).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new b(0,1,0),r.normalize()),l.castShadow=!0,l.receiveShadow=!0,o.add(l),l}function W2(o={}){const t=new ua;t.fog=new So("#181d27",.028);const e=pt("#d4bfa1",{map:wn("#7d5638","#523522"),bumpMap:wn("#7d5638","#523522"),bumpScale:.018,roughness:.9}),n=pt("#dccdb7",{map:wn("#4b3320","#2b1a0e"),bumpMap:wn("#4b3320","#2b1a0e"),bumpScale:.018,roughness:.94}),i=pt("#ffffff",{map:ca(),roughness:.98,side:le}),s=pt("#37352f",{roughness:.45,metalness:.6}),r=pt("#c7a25d",{roughness:.3,metalness:.7}),a=pt("#b7794d",{roughness:.4,metalness:.5}),l=pt("#f0e3c8",{roughness:.9}),c=pt("#efe6d1",{roughness:.96}),h=pt("#162238",{roughness:.95}),u=new Ct({map:bo("#3d566a"),bumpMap:bo("#3d566a"),bumpScale:.014,roughness:1,side:le,polygonOffset:!0,polygonOffsetFactor:-1}),d=Math.PI*2-1.35,f=.675,g=new U(new ln(3.15,64),pt("#ffffff",{map:N2(),roughness:.82}));g.rotation.x=-Math.PI/2,g.receiveShadow=!0,t.add(g);const v=new U(new _i(3,3.17,64),n);v.rotation.x=-Math.PI/2,v.position.y=.012,t.add(v);const p=.27,m=1.045,x=3.455,w=new U(new It(3.08,3.14,3.8,40,1,!0,f,Math.PI-p-f),i);w.position.y=1.9,w.receiveShadow=!0,w.castShadow=!0,t.add(w);const y=new U(new It(3.08,3.14,3.8,40,1,!0,Math.PI+p,f+d-Math.PI-p),i);y.position.y=1.9,y.receiveShadow=!0,y.castShadow=!0,t.add(y);const E=new U(new It(3.08,3.14,m,40,1,!0,Math.PI-p,p*2),i);E.position.y=m/2,E.receiveShadow=!0,E.castShadow=!0,t.add(E);const T=new U(new It(3.08,3.14,3.8-x,40,1,!0,Math.PI-p,p*2),i);T.position.y=(x+3.8)/2,T.receiveShadow=!0,T.castShadow=!0,t.add(T);{const gt=new Pn,Zt=.85,de=1.22;gt.moveTo(-Zt,-de),gt.lineTo(Zt,-de),gt.lineTo(Zt,de),gt.lineTo(-Zt,de),gt.closePath();const ti=1.66,Qe=2.41,fn=ti/2,Nn=new Ls;Nn.moveTo(-fn,-Qe/2),Nn.lineTo(fn,-Qe/2),Nn.lineTo(fn,Qe/2-fn),Nn.absarc(0,Qe/2-fn,fn,0,Math.PI,!1),Nn.lineTo(-fn,-Qe/2),gt.holes.push(Nn);const Fs=new di(gt,{depth:.02,bevelEnabled:!1,curveSegments:20}),Ns=new U(Fs,i);Ns.position.set(0,2.25,-3.06),Ns.receiveShadow=!0,t.add(Ns)}const C=new U(new It(3.06,3.1,.95,40,1,!0,f,d),pt("#65462f",{roughness:.93,side:le}));C.position.y=.475,t.add(C);const R=new U(new It(3.09,3.09,.07,40,1,!0,f,d),n);R.position.y=.97,t.add(R);const M=new U(new It(3.11,3.11,.13,40,1,!0,f,Math.PI-p-f),n);M.position.y=3.15,t.add(M);const _=new U(new It(3.11,3.11,.13,40,1,!0,Math.PI+p,f+d-Math.PI-p),n);_.position.y=3.15,t.add(_);const L=new U(new ln(3.1,48),h);L.rotation.x=Math.PI/2,L.position.y=3.82,t.add(L);const F=Lu({count:90,width:5.2,height:5.2,seed:67});F.group.rotation.x=-Math.PI/2,F.group.position.y=3.79,F.setOpacity(.75),t.add(F.group);for(let gt=0;gt<8;gt++){const Zt=gt/8*Mt;Du(t,new b(0,3.78,0),new b(Math.cos(Zt)*3.02,3.22,Math.sin(Zt)*3.02),.045,n,5)}const N=Math.PI*2-.7,X=new U(new Je(3.02,.05,8,48,N),n);X.position.y=3.22,X.rotation.set(Math.PI/2,0,-Math.PI/2+.35),X.castShadow=!0,t.add(X),Nt(t,.1,.14,.62,n,0,3.5,0);for(const gt of[-1,1])Nt(t,.085,.11,3.1,n,gt*2.4,1.55,2.05);dt(t,5.1,.17,.2,n,0,3.08,2.05);const W=new et;W.position.set(0,2.25,-2.98),t.add(W);const $=new Ct({color:"#e6efff",transparent:!0,opacity:.1,roughness:.06,metalness:.05,emissive:new O("#9bbcff"),emissiveIntensity:.03,depthWrite:!1,side:le}),K=Rd({width:1.5,height:2.25,glassMaterial:$,frameMaterial:n,depth:.11});W.add(K.group),dt(W,1.85,.1,.34,e,0,-1.17,.04);for(let gt=0;gt<2;gt++)Nt(W,.06,.07,.15,pt("#809a86",{roughness:.9}),-.5+gt*.16,-1.08,.08);const k=Lu({count:180,width:1.35,height:2,seed:123,color:"#dbe9ff"});k.group.position.set(0,2.28,-2.88),t.add(k.group);const ct=new vn(new Ln({map:Cs("✦"),color:"#a8ccff",transparent:!0,opacity:0,depthWrite:!1,blending:Re,toneMapped:!1}));ct.position.set(0,2.55,-2.86),ct.scale.setScalar(.7),t.add(ct);const lt=new U(new ln(1.75,48),u);lt.rotation.x=-Math.PI/2,lt.scale.set(1.2,1,1),lt.position.set(.15,.016,.2),lt.receiveShadow=!0,t.add(lt);const ut=new et;ut.position.set(-2.72,2.15,-.95),ut.rotation.y=Math.PI/2,t.add(ut),dt(ut,1.5,1.5,.06,n,0,0,0);const Bt=new U(new Gn(1.34,1.34),new Ct({map:F2(),roughness:.85,emissive:new O("#3a568f"),emissiveIntensity:.18}));Bt.position.z=.04,ut.add(Bt);const zt=new et;zt.position.set(-1.75,0,-1.62),zt.rotation.y=.28,t.add(zt),dt(zt,1.95,.09,1,e,0,.82,0);for(const[gt,Zt]of[[-.82,-.34],[.82,-.34],[-.82,.34],[.82,.34]])dt(zt,.07,.78,.07,n,gt,.4,Zt);dt(zt,1.88,.07,.1,n,0,.4,-.38);const St=new et;St.position.set(-.25,.87,.05),St.rotation.y=-.18,zt.add(St),dt(St,.62,.035,.45,n,0,0,0),dt(St,.29,.025,.42,c,-.15,.035,0,{ry:.04}),dt(St,.29,.025,.42,c,.15,.035,0,{ry:-.04});for(let gt=-1;gt<=1;gt+=2){for(let Zt=0;Zt<6;Zt++)dt(St,.17,.003,.008,pt("#7f7462",{roughness:1}),gt*.14,.052,-.13+Zt*.045,{castShadow:!1});dt(St,.07,.004,.03,pt("#9e4d44",{roughness:1}),gt*.16,.052,-.155,{castShadow:!1});for(let Zt=0;Zt<3;Zt++){const de=new U(new fe(.006,4,3),new Me({color:"#6f88b8",toneMapped:!1}));de.position.set(gt*.14+(Zt-1)*.03,.054,.01+Zt*.06),St.add(de)}}const Rt=new et;Rt.position.set(.02,.052,0),St.add(Rt);const Y=dt(Rt,.28,.006,.4,c,.14,0,0,{castShadow:!1});Y.visible=!1;const at=Cn(St,{id:"book",x:0,y:.1,z:0,radius:.35,title:"The star atlas",subtitle:"Every page is a different sky.",label:"Turn the page"});Nt(zt,.055,.06,.12,h,.58,.9,-.22,{segments:8}),Nt(zt,.01,.012,.34,l,.62,1.08,-.24,{rz:-.45});for(let gt=0;gt<3;gt++)ue(zt,.03,pt(gt===1?"#8fa9c6":"#d9c190",{roughness:.8}),.62+gt*.02,1.24+gt*.03,-.24,{sy:.4,castShadow:!1});Nt(zt,.045,.05,.15,l,.38,.94,.26);const _t=new U(new Ge(.025,.07,6),new Me({color:"#ffd998",transparent:!0,opacity:.95,blending:Re,depthWrite:!1,toneMapped:!1}));_t.position.set(.38,1.07,.26),zt.add(_t);const yt=new Wn("#ffc67b",.5,3.5,2);yt.position.set(.38,1.2,.26),zt.add(yt);for(let gt=0;gt<3;gt++)Nt(zt,.045,.045,.65,c,-.75+gt*.1,.87,-.28,{rz:Math.PI/2,ry:.1*gt,segments:8});be(zt,.16,.015,r,.12,.93,-.3,{rx:Math.PI/2,tubularSegments:24}),Nt(zt,.012,.012,.2,r,.12,1,-.3,{rz:.5});const wt=new et;wt.position.set(.3,0,-1.35),wt.rotation.y=-.06,t.add(wt);const Ft=new et;Ft.position.y=1.25,wt.add(Ft);for(let gt=0;gt<3;gt++){const Zt=gt/3*Mt+.5;Du(Ft,new b(0,0,0),new b(Math.cos(Zt)*.55,-1.24,Math.sin(Zt)*.55),.024,n,5)}be(Ft,.12,.025,r,0,0,0,{rx:Math.PI/2});const Lt=new et;Lt.rotation.x=-1.05,Lt.rotation.z=.02,Ft.add(Lt),Nt(Lt,.08,.11,.95,r,0,.38,0,{segments:18}),Nt(Lt,.12,.13,.22,a,0,.85,0,{segments:18}),be(Lt,.12,.02,s,0,.74,0,{rx:Math.PI/2}),ue(Lt,.1,new Ct({color:"#9fbfe0",roughness:.2,metalness:.1,transparent:!0,opacity:.6,emissive:new O("#4b6c9c"),emissiveIntensity:.4}),0,0,0,{sy:.25});const z=Cn(wt,{id:"telescope",x:0,y:1.5,z:0,radius:.55,title:"The brass telescope",subtitle:"Pointed at a particular patch of nothing.",label:"Peer outside"}),Q=new et;Q.position.set(-1.95,0,1),t.add(Q),Nt(Q,.35,.42,.1,n,0,.05,0,{segments:20}),Nt(Q,.12,.16,.72,n,0,.44,0,{segments:14}),Nt(Q,.25,.75,.16,r,0,.88,0,{segments:20});const tt=new et;tt.position.y=1.05,Q.add(tt);const ot=ue(tt,.12,new Ct({color:"#ffd78c",emissive:new O("#ffae4f"),emissiveIntensity:1.4,roughness:.4}),0,.28,0),nt=[],bt=[{radius:.34,speed:.7,size:.042,color:"#7fa9d1",tilt:.06},{radius:.48,speed:.42,size:.055,color:"#c28c70",tilt:-.08},{radius:.64,speed:.25,size:.038,color:"#9c85c2",tilt:.12}];for(const gt of bt){const Zt=new et;Zt.rotation.x=gt.tilt,tt.add(Zt),be(Zt,gt.radius,.005,r,0,.28,0,{rx:Math.PI/2,tubularSegments:40});const de=new et;Zt.add(de);const ti=Nt(de,.008,.008,gt.radius,r,gt.radius/2,.28,0,{rz:Math.PI/2,segments:4});ti.rotation.z=Math.PI/2,ue(de,gt.size,pt(gt.color,{roughness:.5,metalness:.2}),gt.radius,.28,0),nt.push({pivot:de,speed:gt.speed})}be(tt,.72,.015,r,0,.28,0,{rx:Math.PI/2+.16,tubularSegments:40});const ht=new Wn("#ffb964",.5,3,2);ht.position.set(0,1.42,0),Q.add(ht);const Tt=Cn(Q,{id:"orrery",x:0,y:1.25,z:0,radius:.55,title:"The little orrery",subtitle:"The planets are not to scale. Nobody minds.",label:"Spin the orrery"}),Xt=new et;Xt.position.set(-2.86,0,.85),Xt.rotation.y=Math.PI/2,t.add(Xt),dt(Xt,1.35,2.45,.4,n,0,1.22,-.02),dt(Xt,1.2,2.25,.36,pt("#2b211a",{roughness:1}),0,1.2,0);for(let gt=0;gt<4;gt++)dt(Xt,1.2,.055,.4,e,0,.32+gt*.55,0);const te=["#7e4d42","#4d6560","#a27d4d","#5b5e7b","#8a6a4d","#4f6b52"];for(let gt=0;gt<4;gt++){let Zt=-.5;for(;Zt<.5;){const de=.045+Math.random()*.05,ti=.2+Math.random()*.18,Qe=.18+Math.random()*.06;dt(Xt,de,ti,Qe,pt(te[Math.floor(Math.random()*te.length)],{roughness:.9}),Zt+de/2,.38+gt*.55+ti/2,.02,{rz:Math.random()>.85?.12:0}),Zt+=de+.012,Math.random()>.86&&(Zt+=.12)}}for(let gt=0;gt<3;gt++)Nt(Xt,.05,.055,.18,r,-.3+gt*.24,2.3,.03,{segments:10}),ue(Xt,.038,new Me({color:"#b4d7ff",toneMapped:!1}),-.3+gt*.24,2.32,.03);ue(Xt,.09,pt("#b58bce",{roughness:.3,transparent:!0,opacity:.85,emissive:new O("#665080"),emissiveIntensity:.5}),.34,2.34,.02),be(Xt,.11,.012,r,.34,2.34,0,{rx:Math.PI/2});const D=new et;D.position.set(2.45,1.55,.4),D.rotation.z=-.24,D.rotation.y=-.15,t.add(D);for(const gt of[-1,1])dt(D,.07,3.1,.07,n,gt*.28,0,0);for(let gt=0;gt<8;gt++)dt(D,.62,.05,.06,e,0,-1.25+gt*.36,0);const S=new et;S.position.set(2.18,0,-1.35),t.add(S),Nt(S,.42,.5,.16,s,0,.08,0,{segments:18}),ue(S,.42,s,0,.5,0,{sy:1.2}),Nt(S,.14,.18,.12,s,0,.92,0),Nt(S,.12,.12,1.45,s,0,1.7,0),dt(S,.28,.24,.02,pt("#201d19",{roughness:.8}),0,.46,.4),dt(S,.22,.18,.02,pt("#ffb45e",{emissive:new O("#ff9a45"),emissiveIntensity:1.2,roughness:.4}),0,.45,.42),be(S,.38,.02,s,0,.94,0,{rx:Math.PI/2});const G=zc(S,{x:0,y:.3,z:.25,scale:.35,intensity:.8}),q=Cn(S,{id:"stove",x:0,y:.55,z:.35,radius:.45,title:"The little iron stove",subtitle:"Warm as a held hand.",label:"Warm your hands"}),rt=new et;rt.position.set(1.55,0,1.3),rt.rotation.y=-.7,t.add(rt);const Z=pt("#ffffff",{map:fo("#5b6e6e","#425252"),roughness:1}),Ht=pt("#ffffff",{map:fo("#71837f","#566865"),roughness:1});dt(rt,.95,.24,.85,Z,0,.34,0),dt(rt,.82,.12,.72,Ht,0,.49,.02),dt(rt,.95,.85,.22,Z,0,.78,-.37,{rx:-.13}),dt(rt,.95,.1,.2,Ht,0,.8,-.24,{rx:-.13});for(const gt of[-1,1])dt(rt,.18,.4,.82,Z,gt*.5,.55,.02),dt(rt,.19,.08,.78,Ht,gt*.5,.76,.02),dt(rt,.08,.2,.08,n,gt*.37,.1,.28),dt(rt,.08,.2,.08,n,gt*.37,.1,-.28);dt(rt,1.15,.04,.9,pt("#ffffff",{map:fo("#b39361","#8c7045"),roughness:1}),-.05,.56,.13,{ry:.14}),be(rt,.09,.012,r,.23,.72,.31,{rx:0});const vt=new et;vt.position.set(2.35,0,.45),t.add(vt),Nt(vt,.28,.28,.06,e,0,.55,0,{segments:16}),Nt(vt,.045,.065,.52,n,0,.27,0),Nt(vt,.2,.24,.04,n,0,.03,0,{segments:16}),Nt(vt,.06,.05,.09,l,-.05,.62,0),be(vt,.04,.01,l,.02,.65,0,{rx:0});const Gt=[],Ot=[[-1.3,2.62,.55],[1.15,2.82,-.55],[.05,2.42,1.35]];for(let gt=0;gt<Ot.length;gt++){const[Zt,de,ti]=Ot[gt],Qe=new et;Qe.position.set(Zt,de,ti),t.add(Qe),Nt(Qe,.008,.008,.82,s,0,.48,0),be(Qe,.12,.012,r,0,0,0,{rx:Math.PI/2,tubularSegments:18}),be(Qe,.12,.012,r,0,0,0,{rx:0,ry:Math.PI/2,tubularSegments:18}),ue(Qe,.09,new Me({color:"#ffe3aa",toneMapped:!1}),0,0,0);const fn=new vn(new Ln({map:Cs("✦"),color:"#ffd99a",transparent:!0,opacity:.6,depthWrite:!1,blending:Re,toneMapped:!1}));fn.scale.setScalar(.55),Qe.add(fn);const Nn=new Wn("#ffcf8c",.4,3.5,2);Nn.position.y=-.05,Qe.add(Nn),Gt.push({group:Qe,halo:fn,light:Nn,baseY:de,phase:gt*2.1,sway:.05+gt*.015})}for(let gt=0;gt<4;gt++)dt(t,.3,.05+gt*.02,.4,c,2.2,.03+gt*.02,1.9,{ry:.4+gt*.2});Nt(t,.04,.04,.7,c,-2.35,.05,2.1,{rz:Math.PI/2,ry:.4,segments:8}),Nt(t,.035,.035,.55,c,-2.1,.05,2.2,{rz:Math.PI/2,ry:-.3,segments:8});const mt=new et;mt.position.set(2.55,0,2.15),t.add(mt),Nt(mt,.16,.2,.05,n,0,.03,0,{segments:14}),Nt(mt,.02,.025,.22,r,0,.16,0),ue(mt,.18,pt("#7c9379",{roughness:.7}),0,.38,0),be(mt,.21,.012,r,0,.38,0,{rx:.4,rz:.3}),ue(mt,.05,pt("#597a70",{roughness:.8}),.06,.44,.12,{sx:1.4,sy:.7,sz:1.1});const Dt=new et;Dt.position.set(2.72,2.2,-.3),Dt.rotation.y=-Math.PI/2,t.add(Dt),dt(Dt,.62,.48,.05,n,0,0,0);const Jt=new U(new Gn(.53,.39),new Ct({map:Pd(),roughness:.9}));Jt.position.z=.03,Dt.add(Jt);const Yt=new et;Yt.position.set(.72,.86,.05),zt.add(Yt),Nt(Yt,.07,.08,.12,pt("#9b654b",{roughness:.9}),0,.06,0,{segments:10});for(let gt=0;gt<6;gt++){const Zt=gt/6*Mt;ue(Yt,.055,pt("#66836b",{roughness:1}),Math.cos(Zt)*.05,.15+gt%2*.04,Math.sin(Zt)*.05,{sx:1.3,sy:.4,sz:.7,castShadow:!1}).rotation.z=.5}const Pt=Fc(t,{warm:"#ffc27e",intensity:1.85,windowColor:"#8fb0e0",windowIntensity:1});Pt.windowLight.position.set(0,2.4,-2.1),Pt.windowLight.color.set("#9bbcff");let Qt=0,A=0,I=1,B=-1,xt=0;const it=[{id:"telescope",label:"Peer outside"},{id:"orrery",label:"Spin the orrery"},{id:"book",label:"Turn the page"},{id:"stove",label:"Warm your hands"}],st={telescope:"The glass fills with stars. They are closer than they look.",orrery:"The little planets hurry through their private centuries.",book:"The page turns itself. It has been waiting to show you that constellation.",stove:"Warmth climbs your sleeves and settles in your chest.",lantern:"The lantern holds a little piece of captured evening.",chair:"The blanket smells of cedar and cold air."};function Vt(gt){return gt==="telescope"?A=A>.5?0:1:gt==="orrery"?I=I>1.5?1:4:gt==="book"?B=0:gt==="stove"&&(G.update(xt,2.4),Kt=2.2),st[gt]||"The tower keeps its small, starry quiet."}let Kt=0;const Le=Pt.main.intensity,Te=Pt.windowLight.intensity;function Qn(gt,Zt){xt=Zt,Qt+=(A-Qt)*Math.min(1,gt*2.2),k.setOpacity(Qt*.95),ct.material.opacity=Qt*.55,k.group.rotation.z=Math.sin(Zt*.04)*.03+Zt*.006,k.points.rotation.z=Zt*.01;for(const de of k.lines.children)de.rotation.z=Zt*.004;Pt.main.intensity=Le*(1-Qt*.6)+Math.sin(Zt*1.3)*.025,Pt.windowLight.intensity=Te+Qt*.9,Pt.windowLight.color.setRGB(.56-Qt*.2,.69+Qt*.02,1);for(const de of nt)de.pivot.rotation.y+=gt*de.speed*I;if(tt.rotation.y+=gt*.08*I,ot.scale.setScalar(1+Math.sin(Zt*2.2)*.06),ht.intensity=.42+Math.sin(Zt*2.2)*.08,B>=0){B+=gt;const de=ne(B/1.3,0,1);Y.visible=!0,Rt.rotation.y=-ma(de)*Math.PI,Rt.position.y=.052+Math.sin(de*Math.PI)*.12,de>=1&&(B=-1,Y.visible=!1,Rt.rotation.y=0,Rt.position.y=.052)}for(const de of Gt)de.group.position.y=de.baseY+Math.sin(Zt*.55+de.phase)*.05,de.group.rotation.z=Math.sin(Zt*.5+de.phase)*de.sway,de.halo.material.opacity=.42+Math.sin(Zt*2.1+de.phase)*.12,de.light.intensity=.34+Math.sin(Zt*1.7+de.phase)*.08;G.update(Zt,.9+Kt*.4),Kt=Math.max(0,Kt-gt*.9),_t.scale.set(1,.9+Math.sin(Zt*9.3)*.1,1),yt.intensity=.42+Math.sin(Zt*7.1)*.06,F.group.rotation.z=Zt*.002,Xn(Zt)}function Xn(gt){wt.rotation.y=-.06+Math.sin(gt*.3)*.008}return{scene:t,camera:{radius:6.5,theta:-.05,phi:1.3,target:new b(0,1.25,-.1)},hotspots:[z,Tt,at,q],actions:it,trigger:Vt,update:Qn,hint:"A tower full of small heavens. The telescope is pointed at the dark.",kicker:"Fern Tower · inside",dispose(){}}}const X2={hazel:G2,round:V2,tower:W2};class Y2{constructor({canvas:t,onReady:e,onHint:n,onTooltip:i}={}){fi(this,"handlePointerDown",t=>{if(this.isOpen){this.dragging=!0,this.moved=0,this.lastX=t.clientX,this.lastY=t.clientY;try{this.canvas.setPointerCapture(t.pointerId)}catch{}}});fi(this,"handlePointerMove",t=>{if(!this.isOpen)return;if(this.lastClientX=t.clientX,this.lastClientY=t.clientY,this.pointerFromEvent(t),this.dragging){const i=t.clientX-this.lastX,s=t.clientY-this.lastY;this.moved+=Math.abs(i)+Math.abs(s),this.lastX=t.clientX,this.lastY=t.clientY,this.targetTheta=ne(this.targetTheta-i*.0045,-.5,.5),this.targetPhi=ne(this.targetPhi-s*.0035,1.13,1.55),this.onTooltip(null);return}const e=performance.now();if(e-this.lastHoverCheck<45)return;this.lastHoverCheck=e;const n=this.raycastHotspot();n?!this.hovered||this.hovered.id!==n.data.id?this.setHovered(n):this.onTooltip({title:n.data.title,subtitle:n.data.subtitle,x:t.clientX,y:t.clientY}):this.hovered&&this.setHovered(null)});fi(this,"handlePointerUp",t=>{if(this.isOpen){if(this.dragging&&this.moved<7){this.pointerFromEvent(t),this.lastClientX=t.clientX,this.lastClientY=t.clientY;const e=this.raycastHotspot();e&&(this.trigger(e.data.id),this.onTooltip({title:e.data.title,subtitle:"Click to look closer",x:t.clientX,y:t.clientY}))}this.dragging=!1}});this.canvas=t,this.onReady=e||(()=>{}),this.onHint=n||(()=>{}),this.onTooltip=i||(()=>{}),this.isOpen=!1,this.currentId=null,this.worldScene=null,this.scenes={},this.current=null,this.elapsed=0,this.raycaster=new wd,this.pointer=new ft,this.dragging=!1,this.moved=0,this.lastX=0,this.lastY=0,this.hovered=null,this.hoveredObject=null,this.lastHoverCheck=0,this.renderer=new Td({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.autoClear=!1,this.renderer.outputColorSpace=je,this.renderer.toneMapping=gc,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mc,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.pixelRatio),this.camera=new An(40,1,.1,60),this.worldCamera=new An(40,1,.1,420),this.targetTheta=0,this.theta=0,this.targetPhi=1.35,this.phi=1.35,this.targetRadius=6.5,this.radius=6.5,this.cameraTarget=new b(0,1.3,0),this.worldScale=1.35,this.hoverHalo=new vn(new Ln({map:Uc(),color:"#ffdda0",transparent:!0,opacity:0,depthWrite:!1,blending:Re,toneMapped:!1})),this.hoverHalo.scale.setScalar(.55),this.hoverHalo.visible=!1,this.bind(),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t.parentElement||t),window.addEventListener("resize",()=>this.resize())}bind(){this.canvas.addEventListener("pointerdown",this.handlePointerDown),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("pointercancel",this.handlePointerUp),this.canvas.addEventListener("pointerleave",()=>{this.dragging||this.setHovered(null)}),this.canvas.addEventListener("wheel",t=>{this.isOpen&&(t.preventDefault(),this.targetRadius=ne(this.targetRadius+t.deltaY*.0032,5.1,8.4))},{passive:!1})}setWorld(t){this.worldScene=t}buildScene(t){const e=X2[t];if(!e)return null;const n=e({});return n.scene.add(this.hoverHalo),n.scene.userData.hotspotList=n.hotspots,this.scenes[t]=n,n}open(t){const e=this.scenes[t]||this.buildScene(t);e&&(this.currentId=t,this.current=e,this.isOpen=!0,this.elapsed=0,this.setHovered(null),this.cameraTarget.copy(e.camera.target),this.targetTheta=e.camera.theta,this.theta=e.camera.theta,this.targetPhi=e.camera.phi,this.phi=e.camera.phi,this.targetRadius=e.camera.radius,this.radius=e.camera.radius,this.updateCamera(1),requestAnimationFrame(()=>this.resize()),window.setTimeout(()=>this.resize(),120),this.onReady(e))}close(){this.isOpen=!1,this.setHovered(null),this.dragging=!1}resize(){!this.current&&this.isOpen;const t=this.canvas.parentElement,e=Math.max(1,t?t.clientWidth:this.canvas.clientWidth),n=Math.max(1,t?t.clientHeight:this.canvas.clientHeight);this.renderer.setSize(e,n,!1),this.renderer.setPixelRatio(this.pixelRatio),this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}updateCamera(t){const e=Math.min(1,t*9);this.theta+=(this.targetTheta-this.theta)*e,this.phi+=(this.targetPhi-this.phi)*e,this.radius+=(this.targetRadius-this.radius)*e;const n=Math.sin(this.phi);this.camera.position.set(this.cameraTarget.x+this.radius*n*Math.sin(this.theta),this.cameraTarget.y+this.radius*Math.cos(this.phi),this.cameraTarget.z+this.radius*n*Math.cos(this.theta)),this.camera.lookAt(this.cameraTarget)}pointerFromEvent(t){const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1}raycastHotspot(){if(!this.current)return null;this.raycaster.setFromCamera(this.pointer,this.camera);const t=this.raycaster.intersectObjects(this.current.hotspots,!1);if(!t.length)return null;const e=t[0].object;return e.userData.hotspot?{object:e,data:e.userData.hotspot}:null}setHovered(t){if(!t){this.hovered=null,this.hoveredObject=null,this.hoverHalo.visible=!1,this.hoverHalo.material.opacity=0,this.canvas.style.cursor="grab",this.onTooltip(null);return}this.hovered=t.data,this.hoveredObject=t.object,this.hoverHalo.visible=!0,this.canvas.style.cursor="pointer",this.onTooltip({title:t.data.title,subtitle:t.data.subtitle,x:this.lastClientX,y:this.lastClientY})}trigger(t){if(!this.current)return;const e=this.current.trigger(t);e&&this.onHint(e,t),this.setHovered(this.hovered?{object:this.hoveredObject,data:this.hovered}:null)}triggerAction(t){this.trigger(t)}update(t){if(!(!this.isOpen||!this.current)&&(this.elapsed+=t,this.updateCamera(t),this.current.update(t,this.elapsed),this.hoveredObject)){const e=new b;this.hoveredObject.getWorldPosition(e),this.hoverHalo.position.copy(e),this.hoverHalo.material.opacity=.3+Math.sin(this.elapsed*3.2)*.08,this.hoverHalo.scale.setScalar(.5+Math.sin(this.elapsed*2.4)*.04)}}render(){if(this.current){if(this.renderer.clear(!0,!0,!0),this.worldScene){const t=this.worldCamera,e=this.worldScale;t.position.set(this.cameraTarget.x+(this.camera.position.x-this.cameraTarget.x)*e,this.cameraTarget.y+(this.camera.position.y-this.cameraTarget.y)*e,this.cameraTarget.z+(this.camera.position.z-this.cameraTarget.z)*e),t.quaternion.copy(this.camera.quaternion),t.fov=this.camera.fov,t.aspect=this.camera.aspect,t.updateProjectionMatrix(),this.renderer.render(this.worldScene,t),this.renderer.clearDepth()}this.renderer.render(this.current.scene,this.camera)}}dispose(){this.resizeObserver.disconnect(),this.renderer.dispose()}}const ji=()=>new Promise(o=>requestAnimationFrame(()=>o()));function q2(){const o=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile|Silk/i.test(o),e=navigator.hardwareConcurrency||8,n=navigator.deviceMemory||8,i=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;return t||e<=4||n<=4||i}const si=q2();let He,oi,Qi,Ss,Ts,Ii,Es,ri,lo,nn,tr,Li,cn,sn,re,ml=!1,fc=0,$e=0;const $2=document.getElementById("scene");re=new z2({onTool:o=>{cn&&cn.setTool(o)},onWeather:o=>{if(!nn)return;nn.setWeather(o);const t=ra[o]?ra[o].blurb:"";if(t){const e={sunny:"☀",rainy:"☂",snowy:"❄",stormy:"ϟ"};re.toast(t,{kind:"weather",icon:e[o]||""})}},onTime:o=>{nn&&(nn.setTime(o),nn.setAuto(!1),re.setAuto(!1))},onAuto:o=>{nn&&(nn.setAuto(o),re.setAuto(o))},onReset:()=>Id(),onInteriorClose:()=>Nc()});async function Z2(){if(!ml){ml=!0;try{if(re.setLoadingProgress(.08),await ji(),He=new Vv({container:$2,lowPower:si}),!He.renderer)throw new Error("WebGL could not start.");re.setLoadingProgress(.18),await ji(),oi=new i2({lowPower:si}),He.scene.add(oi.group),re.setLoadingProgress(.3),await ji(),Qi=new a2({terrain:oi,lowPower:si}),He.scene.add(Qi.group),Ss=new h2({lowPower:si}),He.scene.add(Ss.group),re.setLoadingProgress(.43),await ji(),Ts=new v2({lowPower:si}),He.scene.add(Ts.group),Ii=new f2({terrain:oi,lowPower:si}),He.scene.add(Ii.root),Qi.attachTreeSource(Ii),Ii.plantFloatingGrass(Qi.floatingGrassSpots),Es=new x2({lowPower:si}),He.scene.add(Es.group),re.setLoadingProgress(.57),await ji(),Li=new D2({scene:He.scene,lowPower:si}),ri=new y2({scene:He.scene,island:Qi,onCollect:(o,t)=>{Li.burst(t,o.color,38,2.8),Li.sparkle(t,"#fff3cf",24),re.setRelicFound(o.id);const e=ri.getData().length;re.toast(`${o.name} found · ${ri.foundCount} of ${e}`,{kind:"relic",icon:"✦",duration:4200})},onAllFound:()=>{window.setTimeout(()=>{Li.fireflyFlourish(new b(0,2.2,0)),re.toast("All five relics found. The island hums with an old, quiet joy.",{kind:"magic",icon:"✺",duration:7e3}),re.toggleRelics(!0)},900)}}),re.setLoadingProgress(.68),await ji(),lo=new T2({lowPower:si}),He.scene.add(lo.group),nn=new C2({scene:He.scene,renderer:He.renderer,lowPower:si}),tr=new P2({scene:He.scene,lowPower:si,onFlash:o=>{nn&&nn.flash(o)}}),re.setLoadingProgress(.8),await ji(),sn=new Y2({canvas:document.getElementById("interior-canvas"),onReady:o=>{re.setInteriorReady(),re.setInteriorKicker(o.kicker||"Inside the village"),re.setInteriorHint(o.hint||""),re.setInteriorActions(o.actions||[],t=>{sn&&sn.triggerAction(t)})},onHint:o=>{re.setInteriorHint(o)},onTooltip:o=>{re.showInteriorTooltip(o)}}),sn.setWorld(He.scene),cn=new I2({engine:He,terrain:oi,village:Ts,collectibles:ri,clouds:Es,vegetation:Ii,effects:Li,isBlocked:()=>!!(sn&&sn.isOpen),onHouseClick:o=>Iu(o),onCollect:o=>ri.collect(o),onPlant:o=>{o==="tree"?re.toast("A tree takes root, and the island grows a little wilder.",{kind:"hint",duration:2500}):o==="grass"&&re.toast("A little more green in the meadow.",{kind:"hint",duration:1600})},onBuild:(o,t)=>{o==="house"&&t&&re.toast(`${t.name} rises from the meadow.`,{kind:"magic",icon:"⌂",duration:3e3})},onRemove:o=>{o&&(o.kind==="house"?re.toast(`${o.house.name} settles back into the meadow.`,{kind:"hint",duration:2400}):o.kind==="tree"?re.toast("The tree is cleared, and the light comes through.",{kind:"hint",duration:2e3}):o.kind==="grass"?re.toast("The meadow smooths over.",{kind:"hint",duration:1500}):o.kind==="flower"&&re.toast("The wildflowers are gathered away.",{kind:"hint",duration:1500}))},onCloudGrab:()=>{re.hideTooltip()},onTooltip:o=>{o?re.showTooltip(o):re.hideTooltip()},onHint:o=>{o&&re.toast(o,{kind:"hint",duration:2600})}}),He.onPixelRatioChange=o=>{Li.setPixelRatio(o),lo.setPixelRatio(o),nn&&(nn.starMaterial.uniforms.uPixelRatio.value=o)},re.setRelicItems(ri.getData()),re.setWeather("sunny"),re.setAuto(!0),re.setTool("explore"),cn.setTool("explore"),oi.snowUniform.value=0,re.setLoadingProgress(1),await ji(),re.hideLoading(),window.setTimeout(()=>{document.getElementById("app").classList.add("ready")},250),window.__tiny={engine:He,terrain:oi,island:Qi,water:Ss,village:Ts,vegetation:Ii,clouds:Es,collectibles:ri,wildlife:lo,atmosphere:nn,weather:tr,effects:Li,interactions:cn,interiorView:sn,ui:re,openInterior:Iu,closeInterior:Nc,resetWorld:Id},fc=performance.now(),requestAnimationFrame(Ud)}catch(o){console.error(o),ml=!1;const t=document.getElementById("loading");if(t){t.classList.add("error");const e=t.querySelector("p"),n=document.getElementById("loading-fill");e&&(e.textContent="This browser could not grow the island. WebGL 2 is required."),n&&(n.style.width="0%")}}}}function Iu(o){sn&&(re.hideTooltip(),cn&&cn.hideHover(),re.openInterior(o,{kicker:"A door left ajar",hint:"Looking around…"}),sn.open(o.interiorId||o.id),cn&&cn.setEnabled(!1))}function Nc(){sn&&(sn.close(),re.closeInterior(),cn&&cn.setEnabled(!0))}function Id(){ri&&(sn&&sn.isOpen&&Nc(),ri.reset(),Ii.clearPlanted(),Ts.resetHouses(),Es.reset(),tr.reset(),nn.setWeather("sunny"),nn.setTime(17.05),nn.setAuto(!0),cn&&(cn.hideHover(),cn.setTool("explore")),re.setWeather("sunny"),re.setAuto(!0),re.setTool("explore"),re.resetRelics(),He.flyHome(1.8),re.toast("The island settles back into its first evening.",{kind:"magic",icon:"✦",duration:3600}))}function Ud(o){if(requestAnimationFrame(Ud),!He||!nn)return;const t=Math.min(.05,Math.max(1e-4,(o-fc)/1e3||.016));if(fc=o,sn&&sn.isOpen){$e+=t;const n=nn.update(t);tr.update(t,$e,n),Ss.update(t,$e),Ss.sync({skyColor:n.skyColor,sunColor:n.sunColor,sunDir:n.sunDir,rain:n.rain,night:n.night,time:$e,freeze:n.snow,snow:n.snow}),oi.update(t,$e),oi.snowUniform.value=n.snow,Ii.update(t,$e,{wind:n.wind,snow:n.snow}),Ts.update(t,$e,{wind:n.wind,night:n.nightGlow,snow:n.snow}),Es.update(t,$e,n),ri.update(t,$e,n),lo.update(t,$e,n),Li.update(t),Qi.update(t,$e,{wind:n.wind,snow:n.snow}),sn.update(t),sn.render(),re.update(n);return}$e+=t;const e=nn.update(t);tr.update(t,$e,e),Ss.update(t,$e),Ss.sync({skyColor:e.skyColor,sunColor:e.sunColor,sunDir:e.sunDir,rain:e.rain,night:e.night,time:$e,freeze:e.snow,snow:e.snow}),oi.update(t,$e),oi.snowUniform.value=e.snow,Ii.update(t,$e,{wind:e.wind,snow:e.snow}),Ts.update(t,$e,{wind:e.wind,night:e.nightGlow,snow:e.snow}),Es.update(t,$e,e),ri.update(t,$e,e),lo.update(t,$e,e),Li.update(t),Qi.update(t,$e,{wind:e.wind,snow:e.snow}),cn&&cn.update(t),He.update(t),He.noteFrame(t),He.render(),re.update(e)}window.addEventListener("beforeunload",()=>{He&&He.dispose(),sn&&sn.dispose(),cn&&cn.dispose()});Z2();
