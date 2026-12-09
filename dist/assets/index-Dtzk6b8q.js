var Od=Object.defineProperty;var kd=(o,t,e)=>t in o?Od(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var oi=(o,t,e)=>kd(o,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rc="180",Js={ROTATE:0,DOLLY:1,PAN:2},$s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bd=0,zc=1,Hd=2,Ru=1,ac=2,Si=3,Ki=0,fn=1,oe=2,$i=0,ni=1,Te=2,Fc=3,Oc=4,Gd=5,us=100,Vd=101,Wd=102,Xd=103,Yd=104,qd=200,$d=201,Zd=202,jd=203,rl=204,al=205,Kd=206,Jd=207,Qd=208,tf=209,ef=210,nf=211,sf=212,of=213,rf=214,ll=0,cl=1,hl=2,eo=3,ul=4,dl=5,fl=6,pl=7,Lu=0,af=1,lf=2,Zi=0,cf=1,hf=2,uf=3,lc=4,df=5,ff=6,pf=7,Du=300,no=301,io=302,ml=303,gl=304,Qr=306,ws=1e3,ps=1001,vl=1002,zn=1003,mf=1004,Zo=1005,Sn=1006,ca=1007,Wi=1008,ii=1009,Iu=1010,Uu=1011,Do=1012,cc=1013,bs=1014,ci=1015,Vo=1016,hc=1017,uc=1018,Io=1020,Nu=35902,zu=35899,Fu=1021,Ou=1022,Wn=1023,Uo=1026,No=1027,dc=1028,fc=1029,ku=1030,pc=1031,mc=1033,Ur=33776,Nr=33777,zr=33778,Fr=33779,xl=35840,_l=35841,yl=35842,Ml=35843,wl=36196,bl=37492,Sl=37496,Tl=37808,El=37809,Al=37810,Cl=37811,Pl=37812,Rl=37813,Ll=37814,Dl=37815,Il=37816,Ul=37817,Nl=37818,zl=37819,Fl=37820,Ol=37821,kl=36492,Bl=36494,Hl=36495,Gl=36283,Vl=36284,Wl=36285,Xl=36286,gf=3200,Yl=3201,Bu=0,vf=1,Gi="",ke="srgb",so="srgb-linear",Gr="linear",Ce="srgb",Cs=7680,kc=519,xf=512,_f=513,yf=514,Hu=515,Mf=516,wf=517,bf=518,Sf=519,ql=35044,Tf=35048,Bc="300 es",hi=2e3,Vr=2001;class Ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Or=Math.PI/180,$l=180/Math.PI;function Ri(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[o&255]+hn[o>>8&255]+hn[o>>16&255]+hn[o>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function de(o,t,e){return Math.max(t,Math.min(e,o))}function Ef(o,t){return(o%t+t)%t}function ha(o,t,e){return(1-e)*o+e*t}function li(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Pe(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Af={DEG2RAD:Or};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=s[r+0],f=s[r+1],g=s[r+2],v=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let p=1-a;const m=l*d+c*f+u*g+h*v,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const E=Math.sqrt(y),T=Math.atan2(E,m*x);p=Math.sin(p*T)/E,a=Math.sin(a*T)/E}const _=a*x;if(l=l*p+d*_,c=c*p+f*_,u=u*p+g*_,h=h*p+v*_,p===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-a*f,t[e+2]=c*g+u*f+a*d-l*h,t[e+3]=u*g-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*a+i*c-s*l,this._y=i*u+r*l+s*a-n*c,this._z=s*u+r*c+n*l-i*a,this._w=r*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(t=0,e=0,n=0){S.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),u=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+l*c+r*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ua.copy(this).projectOnVector(t),this.sub(ua)}reflect(t){return this.sub(ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ua=new S,Hc=new Ze;class ce{constructor(t,e,n,i,s,r,a,l,c){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c)}set(t,e,n,i,s,r,a,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],x=i[1],y=i[4],_=i[7],E=i[2],T=i[5],C=i[8];return s[0]=r*v+a*x+l*E,s[3]=r*p+a*y+l*T,s[6]=r*m+a*_+l*C,s[1]=c*v+u*x+h*E,s[4]=c*p+u*y+h*T,s[7]=c*m+u*_+h*C,s[2]=d*v+f*x+g*E,s[5]=d*p+f*y+g*T,s[8]=d*m+f*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*a*c-n*s*u+n*a*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*r-a*c,d=a*l-u*s,f=c*s-r*l,g=e*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(i*c-u*n)*v,t[2]=(a*n-i*r)*v,t[3]=d*v,t[4]=(u*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const da=new ce;function Gu(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Wr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Cf(){const o=Wr("canvas");return o.style.display="block",o}const Gc={};function zo(o){o in Gc||(Gc[o]=!0,console.warn(o))}function Pf(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Vc=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){const o={enabled:!0,workingColorSpace:so,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ce&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ce&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?Gr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return zo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return zo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[so]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),o}const be=Rf();function Li(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Qs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ps;class Lf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Wr("canvas")),Ps.width=t.width,Ps.height=t.height;const i=Ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Li(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Df=0;class gc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(fa(i[r].image)):s.push(fa(i[r]))}else s=fa(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function fa(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Lf.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let If=0;const pa=new S;class pn extends Ts{constructor(t=pn.DEFAULT_IMAGE,e=pn.DEFAULT_MAPPING,n=ps,i=ps,s=Sn,r=Wi,a=Wn,l=ii,c=pn.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Ri(),this.name="",this.source=new gc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pa).x}get height(){return this.source.getSize(pa).y}get depth(){return this.source.getSize(pa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Du;pn.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,i=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(f+1)/2,E=(m+1)/2,T=(u+d)/4,C=(h+v)/4,R=(g+p)/4;return y>_&&y>E?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=C/n):_>E?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=T/i,s=R/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=C/s,i=R/s),this.set(n,i,s,e),this}let x=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uf extends Ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new pn(i);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new gc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends Uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vu extends pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=zn,this.minFilter=zn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nf extends pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=zn,this.minFilter=zn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Es{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Yn):Yn.fromBufferAttribute(s,r),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(po),Ko.subVectors(this.max,po),Rs.subVectors(t.a,po),Ls.subVectors(t.b,po),Ds.subVectors(t.c,po),Ii.subVectors(Ls,Rs),Ui.subVectors(Ds,Ls),is.subVectors(Rs,Ds);let e=[0,-Ii.z,Ii.y,0,-Ui.z,Ui.y,0,-is.z,is.y,Ii.z,0,-Ii.x,Ui.z,0,-Ui.x,is.z,0,-is.x,-Ii.y,Ii.x,0,-Ui.y,Ui.x,0,-is.y,is.x,0];return!ma(e,Rs,Ls,Ds,Ko)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,Rs,Ls,Ds,Ko))?!1:(Jo.crossVectors(Ii,Ui),e=[Jo.x,Jo.y,Jo.z],ma(e,Rs,Ls,Ds,Ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const xi=[new S,new S,new S,new S,new S,new S,new S,new S],Yn=new S,jo=new Es,Rs=new S,Ls=new S,Ds=new S,Ii=new S,Ui=new S,is=new S,po=new S,Ko=new S,Jo=new S,ss=new S;function ma(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){ss.fromArray(o,s);const a=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),u=n.dot(ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const zf=new Es,mo=new S,ga=new S;class di{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mo.subVectors(t,this.center);const e=mo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(mo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mo.copy(t.center).add(ga)),this.expandByPoint(mo.copy(t.center).sub(ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const _i=new S,va=new S,Qo=new S,Ni=new S,xa=new S,tr=new S,_a=new S;class Wo{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){va.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(va);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Qo),a=Ni.dot(this.direction),l=-Ni.dot(Qo),c=Ni.lengthSq(),u=Math.abs(1-r*r);let h,d,f,g;if(u>0)if(h=r*l-a,d=r*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+r*d+2*a)+d*(r*h+d+2*l)+c}else d=s,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(va).addScaledVector(Qo,d),f}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const n=_i.dot(this.direction),i=_i.dot(_i)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,i,s){xa.subVectors(e,t),tr.subVectors(n,t),_a.crossVectors(xa,tr);let r=this.direction.dot(_a),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ni.subVectors(this.origin,t);const l=a*this.direction.dot(tr.crossVectors(Ni,tr));if(l<0)return null;const c=a*this.direction.dot(xa.cross(Ni));if(c<0||l+c>r)return null;const u=-a*Ni.dot(_a);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,n,i,s,r,a,l,c,u,h,d,f,g,v,p){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c,u,h,d,f,g,v,p)}set(t,e,n,i,s,r,a,l,c,u,h,d,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Is.setFromMatrixColumn(t,0).length(),s=1/Is.setFromMatrixColumn(t,1).length(),r=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=r*u,f=r*h,g=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d+v*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d-v*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*u,e[9]=v-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*u,f=r*h,g=a*u,v=a*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=r*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ff,t,Of)}lookAt(t,e,n){const i=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),zi.crossVectors(n,Un),zi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),zi.crossVectors(n,Un)),zi.normalize(),er.crossVectors(Un,zi),i[0]=zi.x,i[4]=er.x,i[8]=Un.x,i[1]=zi.y,i[5]=er.y,i[9]=Un.y,i[2]=zi.z,i[6]=er.z,i[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],y=n[7],_=n[11],E=n[15],T=i[0],C=i[4],R=i[8],w=i[12],M=i[1],L=i[5],U=i[9],O=i[13],j=i[2],H=i[6],Y=i[10],it=i[14],$=i[3],pt=i[7],St=i[11],At=i[15];return s[0]=r*T+a*M+l*j+c*$,s[4]=r*C+a*L+l*H+c*pt,s[8]=r*R+a*U+l*Y+c*St,s[12]=r*w+a*O+l*it+c*At,s[1]=u*T+h*M+d*j+f*$,s[5]=u*C+h*L+d*H+f*pt,s[9]=u*R+h*U+d*Y+f*St,s[13]=u*w+h*O+d*it+f*At,s[2]=g*T+v*M+p*j+m*$,s[6]=g*C+v*L+p*H+m*pt,s[10]=g*R+v*U+p*Y+m*St,s[14]=g*w+v*O+p*it+m*At,s[3]=x*T+y*M+_*j+E*$,s[7]=x*C+y*L+_*H+E*pt,s[11]=x*R+y*U+_*Y+E*St,s[15]=x*w+y*O+_*it+E*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+s*l*h-i*c*h-s*a*d+n*c*d+i*a*f-n*l*f)+v*(+e*l*f-e*c*d+s*r*d-i*r*f+i*c*u-s*l*u)+p*(+e*c*h-e*a*f-s*r*h+n*r*f+s*a*u-n*c*u)+m*(-i*a*u-e*l*h+e*a*d+i*r*h-n*r*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=h*p*c-v*d*c+v*l*f-a*p*f-h*l*m+a*d*m,y=g*d*c-u*p*c-g*l*f+r*p*f+u*l*m-r*d*m,_=u*v*c-g*h*c+g*a*f-r*v*f-u*a*m+r*h*m,E=g*h*l-u*v*l-g*a*d+r*v*d+u*a*p-r*h*p,T=e*x+n*y+i*_+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=x*C,t[1]=(v*d*s-h*p*s-v*i*f+n*p*f+h*i*m-n*d*m)*C,t[2]=(a*p*s-v*l*s+v*i*c-n*p*c-a*i*m+n*l*m)*C,t[3]=(h*l*s-a*d*s-h*i*c+n*d*c+a*i*f-n*l*f)*C,t[4]=y*C,t[5]=(u*p*s-g*d*s+g*i*f-e*p*f-u*i*m+e*d*m)*C,t[6]=(g*l*s-r*p*s-g*i*c+e*p*c+r*i*m-e*l*m)*C,t[7]=(r*d*s-u*l*s+u*i*c-e*d*c-r*i*f+e*l*f)*C,t[8]=_*C,t[9]=(g*h*s-u*v*s-g*n*f+e*v*f+u*n*m-e*h*m)*C,t[10]=(r*v*s-g*a*s+g*n*c-e*v*c-r*n*m+e*a*m)*C,t[11]=(u*a*s-r*h*s-u*n*c+e*h*c+r*n*f-e*a*f)*C,t[12]=E*C,t[13]=(u*v*i-g*h*i+g*n*d-e*v*d-u*n*p+e*h*p)*C,t[14]=(g*a*i-r*v*i-g*n*l+e*v*l+r*n*p-e*a*p)*C,t[15]=(r*h*i-u*a*i+u*n*l-e*h*l-r*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,u=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*r,0,c*l-i*a,u*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,u=r+r,h=a+a,d=s*c,f=s*u,g=s*h,v=r*u,p=r*h,m=a*h,x=l*c,y=l*u,_=l*h,E=n.x,T=n.y,C=n.z;return i[0]=(1-(v+m))*E,i[1]=(f+_)*E,i[2]=(g-y)*E,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(d+m))*T,i[6]=(p+x)*T,i[7]=0,i[8]=(g+y)*C,i[9]=(p-x)*C,i[10]=(1-(d+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Is.set(i[0],i[1],i[2]).length();const r=Is.set(i[4],i[5],i[6]).length(),a=Is.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],qn.copy(this);const c=1/s,u=1/r,h=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,e.setFromRotationMatrix(qn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=hi,l=!1){const c=this.elements,u=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,v;if(l)g=s/(r-s),v=r*s/(r-s);else if(a===hi)g=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===Vr)g=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=hi,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,v;if(l)g=1/(r-s),v=r/(r-s);else if(a===hi)g=-2/(r-s),v=-(r+s)/(r-s);else if(a===Vr)g=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Is=new S,qn=new Se,Ff=new S(0,0,0),Of=new S(1,1,1),zi=new S,er=new S,Un=new S,Xc=new Se,Yc=new Ze;class Fn{constructor(t=0,e=0,n=0,i=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class vc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kf=0;const qc=new S,Us=new Ze,yi=new Se,nr=new S,go=new S,Bf=new S,Hf=new Ze,$c=new S(1,0,0),Zc=new S(0,1,0),jc=new S(0,0,1),Kc={type:"added"},Gf={type:"removed"},Ns={type:"childadded",child:null},ya={type:"childremoved",child:null};class Be extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new S,e=new Fn,n=new Ze,i=new S(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Se},normalMatrix:{value:new ce}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(Zc,t)}rotateZ(t){return this.rotateOnAxis(jc,t)}translateOnAxis(t,e){return qc.copy(t).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(Zc,t)}translateZ(t){return this.translateOnAxis(jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(go,nr,this.up):yi.lookAt(nr,go,this.up),this.quaternion.setFromRotationMatrix(yi),i&&(yi.extractRotation(i.matrixWorld),Us.setFromRotationMatrix(yi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gf),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,t,Bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Be.DEFAULT_UP=new S(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new S,Mi=new S,Ma=new S,wi=new S,zs=new S,Fs=new S,Jc=new S,wa=new S,ba=new S,Sa=new S,Ta=new De,Ea=new De,Aa=new De;class Vn{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),$n.subVectors(t,e),i.cross($n);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){$n.subVectors(i,e),Mi.subVectors(n,e),Ma.subVectors(t,e);const r=$n.dot($n),a=$n.dot(Mi),l=$n.dot(Ma),c=Mi.dot(Mi),u=Mi.dot(Ma),h=r*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,g=(r*u-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wi.x),l.addScaledVector(r,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return Ta.setScalar(0),Ea.setScalar(0),Aa.setScalar(0),Ta.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),Aa.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Ta,s.x),r.addScaledVector(Ea,s.y),r.addScaledVector(Aa,s.z),r}static isFrontFacing(t,e,n,i){return $n.subVectors(n,e),Mi.subVectors(t,e),$n.cross(Mi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),$n.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Vn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,a;zs.subVectors(i,n),Fs.subVectors(s,n),wa.subVectors(t,n);const l=zs.dot(wa),c=Fs.dot(wa);if(l<=0&&c<=0)return e.copy(n);ba.subVectors(t,i);const u=zs.dot(ba),h=Fs.dot(ba);if(u>=0&&h<=u)return e.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(zs,r);Sa.subVectors(t,s);const f=zs.dot(Sa),g=Fs.dot(Sa);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Fs,a);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Jc.subVectors(s,i),a=(h-u)/(h-u+(f-g)),e.copy(i).addScaledVector(Jc,a);const m=1/(p+v+d);return r=v*m,a=d*m,e.copy(n).addScaledVector(zs,r).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ir={h:0,s:0,l:0};function Ca(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class Z{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=be.workingColorSpace){if(t=Ef(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ca(r,s,t+1/3),this.g=Ca(r,s,t),this.b=Ca(r,s,t-1/3)}return be.colorSpaceToWorking(this,i),this}setStyle(t,e=ke){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const n=Wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return be.workingToColorSpace(un.copy(this),t),Math.round(de(un.r*255,0,255))*65536+Math.round(de(un.g*255,0,255))*256+Math.round(de(un.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(un.copy(this),e);const n=un.r,i=un.g,s=un.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=u<=.5?h/(r+a):h/(2-r-a),r){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=ke){be.workingToColorSpace(un.copy(this),t);const e=un.r,n=un.g,i=un.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(ir);const n=ha(Fi.h,ir.h,e),i=ha(Fi.s,ir.s,e),s=ha(Fi.l,ir.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new Z;Z.NAMES=Wu;let Vf=0;class ts extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=ni,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ni&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rl&&(n.blendSrc=this.blendSrc),this.blendDst!==al&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class me extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new S,sr=new ht;let Wf=0;class ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ql,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ql&&(t.usage=this.usage),t}}class Xu extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Yu extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Dt extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xf=0;const Hn=new Se,Pa=new Be,Os=new S,Nn=new Es,vo=new Es,nn=new S;class ie extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gu(t)?Yu:Xu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ce().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Pa.lookAt(t),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Dt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Nn.min,vo.min),Nn.expandByPoint(nn),nn.addVectors(Nn.max,vo.max),Nn.expandByPoint(nn)):(Nn.expandByPoint(vo.min),Nn.expandByPoint(vo.max))}Nn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)nn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(nn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)nn.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(t,c),nn.add(Os)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new S,l[R]=new S;const c=new S,u=new S,h=new S,d=new ht,f=new ht,g=new ht,v=new S,p=new S;function m(R,w,M){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(L),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(L),a[R].add(v),a[w].add(v),a[M].add(v),l[R].add(p),l[w].add(p),l[M].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,w=x.length;R<w;++R){const M=x[R],L=M.start,U=M.count;for(let O=L,j=L+U;O<j;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new S,_=new S,E=new S,T=new S;function C(R){E.fromBufferAttribute(i,R),T.copy(E);const w=a[R];y.copy(w),y.sub(E.multiplyScalar(E.dot(w))).normalize(),_.crossVectors(T,w);const L=_.dot(l[R])<0?-1:1;r.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,w=x.length;R<w;++R){const M=x[R],L=M.start,U=M.count;for(let O=L,j=L+U;O<j;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new S,s=new S,r=new S,a=new S,l=new S,c=new S,u=new S,h=new S;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),u.subVectors(r,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new ge(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ie,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qc=new Se,os=new Wo,or=new di,th=new S,rr=new S,ar=new S,lr=new S,Ra=new S,cr=new S,eh=new S,hr=new S;class D extends Be{constructor(t=new ie,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){cr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Ra.fromBufferAttribute(h,t),r?cr.addScaledVector(Ra,u):cr.addScaledVector(Ra.sub(e),u))}e.add(cr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(s),os.copy(t.ray).recast(t.near),!(or.containsPoint(os.origin)===!1&&(os.intersectSphere(or,th)===null||os.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(Qc.copy(s).invert(),os.copy(t.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,E=y;_<E;_+=3){const T=a.getX(_),C=a.getX(_+1),R=a.getX(_+2);i=ur(this,m,t,n,c,u,h,T,C,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);i=ur(this,r,t,n,c,u,h,x,y,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,E=y;_<E;_+=3){const T=_,C=_+1,R=_+2;i=ur(this,m,t,n,c,u,h,T,C,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,y=p+1,_=p+2;i=ur(this,r,t,n,c,u,h,x,y,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Yf(o,t,e,n,i,s,r,a){let l;if(t.side===fn?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===Ki,a),l===null)return null;hr.copy(a),hr.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:o}}function ur(o,t,e,n,i,s,r,a,l,c){o.getVertexPosition(a,rr),o.getVertexPosition(l,ar),o.getVertexPosition(c,lr);const u=Yf(o,t,e,n,rr,ar,lr,eh);if(u){const h=new S;Vn.getBarycoord(eh,rr,ar,lr,h),i&&(u.uv=Vn.getInterpolatedAttribute(i,a,l,c,h,new ht)),s&&(u.uv1=Vn.getInterpolatedAttribute(s,a,l,c,h,new ht)),r&&(u.normal=Vn.getInterpolatedAttribute(r,a,l,c,h,new S),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new S,materialIndex:0};Vn.getNormal(rr,ar,lr,d.normal),u.face=d,u.barycoord=h}return u}class _e extends ie{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2));function g(v,p,m,x,y,_,E,T,C,R,w){const M=_/C,L=E/R,U=_/2,O=E/2,j=T/2,H=C+1,Y=R+1;let it=0,$=0;const pt=new S;for(let St=0;St<Y;St++){const At=St*L-O;for(let Ot=0;Ot<H;Ot++){const Qt=Ot*M-U;pt[v]=Qt*x,pt[p]=At*y,pt[m]=j,c.push(pt.x,pt.y,pt.z),pt[v]=0,pt[p]=0,pt[m]=T>0?1:-1,u.push(pt.x,pt.y,pt.z),h.push(Ot/C),h.push(1-St/R),it+=1}}for(let St=0;St<R;St++)for(let At=0;At<C;At++){const Ot=d+At+H*St,Qt=d+At+H*(St+1),Bt=d+(At+1)+H*(St+1),Yt=d+(At+1)+H*St;l.push(Ot,Qt,Yt),l.push(Qt,Bt,Yt),$+=6}a.addGroup(f,$,w),f+=$,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function oo(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function yn(o){const t={};for(let e=0;e<o.length;e++){const n=oo(o[e]);for(const i in n)t[i]=n[i]}return t}function qf(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function qu(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}const $u={clone:oo,merge:yn};var $f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oo(t.uniforms),this.uniformsGroups=qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zu extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new S,nh=new ht,ih=new ht;class wn extends Zu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Or*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ks=-90,Bs=1;class jf extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new wn(ks,Bs,t,e);i.layers=this.layers,this.add(i);const s=new wn(ks,Bs,t,e);s.layers=this.layers,this.add(s);const r=new wn(ks,Bs,t,e);r.layers=this.layers,this.add(r);const a=new wn(ks,Bs,t,e);a.layers=this.layers,this.add(a);const l=new wn(ks,Bs,t,e);l.layers=this.layers,this.add(l);const c=new wn(ks,Bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ju extends pn{constructor(t=[],e=no,n,i,s,r,a,l,c,u){super(t,e,n,i,s,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kf extends Ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ju(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _e(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:$i});s.uniforms.tEquirect.value=e;const r=new D(i,s),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Sn),new jf(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class et extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jf={type:"move"};class La{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new et;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ho{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Z(t),this.density=e}clone(){return new ho(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ta extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ql,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xn=new S;class Xr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mn extends ts{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Hs;const xo=new S,Gs=new S,Vs=new S,Ws=new ht,_o=new ht,Ku=new Se,dr=new S,yo=new S,fr=new S,sh=new ht,Da=new ht,oh=new ht;class rn extends Be{constructor(t=new mn){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new ie;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qf(e,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new Xr(n,3,0,!1)),Hs.setAttribute("uv",new Xr(n,2,3,!1))}this.geometry=Hs,this.material=t,this.center=new ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Ku.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;pr(dr.set(-.5,-.5,0),Vs,r,Gs,i,s),pr(yo.set(.5,-.5,0),Vs,r,Gs,i,s),pr(fr.set(.5,.5,0),Vs,r,Gs,i,s),sh.set(0,0),Da.set(1,0),oh.set(1,1);let a=t.ray.intersectTriangle(dr,yo,fr,!1,xo);if(a===null&&(pr(yo.set(-.5,.5,0),Vs,r,Gs,i,s),Da.set(0,1),a=t.ray.intersectTriangle(dr,fr,yo,!1,xo),a===null))return;const l=t.ray.origin.distanceTo(xo);l<t.near||l>t.far||e.push({distance:l,point:xo.clone(),uv:Vn.getInterpolation(xo,dr,yo,fr,sh,Da,oh,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function pr(o,t,e,n,i,s){Ws.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(_o.x=s*Ws.x-i*Ws.y,_o.y=i*Ws.x+s*Ws.y):_o.copy(Ws),o.copy(t),o.x+=_o.x,o.y+=_o.y,o.applyMatrix4(Ku)}class t0 extends pn{constructor(t=null,e=1,n=1,i,s,r,a,l,c=zn,u=zn,h,d){super(null,r,a,l,c,u,i,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rh extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xs=new Se,ah=new Se,mr=[],lh=new Es,e0=new Se,Mo=new D,wo=new di;class kr extends D{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,e0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),lh.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(lh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),wo.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),t.ray.intersectsSphere(wo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Xs),ah.multiplyMatrices(n,Xs),Mo.matrixWorld=ah,Mo.raycast(t,mr);for(let r=0,a=mr.length;r<a;r++){const l=mr[r];l.instanceId=s,l.object=this,e.push(l)}mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new t0(new Float32Array(i*this.count),i,this.count,dc,ci));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ia=new S,n0=new S,i0=new ce;class Ei{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ia.subVectors(n,e).cross(n0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ia),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||i0.getNormalMatrix(t),i=this.coplanarPoint(Ia).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new di,s0=new ht(.5,.5),gr=new S;class xc{constructor(t=new Ei,e=new Ei,n=new Ei,i=new Ei,s=new Ei,r=new Ei){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){const i=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],v=s[9],p=s[10],m=s[11],x=s[12],y=s[13],_=s[14],E=s[15];if(i[0].setComponents(c-r,f-u,m-g,E-x).normalize(),i[1].setComponents(c+r,f+u,m+g,E+x).normalize(),i[2].setComponents(c+a,f+h,m+v,E+y).normalize(),i[3].setComponents(c-a,f-h,m-v,E-y).normalize(),n)i[4].setComponents(l,d,p,_).normalize(),i[5].setComponents(c-l,f-d,m-p,E-_).normalize();else if(i[4].setComponents(c-l,f-d,m-p,E-_).normalize(),e===hi)i[5].setComponents(c+l,f+d,m+p,E+_).normalize();else if(e===Vr)i[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);const e=s0.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(gr.x=i.normal.x>0?t.max.x:t.min.x,gr.y=i.normal.y>0?t.max.y:t.min.y,gr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yr extends ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Z(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const qr=new S,$r=new S,ch=new Se,bo=new Wo,vr=new di,Ua=new S,hh=new S;class Ju extends Be{constructor(t=new ie,e=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)qr.fromBufferAttribute(e,i-1),$r.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=qr.distanceTo($r);t.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(i),vr.radius+=s,t.ray.intersectsSphere(vr)===!1)return;ch.copy(i).invert(),bo.copy(t.ray).applyMatrix4(ch);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=f,p=g-1;v<p;v+=c){const m=u.getX(v),x=u.getX(v+1),y=xr(this,t,bo,l,m,x,v);y&&e.push(y)}if(this.isLineLoop){const v=u.getX(g-1),p=u.getX(f),m=xr(this,t,bo,l,v,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,p=g-1;v<p;v+=c){const m=xr(this,t,bo,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=xr(this,t,bo,l,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function xr(o,t,e,n,i,s,r){const a=o.geometry.attributes.position;if(qr.fromBufferAttribute(a,i),$r.fromBufferAttribute(a,s),e.distanceSqToSegment(qr,$r,Ua,hh)>n)return;Ua.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(Ua);if(!(c<t.near||c>t.far))return{distance:c,point:hh.clone().applyMatrix4(o.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:o}}const uh=new S,dh=new S;class Qu extends Ju{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)uh.fromBufferAttribute(e,i),dh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+uh.distanceTo(dh);t.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fo extends ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const fh=new Se,Zl=new Wo,_r=new di,yr=new S;class Qi extends Be{constructor(t=new ie,e=new Fo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(i),_r.radius+=s,t.ray.intersectsSphere(_r)===!1)return;fh.copy(i).invert(),Zl.copy(t.ray).applyMatrix4(fh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,v=f;g<v;g++){const p=c.getX(g);yr.fromBufferAttribute(h,p),ph(yr,p,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=d,v=f;g<v;g++)yr.fromBufferAttribute(h,g),ph(yr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ph(o,t,e,n,i,s,r){const a=Zl.distanceSqToPoint(o);if(a<e){const l=new S;Zl.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Di extends pn{constructor(t,e,n,i,s,r,a,l,c){super(t,e,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class td extends pn{constructor(t,e,n=bs,i,s,r,a=zn,l=zn,c,u=Uo,h=1){if(u!==Uo&&u!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,i,s,r,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ed extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ea extends ie{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const r=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,g=n*2+s,v=i+1,p=new S,m=new S;for(let x=0;x<=g;x++){let y=0,_=0,E=0,T=0;if(x<=n){const w=x/n,M=w*Math.PI/2;_=-u-t*Math.cos(M),E=t*Math.sin(M),T=-t*Math.cos(M),y=w*h}else if(x<=n+s){const w=(x-n)/s;_=-u+w*e,E=t,T=0,y=h+w*d}else{const w=(x-n-s)/n,M=w*Math.PI/2;_=u+t*Math.sin(M),E=t*Math.cos(M),T=t*Math.sin(M),y=h+d+w*h}const C=Math.max(0,Math.min(1,y/f));let R=0;x===0?R=.5/i:x===g&&(R=-.5/i);for(let w=0;w<=i;w++){const M=w/i,L=M*Math.PI*2,U=Math.sin(L),O=Math.cos(L);m.x=-E*O,m.y=_,m.z=E*U,a.push(m.x,m.y,m.z),p.set(-E*O,T,E*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(M+R,C)}if(x>0){const w=(x-1)*v;for(let M=0;M<i;M++){const L=w+M,U=w+M+1,O=x*v+M,j=x*v+M+1;r.push(L,U,O),r.push(U,j,O)}}}this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class sn extends ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new S,u=new ht;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(r[d]/t+1)/2,u.y=(r[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(a,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ut extends ie{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],d=[],f=[];let g=0;const v=[],p=n/2;let m=0;x(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(f,2));function x(){const _=new S,E=new S;let T=0;const C=(e-t)/n;for(let R=0;R<=s;R++){const w=[],M=R/s,L=M*(e-t)+t;for(let U=0;U<=i;U++){const O=U/i,j=O*l+a,H=Math.sin(j),Y=Math.cos(j);E.x=L*H,E.y=-M*n+p,E.z=L*Y,h.push(E.x,E.y,E.z),_.set(H,C,Y).normalize(),d.push(_.x,_.y,_.z),f.push(O,1-M),w.push(g++)}v.push(w)}for(let R=0;R<i;R++)for(let w=0;w<s;w++){const M=v[w][R],L=v[w+1][R],U=v[w+1][R+1],O=v[w][R+1];(t>0||w!==0)&&(u.push(M,L,O),T+=3),(e>0||w!==s-1)&&(u.push(L,U,O),T+=3)}c.addGroup(m,T,0),m+=T}function y(_){const E=g,T=new ht,C=new S;let R=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let U=0;U<=i;U++){const j=U/i*l+a,H=Math.cos(j),Y=Math.sin(j);C.x=w*Y,C.y=p*M,C.z=w*H,h.push(C.x,C.y,C.z),d.push(0,M,0),T.x=H*.5+.5,T.y=Y*.5*M+.5,f.push(T.x,T.y),g++}for(let U=0;U<i;U++){const O=E+U,j=L+U;_===!0?u.push(j,j+1,O):u.push(j+1,j,O),R+=3}c.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ut(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oe extends Ut{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Oe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xo extends ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];a(i),c(n),u(),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(s.slice(),3)),this.setAttribute("uv",new Dt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new S,_=new S,E=new S;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],_),f(e[T+2],E),l(y,_,E,x)}function l(x,y,_,E){const T=E+1,C=[];for(let R=0;R<=T;R++){C[R]=[];const w=x.clone().lerp(_,R/T),M=y.clone().lerp(_,R/T),L=T-R;for(let U=0;U<=L;U++)U===0&&R===T?C[R][U]=w:C[R][U]=w.clone().lerp(M,U/L)}for(let R=0;R<T;R++)for(let w=0;w<2*(T-R)-1;w++){const M=Math.floor(w/2);w%2===0?(d(C[R][M+1]),d(C[R+1][M]),d(C[R][M])):(d(C[R][M+1]),d(C[R+1][M+1]),d(C[R+1][M]))}}function c(x){const y=new S;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(x),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function u(){const x=new S;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];const _=p(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;r.push(_,1-E)}g(),h()}function h(){for(let x=0;x<r.length;x+=6){const y=r[x+0],_=r[x+2],E=r[x+4],T=Math.max(y,_,E),C=Math.min(y,_,E);T>.9&&C<.1&&(y<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),E<.2&&(r[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){const x=new S,y=new S,_=new S,E=new S,T=new ht,C=new ht,R=new ht;for(let w=0,M=0;w<s.length;w+=9,M+=6){x.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),T.set(r[M+0],r[M+1]),C.set(r[M+2],r[M+3]),R.set(r[M+4],r[M+5]),E.copy(x).add(y).add(_).divideScalar(3);const L=p(E);v(T,M+0,x,L),v(C,M+2,y,L),v(R,M+4,_,L)}}function v(x,y,_,E){E<0&&x.x===1&&(r[y]=x.x-1),_.x===0&&_.z===0&&(r[y]=E/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xo(t.vertices,t.indices,t.radius,t.details)}}class Ai extends Xo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ai(t.radius,t.detail)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const u=n[i],d=n[i+1]-u,f=(r-u)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new ht:new S);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new S,i=[],s=[],r=[],a=new S,l=new Se;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new S)}s[0]=new S,r[0]=new S;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(de(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(de(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _c extends pi{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class o0 extends _c{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function yc(){let o=0,t=0,e=0,n=0;function i(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){i(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,u,h){let d=(r-s)/c-(a-s)/(c+u)+(a-r)/u,f=(a-r)/u-(l-r)/(u+h)+(l-a)/h;d*=u,f*=u,i(r,a,d,f)},calc:function(s){const r=s*s,a=r*s;return o+t*s+e*r+n*a}}}const Mr=new S,Na=new yc,za=new yc,Fa=new yc;class Mc extends pi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new S){const n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(Mr.subVectors(i[0],i[1]).add(i[0]),c=Mr);const h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Mr.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Mr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Na.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,p),za.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,p),Fa.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),za.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Fa.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Na.calc(l),za.calc(l),Fa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new S().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function mh(o,t,e,n,i){const s=(n-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*o+e}function r0(o,t){const e=1-o;return e*e*t}function a0(o,t){return 2*(1-o)*o*t}function l0(o,t){return o*o*t}function Co(o,t,e,n){return r0(o,t)+a0(o,e)+l0(o,n)}function c0(o,t){const e=1-o;return e*e*e*t}function h0(o,t){const e=1-o;return 3*e*e*o*t}function u0(o,t){return 3*(1-o)*o*o*t}function d0(o,t){return o*o*o*t}function Po(o,t,e,n,i){return c0(o,t)+h0(o,e)+u0(o,n)+d0(o,i)}class nd extends pi{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Po(t,i.x,s.x,r.x,a.x),Po(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class id extends pi{constructor(t=new S,e=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new S){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Po(t,i.x,s.x,r.x,a.x),Po(t,i.y,s.y,r.y,a.y),Po(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sd extends pi{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class f0 extends pi{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class od extends pi{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Co(t,i.x,s.x,r.x),Co(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wc extends pi{constructor(t=new S,e=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new S){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Co(t,i.x,s.x,r.x),Co(t,i.y,s.y,r.y),Co(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rd extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],c=i[r],u=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(mh(a,l.x,c.x,u.x,h.x),mh(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var Zr=Object.freeze({__proto__:null,ArcCurve:o0,CatmullRomCurve3:Mc,CubicBezierCurve:nd,CubicBezierCurve3:id,EllipseCurve:_c,LineCurve:sd,LineCurve3:f0,QuadraticBezierCurve:od,QuadraticBezierCurve3:wc,SplineCurve:rd});class p0 extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Zr[i.type]().fromJSON(i))}return this}}class jl extends p0{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sd(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new od(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){const a=new nd(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new rd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,r,a,l),this}absellipse(t,e,n,i,s,r,a,l){const c=new _c(t,e,n,i,s,r,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ti extends jl{constructor(t){super(t),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new jl().fromJSON(i))}return this}}function m0(o,t,e=2){const n=t&&t.length,i=n?t[0]*e:o.length;let s=ad(o,0,i,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c;if(n&&(s=y0(o,t,s,e)),o.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<i;d+=e){const f=o[d],g=o[d+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Oo(s,r,e,a,l,c,0),r}function ad(o,t,e,n,i){let s;if(i===L0(o,t,e,n)>0)for(let r=t;r<e;r+=n)s=gh(r/n|0,o[r],o[r+1],s);else for(let r=e-n;r>=t;r-=n)s=gh(r/n|0,o[r],o[r+1],s);return s&&ro(s,s.next)&&(Bo(s),s=s.next),s}function Ss(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(ro(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oo(o,t,e,n,i,s,r){if(!o)return;!r&&s&&T0(o,n,i,s);let a=o;for(;o.prev!==o.next;){const l=o.prev,c=o.next;if(s?v0(o,n,i,s):g0(o)){t.push(l.i,o.i,c.i),Bo(o),o=c.next,a=c.next;continue}if(o=c,o===a){r?r===1?(o=x0(Ss(o),t),Oo(o,t,e,n,i,s,2)):r===2&&_0(o,t,e,n,i,s):Oo(Ss(o),t,e,n,i,s,1);break}}}function g0(o){const t=o.prev,e=o,n=o.next;if(Ve(t,e,n)>=0)return!1;const i=t.x,s=e.x,r=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,s,r),h=Math.min(a,l,c),d=Math.max(i,s,r),f=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Eo(i,a,s,l,r,c,g.x,g.y)&&Ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function v0(o,t,e,n){const i=o.prev,s=o,r=o.next;if(Ve(i,s,r)>=0)return!1;const a=i.x,l=s.x,c=r.x,u=i.y,h=s.y,d=r.y,f=Math.min(a,l,c),g=Math.min(u,h,d),v=Math.max(a,l,c),p=Math.max(u,h,d),m=Kl(f,g,t,e,n),x=Kl(v,p,t,e,n);let y=o.prevZ,_=o.nextZ;for(;y&&y.z>=m&&_&&_.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==r&&Eo(a,u,l,h,c,d,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==r&&Eo(a,u,l,h,c,d,_.x,_.y)&&Ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==r&&Eo(a,u,l,h,c,d,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==r&&Eo(a,u,l,h,c,d,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function x0(o,t){let e=o;do{const n=e.prev,i=e.next.next;!ro(n,i)&&cd(n,e,e.next,i)&&ko(n,i)&&ko(i,n)&&(t.push(n.i,e.i,i.i),Bo(e),Bo(e.next),e=o=i),e=e.next}while(e!==o);return Ss(e)}function _0(o,t,e,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&C0(r,a)){let l=hd(r,a);r=Ss(r,r.next),l=Ss(l,l.next),Oo(r,t,e,n,i,s,0),Oo(l,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function y0(o,t,e,n){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s]*n,l=s<r-1?t[s+1]*n:o.length,c=ad(o,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(A0(c))}i.sort(M0);for(let s=0;s<i.length;s++)e=w0(i[s],e);return e}function M0(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){const n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function w0(o,t){const e=b0(o,t);if(!e)return t;const n=hd(e,o);return Ss(n,n.next),Ss(e,e.next)}function b0(o,t){let e=t;const n=o.x,i=o.y;let s=-1/0,r;if(ro(o,e))return e;do{if(ro(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let u=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ld(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){const h=Math.abs(i-e.y)/(n-e.x);ko(e,o)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&S0(r,e)))&&(r=e,u=h)}e=e.next}while(e!==a);return r}function S0(o,t){return Ve(o.prev,o,t.prev)<0&&Ve(t.next,o,o.next)<0}function T0(o,t,e,n){let i=o;do i.z===0&&(i.z=Kl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,E0(i)}function E0(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let r=n,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return o}function Kl(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function A0(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function ld(o,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function Eo(o,t,e,n,i,s,r,a){return!(o===r&&t===a)&&ld(o,t,e,n,i,s,r,a)}function C0(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!P0(o,t)&&(ko(o,t)&&ko(t,o)&&R0(o,t)&&(Ve(o.prev,o,t.prev)||Ve(o,t.prev,t))||ro(o,t)&&Ve(o.prev,o,o.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function ro(o,t){return o.x===t.x&&o.y===t.y}function cd(o,t,e,n){const i=br(Ve(o,t,e)),s=br(Ve(o,t,n)),r=br(Ve(e,n,o)),a=br(Ve(e,n,t));return!!(i!==s&&r!==a||i===0&&wr(o,e,t)||s===0&&wr(o,n,t)||r===0&&wr(e,o,n)||a===0&&wr(e,t,n))}function wr(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function br(o){return o>0?1:o<0?-1:0}function P0(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&cd(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function ko(o,t){return Ve(o.prev,o,o.next)<0?Ve(o,t,o.next)>=0&&Ve(o,o.prev,t)>=0:Ve(o,t,o.prev)<0||Ve(o,o.next,t)<0}function R0(o,t){let e=o,n=!1;const i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function hd(o,t){const e=Jl(o.i,o.x,o.y),n=Jl(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function gh(o,t,e,n){const i=Jl(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bo(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Jl(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function L0(o,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}class D0{static triangulate(t,e,n=2){return m0(t,e,n)}}class Ci{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Ci.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];vh(t),xh(n,t);let r=t.length;e.forEach(vh);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,xh(n,e[l]);const a=D0.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function vh(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function xh(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class _s extends ie{constructor(t=new ti([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new Dt(i,3)),this.setAttribute("uv",new Dt(s,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:I0;let y,_=!1,E,T,C,R;m&&(y=m.getSpacedPoints(u),_=!0,d=!1,E=m.computeFrenetFrames(u,!1),T=new S,C=new S,R=new S),d||(p=0,f=0,g=0,v=0);const w=a.extractPoints(c);let M=w.shape;const L=w.holes;if(!Ci.isClockWise(M)){M=M.reverse();for(let ot=0,rt=L.length;ot<rt;ot++){const Q=L[ot];Ci.isClockWise(Q)&&(L[ot]=Q.reverse())}}function O(ot){const Q=10000000000000001e-36;let st=ot[0];for(let wt=1;wt<=ot.length;wt++){const at=wt%ot.length,xt=ot[at],Xt=xt.x-st.x,Vt=xt.y-st.y,P=Xt*Xt+Vt*Vt,b=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(st.x),Math.abs(st.y)),B=Q*b*b;if(P<=B){ot.splice(at,1),wt--;continue}st=xt}}O(M),L.forEach(O);const j=L.length,H=M;for(let ot=0;ot<j;ot++){const rt=L[ot];M=M.concat(rt)}function Y(ot,rt,Q){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(rt,Q)}const it=M.length;function $(ot,rt,Q){let st,wt,at;const xt=ot.x-rt.x,Xt=ot.y-rt.y,Vt=Q.x-ot.x,P=Q.y-ot.y,b=xt*xt+Xt*Xt,B=xt*P-Xt*Vt;if(Math.abs(B)>Number.EPSILON){const q=Math.sqrt(b),ut=Math.sqrt(Vt*Vt+P*P),tt=rt.x-Xt/q,Nt=rt.y+xt/q,gt=Q.x-P/ut,Ft=Q.y+Vt/ut,z=((gt-tt)*P-(Ft-Nt)*Vt)/(xt*P-Xt*Vt);st=tt+xt*z-ot.x,wt=Nt+Xt*z-ot.y;const G=st*st+wt*wt;if(G<=2)return new ht(st,wt);at=Math.sqrt(G/2)}else{let q=!1;xt>Number.EPSILON?Vt>Number.EPSILON&&(q=!0):xt<-Number.EPSILON?Vt<-Number.EPSILON&&(q=!0):Math.sign(Xt)===Math.sign(P)&&(q=!0),q?(st=-Xt,wt=xt,at=Math.sqrt(b)):(st=xt,wt=Xt,at=Math.sqrt(b/2))}return new ht(st/at,wt/at)}const pt=[];for(let ot=0,rt=H.length,Q=rt-1,st=ot+1;ot<rt;ot++,Q++,st++)Q===rt&&(Q=0),st===rt&&(st=0),pt[ot]=$(H[ot],H[Q],H[st]);const St=[];let At,Ot=pt.concat();for(let ot=0,rt=j;ot<rt;ot++){const Q=L[ot];At=[];for(let st=0,wt=Q.length,at=wt-1,xt=st+1;st<wt;st++,at++,xt++)at===wt&&(at=0),xt===wt&&(xt=0),At[st]=$(Q[st],Q[at],Q[xt]);St.push(At),Ot=Ot.concat(At)}let Qt;if(p===0)Qt=Ci.triangulateShape(H,L);else{const ot=[],rt=[];for(let Q=0;Q<p;Q++){const st=Q/p,wt=f*Math.cos(st*Math.PI/2),at=g*Math.sin(st*Math.PI/2)+v;for(let xt=0,Xt=H.length;xt<Xt;xt++){const Vt=Y(H[xt],pt[xt],at);kt(Vt.x,Vt.y,-wt),st===0&&ot.push(Vt)}for(let xt=0,Xt=j;xt<Xt;xt++){const Vt=L[xt];At=St[xt];const P=[];for(let b=0,B=Vt.length;b<B;b++){const q=Y(Vt[b],At[b],at);kt(q.x,q.y,-wt),st===0&&P.push(q)}st===0&&rt.push(P)}}Qt=Ci.triangulateShape(ot,rt)}const Bt=Qt.length,Yt=g+v;for(let ot=0;ot<it;ot++){const rt=d?Y(M[ot],Ot[ot],Yt):M[ot];_?(C.copy(E.normals[0]).multiplyScalar(rt.x),T.copy(E.binormals[0]).multiplyScalar(rt.y),R.copy(y[0]).add(C).add(T),kt(R.x,R.y,R.z)):kt(rt.x,rt.y,0)}for(let ot=1;ot<=u;ot++)for(let rt=0;rt<it;rt++){const Q=d?Y(M[rt],Ot[rt],Yt):M[rt];_?(C.copy(E.normals[ot]).multiplyScalar(Q.x),T.copy(E.binormals[ot]).multiplyScalar(Q.y),R.copy(y[ot]).add(C).add(T),kt(R.x,R.y,R.z)):kt(Q.x,Q.y,h/u*ot)}for(let ot=p-1;ot>=0;ot--){const rt=ot/p,Q=f*Math.cos(rt*Math.PI/2),st=g*Math.sin(rt*Math.PI/2)+v;for(let wt=0,at=H.length;wt<at;wt++){const xt=Y(H[wt],pt[wt],st);kt(xt.x,xt.y,h+Q)}for(let wt=0,at=L.length;wt<at;wt++){const xt=L[wt];At=St[wt];for(let Xt=0,Vt=xt.length;Xt<Vt;Xt++){const P=Y(xt[Xt],At[Xt],st);_?kt(P.x,P.y+y[u-1].y,y[u-1].x+Q):kt(P.x,P.y,h+Q)}}}nt(),lt();function nt(){const ot=i.length/3;if(d){let rt=0,Q=it*rt;for(let st=0;st<Bt;st++){const wt=Qt[st];zt(wt[2]+Q,wt[1]+Q,wt[0]+Q)}rt=u+p*2,Q=it*rt;for(let st=0;st<Bt;st++){const wt=Qt[st];zt(wt[0]+Q,wt[1]+Q,wt[2]+Q)}}else{for(let rt=0;rt<Bt;rt++){const Q=Qt[rt];zt(Q[2],Q[1],Q[0])}for(let rt=0;rt<Bt;rt++){const Q=Qt[rt];zt(Q[0]+it*u,Q[1]+it*u,Q[2]+it*u)}}n.addGroup(ot,i.length/3-ot,0)}function lt(){const ot=i.length/3;let rt=0;Pt(H,rt),rt+=H.length;for(let Q=0,st=L.length;Q<st;Q++){const wt=L[Q];Pt(wt,rt),rt+=wt.length}n.addGroup(ot,i.length/3-ot,1)}function Pt(ot,rt){let Q=ot.length;for(;--Q>=0;){const st=Q;let wt=Q-1;wt<0&&(wt=ot.length-1);for(let at=0,xt=u+p*2;at<xt;at++){const Xt=it*at,Vt=it*(at+1),P=rt+st+Xt,b=rt+wt+Xt,B=rt+wt+Vt,q=rt+st+Vt;re(P,b,B,q)}}}function kt(ot,rt,Q){l.push(ot),l.push(rt),l.push(Q)}function zt(ot,rt,Q){le(ot),le(rt),le(Q);const st=i.length/3,wt=x.generateTopUV(n,i,st-3,st-2,st-1);I(wt[0]),I(wt[1]),I(wt[2])}function re(ot,rt,Q,st){le(ot),le(rt),le(st),le(rt),le(Q),le(st);const wt=i.length/3,at=x.generateSideWallUV(n,i,wt-6,wt-3,wt-2,wt-1);I(at[0]),I(at[1]),I(at[3]),I(at[1]),I(at[2]),I(at[3])}function le(ot){i.push(l[ot*3+0]),i.push(l[ot*3+1]),i.push(l[ot*3+2])}function I(ot){s.push(ot.x),s.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return U0(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Zr[i.type]().fromJSON(i)),new _s(n,t.options)}}const I0={generateTopUV:function(o,t,e,n,i){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new ht(s,r),new ht(a,l),new ht(c,u)]},generateSideWallUV:function(o,t,e,n,i,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(r-c)?[new ht(r,1-l),new ht(c,1-h),new ht(d,1-g),new ht(v,1-m)]:[new ht(a,1-l),new ht(u,1-h),new ht(f,1-g),new ht(p,1-m)]}};function U0(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){const s=o[n];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Xi extends Xo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xi(t.radius,t.detail)}}class bc extends ie{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=de(i,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],u=1/e,h=new S,d=new ht,f=new S,g=new S,v=new S;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const y=n+x*u*i,_=Math.sin(y),E=Math.cos(y);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*_,h.y=t[T].y,h.z=t[T].x*E,r.push(h.x,h.y,h.z),d.x=x/e,d.y=T/(t.length-1),a.push(d.x,d.y);const C=l[3*T+0]*_,R=l[3*T+1],w=l[3*T+0]*E;c.push(C,R,w)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const _=y+x*t.length,E=_,T=_+t.length,C=_+t.length+1,R=_+1;s.push(E,T,R),s.push(C,R,T)}this.setIndex(s),this.setAttribute("position",new Dt(r,3)),this.setAttribute("uv",new Dt(a,2)),this.setAttribute("normal",new Dt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bc(t.points,t.segments,t.phiStart,t.phiLength)}}class ys extends Xo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ys(t.radius,t.detail)}}class Rn extends ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,d=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const x=m*d-r;for(let y=0;y<c;y++){const _=y*h-s;g.push(_,-x,0),v.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const y=x+c*m,_=x+c*(m+1),E=x+1+c*(m+1),T=x+1+c*m;f.push(y,_,T),f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.widthSegments,t.heightSegments)}}class fi extends ie{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let h=t;const d=(e-t)/i,f=new S,g=new ht;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=s+p/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const x=m+p,y=x,_=x+n+1,E=x+n+2,T=x+1;a.push(y,_,T),a.push(_,E,T)}}this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ms extends ie{constructor(t=new ti([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Dt(i,3)),this.setAttribute("normal",new Dt(s,3)),this.setAttribute("uv",new Dt(r,2));function c(u){const h=i.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;Ci.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const x=g[p];Ci.isClockWise(x)===!0&&(g[p]=x.reverse())}const v=Ci.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){const x=f[p];i.push(x.x,x.y,0),s.push(0,0,1),r.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){const x=v[p],y=x[0]+h,_=x[1]+h,E=x[2]+h;n.push(y,_,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return N0(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const r=e[t.shapes[i]];n.push(r)}return new ms(n,t.curveSegments)}}function N0(o,t){if(t.shapes=[],Array.isArray(o))for(let e=0,n=o.length;e<n;e++){const i=o[e];t.shapes.push(i.uuid)}else t.shapes.push(o.uuid);return t}class he extends ie{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const u=[],h=new S,d=new S,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],y=m/n;let _=0;m===0&&r===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const T=E/e;h.x=-t*Math.cos(i+T*s)*Math.sin(r+y*a),h.y=t*Math.cos(r+y*a),h.z=t*Math.sin(i+T*s)*Math.sin(r+y*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),p.push(T+_,1-y),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=u[m][x+1],_=u[m][x],E=u[m+1][x],T=u[m+1][x+1];(m!==0||r>0)&&f.push(y,_,T),(m!==n-1||l<Math.PI)&&f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $e extends ie{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],u=new S,h=new S,d=new S;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*s,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(v),h.y=(t+e*Math.cos(p))*Math.sin(v),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,x=(i+1)*f+g;r.push(v,p,x),r.push(p,m,x)}this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ao extends ie{constructor(t=new wc(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new S,l=new S,c=new ht;let u=new S;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(f,2));function v(){for(let y=0;y<e;y++)p(y);p(s===!1?e:0),x(),m()}function p(y){u=t.getPointAt(y/e,u);const _=r.normals[y],E=r.binormals[y];for(let T=0;T<=i;T++){const C=T/i*Math.PI*2,R=Math.sin(C),w=-Math.cos(C);l.x=w*_.x+R*E.x,l.y=w*_.y+R*E.y,l.z=w*_.z+R*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){const E=(i+1)*(y-1)+(_-1),T=(i+1)*y+(_-1),C=(i+1)*y+_,R=(i+1)*(y-1)+_;g.push(E,T,R),g.push(T,C,R)}}function x(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)c.x=y/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ao(new Zr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class bt extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Z(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bu,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ql extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class z0 extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class na extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Z(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ud extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Z(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oa=new Se,_h=new S,yh=new S;class dd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xc,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_h.setFromMatrixPosition(t.matrixWorld),e.position.copy(_h),yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yh),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Mh=new Se,So=new S,ka=new S;class F0 extends dd{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new De(2,1,1,1),new De(0,1,1,1),new De(3,1,1,1),new De(1,1,1,1),new De(3,0,1,1),new De(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),So.setFromMatrixPosition(t.matrixWorld),n.position.copy(So),ka.copy(n.position),ka.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ka),n.updateMatrixWorld(),i.makeTranslation(-So.x,-So.y,-So.z),Mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mh,n.coordinateSystem,n.reversedDepth)}}class On extends na{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new F0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class fd extends Zu{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class O0 extends dd{constructor(){super(new fd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Br extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new O0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pd extends na{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class k0 extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const wh=new Se;class md{constructor(t,e,n=0,i=1/0){this.ray=new Wo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new vc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wh),this}intersectObject(t,e=!0,n=[]){return tc(t,this,n,e),n.sort(bh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)tc(t[i],this,n,e);return n.sort(bh),n}}function bh(o,t){return o.distance-t.distance}function tc(o,t,e,n){let i=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=o.children;for(let r=0,a=s.length;r<a;r++)tc(s[r],t,e,!0)}}class Sh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=de(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(de(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class B0 extends Ts{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Th(o,t,e,n){const i=H0(n);switch(e){case Fu:return o*t;case dc:return o*t/i.components*i.byteLength;case fc:return o*t/i.components*i.byteLength;case ku:return o*t*2/i.components*i.byteLength;case pc:return o*t*2/i.components*i.byteLength;case Ou:return o*t*3/i.components*i.byteLength;case Wn:return o*t*4/i.components*i.byteLength;case mc:return o*t*4/i.components*i.byteLength;case Ur:case Nr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case zr:case Fr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case _l:case Ml:return Math.max(o,16)*Math.max(t,8)/4;case xl:case yl:return Math.max(o,8)*Math.max(t,8)/2;case wl:case bl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Sl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case kl:case Bl:case Hl:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Gl:case Vl:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Wl:case Xl:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H0(o){switch(o){case ii:case Iu:return{byteLength:1,components:1};case Do:case Uu:case Vo:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case bs:case cc:case ci:return{byteLength:4,components:1};case Nu:case zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gd(){let o=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function G0(o){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=o.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(o.bindBuffer(c,a),h.length===0)o.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];o.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,fp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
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
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,Hp=`struct PhysicalMaterial {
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
}`,Gp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,og=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,yg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:V0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:Y0,alphatest_fragment:q0,alphatest_pars_fragment:$0,aomap_fragment:Z0,aomap_pars_fragment:j0,batching_pars_vertex:K0,batching_vertex:J0,begin_vertex:Q0,beginnormal_vertex:tp,bsdfs:ep,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:up,common:dp,cube_uv_reflection_fragment:fp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:vp,emissivemap_pars_fragment:xp,colorspace_fragment:_p,colorspace_pars_fragment:yp,envmap_fragment:Mp,envmap_common_pars_fragment:wp,envmap_pars_fragment:bp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Np,envmap_vertex:Tp,fog_vertex:Ep,fog_pars_vertex:Ap,fog_fragment:Cp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Up,lights_toon_fragment:zp,lights_toon_pars_fragment:Fp,lights_phong_fragment:Op,lights_phong_pars_fragment:kp,lights_physical_fragment:Bp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Gp,lights_fragment_maps:Vp,lights_fragment_end:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:$p,map_fragment:Zp,map_pars_fragment:jp,map_particle_fragment:Kp,map_particle_pars_fragment:Jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:tm,morphinstance_vertex:em,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:om,normal_fragment_begin:rm,normal_fragment_maps:am,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:vm,premultiplied_alpha_fragment:xm,project_vertex:_m,dithering_fragment:ym,dithering_pars_fragment:Mm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:Tm,shadowmap_vertex:Em,shadowmask_pars_fragment:Am,skinbase_vertex:Cm,skinning_pars_vertex:Pm,skinning_vertex:Rm,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Im,tonemapping_fragment:Um,tonemapping_pars_fragment:Nm,transmission_fragment:zm,transmission_pars_fragment:Fm,uv_pars_fragment:Om,uv_pars_vertex:km,uv_vertex:Bm,worldpos_vertex:Hm,background_vert:Gm,background_frag:Vm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:Ym,cube_frag:qm,depth_vert:$m,depth_frag:Zm,distanceRGBA_vert:jm,distanceRGBA_frag:Km,equirect_vert:Jm,equirect_frag:Qm,linedashed_vert:tg,linedashed_frag:eg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:og,meshmatcap_vert:rg,meshmatcap_frag:ag,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:dg,meshphysical_frag:fg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:vg,shadow_vert:xg,shadow_frag:_g,sprite_vert:yg,sprite_frag:Mg},Rt={common:{diffuse:{value:new Z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Z(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},ai={basic:{uniforms:yn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:yn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Z(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:yn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:yn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:yn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Z(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:yn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:yn([Rt.points,Rt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:yn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:yn([Rt.common,Rt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:yn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:yn([Rt.sprite,Rt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:yn([Rt.common,Rt.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:yn([Rt.lights,Rt.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};ai.physical={uniforms:yn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Sr={r:0,b:0,g:0},as=new Fn,wg=new Se;function bg(o,t,e,n,i,s,r){const a=new Z(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const E=g(y);E===null?m(a,l):E&&E.isColor&&(m(E,1),_=!0);const T=o.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function p(y,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===Qr)?(u===void 0&&(u=new D(new _e(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:oo(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),as.copy(_.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(as)),u.material.toneMapped=be.getTransfer(E.colorSpace)!==Ce,(h!==E||d!==E.version||f!==o.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,f=o.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new D(new Rn(2,2),new an({name:"BackgroundMaterial",uniforms:oo(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=be.getTransfer(E.colorSpace)!==Ce,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,f=o.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(Sr,qu(o)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,_,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:v,addToRenderList:p,dispose:x}}function Sg(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function a(M,L,U,O,j){let H=!1;const Y=h(O,U,L);s!==Y&&(s=Y,c(s.object)),H=f(M,O,U,j),H&&g(M,O,U,j),j!==null&&t.update(j,o.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,_(M,L,U,O),j!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return o.createVertexArray()}function c(M){return o.bindVertexArray(M)}function u(M){return o.deleteVertexArray(M)}function h(M,L,U){const O=U.wireframe===!0;let j=n[M.id];j===void 0&&(j={},n[M.id]=j);let H=j[L.id];H===void 0&&(H={},j[L.id]=H);let Y=H[O];return Y===void 0&&(Y=d(l()),H[O]=Y),Y}function d(M){const L=[],U=[],O=[];for(let j=0;j<e;j++)L[j]=0,U[j]=0,O[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,L,U,O){const j=s.attributes,H=L.attributes;let Y=0;const it=U.getAttributes();for(const $ in it)if(it[$].location>=0){const St=j[$];let At=H[$];if(At===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),St===void 0||St.attribute!==At||At&&St.data!==At.data)return!0;Y++}return s.attributesNum!==Y||s.index!==O}function g(M,L,U,O){const j={},H=L.attributes;let Y=0;const it=U.getAttributes();for(const $ in it)if(it[$].location>=0){let St=H[$];St===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(St=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(St=M.instanceColor));const At={};At.attribute=St,St&&St.data&&(At.data=St.data),j[$]=At,Y++}s.attributes=j,s.attributesNum=Y,s.index=O}function v(){const M=s.newAttributes;for(let L=0,U=M.length;L<U;L++)M[L]=0}function p(M){m(M,0)}function m(M,L){const U=s.newAttributes,O=s.enabledAttributes,j=s.attributeDivisors;U[M]=1,O[M]===0&&(o.enableVertexAttribArray(M),O[M]=1),j[M]!==L&&(o.vertexAttribDivisor(M,L),j[M]=L)}function x(){const M=s.newAttributes,L=s.enabledAttributes;for(let U=0,O=L.length;U<O;U++)L[U]!==M[U]&&(o.disableVertexAttribArray(U),L[U]=0)}function y(M,L,U,O,j,H,Y){Y===!0?o.vertexAttribIPointer(M,L,U,j,H):o.vertexAttribPointer(M,L,U,O,j,H)}function _(M,L,U,O){v();const j=O.attributes,H=U.getAttributes(),Y=L.defaultAttributeValues;for(const it in H){const $=H[it];if($.location>=0){let pt=j[it];if(pt===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),pt!==void 0){const St=pt.normalized,At=pt.itemSize,Ot=t.get(pt);if(Ot===void 0)continue;const Qt=Ot.buffer,Bt=Ot.type,Yt=Ot.bytesPerElement,nt=Bt===o.INT||Bt===o.UNSIGNED_INT||pt.gpuType===cc;if(pt.isInterleavedBufferAttribute){const lt=pt.data,Pt=lt.stride,kt=pt.offset;if(lt.isInstancedInterleavedBuffer){for(let zt=0;zt<$.locationSize;zt++)m($.location+zt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<$.locationSize;zt++)p($.location+zt);o.bindBuffer(o.ARRAY_BUFFER,Qt);for(let zt=0;zt<$.locationSize;zt++)y($.location+zt,At/$.locationSize,Bt,St,Pt*Yt,(kt+At/$.locationSize*zt)*Yt,nt)}else{if(pt.isInstancedBufferAttribute){for(let lt=0;lt<$.locationSize;lt++)m($.location+lt,pt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let lt=0;lt<$.locationSize;lt++)p($.location+lt);o.bindBuffer(o.ARRAY_BUFFER,Qt);for(let lt=0;lt<$.locationSize;lt++)y($.location+lt,At/$.locationSize,Bt,St,At*Yt,At/$.locationSize*lt*Yt,nt)}}else if(Y!==void 0){const St=Y[it];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv($.location,St);break;case 3:o.vertexAttrib3fv($.location,St);break;case 4:o.vertexAttrib4fv($.location,St);break;default:o.vertexAttrib1fv($.location,St)}}}}x()}function E(){R();for(const M in n){const L=n[M];for(const U in L){const O=L[U];for(const j in O)u(O[j].object),delete O[j];delete L[U]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const U in L){const O=L[U];for(const j in O)u(O[j].object),delete O[j];delete L[U]}delete n[M.id]}function C(M){for(const L in n){const U=n[L];if(U[M.id]===void 0)continue;const O=U[M.id];for(const j in O)u(O[j].object),delete O[j];delete U[M.id]}}function R(){w(),r=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Tg(o,t,e){let n;function i(c){n=c}function s(c,u){o.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,h){h!==0&&(o.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Eg(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==Wn&&n.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===Vo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ii&&n.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ci&&!R)}function l(C){if(C==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),p=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),m=o.getParameter(o.MAX_VERTEX_ATTRIBS),x=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),y=o.getParameter(o.MAX_VARYING_VECTORS),_=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function Ag(o){const t=this;let e=null,n=0,i=!1,s=!1;const r=new Ei,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=o.get(h);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{const x=s?0:n,y=x*4;let _=m.clippingState||null;l.value=_,_=u(g,d,y,f);for(let E=0;E!==y;++E)_[E]=e[E];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=f;y!==v;++y,_+=4)r.copy(h[y]).applyMatrix4(x,a),r.normal.toArray(p,_),p[_+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Cg(o){let t=new WeakMap;function e(r,a){return a===ml?r.mapping=no:a===gl&&(r.mapping=io),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ml||a===gl)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Kf(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Zs=4,Eh=[.125,.215,.35,.446,.526,.582],ds=20,Ba=new fd,Ah=new Z;let Ha=null,Ga=0,Va=0,Wa=!1;const hs=(1+Math.sqrt(5))/2,Ys=1/hs,Ch=[new S(-hs,Ys,0),new S(hs,Ys,0),new S(-Ys,0,hs),new S(Ys,0,hs),new S(0,hs,-Ys),new S(0,hs,Ys),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],Pg=new S;class Ph{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:r=256,position:a=Pg}=s;Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Ga,Va),this._renderer.xr.enabled=Wa,t.scissorTest=!1,Tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===no||t.mapping===io?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Vo,format:Wn,colorSpace:so,depthBuffer:!1},i=Rh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(s)),this._blurMaterial=Lg(s,t,e)}return i}_compileMaterial(t){const e=new D(this._lodPlanes[0],t);this._renderer.compile(e,Ba)}_sceneToCubeUV(t,e,n,i,s){const l=new wn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ah),h.toneMapping=Zi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const v=new me({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),p=new D(new _e,v);let m=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,m=!0):(v.color.copy(Ah),m=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[y],s.y,s.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[y]));const E=this._cubeSize;Tr(i,_*E,y>2?E:0,E,E),h.setRenderTarget(i),m&&h.render(p,l),h.render(t,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===no||t.mapping===io;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lh());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new D(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Tr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ba)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ch[(i-s-1)%Ch.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new D(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ds-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):ds;p>ds&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ds}`);const m=[];let x=0;for(let C=0;C<ds;++C){const R=C/v,w=Math.exp(-R*R/2);m.push(w),C===0?x+=w:C<p&&(x+=2*w)}for(let C=0;C<m.length;C++)m[C]=m[C]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const _=this._sizeLods[i],E=3*_*(i>y-Zs?i-y+Zs:0),T=4*(this._cubeSize-_);Tr(e,E,T,3*_,2*_),l.setRenderTarget(e),l.render(h,Ba)}}function Rg(o){const t=[],e=[],n=[];let i=o;const s=o-Zs+1+Eh.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>o-Zs?l=Eh[r-o+Zs-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),y=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,R=T>2?0:-1,w=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];x.set(w,v*g*T),y.set(d,p*g*T);const M=[T,T,T,T,T,T];_.set(M,m*g*T)}const E=new ie;E.setAttribute("position",new ge(x,v)),E.setAttribute("uv",new ge(y,p)),E.setAttribute("faceIndex",new ge(_,m)),t.push(E),i>Zs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rh(o,t,e){const n=new Ji(o,t,e);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tr(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function Lg(o,t,e){const n=new Float32Array(ds),i=new S(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Lh(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Dh(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function Dg(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ml||l===gl,u=l===no||l===io;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ph(o)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new Ph(o)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Ig(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&zo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ug(o,t,e,n){const i={},s=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],o.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,_=x.length;y<_;y+=3){const E=x[y+0],T=x[y+1],C=x[y+2];d.push(E,T,T,C,C,E)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const E=y+0,T=y+1,C=y+2;d.push(E,T,T,C,C,E)}}else return;const p=new(Gu(d)?Yu:Xu)(d,1);p.version=v;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Ng(o,t,e){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,f){o.drawElements(n,f,s,d*r),e.update(f,n,1)}function c(d,f,g){g!==0&&(o.drawElementsInstanced(n,f,s,d*r,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(d,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x]*v[x];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function zg(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Fg(o,t,e){const n=new WeakMap,i=new De;function s(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let E=a.attributes.position.count*_,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*T*4*h),R=new Vu(C,E,T,h);R.type=ci,R.needsUpdate=!0;const w=_*4;for(let L=0;L<h;L++){const U=m[L],O=x[L],j=y[L],H=E*T*4*L;for(let Y=0;Y<U.count;Y++){const it=Y*w;g===!0&&(i.fromBufferAttribute(U,Y),C[H+it+0]=i.x,C[H+it+1]=i.y,C[H+it+2]=i.z,C[H+it+3]=0),v===!0&&(i.fromBufferAttribute(O,Y),C[H+it+4]=i.x,C[H+it+5]=i.y,C[H+it+6]=i.z,C[H+it+7]=0),p===!0&&(i.fromBufferAttribute(j,Y),C[H+it+8]=i.x,C[H+it+9]=i.y,C[H+it+10]=i.z,C[H+it+11]=j.itemSize===4?i.w:1)}}d={count:h,texture:R,size:new ht(E,T)},n.set(a,d),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(o,"morphTargetBaseInfluence",v),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function Og(o,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const vd=new pn,Ih=new td(1,1),xd=new Vu,_d=new Nf,yd=new ju,Uh=[],Nh=[],zh=new Float32Array(16),Fh=new Float32Array(9),Oh=new Float32Array(4);function uo(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Uh[i];if(s===void 0&&(s=new Float32Array(i),Uh[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function tn(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function en(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function ia(o,t){let e=Nh[t];e===void 0&&(e=new Int32Array(t),Nh[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function kg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Bg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;o.uniform2fv(this.addr,t),en(e,t)}}function Hg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;o.uniform3fv(this.addr,t),en(e,t)}}function Gg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;o.uniform4fv(this.addr,t),en(e,t)}}function Vg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Oh.set(n),o.uniformMatrix2fv(this.addr,!1,Oh),en(e,n)}}function Wg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Fh.set(n),o.uniformMatrix3fv(this.addr,!1,Fh),en(e,n)}}function Xg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;zh.set(n),o.uniformMatrix4fv(this.addr,!1,zh),en(e,n)}}function Yg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function qg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;o.uniform2iv(this.addr,t),en(e,t)}}function $g(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;o.uniform3iv(this.addr,t),en(e,t)}}function Zg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;o.uniform4iv(this.addr,t),en(e,t)}}function jg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Kg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;o.uniform2uiv(this.addr,t),en(e,t)}}function Jg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;o.uniform3uiv(this.addr,t),en(e,t)}}function Qg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;o.uniform4uiv(this.addr,t),en(e,t)}}function t1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Ih.compareFunction=Hu,s=Ih):s=vd,e.setTexture2D(t||s,i)}function e1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||_d,i)}function n1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||yd,i)}function i1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xd,i)}function s1(o){switch(o){case 5126:return kg;case 35664:return Bg;case 35665:return Hg;case 35666:return Gg;case 35674:return Vg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return Yg;case 35667:case 35671:return qg;case 35668:case 35672:return $g;case 35669:case 35673:return Zg;case 5125:return jg;case 36294:return Kg;case 36295:return Jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function o1(o,t){o.uniform1fv(this.addr,t)}function r1(o,t){const e=uo(t,this.size,2);o.uniform2fv(this.addr,e)}function a1(o,t){const e=uo(t,this.size,3);o.uniform3fv(this.addr,e)}function l1(o,t){const e=uo(t,this.size,4);o.uniform4fv(this.addr,e)}function c1(o,t){const e=uo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function h1(o,t){const e=uo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function u1(o,t){const e=uo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function d1(o,t){o.uniform1iv(this.addr,t)}function f1(o,t){o.uniform2iv(this.addr,t)}function p1(o,t){o.uniform3iv(this.addr,t)}function m1(o,t){o.uniform4iv(this.addr,t)}function g1(o,t){o.uniform1uiv(this.addr,t)}function v1(o,t){o.uniform2uiv(this.addr,t)}function x1(o,t){o.uniform3uiv(this.addr,t)}function _1(o,t){o.uniform4uiv(this.addr,t)}function y1(o,t,e){const n=this.cache,i=t.length,s=ia(e,i);tn(n,s)||(o.uniform1iv(this.addr,s),en(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||vd,s[r])}function M1(o,t,e){const n=this.cache,i=t.length,s=ia(e,i);tn(n,s)||(o.uniform1iv(this.addr,s),en(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||_d,s[r])}function w1(o,t,e){const n=this.cache,i=t.length,s=ia(e,i);tn(n,s)||(o.uniform1iv(this.addr,s),en(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||yd,s[r])}function b1(o,t,e){const n=this.cache,i=t.length,s=ia(e,i);tn(n,s)||(o.uniform1iv(this.addr,s),en(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||xd,s[r])}function S1(o){switch(o){case 5126:return o1;case 35664:return r1;case 35665:return a1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return d1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return v1;case 36295:return x1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return b1}}class T1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s1(e.type)}}class E1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S1(e.type)}}class A1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Xa=/(\w+)(\])?(\[|\.)?/g;function kh(o,t){o.seq.push(t),o.map[t.id]=t}function C1(o,t,e){const n=o.name,i=n.length;for(Xa.lastIndex=0;;){const s=Xa.exec(n),r=Xa.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){kh(e,c===void 0?new T1(a,o,t):new E1(a,o,t));break}else{let h=e.map[a];h===void 0&&(h=new A1(a),kh(e,h)),e=h}}}class Hr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);C1(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Bh(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const P1=37297;let R1=0;function L1(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Hh=new ce;function D1(o){be._getMatrix(Hh,be.workingColorSpace,o);const t=`mat3( ${Hh.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(o)){case Gr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Gh(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),s=(o.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+L1(o.getShaderSource(t),a)}else return s}function I1(o,t){const e=D1(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U1(o,t){let e;switch(t){case cf:e="Linear";break;case hf:e="Reinhard";break;case uf:e="Cineon";break;case lc:e="ACESFilmic";break;case ff:e="AgX";break;case pf:e="Neutral";break;case df:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Er=new S;function N1(){be.getLuminanceCoefficients(Er);const o=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function F1(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function O1(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function Ao(o){return o!==""}function Vh(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wh(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const k1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(o){return o.replace(k1,H1)}const B1=new Map;function H1(o,t){let e=ue[t];if(e===void 0){const n=B1.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ec(e)}const G1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(o){return o.replace(G1,V1)}function V1(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Yh(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}function W1(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===ac?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function X1(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case no:case io:t="ENVMAP_TYPE_CUBE";break;case Qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Y1(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case io:t="ENVMAP_MODE_REFRACTION";break}return t}function q1(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Lu:t="ENVMAP_BLENDING_MULTIPLY";break;case af:t="ENVMAP_BLENDING_MIX";break;case lf:t="ENVMAP_BLENDING_ADD";break}return t}function $1(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Z1(o,t,e,n){const i=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=W1(e),c=X1(e),u=Y1(e),h=q1(e),d=$1(e),f=z1(e),g=F1(s),v=i.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ao).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ao).join(`
`),m.length>0&&(m+=`
`)):(p=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),m=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?ue.tonemapping_pars_fragment:"",e.toneMapping!==Zi?U1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,I1("linearToOutputTexel",e.outputColorSpace),N1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ao).join(`
`)),r=ec(r),r=Vh(r,e),r=Wh(r,e),a=ec(a),a=Vh(a,e),a=Wh(a,e),r=Xh(r),a=Xh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+p+r,_=x+m+a,E=Bh(i,i.VERTEX_SHADER,y),T=Bh(i,i.FRAGMENT_SHADER,_);i.attachShader(v,E),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(L){if(o.debug.checkShaderErrors){const U=i.getProgramInfoLog(v)||"",O=i.getShaderInfoLog(E)||"",j=i.getShaderInfoLog(T)||"",H=U.trim(),Y=O.trim(),it=j.trim();let $=!0,pt=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if($=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,E,T);else{const St=Gh(i,E,"vertex"),At=Gh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+St+`
`+At)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(Y===""||it==="")&&(pt=!1);pt&&(L.diagnostics={runnable:$,programLog:H,vertexShader:{log:Y,prefix:p},fragmentShader:{log:it,prefix:m}})}i.deleteShader(E),i.deleteShader(T),R=new Hr(i,v),w=O1(i,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,P1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let j1=0;class K1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new J1(t),e.set(t,n)),n}}class J1{constructor(t){this.id=j1++,this.code=t,this.usedTimes=0}}function Q1(o,t,e,n,i,s,r){const a=new vc,l=new K1,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,M,L,U,O){const j=U.fog,H=O.geometry,Y=w.isMeshStandardMaterial?U.environment:null,it=(w.isMeshStandardMaterial?e:t).get(w.envMap||Y),$=it&&it.mapping===Qr?it.image.height:null,pt=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const St=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,At=St!==void 0?St.length:0;let Ot=0;H.morphAttributes.position!==void 0&&(Ot=1),H.morphAttributes.normal!==void 0&&(Ot=2),H.morphAttributes.color!==void 0&&(Ot=3);let Qt,Bt,Yt,nt;if(pt){const ve=ai[pt];Qt=ve.vertexShader,Bt=ve.fragmentShader}else Qt=w.vertexShader,Bt=w.fragmentShader,l.update(w),Yt=l.getVertexShaderID(w),nt=l.getFragmentShaderID(w);const lt=o.getRenderTarget(),Pt=o.state.buffers.depth.getReversed(),kt=O.isInstancedMesh===!0,zt=O.isBatchedMesh===!0,re=!!w.map,le=!!w.matcap,I=!!it,ot=!!w.aoMap,rt=!!w.lightMap,Q=!!w.bumpMap,st=!!w.normalMap,wt=!!w.displacementMap,at=!!w.emissiveMap,xt=!!w.metalnessMap,Xt=!!w.roughnessMap,Vt=w.anisotropy>0,P=w.clearcoat>0,b=w.dispersion>0,B=w.iridescence>0,q=w.sheen>0,ut=w.transmission>0,tt=Vt&&!!w.anisotropyMap,Nt=P&&!!w.clearcoatMap,gt=P&&!!w.clearcoatNormalMap,Ft=P&&!!w.clearcoatRoughnessMap,z=B&&!!w.iridescenceMap,G=B&&!!w.iridescenceThicknessMap,N=q&&!!w.sheenColorMap,ct=q&&!!w.sheenRoughnessMap,Tt=!!w.specularMap,mt=!!w.specularColorMap,$t=!!w.specularIntensityMap,F=ut&&!!w.transmissionMap,_t=ut&&!!w.thicknessMap,Et=!!w.gradientMap,Ht=!!w.alphaMap,k=w.alphaTest>0,X=!!w.alphaHash,vt=!!w.extensions;let Jt=Zi;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Jt=o.toneMapping);const fe={shaderID:pt,shaderType:w.type,shaderName:w.name,vertexShader:Qt,fragmentShader:Bt,defines:w.defines,customVertexShaderID:Yt,customFragmentShaderID:nt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:zt,batchingColor:zt&&O._colorsTexture!==null,instancing:kt,instancingColor:kt&&O.instanceColor!==null,instancingMorph:kt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:so,alphaToCoverage:!!w.alphaToCoverage,map:re,matcap:le,envMap:I,envMapMode:I&&it.mapping,envMapCubeUVHeight:$,aoMap:ot,lightMap:rt,bumpMap:Q,normalMap:st,displacementMap:d&&wt,emissiveMap:at,normalMapObjectSpace:st&&w.normalMapType===vf,normalMapTangentSpace:st&&w.normalMapType===Bu,metalnessMap:xt,roughnessMap:Xt,anisotropy:Vt,anisotropyMap:tt,clearcoat:P,clearcoatMap:Nt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Ft,dispersion:b,iridescence:B,iridescenceMap:z,iridescenceThicknessMap:G,sheen:q,sheenColorMap:N,sheenRoughnessMap:ct,specularMap:Tt,specularColorMap:mt,specularIntensityMap:$t,transmission:ut,transmissionMap:F,thicknessMap:_t,gradientMap:Et,opaque:w.transparent===!1&&w.blending===ni&&w.alphaToCoverage===!1,alphaMap:Ht,alphaTest:k,alphaHash:X,combine:w.combine,mapUv:re&&v(w.map.channel),aoMapUv:ot&&v(w.aoMap.channel),lightMapUv:rt&&v(w.lightMap.channel),bumpMapUv:Q&&v(w.bumpMap.channel),normalMapUv:st&&v(w.normalMap.channel),displacementMapUv:wt&&v(w.displacementMap.channel),emissiveMapUv:at&&v(w.emissiveMap.channel),metalnessMapUv:xt&&v(w.metalnessMap.channel),roughnessMapUv:Xt&&v(w.roughnessMap.channel),anisotropyMapUv:tt&&v(w.anisotropyMap.channel),clearcoatMapUv:Nt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:G&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:N&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:ct&&v(w.sheenRoughnessMap.channel),specularMapUv:Tt&&v(w.specularMap.channel),specularColorMapUv:mt&&v(w.specularColorMap.channel),specularIntensityMapUv:$t&&v(w.specularIntensityMap.channel),transmissionMapUv:F&&v(w.transmissionMap.channel),thicknessMapUv:_t&&v(w.thicknessMap.channel),alphaMapUv:Ht&&v(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(st||Vt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(re||Ht),fog:!!j,useFog:w.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Pt,skinning:O.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&L.length>0,shadowMapType:o.shadowMap.type,toneMapping:Jt,decodeVideoTexture:re&&w.map.isVideoTexture===!0&&be.getTransfer(w.map.colorSpace)===Ce,decodeVideoTextureEmissive:at&&w.emissiveMap.isVideoTexture===!0&&be.getTransfer(w.emissiveMap.colorSpace)===Ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===oe,flipSided:w.side===fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:vt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&w.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function m(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(x(M,w),y(M,w),M.push(o.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function x(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const M=g[w.type];let L;if(M){const U=ai[M];L=$u.clone(U.uniforms)}else L=w.uniforms;return L}function E(w,M){let L;for(let U=0,O=u.length;U<O;U++){const j=u[U];if(j.cacheKey===M){L=j,++L.usedTimes;break}}return L===void 0&&(L=new Z1(o,M,w,s),u.push(L)),L}function T(w){if(--w.usedTimes===0){const M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function C(w){l.remove(w)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:R}}function tv(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function ev(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function qh(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function $h(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(h,d,f,g,v,p){let m=o[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},o[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),t++,m}function a(h,d,f,g,v,p){const m=r(h,d,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(h,d,f,g,v,p){const m=r(h,d,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||ev),n.length>1&&n.sort(d||qh),i.length>1&&i.sort(d||qh)}function u(){for(let h=t,d=o.length;h<d;h++){const f=o[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function nv(){let o=new WeakMap;function t(n,i){const s=o.get(n);let r;return s===void 0?(r=new $h,o.set(n,[r])):i>=s.length?(r=new $h,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function iv(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new Z};break;case"SpotLight":e={position:new S,direction:new S,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new Z,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new Z,groundColor:new Z};break;case"RectAreaLight":e={color:new Z,position:new S,halfWidth:new S,halfHeight:new S};break}return o[t.id]=e,e}}}function sv(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let ov=0;function rv(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function av(o){const t=new iv,e=sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new S);const i=new S,s=new Se,r=new Se;function a(c){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,y=0,_=0,E=0,T=0,C=0;c.sort(rv);for(let w=0,M=c.length;w<M;w++){const L=c[w],U=L.color,O=L.intensity,j=L.distance,H=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=U.r*O,h+=U.g*O,d+=U.b*O;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],O);C++}else if(L.isDirectionalLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const it=L.shadow,$=e.get(L);$.shadowIntensity=it.intensity,$.shadowBias=it.bias,$.shadowNormalBias=it.normalBias,$.shadowRadius=it.radius,$.shadowMapSize=it.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=Y,f++}else if(L.isSpotLight){const Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(U).multiplyScalar(O),Y.distance=j,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[v]=Y;const it=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,it.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=it.matrix,L.castShadow){const $=e.get(L);$.shadowIntensity=it.intensity,$.shadowBias=it.bias,$.shadowNormalBias=it.normalBias,$.shadowRadius=it.radius,$.shadowMapSize=it.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=H,_++}v++}else if(L.isRectAreaLight){const Y=t.get(L);Y.color.copy(U).multiplyScalar(O),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=Y,p++}else if(L.isPointLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const it=L.shadow,$=e.get(L);$.shadowIntensity=it.intensity,$.shadowBias=it.bias,$.shadowNormalBias=it.normalBias,$.shadowRadius=it.radius,$.shadowMapSize=it.mapSize,$.shadowCameraNear=it.camera.near,$.shadowCameraFar=it.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=Y,g++}else if(L.isHemisphereLight){const Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(O),Y.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[m]=Y,m++}}p>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==x||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==E||R.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=x,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=E,R.numLightProbes=C,n.version=ov++)}function l(c,u){let h=0,d=0,f=0,g=0,v=0;const p=u.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const y=c[m];if(y.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),h++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),r.identity(),s.copy(y.matrixWorld),s.premultiply(p),r.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function Zh(o){const t=new av(o),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function lv(o){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let a;return r===void 0?(a=new Zh(o),t.set(i,[a])):s>=r.length?(a=new Zh(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`;function uv(o,t,e){let n=new xc;const i=new ht,s=new ht,r=new De,a=new Ql({depthPacking:Yl}),l=new z0,c={},u=e.maxTextureSize,h={[Ki]:fn,[fn]:Ki,[oe]:oe},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ie;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new D(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let m=this.type;this.render=function(T,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const w=o.getRenderTarget(),M=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),U=o.state;U.setBlending($i),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=m!==Si&&this.type===Si,j=m===Si&&this.type!==Si;for(let H=0,Y=T.length;H<Y;H++){const it=T[H],$=it.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);const pt=$.getFrameExtents();if(i.multiply(pt),s.copy($.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/pt.x),i.x=s.x*pt.x,$.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/pt.y),i.y=s.y*pt.y,$.mapSize.y=s.y)),$.map===null||O===!0||j===!0){const At=this.type!==Si?{minFilter:zn,magFilter:zn}:{};$.map!==null&&$.map.dispose(),$.map=new Ji(i.x,i.y,At),$.map.texture.name=it.name+".shadowMap",$.camera.updateProjectionMatrix()}o.setRenderTarget($.map),o.clear();const St=$.getViewportCount();for(let At=0;At<St;At++){const Ot=$.getViewport(At);r.set(s.x*Ot.x,s.y*Ot.y,s.x*Ot.z,s.y*Ot.w),U.viewport(r),$.updateMatrices(it,At),n=$.getFrustum(),_(C,R,$.camera,it,this.type)}$.isPointLightShadow!==!0&&this.type===Si&&x($,R),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,o.setRenderTarget(w,M,L)};function x(T,C){const R=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ji(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,o.setRenderTarget(T.mapPass),o.clear(),o.renderBufferDirect(C,null,R,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,o.setRenderTarget(T.map),o.clear(),o.renderBufferDirect(C,null,R,f,v,null)}function y(T,C,R,w){let M=null;const L=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?l:a,o.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const U=M.uuid,O=C.uuid;let j=c[U];j===void 0&&(j={},c[U]=j);let H=j[O];H===void 0&&(H=M.clone(),j[O]=H,C.addEventListener("dispose",E)),M=H}if(M.visible=C.visible,M.wireframe=C.wireframe,w===Si?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=o.properties.get(M);U.light=R}return M}function _(T,C,R,w,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Si)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const O=t.update(T),j=T.material;if(Array.isArray(j)){const H=O.groups;for(let Y=0,it=H.length;Y<it;Y++){const $=H[Y],pt=j[$.materialIndex];if(pt&&pt.visible){const St=y(T,pt,w,M);T.onBeforeShadow(o,T,C,R,O,St,$),o.renderBufferDirect(R,null,O,St,T,$),T.onAfterShadow(o,T,C,R,O,St,$)}}}else if(j.visible){const H=y(T,j,w,M);T.onBeforeShadow(o,T,C,R,O,H,null),o.renderBufferDirect(R,null,O,H,T,null),T.onAfterShadow(o,T,C,R,O,H,null)}}const U=T.children;for(let O=0,j=U.length;O<j;O++)_(U[O],C,R,w,M)}function E(T){T.target.removeEventListener("dispose",E);for(const R in c){const w=c[R],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const dv={[ll]:cl,[hl]:fl,[ul]:pl,[eo]:dl,[cl]:ll,[fl]:hl,[pl]:ul,[dl]:eo};function fv(o,t){function e(){let F=!1;const _t=new De;let Et=null;const Ht=new De(0,0,0,0);return{setMask:function(k){Et!==k&&!F&&(o.colorMask(k,k,k,k),Et=k)},setLocked:function(k){F=k},setClear:function(k,X,vt,Jt,fe){fe===!0&&(k*=Jt,X*=Jt,vt*=Jt),_t.set(k,X,vt,Jt),Ht.equals(_t)===!1&&(o.clearColor(k,X,vt,Jt),Ht.copy(_t))},reset:function(){F=!1,Et=null,Ht.set(-1,0,0,0)}}}function n(){let F=!1,_t=!1,Et=null,Ht=null,k=null;return{setReversed:function(X){if(_t!==X){const vt=t.get("EXT_clip_control");X?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),_t=X;const Jt=k;k=null,this.setClear(Jt)}},getReversed:function(){return _t},setTest:function(X){X?lt(o.DEPTH_TEST):Pt(o.DEPTH_TEST)},setMask:function(X){Et!==X&&!F&&(o.depthMask(X),Et=X)},setFunc:function(X){if(_t&&(X=dv[X]),Ht!==X){switch(X){case ll:o.depthFunc(o.NEVER);break;case cl:o.depthFunc(o.ALWAYS);break;case hl:o.depthFunc(o.LESS);break;case eo:o.depthFunc(o.LEQUAL);break;case ul:o.depthFunc(o.EQUAL);break;case dl:o.depthFunc(o.GEQUAL);break;case fl:o.depthFunc(o.GREATER);break;case pl:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ht=X}},setLocked:function(X){F=X},setClear:function(X){k!==X&&(_t&&(X=1-X),o.clearDepth(X),k=X)},reset:function(){F=!1,Et=null,Ht=null,k=null,_t=!1}}}function i(){let F=!1,_t=null,Et=null,Ht=null,k=null,X=null,vt=null,Jt=null,fe=null;return{setTest:function(ve){F||(ve?lt(o.STENCIL_TEST):Pt(o.STENCIL_TEST))},setMask:function(ve){_t!==ve&&!F&&(o.stencilMask(ve),_t=ve)},setFunc:function(ve,Ln,si){(Et!==ve||Ht!==Ln||k!==si)&&(o.stencilFunc(ve,Ln,si),Et=ve,Ht=Ln,k=si)},setOp:function(ve,Ln,si){(X!==ve||vt!==Ln||Jt!==si)&&(o.stencilOp(ve,Ln,si),X=ve,vt=Ln,Jt=si)},setLocked:function(ve){F=ve},setClear:function(ve){fe!==ve&&(o.clearStencil(ve),fe=ve)},reset:function(){F=!1,_t=null,Et=null,Ht=null,k=null,X=null,vt=null,Jt=null,fe=null}}}const s=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,y=null,_=null,E=null,T=null,C=new Z(0,0,0),R=0,w=!1,M=null,L=null,U=null,O=null,j=null;const H=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,it=0;const $=o.getParameter(o.VERSION);$.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=it>=1):$.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=it>=2);let pt=null,St={};const At=o.getParameter(o.SCISSOR_BOX),Ot=o.getParameter(o.VIEWPORT),Qt=new De().fromArray(At),Bt=new De().fromArray(Ot);function Yt(F,_t,Et,Ht){const k=new Uint8Array(4),X=o.createTexture();o.bindTexture(F,X),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let vt=0;vt<Et;vt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(_t,0,o.RGBA,1,1,Ht,0,o.RGBA,o.UNSIGNED_BYTE,k):o.texImage2D(_t+vt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,k);return X}const nt={};nt[o.TEXTURE_2D]=Yt(o.TEXTURE_2D,o.TEXTURE_2D,1),nt[o.TEXTURE_CUBE_MAP]=Yt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[o.TEXTURE_2D_ARRAY]=Yt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),nt[o.TEXTURE_3D]=Yt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),lt(o.DEPTH_TEST),r.setFunc(eo),Q(!1),st(zc),lt(o.CULL_FACE),ot($i);function lt(F){u[F]!==!0&&(o.enable(F),u[F]=!0)}function Pt(F){u[F]!==!1&&(o.disable(F),u[F]=!1)}function kt(F,_t){return h[F]!==_t?(o.bindFramebuffer(F,_t),h[F]=_t,F===o.DRAW_FRAMEBUFFER&&(h[o.FRAMEBUFFER]=_t),F===o.FRAMEBUFFER&&(h[o.DRAW_FRAMEBUFFER]=_t),!0):!1}function zt(F,_t){let Et=f,Ht=!1;if(F){Et=d.get(_t),Et===void 0&&(Et=[],d.set(_t,Et));const k=F.textures;if(Et.length!==k.length||Et[0]!==o.COLOR_ATTACHMENT0){for(let X=0,vt=k.length;X<vt;X++)Et[X]=o.COLOR_ATTACHMENT0+X;Et.length=k.length,Ht=!0}}else Et[0]!==o.BACK&&(Et[0]=o.BACK,Ht=!0);Ht&&o.drawBuffers(Et)}function re(F){return g!==F?(o.useProgram(F),g=F,!0):!1}const le={[us]:o.FUNC_ADD,[Vd]:o.FUNC_SUBTRACT,[Wd]:o.FUNC_REVERSE_SUBTRACT};le[Xd]=o.MIN,le[Yd]=o.MAX;const I={[qd]:o.ZERO,[$d]:o.ONE,[Zd]:o.SRC_COLOR,[rl]:o.SRC_ALPHA,[ef]:o.SRC_ALPHA_SATURATE,[Qd]:o.DST_COLOR,[Kd]:o.DST_ALPHA,[jd]:o.ONE_MINUS_SRC_COLOR,[al]:o.ONE_MINUS_SRC_ALPHA,[tf]:o.ONE_MINUS_DST_COLOR,[Jd]:o.ONE_MINUS_DST_ALPHA,[nf]:o.CONSTANT_COLOR,[sf]:o.ONE_MINUS_CONSTANT_COLOR,[of]:o.CONSTANT_ALPHA,[rf]:o.ONE_MINUS_CONSTANT_ALPHA};function ot(F,_t,Et,Ht,k,X,vt,Jt,fe,ve){if(F===$i){v===!0&&(Pt(o.BLEND),v=!1);return}if(v===!1&&(lt(o.BLEND),v=!0),F!==Gd){if(F!==p||ve!==w){if((m!==us||_!==us)&&(o.blendEquation(o.FUNC_ADD),m=us,_=us),ve)switch(F){case ni:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Te:o.blendFunc(o.ONE,o.ONE);break;case Fc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Oc:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ni:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Te:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Fc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,y=null,E=null,T=null,C.set(0,0,0),R=0,p=F,w=ve}return}k=k||_t,X=X||Et,vt=vt||Ht,(_t!==m||k!==_)&&(o.blendEquationSeparate(le[_t],le[k]),m=_t,_=k),(Et!==x||Ht!==y||X!==E||vt!==T)&&(o.blendFuncSeparate(I[Et],I[Ht],I[X],I[vt]),x=Et,y=Ht,E=X,T=vt),(Jt.equals(C)===!1||fe!==R)&&(o.blendColor(Jt.r,Jt.g,Jt.b,fe),C.copy(Jt),R=fe),p=F,w=!1}function rt(F,_t){F.side===oe?Pt(o.CULL_FACE):lt(o.CULL_FACE);let Et=F.side===fn;_t&&(Et=!Et),Q(Et),F.blending===ni&&F.transparent===!1?ot($i):ot(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const Ht=F.stencilWrite;a.setTest(Ht),Ht&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),at(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):Pt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Q(F){M!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),M=F)}function st(F){F!==Bd?(lt(o.CULL_FACE),F!==L&&(F===zc?o.cullFace(o.BACK):F===Hd?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Pt(o.CULL_FACE),L=F}function wt(F){F!==U&&(Y&&o.lineWidth(F),U=F)}function at(F,_t,Et){F?(lt(o.POLYGON_OFFSET_FILL),(O!==_t||j!==Et)&&(o.polygonOffset(_t,Et),O=_t,j=Et)):Pt(o.POLYGON_OFFSET_FILL)}function xt(F){F?lt(o.SCISSOR_TEST):Pt(o.SCISSOR_TEST)}function Xt(F){F===void 0&&(F=o.TEXTURE0+H-1),pt!==F&&(o.activeTexture(F),pt=F)}function Vt(F,_t,Et){Et===void 0&&(pt===null?Et=o.TEXTURE0+H-1:Et=pt);let Ht=St[Et];Ht===void 0&&(Ht={type:void 0,texture:void 0},St[Et]=Ht),(Ht.type!==F||Ht.texture!==_t)&&(pt!==Et&&(o.activeTexture(Et),pt=Et),o.bindTexture(F,_t||nt[F]),Ht.type=F,Ht.texture=_t)}function P(){const F=St[pt];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{o.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{o.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{o.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{o.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{o.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{o.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{o.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{o.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{o.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function N(F){Qt.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),Qt.copy(F))}function ct(F){Bt.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),Bt.copy(F))}function Tt(F,_t){let Et=c.get(_t);Et===void 0&&(Et=new WeakMap,c.set(_t,Et));let Ht=Et.get(F);Ht===void 0&&(Ht=o.getUniformBlockIndex(_t,F.name),Et.set(F,Ht))}function mt(F,_t){const Ht=c.get(_t).get(F);l.get(_t)!==Ht&&(o.uniformBlockBinding(_t,Ht,F.__bindingPointIndex),l.set(_t,Ht))}function $t(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),u={},pt=null,St={},h={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,y=null,_=null,E=null,T=null,C=new Z(0,0,0),R=0,w=!1,M=null,L=null,U=null,O=null,j=null,Qt.set(0,0,o.canvas.width,o.canvas.height),Bt.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:lt,disable:Pt,bindFramebuffer:kt,drawBuffers:zt,useProgram:re,setBlending:ot,setMaterial:rt,setFlipSided:Q,setCullFace:st,setLineWidth:wt,setPolygonOffset:at,setScissorTest:xt,activeTexture:Xt,bindTexture:Vt,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:z,texImage3D:G,updateUBOMapping:Tt,uniformBlockBinding:mt,texStorage2D:gt,texStorage3D:Ft,texSubImage2D:q,texSubImage3D:ut,compressedTexSubImage2D:tt,compressedTexSubImage3D:Nt,scissor:N,viewport:ct,reset:$t}}function pv(o,t,e,n,i,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):Wr("canvas")}function v(P,b,B){let q=1;const ut=Vt(P);if((ut.width>B||ut.height>B)&&(q=B/Math.max(ut.width,ut.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const tt=Math.floor(q*ut.width),Nt=Math.floor(q*ut.height);h===void 0&&(h=g(tt,Nt));const gt=b?g(tt,Nt):h;return gt.width=tt,gt.height=Nt,gt.getContext("2d").drawImage(P,0,0,tt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+tt+"x"+Nt+")."),gt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){o.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(P,b,B,q,ut=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let tt=b;if(b===o.RED&&(B===o.FLOAT&&(tt=o.R32F),B===o.HALF_FLOAT&&(tt=o.R16F),B===o.UNSIGNED_BYTE&&(tt=o.R8)),b===o.RED_INTEGER&&(B===o.UNSIGNED_BYTE&&(tt=o.R8UI),B===o.UNSIGNED_SHORT&&(tt=o.R16UI),B===o.UNSIGNED_INT&&(tt=o.R32UI),B===o.BYTE&&(tt=o.R8I),B===o.SHORT&&(tt=o.R16I),B===o.INT&&(tt=o.R32I)),b===o.RG&&(B===o.FLOAT&&(tt=o.RG32F),B===o.HALF_FLOAT&&(tt=o.RG16F),B===o.UNSIGNED_BYTE&&(tt=o.RG8)),b===o.RG_INTEGER&&(B===o.UNSIGNED_BYTE&&(tt=o.RG8UI),B===o.UNSIGNED_SHORT&&(tt=o.RG16UI),B===o.UNSIGNED_INT&&(tt=o.RG32UI),B===o.BYTE&&(tt=o.RG8I),B===o.SHORT&&(tt=o.RG16I),B===o.INT&&(tt=o.RG32I)),b===o.RGB_INTEGER&&(B===o.UNSIGNED_BYTE&&(tt=o.RGB8UI),B===o.UNSIGNED_SHORT&&(tt=o.RGB16UI),B===o.UNSIGNED_INT&&(tt=o.RGB32UI),B===o.BYTE&&(tt=o.RGB8I),B===o.SHORT&&(tt=o.RGB16I),B===o.INT&&(tt=o.RGB32I)),b===o.RGBA_INTEGER&&(B===o.UNSIGNED_BYTE&&(tt=o.RGBA8UI),B===o.UNSIGNED_SHORT&&(tt=o.RGBA16UI),B===o.UNSIGNED_INT&&(tt=o.RGBA32UI),B===o.BYTE&&(tt=o.RGBA8I),B===o.SHORT&&(tt=o.RGBA16I),B===o.INT&&(tt=o.RGBA32I)),b===o.RGB&&(B===o.UNSIGNED_INT_5_9_9_9_REV&&(tt=o.RGB9_E5),B===o.UNSIGNED_INT_10F_11F_11F_REV&&(tt=o.R11F_G11F_B10F)),b===o.RGBA){const Nt=ut?Gr:be.getTransfer(q);B===o.FLOAT&&(tt=o.RGBA32F),B===o.HALF_FLOAT&&(tt=o.RGBA16F),B===o.UNSIGNED_BYTE&&(tt=Nt===Ce?o.SRGB8_ALPHA8:o.RGBA8),B===o.UNSIGNED_SHORT_4_4_4_4&&(tt=o.RGBA4),B===o.UNSIGNED_SHORT_5_5_5_1&&(tt=o.RGB5_A1)}return(tt===o.R16F||tt===o.R32F||tt===o.RG16F||tt===o.RG32F||tt===o.RGBA16F||tt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(P,b){let B;return P?b===null||b===bs||b===Io?B=o.DEPTH24_STENCIL8:b===ci?B=o.DEPTH32F_STENCIL8:b===Do&&(B=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===bs||b===Io?B=o.DEPTH_COMPONENT24:b===ci?B=o.DEPTH_COMPONENT32F:b===Do&&(B=o.DEPTH_COMPONENT16),B}function E(P,b){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==zn&&P.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function T(P){const b=P.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&u.delete(b)}function C(P){const b=P.target;b.removeEventListener("dispose",C),M(b)}function R(P){const b=n.get(P);if(b.__webglInit===void 0)return;const B=P.source,q=d.get(B);if(q){const ut=q[b.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&w(P),Object.keys(q).length===0&&d.delete(B)}n.remove(P)}function w(P){const b=n.get(P);o.deleteTexture(b.__webglTexture);const B=P.source,q=d.get(B);delete q[b.__cacheKey],r.memory.textures--}function M(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let ut=0;ut<b.__webglFramebuffer[q].length;ut++)o.deleteFramebuffer(b.__webglFramebuffer[q][ut]);else o.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)o.deleteFramebuffer(b.__webglFramebuffer[q]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const B=P.textures;for(let q=0,ut=B.length;q<ut;q++){const tt=n.get(B[q]);tt.__webglTexture&&(o.deleteTexture(tt.__webglTexture),r.memory.textures--),n.remove(B[q])}n.remove(P)}let L=0;function U(){L=0}function O(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function j(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function H(P,b){const B=n.get(P);if(P.isVideoTexture&&xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(B,P,b);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(o.TEXTURE_2D,B.__webglTexture,o.TEXTURE0+b)}function Y(P,b){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){nt(B,P,b);return}e.bindTexture(o.TEXTURE_2D_ARRAY,B.__webglTexture,o.TEXTURE0+b)}function it(P,b){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){nt(B,P,b);return}e.bindTexture(o.TEXTURE_3D,B.__webglTexture,o.TEXTURE0+b)}function $(P,b){const B=n.get(P);if(P.version>0&&B.__version!==P.version){lt(B,P,b);return}e.bindTexture(o.TEXTURE_CUBE_MAP,B.__webglTexture,o.TEXTURE0+b)}const pt={[ws]:o.REPEAT,[ps]:o.CLAMP_TO_EDGE,[vl]:o.MIRRORED_REPEAT},St={[zn]:o.NEAREST,[mf]:o.NEAREST_MIPMAP_NEAREST,[Zo]:o.NEAREST_MIPMAP_LINEAR,[Sn]:o.LINEAR,[ca]:o.LINEAR_MIPMAP_NEAREST,[Wi]:o.LINEAR_MIPMAP_LINEAR},At={[xf]:o.NEVER,[Sf]:o.ALWAYS,[_f]:o.LESS,[Hu]:o.LEQUAL,[yf]:o.EQUAL,[bf]:o.GEQUAL,[Mf]:o.GREATER,[wf]:o.NOTEQUAL};function Ot(P,b){if(b.type===ci&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===ca||b.magFilter===Zo||b.magFilter===Wi||b.minFilter===Sn||b.minFilter===ca||b.minFilter===Zo||b.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,pt[b.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,pt[b.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,pt[b.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,St[b.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,St[b.minFilter]),b.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,At[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zn||b.minFilter!==Zo&&b.minFilter!==Wi||b.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");o.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Qt(P,b){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",T));const q=b.source;let ut=d.get(q);ut===void 0&&(ut={},d.set(q,ut));const tt=j(b);if(tt!==P.__cacheKey){ut[tt]===void 0&&(ut[tt]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,B=!0),ut[tt].usedTimes++;const Nt=ut[P.__cacheKey];Nt!==void 0&&(ut[P.__cacheKey].usedTimes--,Nt.usedTimes===0&&w(b)),P.__cacheKey=tt,P.__webglTexture=ut[tt].texture}return B}function Bt(P,b,B){return Math.floor(Math.floor(P/B)/b)}function Yt(P,b,B,q){const tt=P.updateRanges;if(tt.length===0)e.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,B,q,b.data);else{tt.sort((G,N)=>G.start-N.start);let Nt=0;for(let G=1;G<tt.length;G++){const N=tt[Nt],ct=tt[G],Tt=N.start+N.count,mt=Bt(ct.start,b.width,4),$t=Bt(N.start,b.width,4);ct.start<=Tt+1&&mt===$t&&Bt(ct.start+ct.count-1,b.width,4)===mt?N.count=Math.max(N.count,ct.start+ct.count-N.start):(++Nt,tt[Nt]=ct)}tt.length=Nt+1;const gt=o.getParameter(o.UNPACK_ROW_LENGTH),Ft=o.getParameter(o.UNPACK_SKIP_PIXELS),z=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let G=0,N=tt.length;G<N;G++){const ct=tt[G],Tt=Math.floor(ct.start/4),mt=Math.ceil(ct.count/4),$t=Tt%b.width,F=Math.floor(Tt/b.width),_t=mt,Et=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,$t),o.pixelStorei(o.UNPACK_SKIP_ROWS,F),e.texSubImage2D(o.TEXTURE_2D,0,$t,F,_t,Et,B,q,b.data)}P.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,gt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Ft),o.pixelStorei(o.UNPACK_SKIP_ROWS,z)}}function nt(P,b,B){let q=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=o.TEXTURE_3D);const ut=Qt(P,b),tt=b.source;e.bindTexture(q,P.__webglTexture,o.TEXTURE0+B);const Nt=n.get(tt);if(tt.version!==Nt.__version||ut===!0){e.activeTexture(o.TEXTURE0+B);const gt=be.getPrimaries(be.workingColorSpace),Ft=b.colorSpace===Gi?null:be.getPrimaries(b.colorSpace),z=b.colorSpace===Gi||gt===Ft?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let G=v(b.image,!1,i.maxTextureSize);G=Xt(b,G);const N=s.convert(b.format,b.colorSpace),ct=s.convert(b.type);let Tt=y(b.internalFormat,N,ct,b.colorSpace,b.isVideoTexture);Ot(q,b);let mt;const $t=b.mipmaps,F=b.isVideoTexture!==!0,_t=Nt.__version===void 0||ut===!0,Et=tt.dataReady,Ht=E(b,G);if(b.isDepthTexture)Tt=_(b.format===No,b.type),_t&&(F?e.texStorage2D(o.TEXTURE_2D,1,Tt,G.width,G.height):e.texImage2D(o.TEXTURE_2D,0,Tt,G.width,G.height,0,N,ct,null));else if(b.isDataTexture)if($t.length>0){F&&_t&&e.texStorage2D(o.TEXTURE_2D,Ht,Tt,$t[0].width,$t[0].height);for(let k=0,X=$t.length;k<X;k++)mt=$t[k],F?Et&&e.texSubImage2D(o.TEXTURE_2D,k,0,0,mt.width,mt.height,N,ct,mt.data):e.texImage2D(o.TEXTURE_2D,k,Tt,mt.width,mt.height,0,N,ct,mt.data);b.generateMipmaps=!1}else F?(_t&&e.texStorage2D(o.TEXTURE_2D,Ht,Tt,G.width,G.height),Et&&Yt(b,G,N,ct)):e.texImage2D(o.TEXTURE_2D,0,Tt,G.width,G.height,0,N,ct,G.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&_t&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Ht,Tt,$t[0].width,$t[0].height,G.depth);for(let k=0,X=$t.length;k<X;k++)if(mt=$t[k],b.format!==Wn)if(N!==null)if(F){if(Et)if(b.layerUpdates.size>0){const vt=Th(mt.width,mt.height,b.format,b.type);for(const Jt of b.layerUpdates){const fe=mt.data.subarray(Jt*vt/mt.data.BYTES_PER_ELEMENT,(Jt+1)*vt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,k,0,0,Jt,mt.width,mt.height,1,N,fe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,k,0,0,0,mt.width,mt.height,G.depth,N,mt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,k,Tt,mt.width,mt.height,G.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Et&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,k,0,0,0,mt.width,mt.height,G.depth,N,ct,mt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,k,Tt,mt.width,mt.height,G.depth,0,N,ct,mt.data)}else{F&&_t&&e.texStorage2D(o.TEXTURE_2D,Ht,Tt,$t[0].width,$t[0].height);for(let k=0,X=$t.length;k<X;k++)mt=$t[k],b.format!==Wn?N!==null?F?Et&&e.compressedTexSubImage2D(o.TEXTURE_2D,k,0,0,mt.width,mt.height,N,mt.data):e.compressedTexImage2D(o.TEXTURE_2D,k,Tt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Et&&e.texSubImage2D(o.TEXTURE_2D,k,0,0,mt.width,mt.height,N,ct,mt.data):e.texImage2D(o.TEXTURE_2D,k,Tt,mt.width,mt.height,0,N,ct,mt.data)}else if(b.isDataArrayTexture)if(F){if(_t&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Ht,Tt,G.width,G.height,G.depth),Et)if(b.layerUpdates.size>0){const k=Th(G.width,G.height,b.format,b.type);for(const X of b.layerUpdates){const vt=G.data.subarray(X*k/G.data.BYTES_PER_ELEMENT,(X+1)*k/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,X,G.width,G.height,1,N,ct,vt)}b.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,N,ct,G.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Tt,G.width,G.height,G.depth,0,N,ct,G.data);else if(b.isData3DTexture)F?(_t&&e.texStorage3D(o.TEXTURE_3D,Ht,Tt,G.width,G.height,G.depth),Et&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,N,ct,G.data)):e.texImage3D(o.TEXTURE_3D,0,Tt,G.width,G.height,G.depth,0,N,ct,G.data);else if(b.isFramebufferTexture){if(_t)if(F)e.texStorage2D(o.TEXTURE_2D,Ht,Tt,G.width,G.height);else{let k=G.width,X=G.height;for(let vt=0;vt<Ht;vt++)e.texImage2D(o.TEXTURE_2D,vt,Tt,k,X,0,N,ct,null),k>>=1,X>>=1}}else if($t.length>0){if(F&&_t){const k=Vt($t[0]);e.texStorage2D(o.TEXTURE_2D,Ht,Tt,k.width,k.height)}for(let k=0,X=$t.length;k<X;k++)mt=$t[k],F?Et&&e.texSubImage2D(o.TEXTURE_2D,k,0,0,N,ct,mt):e.texImage2D(o.TEXTURE_2D,k,Tt,N,ct,mt);b.generateMipmaps=!1}else if(F){if(_t){const k=Vt(G);e.texStorage2D(o.TEXTURE_2D,Ht,Tt,k.width,k.height)}Et&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,N,ct,G)}else e.texImage2D(o.TEXTURE_2D,0,Tt,N,ct,G);p(b)&&m(q),Nt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function lt(P,b,B){if(b.image.length!==6)return;const q=Qt(P,b),ut=b.source;e.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+B);const tt=n.get(ut);if(ut.version!==tt.__version||q===!0){e.activeTexture(o.TEXTURE0+B);const Nt=be.getPrimaries(be.workingColorSpace),gt=b.colorSpace===Gi?null:be.getPrimaries(b.colorSpace),Ft=b.colorSpace===Gi||Nt===gt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const z=b.isCompressedTexture||b.image[0].isCompressedTexture,G=b.image[0]&&b.image[0].isDataTexture,N=[];for(let X=0;X<6;X++)!z&&!G?N[X]=v(b.image[X],!0,i.maxCubemapSize):N[X]=G?b.image[X].image:b.image[X],N[X]=Xt(b,N[X]);const ct=N[0],Tt=s.convert(b.format,b.colorSpace),mt=s.convert(b.type),$t=y(b.internalFormat,Tt,mt,b.colorSpace),F=b.isVideoTexture!==!0,_t=tt.__version===void 0||q===!0,Et=ut.dataReady;let Ht=E(b,ct);Ot(o.TEXTURE_CUBE_MAP,b);let k;if(z){F&&_t&&e.texStorage2D(o.TEXTURE_CUBE_MAP,Ht,$t,ct.width,ct.height);for(let X=0;X<6;X++){k=N[X].mipmaps;for(let vt=0;vt<k.length;vt++){const Jt=k[vt];b.format!==Wn?Tt!==null?F?Et&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,vt,0,0,Jt.width,Jt.height,Tt,Jt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,vt,$t,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Et&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,vt,0,0,Jt.width,Jt.height,Tt,mt,Jt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,vt,$t,Jt.width,Jt.height,0,Tt,mt,Jt.data)}}}else{if(k=b.mipmaps,F&&_t){k.length>0&&Ht++;const X=Vt(N[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,Ht,$t,X.width,X.height)}for(let X=0;X<6;X++)if(G){F?Et&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,N[X].width,N[X].height,Tt,mt,N[X].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,$t,N[X].width,N[X].height,0,Tt,mt,N[X].data);for(let vt=0;vt<k.length;vt++){const fe=k[vt].image[X].image;F?Et&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,vt+1,0,0,fe.width,fe.height,Tt,mt,fe.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,vt+1,$t,fe.width,fe.height,0,Tt,mt,fe.data)}}else{F?Et&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Tt,mt,N[X]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,$t,Tt,mt,N[X]);for(let vt=0;vt<k.length;vt++){const Jt=k[vt];F?Et&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,vt+1,0,0,Tt,mt,Jt.image[X]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+X,vt+1,$t,Tt,mt,Jt.image[X])}}}p(b)&&m(o.TEXTURE_CUBE_MAP),tt.__version=ut.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Pt(P,b,B,q,ut,tt){const Nt=s.convert(B.format,B.colorSpace),gt=s.convert(B.type),Ft=y(B.internalFormat,Nt,gt,B.colorSpace),z=n.get(b),G=n.get(B);if(G.__renderTarget=b,!z.__hasExternalTextures){const N=Math.max(1,b.width>>tt),ct=Math.max(1,b.height>>tt);ut===o.TEXTURE_3D||ut===o.TEXTURE_2D_ARRAY?e.texImage3D(ut,tt,Ft,N,ct,b.depth,0,Nt,gt,null):e.texImage2D(ut,tt,Ft,N,ct,0,Nt,gt,null)}e.bindFramebuffer(o.FRAMEBUFFER,P),at(b)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,q,ut,G.__webglTexture,0,wt(b)):(ut===o.TEXTURE_2D||ut>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,q,ut,G.__webglTexture,tt),e.bindFramebuffer(o.FRAMEBUFFER,null)}function kt(P,b,B){if(o.bindRenderbuffer(o.RENDERBUFFER,P),b.depthBuffer){const q=b.depthTexture,ut=q&&q.isDepthTexture?q.type:null,tt=_(b.stencilBuffer,ut),Nt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=wt(b);at(b)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,gt,tt,b.width,b.height):B?o.renderbufferStorageMultisample(o.RENDERBUFFER,gt,tt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,tt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Nt,o.RENDERBUFFER,P)}else{const q=b.textures;for(let ut=0;ut<q.length;ut++){const tt=q[ut],Nt=s.convert(tt.format,tt.colorSpace),gt=s.convert(tt.type),Ft=y(tt.internalFormat,Nt,gt,tt.colorSpace),z=wt(b);B&&at(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,z,Ft,b.width,b.height):at(b)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,z,Ft,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Ft,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function zt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);const ut=q.__webglTexture,tt=wt(b);if(b.depthTexture.format===Uo)at(b)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ut,0,tt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ut,0);else if(b.depthTexture.format===No)at(b)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ut,0,tt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function re(P){const b=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const q=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){const ut=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",ut)};q.addEventListener("dispose",ut),b.__depthDisposeCallback=ut}b.__boundDepthTexture=q}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const q=P.texture.mipmaps;q&&q.length>0?zt(b.__webglFramebuffer[0],P):zt(b.__webglFramebuffer,P)}else if(B){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=o.createRenderbuffer(),kt(b.__webglDepthbuffer[q],P,!1);else{const ut=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[q];o.bindRenderbuffer(o.RENDERBUFFER,tt),o.framebufferRenderbuffer(o.FRAMEBUFFER,ut,o.RENDERBUFFER,tt)}}else{const q=P.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),kt(b.__webglDepthbuffer,P,!1);else{const ut=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,tt),o.framebufferRenderbuffer(o.FRAMEBUFFER,ut,o.RENDERBUFFER,tt)}}e.bindFramebuffer(o.FRAMEBUFFER,null)}function le(P,b,B){const q=n.get(P);b!==void 0&&Pt(q.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),B!==void 0&&re(P)}function I(P){const b=P.texture,B=n.get(P),q=n.get(b);P.addEventListener("dispose",C);const ut=P.textures,tt=P.isWebGLCubeRenderTarget===!0,Nt=ut.length>1;if(Nt||(q.__webglTexture===void 0&&(q.__webglTexture=o.createTexture()),q.__version=b.version,r.memory.textures++),tt){B.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[gt]=[];for(let Ft=0;Ft<b.mipmaps.length;Ft++)B.__webglFramebuffer[gt][Ft]=o.createFramebuffer()}else B.__webglFramebuffer[gt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)B.__webglFramebuffer[gt]=o.createFramebuffer()}else B.__webglFramebuffer=o.createFramebuffer();if(Nt)for(let gt=0,Ft=ut.length;gt<Ft;gt++){const z=n.get(ut[gt]);z.__webglTexture===void 0&&(z.__webglTexture=o.createTexture(),r.memory.textures++)}if(P.samples>0&&at(P)===!1){B.__webglMultisampledFramebuffer=o.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let gt=0;gt<ut.length;gt++){const Ft=ut[gt];B.__webglColorRenderbuffer[gt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,B.__webglColorRenderbuffer[gt]);const z=s.convert(Ft.format,Ft.colorSpace),G=s.convert(Ft.type),N=y(Ft.internalFormat,z,G,Ft.colorSpace,P.isXRRenderTarget===!0),ct=wt(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,ct,N,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+gt,o.RENDERBUFFER,B.__webglColorRenderbuffer[gt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=o.createRenderbuffer(),kt(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(tt){e.bindTexture(o.TEXTURE_CUBE_MAP,q.__webglTexture),Ot(o.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)Pt(B.__webglFramebuffer[gt][Ft],P,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft);else Pt(B.__webglFramebuffer[gt],P,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);p(b)&&m(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let gt=0,Ft=ut.length;gt<Ft;gt++){const z=ut[gt],G=n.get(z);let N=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(N,G.__webglTexture),Ot(N,z),Pt(B.__webglFramebuffer,P,z,o.COLOR_ATTACHMENT0+gt,N,0),p(z)&&m(N)}e.unbindTexture()}else{let gt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(gt,q.__webglTexture),Ot(gt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)Pt(B.__webglFramebuffer[Ft],P,b,o.COLOR_ATTACHMENT0,gt,Ft);else Pt(B.__webglFramebuffer,P,b,o.COLOR_ATTACHMENT0,gt,0);p(b)&&m(gt),e.unbindTexture()}P.depthBuffer&&re(P)}function ot(P){const b=P.textures;for(let B=0,q=b.length;B<q;B++){const ut=b[B];if(p(ut)){const tt=x(P),Nt=n.get(ut).__webglTexture;e.bindTexture(tt,Nt),m(tt),e.unbindTexture()}}}const rt=[],Q=[];function st(P){if(P.samples>0){if(at(P)===!1){const b=P.textures,B=P.width,q=P.height;let ut=o.COLOR_BUFFER_BIT;const tt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=n.get(P),gt=b.length>1;if(gt)for(let z=0;z<b.length;z++)e.bindFramebuffer(o.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+z,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Nt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+z,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const Ft=P.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let z=0;z<b.length;z++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ut|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ut|=o.STENCIL_BUFFER_BIT)),gt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Nt.__webglColorRenderbuffer[z]);const G=n.get(b[z]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,G,0)}o.blitFramebuffer(0,0,B,q,0,0,B,q,ut,o.NEAREST),l===!0&&(rt.length=0,Q.length=0,rt.push(o.COLOR_ATTACHMENT0+z),P.depthBuffer&&P.resolveDepthBuffer===!1&&(rt.push(tt),Q.push(tt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Q)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),gt)for(let z=0;z<b.length;z++){e.bindFramebuffer(o.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+z,o.RENDERBUFFER,Nt.__webglColorRenderbuffer[z]);const G=n.get(b[z]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Nt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+z,o.TEXTURE_2D,G,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function wt(P){return Math.min(i.maxSamples,P.samples)}function at(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xt(P){const b=r.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function Xt(P,b){const B=P.colorSpace,q=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==so&&B!==Gi&&(be.getTransfer(B)===Ce?(q!==Wn||ut!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=it,this.setTextureCube=$,this.rebindTextures=le,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=at}function mv(o,t){function e(n,i=Gi){let s;const r=be.getTransfer(i);if(n===ii)return o.UNSIGNED_BYTE;if(n===hc)return o.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return o.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===zu)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===Iu)return o.BYTE;if(n===Uu)return o.SHORT;if(n===Do)return o.UNSIGNED_SHORT;if(n===cc)return o.INT;if(n===bs)return o.UNSIGNED_INT;if(n===ci)return o.FLOAT;if(n===Vo)return o.HALF_FLOAT;if(n===Fu)return o.ALPHA;if(n===Ou)return o.RGB;if(n===Wn)return o.RGBA;if(n===Uo)return o.DEPTH_COMPONENT;if(n===No)return o.DEPTH_STENCIL;if(n===dc)return o.RED;if(n===fc)return o.RED_INTEGER;if(n===ku)return o.RG;if(n===pc)return o.RG_INTEGER;if(n===mc)return o.RGBA_INTEGER;if(n===Ur||n===Nr||n===zr||n===Fr)if(r===Ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ur)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ur)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===_l||n===yl||n===Ml)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===bl||n===Sl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wl||n===bl)return r===Ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sl)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===El||n===Al||n===Cl||n===Pl||n===Rl||n===Ll||n===Dl||n===Il||n===Ul||n===Nl||n===zl||n===Fl||n===Ol)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Tl)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return r===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Bl||n===Hl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===kl)return r===Ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Vl||n===Wl||n===Xl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Gl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Io?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`;class xv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ed(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new an({vertexShader:gv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new D(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _v extends Ts{constructor(t,e){super();const n=this;let i=null,s=1,r=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new xv,m={},x=e.getContextAttributes();let y=null,_=null;const E=[],T=[],C=new ht;let R=null;const w=new wn;w.viewport=new De;const M=new wn;M.viewport=new De;const L=[w,M],U=new k0;let O=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let lt=E[nt];return lt===void 0&&(lt=new La,E[nt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(nt){let lt=E[nt];return lt===void 0&&(lt=new La,E[nt]=lt),lt.getGripSpace()},this.getHand=function(nt){let lt=E[nt];return lt===void 0&&(lt=new La,E[nt]=lt),lt.getHandSpace()};function H(nt){const lt=T.indexOf(nt.inputSource);if(lt===-1)return;const Pt=E[lt];Pt!==void 0&&(Pt.update(nt.inputSource,nt.frame,c||r),Pt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Y(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",it);for(let nt=0;nt<E.length;nt++){const lt=T[nt];lt!==null&&(T[nt]=null,E[nt].disconnect(lt))}O=null,j=null,p.reset();for(const nt in m)delete m[nt];t.setRenderTarget(y),f=null,d=null,h=null,i=null,_=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){s=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",it),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,kt=null,zt=null;x.depth&&(zt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=x.stencil?No:Uo,kt=x.stencil?Io:bs);const re={colorFormat:e.RGBA8,depthFormat:zt,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(re),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ji(d.textureWidth,d.textureHeight,{format:Wn,type:ii,depthTexture:new td(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Pt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,Pt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ji(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function it(nt){for(let lt=0;lt<nt.removed.length;lt++){const Pt=nt.removed[lt],kt=T.indexOf(Pt);kt>=0&&(T[kt]=null,E[kt].disconnect(Pt))}for(let lt=0;lt<nt.added.length;lt++){const Pt=nt.added[lt];let kt=T.indexOf(Pt);if(kt===-1){for(let re=0;re<E.length;re++)if(re>=T.length){T.push(Pt),kt=re;break}else if(T[re]===null){T[re]=Pt,kt=re;break}if(kt===-1)break}const zt=E[kt];zt&&zt.connect(Pt)}}const $=new S,pt=new S;function St(nt,lt,Pt){$.setFromMatrixPosition(lt.matrixWorld),pt.setFromMatrixPosition(Pt.matrixWorld);const kt=$.distanceTo(pt),zt=lt.projectionMatrix.elements,re=Pt.projectionMatrix.elements,le=zt[14]/(zt[10]-1),I=zt[14]/(zt[10]+1),ot=(zt[9]+1)/zt[5],rt=(zt[9]-1)/zt[5],Q=(zt[8]-1)/zt[0],st=(re[8]+1)/re[0],wt=le*Q,at=le*st,xt=kt/(-Q+st),Xt=xt*-Q;if(lt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Xt),nt.translateZ(xt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),zt[10]===-1)nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Vt=le+xt,P=I+xt,b=wt-Xt,B=at+(kt-Xt),q=ot*I/P*Vt,ut=rt*I/P*Vt;nt.projectionMatrix.makePerspective(b,B,q,ut,Vt,P),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function At(nt,lt){lt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(lt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let lt=nt.near,Pt=nt.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),U.near=M.near=w.near=lt,U.far=M.far=w.far=Pt,(O!==U.near||j!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,j=U.far),U.layers.mask=nt.layers.mask|6,w.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;const kt=nt.parent,zt=U.cameras;At(U,kt);for(let re=0;re<zt.length;re++)At(zt[re],kt);zt.length===2?St(U,w,M):U.projectionMatrix.copy(w.projectionMatrix),Ot(nt,U,kt)};function Ot(nt,lt,Pt){Pt===null?nt.matrix.copy(lt.matrixWorld):(nt.matrix.copy(Pt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(lt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=$l*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(nt){return m[nt]};let Qt=null;function Bt(nt,lt){if(u=lt.getViewerPose(c||r),g=lt,u!==null){const Pt=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let kt=!1;Pt.length!==U.cameras.length&&(U.cameras.length=0,kt=!0);for(let I=0;I<Pt.length;I++){const ot=Pt[I];let rt=null;if(f!==null)rt=f.getViewport(ot);else{const st=h.getViewSubImage(d,ot);rt=st.viewport,I===0&&(t.setRenderTargetTextures(_,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(_))}let Q=L[I];Q===void 0&&(Q=new wn,Q.layers.enable(I),Q.viewport=new De,L[I]=Q),Q.matrix.fromArray(ot.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ot.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(rt.x,rt.y,rt.width,rt.height),I===0&&(U.matrix.copy(Q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),kt===!0&&U.cameras.push(Q)}const zt=i.enabledFeatures;if(zt&&zt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const I=h.getDepthInformation(Pt[0]);I&&I.isValid&&I.texture&&p.init(I,i.renderState)}if(zt&&zt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let I=0;I<Pt.length;I++){const ot=Pt[I].camera;if(ot){let rt=m[ot];rt||(rt=new ed,m[ot]=rt);const Q=h.getCameraImage(ot);rt.sourceTexture=Q}}}}for(let Pt=0;Pt<E.length;Pt++){const kt=T[Pt],zt=E[Pt];kt!==null&&zt!==void 0&&zt.update(kt,lt,c||r)}Qt&&Qt(nt,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const Yt=new gd;Yt.setAnimationLoop(Bt),this.setAnimationLoop=function(nt){Qt=nt},this.dispose=function(){}}}const ls=new Fn,yv=new Se;function Mv(o,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,qu(o)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===fn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===fn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,_=x.envMapRotation;y&&(p.envMap.value=y,ls.copy(_),ls.x*=-1,ls.y*=-1,ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),p.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(ls)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wv(o,t,e,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;n.uniformBlockBinding(x,_)}function c(x,y){let _=i[x.id];_===void 0&&(g(x),_=u(x),i[x.id]=_,x.addEventListener("dispose",p));const E=y.program;n.updateUBOMapping(x,E);const T=t.render.frame;s[x.id]!==T&&(d(x),s[x.id]=T)}function u(x){const y=h();x.__bindingPointIndex=y;const _=o.createBuffer(),E=x.__size,T=x.usage;return o.bindBuffer(o.UNIFORM_BUFFER,_),o.bufferData(o.UNIFORM_BUFFER,E,T),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,y,_),_}function h(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=i[x.id],_=x.uniforms,E=x.__cache;o.bindBuffer(o.UNIFORM_BUFFER,y);for(let T=0,C=_.length;T<C;T++){const R=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,M=R.length;w<M;w++){const L=R[w];if(f(L,T,w,E)===!0){const U=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let j=0;for(let H=0;H<O.length;H++){const Y=O[H],it=v(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,U+j,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,j),j+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,U,L.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(x,y,_,E){const T=x.value,C=y+"_"+_;if(E[C]===void 0)return typeof T=="number"||typeof T=="boolean"?E[C]=T:E[C]=T.clone(),!0;{const R=E[C];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return E[C]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(x){const y=x.uniforms;let _=0;const E=16;for(let C=0,R=y.length;C<R;C++){const w=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,L=w.length;M<L;M++){const U=w[M],O=Array.isArray(U.value)?U.value:[U.value];for(let j=0,H=O.length;j<H;j++){const Y=O[j],it=v(Y),$=_%E,pt=$%it.boundary,St=$+pt;_+=pt,St!==0&&E-St<it.storage&&(_+=E-St),U.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=it.storage}}}const T=_%E;return T>0&&(_+=E-T),x.__size=_,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){const y=x.target;y.removeEventListener("dispose",p);const _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),o.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(const x in i)o.deleteBuffer(i[x]);r=[],i={},s={}}return{bind:l,update:c,dispose:m}}class Md{constructor(t={}){const{canvas:e=Cf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=ke;let T=0,C=0,R=null,w=-1,M=null;const L=new De,U=new De;let O=null;const j=new Z(0);let H=0,Y=e.width,it=e.height,$=1,pt=null,St=null;const At=new De(0,0,Y,it),Ot=new De(0,0,Y,it);let Qt=!1;const Bt=new xc;let Yt=!1,nt=!1;const lt=new Se,Pt=new S,kt=new De,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function le(){return R===null?$:1}let I=n;function ot(A,V){return e.getContext(A,V)}try{const A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rc}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",k,!1),I===null){const V="webgl2";if(I=ot(V,A),I===null)throw ot(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let rt,Q,st,wt,at,xt,Xt,Vt,P,b,B,q,ut,tt,Nt,gt,Ft,z,G,N,ct,Tt,mt,$t;function F(){rt=new Ig(I),rt.init(),Tt=new mv(I,rt),Q=new Eg(I,rt,t,Tt),st=new fv(I,rt),Q.reversedDepthBuffer&&d&&st.buffers.depth.setReversed(!0),wt=new zg(I),at=new tv,xt=new pv(I,rt,st,at,Q,Tt,wt),Xt=new Cg(_),Vt=new Dg(_),P=new G0(I),mt=new Sg(I,P),b=new Ug(I,P,wt,mt),B=new Og(I,b,P,wt),G=new Fg(I,Q,xt),gt=new Ag(at),q=new Q1(_,Xt,Vt,rt,Q,mt,gt),ut=new Mv(_,at),tt=new nv,Nt=new lv(rt),z=new bg(_,Xt,Vt,st,B,f,l),Ft=new uv(_,B,Q),$t=new wv(I,wt,Q,st),N=new Tg(I,rt,wt),ct=new Ng(I,rt,wt),wt.programs=q.programs,_.capabilities=Q,_.extensions=rt,_.properties=at,_.renderLists=tt,_.shadowMap=Ft,_.state=st,_.info=wt}F();const _t=new _v(_,I);this.xr=_t,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A!==void 0&&($=A,this.setSize(Y,it,!1))},this.getSize=function(A){return A.set(Y,it)},this.setSize=function(A,V,K=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,it=V,e.width=Math.floor(A*$),e.height=Math.floor(V*$),K===!0&&(e.style.width=A+"px",e.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Y*$,it*$).floor()},this.setDrawingBufferSize=function(A,V,K){Y=A,it=V,$=K,e.width=Math.floor(A*K),e.height=Math.floor(V*K),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(At)},this.setViewport=function(A,V,K,J){A.isVector4?At.set(A.x,A.y,A.z,A.w):At.set(A,V,K,J),st.viewport(L.copy(At).multiplyScalar($).round())},this.getScissor=function(A){return A.copy(Ot)},this.setScissor=function(A,V,K,J){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,V,K,J),st.scissor(U.copy(Ot).multiplyScalar($).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(A){st.setScissorTest(Qt=A)},this.setOpaqueSort=function(A){pt=A},this.setTransparentSort=function(A){St=A},this.getClearColor=function(A){return A.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,K=!0){let J=0;if(A){let W=!1;if(R!==null){const yt=R.texture.format;W=yt===mc||yt===pc||yt===fc}if(W){const yt=R.texture.type,It=yt===ii||yt===bs||yt===Do||yt===Io||yt===hc||yt===uc,Wt=z.getClearColor(),Gt=z.getClearAlpha(),te=Wt.r,ne=Wt.g,Zt=Wt.b;It?(g[0]=te,g[1]=ne,g[2]=Zt,g[3]=Gt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=te,v[1]=ne,v[2]=Zt,v[3]=Gt,I.clearBufferiv(I.COLOR,0,v))}else J|=I.COLOR_BUFFER_BIT}V&&(J|=I.DEPTH_BUFFER_BIT),K&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",k,!1),z.dispose(),tt.dispose(),Nt.dispose(),at.dispose(),Xt.dispose(),Vt.dispose(),B.dispose(),mt.dispose(),$t.dispose(),q.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",si),_t.removeEventListener("sessionend",Rc),es.stop()};function Et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const A=wt.autoReset,V=Ft.enabled,K=Ft.autoUpdate,J=Ft.needsUpdate,W=Ft.type;F(),wt.autoReset=A,Ft.enabled=V,Ft.autoUpdate=K,Ft.needsUpdate=J,Ft.type=W}function k(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function X(A){const V=A.target;V.removeEventListener("dispose",X),vt(V)}function vt(A){Jt(A),at.remove(A)}function Jt(A){const V=at.get(A).programs;V!==void 0&&(V.forEach(function(K){q.releaseProgram(K)}),A.isShaderMaterial&&q.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,K,J,W,yt){V===null&&(V=zt);const It=W.isMesh&&W.matrixWorld.determinant()<0,Wt=Dd(A,V,K,J,W);st.setMaterial(J,It);let Gt=K.index,te=1;if(J.wireframe===!0){if(Gt=b.getWireframeAttribute(K),Gt===void 0)return;te=2}const ne=K.drawRange,Zt=K.attributes.position;let pe=ne.start*te,Ae=(ne.start+ne.count)*te;yt!==null&&(pe=Math.max(pe,yt.start*te),Ae=Math.min(Ae,(yt.start+yt.count)*te)),Gt!==null?(pe=Math.max(pe,0),Ae=Math.min(Ae,Gt.count)):Zt!=null&&(pe=Math.max(pe,0),Ae=Math.min(Ae,Zt.count));const We=Ae-pe;if(We<0||We===1/0)return;mt.setup(W,J,Wt,K,Gt);let Fe,Ie=N;if(Gt!==null&&(Fe=P.get(Gt),Ie=ct,Ie.setIndex(Fe)),W.isMesh)J.wireframe===!0?(st.setLineWidth(J.wireframeLinewidth*le()),Ie.setMode(I.LINES)):Ie.setMode(I.TRIANGLES);else if(W.isLine){let jt=J.linewidth;jt===void 0&&(jt=1),st.setLineWidth(jt*le()),W.isLineSegments?Ie.setMode(I.LINES):W.isLineLoop?Ie.setMode(I.LINE_LOOP):Ie.setMode(I.LINE_STRIP)}else W.isPoints?Ie.setMode(I.POINTS):W.isSprite&&Ie.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)zo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ie.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const jt=W._multiDrawStarts,He=W._multiDrawCounts,ye=W._multiDrawCount,Dn=Gt?P.get(Gt).bytesPerElement:1,As=at.get(J).currentProgram.getUniforms();for(let In=0;In<ye;In++)As.setValue(I,"_gl_DrawID",In),Ie.render(jt[In]/Dn,He[In])}else if(W.isInstancedMesh)Ie.renderInstances(pe,We,W.count);else if(K.isInstancedBufferGeometry){const jt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,He=Math.min(K.instanceCount,jt);Ie.renderInstances(pe,We,He)}else Ie.render(pe,We)};function fe(A,V,K){A.transparent===!0&&A.side===oe&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,$o(A,V,K),A.side=Ki,A.needsUpdate=!0,$o(A,V,K),A.side=oe):$o(A,V,K)}this.compile=function(A,V,K=null){K===null&&(K=A),m=Nt.get(K),m.init(V),y.push(m),K.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),A!==K&&A.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const J=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const yt=W.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){const Wt=yt[It];fe(Wt,K,W),J.add(Wt)}else fe(yt,K,W),J.add(yt)}),m=y.pop(),J},this.compileAsync=function(A,V,K=null){const J=this.compile(A,V,K);return new Promise(W=>{function yt(){if(J.forEach(function(It){at.get(It).currentProgram.isReady()&&J.delete(It)}),J.size===0){W(A);return}setTimeout(yt,10)}rt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ve=null;function Ln(A){ve&&ve(A)}function si(){es.stop()}function Rc(){es.start()}const es=new gd;es.setAnimationLoop(Ln),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(A){ve=A,_t.setAnimationLoop(A),A===null?es.stop():es.start()},_t.addEventListener("sessionstart",si),_t.addEventListener("sessionend",Rc),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(V),V=_t.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,V,R),m=Nt.get(A,y.length),m.init(V),y.push(m),lt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Bt.setFromProjectionMatrix(lt,hi,V.reversedDepth),nt=this.localClippingEnabled,Yt=gt.init(this.clippingPlanes,nt),p=tt.get(A,x.length),p.init(),x.push(p),_t.enabled===!0&&_t.isPresenting===!0){const yt=_.xr.getDepthSensingMesh();yt!==null&&aa(yt,V,-1/0,_.sortObjects)}aa(A,V,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(pt,St),re=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,re&&z.addToRenderList(p,A),this.info.render.frame++,Yt===!0&&gt.beginShadows();const K=m.state.shadowsArray;Ft.render(K,A,V),Yt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=p.opaque,W=p.transmissive;if(m.setupLights(),V.isArrayCamera){const yt=V.cameras;if(W.length>0)for(let It=0,Wt=yt.length;It<Wt;It++){const Gt=yt[It];Dc(J,W,A,Gt)}re&&z.render(A);for(let It=0,Wt=yt.length;It<Wt;It++){const Gt=yt[It];Lc(p,A,Gt,Gt.viewport)}}else W.length>0&&Dc(J,W,A,V),re&&z.render(A),Lc(p,A,V);R!==null&&C===0&&(xt.updateMultisampleRenderTarget(R),xt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,V),mt.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],Yt===!0&&gt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function aa(A,V,K,J){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Bt.intersectsSprite(A)){J&&kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(lt);const It=B.update(A),Wt=A.material;Wt.visible&&p.push(A,It,Wt,K,kt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Bt.intersectsObject(A))){const It=B.update(A),Wt=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),kt.copy(A.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),kt.copy(It.boundingSphere.center)),kt.applyMatrix4(A.matrixWorld).applyMatrix4(lt)),Array.isArray(Wt)){const Gt=It.groups;for(let te=0,ne=Gt.length;te<ne;te++){const Zt=Gt[te],pe=Wt[Zt.materialIndex];pe&&pe.visible&&p.push(A,It,pe,K,kt.z,Zt)}}else Wt.visible&&p.push(A,It,Wt,K,kt.z,null)}}const yt=A.children;for(let It=0,Wt=yt.length;It<Wt;It++)aa(yt[It],V,K,J)}function Lc(A,V,K,J){const W=A.opaque,yt=A.transmissive,It=A.transparent;m.setupLightsView(K),Yt===!0&&gt.setGlobalState(_.clippingPlanes,K),J&&st.viewport(L.copy(J)),W.length>0&&qo(W,V,K),yt.length>0&&qo(yt,V,K),It.length>0&&qo(It,V,K),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Dc(A,V,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Ji(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Vo:ii,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));const yt=m.state.transmissionRenderTarget[J.id],It=J.viewport||L;yt.setSize(It.z*_.transmissionResolutionScale,It.w*_.transmissionResolutionScale);const Wt=_.getRenderTarget(),Gt=_.getActiveCubeFace(),te=_.getActiveMipmapLevel();_.setRenderTarget(yt),_.getClearColor(j),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),re&&z.render(K);const ne=_.toneMapping;_.toneMapping=Zi;const Zt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),Yt===!0&&gt.setGlobalState(_.clippingPlanes,J),qo(A,K,J),xt.updateMultisampleRenderTarget(yt),xt.updateRenderTargetMipmap(yt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Ae=0,We=V.length;Ae<We;Ae++){const Fe=V[Ae],Ie=Fe.object,jt=Fe.geometry,He=Fe.material,ye=Fe.group;if(He.side===oe&&Ie.layers.test(J.layers)){const Dn=He.side;He.side=fn,He.needsUpdate=!0,Ic(Ie,K,J,jt,He,ye),He.side=Dn,He.needsUpdate=!0,pe=!0}}pe===!0&&(xt.updateMultisampleRenderTarget(yt),xt.updateRenderTargetMipmap(yt))}_.setRenderTarget(Wt,Gt,te),_.setClearColor(j,H),Zt!==void 0&&(J.viewport=Zt),_.toneMapping=ne}function qo(A,V,K){const J=V.isScene===!0?V.overrideMaterial:null;for(let W=0,yt=A.length;W<yt;W++){const It=A[W],Wt=It.object,Gt=It.geometry,te=It.group;let ne=It.material;ne.allowOverride===!0&&J!==null&&(ne=J),Wt.layers.test(K.layers)&&Ic(Wt,V,K,Gt,ne,te)}}function Ic(A,V,K,J,W,yt){A.onBeforeRender(_,V,K,J,W,yt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(_,V,K,J,A,yt),W.transparent===!0&&W.side===oe&&W.forceSinglePass===!1?(W.side=fn,W.needsUpdate=!0,_.renderBufferDirect(K,V,J,W,A,yt),W.side=Ki,W.needsUpdate=!0,_.renderBufferDirect(K,V,J,W,A,yt),W.side=oe):_.renderBufferDirect(K,V,J,W,A,yt),A.onAfterRender(_,V,K,J,W,yt)}function $o(A,V,K){V.isScene!==!0&&(V=zt);const J=at.get(A),W=m.state.lights,yt=m.state.shadowsArray,It=W.state.version,Wt=q.getParameters(A,W.state,yt,V,K),Gt=q.getProgramCacheKey(Wt);let te=J.programs;J.environment=A.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(A.isMeshStandardMaterial?Vt:Xt).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,te===void 0&&(A.addEventListener("dispose",X),te=new Map,J.programs=te);let ne=te.get(Gt);if(ne!==void 0){if(J.currentProgram===ne&&J.lightsStateVersion===It)return Nc(A,Wt),ne}else Wt.uniforms=q.getUniforms(A),A.onBeforeCompile(Wt,_),ne=q.acquireProgram(Wt,Gt),te.set(Gt,ne),J.uniforms=Wt.uniforms;const Zt=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Zt.clippingPlanes=gt.uniform),Nc(A,Wt),J.needsLights=Ud(A),J.lightsStateVersion=It,J.needsLights&&(Zt.ambientLightColor.value=W.state.ambient,Zt.lightProbe.value=W.state.probe,Zt.directionalLights.value=W.state.directional,Zt.directionalLightShadows.value=W.state.directionalShadow,Zt.spotLights.value=W.state.spot,Zt.spotLightShadows.value=W.state.spotShadow,Zt.rectAreaLights.value=W.state.rectArea,Zt.ltc_1.value=W.state.rectAreaLTC1,Zt.ltc_2.value=W.state.rectAreaLTC2,Zt.pointLights.value=W.state.point,Zt.pointLightShadows.value=W.state.pointShadow,Zt.hemisphereLights.value=W.state.hemi,Zt.directionalShadowMap.value=W.state.directionalShadowMap,Zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Zt.spotShadowMap.value=W.state.spotShadowMap,Zt.spotLightMatrix.value=W.state.spotLightMatrix,Zt.spotLightMap.value=W.state.spotLightMap,Zt.pointShadowMap.value=W.state.pointShadowMap,Zt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=ne,J.uniformsList=null,ne}function Uc(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=Hr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Nc(A,V){const K=at.get(A);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function Dd(A,V,K,J,W){V.isScene!==!0&&(V=zt),xt.resetTextureUnits();const yt=V.fog,It=J.isMeshStandardMaterial?V.environment:null,Wt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:so,Gt=(J.isMeshStandardMaterial?Vt:Xt).get(J.envMap||It),te=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ne=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Zt=!!K.morphAttributes.position,pe=!!K.morphAttributes.normal,Ae=!!K.morphAttributes.color;let We=Zi;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(We=_.toneMapping);const Fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ie=Fe!==void 0?Fe.length:0,jt=at.get(J),He=m.state.lights;if(Yt===!0&&(nt===!0||A!==M)){const vn=A===M&&J.id===w;gt.setState(J,A,vn)}let ye=!1;J.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==He.state.version||jt.outputColorSpace!==Wt||W.isBatchedMesh&&jt.batching===!1||!W.isBatchedMesh&&jt.batching===!0||W.isBatchedMesh&&jt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&jt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&jt.instancing===!1||!W.isInstancedMesh&&jt.instancing===!0||W.isSkinnedMesh&&jt.skinning===!1||!W.isSkinnedMesh&&jt.skinning===!0||W.isInstancedMesh&&jt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&jt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&jt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&jt.instancingMorph===!1&&W.morphTexture!==null||jt.envMap!==Gt||J.fog===!0&&jt.fog!==yt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==gt.numPlanes||jt.numIntersection!==gt.numIntersection)||jt.vertexAlphas!==te||jt.vertexTangents!==ne||jt.morphTargets!==Zt||jt.morphNormals!==pe||jt.morphColors!==Ae||jt.toneMapping!==We||jt.morphTargetsCount!==Ie)&&(ye=!0):(ye=!0,jt.__version=J.version);let Dn=jt.currentProgram;ye===!0&&(Dn=$o(J,V,W));let As=!1,In=!1,fo=!1;const Ge=Dn.getUniforms(),kn=jt.uniforms;if(st.useProgram(Dn.program)&&(As=!0,In=!0,fo=!0),J.id!==w&&(w=J.id,In=!0),As||M!==A){st.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ge.setValue(I,"projectionMatrix",A.projectionMatrix),Ge.setValue(I,"viewMatrix",A.matrixWorldInverse);const An=Ge.map.cameraPosition;An!==void 0&&An.setValue(I,Pt.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&Ge.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ge.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,In=!0,fo=!0)}if(W.isSkinnedMesh){Ge.setOptional(I,W,"bindMatrix"),Ge.setOptional(I,W,"bindMatrixInverse");const vn=W.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Ge.setValue(I,"boneTexture",vn.boneTexture,xt))}W.isBatchedMesh&&(Ge.setOptional(I,W,"batchingTexture"),Ge.setValue(I,"batchingTexture",W._matricesTexture,xt),Ge.setOptional(I,W,"batchingIdTexture"),Ge.setValue(I,"batchingIdTexture",W._indirectTexture,xt),Ge.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Ge.setValue(I,"batchingColorTexture",W._colorsTexture,xt));const Bn=K.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&G.update(W,K,Dn),(In||jt.receiveShadow!==W.receiveShadow)&&(jt.receiveShadow=W.receiveShadow,Ge.setValue(I,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(kn.envMap.value=Gt,kn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(kn.envMapIntensity.value=V.environmentIntensity),In&&(Ge.setValue(I,"toneMappingExposure",_.toneMappingExposure),jt.needsLights&&Id(kn,fo),yt&&J.fog===!0&&ut.refreshFogUniforms(kn,yt),ut.refreshMaterialUniforms(kn,J,$,it,m.state.transmissionRenderTarget[A.id]),Hr.upload(I,Uc(jt),kn,xt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Hr.upload(I,Uc(jt),kn,xt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ge.setValue(I,"center",W.center),Ge.setValue(I,"modelViewMatrix",W.modelViewMatrix),Ge.setValue(I,"normalMatrix",W.normalMatrix),Ge.setValue(I,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const vn=J.uniformsGroups;for(let An=0,la=vn.length;An<la;An++){const ns=vn[An];$t.update(ns,Dn),$t.bind(ns,Dn)}}return Dn}function Id(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Ud(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,V,K){const J=at.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),at.get(A.texture).__webglTexture=V,at.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const K=at.get(A);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0};const Nd=I.createFramebuffer();this.setRenderTarget=function(A,V=0,K=0){R=A,T=V,C=K;let J=!0,W=null,yt=!1,It=!1;if(A){const Gt=at.get(A);if(Gt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(Gt.__webglFramebuffer===void 0)xt.setupRenderTarget(A);else if(Gt.__hasExternalTextures)xt.rebindTextures(A,at.get(A.texture).__webglTexture,at.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Zt=A.depthTexture;if(Gt.__boundDepthTexture!==Zt){if(Zt!==null&&at.has(Zt)&&(A.width!==Zt.image.width||A.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(A)}}const te=A.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(It=!0);const ne=at.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ne[V])?W=ne[V][K]:W=ne[V],yt=!0):A.samples>0&&xt.useMultisampledRTT(A)===!1?W=at.get(A).__webglMultisampledFramebuffer:Array.isArray(ne)?W=ne[K]:W=ne,L.copy(A.viewport),U.copy(A.scissor),O=A.scissorTest}else L.copy(At).multiplyScalar($).floor(),U.copy(Ot).multiplyScalar($).floor(),O=Qt;if(K!==0&&(W=Nd),st.bindFramebuffer(I.FRAMEBUFFER,W)&&J&&st.drawBuffers(A,W),st.viewport(L),st.scissor(U),st.setScissorTest(O),yt){const Gt=at.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Gt.__webglTexture,K)}else if(It){const Gt=V;for(let te=0;te<A.textures.length;te++){const ne=at.get(A.textures[te]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+te,ne.__webglTexture,K,Gt)}}else if(A!==null&&K!==0){const Gt=at.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Gt.__webglTexture,K)}w=-1},this.readRenderTargetPixels=function(A,V,K,J,W,yt,It,Wt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Gt=Gt[It]),Gt){st.bindFramebuffer(I.FRAMEBUFFER,Gt);try{const te=A.textures[Wt],ne=te.format,Zt=te.type;if(!Q.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-J&&K>=0&&K<=A.height-W&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Wt),I.readPixels(V,K,J,W,Tt.convert(ne),Tt.convert(Zt),yt))}finally{const te=R!==null?at.get(R).__webglFramebuffer:null;st.bindFramebuffer(I.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(A,V,K,J,W,yt,It,Wt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Gt=Gt[It]),Gt)if(V>=0&&V<=A.width-J&&K>=0&&K<=A.height-W){st.bindFramebuffer(I.FRAMEBUFFER,Gt);const te=A.textures[Wt],ne=te.format,Zt=te.type;if(!Q.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,pe),I.bufferData(I.PIXEL_PACK_BUFFER,yt.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Wt),I.readPixels(V,K,J,W,Tt.convert(ne),Tt.convert(Zt),0);const Ae=R!==null?at.get(R).__webglFramebuffer:null;st.bindFramebuffer(I.FRAMEBUFFER,Ae);const We=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pf(I,We,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,pe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,yt),I.deleteBuffer(pe),I.deleteSync(We),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,K=0){const J=Math.pow(2,-K),W=Math.floor(A.image.width*J),yt=Math.floor(A.image.height*J),It=V!==null?V.x:0,Wt=V!==null?V.y:0;xt.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,It,Wt,W,yt),st.unbindTexture()};const zd=I.createFramebuffer(),Fd=I.createFramebuffer();this.copyTextureToTexture=function(A,V,K=null,J=null,W=0,yt=null){yt===null&&(W!==0?(zo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=W,W=0):yt=0);let It,Wt,Gt,te,ne,Zt,pe,Ae,We;const Fe=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(K!==null)It=K.max.x-K.min.x,Wt=K.max.y-K.min.y,Gt=K.isBox3?K.max.z-K.min.z:1,te=K.min.x,ne=K.min.y,Zt=K.isBox3?K.min.z:0;else{const Bn=Math.pow(2,-W);It=Math.floor(Fe.width*Bn),Wt=Math.floor(Fe.height*Bn),A.isDataArrayTexture?Gt=Fe.depth:A.isData3DTexture?Gt=Math.floor(Fe.depth*Bn):Gt=1,te=0,ne=0,Zt=0}J!==null?(pe=J.x,Ae=J.y,We=J.z):(pe=0,Ae=0,We=0);const Ie=Tt.convert(V.format),jt=Tt.convert(V.type);let He;V.isData3DTexture?(xt.setTexture3D(V,0),He=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(xt.setTexture2DArray(V,0),He=I.TEXTURE_2D_ARRAY):(xt.setTexture2D(V,0),He=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);const ye=I.getParameter(I.UNPACK_ROW_LENGTH),Dn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),As=I.getParameter(I.UNPACK_SKIP_PIXELS),In=I.getParameter(I.UNPACK_SKIP_ROWS),fo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Fe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Fe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,te),I.pixelStorei(I.UNPACK_SKIP_ROWS,ne),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zt);const Ge=A.isDataArrayTexture||A.isData3DTexture,kn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const Bn=at.get(A),vn=at.get(V),An=at.get(Bn.__renderTarget),la=at.get(vn.__renderTarget);st.bindFramebuffer(I.READ_FRAMEBUFFER,An.__webglFramebuffer),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,la.__webglFramebuffer);for(let ns=0;ns<Gt;ns++)Ge&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(A).__webglTexture,W,Zt+ns),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(V).__webglTexture,yt,We+ns)),I.blitFramebuffer(te,ne,It,Wt,pe,Ae,It,Wt,I.DEPTH_BUFFER_BIT,I.NEAREST);st.bindFramebuffer(I.READ_FRAMEBUFFER,null),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||at.has(A)){const Bn=at.get(A),vn=at.get(V);st.bindFramebuffer(I.READ_FRAMEBUFFER,zd),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fd);for(let An=0;An<Gt;An++)Ge?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Bn.__webglTexture,W,Zt+An):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Bn.__webglTexture,W),kn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vn.__webglTexture,yt,We+An):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vn.__webglTexture,yt),W!==0?I.blitFramebuffer(te,ne,It,Wt,pe,Ae,It,Wt,I.COLOR_BUFFER_BIT,I.NEAREST):kn?I.copyTexSubImage3D(He,yt,pe,Ae,We+An,te,ne,It,Wt):I.copyTexSubImage2D(He,yt,pe,Ae,te,ne,It,Wt);st.bindFramebuffer(I.READ_FRAMEBUFFER,null),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else kn?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(He,yt,pe,Ae,We,It,Wt,Gt,Ie,jt,Fe.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(He,yt,pe,Ae,We,It,Wt,Gt,Ie,Fe.data):I.texSubImage3D(He,yt,pe,Ae,We,It,Wt,Gt,Ie,jt,Fe):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,yt,pe,Ae,It,Wt,Ie,jt,Fe.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,yt,pe,Ae,Fe.width,Fe.height,Ie,Fe.data):I.texSubImage2D(I.TEXTURE_2D,yt,pe,Ae,It,Wt,Ie,jt,Fe);I.pixelStorei(I.UNPACK_ROW_LENGTH,ye),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,As),I.pixelStorei(I.UNPACK_SKIP_ROWS,In),I.pixelStorei(I.UNPACK_SKIP_IMAGES,fo),yt===0&&V.generateMipmaps&&I.generateMipmap(He),st.unbindTexture()},this.initRenderTarget=function(A){at.get(A).__webglFramebuffer===void 0&&xt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?xt.setTextureCube(A,0):A.isData3DTexture?xt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?xt.setTexture2DArray(A,0):xt.setTexture2D(A,0),st.unbindTexture()},this.resetState=function(){T=0,C=0,R=null,st.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}const jh={type:"change"},Tc={type:"start"},wd={type:"end"},Ar=new Wo,Kh=new Ei,bv=Math.cos(70*Af.DEG2RAD),je=new S,Cn=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ya=1e-6;class Sv extends B0{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.target=new S,this.cursor=new S,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Js.ROTATE,MIDDLE:Js.DOLLY,RIGHT:Js.PAN},this.touches={ONE:$s.ROTATE,TWO:$s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new S,this._lastQuaternion=new Ze,this._lastTargetPosition=new S,this._quat=new Ze().setFromUnitVectors(t.up,new S(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sh,this._sphericalDelta=new Sh,this._scale=1,this._panOffset=new S,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new S,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ev.bind(this),this._onPointerDown=Tv.bind(this),this._onPointerUp=Av.bind(this),this._onContextMenu=Uv.bind(this),this._onMouseWheel=Rv.bind(this),this._onKeyDown=Lv.bind(this),this._onTouchStart=Dv.bind(this),this._onTouchMove=Iv.bind(this),this._onMouseDown=Cv.bind(this),this._onMouseMove=Pv.bind(this),this._interceptControlDown=Nv.bind(this),this._interceptControlUp=zv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jh),this.update(),this.state=Re.NONE}update(t=null){const e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),i<-Math.PI?i+=Cn:i>Math.PI&&(i-=Cn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=je.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new S(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new S(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ar.origin.copy(this.object.position),Ar.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ar.direction))<bv?this.object.lookAt(this.target):(Kh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ar.intersectPlane(Kh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ya||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ya||this._lastTargetPosition.distanceToSquared(this.target)>Ya?(this.dispatchEvent(jh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;je.copy(i).sub(this.target);let s=je.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,r=n.width,a=n.height;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Tv(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function Ev(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function Av(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wd),this.state=Re.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Cv(o){let t;switch(o.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Re.DOLLY;break;case Js.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Re.ROTATE}break;case Js.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Tc)}function Pv(o){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function Rv(o){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(o.preventDefault(),this.dispatchEvent(Tc),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(wd))}function Lv(o){this.enabled!==!1&&this._handleKeyDown(o)}function Dv(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case $s.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Re.TOUCH_ROTATE;break;case $s.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case $s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Re.TOUCH_DOLLY_PAN;break;case $s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Tc)}function Iv(o){switch(this._trackPointer(o),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Re.NONE}}function Uv(o){this.enabled!==!1&&o.preventDefault()}function Nv(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zv(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ae=(o,t,e)=>Math.min(e,Math.max(t,o)),Qn=(o,t,e)=>o+(t-o)*e,Fv=(o,t,e)=>ae((e-o)/(t-o),0,1),Le=(o,t,e)=>{const n=Fv(o,t,e);return n*n*(3-2*n)},qa=(o,t,e,n)=>Qn(o,t,1-Math.exp(-e*n)),sa=o=>1-Math.pow(1-o,3),Jh=o=>o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2,Ov=o=>{if(o===0||o===1)return o;const t=2*Math.PI/3;return Math.pow(2,-10*o)*Math.sin((o*10-.75)*t)+1},Mt=Math.PI*2;function Ee(o){let t=o>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yo(o=1337){const t=Ee(o),e=new Uint8Array(512),n=new Uint8Array(256);for(let r=0;r<256;r++)n[r]=r;for(let r=255;r>0;r--){const a=Math.floor(t()*(r+1)),l=n[r];n[r]=n[a],n[a]=l}for(let r=0;r<512;r++)e[r]=n[r&255];const i=r=>r*r*r*(r*(r*6-15)+10),s=(r,a,l)=>{switch(r&7){case 0:return a+l;case 1:return-a+l;case 2:return a-l;case 3:return-a-l;case 4:return a;case 5:return-a;case 6:return l;default:return-l}};return function(a,l){const c=Math.floor(a)&255,u=Math.floor(l)&255,h=a-Math.floor(a),d=l-Math.floor(l),f=i(h),g=i(d),v=e[e[c]+u],p=e[e[c]+u+1],m=e[e[c+1]+u],x=e[e[c+1]+u+1],y=Qn(s(v,h,d),s(m,h-1,d),f),_=Qn(s(p,h,d-1),s(x,h-1,d-1),f);return Qn(y,_,g)*.7071}}function lo(o,t,e,n=4,i=2,s=.5){let r=1,a=1,l=0,c=0;for(let u=0;u<n;u++)l+=o(t*a,e*a)*r,c+=r,r*=s,a*=i;return l/c}function Ro(o,t,e,n,i){const s=o-e,r=t-n;return Math.exp(-(s*s+r*r)/(2*i*i))}const Me={radius:9.4,seed:20261207,topY:.12},Lt={x:3.9,z:2.3,waterY:.62,radius:2.08},Tn={width:.86,banks:1.65,startY:Lt.waterY-.012,endY:.43},Ye={x:.814,z:.581},Qh=9.52,ze={x:Ye.x*Qh,z:Ye.z*Qh,y:.43},ei={x:-2.35,z:1.7,height:1.03},bd=[{id:"hazel",name:"Hazel Cottage",subtitle:"a warm little burrow",x:-4.25,z:2.35,rotation:.42,type:"cottage"},{id:"round",name:"The Round House",subtitle:"soup always on the stove",x:-1.5,z:3.8,rotation:.12,type:"round"},{id:"tower",name:"Fern Tower",subtitle:"where the stars come to read",x:-.7,z:.75,rotation:-.32,type:"tower"}],Xn={x:-3.55,z:-1.65},Gn={x:-6.15,z:-1.15},js={x:-3.15,z:4.4},Hi={x:-1.35,z:-4.15},$a={x:9.5,z:4.4,y:6.3},_n={camera:{x:17.8,y:9.6,z:21.8},target:{x:.1,y:.2,z:0},intro:{x:24.5,y:16.5,z:29.5}},Yi={main:[{x:-4,z:3.25},{x:-2.85,z:3.95},{x:-1.35,z:4.3},{x:.15,z:3.7},{x:1.55,z:3.15},{x:2.85,z:2.85}],tower:[{x:-2.35,z:3.75},{x:-1.9,z:2.55},{x:-1.3,z:1.75},{x:-1,z:1.25}]},Cr=[{x:Lt.x+.35,z:Lt.z+.24},{x:5.5,z:3.35},{x:6.05,z:3.78},{x:6.8,z:4.5},{x:ze.x,z:ze.z}],tu=64,Mn=(()=>{const o=[Cr[0],...Cr,Cr[Cr.length-1]],t=o.length-3,e=[];for(let n=0;n<=tu;n++){const i=n/tu,s=i*t,r=Math.min(Math.floor(s),t-1),a=s-r,l=o[r],c=o[r+1],u=o[r+2],h=o[r+3],d=a*a,f=d*a,g=.5*(2*c.x+(-l.x+u.x)*a+(2*l.x-5*c.x+4*u.x-h.x)*d+(-l.x+3*c.x-3*u.x+h.x)*f),v=.5*(2*c.z+(-l.z+u.z)*a+(2*l.z-5*c.z+4*u.z-h.z)*d+(-l.z+3*c.z-3*u.z+h.z)*f);e.push({x:g,z:v,t:i})}return e})();function nc(o){return Tn.startY+(Tn.endY-Tn.startY)*Le(0,1,o)}function Pi(o,t){let e={dist:1/0,t:0,x:0,z:0};for(let n=0;n<Mn.length-1;n++){const i=Mn[n],s=Mn[n+1],r=s.x-i.x,a=s.z-i.z,l=r*r+a*a||1,c=ae(((o-i.x)*r+(t-i.z)*a)/l,0,1),u=i.x+r*c,h=i.z+a*c,d=Math.hypot(o-u,t-h);d<e.dist&&(e={dist:d,t:i.t+(s.t-i.t)*c,x:u,z:h})}return e}function qi(o,t){return Math.hypot(o-Lt.x,t-Lt.z)}const jr={sunny:{label:"Sunny",blurb:"Clear skies and a soft breeze."},rainy:{label:"Rainy",blurb:"A gentle rain settles in."},snowy:{label:"Snowy",blurb:"Quiet snow drifts over the hills."},stormy:{label:"Stormy",blurb:"Thunder rolls across the island."}},we=Mt;class kv{constructor({container:t,lowPower:e=!1}){oi(this,"resize",()=>{const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.renderer.setPixelRatio(this.pixelRatio)});this.container=t,this.lowPower=e,this.dprCap=e?1.4:1.9,this.pixelRatio=Math.min(window.devicePixelRatio||1,this.dprCap),this.frameTimes=[],this.qualityTimer=0,this.onPixelRatioChange=null,this.renderer=new Md({antialias:!e,powerPreference:"high-performance",stencil:!1,alpha:!1}),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(t.clientWidth,t.clientHeight,!1),this.renderer.outputColorSpace=ke,this.renderer.toneMapping=lc,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ac,this.renderer.domElement.classList.add("world-canvas"),this.renderer.domElement.setAttribute("aria-label","A tiny floating island. Drag to orbit, scroll to zoom."),t.appendChild(this.renderer.domElement),this.scene=new ta,this.camera=new wn(41,1,.4,420),this.camera.position.set(_n.intro.x,_n.intro.y,_n.intro.z),this.controls=new Sv(this.camera,this.renderer.domElement),this.controls.target.set(_n.target.x,_n.target.y,_n.target.z),this.controls.enableDamping=!0,this.controls.dampingFactor=.062,this.controls.enablePan=!1,this.controls.minDistance=10.5,this.controls.maxDistance=43,this.controls.minPolarAngle=.22,this.controls.maxPolarAngle=1.42,this.controls.rotateSpeed=.72,this.controls.zoomSpeed=.8,this.controls.enabled=!1,this.controls.update(),this.homePosition=new S(_n.camera.x,_n.camera.y,_n.camera.z),this.homeTarget=new S(_n.target.x,_n.target.y,_n.target.z),this.introActive=!0,this.introTime=0,this.introDuration=3.4,this.introFrom=new S(_n.intro.x,_n.intro.y,_n.intro.z),this.introTo=this.homePosition.clone(),this.introTarget=this.homeTarget.clone(),this.tweenActive=!1,this.tweenTime=0,this.tweenDuration=1.4,this.tweenFromPos=new S,this.tweenToPos=new S,this.tweenFromTarget=new S,this.tweenToTarget=new S,this.camera.lookAt(this.controls.target),this.controls.addEventListener("start",()=>this.skipIntro()),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t),window.addEventListener("orientationchange",this.resize),this.resize()}skipIntro(){this.introActive&&(this.introActive=!1,this.camera.position.copy(this.homePosition),this.controls.target.copy(this.homeTarget),this.controls.enabled=!0,this.controls.update())}flyHome(t=1.6){this.introActive&&this.skipIntro(),this.tweenActive=!0,this.tweenTime=0,this.tweenDuration=t,this.tweenFromPos.copy(this.camera.position),this.tweenToPos.copy(this.homePosition),this.tweenFromTarget.copy(this.controls.target),this.tweenToTarget.copy(this.homeTarget),this.controls.enabled=!1}update(t){if(this.introActive){this.introTime+=t;const e=ae(this.introTime/this.introDuration,0,1),n=Jh(e);this.camera.position.lerpVectors(this.introFrom,this.introTo,n),this.camera.lookAt(this.introTarget),e>=1&&(this.introActive=!1,this.controls.target.copy(this.homeTarget),this.controls.enabled=!0,this.controls.update());return}if(this.tweenActive){this.tweenTime+=t;const e=ae(this.tweenTime/this.tweenDuration,0,1),n=Jh(e);this.camera.position.lerpVectors(this.tweenFromPos,this.tweenToPos,n),this.controls.target.lerpVectors(this.tweenFromTarget,this.tweenToTarget,n),this.camera.lookAt(this.controls.target),e>=1&&(this.tweenActive=!1,this.controls.enabled=!0,this.controls.update());return}this.controls.update()}render(){this.renderer.render(this.scene,this.camera)}noteFrame(t){if(this.introActive||this.tweenActive||(this.frameTimes.push(t),this.frameTimes.length>90&&this.frameTimes.shift(),this.qualityTimer+=t,this.qualityTimer<2.4||this.frameTimes.length<40))return;this.qualityTimer=0;const e=this.frameTimes.reduce((n,i)=>n+i,0)/this.frameTimes.length;e>.034&&this.pixelRatio>1?this.setPixelRatio(Math.max(1,this.pixelRatio-.3)):e<.0155&&this.pixelRatio<this.dprCap&&this.setPixelRatio(Math.min(this.dprCap,this.pixelRatio+.15)),this.frameTimes.length=0}setPixelRatio(t){const e=Math.round(t*100)/100;Math.abs(e-this.pixelRatio)<.02||(this.pixelRatio=e,this.renderer.setPixelRatio(e),this.resize(),this.onPixelRatioChange&&this.onPixelRatioChange(e))}dispose(){this.resizeObserver.disconnect(),window.removeEventListener("orientationchange",this.resize),this.controls.dispose(),this.renderer.dispose()}}const Bv=Yo(Me.seed),Sd=Yo(Me.seed+91),eu=Yo(Me.seed+411);function Hv(o,t){let e=.62;return e+=1.5*Ro(o,t,-3.4,-3.7,2.35),e+=.52*Ro(o,t,4.55,-4.05,1.75),e+=.36*Ro(o,t,-6.1,1.15,1.6),e+=.27*lo(Bv,o*.31+4.2,t*.31-2.1,4),e+=.09*lo(Sd,o*1.12,t*1.12,2),e}function qt(o,t){let e=Hv(o,t);const n=qi(o,t),i=Ro(o,t,ei.x,ei.z,2.9),s=ei.height+.045*lo(Sd,o*.9,t*.9,2);e=Qn(e,s,Le(0,1,i)*.9);const r=1-Le(2.4,4.4,n);e=Qn(e,.85,r*.72);const a=Math.hypot(o,t)/Me.radius,l=Ro(o,t,ze.x,ze.z,1.45),c=Le(.855,.995,a);if(e=Qn(e,.18+.025*lo(eu,o*1.7,t*1.7,2),c*(1-l*.86)*.96),n<3.1){const h=.1+.54*Le(.3,2.15,n),d=1-Le(1.85,3.1,n);e=Qn(e,h,d*.97)}const u=Pi(o,t);if(u.dist<Tn.banks){const d=nc(u.t)-.24,f=1-Le(Tn.width*.5,Tn.banks,u.dist);e=Qn(e,d+.015,f*.98),u.dist<Tn.width*.6&&(e=Math.min(e,d))}if(n<2.35){const h=.025*eu(o*2.2+8,t*2.2-3);e=Math.min(e,.1+.54*Le(.3,2.15,n)+h*Le(1.1,2.2,n))}return n<Lt.radius+.2&&(e=Math.min(e,Lt.waterY-.05)),Math.max(e,-.4)}function nu(o,t,e=.08){const n=qt(o-e,t),i=qt(o+e,t),s=qt(o,t-e),r=qt(o,t+e),a=n-i,l=s-r,c=2*e,u=Math.hypot(a,c,l)||1;return{x:a/u,y:c/u,z:l/u}}function Gv(o,t){const e=qi(o,t),n=Pi(o,t);return ae(Math.max(1-Le(Lt.radius-.35,Lt.radius+.75,e),1-Le(Tn.width*.5,Tn.banks,n.dist)),0,1)}function Ms(o,t=0){const e={value:t};return o.userData.snowUniform=e,o.onBeforeCompile=n=>{n.uniforms.uSnow=e,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        varying float vSnowUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSnowUp = normal.y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uSnow;
        varying float vSnowUp;`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          float snowMask = smoothstep(0.1, 0.72, vSnowUp) * uSnow;
          vec3 snowColor = vec3(0.86, 0.92, 0.98);
          diffuseColor.rgb = mix(diffuseColor.rgb, snowColor, snowMask * 0.9);
        }`)},o.customProgramCacheKey=()=>"tinysnow",e}function Vv({skyColor:o=new Z("#cfe3e8"),waterColor:t=new Z("#4ea3a0"),deepColor:e=new Z("#1f5f6d"),sunColor:n=new Z("#ffedc0")}={}){const i=$u.merge([Rt.fog,{uTime:{value:0},uSky:{value:o.clone()},uWater:{value:t.clone()},uDeep:{value:e.clone()},uSunColor:{value:n.clone()},uSunDir:{value:new S(.4,.8,.2).normalize()},uOpacity:{value:.82},uShoreFoam:{value:1},uWaves:{value:1},uRain:{value:0},uSeed:{value:Math.random()*10}}]),s=`
    #include <fog_pars_vertex>
    uniform float uTime;
    uniform float uWaves;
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
      float wave = (w1 + w2) * 0.032 * uWaves;
      p.z += wave;
      vWave = wave;

      float dx = cos(phaseX) * cos(phaseY) * 2.8 * 0.032 * uWaves;
      float dy = -sin(phaseX) * sin(phaseY) * 2.2 * 0.032 * uWaves;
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

      float alpha = (0.62 + fresnel * 0.34) * uOpacity;
      alpha = clamp(alpha + foam * 0.18, 0.0, 1.0);
      gl_FragColor = vec4(base + foam * vec3(0.85, 0.95, 0.95), alpha);

      #include <fog_fragment>
    }
  `;return new an({uniforms:i,vertexShader:s,fragmentShader:r,transparent:!0,depthWrite:!1,side:oe,fog:!0})}function iu({color:o=new Z("#d9f4f4"),deep:t=new Z("#7ac8cf"),top:e=new Z("#8fd6d8")}={}){return new an({uniforms:{uTime:{value:0},uColor:{value:o.clone()},uDeep:{value:t.clone()},uTop:{value:e.clone()},uOpacity:{value:1},uSpeed:{value:1},uSeed:{value:Math.random()*10},uNight:{value:0}},vertexShader:`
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
        float fade = smoothstep(0.0, 0.018, vUv.y) * smoothstep(1.0, 0.68, vUv.y);
        float centre = 1.0 - abs(vUv.x - 0.5) * 2.0;
        // The first hand-span of the fall keeps the colour of the stream so
        // the lip reads as one body of water, then aeration whitens it.
        float head = 1.0 - smoothstep(0.02, 0.24, vUv.y);
        vec3 col = mix(uDeep, uColor, 0.28 + threads * 0.5 + centre * 0.1);
        col = mix(col, uTop, head * 0.72 + centre * 0.04);
        vec3 foamColor = mix(vec3(0.95, 0.995, 0.995), vec3(0.46, 0.62, 0.69), uNight);
        col = mix(col, foamColor, foam * (0.3 + centre * 0.22) + head * 0.14);
        col *= 0.8 + centre * 0.24 + head * 0.06;
        col = mix(col, col * vec3(0.52, 0.68, 0.8), uNight);
        float alpha = edge * fade * (0.5 + threads * 0.32 + foam * 0.3 + centre * 0.1) * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:oe})}function Wv(){return new an({uniforms:{uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:1}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Te})}const Kt=new Map;function ln(o,t){const e=document.createElement("canvas");return e.width=o,e.height=t,e}function gn(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function cn(o,{repeat:t=!1}={}){const e=new Di(o);return e.colorSpace=ke,e.anisotropy=8,t&&(e.wrapS=e.wrapT=ws),e}function su(o,t,e,n,i,s,r,a=1){o.save(),o.translate(t,e),o.rotate(s),o.beginPath(),o.moveTo(0,n*.5),o.bezierCurveTo(i*.9,n*.1,i*.7,-n*.28,0,-n*.5),o.bezierCurveTo(-i*.55,-n*.2,-i*.85,n*.16,0,n*.5),o.fillStyle=r,o.globalAlpha=a,o.fill(),o.restore()}function Xv(){if(Kt.has("leafBrush"))return Kt.get("leafBrush");const o=256,t=ln(o,o),e=t.getContext("2d"),n=gn(7123);e.clearRect(0,0,o,o);const i=13;for(let r=0;r<i;r++){const a=r/i*Math.PI*2+(n()-.5)*.6,l=42+n()*62,c=o*.5,u=o*.5,h=c+Math.cos(a)*l*1.16,d=u+Math.sin(a)*l*1.16;e.strokeStyle="rgba(128, 116, 92, 0.28)",e.lineWidth=1.3+n()*1.2,e.beginPath(),e.moveTo(c+Math.cos(a)*12,u+Math.sin(a)*12),e.quadraticCurveTo(c+Math.cos(a+.25)*l*.68,u+Math.sin(a+.25)*l*.68,h,d),e.stroke();const f=3+Math.floor(n()*3);for(let g=0;g<f;g++){const v=.35+g/f*.65,p=c+Math.cos(a)*l*v+(n()-.5)*24,m=u+Math.sin(a)*l*v+(n()-.5)*24,x=a+(n()-.5)*1.8,y=18+n()*24,_=7+n()*7,E=n()>.35?"rgba(255, 255, 252, 0.9)":"rgba(214, 212, 198, 0.8)";su(e,p,m,y,_,x,E,.78+n()*.2),e.save(),e.translate(p,m),e.rotate(x),e.strokeStyle="rgba(255, 255, 255, 0.55)",e.lineWidth=1,e.beginPath(),e.moveTo(0,y*.34),e.quadraticCurveTo(1.5,0,0,-y*.34),e.stroke(),e.restore()}}for(let r=0;r<120;r++){const a=n()*Math.PI*2,l=Math.sqrt(n())*o*.43,c=o*.5+Math.cos(a)*l,u=o*.5+Math.sin(a)*l,h=n()*Math.PI*2,d=11+n()*26,f=4+n()*8,g=n(),v=g>.62?`rgba(255, 255, 248, ${.6+n()*.35})`:g>.28?`rgba(224, 228, 206, ${.45+n()*.32})`:`rgba(178, 190, 160, ${.35+n()*.3})`;su(e,c,u,d,f,h,v,.55+n()*.4),e.save(),e.translate(c,u),e.rotate(h),e.strokeStyle="rgba(255, 255, 250, 0.5)",e.lineWidth=.8,e.beginPath(),e.moveTo(0,d*.32),e.quadraticCurveTo(1.4,0,0,-d*.3),e.stroke(),e.restore()}for(let r=0;r<64;r++){const a=n()*Math.PI*2,l=Math.sqrt(n())*o*.44,c=o*.5+Math.cos(a)*l,u=o*.5+Math.sin(a)*l;e.fillStyle=n()>.4?"rgba(255,255,250,0.66)":"rgba(196,200,180,0.5)",e.beginPath(),e.ellipse(c,u,2+n()*6,1.2+n()*3.2,n()*Math.PI,0,Math.PI*2),e.fill()}const s=cn(t);return Kt.set("leafBrush",s),s}function Pr(o="#b8583f",t="#8d3f2f"){const e=`shingle-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=512,i=256,s=ln(n,i),r=s.getContext("2d"),a=gn(3021);r.fillStyle=o,r.fillRect(0,0,n,i);const l=26;for(let u=0;u<i/l+1;u++){const h=u*l,d=u%2?22:0;for(let f=-40+d;f<n+40;f+=44){const g=(a()-.5)*4,v=38+a()*9,p=a();r.fillStyle=p>.66?`rgba(255, 214, 176, ${.05+a()*.12})`:`rgba(58, 20, 12, ${.04+a()*.12})`,r.beginPath(),r.moveTo(f+g,h+2),r.lineTo(f+v,h+3+(a()-.5)*3),r.lineTo(f+v-2,h+l-1),r.lineTo(f+1,h+l-2+(a()-.5)*2),r.closePath(),r.fill(),r.strokeStyle="rgba(50, 19, 12, 0.32)",r.lineWidth=1.2,r.beginPath(),r.moveTo(f+2,h+l-1),r.lineTo(f+v,h+l-2),r.stroke()}}for(let u=0;u<900;u++){const h=a()*n,d=a()*i,f=6+a()*26;r.strokeStyle=a()>.5?`rgba(255, 206, 162, ${.04+a()*.12})`:`rgba(55, 22, 14, ${.03+a()*.1})`,r.lineWidth=.7+a()*1.6,r.beginPath(),r.moveTo(h,d),r.quadraticCurveTo(h+f*.4,d+(a()-.5)*3,h+f,d+(a()-.5)*2),r.stroke()}r.strokeStyle="rgba(44, 18, 12, 0.24)";for(let u=0;u<i;u+=l)r.lineWidth=1.6,r.beginPath(),r.moveTo(0,u),r.bezierCurveTo(n*.3,u+1.5,n*.7,u-1.5,n,u+1),r.stroke();const c=cn(s,{repeat:!0});return c.repeat.set(2.2,1.4),Kt.set(e,c),c}function ou(o="#bb9553",t="#8a6a3c"){const e=`thatch-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=512,i=ln(n,n),s=i.getContext("2d"),r=gn(8741);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<90;l++){const c=r()*n,u=r()*n,h=20+r()*90,d=s.createRadialGradient(c,u,0,c,u,h);d.addColorStop(0,r()>.5?"rgba(255, 234, 188, 0.12)":"rgba(83, 57, 27, 0.12)"),d.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=d,s.fillRect(c-h,u-h,h*2,h*2)}for(let l=0;l<3400;l++){const c=r()*n,u=r()*n,h=8+r()*42,d=(r()-.5)*.5,f=r();s.strokeStyle=f>.6?`rgba(255, 235, 186, ${.06+r()*.18})`:f>.25?`rgba(128, 94, 47, ${.04+r()*.14})`:`rgba(68, 49, 25, ${.05+r()*.12})`,s.lineWidth=.6+r()*1.7,s.beginPath(),s.moveTo(c,u),s.quadraticCurveTo(c+h*.4,u+d*h*.5,c+h,u+d*h),s.stroke()}for(let l=0;l<12;l++){const c=l/12*n+(r()-.5)*6;s.strokeStyle=`rgba(74, 52, 26, ${.1+r()*.12})`,s.lineWidth=2+r()*3,s.beginPath(),s.moveTo(0,c),s.bezierCurveTo(n*.3,c+5,n*.7,c-4,n,c+2),s.stroke()}const a=cn(i,{repeat:!0});return a.repeat.set(2.6,1.8),Kt.set(e,a),a}function Rr(o="#efe4cb"){const t=`plaster-${o}`;if(Kt.has(t))return Kt.get(t);const e=256,n=ln(e,e),i=n.getContext("2d"),s=gn(6623);i.fillStyle=o,i.fillRect(0,0,e,e);for(let a=0;a<70;a++){const l=s()*e,c=s()*e,u=8+s()*46,h=i.createRadialGradient(l,c,0,l,c,u);h.addColorStop(0,s()>.5?"rgba(255, 250, 232, 0.18)":"rgba(178, 158, 122, 0.1)"),h.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=h,i.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<900;a++){const l=s()*e,c=s()*e,u=2+s()*14;i.strokeStyle=s()>.5?`rgba(255, 253, 240, ${.05+s()*.14})`:`rgba(149, 124, 85, ${.03+s()*.1})`,i.lineWidth=.6+s()*1.4,i.beginPath(),i.moveTo(l,c),i.quadraticCurveTo(l+u*.5,c+(s()-.5)*3,l+u,c+(s()-.5)*2),i.stroke()}const r=cn(n,{repeat:!0});return r.repeat.set(2.4,2.4),Kt.set(t,r),r}function Jn(o="#8b8372"){const t=`stone-${o}`;if(Kt.has(t))return Kt.get(t);const e=512,n=ln(e,e),i=n.getContext("2d"),s=gn(1357);i.fillStyle="#6b6559",i.fillRect(0,0,e,e);const r=7,a=e/r;for(let c=0;c<r;c++){const u=c*a;let h=-30+c%2*34;for(;h<e+30;){const d=46+s()*72,f=new Z(o).offsetHSL((s()-.5)*.03,(s()-.5)*.05,(s()-.5)*.16);i.fillStyle=`#${f.getHexString()}`,i.beginPath(),i.moveTo(h+3,u+4+(s()-.5)*3),i.lineTo(h+d-4,u+3+(s()-.5)*4),i.lineTo(h+d-2,u+a-4+(s()-.5)*3),i.lineTo(h+2,u+a-5+(s()-.5)*2),i.closePath(),i.fill(),i.strokeStyle=`rgba(224, 216, 195, ${.1+s()*.12})`,i.lineWidth=1.4+s()*3,i.beginPath(),i.moveTo(h+6,u+6),i.lineTo(h+d-8,u+5),i.stroke(),h+=d+3}}for(let c=0;c<1600;c++){const u=s()*e,h=s()*e;i.fillStyle=s()>.5?"rgba(255, 250, 230, 0.08)":"rgba(40, 36, 28, 0.1)",i.fillRect(u,h,1+s()*4,.7+s()*1.4)}const l=cn(n,{repeat:!0});return l.repeat.set(1.6,1.6),Kt.set(t,l),l}function Yv(){if(Kt.has("needleBrush"))return Kt.get("needleBrush");const o=256,t=ln(o,o),e=t.getContext("2d"),n=gn(4801);e.clearRect(0,0,o,o);const i=o*.5,s=o*.87;for(let a=0;a<46;a++){const l=(n()-.5)*2.1,c=78+n()*122,u=i+Math.sin(l)*c*.9,h=s-Math.cos(l)*c;e.strokeStyle=n()>.25?"rgba(255, 255, 250, 0.8)":"rgba(188, 196, 176, 0.75)",e.lineWidth=1.1+n()*2.1,e.beginPath(),e.moveTo(i+(n()-.5)*18,s),e.quadraticCurveTo((i+u)*.5+(n()-.5)*20,(s+h)*.5,u,h),e.stroke()}for(let a=0;a<34;a++){const l=(n()-.5)*2.6,c=26+n()*54;e.strokeStyle="rgba(230, 235, 220, 0.55)",e.lineWidth=1+n()*1.6,e.beginPath(),e.moveTo(i,s),e.lineTo(i+Math.sin(l)*c,s-Math.cos(l)*c),e.stroke()}e.strokeStyle="rgba(120, 88, 54, 0.6)",e.lineWidth=3.4,e.beginPath(),e.moveTo(i,s+14),e.quadraticCurveTo(i-8,s-18,i+2,s-42),e.stroke();const r=cn(t);return Kt.set("needleBrush",r),r}function qv(){if(Kt.has("grassBrush"))return Kt.get("grassBrush");const o=256,t=ln(o,o),e=t.getContext("2d"),n=gn(9917);e.clearRect(0,0,o,o);const i=o*.93;for(let r=0;r<22;r++){const a=o*.5+(n()-.5)*86,l=(n()-.5)*.8,c=78+n()*118,u=2.4+n()*3.6,h=a+Math.sin(l)*c*.9,d=i-Math.cos(l)*c,f=n()>.3?"rgba(255,255,248,0.9)":"rgba(200,206,184,0.82)";e.strokeStyle=f,e.lineWidth=u,e.lineCap="round",e.beginPath(),e.moveTo(a,i),e.bezierCurveTo(a+Math.sin(l)*c*.2,i-c*.4,a+Math.sin(l+.24)*c*.6,i-c*.7,h,d),e.stroke(),e.strokeStyle="rgba(255,255,250,0.5)",e.lineWidth=Math.max(.8,u*.32),e.beginPath(),e.moveTo(a+1.2,i),e.quadraticCurveTo(a+Math.sin(l+.2)*c*.5,i-c*.55,h,d),e.stroke()}for(let r=0;r<12;r++){const a=o*.5+(n()-.5)*150,l=40+n()*100;e.fillStyle=n()>.45?"rgba(255,248,220,0.7)":"rgba(205,199,166,0.7)",e.beginPath(),e.ellipse(a,l,1.4+n()*2.4,2.4+n()*3.6,n()*Math.PI,0,Math.PI*2),e.fill()}const s=cn(t);return Kt.set("grassBrush",s),s}function Za(o=33){const t=`bark-${o}`;if(Kt.has(t))return Kt.get(t);const e=512,n=512,i=ln(e,n),s=i.getContext("2d"),r=gn(o);s.fillStyle="#6a4d35",s.fillRect(0,0,e,n);for(let l=0;l<34;l++){const c=r()*e,u=12+r()*58,h=s.createLinearGradient(c,0,c+u,0),d=r()>.5;h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(.5,d?"rgba(38,24,14,0.18)":"rgba(206,170,126,0.14)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=h,s.fillRect(c,0,u,n)}for(let l=0;l<420;l++){const c=r()*e,u=-30+r()*40,h=n*(.5+r()*.8),d=-10+r()*20,f=r()>.52;s.strokeStyle=f?`rgba(38, 24, 14, ${.08+r()*.22})`:`rgba(196, 158, 112, ${.05+r()*.16})`,s.lineWidth=.7+r()*4.8,s.beginPath(),s.moveTo(c,u),s.bezierCurveTo(c+d,u+h*.3,c-d*.7,u+h*.7,c+d*.3,u+h),s.stroke()}for(let l=0;l<9;l++){const c=30+r()*(e-60),u=30+r()*(n-60),h=12+r()*30,d=24+r()*64;s.strokeStyle=`rgba(30, 18, 10, ${.25+r()*.2})`,s.lineWidth=2+r()*3,s.beginPath(),s.ellipse(c,u,h,d,(r()-.5)*.4,0,Math.PI*2),s.stroke(),s.strokeStyle="rgba(188, 148, 102, 0.2)",s.lineWidth=1.4,s.beginPath(),s.ellipse(c+2,u+2,h*.7,d*.7,0,0,Math.PI*2),s.stroke()}for(let l=0;l<210;l++){const c=r()*e,u=r()>.55?r()*n:n-r()*n*.35,h=1+r()*7;s.fillStyle=`rgba(${72+r()*34}, ${108+r()*48}, ${48+r()*30}, ${.05+r()*.2})`,s.beginPath(),s.ellipse(c,u,h,h*(.4+r()*.5),r()*Math.PI,0,Math.PI*2),s.fill()}const a=cn(i,{repeat:!0});return a.repeat.set(1.4,1.1),Kt.set(t,a),a}function Td(){if(Kt.has("paintedGround"))return Kt.get("paintedGround");const o=512,t=ln(o,o),e=t.getContext("2d"),n=gn(6109);e.fillStyle="#f4f1e0",e.fillRect(0,0,o,o);for(let s=0;s<120;s++){const r=n()*o,a=n()*o,l=14+n()*90,c=e.createRadialGradient(r,a,0,r,a,l),u=n()>.5;c.addColorStop(0,u?"rgba(92,105,62,0.09)":"rgba(255,252,220,0.12)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(r-l,a-l,l*2,l*2)}for(let s=0;s<2600;s++){const r=n()*o,a=n()*o,l=3+n()*16,c=-Math.PI*.5+(n()-.5)*1.1,u=n()>.48;e.strokeStyle=u?`rgba(255, 255, 230, ${.06+n()*.16})`:`rgba(55, 78, 38, ${.05+n()*.14})`,e.lineWidth=.7+n()*1.5,e.beginPath(),e.moveTo(r,a),e.quadraticCurveTo(r+Math.cos(c+.4)*l*.4,a+Math.sin(c+.4)*l*.4,r+Math.cos(c)*l,a+Math.sin(c)*l),e.stroke()}for(let s=0;s<700;s++)e.fillStyle=n()>.6?"rgba(255,250,212,0.35)":"rgba(63,50,34,0.22)",e.fillRect(n()*o,n()*o,1+n()*2,1+n()*3);const i=cn(t,{repeat:!0});return i.repeat.set(4.2,4.2),Kt.set("paintedGround",i),i}function to(o="#c9a77c",t="#8f6d4d"){const e=`wool-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=256,i=ln(n,n),s=i.getContext("2d"),r=gn(2287);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<46;l++){const c=l/46*n;s.strokeStyle=l%2?`rgba(255,255,255,${.025+r()*.05})`:`rgba(60,42,26,${.02+r()*.05})`,s.lineWidth=1,s.beginPath(),s.moveTo(0,c),s.lineTo(n,c+(r()-.5)*3),s.stroke()}for(let l=0;l<90;l++){const c=r()*n,u=r()*n,h=8+r()*30;s.strokeStyle=r()>.5?t:"rgba(255,246,224,0.25)",s.globalAlpha=.08+r()*.16,s.lineWidth=.8+r()*2.2,s.beginPath(),s.moveTo(c,u),s.quadraticCurveTo(c+h*.5,u+(r()-.5)*7,c+h,u+(r()-.5)*3),s.stroke()}s.globalAlpha=1;for(let l=0;l<420;l++)s.fillStyle=r()>.4?"rgba(255,248,230,0.3)":"rgba(70,48,30,0.18)",s.fillRect(r()*n,r()*n,.8+r()*2,.8+r()*1.4);const a=cn(i,{repeat:!0});return a.repeat.set(2,2),Kt.set(e,a),a}function ic(o="#9c5b4c",t="#6e3a31"){const e=`cloth-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=256,i=ln(n,n),s=i.getContext("2d"),r=gn(5519);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<70;l++){const c=r()*n;s.strokeStyle=r()>.5?t:"rgba(255,238,210,0.14)",s.globalAlpha=.05+r()*.12,s.lineWidth=2+r()*6,s.beginPath(),s.moveTo(-10,c),s.wavy=!0,s.bezierCurveTo(n*.3,c+(r()-.5)*6,n*.66,c+(r()-.5)*6,n+10,c),s.stroke()}s.globalAlpha=1;for(let l=0;l<800;l++)s.fillStyle=r()>.5?"rgba(255,240,215,0.12)":"rgba(40,24,18,0.12)",s.fillRect(r()*n,r()*n,1,1+r()*2);const a=cn(i,{repeat:!0});return a.repeat.set(1.6,1.6),Kt.set(e,a),a}function dn(o="#7d5638",t="#523522"){const e=`paintedWood-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=512,i=256,s=ln(n,i),r=s.getContext("2d"),a=gn(1871);r.fillStyle=o,r.fillRect(0,0,n,i);for(let c=0;c<360;c++){const u=a()*i,h=-30+a()*80,d=n*(.45+a()*.7);r.strokeStyle=a()>.45?`rgba(43, 26, 14, ${.04+a()*.16})`:`rgba(228, 190, 140, ${.03+a()*.12})`,r.lineWidth=.6+a()*3,r.beginPath(),r.moveTo(h,u),r.bezierCurveTo(h+d*.3,u+(a()-.5)*12,h+d*.65,u+(a()-.5)*16,h+d,u+(a()-.5)*8),r.stroke()}for(let c=0;c<5;c++){const u=a()*n,h=a()*i;for(let d=5;d<22;d+=4)r.strokeStyle=`rgba(48, 28, 15, ${.18-d*.004})`,r.lineWidth=1.2,r.beginPath(),r.ellipse(u,h,d*1.8,d*.6,0,0,Math.PI*2),r.stroke()}for(let c=1;c<4;c++){const u=c/4*i+(a()-.5)*4;r.strokeStyle="rgba(35, 20, 10, 0.3)",r.lineWidth=2,r.beginPath(),r.moveTo(0,u),r.lineTo(n,u+(a()-.5)*2),r.stroke()}for(let c=0;c<900;c++)r.fillStyle=a()>.5?"rgba(255,232,190,0.08)":"rgba(40,22,12,0.07)",r.fillRect(a()*n,a()*i,2+a()*8,.8);const l=cn(s,{repeat:!0});return l.repeat.set(1.2,1.2),Kt.set(e,l),l}function $v(){if(Kt.has("foam"))return Kt.get("foam");const o=256,t=ln(o,o),e=t.getContext("2d"),n=gn(9143);e.clearRect(0,0,o,o);for(let s=0;s<150;s++){const r=o*.5+(n()-.5)*o*.88,a=n()*o,l=8+n()*38,c=.8+n()*3.2,u=n()*Math.PI,h=1-Math.min(1,Math.abs(r/o-.5)*2.4);e.save(),e.translate(r,a),e.rotate(u),e.fillStyle=`rgba(255, 255, 250, ${(.1+n()*.5)*h})`,e.beginPath(),e.ellipse(0,0,l*.5,c,0,0,Math.PI*2),e.fill(),e.restore()}for(let s=0;s<80;s++){const r=o*.5+(n()-.5)*o*.7,a=n()*o,l=.8+n()*2.6;e.fillStyle=`rgba(255,255,255,${.25+n()*.45})`,e.beginPath(),e.arc(r,a,l,0,Math.PI*2),e.fill()}const i=cn(t,{repeat:!0});return Kt.set("foam",i),i}function ru(o="#3b3732",t="#7b5134"){const e=`iron-${o}-${t}`;if(Kt.has(e))return Kt.get(e);const n=256,i=ln(n,n),s=i.getContext("2d"),r=gn(4417);s.fillStyle=o,s.fillRect(0,0,n,n);for(let l=0;l<180;l++){const c=r()*n,u=r()*n,h=2+r()*22,d=s.createRadialGradient(c,u,0,c,u,h);d.addColorStop(0,r()>.3?"rgba(8,8,8,0.22)":"rgba(200,190,170,0.08)"),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(c-h,u-h,h*2,h*2)}for(let l=0;l<46;l++){const c=r()*n,u=r()*n;s.fillStyle=`rgba(123, 81, 52, ${.05+r()*.22})`,s.beginPath(),s.ellipse(c,u,2+r()*9,1+r()*4,r()*Math.PI,0,Math.PI*2),s.fill()}for(let l=0;l<120;l++)s.strokeStyle=`rgba(220, 210, 192, ${.025+r()*.07})`,s.lineWidth=.6+r(),s.beginPath(),s.moveTo(r()*n,r()*n),s.lineTo(r()*n,r()*n),s.stroke();const a=cn(i,{repeat:!0});return a.repeat.set(2,2),Kt.set(e,a),a}function Zv(o="day"){const t=`windowGlass-${o}`;if(Kt.has(t))return Kt.get(t);const e=256,n=320,i=ln(e,n),s=i.getContext("2d"),r=gn(6621),a=o==="night",l=s.createLinearGradient(0,0,0,n);if(a?(l.addColorStop(0,"#0b1630"),l.addColorStop(.45,"#243b58"),l.addColorStop(.78,"#68757c"),l.addColorStop(1,"#9b8d78")):(l.addColorStop(0,"#79a8cf"),l.addColorStop(.38,"#b6d1da"),l.addColorStop(.66,"#efd0a0"),l.addColorStop(.83,"#dc9d72"),l.addColorStop(1,"#7b7d58")),s.fillStyle=l,s.fillRect(0,0,e,n),a){for(let f=0;f<70;f++){const g=r()*e,v=r()*n*.62;s.fillStyle=`rgba(240,246,255,${.3+r()*.65})`,s.beginPath(),s.arc(g,v,.4+r()*1.2,0,Math.PI*2),s.fill()}const d=s.createRadialGradient(e*.72,n*.23,1,e*.72,n*.23,24);d.addColorStop(0,"rgba(255,250,232,0.95)"),d.addColorStop(.35,"rgba(240,238,218,0.55)"),d.addColorStop(1,"rgba(240,238,218,0)"),s.fillStyle=d,s.beginPath(),s.arc(e*.72,n*.23,24,0,Math.PI*2),s.fill()}else for(let d=0;d<8;d++){const f=r()*e,g=n*(.2+r()*.42),v=24+r()*60,p=6+r()*12,m=s.createRadialGradient(f,g,0,f,g,v);m.addColorStop(0,"rgba(255,250,240,0.28)"),m.addColorStop(1,"rgba(255,250,240,0)"),s.save(),s.translate(f,g),s.scale(1,p/v),s.fillStyle=m,s.beginPath(),s.arc(0,0,v,0,Math.PI*2),s.fill(),s.restore()}s.fillStyle=a?"rgba(23,32,38,0.6)":"rgba(96,112,80,0.42)",s.beginPath(),s.moveTo(0,n*.77);for(let d=0;d<=e;d+=16)s.lineTo(d,n*.77+Math.sin(d*.035+1.2)*10+Math.sin(d*.09)*4);s.lineTo(e,n),s.lineTo(0,n),s.closePath(),s.fill(),s.fillStyle=a?"rgba(17,24,27,0.7)":"rgba(73,88,58,0.55)",s.beginPath(),s.moveTo(0,n*.85);for(let d=0;d<=e;d+=14)s.lineTo(d,n*.85+Math.sin(d*.055+.4)*12);s.lineTo(e,n),s.lineTo(0,n),s.closePath(),s.fill();for(let d=0;d<16;d++){const f=r()*e,g=n*(.78+r()*.13),v=3+r()*8;s.fillStyle=a?"rgba(12,18,18,0.8)":"rgba(53,67,43,0.75)",s.beginPath(),s.ellipse(f,g,v,v*.8,0,0,Math.PI*2),s.fill(),s.fillRect(f-.7,g,1.4,v*1.3)}s.save(),s.globalCompositeOperation="screen";const c=s.createLinearGradient(0,0,e,n);c.addColorStop(0,"rgba(255,255,255,0.18)"),c.addColorStop(.22,"rgba(255,255,255,0.05)"),c.addColorStop(.24,"rgba(255,255,255,0)"),c.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=c,s.fillRect(0,0,e,n),s.strokeStyle="rgba(255,255,255,0.16)",s.lineWidth=7,s.beginPath(),s.moveTo(-20,n*.15),s.lineTo(e*.5,-20),s.stroke(),s.restore();const u=s.createLinearGradient(0,n-38,0,n);u.addColorStop(0,"rgba(255, 198, 118, 0)"),u.addColorStop(1,"rgba(255, 198, 118, 0.28)"),s.fillStyle=u,s.fillRect(0,n-38,e,38);const h=cn(i);return Kt.set(t,h),h}function jv(){if(Kt.has("lampGlass"))return Kt.get("lampGlass");const o=128,t=ln(o,o),e=t.getContext("2d"),n=e.createRadialGradient(o*.5,o*.62,4,o*.5,o*.5,o*.72);n.addColorStop(0,"#fff5cf"),n.addColorStop(.35,"#ffd989"),n.addColorStop(.7,"#e9a84e"),n.addColorStop(1,"#9b5b2c"),e.fillStyle=n,e.fillRect(0,0,o,o);for(let s=0;s<40;s++)e.fillStyle=`rgba(90,54,28,${.03+Math.random()*.08})`,e.beginPath(),e.arc(Math.random()*o,Math.random()*o,2+Math.random()*14,0,Math.PI*2),e.fill();e.fillStyle="rgba(255,252,226,0.7)",e.beginPath(),e.ellipse(o*.5,o*.55,4,10,0,0,Math.PI*2),e.fill();const i=cn(t,{repeat:!1});return Kt.set("lampGlass",i),i}function Kv(o=0){const t=`koi-${o}`;if(Kt.has(t))return Kt.get(t);const e=256,n=128,i=ln(e,n),s=i.getContext("2d"),r=gn(3300+o*71),a=[{base:"#f6e9d2",patch:"#e46f35",patch2:"#c94a2d",fin:"#eaa272"},{base:"#f2dcae",patch:"#d1402c",patch2:"#a92722",fin:"#de8a62"},{base:"#efe6d6",patch:"#2f2c2a",patch2:"#5b554d",fin:"#7a7066"},{base:"#f4e6c8",patch:"#e9a23c",patch2:"#d78124",fin:"#f0bf74"}],l=a[o%a.length];s.fillStyle=l.base,s.fillRect(0,0,e,n);for(let h=0;h<22;h++){const d=r()*e,f=r()*n,g=16+r()*48,v=8+r()*22,p=s.createRadialGradient(d,f,0,d,f,g),m=r()>.4?l.patch:l.patch2;p.addColorStop(0,m),p.addColorStop(.62,m),p.addColorStop(.86,`${m}99`),p.addColorStop(1,"rgba(255,255,255,0)"),s.globalAlpha=.72+r()*.28,s.save(),s.translate(d,f),s.scale(1,v/g),s.fillStyle=p,s.beginPath(),s.arc(0,0,g,0,Math.PI*2),s.fill(),s.restore()}for(let h=0;h<16;h++){const d=r()*e,f=n*(.18+r()*.34),g=4+r()*13;s.globalAlpha=.45+r()*.4,s.fillStyle=r()>.5?l.patch2:l.patch,s.beginPath(),s.ellipse(d,f,g*(1.2+r()),g*.55,(r()-.5)*.7,0,Math.PI*2),s.fill()}s.globalAlpha=1;const c=s.createLinearGradient(0,0,0,n);c.addColorStop(0,"rgba(44,38,32,0.28)"),c.addColorStop(.32,"rgba(44,38,32,0.04)"),c.addColorStop(.66,"rgba(255,252,240,0.06)"),c.addColorStop(1,"rgba(255,252,240,0.34)"),s.fillStyle=c,s.fillRect(0,0,e,n);for(let h=8;h<n;h+=9)for(let d=h/9%2?4:10;d<e;d+=14)s.strokeStyle=r()>.5?"rgba(255,248,230,0.17)":"rgba(72,48,32,0.12)",s.lineWidth=.8,s.beginPath(),s.arc(d,h,4.2,-.2,Math.PI+.2),s.stroke();for(let h=0;h<60;h++)s.fillStyle=`rgba(255, 252, 235, ${.05+r()*.13})`,s.beginPath(),s.ellipse(r()*e,r()*n,1+r()*5,.5+r()*1.5,0,0,Math.PI*2),s.fill();const u=cn(i,{repeat:!0});return u.repeat.set(1,1),Kt.set(t,u),u}const Jv=Yo(Me.seed+771),au=Yo(Me.seed+4077);function lu(o,t,e){let n=1/0;for(let i=0;i<e.length-1;i++){const s=e[i],r=e[i+1],a=r.x-s.x,l=r.z-s.z,c=a*a+l*l||1,u=ae(((o-s.x)*a+(t-s.z)*l)/c,0,1),h=s.x+a*u,d=s.z+l*u;n=Math.min(n,Math.hypot(o-h,t-d))}return n}class Qv{constructor({lowPower:t=!1}={}){this.segments=t?150:200,this.rings=t?78:104,this.group=new et,this.group.name="terrain",this.build()}build(){const t=this.segments,e=this.rings,n=Me.radius,i=[],s=[],r=[];i.push(0,qt(0,0),0),r.push(.5,.5);for(let f=1;f<=e;f++){const g=f/e*n;for(let v=0;v<t;v++){const p=v/t*Math.PI*2,m=1+.0045*Math.sin(p*7+1.7)+.003*Math.sin(p*13-.8),x=g*m,y=Math.cos(p)*x,_=Math.sin(p)*x;i.push(y,qt(y,_),_),r.push(y/(n*2)+.5,_/(n*2)+.5)}}const a=[],l=f=>1+(f-1)*t;for(let f=0;f<t;f++){const g=f,v=(f+1)%t;a.push(0,l(1)+v,l(1)+g)}for(let f=1;f<e;f++){const g=l(f),v=l(f+1);for(let p=0;p<t;p++){const m=(p+1)%t,x=g+p,y=g+m,_=v+p,E=v+m;a.push(x,y,_),a.push(y,E,_)}}const c=new ie;c.setAttribute("position",new Dt(i,3)),c.setAttribute("uv",new Dt(r,2)),c.setIndex(a),c.computeVertexNormals(),this.colorize(c,s),c.setAttribute("color",new Dt(s,3)),c.computeBoundingSphere();const u=Td(),h=new bt({vertexColors:!0,map:u,roughness:.96,metalness:0,dithering:!0});this.snowUniform=Ms(h),this.material=h,this.geometry=c;const d=new D(c,h);d.name="island-ground",d.castShadow=!0,d.receiveShadow=!0,this.mesh=d,this.group.add(d)}colorize(t,e){const n=t.attributes.position,i=t.attributes.normal,s=new Z("#6e9a4f"),r=new Z("#8ab764"),a=new Z("#537b3d"),l=new Z("#a3a45f"),c=new Z("#948b78"),u=new Z("#6d6758"),h=new Z("#b3a273"),d=new Z("#655743"),f=new Z("#6e563d"),g=new Z,v=new Z;for(let p=0;p<n.count;p++){const m=n.getX(p),x=n.getY(p),y=n.getZ(p),_=i.getY(p),E=lo(Jv,m*.55,y*.55,3)*.5+.5,T=au(m*2.35,y*2.35)*.5+.5,C=lo(au,m*.19+8,y*.19-4,2)*.5+.5;g.copy(s).lerp(r,ae(E*.9+T*.15,0,1)),g.lerp(a,ae((C-.54)*1.8,0,1)*.55),g.lerp(r,Le(1.5,2.6,x)*.32);const R=1-Le(2.2,4.3,Math.hypot(m- -2.35,y-1.7));g.lerp(l,R*.28);const w=(1-Le(.6,.82,_))*(.45+T*.25);v.copy(u).lerp(c,T),g.lerp(v,w);const M=Gv(m,y);g.lerp(h,M*.55);const L=qi(m,y),U=Pi(m,y),O=Math.max(Lt.waterY-x,0)*(L<Lt.radius+.4?1:.35);(O>.01||U.dist<Tn.width&&Lt.waterY-x>0)&&g.lerp(d,ae(O*2.4,0,.75));const j=Math.hypot(m,y)/Me.radius;g.lerp(f,Le(.9,.995,j)*.55);const H=(T-.5)*.06;g.r=ae(g.r+H,0,1),g.g=ae(g.g+H*.8,0,1),g.b=ae(g.b+H*.5,0,1),e.push(g.r,g.g,g.b)}}getHeightAt(t,e){return qt(t,e)}getNormalAt(t,e){return nu(t,e)}isInside(t,e,n=.45){return Math.hypot(t,e)<=Me.radius-n}isPlantable(t,e,n="tree"){if(!this.isInside(t,e,n==="tree"?.5:.38)||nu(t,e).y<(n==="tree"?.76:.68))return!1;const s=n==="tree"?.32:.14;if(qi(t,e)<Lt.radius+s||Pi(t,e).dist<Tn.width+(n==="tree"?.42:.2))return!1;for(const l of bd){const c=n==="tree"?1.5:1.15;if(Math.hypot(t-l.x,e-l.z)<c)return!1}return!(Math.hypot(t-js.x,e-js.z)<.95||Math.hypot(t-Hi.x,e-Hi.z)<1.5||Math.hypot(t-Xn.x,e-Xn.z)<.75||Math.min(lu(t,e,Yi.main),lu(t,e,Yi.tower))<(n==="tree"?.75:.35))}update(t,e){}dispose(){this.geometry.dispose(),this.material.dispose()}}function Ke(o,t=!1){const e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,l=new ie;let c=0;for(let u=0;u<o.length;++u){const h=o[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0;const h=[];for(let d=0;d<o.length;++d){const f=o[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=o[d].attributes.position.count}l.setIndex(h)}for(const u in s){const h=cu(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let v=0;v<r[u].length;++v)f.push(r[u][v][d]);const g=cu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function cu(o){let t,e,n,i=-1,s=0;for(let c=0;c<o.length;++c){const u=o[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const r=new t(s),a=new ge(r,e,n);let l=0;for(let c=0;c<o.length;++c){const u=o[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<e;g++){const v=u.getComponent(d,g);a.setComponent(d+h,g,v)}}else r.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}const En=new Map;function oa(o=64){const t=document.createElement("canvas");return t.width=o,t.height=o,t}function Ho(){if(En.has("softDot"))return En.get("softDot");const o=oa(128),t=o.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.72)"),e.addColorStop(.7,"rgba(255,255,255,0.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new Di(o);return n.colorSpace=ke,En.set("softDot",n),n}function ra(){if(En.has("glow"))return En.get("glow");const o=oa(256),t=o.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.15,"rgba(255,255,255,0.5)"),e.addColorStop(.45,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=new Di(o);return n.colorSpace=ke,En.set("glow",n),n}function t2(){if(En.has("sun"))return En.get("sun");const o=256,t=oa(o),e=t.getContext("2d"),n=e.createRadialGradient(128,128,0,128,128,128);n.addColorStop(0,"rgba(255,255,245,1)"),n.addColorStop(.18,"rgba(255,248,214,1)"),n.addColorStop(.27,"rgba(255,226,158,0.96)"),n.addColorStop(.45,"rgba(255,196,120,0.32)"),n.addColorStop(.75,"rgba(255,186,110,0.08)"),n.addColorStop(1,"rgba(255,186,110,0)"),e.fillStyle=n,e.fillRect(0,0,o,o);const i=new Di(t);return i.colorSpace=ke,En.set("sun",i),i}function e2(){if(En.has("moon"))return En.get("moon");const o=256,t=oa(o),e=t.getContext("2d"),n=e.createRadialGradient(128,128,40,128,128,128);n.addColorStop(0,"rgba(250,250,245,1)"),n.addColorStop(.24,"rgba(244,245,236,1)"),n.addColorStop(.3,"rgba(236,240,232,0.55)"),n.addColorStop(.55,"rgba(220,232,245,0.12)"),n.addColorStop(1,"rgba(220,232,245,0)"),e.fillStyle=n,e.fillRect(0,0,o,o),e.fillStyle="rgba(175,186,192,0.35)";for(const[s,r,a]of[[112,110,10],[145,138,7],[126,155,5],[150,100,4]])e.beginPath(),e.arc(s,r,a,0,Math.PI*2),e.fill();const i=new Di(t);return i.colorSpace=ke,En.set("moon",i),i}function n2(){if(En.has("streakGlow"))return En.get("streakGlow");const o=document.createElement("canvas");o.width=256,o.height=32;const t=o.getContext("2d"),e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.55,"rgba(255,255,255,0.6)"),e.addColorStop(.8,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.filter="blur(2px)",t.fillRect(0,13,256,6);const n=new Di(o);return n.colorSpace=ke,En.set("streakGlow",n),n}const ja=[{r:1,d:0,kind:"grass"},{r:1.025,d:.22,kind:"grass"},{r:.985,d:.72,kind:"soil"},{r:.945,d:1.35,kind:"rock"},{r:.89,d:2.15,kind:"rock"},{r:.81,d:3.05,kind:"rock"},{r:.7,d:3.95,kind:"rock"},{r:.56,d:4.85,kind:"rock"},{r:.41,d:5.7,kind:"rock"},{r:.27,d:6.45,kind:"rock"},{r:.14,d:7.1,kind:"rock"},{r:.045,d:7.65,kind:"rock"}];function Ka(o,t,e){if(o==="grass")return new Z("#6e9350").lerp(new Z("#7d9856"),t());if(o==="soil")return new Z("#70583c").lerp(new Z("#5a462f"),t());const n=new Z("#8a7b66").lerp(new Z("#6a5d4f"),t()).lerp(new Z("#4c433c"),Le(1,6,e)*.42);return t()>.82&&n.lerp(new Z("#63764c"),.35),n}class i2{constructor({terrain:t,lowPower:e=!1}={}){this.group=new et,this.group.name="island",this.terrain=t,this.lowPower=e,this.floatingRocks=[],this.floatingTreeSpots=[],this.random=Ee(Me.seed+55),this.buildMaterials(),this.buildUnderside(),this.buildRimSkirt(),this.buildRoots(),this.buildCrystals(),this.buildFloatingRocks(),this.buildDistantIslands()}buildMaterials(){const t=Jn("#7d7464");this.rockTexture=t,this.underMaterial=new bt({vertexColors:!0,map:t,bumpMap:t,bumpScale:.04,roughness:1,metalness:0,flatShading:!0}),this.rockMaterial=new bt({map:t,bumpMap:t,bumpScale:.035,color:"#b9ad99",roughness:1,metalness:0,flatShading:!0}),this.rockDropMaterial=new bt({vertexColors:!0,map:t,bumpMap:t,bumpScale:.04,roughness:1,metalness:0,flatShading:!0});const e=Td();this.mossMaterial=new bt({map:e,bumpMap:e,bumpScale:.018,color:"#d7e3bd",roughness:1,metalness:0})}buildUnderside(){const t=this.lowPower?80:120,e=[],n=[],i=[],s=[],r=this.random,a=[];for(let f=0;f<ja.length;f++){const g=ja[f],v=e.length/3;a.push(v);for(let p=0;p<t;p++){const m=p/t*we,x=1+(r()-.5)*(f>2?.16:.055),y=Me.radius*g.r*x,_=g.d-(r()-.5)*(f>1?.4:.08);let E;f===0?E=qt(Math.cos(m)*(Me.radius-.1),Math.sin(m)*(Me.radius-.1))-.035:f===1?E=qt(Math.cos(m)*(Me.radius-.1),Math.sin(m)*(Me.radius-.1))-g.d:E=Me.topY-_,e.push(Math.cos(m)*y,E,Math.sin(m)*y),i.push(p/t*4,1-Math.min(g.d/8.2,1)*2.6);const T=Ka(g.kind,r,g.d);n.push(T.r,T.g,T.b)}}const l=e.length/3;e.push(0,Me.topY-8.1,0),i.push(.5,0);const c=new Z("#4a4038");n.push(c.r,c.g,c.b);for(let f=0;f<ja.length-1;f++){const g=a[f],v=a[f+1];for(let p=0;p<t;p++){const m=(p+1)%t,x=g+p,y=g+m,_=v+p,E=v+m;s.push(x,y,_),s.push(y,E,_)}}const u=a[a.length-1];for(let f=0;f<t;f++){const g=(f+1)%t;s.push(u+f,u+g,l)}const h=new ie;h.setAttribute("position",new Dt(e,3)),h.setAttribute("color",new Dt(n,3)),h.setAttribute("uv",new Dt(i,2)),h.setIndex(s),h.computeVertexNormals();const d=new D(h,this.underMaterial);d.castShadow=!0,d.receiveShadow=!0,d.name="island-underside",this.underMesh=d,this.group.add(d)}buildRimSkirt(){const t=this.lowPower?96:144,e=Ee(Me.seed+211),n=[{r:1.032,d:.14,kind:"grass"},{r:1.016,d:-.035,kind:"grass"},{r:1.002,d:-.42,kind:"soil"},{r:.988,d:-1.05,kind:"soil"},{r:.978,d:-1.7,kind:"rock"},{r:.968,d:-2.35,kind:"rock"}],i=[],s=[],r=[],a=[],l=[];for(let h=0;h<n.length;h++){const d=n[h];l.push(i.length/3);for(let f=0;f<t;f++){const g=f/t*we,v=1+.0045*Math.sin(g*7+1.7)+.003*Math.sin(g*13-.8),p=Me.radius*d.r*v,m=qt(Math.cos(g)*(Me.radius-.02),Math.sin(g)*(Me.radius-.02)),x=h===0?0:(e()-.5)*(h>2?.16:.05);i.push(Math.cos(g)*p,m+d.d+x,Math.sin(g)*p),r.push(f/t*5,1-Math.min(h/3,1));const y=d.kind==="grass"?new Z("#768f4d").lerp(new Z("#5a6f3d"),e()*.55):d.kind==="soil"?new Z("#68563e").lerp(new Z("#4f4130"),e()*.5):Ka("rock",e,d.d<-1.4?2.4:1.2);s.push(y.r,y.g,y.b)}}for(let h=0;h<n.length-1;h++){const d=l[h],f=l[h+1];for(let g=0;g<t;g++){const v=(g+1)%t,p=d+g,m=d+v,x=f+g,y=f+v;a.push(p,m,x),a.push(m,y,x)}}const c=new ie;c.setAttribute("position",new Dt(i,3)),c.setAttribute("color",new Dt(s,3)),c.setAttribute("uv",new Dt(r,2)),c.setIndex(a),c.computeVertexNormals();const u=new D(c,this.underMaterial);u.castShadow=!0,u.receiveShadow=!0,u.name="island-rim-skirt",this.rimSkirt=u,this.group.add(u)}buildRoots(){const t=[],e=Ee(Me.seed+9),n=new bt({vertexColors:!0,roughness:.95,metalness:0});for(let i=0;i<18;i++){const s=e()*we,r=Me.radius*(.55+e()*.35),a=Math.cos(s)*r,l=Math.sin(s)*r,c=qt(a,l)-.15,u=1.2+e()*2.8,h=(e()-.5)*1.2,d=[],f=4;for(let x=0;x<=f;x++){const y=x/f;d.push(new S(a+Math.sin(s)*.2*y+h*y*y,c-u*y-.3*Math.sin(y*Math.PI),l+Math.cos(s)*.2*y+h*.4*y*y))}const g=new Mc(d),v=new ao(g,8,.035+e()*.05,4,!1),p=new Z("#4d3726").lerp(new Z("#6b5239"),e()),m=[];for(let x=0;x<v.attributes.position.count;x++)m.push(p.r,p.g,p.b);v.setAttribute("color",new Dt(m,3)),t.push(v)}if(t.length){const i=Ke(t,!1);t.forEach(r=>r.dispose());const s=new D(i,n);s.castShadow=!0,s.name="hanging-roots",this.group.add(s)}}buildCrystals(){const t=Ee(Me.seed+133),e=[],n=new mn({map:ra(),color:"#7ee8d7",transparent:!0,blending:Te,depthWrite:!1,opacity:.75});for(let a=0;a<7;a++){const l=t()*we,c=Me.radius*(.45+t()*.35),u=Math.cos(l)*c,h=Math.sin(l)*c,d=Me.topY-(1.8+t()*4.2),f=new ys(.12+t()*.2,0);f.scale(.7,2.4+t()*1.6,.7),f.rotateZ((t()-.5)*.5),f.translate(u,d,h),e.push(f);const g=new rn(n.clone());g.position.set(u,d,h),g.scale.setScalar(.8+t()*.6),g.material.opacity=.32+t()*.25,this.group.add(g)}const i=Ke(e,!1);e.forEach(a=>a.dispose());const s=new bt({color:"#8af0dd",emissive:"#2fb8ab",emissiveIntensity:1.4,roughness:.2,metalness:.1,transparent:!0,opacity:.9}),r=new D(i,s);this.group.add(r)}makeRockGeometry(t,e){const n=new Ai(e,1),i=n.attributes.position;for(let s=0;s<i.count;s++){const r=i.getX(s),a=i.getY(s),l=i.getZ(s),c=1+Math.sin(r/e*3.4+t)*Math.cos(a/e*2.9+t*1.7)*Math.sin(l/e*3.1+t*.6)*.17;i.setXYZ(s,r*c,a*c*.8,l*c)}return n.computeVertexNormals(),n}makeRockDropGeometry(t,e,n,i=16){const s=Ee(n),r=[{r:1,d:0,kind:"rock"},{r:.97,d:.07,kind:"rock"},{r:.88,d:.22,kind:"rock"},{r:.72,d:.43,kind:"rock"},{r:.51,d:.64,kind:"rock"},{r:.28,d:.82,kind:"rock"},{r:.08,d:.95,kind:"rock"}],a=[],l=[],c=[],u=[],h=[];for(let p=0;p<r.length;p++){const m=r[p];h.push(a.length/3);for(let x=0;x<i;x++){const y=x/i*we,_=p===0?1:1+(s()-.5)*.2,E=t*m.r*_,T=-e*m.d+(p>0?(s()-.5)*e*.06:0);a.push(Math.cos(y)*E,T,Math.sin(y)*E),c.push(x/i*3.5,1-m.d*2.2);const C=Ka(m.kind,s,m.d*e);l.push(C.r,C.g,C.b)}}const d=a.length/3;a.push(0,-e,0),c.push(.5,0);const f=new Z("#4a4038");l.push(f.r,f.g,f.b);for(let p=0;p<r.length-1;p++){const m=h[p],x=h[p+1];for(let y=0;y<i;y++){const _=(y+1)%i,E=m+y,T=m+_,C=x+y,R=x+_;u.push(E,T,C),u.push(T,R,C)}}const g=h[h.length-1];for(let p=0;p<i;p++){const m=(p+1)%i;u.push(g+p,g+m,d)}const v=new ie;return v.setAttribute("position",new Dt(a,3)),v.setAttribute("color",new Dt(l,3)),v.setAttribute("uv",new Dt(c,2)),v.setIndex(u),v.computeVertexNormals(),v}makeFloatingRock({x:t,y:e,z:n,scale:i=1,seed:s=1,tree:r=!1,crystal:a=!1,relic:l=!1}){const c=new et;c.position.set(t,e,n);const u=Ee(s),h=new D(this.makeRockGeometry(s,i),this.rockMaterial);h.castShadow=!0,h.receiveShadow=!0,c.add(h);const d=new D(this.makeRockDropGeometry(i*.78,i*1.34,s+17),this.rockDropMaterial);d.position.y=-i*.16,d.castShadow=!0,d.receiveShadow=!0,c.add(d);const f=new he(i*.86,9,5,0,we,0,Math.PI*.45);f.scale(1.08,.44,1.08);const g=new D(f,this.mossMaterial);if(g.position.y=i*.44,g.castShadow=!0,g.receiveShadow=!0,c.add(g),r&&this.floatingTreeSpots.push({parent:c,x:(u()-.5)*i*.16,y:i*.67,z:(u()-.5)*i*.16,size:i*.52,type:u()>.45?"broadleaf":"blossom",variant:Math.floor(u()*3),rotation:u()*we}),a){const p=new bt({color:"#9ae9ff",emissive:"#348ca3",emissiveIntensity:1.4,roughness:.15});for(let m=0;m<3;m++){const x=new D(new ys(i*.12,0),p);x.scale.set(.6,2.1,.6),x.position.set((u()-.5)*i*.45,i*(.5+u()*.2),(u()-.5)*i*.45),x.rotation.z=(u()-.5)*.5,c.add(x)}}const v=new D(new he(i*1.45,8,6),new me({transparent:!0,opacity:0,depthWrite:!1}));return v.userData.floatingRock=c,c.add(v),c.userData={baseY:e,phase:u()*we,bobSpeed:.35+u()*.3,bobAmount:.12+u()*.18,spin:(u()-.5)*.08,relic:l},c.traverse(p=>{p.isMesh&&(p.castShadow=!0,p.receiveShadow=!0)}),this.group.add(c),this.floatingRocks.push(c),l&&(this.majorRock=c,c.userData.basePosition=new S(t,e,n)),c}buildFloatingRocks(){this.makeFloatingRock({x:$a.x,y:$a.y,z:$a.z,scale:1.25,seed:22,tree:!0,relic:!0}),this.makeFloatingRock({x:-12.3,y:3.4,z:4.6,scale:.7,seed:33,crystal:!0}),this.makeFloatingRock({x:10.7,y:-2.2,z:-7.5,scale:.9,seed:44,tree:!1}),this.makeFloatingRock({x:-10.6,y:-3.8,z:-5.9,scale:.55,seed:55}),this.makeFloatingRock({x:13.4,y:.6,z:-3.1,scale:.45,seed:66,crystal:!0}),this.makeFloatingRock({x:-8.3,y:6.2,z:8.2,scale:.5,seed:77,tree:!0})}makeMossyDistantIsland(t,e){const n=new et,i=Ee(e),s=new D(this.makeRockGeometry(e,t*.68),this.rockMaterial);s.scale.y=.66,s.position.y=-t*.04,s.castShadow=!0,s.receiveShadow=!0,n.add(s);const r=new D(this.makeRockDropGeometry(t*.53,t*.95,e+31,14),this.rockDropMaterial);r.position.y=-t*.26,r.castShadow=!0,r.receiveShadow=!0,n.add(r);const a=new he(t*.62,10,5,0,we,0,Math.PI*.44);a.scale(1.1,.4,1.1);const l=new D(a,this.mossMaterial);l.position.y=t*.1,l.castShadow=!0,l.receiveShadow=!0,n.add(l);const c=3+Math.floor(i()*2);for(let u=0;u<c;u++){const h=i()*we,d=i()*t*.42;this.floatingTreeSpots.push({parent:n,x:Math.cos(h)*d,y:t*.16,z:Math.sin(h)*d,size:t*(.2+i()*.08),type:i()>.55?"pine":"broadleaf",variant:Math.floor(i()*3),rotation:i()*we})}return n.userData.phase=i()*we,n.userData.baseY=0,n}buildDistantIslands(){this.distant=[],[{x:-42,y:3.2,z:-36,s:3.4},{x:46,y:-2,z:-22,s:2.3},{x:38,y:13,z:48,s:1.5}].forEach((e,n)=>{const i=this.makeMossyDistantIsland(e.s,500+n);i.position.set(e.x,e.y,e.z),i.userData.baseY=e.y,this.distant.push(i),this.group.add(i)})}attachTreeSource(t){this.treeSource=t;for(const e of this.floatingTreeSpots){if(e.added)continue;const n=t.createTreeDisplay({type:e.type,scale:e.size,variant:e.variant});n.position.set(e.x,e.y,e.z),n.rotation.y=e.rotation,e.parent.add(n),e.added=n}}getRelicParent(){return this.majorRock}update(t,e,{wind:n=0}={}){for(const i of this.floatingRocks){const{baseY:s,phase:r,bobSpeed:a,bobAmount:l,spin:c}=i.userData;i.position.y=s+Math.sin(e*a+r)*l,i.rotation.y+=c*t,i.rotation.z=Math.sin(e*.3+r)*.015}for(const i of this.distant||[])i.position.y=i.userData.baseY+Math.sin(e*.15+i.userData.phase)*.5,i.rotation.y+=t*.008}}function s2(o,t=22,e=88){const n=[],i=[],s=[];n.push(0,0,0),i.push(.5,.5);for(let l=1;l<=t;l++){const c=l/t*o;for(let u=0;u<e;u++){const h=u/e*we;n.push(Math.cos(h)*c,Math.sin(h)*c,0),i.push(Math.cos(h)*c/(o*2)+.5,Math.sin(h)*c/(o*2)+.5)}}const r=l=>1+(l-1)*e;for(let l=0;l<e;l++){const c=(l+1)%e;s.push(0,r(1)+l,r(1)+c)}for(let l=1;l<t;l++){const c=r(l),u=r(l+1);for(let h=0;h<e;h++){const d=(h+1)%e;s.push(c+h,u+h,c+d),s.push(c+d,u+h,u+d)}}const a=new ie;return a.setAttribute("position",new Dt(n,3)),a.setAttribute("uv",new Dt(i,2)),a.setIndex(s),a.computeVertexNormals(),a}function o2(){return new an({uniforms:{uTime:{value:0},uWater:{value:new Z("#5fb8b1")},uDeep:{value:new Z("#2b7d8b")},uSun:{value:new Z("#fff1c6")},uRain:{value:0},uOpacity:{value:.9},uNight:{value:0}},vertexShader:`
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
      uniform vec3 uSun;
      uniform float uRain;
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
        // The first hand-span sits inside the pond: fade it in so the stream
        // grows out of the lake instead of ending on top of it.
        float mouthFade = smoothstep(0.0, 0.085, vUv.y);
        float centre = 1.0 - abs(vUv.x - 0.5) * 1.7;
        vec3 hi = mix(vec3(0.84, 0.97, 0.96), vec3(0.45, 0.61, 0.65), uNight);
        vec3 foamCol = mix(vec3(0.9, 0.99, 0.98), vec3(0.5, 0.66, 0.7), uNight);
        vec3 col = mix(uDeep, uWater, 0.5 + n * 0.5);
        col *= 0.9 + centre * 0.12;
        col = mix(col, hi, stripe * 0.36 + edgeFoam * 0.26 + sparkle + streak * 0.9);
        col = mix(col, foamCol, lip * (0.2 + stripe * 0.22) + edgeFoam * 0.06);
        col += uSun * stripe * 0.05 * (1.0 - uNight * 0.8);
        float alpha = (0.64 + stripe * 0.18 + edgeFoam * 0.18 + lip * 0.22) * uOpacity * mouthFade;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:oe})}class r2{constructor({lowPower:t=!1}={}){this.group=new et,this.group.name="water",this.random=Ee(771),this.lowPower=t,this.mats=[],this.foamMats=[],this.foamNight=new Z("#a3bec4"),this.buildPond(),this.buildStream(),this.buildOutlet(),this.buildStreamStones(),this.buildWaterfall(),this.buildShoreDetails(),this.buildKoi(),this.buildMist()}buildPond(){const t=Vv();this.pondMaterial=t,this.mats.push(t);const e=s2(Lt.radius,this.lowPower?16:24,this.lowPower?64:88),n=new D(e,t);n.rotation.x=-Math.PI/2,n.position.set(Lt.x,Lt.waterY,Lt.z),n.name="pond",n.renderOrder=2,this.group.add(n),this.pond=n}buildStream(){const t=[],e=[],n=[],i=this.lowPower?3:5;for(let l=0;l<Mn.length;l++){const c=Mn[l],u=Mn[Math.max(0,l-1)],h=Mn[Math.min(Mn.length-1,l+1)],d=h.x-u.x,f=h.z-u.z,g=Math.hypot(d,f)||1,v=-f/g,p=d/g,m=.28*Le(.16,.3,c.t)*(1-Le(.45,.62,c.t)),x=Tn.width*(.95+.05*Math.sin(c.t*Math.PI*2)+m+.035*Math.sin(c.t*29+1.2));for(let y=0;y<i;y++){const _=(y/(i-1)-.5)*x,E=c.x+v*_,T=c.z+p*_,C=y===1?.012:0;t.push(E,nc(c.t)+.012+C,T),e.push(y/(i-1),c.t)}}for(let l=0;l<Mn.length-1;l++)for(let c=0;c<i-1;c++){const u=l*i+c,h=l*i+c+1,d=(l+1)*i+c,f=(l+1)*i+c+1;n.push(u,d,h),n.push(h,d,f)}const s=new ie;s.setAttribute("position",new Dt(t,3)),s.setAttribute("uv",new Dt(e,2)),s.setIndex(n),s.computeVertexNormals();const r=o2();this.streamMaterial=r,this.mats.push(r);const a=new D(s,r);a.renderOrder=3,this.stream=a,this.group.add(a)}sampleStream(t){const e=ae(t,0,1),n=e*(Mn.length-1),i=Math.min(Math.floor(n),Mn.length-2),s=n-i,r=Mn[i],a=Mn[i+1],l=r.x+(a.x-r.x)*s,c=r.z+(a.z-r.z)*s,u=a.x-r.x,h=a.z-r.z,d=Math.hypot(u,h)||1;return{x:l,z:c,nx:-h/d,nz:u/d,y:nc(e)}}buildOutlet(){const t=Mn[2].x-Lt.x,e=Mn[2].z-Lt.z,n=Math.atan2(e,t),i=new me({color:"#eafaf5",transparent:!0,opacity:.42,depthWrite:!1,side:oe}),s=new D(new fi(Lt.radius-.18,Lt.radius+.2,34,1,-n-.62,1.24),i);s.rotation.x=-Math.PI/2,s.position.set(Lt.x,Lt.waterY+.04,Lt.z),s.renderOrder=3,this.foamMats.push({mat:i,base:i.color.clone()}),this.group.add(s),this.outletArc=s;for(let w=0;w<7;w++){const M=n+(w/6-.5)*.85,L=Lt.radius+.03+this.random()*.18,U=new me({color:"#f4fffb",transparent:!0,opacity:.28+this.random()*.22,depthWrite:!1}),O=new D(new sn(.06+this.random()*.08,8),U);this.foamMats.push({mat:U,base:U.color.clone()}),O.rotation.x=-Math.PI/2,O.position.set(Lt.x+Math.cos(M)*L,Lt.waterY+.038,Lt.z+Math.sin(M)*L),O.scale.y=.55,this.group.add(O)}const r=16,a=4,l=[],c=[],u=[],h=Math.cos(n),d=Math.sin(n),f=-d,g=h;for(let w=0;w<r;w++){const M=w/(r-1),L=.55+M*(Lt.radius+.12-.55),U=.34+M*1.05;for(let O=0;O<a;O++){const j=O/(a-1),H=(j-.5)*U;l.push(Lt.x+h*L+f*H,Lt.waterY+.018-M*.018,Lt.z+d*L+g*H),c.push(j,M)}}for(let w=0;w<r-1;w++)for(let M=0;M<a-1;M++){const L=w*a+M,U=w*a+M+1,O=(w+1)*a+M,j=(w+1)*a+M+1;u.push(L,O,U,U,O,j)}const v=new ie;v.setAttribute("position",new Dt(l,3)),v.setAttribute("uv",new Dt(c,2)),v.setIndex(u);const p=new an({uniforms:{uTime:{value:0},uNight:{value:0},uColor:{value:new Z("#e8fbf6")}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,side:oe}),m=new D(v,p);m.renderOrder=4,this.outletCurrent=m,this.outletCurrentMaterial=p,this.group.add(m);const x=new bt({map:Jn("#7c7466"),bumpMap:Jn("#7c7466"),bumpScale:.03,color:"#cfc7b4",roughness:1,flatShading:!0}),y=-Math.sin(n),_=Math.cos(n);for(const w of[-1,1]){const M=Lt.radius+.22,L=new D(new Ai(.19,0),x);L.position.set(Lt.x+Math.cos(n)*M+y*w*.62,Lt.waterY+.02,Lt.z+Math.sin(n)*M+_*w*.62),L.scale.set(1.1,.68,.95),L.rotation.set(this.random(),this.random()*Mt,this.random()),L.castShadow=!0,L.receiveShadow=!0,this.group.add(L)}const E=this.lowPower?22:42,T=new Float32Array(E*3);this.outletFlecks=[];for(let w=0;w<E;w++)this.outletFlecks.push({t:.28+this.random()*.2,side:(this.random()-.5)*.9,speed:.02+this.random()*.035,phase:this.random()*Mt});const C=new ie;C.setAttribute("position",new ge(T,3));const R=new Fo({size:.06,map:Ho(),transparent:!0,opacity:.6,color:"#f2fffb",depthWrite:!1,blending:Te});this.outletFoam=new Qi(C,R),this.outletFoam.renderOrder=5,this.group.add(this.outletFoam),this.updateOutletFlecks(0,0)}buildStreamStones(){const t=Jn("#837c6d"),e=new bt({map:t,bumpMap:t,bumpScale:.02,color:"#c9c0aa",roughness:1,flatShading:!0}),n=this.lowPower?12:22,i=new kr(new Ai(1,0),e,n),s=new Be;for(let r=0;r<n;r++){const a=.34+r/n*.6+(this.random()-.5)*.015,l=this.sampleStream(a),c=r%2===0?1:-1,u=Tn.width*.5+.03+this.random()*.16,h=.05+this.random()*.085;s.position.set(l.x+l.nx*c*u,l.y-.015-h*.2,l.z+l.nz*c*u),s.rotation.set(this.random()*Math.PI,this.random()*Mt,this.random()*Math.PI),s.scale.set(h*(1.1+this.random()*.4),h*(.6+this.random()*.35),h*(.9+this.random()*.3)),s.updateMatrix(),i.setMatrixAt(r,s.matrix)}i.castShadow=!0,i.receiveShadow=!0,this.group.add(i)}updateOutletFlecks(t,e){if(!this.outletFoam)return;const n=this.outletFoam.geometry.attributes.position.array;for(let i=0;i<this.outletFlecks.length;i++){const s=this.outletFlecks[i];s.t+=e*s.speed,s.t>.48&&(s.t-=.2);const r=this.sampleStream(s.t),a=Math.sin(t*2.1+s.phase)*.045;n[i*3]=r.x+r.nx*(s.side+a),n[i*3+1]=r.y+.035+Math.sin(t*3+s.phase)*.006,n[i*3+2]=r.z+r.nz*(s.side+a)}this.outletFoam.geometry.attributes.position.needsUpdate=!0}buildWaterfall(){this.fallBottomY=ze.y-.5*9.8*1.3*1.3,this.fallDrift=.95*1.3;const i=this.lowPower?26:46,s=this.lowPower?3:7,r=-.581,a=Ye.x,l=({widthScale:_,outward:E,timeScale:T=1,bowScale:C=1})=>{const R=[],w=[],M=[];for(let U=0;U<=i;U++){const O=U/i,j=O*1.3*T,H=.95*j+E,Y=ze.x+Ye.x*H,it=ze.z+Ye.z*H,$=ze.y+.006-.5*9.8*j*j,pt=Tn.width*_*(1.06-.19*O);for(let St=0;St<s;St++){const At=St/(s-1),Ot=(At-.5)*pt,Qt=Math.cos((At-.5)*Math.PI)*.055*C*(1-O*.55),Bt=Math.pow((At-.5)*2,2)*.012*(1-O*.6);R.push(Y+r*Ot+Ye.x*Qt,$-Bt,it+a*Ot+Ye.z*Qt),w.push(At,O)}}for(let U=0;U<i;U++)for(let O=0;O<s-1;O++){const j=U*s+O,H=U*s+O+1,Y=(U+1)*s+O,it=(U+1)*s+O+1;M.push(j,Y,H),M.push(H,Y,it)}const L=new ie;return L.setAttribute("position",new Dt(R,3)),L.setAttribute("uv",new Dt(w,2)),L.setIndex(M),L.computeVertexNormals(),L},c=iu({color:new Z("#8cc8cf"),deep:new Z("#4e8f9b")});c.uniforms.uOpacity.value=.24,c.uniforms.uSpeed.value=.82,this.waterfallBackMaterial=c,this.mats.push(c);const u=new D(l({widthScale:1.16,outward:-.055,timeScale:1.035,bowScale:.7}),c);u.renderOrder=3,this.group.add(u);const h=iu();h.uniforms.uOpacity.value=.86,this.waterfallMaterial=h,this.mats.push(h);const d=new D(l({widthScale:.98,outward:.025}),h);d.renderOrder=4,this.group.add(d);{const T=[],C=[],R=[];for(let L=0;L<7;L++){const U=L/6,O=-.2+U*.55,j=ze.y+.018-Le(0,1,U)*.15-U*U*.04,H=Tn.width*(1.08+Math.sin(Math.PI*U)*.09)*.5;for(let Y=0;Y<9;Y++){const it=Y/8,$=(it-.5)*H*2,pt=Math.cos((it-.5)*Math.PI)*.03*(1-U*.4);T.push(ze.x+Ye.x*O+r*$+Ye.x*pt,j-Math.pow((it-.5)*2,2)*.01,ze.z+Ye.z*O+a*$+Ye.z*pt),C.push(it,.035+U*.26)}}for(let L=0;L<6;L++)for(let U=0;U<8;U++){const O=L*9+U,j=L*9+U+1,H=(L+1)*9+U,Y=(L+1)*9+U+1;R.push(O,H,j,j,H,Y)}const w=new ie;w.setAttribute("position",new Dt(T,3)),w.setAttribute("uv",new Dt(C,2)),w.setIndex(R),w.computeVertexNormals();const M=new D(w,h);M.renderOrder=4,this.group.add(M)}const f=$v().clone();f.needsUpdate=!0,f.wrapS=f.wrapT=ws,f.repeat.set(1.6,1.1);const g=new me({map:f,color:"#f6fffd",transparent:!0,opacity:.62,depthWrite:!1,toneMapped:!1}),v=new Rn(1.5,1.05);v.rotateX(-Math.PI/2),v.rotateY(Math.atan2(Ye.x,Ye.z));const p=new D(v,g);p.position.set(ze.x-Ye.x*.16,ze.y+.032,ze.z-Ye.z*.16),p.renderOrder=5,this.crestFoam=p,this.crestFoamMaterial=g,this.group.add(p);const m=new bt({map:Jn("#5e574b"),bumpMap:Jn("#5e574b"),bumpScale:.05,color:"#7d7362",roughness:.85,metalness:.02,flatShading:!0});for(const _ of[-1,1]){const E=new D(new Ai(.2,0),m);E.position.set(ze.x+r*_*.62-Ye.x*.16,ze.y-.12,ze.z+a*_*.62-Ye.z*.16),E.scale.set(1.1,.75,.9),E.rotation.set(.4*_,_*.9,.2),E.castShadow=!0,E.receiveShadow=!0,this.group.add(E)}const x=Jn("#6f6759"),y=new bt({map:x,bumpMap:x,bumpScale:.03,color:"#b9b19f",roughness:.86,flatShading:!0});for(const _ of[-1,1]){const E=new D(new Ai(.34,0),y);E.position.set(ze.x+r*_*.7,ze.y-.19,ze.z+a*_*.7),E.scale.set(1,.52,.86),E.rotation.set(this.random()*.7,this.random()*3,this.random()*.3),E.castShadow=!0,E.receiveShadow=!0,this.group.add(E)}}buildShoreDetails(){const t=new bt({color:"#5e8a4e",roughness:.9,side:oe}),e=new bt({color:"#f1c3cf",roughness:.8,emissive:"#4f1c2b",emissiveIntensity:.15});for(let l=0;l<10;l++){const c=this.random()*Mt,u=.65+this.random()*1.15,h=new D(new sn(.14+this.random()*.14,10,.4,Math.PI*1.8),t);if(h.rotation.x=-Math.PI/2,h.rotation.z=this.random()*Mt,h.position.set(Lt.x+Math.cos(c)*u,Lt.waterY+.032,Lt.z+Math.sin(c)*u),this.group.add(h),l<4){const d=new et;for(let f=0;f<5;f++){const g=new D(new Oe(.035,.12,4),e);g.position.set(Math.cos(f/5*Mt)*.04,.05,Math.sin(f/5*Mt)*.04),g.rotation.z=Math.cos(f/5*Mt)*.6,g.rotation.x=Math.sin(f/5*Mt)*.6,d.add(g)}d.position.copy(h.position),this.group.add(d)}}const n=[],i=[],s=new Z("#617a3f");for(let l=0;l<38;l++){const c=this.random()*Mt,u=Lt.radius+.05+this.random()*.7,h=Lt.x+Math.cos(c)*u,d=Lt.z+Math.sin(c)*u,f=Math.max(qt(h,d),Lt.waterY-.1),g=.4+this.random()*.8,v=new Ut(.01,.017,g,4);v.translate(h,f+g/2,d);const p=[],m=s.clone().offsetHSL(0,0,(this.random()-.5)*.08);for(let x=0;x<v.attributes.position.count;x++)p.push(m.r,m.g,m.b);if(v.setAttribute("color",new Dt(p,3)),n.push(v),this.random()>.45){const x=new Ut(.028,.032,.12,5);x.translate(h+(this.random()-.5)*.05,f+g+.04,d+(this.random()-.5)*.05),i.push(x)}}if(n.length){const l=Ke(n,!1);n.forEach(u=>u.dispose());const c=new D(l,new bt({vertexColors:!0,roughness:.9}));c.castShadow=!0,this.group.add(c)}if(i.length){const l=Ke(i,!1);i.forEach(u=>u.dispose());const c=new D(l,new bt({color:"#6c4b2f",roughness:.9}));c.castShadow=!0,this.group.add(c)}const r=new bt({color:"#7b7462",roughness:1,flatShading:!0}),a=new bt({color:"#719354",roughness:1});for(let l=0;l<7;l++){const c=this.random()*Mt,u=Lt.radius+.1+this.random()*.8,h=Lt.x+Math.cos(c)*u,d=Lt.z+Math.sin(c)*u,f=.16+this.random()*.3,g=new D(new Ai(f,0),r);g.position.set(h,Math.max(qt(h,d),Lt.waterY-.15)+f*.2,d),g.rotation.set(this.random(),this.random()*Mt,this.random()),g.castShadow=!0,g.receiveShadow=!0,this.group.add(g);const v=new D(new he(f*.9,7,4,0,Mt,0,Math.PI*.4),a);v.scale.y=.4,v.position.copy(g.position).add(new S(0,f*.45,0)),this.group.add(v)}}buildKoi(){this.koi=[];const t=this.lowPower?3:5,e=["#eaa272","#de8a62","#8b8178","#f0bf74","#eaa272"];for(let n=0;n<t;n++){const i=new et,s=new bt({map:Kv(n%4),roughness:.34,metalness:.12,emissive:new Z("#3a1d10"),emissiveIntensity:.04}),r=new bt({color:e[n%e.length],roughness:.62,metalness:.02,transparent:!0,opacity:.92,side:oe}),a=new bt({color:"#161311",roughness:.35}),l=[[0,.205],[.028,.19],[.05,.16],[.064,.115],[.072,.06],[.074,.005],[.069,-.05],[.055,-.105],[.038,-.15],[.019,-.182],[0,-.2]],c=new bc(l.map(([C,R])=>new ht(C,R)),14,0,Mt);c.rotateZ(-Math.PI/2),c.scale(1,.72,.9);const u=new D(c,s);u.castShadow=!1,i.add(u);for(const C of[-1,1]){const R=new D(new he(.0095,7,6),new bt({color:"#c9a04e",roughness:.35,metalness:.25}));R.scale.set(.75,1,.55),R.position.set(.137,.019,C*.047),i.add(R);const w=new D(new he(.0062,6,5),a);w.position.set(.141,.019,C*.053),i.add(w);const M=new D(new he(.0018,4,3),new me({color:"#fff6dd",toneMapped:!1}));M.position.set(.146,.023,C*.056),i.add(M)}const h=new D(new $e(.009,.0022,4,8,Math.PI),a);h.position.set(.199,-.002,0),h.rotation.y=Math.PI/2,h.rotation.z=-Math.PI/2,i.add(h);const d=new ti;d.moveTo(.055,.038),d.quadraticCurveTo(0,.1,-.075,.082),d.quadraticCurveTo(-.115,.055,-.12,.03),d.lineTo(-.05,.025),d.closePath();const f=new D(new ms(d,8),r);f.position.z=0,i.add(f);const g=[];for(const C of[-1,1]){const R=new et;R.position.set(.068,-.035,C*.048);const w=new ti;w.moveTo(0,0),w.bezierCurveTo(.03,.02,.072,.03,.098,.004),w.bezierCurveTo(.072,-.015,.03,-.02,0,0);const M=new ms(w,7);M.rotateX(-Math.PI/2);const L=new D(M,r);L.rotation.z=C*.25,R.add(L),R.rotation.z=C*-.2,i.add(R),g.push({pivot:R,side:C})}for(const C of[-1,1]){const R=new ti;R.moveTo(0,0),R.quadraticCurveTo(-.05,-.04,-.085,-.015),R.quadraticCurveTo(-.05,-.005,0,0);const w=new ms(R,5);w.rotateX(-Math.PI/2);const M=new D(w,r);M.position.set(-.085,-.045,C*.035),M.rotation.x=C*.55,i.add(M)}const v=new et;v.position.x=-.185;const p=new ti;p.moveTo(0,0),p.bezierCurveTo(-.04,.045,-.11,.11,-.2,.095),p.quadraticCurveTo(-.16,.02,-.205,0),p.quadraticCurveTo(-.16,-.02,-.2,-.095),p.bezierCurveTo(-.11,-.11,-.04,-.045,0,0);const m=new D(new ms(p,10),r);m.scale.set(.82,.88,.88),v.add(m),i.add(v);for(let C=0;C<5;C++){const R=new D(new sn(.012,5),new me({color:"#fff4dc",transparent:!0,opacity:.18}));R.position.set(.07-C*.028,.043,0),R.rotation.x=-Math.PI/2,i.add(R)}const x=this.random()*Mt,y=.5+this.random()*.8,_=Lt.waterY-.13-this.random()*.04;i.position.set(Lt.x+Math.cos(x)*y,_,Lt.z+Math.sin(x)*y),i.rotation.y=-x+Math.PI/2,i.userData={offset:x,radius:y,speed:.12+this.random()*.14,phase:this.random()*10,y:_,body:u,tailPivot:v,pectorals:g,ripple:this.random()},this.group.add(i),this.koi.push(i);const E=new me({color:"#e7fbf4",transparent:!0,opacity:0,depthWrite:!1,side:oe,blending:Te}),T=new D(new fi(.1,.125,22),E);T.rotation.x=-Math.PI/2,T.position.set(i.position.x,Lt.waterY+.012,i.position.z),T.renderOrder=4,T.userData={fish:i,mat:E},this.group.add(T),i.userData.rippleMesh=T}}buildMist(){this.mist=[];const t=ra(),e=this.fallBottomY??-7.8,n=ze.x+Ye.x*((this.fallDrift??1.2)-.08),i=ze.z+Ye.z*((this.fallDrift??1.2)-.08);for(let l=0;l<7;l++){const c=new mn({map:t,color:"#dff8f5",transparent:!0,opacity:.12+this.random()*.12,depthWrite:!1,blending:Te}),u=new rn(c);u.position.set(n+(this.random()-.5)*1.6,e+.2+this.random()*2.7,i+(this.random()-.5)*1.6);const h=1.4+this.random()*2.4;u.scale.set(h,h,1),u.userData={baseOpacity:c.opacity,phase:this.random()*Mt,speed:.2+this.random()*.3,bottom:e},this.group.add(u),this.mist.push(u)}const s=[];for(let l=0;l<60;l++)s.push(n+(this.random()-.5)*2.6,e+.2+this.random()*4.2,i+(this.random()-.5)*2.4);const r=new ie;r.setAttribute("position",new Dt(s,3));const a=new Fo({size:.09,map:Ho(),transparent:!0,opacity:.45,color:"#dff8f5",depthWrite:!1,blending:Te});this.spray=new Qi(r,a),this.spray.userData={basePositions:s.slice(),baseX:n,baseZ:i,bottom:e},this.group.add(this.spray)}sync({skyColor:t,sunColor:e,sunDir:n,rain:i=0,night:s=0,time:r=0}){if(this.nightLevel=s,this.pondMaterial){const a=this.pondMaterial.uniforms;a.uTime.value=r,a.uSky.value.copy(t),a.uSunColor.value.copy(e),a.uSunDir.value.copy(n).normalize(),a.uRain.value=i,a.uWater.value.setHSL(.49,.4-s*.12,.48-s*.18),a.uDeep.value.setHSL(.54,.5-s*.18,.26-s*.1),a.uOpacity.value=.79}if(this.streamMaterial){const a=this.streamMaterial.uniforms;a.uTime.value=r,a.uRain.value=i,a.uOpacity.value=.86,a.uWater.value.setHSL(.49,.4,.47-s*.18),a.uDeep.value.setHSL(.54,.44,.3-s*.1),a.uSun.value.copy(e),a.uNight.value=s}this.outletCurrentMaterial&&(this.outletCurrentMaterial.uniforms.uTime.value=r,this.outletCurrentMaterial.uniforms.uNight.value=s),this.waterfallMaterial&&(this.waterfallMaterial.uniforms.uTime.value=r,this.waterfallMaterial.uniforms.uNight.value=s,this.waterfallMaterial.uniforms.uColor.value.setHSL(.5,.3,.86-s*.3),this.waterfallMaterial.uniforms.uDeep.value.setHSL(.52,.44,.62-s*.24),this.waterfallMaterial.uniforms.uTop.value.setHSL(.49,.4,.5-s*.19)),this.waterfallBackMaterial&&(this.waterfallBackMaterial.uniforms.uNight.value=s,this.waterfallBackMaterial.uniforms.uColor.value.setHSL(.5,.26,.8-s*.28),this.waterfallBackMaterial.uniforms.uDeep.value.setHSL(.53,.46,.58-s*.22),this.waterfallBackMaterial.uniforms.uTop.value.setHSL(.49,.38,.46-s*.18)),this.crestFoamMaterial&&(this.crestFoamMaterial.map.offset.y=-(r*.16)%1,this.crestFoamMaterial.map.offset.x=Math.sin(r*.23)*.03,this.crestFoamMaterial.opacity=.5+Math.sin(r*1.6)*.09-s*.12,this.crestFoamMaterial.color.setRGB(1,.97-s*.08,.95-s*.1));for(const a of this.foamMats)a.mat.color.copy(a.base).lerp(this.foamNight,s*.85);this.mist.forEach(a=>{const l=a.userData;a.material.opacity=l.baseOpacity*(.75+Math.sin(r*l.speed+l.phase)*.25)*(1-s*.32)})}update(t,e){this.pondMaterial&&(this.pondMaterial.uniforms.uTime.value=e),this.streamMaterial&&(this.streamMaterial.uniforms.uTime.value=e),this.waterfallMaterial&&(this.waterfallMaterial.uniforms.uTime.value=e),this.waterfallBackMaterial&&(this.waterfallBackMaterial.uniforms.uTime.value=e),this.updateOutletFlecks(e,t),this.outletArc&&(this.outletArc.material.opacity=.4+Math.sin(e*1.8)*.08,this.outletArc.scale.setScalar(1+Math.sin(e*1.3)*.012));for(const n of this.koi){const i=n.userData,s=i.offset+e*i.speed;n.position.x=Lt.x+Math.cos(s)*i.radius,n.position.z=Lt.z+Math.sin(s)*i.radius,n.position.y=Lt.waterY-.17+Math.sin(e*1.7+i.phase)*.025,n.rotation.y=-s-Math.PI/2+Math.sin(e*2+i.phase)*.15;const r=e*(2.1+i.speed*6)+i.phase;if(i.tailPivot&&(i.tailPivot.rotation.y=Math.sin(r)*.42+Math.sin(r*2.1)*.06,i.tailPivot.rotation.z=Math.sin(r+.7)*.1),i.body&&(i.body.rotation.y=Math.sin(r-.5)*.055,i.body.rotation.z=Math.sin(e*.9+i.phase)*.035),i.pectorals)for(const a of i.pectorals)a.pivot.rotation.x=Math.sin(r*.9+a.side*1.6)*.22,a.pivot.rotation.z=a.side*-.2+Math.sin(r*.7)*.07;if(i.rippleMesh){const a=i.rippleMesh,l=(e*.55+i.ripple)%1;a.position.x=n.position.x,a.position.z=n.position.z,a.position.y=Lt.waterY+.012,a.scale.setScalar(.55+l*1.35),a.material.opacity=(1-l)*.34*(1-(this.nightLevel||0)*.5)}}if(this.mist){const n=this.fallBottomY??-7.8;for(const i of this.mist){const s=i.userData;i.position.x+=Math.sin(e*.3+s.phase)*t*.04,i.position.y+=t*.05,i.position.y>n+3.1&&(i.position.y=n-.1)}}if(this.spray){const n=this.spray.geometry.attributes.position.array,i=this.spray.userData.basePositions,s=this.spray.userData.bottom??-7.8;for(let r=0;r<n.length;r+=3)n[r+1]+=t*(.12+r%7*.018),n[r+1]>s+3.8&&(n[r+1]=s+.2),n[r]=i[r]+Math.sin(e*.5+r)*.08;this.spray.geometry.attributes.position.needsUpdate=!0}}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}const hu=[["#f9f1dc","#f5d28a","#f7b5c8"],["#f3a6bc","#f7dbe2","#ffc9d6"],["#f6d05c","#f0b23f","#fae39b"],["#b9a5e8","#d3c7f2","#fff0f4"]],qs=new S(0,1,0),Ja=new S(0,0,1),uu=["#4a7834","#58883d","#679747","#75a452","#3e692c","#7eab59"],Qa=["#39613d","#446e46","#4f7c50","#315636","#5c8a5b"],a2=["#e9a6ba","#f1bccb","#f6d3de","#dd93aa","#fbe6ec"],du=["#446f33","#517e3b","#5f8d45","#3d642d"];function bi(o,t){const e=t instanceof Z?t:new Z(t),n=new Float32Array(o.attributes.position.count*3);for(let i=0;i<o.attributes.position.count;i++)n[i*3]=e.r,n[i*3+1]=e.g,n[i*3+2]=e.b;return o.setAttribute("color",new ge(n,3)),o}function l2(o,t,e,n,i=5){const s=new S().subVectors(t,o),r=s.length(),a=new Ut(n,e,r,i,1);a.translate(0,r/2,0);const l=new Ze().setFromUnitVectors(qs,s.clone().normalize());return a.applyQuaternion(l),a.translate(o.x,o.y,o.z),a}function ri(o,t,e=6){const n=[];for(let i=0;i<o.length-1;i++)n.push(l2(o[i],o[i+1],t[i],t[i+1],e));return Ke(n,!1)}function tl(){const s=[];for(let a=0;a<3;a++){const l=a/3*Math.PI,c=[],u=[],h=[],d=Math.cos(l),f=Math.sin(l);for(let p=0;p<=4;p++){const m=p/4,x=Math.sin(m*Math.PI*.9)*.045;for(let y=0;y<=2;y++){const _=y/2,E=(_-.5)*.56,T=m*.52;c.push(E*d+x*f,T,-E*f+x*d),u.push(_,m)}}for(let p=0;p<4;p++)for(let m=0;m<2;m++){const x=p*3+m,y=x+1,_=x+2+1,E=_+1;h.push(x,_,y,y,_,E)}const g=new ie;g.setAttribute("position",new Dt(c,3)),g.setAttribute("uv",new Dt(u,2)),g.setIndex(h),g.computeVertexNormals();const v=g.attributes.normal;for(let p=0;p<v.count;p++)v.setXYZ(p,0,1,0);v.needsUpdate=!0,s.push(g)}const r=Ke(s,!1);return s.forEach(a=>a.dispose()),r}class c2{constructor({terrain:t,lowPower:e=!1,interactions:n}={}){this.terrain=t,this.lowPower=e,this.root=new et,this.root.name="vegetation",this.planted=[],this.treeAgents=[],this.treeColliders=[],this.plantCounts={tree:0,flower:0,grass:0},this.caps={tree:e?28:48,flower:e?42:80,grass:e?90:180},this.grassClumps=[],this.addedGrassMesh=null,this.removableTrees=[],this.removedTrees=[],this.time=0,this.interactions=n,this.timeUniform={value:0},this.flowerTimeUniform={value:0},this.random=Ee(Me.seed+853),this.buildMaterials(),this.buildVariants(),this.placeInitialTrees(),this.buildOldOak(),this.buildBushes(),this.buildMushrooms(),this.buildFallenLog(),this.buildGrass(),this.buildAddedGrass(),this.buildWildflowers(),this.buildGhosts()}buildMaterials(){this.leafTexture=Xv(),this.leafMaterial=new bt({map:this.leafTexture,vertexColors:!0,alphaTest:.3,side:oe,roughness:.94,metalness:0}),this.leafSnow=Ms(this.leafMaterial),this.leafDepthMaterial=new Ql({depthPacking:Yl,map:this.leafTexture,alphaTest:.3}),this.needleTexture=Yv(),this.needleMaterial=new bt({map:this.needleTexture,vertexColors:!0,alphaTest:.3,side:oe,roughness:.96,metalness:0,emissive:new Z("#1b2f1c"),emissiveIntensity:.22}),this.needleSnow=Ms(this.needleMaterial),this.needleDepthMaterial=new Ql({depthPacking:Yl,map:this.needleTexture,alphaTest:.3}),this.barkMaterial=new bt({map:Za(),bumpMap:Za(),bumpScale:.035,color:"#c9b08f",roughness:.98,metalness:0}),this.coreMaterial=new bt({vertexColors:!0,roughness:.98,metalness:0,flatShading:!0}),this.grassTexture=qv(),this.grassMaterial=new bt({map:this.grassTexture,alphaTest:.32,side:oe,roughness:1,metalness:0,transparent:!1}),this.grassSnow=Ms(this.grassMaterial),this.grassMaterial.onBeforeCompile=t=>{t.uniforms.uTime=this.timeUniform,t.vertexShader=`uniform float uTime;
${t.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 iPos = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
          float bend = max(transformed.y, 0.0);
          float sway = sin(uTime * 1.45 + iPos.x * 0.85 + iPos.z * 0.7) * 0.11
                     + sin(uTime * 2.65 + iPos.z * 1.1) * 0.035;
          transformed.x += sway * bend * 0.6;
          transformed.z += cos(uTime * 1.15 + iPos.x * 0.6) * 0.045 * bend;
        #endif`)},this.grassMaterial.customProgramCacheKey=()=>"tinygrassbrush",this.flowerMaterial=new bt({vertexColors:!0,roughness:.9,metalness:0,side:oe}),this.flowerMaterial.onBeforeCompile=t=>{t.uniforms.uTime=this.flowerTimeUniform,t.vertexShader=`uniform float uTime;
${t.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
        float swayF = smoothstep(0.0, 0.35, transformed.y);
        transformed.x += sin(uTime * 1.9 + transformed.y * 5.0 + position.x * 10.0) * 0.02 * swayF;
        transformed.z += cos(uTime * 1.5 + position.z * 8.0) * 0.014 * swayF;`)},this.flowerMaterial.customProgramCacheKey=()=>"tinyflowers"}makeLeafCard(t,e,n,i,s){const r=new Rn(n*i,n,1,1),a=new Ze().setFromUnitVectors(Ja,e),l=new Ze().setFromEuler(new Fn(Math.random()*Mt,Math.random()*Mt,Math.random()*Mt));return a.slerp(l,.28+Math.random()*.18),r.applyQuaternion(a),r.translate(t.x,t.y,t.z),bi(r,s)}makeCanopy({seed:t,center:e,radius:n,count:i,minSize:s,maxSize:r,palette:a,aspect:l=1,shell:c=.38,depthTint:u=.38}){const h=Ee(t),d=[],f=new S,g=new S,v=new Z;for(let p=0;p<i;p++){const m=h()*2-1,x=h()*we,y=Math.sqrt(Math.max(0,1-m*m)),_=Math.pow(h(),c);f.set(e.x+Math.cos(x)*y*n.x*_,e.y+m*n.y*_,e.z+Math.sin(x)*y*n.z*_),g.set(f.x-e.x,(f.y-e.y)*.8,f.z-e.z),g.lengthSq()<1e-4&&g.set(0,1,0),g.normalize(),g.x+=(h()-.5)*.8,g.y+=(h()-.5)*.7,g.z+=(h()-.5)*.8,g.normalize(),v.set(a[Math.floor(h()*a.length)]),v.offsetHSL((h()-.5)*.025,(h()-.5)*.12,(h()-.5)*.09);const E=1-_,T=(f.y-e.y)/(n.y||1),C=.72+_*u+T*.06+(h()-.5)*.12-E*.1;v.multiplyScalar(ae(C,.45,1.3));const R=s+h()*(r-s);d.push(this.makeLeafCard(f,g,R,l,v))}return Ke(d,!1)}makeBroadleaf(t){const e=Ee(t),n=[];n.push(ri([new S(0,0,0),new S(.03,.5,.02),new S(.11,1.02,.04),new S(.06,1.45,.02),new S(.15,1.9,0)],[.17,.14,.11,.085,.055],6));const i=[[[.08,1.2,.02],[.42,1.55,.12],[.7,2.05,.24],[.64,2.42,.18]],[[.05,1.35,0],[-.38,1.6,-.16],[-.62,2,-.2],[-.5,2.38,-.1]],[[.09,1.6,.03],[.12,1.92,.26],[.05,2.24,.44],[.12,2.48,.36]],[[.04,1.05,-.02],[-.18,1.32,-.34],[-.12,1.72,-.44]]];for(const a of i)n.push(ri(a.map(l=>new S(l[0],l[1],l[2])),[.06,.043,.028,.014].slice(0,a.length),5));for(let a=0;a<4;a++){const l=a/4*we+e()*.5;n.push(ri([new S(Math.cos(l)*.08,.22,Math.sin(l)*.08),new S(Math.cos(l)*.34,.07,Math.sin(l)*.34),new S(Math.cos(l)*.52,.015,Math.sin(l)*.52)],[.075,.045,.012],5))}const s=Ke(n,!1),r=this.makeCanopy({seed:t*13+3,center:new S(0,2.18,0),radius:new S(.94,.66,.94),count:this.lowPower?420:680,minSize:.2,maxSize:.4,palette:uu,aspect:1.15,depthTint:.4});return{trunk:s,leaves:r,leafMaterial:this.leafMaterial,depthMaterial:this.leafDepthMaterial,height:3.05,radius:.26}}makePine(t){const e=Ee(t),n=[];n.push(ri([new S(0,0,0),new S(.02,.65,.02),new S(-.02,1.3,0),new S(.04,1.95,-.02),new S(.02,2.5,0)],[.13,.105,.082,.055,.03],5));for(let h=0;h<5;h++){const d=h/5*we+e(),f=.85+h*.32;n.push(ri([new S(0,f,0),new S(Math.cos(d)*.2,f+.06,Math.sin(d)*.2),new S(Math.cos(d)*.37,f+.03,Math.sin(d)*.37)],[.045,.028,.01],4))}const i=[],s=5;for(let h=0;h<s;h++){const d=h/(s-1),f=1.02+h*.36,g=(.62-d*.4)*(.92+e()*.14),v=new Oe(g*.72,.5,7,1);v.translate((e()-.5)*.04,f,(e()-.5)*.04);const p=new Z(Qa[3]).multiplyScalar(.9+d*.12);bi(v,p),i.push(v)}const r=[],a=new S,l=new S,c=new Z,u=this.lowPower?300:480;for(let h=0;h<u;h++){const d=Math.floor(e()*s),f=d/(s-1),g=1.02+d*.36+(e()-.5)*.2,v=(.2+e()*.45)*(1-f*.45),p=e()*we;a.set(Math.cos(p)*v,g+(e()-.5)*.12,Math.sin(p)*v),l.set(Math.cos(p),-.12-e()*.4,Math.sin(p)).normalize();const m=.28+e()*.26,x=new Rn(m,m*(.9+e()*.3),1,1),y=new Ze().setFromUnitVectors(qs,l),_=new Ze().setFromAxisAngle(l,e()*we);y.premultiply(_),x.applyQuaternion(y),x.translate(a.x+l.x*m*.36,a.y+l.y*m*.36,a.z+l.z*m*.36),c.set(Qa[Math.floor(e()*Qa.length)]),c.offsetHSL(0,(e()-.5)*.08,(e()-.5)*.08),c.multiplyScalar(.82+e()*.38+f*.14),r.push(bi(x,c))}return{trunk:Ke(n,!1),leaves:Ke(r,!1),core:Ke(i,!1),leafMaterial:this.needleMaterial,depthMaterial:this.needleDepthMaterial,height:3.2,radius:.23}}makeBlossom(t){const e=[];e.push(ri([new S(0,0,0),new S(-.03,.45,.02),new S(.04,.95,.03),new S(.01,1.4,0)],[.13,.1,.075,.045],6));const n=[[[.02,.9,.02],[.32,1.2,.15],[.52,1.55,.2]],[[.01,1,0],[-.28,1.26,-.14],[-.46,1.62,-.16]],[[.03,1.2,.02],[.08,1.5,.1],[.14,1.8,.06]]];for(const a of n)e.push(ri(a.map(l=>new S(l[0],l[1],l[2])),[.045,.03,.012],5));const i=this.makeCanopy({seed:t*17+5,center:new S(0,1.68,0),radius:new S(.82,.56,.82),count:this.lowPower?340:540,minSize:.18,maxSize:.34,palette:a2,aspect:1.1,depthTint:.35}),s=this.makeCanopy({seed:t*31+7,center:new S(0,1.78,0),radius:new S(.78,.5,.78),count:this.lowPower?60:110,minSize:.12,maxSize:.2,palette:["#fff5f8","#ffe6ef","#fbd0de"],depthTint:.2}),r=Ke([i,s],!1);return i.dispose(),s.dispose(),{trunk:Ke(e,!1),leaves:r,leafMaterial:this.leafMaterial,depthMaterial:this.leafDepthMaterial,height:2.7,radius:.23}}buildVariants(){this.variants={broadleaf:[this.makeBroadleaf(11),this.makeBroadleaf(23),this.makeBroadleaf(37)],pine:[this.makePine(51),this.makePine(68)],blossom:[this.makeBlossom(81),this.makeBlossom(97)]}}createTreeDisplay({type:t="broadleaf",scale:e=1,variant:n=0}={}){const i=this.variants[t]||this.variants.broadleaf,s=i[n%i.length],r=new et,a=new D(s.trunk,this.barkMaterial),l=new D(s.leaves,s.leafMaterial);if(a.castShadow=!0,a.receiveShadow=!0,l.castShadow=!0,l.receiveShadow=!0,l.customDepthMaterial=s.depthMaterial,r.add(a),s.core){const c=new D(s.core,this.coreMaterial);c.castShadow=!0,c.receiveShadow=!0,r.add(c)}return r.add(l),r.scale.setScalar(e),r}addTree(t,e,{type:n="broadleaf",scale:i=1,variant:s=0,planted:r=!1}={}){const a=this.createTreeDisplay({type:n,scale:i,variant:s});a.position.set(t,qt(t,e)-.02,e),a.rotation.y=this.random()*we,a.userData.baseScale=i,this.root.add(a);const l={group:a,phase:this.random()*Mt,strength:.75+this.random()*.5,baseScale:i,planted:r,x:t,z:e,type:n,variant:s};return a.userData.treeAgent=l,this.treeAgents.push(l),this.treeColliders.push({x:t,z:e,radius:.34*i,planted:r,agent:l}),a}isFarFromTrees(t,e,n=.75){return this.treeColliders.every(i=>Math.hypot(t-i.x,e-i.z)>n+i.radius)}placeInitialTrees(){const t=[{x:-4.6,z:-3.6,radius:2.2,count:7,types:["pine","pine","broadleaf"]},{x:-6.4,z:-1.2,radius:1.8,count:4,types:["broadleaf","broadleaf","blossom"]},{x:4.6,z:-3.7,radius:1.8,count:4,types:["pine","broadleaf"]},{x:-5.6,z:3.4,radius:1.4,count:3,types:["blossom","broadleaf"]},{x:.5,z:-1.6,radius:1.4,count:2,types:["broadleaf"]}];for(const e of t){let n=0,i=0;for(;n<e.count&&i<100;){i++;const s=this.random()*we,r=Math.sqrt(this.random())*e.radius,a=e.x+Math.cos(s)*r,l=e.z+Math.sin(s)*r;if(!this.terrain.isPlantable(a,l,"tree")||!this.isFarFromTrees(a,l,.7)||Math.hypot(a-Xn.x,l-Xn.z)<2)continue;const c=e.types[Math.floor(this.random()*e.types.length)],u=.82+this.random()*.46;this.addTree(a,l,{type:c,scale:u,variant:Math.floor(this.random()*this.variants[c].length)}),n++}}for(let e=0;e<10;e++){const n=e/10*we+this.random()*.3,i=7.4+this.random()*1.3,s=Math.cos(n)*i,r=Math.sin(n)*i;if(qi(s,r)<Lt.radius+1.6||Pi(s,r).dist<1.8||!this.terrain.isPlantable(s,r,"tree")||!this.isFarFromTrees(s,r,.8))continue;const a=this.random()>.45?"pine":"broadleaf";this.addTree(s,r,{type:a,scale:.7+this.random()*.4,variant:Math.floor(this.random()*this.variants[a].length)})}}buildOldOak(){const t=[];t.push(ri([new S(0,0,0),new S(.02,.55,0),new S(.1,1.15,.03),new S(.04,1.7,0),new S(.16,2.2,-.02)],[.42,.36,.29,.23,.15],7));const e=[];for(let p=0;p<6;p++){const m=p/6*we+.3;e.push(ri([new S(Math.cos(m)*.12,.5,Math.sin(m)*.12),new S(Math.cos(m)*.52,.12,Math.sin(m)*.52),new S(Math.cos(m)*.86,.02,Math.sin(m)*.86)],[.14,.08,.02],5))}t.push(...e);const n=[[[.14,1.75,0],[.72,2.12,.26],[1.24,2.54,.4],[1.32,2.82,.36]],[[.12,1.68,0],[-.62,2,-.24],[-1.08,2.42,-.34],[-1.18,2.7,-.26]],[[.1,1.95,0],[.3,2.28,-.5],[.52,2.62,-.88],[.46,2.9,-.92]],[[.1,1.9,0],[-.28,2.28,.56],[-.42,2.6,.98]]];for(const p of n)t.push(ri(p.map(m=>new S(m[0],m[1],m[2])),[.14,.095,.055,.025].slice(0,p.length),6));const i=Ke(t,!1),s=this.makeCanopy({seed:611,center:new S(0,3.35,0),radius:new S(1.65,1.12,1.6),count:this.lowPower?900:1500,minSize:.22,maxSize:.44,palette:[...uu,"#86b260","#416b2e"],aspect:1.2,shell:.34,depthTint:.42}),r=new et,a=new D(i,this.barkMaterial),l=new D(s,this.leafMaterial);a.castShadow=!0,a.receiveShadow=!0,l.castShadow=!0,l.receiveShadow=!0,l.customDepthMaterial=this.leafDepthMaterial,r.add(a,l);const c=Xn.x,u=Xn.z,h=qt(c,u);r.position.set(c,h-.04,u),r.rotation.y=.6,this.root.add(r),this.treeColliders.push({x:c,z:u,radius:.8,planted:!1});const d=new et;d.position.set(1.2,2.54,.38),r.add(d);const f=new bt({color:"#b39a6a",roughness:1}),g=new bt({map:ic("#8a5c3b","#6b442c"),color:"#d8c3a6",roughness:.95});for(const p of[-.3,.3]){const m=new D(new Ut(.018,.018,1.5,4),f);m.position.set(p,-.75,0),d.add(m)}const v=new D(new _e(.75,.08,.25),g);v.position.set(0,-1.5,0),v.castShadow=!0,d.add(v),this.swing=d,this.treeAgents.push({group:r,phase:1.2,strength:.5,baseScale:1,planted:!1})}makeBush(t){const e=Ee(t),n=[],i=this.lowPower?70:115,s=new Z,r=new S,a=new S;for(let l=0;l<i;l++){const c=e()*we,u=Math.pow(e(),.4),h=e()*2-1,d=Math.sqrt(Math.max(0,1-h*h)),f=.3+u*.12;r.set(Math.cos(c)*d*f,.24+h*.24*u,Math.sin(c)*d*f),a.set(Math.cos(c)*d,h*.7+.3,Math.sin(c)*d).normalize(),s.set(du[Math.floor(e()*du.length)]),s.offsetHSL(0,(e()-.5)*.1,(e()-.5)*.1),s.multiplyScalar(.7+e()*.4);const g=.14+e()*.14,v=new Rn(g,g,1,1),p=new Ze().setFromUnitVectors(Ja,a);p.slerp(new Ze().setFromEuler(new Fn(e()*Mt,e()*Mt,e()*Mt)),.4),v.applyQuaternion(p),v.translate(r.x,r.y,r.z),n.push(bi(v,s))}if(e()>.55)for(let l=0;l<5;l++){const c=new he(.032,5,4);c.translate((e()-.5)*.5,.28+e()*.2,(e()-.5)*.5),bi(c,"#c24c46"),n.push(c)}return Ke(n,!1)}buildBushes(){const t=this.makeBush(442),e=this.makeBush(119),n=[[-5.4,1.1],[-5.9,2.7],[.2,4.6],[-.2,-2.2],[2.6,-1.4],[5.2,.5],[6.6,-1.7],[-6.8,-3.6],[1.6,5.6],[-3,-3],[6.9,3],[-7.2,0]];for(let i=0;i<n.length;i++){const[s,r]=n[i];if(!this.terrain.isPlantable(s,r,"flower"))continue;const a=new D(i%2?t:e,this.leafMaterial);a.position.set(s,qt(s,r),r),a.rotation.y=this.random()*Mt,a.scale.setScalar(.85+this.random()*.5),a.castShadow=!0,a.receiveShadow=!0,a.customDepthMaterial=this.leafDepthMaterial,this.root.add(a)}}buildMushrooms(){const t=new bt({color:"#c75a4b",roughness:.85}),e=new bt({color:"#e8dcc2",roughness:.9}),n=new bt({color:"#f5e8cf",roughness:.9}),i=[[Gn.x+.7,Gn.z+.5],[Gn.x+1.1,Gn.z+.1],[Gn.x+.2,Gn.z+1],[-5,-2.4],[2,-2.2],[5.8,1],[-6.5,-2]];for(const[s,r]of i){if(!this.terrain.isPlantable(s,r,"flower"))continue;const a=new et,l=.14+this.random()*.14,c=new D(new Ut(.025,.04,l,6),e);c.position.y=l/2;const u=new D(new he(.1+this.random()*.07,8,4,0,Mt,0,Math.PI/2),t);u.position.y=l,u.scale.y=.55,a.add(c,u);for(let d=0;d<3;d++){const f=new D(new he(.014,4,3),n),g=this.random()*Mt;f.position.set(Math.cos(g)*.06,l+.02,Math.sin(g)*.06),a.add(f)}a.position.set(s,qt(s,r),r),a.rotation.y=this.random()*Mt;const h=.8+this.random()*.6;a.scale.setScalar(h),this.root.add(a)}}buildFallenLog(){const t=new bt({map:Za(33),color:"#d8c4a8",roughness:1}),e=new D(new Ut(.16,.2,1.5,7),t),n=Gn.x+1.9,i=Gn.z-1.1,s=qt(n,i);e.position.set(n,s+.16,i),e.rotation.z=Math.PI/2,e.rotation.y=.4,e.castShadow=!0,e.receiveShadow=!0,this.root.add(e);const r=Ee(788),a=[],l=new Z;for(let u=0;u<34;u++){const h=r(),d=n-.7+h*1.4,f=i+(r()-.5)*.16,g=s+.28+r()*.04,v=.08+r()*.1,p=new Rn(v,v),m=new S((r()-.5)*.5,1,(r()-.5)*.5).normalize(),x=new Ze().setFromUnitVectors(Ja,m);x.slerp(new Ze().setFromEuler(new Fn(r()*Mt,r()*Mt,r()*Mt)),.35),p.applyQuaternion(x),p.translate(d,g,f),l.set(r()>.5?"#6f8f45":"#53753a").multiplyScalar(.8+r()*.35),a.push(bi(p,l))}const c=new D(Ke(a,!1),this.leafMaterial);c.castShadow=!0,c.receiveShadow=!0,this.root.add(c)}buildGrass(){const t=Ee(Me.seed+3001),e=tl(),n=this.lowPower?2200:4600,i=new kr(e,this.grassMaterial,n),s=new Be,r=new Z,a=new S,l=new Ze,c=new Ze;let u=0,h=0;for(;u<n&&h<n*7;){h++;const d=t()*we,f=Math.sqrt(t())*(Me.radius-.2),g=Math.cos(d)*f,v=Math.sin(d)*f;if(qi(g,v)<Lt.radius+.02||Pi(g,v).dist<.82)continue;let p=!1;for(const T of[Yi.main,Yi.tower])for(let C=0;C<T.length-1&&!p;C++){const R=T[C],w=T[C+1],M=w.x-R.x,L=w.z-R.z,U=M*M+L*L||1,O=ae(((g-R.x)*M+(v-R.z)*L)/U,0,1);Math.hypot(g-(R.x+M*O),v-(R.z+L*O))<.3&&(p=!0)}if(p)continue;const m=this.terrain.getNormalAt(g,v);if(m.y<.62)continue;a.set(m.x,m.y,m.z).normalize(),l.setFromUnitVectors(qs,a),c.setFromAxisAngle(qs,t()*we),s.quaternion.copy(l).multiply(c),s.position.set(g,qt(g,v)-.015,v);const y=Math.min(qi(g,v)-Lt.radius,Pi(g,v).dist)<1.1?.62:1,_=(.82+t()*.55)*y;s.scale.set(_,_*(.72+t()*.38),_),s.updateMatrix(),i.setMatrixAt(u,s.matrix);const E=Math.sin(g*.52+v*.31)*.5+.5;r.setHSL(.235+t()*.055,.38+t()*.22,.34+t()*.17+E*.04),i.setColorAt(u,r),u++}i.count=u,i.receiveShadow=!0,i.castShadow=!1,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.computeBoundingSphere(),this.root.add(i),this.grassMesh=i}buildAddedGrass(){const t=tl(),e=this.caps.grass,n=new kr(t,this.grassMaterial,e);n.count=0,n.receiveShadow=!0,n.castShadow=!1,n.frustumCulled=!1,n.instanceMatrix.setUsage(Tf),this.root.add(n),this.addedGrassMesh=n}addGrassAt(t,e){const n=this.addedGrassMesh;if(!n)return!1;const i=this.grassClumps.length;if(i>=this.caps.grass)return!1;const s=this.terrain.getNormalAt(t,e),r=new S(s.x,s.y,s.z).normalize(),a=new Ze().setFromUnitVectors(qs,r),l=new Ze().setFromAxisAngle(qs,this.random()*we),c=new Be;c.quaternion.copy(a).multiply(l),c.position.set(t,qt(t,e)-.015,e);const u=1.05+this.random()*.75;c.scale.set(u,u*(.8+this.random()*.5),u),c.updateMatrix(),n.setMatrixAt(i,c.matrix);const h=new Z,d=Math.sin(t*.52+e*.31)*.5+.5;return h.setHSL(.235+this.random()*.055,.4+this.random()*.2,.35+this.random()*.16+d*.04),n.setColorAt(i,h),n.count=i+1,n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.computeBoundingSphere(),this.grassClumps.push({x:t,z:e}),this.plantCounts.grass=this.grassClumps.length,!0}removeGrassIndex(t){const e=this.addedGrassMesh;if(!e||t<0||t>=this.grassClumps.length)return!1;const n=this.grassClumps.length-1,i=new Se,s=new Z;return t!==n&&(e.getMatrixAt(n,i),e.setMatrixAt(t,i),e.instanceColor&&(e.getColorAt(n,s),e.setColorAt(t,s)),this.grassClumps[t]=this.grassClumps[n]),this.grassClumps.pop(),e.count=this.grassClumps.length,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.computeBoundingSphere(),this.plantCounts.grass=this.grassClumps.length,!0}clearAddedGrass(){this.addedGrassMesh&&(this.addedGrassMesh.count=0,this.addedGrassMesh.computeBoundingSphere()),this.grassClumps.length=0,this.plantCounts.grass=0}isClearForHouse(t,e){for(const n of this.treeColliders)if(Math.hypot(t-n.x,e-n.z)<n.radius+.95)return!1;return!0}findRemovable(t,e,n=.55){let i=null,s=1/0;for(const r of this.treeAgents){const a=n+(r.baseScale||1)*.16,l=Math.hypot(t-r.x,e-r.z);l<a&&l<s&&(s=l,i={kind:"tree",agent:r,x:r.x,z:r.z})}for(let r=0;r<this.grassClumps.length;r++){const a=this.grassClumps[r],l=Math.hypot(t-a.x,e-a.z);l<n*.8&&l<s&&(s=l,i={kind:"grass",index:r,clump:a,x:a.x,z:a.z})}for(const r of this.planted){if(r.kind!=="flower")continue;const a=Math.hypot(t-r.x,e-r.z);a<n*.8&&a<s&&(s=a,i={kind:"flower",item:r,x:r.x,z:r.z})}return i}removeTarget(t){if(!t)return null;if(t.kind==="tree"){const e=t.agent,n=this.treeAgents.indexOf(e);if(n<0)return null;this.treeAgents.splice(n,1),this.root.remove(e.group),e.planted||this.removedTrees.push(e);const i=this.treeColliders.findIndex(r=>r.agent===e);i>=0&&this.treeColliders.splice(i,1);const s=this.planted.findIndex(r=>r.kind==="tree"&&r.group===e.group);return s>=0&&this.planted.splice(s,1),e.planted&&(this.plantCounts.tree=Math.max(0,this.plantCounts.tree-1)),{kind:"tree",x:t.x,z:t.z}}if(t.kind==="grass")return this.removeGrassIndex(t.index)?{kind:"grass",x:t.x,z:t.z}:null;if(t.kind==="flower"){const e=this.planted.indexOf(t.item);return e<0?null:(this.planted.splice(e,1),this.root.remove(t.item.group),t.item.group.traverse(n=>{n.isMesh&&n.geometry&&n.geometry.dispose()}),this.plantCounts.flower=Math.max(0,this.plantCounts.flower-1),{kind:"flower",x:t.x,z:t.z})}return null}makeFlowerClump(t){const e=Ee(t),n=[];for(let i=0;i<3;i++){const s=e()*Mt,r=.05+e()*.1,a=Math.cos(s)*r,l=Math.sin(s)*r,c=.16+e()*.18,u=new Ut(.006,.011,c,4);u.translate(a,c/2,l),bi(u,"#6c9148"),n.push(u);const h=hu[Math.floor(e()*hu.length)],d=new Z(h[Math.floor(e()*h.length)]),f=5;for(let v=0;v<f;v++){const p=v/f*Mt,m=new he(.028+e()*.012,5,4);m.scale(1,.35,.65),m.rotateY(p),m.translate(a+Math.cos(p)*.04,c+.01,l+Math.sin(p)*.04),bi(m,d),n.push(m)}const g=new he(.018,5,4);g.translate(a,c+.012,l),bi(g,"#efc74e"),n.push(g)}return Ke(n,!1)}buildWildflowers(){const t=Ee(Me.seed+611),e=[this.makeFlowerClump(101),this.makeFlowerClump(211),this.makeFlowerClump(307),this.makeFlowerClump(419)],n=Math.floor((this.lowPower?150:280)/e.length),i=new Be,s=new Z;this.flowerMeshes=[];for(let r=0;r<e.length;r++){const a=new kr(e[r],this.flowerMaterial,n);let l=0,c=0;for(;l<n&&c<n*8;){c++;const u=t()*we,h=Math.sqrt(t())*(Me.radius-.5),d=Math.cos(u)*h,f=Math.sin(u)*h;qi(d,f)<Lt.radius+.15||Pi(d,f).dist<1||this.terrain.getNormalAt(d,f).y<.7||t()>.55&&Math.hypot(d- -2.3,f-1.7)>4.2&&Math.hypot(d- -4.2,f-3.6)>3.2||(i.position.set(d,qt(d,f)-.01,f),i.rotation.y=t()*Mt,i.scale.setScalar(.8+t()*.8),i.updateMatrix(),a.setMatrixAt(l,i.matrix),s.setHSL(.16+t()*.1,.2+t()*.2,.85+t()*.1),a.setColorAt(l,s),l++)}a.count=l,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.receiveShadow=!0,a.castShadow=!1,a.computeBoundingSphere(),this.root.add(a),this.flowerMeshes.push(a)}}buildGhosts(){this.ghosts={};const t=this.variants.broadleaf[0],e=new me({map:this.leafTexture,color:"#9ce59a",transparent:!0,opacity:.38,alphaTest:.22,depthWrite:!1,side:oe}),n=new me({color:"#eef5c8",transparent:!0,opacity:.26,depthWrite:!1}),i=new et;i.add(new D(t.leaves,e)),i.add(new D(t.trunk,n));const s=this.makeGhostRing();i.add(s),i.visible=!1,this.root.add(i),this.ghosts.tree={group:i,ring:s,leafMat:e,barkMat:n};const r=this.makeFlowerClump(777),a=new et,l=new me({color:"#ffe9a5",transparent:!0,opacity:.55,depthWrite:!1,side:oe});a.add(new D(r,l));const c=this.makeGhostRing(.22,.28);a.add(c),a.scale.setScalar(2.1),a.visible=!1,this.root.add(a),this.ghosts.flower={group:a,ring:c,leafMat:l,barkMat:l};const u=tl(),h=new me({map:this.grassTexture,color:"#a9e69a",transparent:!0,opacity:.5,alphaTest:.2,depthWrite:!1,side:oe}),d=new et;d.add(new D(u,h));const f=this.makeGhostRing(.24,.33);d.add(f),d.scale.setScalar(1.7),d.visible=!1,this.root.add(d),this.ghosts.grass={group:d,ring:f,leafMat:h,barkMat:h}}makeGhostRing(t=.38,e=.48){const n=new D(new fi(t,e,40),new me({color:"#a8e6a0",transparent:!0,opacity:.85,side:oe,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.03,n}showGhost(t,e,n,i){const s=this.ghosts[t];if(!s)return;this.hideGhosts(),s.group.visible=!0,s.group.position.set(e,qt(e,n)+.01,n),s.group.rotation.y=this.time*.5;const r=i?"#9ce59a":"#e79a8a";s.ring.material.color.set(r),s.leafMat.color.set(r),s.leafMat.opacity=i?.38:.24,this.ghostValid=i}hideGhosts(){Object.values(this.ghosts).forEach(t=>{t.group.visible=!1})}canPlant(t,e,n){if(!this.terrain.isPlantable(e,n,t))return!1;if(t==="tree"){if(!this.isFarFromTrees(e,n,.8))return!1}else if(t==="grass"){for(const i of this.grassClumps)if(Math.hypot(e-i.x,n-i.z)<.2)return!1;for(const i of this.planted)if(Math.hypot(e-i.x,n-i.z)<.2)return!1;for(const i of this.treeColliders)if(Math.hypot(e-i.x,n-i.z)<i.radius+.08)return!1}else{for(const i of this.treeColliders)if(Math.hypot(e-i.x,n-i.z)<i.radius+.28)return!1;for(const i of this.planted)if(Math.hypot(e-i.x,n-i.z)<.3)return!1}return!0}plant(t,e,n){if(t==="grass")return this.plantCounts.grass>=this.caps.grass?{ok:!1,reason:"cap"}:this.canPlant("grass",e,n)?this.addGrassAt(e,n)?{ok:!0,grass:!0,item:{kind:"grass",x:e,z:n}}:{ok:!1,reason:"cap"}:{ok:!1,reason:"invalid"};if(this.plantCounts[t]>=this.caps[t])return{ok:!1,reason:"cap"};if(!this.canPlant(t,e,n))return{ok:!1,reason:"invalid"};const i=new et,s=qt(e,n)-.02;i.position.set(e,s,n),i.rotation.y=this.random()*Mt;let r;if(t==="tree"){const l=["broadleaf","broadleaf","pine","blossom"],c=l[Math.floor(this.random()*l.length)],u=this.variants[c][Math.floor(this.random()*this.variants[c].length)],h=new D(u.trunk,this.barkMaterial),d=new D(u.leaves,u.leafMaterial);if(h.castShadow=!0,d.castShadow=!0,d.receiveShadow=!0,d.customDepthMaterial=u.depthMaterial,i.add(h),u.core){const f=new D(u.core,this.coreMaterial);f.castShadow=!0,i.add(f)}i.add(d),r=.85+this.random()*.4,this.treeColliders.push({x:e,z:n,radius:.3,planted:!0}),this.treeAgents.push({group:i,phase:this.random()*Mt,strength:.8,baseScale:r,planted:!0,x:e,z:n,type:c,variant:0}),this.plantCounts.tree++}else{const l=[101,211,307,419],c=this.makeFlowerClump(l[Math.floor(this.random()*l.length)]),u=new D(c,this.flowerMaterial);u.castShadow=!0,i.add(u),r=1.25+this.random()*.9,this.plantCounts.flower++,this.flowerGeoDisposables=this.flowerGeoDisposables||[],this.flowerGeoDisposables.push(c)}i.scale.setScalar(.01),this.root.add(i);const a={kind:t,group:i,x:e,z:n,targetScale:r,t:0,duration:t==="tree"?1.35:.9,delay:0};return this.planted.push(a),{ok:!0,item:a}}clearPlanted(){for(const t of this.planted)this.root.remove(t.group),t.kind==="flower"&&t.group.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()});this.planted.length=0,this.plantCounts.tree=0,this.plantCounts.flower=0,this.treeAgents=this.treeAgents.filter(t=>!t.planted),this.treeColliders=this.treeColliders.filter(t=>!t.planted),this.restoreRemovedTrees(),this.clearAddedGrass(),this.hideGhosts()}restoreRemovedTrees(){if(this.removedTrees.length){for(const t of this.removedTrees)t.group.parent!==this.root&&this.root.add(t.group),this.treeAgents.includes(t)||this.treeAgents.push(t),this.treeColliders.some(e=>e.agent===t)||this.treeColliders.push({x:t.x,z:t.z,radius:.34*(t.baseScale||1),planted:!1,agent:t});this.removedTrees.length=0}}update(t,e,{wind:n=1,snow:i=0}={}){this.time=e,this.timeUniform.value=e,this.flowerTimeUniform.value=e,this.leafSnow.value=i,this.needleSnow.value=i,this.grassSnow.value=i;const s=.008+n*.008;for(const r of this.treeAgents){const a=Math.sin(e*.9+r.phase)*s*r.strength;r.group.rotation.z=a,r.group.rotation.x=Math.cos(e*.7+r.phase)*a*.55}if(this.swing&&(this.swing.rotation.x=Math.sin(e*1.35)*.055*(.35+n*.4),this.swing.rotation.z=Math.cos(e*.9)*.025),this.ghostValid!==void 0){for(const r of Object.values(this.ghosts))if(r.group.visible){const a=1+Math.sin(e*3.2)*.06;r.ring.scale.setScalar(a),r.ring.rotation.z=e*.6}}for(const r of this.planted){if(r.t>=1)continue;r.t=Math.min(1,r.t+t/r.duration);const a=Ov(r.t),l=Math.max(.01,r.targetScale*a);r.group.scale.setScalar(l),r.group.position.y=qt(r.x,r.z)-.02+(1-sa(Math.min(1,r.t*2)))*.08,r.t>=1&&r.group.scale.setScalar(r.targetScale)}}removePlantedAt(t,e,n){const i=this.planted.find(s=>s.kind===t&&Math.abs(s.x-e)<.01);return i?(this.root.remove(i.group),this.planted.splice(this.planted.indexOf(i),1),this.plantCounts[t]--,!0):!1}dispose(){this.root.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}const fu="#8b8372",pu="#efe4cb";function h2(o,t,e){const n=-o/2,i=-t/2,s=new ti;return s.moveTo(n+e,i),s.lineTo(n+o-e,i),s.quadraticCurveTo(n+o,i,n+o,i+e),s.lineTo(n+o,i+t-e),s.quadraticCurveTo(n+o,i+t,n+o-e,i+t),s.lineTo(n+e,i+t),s.quadraticCurveTo(n,i+t,n,i+t-e),s.lineTo(n,i+e),s.quadraticCurveTo(n,i,n+e,i),s}function mu(o,t,e,n){const i=h2(o,t,.045),s=new jl;return s.moveTo(-e/2,-n/2),s.lineTo(-e/2,n/2),s.lineTo(e/2,n/2),s.lineTo(e/2,-n/2),s.closePath(),i.holes.push(s),new _s(i,{depth:.05,bevelEnabled:!0,bevelThickness:.008,bevelSize:.01,bevelSegments:2,curveSegments:6})}function Lr(o,t,e,n,i,s=5){const r=new S().subVectors(e,t),a=r.length(),l=new D(new Ut(n,n,a,s),i);return l.position.copy(t).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new S(0,1,0),r.normalize()),o.add(l),l}const el=["cottage","round","tower"],u2={cottage:["Bramble Cottage","Clover Nook","Acorn Rest","Mossy Hollow","Pip’s Cottage"],round:["The Dumpling House","Hearth Circle","Roundabout","Button House","Soup Lodge"],tower:["Lark Tower","Fern Spire","The Tall Cupboard","Watchful Tower","Mosslight Tower"]},d2={cottage:["a crooked little home","smoke curling from the chimney","warm windows and a low door"],round:["soup always on the stove","a house with no corners","round walls, round welcome"],tower:["a room with a long view","stairs that creak kindly","high windows full of sky"]};function gu(o,t,e){let n=1/0;for(let i=0;i<e.length-1;i++){const s=e[i],r=e[i+1],a=r.x-s.x,l=r.z-s.z,c=a*a+l*l||1,u=ae(((o-s.x)*a+(t-s.z)*l)/c,0,1),h=s.x+a*u,d=s.z+l*u;n=Math.min(n,Math.hypot(o-h,t-d))}return n}function Ue(o,t=!0,e=!0){return o.castShadow=t,o.receiveShadow=e,o}class f2{constructor({lowPower:t=!1}={}){this.group=new et,this.group.name="village",this.lowPower=t,this.houses=[],this.housesById={},this.interactiveMeshes=[],this.lanternSprites=[],this.roofSnowUniforms=[],this.random=Ee(4102),this.smokePuffs=[],this.hoveredHouse=null,this.addedHouseCount=0,this.houseSerial=0,this.houseCap=t?4:7,this.houseTypeCursor=0,this.buildMaterials(),this.buildPaths(),this.buildHouses(),this.buildHouseGhosts(),this.buildDock(),this.buildWell(),this.buildWindmill(),this.buildPathLanterns(),this.buildFencesAndGarden(),this.buildProps(),this.buildNightLights()}buildMaterials(){this.plasterMat=new bt({map:Rr(pu),bumpMap:Rr(pu),bumpScale:.012,color:"#ffffff",roughness:.95}),this.plasterWarmMat=new bt({map:Rr("#e8d6b4"),bumpMap:Rr("#e8d6b4"),bumpScale:.012,color:"#ffffff",roughness:.95}),this.woodMat=new bt({map:dn("#7d5638","#523522"),bumpMap:dn("#7d5638","#523522"),bumpScale:.018,color:"#f0e0c8",roughness:.9}),this.darkWoodMat=new bt({map:dn("#4b3320","#2b1a0e"),bumpMap:dn("#4b3320","#2b1a0e"),bumpScale:.018,color:"#e2d3bd",roughness:.92}),this.stoneMat=new bt({map:Jn(fu),bumpMap:Jn(fu),bumpScale:.028,color:"#ffffff",roughness:1,flatShading:!0}),this.stoneDarkMat=new bt({map:Jn("#6e675a"),bumpMap:Jn("#6e675a"),bumpScale:.028,color:"#d8d2c4",roughness:1,flatShading:!0}),this.ironMat=new bt({map:ru(),bumpMap:ru(),bumpScale:.012,color:"#cfc6b8",roughness:.62,metalness:.42}),this.brassMat=new bt({color:"#b48c45",roughness:.4,metalness:.55}),this.thatchMat=new bt({map:ou(),bumpMap:ou(),bumpScale:.035,color:"#ffffff",roughness:1}),this.greenMat=new bt({color:"#617f45",roughness:1}),this.waterDarkMat=new bt({color:"#244b51",roughness:.25,metalness:.1,transparent:!0,opacity:.9}),this.windowMat=new bt({color:"#f5cd8d",emissive:new Z("#ffb45a"),emissiveIntensity:.15,roughness:.35,metalness:.05});const t=Zv("day");this.windowGlassMat=new bt({map:t,emissiveMap:t,emissive:new Z("#fff3dc"),emissiveIntensity:.5,color:"#ffffff",roughness:.3,metalness:.05,side:oe}),this.windowRevealMat=new bt({color:"#3a3024",roughness:1,metalness:0}),this.lampMat=new bt({color:"#ffe2a0",emissive:new Z("#ffb44e"),emissiveIntensity:.1,roughness:.35});const e=jv();this.lampGlassMat=new bt({map:e,emissiveMap:e,emissive:new Z("#ffb45a"),emissiveIntensity:.2,color:"#f6ead2",roughness:.18,metalness:.12,transparent:!0,opacity:.82,side:oe,depthWrite:!1});const n=ra();this.windowGlowMat=new mn({map:n,color:"#ffc271",transparent:!0,opacity:0,depthWrite:!1,blending:Te}),this.lanternGlowMat=new mn({map:n,color:"#ffb25a",transparent:!0,opacity:0,depthWrite:!1,blending:Te}),this.roofCottage=new bt({map:Pr(),bumpMap:Pr(),bumpScale:.022,color:"#ffffff",roughness:.92}),this.roofTower=new bt({map:Pr("#416f6a","#2b4a47"),bumpMap:Pr("#416f6a","#2b4a47"),bumpScale:.022,color:"#ffffff",roughness:.85}),this.roofRound=this.thatchMat,this.roofSnowUniforms.push(Ms(this.roofCottage),Ms(this.roofTower),Ms(this.roofRound))}addBox(t,e,n,i,s,r,a,l,c=0,u=0){const h=new D(new _e(e,n,i),s);return h.position.set(r,a,l),h.rotation.y=c,h.rotation.z=u,Ue(h),t.add(h),h}addWindow(t,e,n,i,s,r=.24,a=.26,l=1){const c=new et;c.position.set(e,n,i),c.rotation.y=s;const u=new D(new _e(r+.08,a+.08,.055),this.windowRevealMat);u.position.z=-.055,c.add(u);const h=new D(mu(r+.15,a+.15,r+.015,a+.015),this.stoneMat);h.position.z=-.028,Ue(h,!1,!0),c.add(h);const d=new D(mu(r+.045,a+.045,r-.008,a-.008),this.darkWoodMat);d.position.z=.012,c.add(d);const f=new D(new Rn(r,a),this.windowGlassMat);f.position.z=.006,c.add(f);const g=new D(new _e(.02,a,.022),this.darkWoodMat);g.position.z=.035,c.add(g);const v=new D(new _e(r,.02,.022),this.darkWoodMat);v.position.z=.035,c.add(v);const p=new D(new _e(r+.24,.035,.11),this.stoneDarkMat);p.position.set(0,-(a+.15)/2-.03,.045),p.rotation.x=.16,Ue(p,!0,!0),c.add(p);const m=new D(new _e(r+.2,.038,.085),this.stoneDarkMat);if(m.position.set(0,(a+.15)/2+.024,.03),c.add(m),r>=.22&&n<.95){const y=new D(new _e(r+.07,.06,.075),this.woodMat);y.position.set(0,-(a+.15)/2-.08,.075),Ue(y,!0,!0),c.add(y);const _=new bt({color:"#557a43",roughness:1,flatShading:!0}),E=new bt({color:"#d8876f",roughness:.9,flatShading:!0});for(let T=0;T<9;T++){const C=(T+.5)/9,R=new D(new Xi(.007+T%3*.0018,0),_);if(R.scale.set(1.3,.65,.8),R.position.set((C-.5)*(r+.02),-(a+.15)/2-.047+T%2*.005,.078),R.rotation.z=(T%2?1:-1)*.5,c.add(R),T%3===0){const w=new D(new Ut(.0016,.002,.03,3),_);w.position.set((C-.5)*(r+.02)+.006,-(a+.15)/2-.034,.086),c.add(w);const M=new D(new Xi(.0045,0),E);M.position.set((C-.5)*(r+.02)+.006,-(a+.15)/2-.018,.09),c.add(M)}}}const x=new rn(this.windowGlowMat);return x.position.set(0,0,.14),x.scale.setScalar(r*3.2*l),c.add(x),t.add(c),c}addRoundWindow(t,e,n,i,s=.15){const r=new et;r.position.set(Math.sin(e)*n,i,Math.cos(e)*n),r.rotation.y=e;const a=new D(new Ut(s+.012,s+.012,.075,22,1,!0),this.windowRevealMat);a.rotation.x=Math.PI/2,a.position.z=-.02,r.add(a);const l=new D(new sn(s,24),this.windowGlassMat);l.position.z=.004,r.add(l);const c=new D(new $e(s+.032,.038,7,26),this.stoneMat);c.position.z=.012,Ue(c,!0,!0),r.add(c);const u=new D(new $e(s+.004,.012,5,24),this.darkWoodMat);u.position.z=.04,r.add(u);const h=new D(new _e(s*2,.016,.022),this.darkWoodMat);h.position.z=.032,r.add(h);const d=new D(new _e(.016,s*2,.022),this.darkWoodMat);d.position.z=.032,r.add(d);const f=new D(new Ut(s*.92,s*1.02,.038,16,1,!1,Math.PI*.08,Math.PI*.84),this.stoneDarkMat);f.position.set(0,-s-.035,.05),f.rotation.x=.12,Ue(f,!0,!0),r.add(f);const g=new rn(this.windowGlowMat);return g.position.z=.15,g.scale.setScalar(s*6),r.add(g),t.add(r),r}addArchedDoor(t,e,n,i,s,r=.38,a=.62){const l=(y,_)=>{const E=y/2,T=new ti;return T.moveTo(-E,0),T.lineTo(E,0),T.lineTo(E,_-E),T.absarc(0,_-E,E,0,Math.PI,!1),T.lineTo(-E,0),T},c=new et;c.position.set(e,n,i),c.rotation.y=s;const u=new _s(l(r+.09,a+.07),{depth:.055,bevelEnabled:!1,curveSegments:8}),h=new D(u,this.darkWoodMat);h.position.set(0,-.02,-.02),Ue(h,!1,!0),c.add(h);const d=new _s(l(r,a),{depth:.06,bevelEnabled:!1,curveSegments:8}),f=new D(d,this.woodMat);f.position.z=.035,c.add(f);const g=new D(new _e(r*.7,.012,.012),this.darkWoodMat);g.position.set(0,a*.46,.102),c.add(g);const v=new D(new he(.021,8,6),this.brassMat);v.position.set(r*.28,a*.42,.11),c.add(v);const p=new D(new Rn(r*.8,.02),new me({color:"#ffca7b",transparent:!0,opacity:.6}));p.position.set(0,.012,.11),c.add(p),t.add(c);const m=new D(new Ut(r*.75,r*.85,.07,8),this.stoneMat);m.scale.z=.7,m.position.set(0,-.04,.13),m.rotation.y=s,m.position.applyAxisAngle(new S(0,1,0),0);const x=new S(0,0,.14).applyAxisAngle(new S(0,1,0),s);return m.position.set(e+x.x,n-.03,i+x.z),Ue(m,!1,!0),t.add(m),c}makeLanternFrame(t=1,e="square"){const n=new et,i=e==="hex"?6:4,s=.062,r=.135,a=new D(new Ut(s*.96,s*1.02,r,i,1,!0),this.lampGlassMat);n.add(a);const l=new D(new he(.022,6,5),this.lampMat);l.scale.set(.8,1.5,.8),l.position.y=-.012,n.add(l);const c=e==="hex"?0:Math.PI/4;for(let m=0;m<i;m++){const x=c+m/i*we,y=new D(new Ut(.0055,.0065,r+.012,4),this.ironMat);y.position.set(Math.sin(x)*s,0,Math.cos(x)*s),n.add(y)}const u=new D(new Ut(s+.009,s+.009,.014,i),this.ironMat);u.position.y=r/2,n.add(u);const h=new D(new Ut(s+.012,s+.012,.018,i),this.ironMat);if(h.position.y=-r/2,n.add(h),e!=="hex")for(let m=0;m<i;m++){const x=c+m/i*we,y=c+(m+1)/i*we,_=Math.sin(x)*s,E=Math.cos(x)*s,T=Math.sin(y)*s,C=Math.cos(y)*s;Lr(n,new S(_,-r/2+.012,E),new S(T,r/2-.012,C),.0026,this.ironMat,3),Lr(n,new S(_,r/2-.012,E),new S(T,-r/2+.012,C),.0026,this.ironMat,3)}const d=new D(new Oe(s*1.45,.085,i),this.ironMat);d.position.y=r/2+.043,d.rotation.y=e==="hex"?0:Math.PI/4,n.add(d);const f=new D(new Ut(.005,.007,.035,4),this.ironMat);f.position.y=r/2+.1,n.add(f);const g=new D(new he(.013,6,4),this.brassMat);g.position.y=r/2+.12,n.add(g);const v=new D(new Oe(.02,.05,5),this.ironMat);v.position.y=-r/2-.035,v.rotation.x=Math.PI,n.add(v);const p=new rn(this.lanternGlowMat);return p.position.y=-.005,p.scale.setScalar(.62),n.add(p),n.scale.setScalar(t),n}addWallLantern(t,e,n,i,s=0){const r=new et;r.position.set(e,n,i),r.rotation.y=s;const a=new D(new Ut(.038,.042,.018,8),this.ironMat);a.rotation.x=Math.PI/2,a.position.z=.005,r.add(a);const l=new D(new he(.018,7,5),this.brassMat);l.position.z=.016,r.add(l);const c=new wc(new S(0,.055,.01),new S(0,.235,.05),new S(0,.19,.255)),u=new D(new ao(c,14,.0085,5,!1),this.ironMat);r.add(u),Lr(r,new S(0,.005,.012),new S(0,.125,.13),.0055,this.ironMat,4);const h=new D(new $e(.026,.0045,4,12,Math.PI*1.45),this.ironMat);h.position.set(0,.17,.175),h.rotation.set(Math.PI/2,.3,.6),r.add(h);for(const[f,g]of[[.182,.255],[.163,.255]]){const v=new D(new $e(.011,.003,4,8),this.ironMat);v.position.set(0,f,g),v.rotation.x=Math.PI/2,r.add(v)}const d=this.makeLanternFrame(.82,"square");return d.position.set(0,.088,.255),r.add(d),t.add(r),r}makeLampPost(t=1,e="square"){const n=new et,i=new D(new Ut(.082,.1,.07,8),this.stoneDarkMat);i.position.y=.035,Ue(i,!0,!0),n.add(i);const s=new D(new Ut(.055,.075,.06,8),this.stoneMat);s.position.y=.095,Ue(s,!0,!0),n.add(s);const r=Math.max(.4,t-.28),a=new D(new Ut(.025,.04,r,7),this.woodMat);a.position.y=.11+r/2,Ue(a),n.add(a);for(const v of[.14,.11+r*.55,.08+r]){const p=new D(new $e(.031,.0075,4,12),this.ironMat);p.rotation.x=Math.PI/2,p.position.y=v,n.add(p)}const l=.11+r,c=new id(new S(0,l-.04,0),new S(.02,l+.09,0),new S(.2,l+.1,0),new S(.235,l-.005,0)),u=new D(new ao(c,16,.0085,5,!1),this.ironMat);n.add(u),Lr(n,new S(0,l-.1,0),new S(.13,l+.055,0),.005,this.ironMat,4);const h=new D(new $e(.034,.005,4,14,Math.PI*1.6),this.ironMat);h.position.set(.09,l+.005,0),h.rotation.set(0,Math.PI/2,-.4),n.add(h);const d=this.makeLanternFrame(.95,e);d.position.set(.235,l-.105,0),n.add(d);const f=new D(new $e(.011,.0032,4,8),this.ironMat);f.position.set(.235,l-.012,0),n.add(f);const g=new D(new he(.018,6,5),this.brassMat);return g.position.y=l+.065,n.add(g),n}addChimney(t,e,n,i,s=.5){const r=this.addBox(t,.16,s,.16,this.stoneMat,e,n,i),a=this.addBox(t,.2,.05,.2,this.stoneDarkMat,e,n+s/2+.02,i);return{chimney:r,rim:a,top:new S(e,n+s/2+.05,i)}}addSmoke(t,e){const n=new et;n.position.copy(e),t.add(n);const i=Ho();for(let s=0;s<5;s++){const r=new mn({map:i,color:"#dedad0",transparent:!0,opacity:0,depthWrite:!1}),a=new rn(r),l=s/5;a.userData={t:l,speed:.13+this.random()*.04,phase:this.random()*Mt},a.scale.setScalar(.14),n.add(a),this.smokePuffs.push(a)}}buildCottage(t){const e=new et,n=1.55,i=1.25,s=1.02;e.position.set(t.x,qt(t.x,t.z)-.02,t.z),e.rotation.y=t.rotation,this.addBox(e,n+.34,.18,i+.3,this.stoneMat,0,.09,0),this.addBox(e,n,s,i,this.plasterMat,0,.18+s/2,0);const r=this.darkWoodMat;for(const T of[-1,1])this.addBox(e,.07,s,.06,r,T*(n/2-.02),.18+s/2,i/2+.01),this.addBox(e,.07,s,.06,r,T*(n/2-.02),.18+s/2,-i/2-.01),this.addBox(e,.06,s,.07,r,n/2+.01,.18+s/2,T*(i/2-.02));this.addBox(e,n+.02,.055,.06,r,0,.22,i/2+.012),this.addBox(e,n+.02,.055,.06,r,0,.18+s-.03,i/2+.012),this.addBox(e,n+.02,.045,i+.02,r,0,.18+s-.02,0),this.addBox(e,.05,.62,.05,r,.46,.58,i/2+.03,0,.35),this.addBox(e,.05,.62,.05,r,-.06,.58,i/2+.03,0,-.35);const a=n+.36,l=i+.38,c=.63,u=new ti;u.moveTo(-a/2,0),u.lineTo(a/2,0),u.lineTo(0,c),u.lineTo(-a/2,0);const h=new _s(u,{depth:l,bevelEnabled:!1});h.translate(0,0,-l/2);const d=new D(h,this.roofCottage);d.position.y=.18+s,Ue(d),e.add(d),this.addBox(e,.08,.045,l+.02,this.darkWoodMat,0,.18+s+c,0);const f=new D(new Ut(.035,.035,l+.06,6),this.stoneDarkMat);f.rotation.x=Math.PI/2,f.position.set(0,.18+s+c+.02,0),e.add(f);const g=new D(new $e(.11,.025,5,18),this.darkWoodMat);g.position.set(0,.18+s+.28,l/2+.01),e.add(g);const v=new D(new Ut(.095,.095,.02,18),this.windowMat);v.rotation.x=Math.PI/2,v.position.set(0,.18+s+.28,l/2),e.add(v);const p=new rn(this.windowGlowMat);p.scale.setScalar(.5),p.position.set(0,.18+s+.28,l/2+.12),e.add(p),this.addArchedDoor(e,.22,.18,i/2+.03,0,.37,.61),this.addWindow(e,-.48,.68,i/2+.03,0,.26,.28),this.addWindow(e,n/2+.02,.68,-.12,Math.PI/2,.24,.26);const m=this.addBox(e,.72,.05,.42,this.darkWoodMat,.22,.88,i/2+.22);m.rotation.x=-.36;const x=new D(new Ut(.018,.018,.36,4),this.darkWoodMat);x.position.set(-.1,.7,i/2+.18),x.rotation.x=.5,e.add(x);const y=x.clone();y.position.x=.54,e.add(y),this.addWallLantern(e,-.16,.67,i/2+.04,0);const _=this.addChimney(e,.38,.18+s+.42,-.25,.5);this.addSmoke(e,_.top);const E=new D(new Ut(.13,.15,.24,9),this.woodMat);E.position.set(n/2+.26,.14,.4),E.castShadow=!0,e.add(E);for(let T=0;T<3;T++){const C=new D(new Ut(.035,.035,.35,5),this.woodMat);C.rotation.z=Math.PI/2,C.position.set(-n/2-.18,.04+T*.065,.3+T%2*.06),C.castShadow=!0,e.add(C)}return e.traverse(T=>{T.isMesh&&Ue(T,!0,!0)}),{group:e,smokeOrigins:1}}buildRoundHouse(t){const e=new et;e.position.set(t.x,qt(t.x,t.z)-.02,t.z),e.rotation.y=t.rotation;const n=new D(new Ut(.84,.9,.46,12),this.stoneMat);n.position.y=.23,Ue(n),e.add(n);const i=new D(new $e(.84,.035,6,18),this.stoneDarkMat);i.rotation.x=Math.PI/2,i.position.y=.45,e.add(i);const s=new D(new Ut(.73,.77,.72,12),this.plasterWarmMat);s.position.y=.83,Ue(s),e.add(s);const r=new D(new $e(.75,.025,5,20),this.darkWoodMat);r.rotation.x=Math.PI/2,r.position.y=1.1,e.add(r);const a=new D(new Oe(1.08,.98,12,1),this.roofRound);a.position.y=1.19+.49,Ue(a),e.add(a);const l=new D(new $e(1.02,.045,6,22),this.darkWoodMat);l.rotation.x=Math.PI/2,l.position.y=1.2,e.add(l);const c=new D(new he(.075,8,6),this.brassMat);c.position.y=1.7,e.add(c);const u=.15,h=this.addArchedDoor(e,Math.sin(u)*.77,.46,Math.cos(u)*.77,u,.4,.62);h.position.y=.46,this.addRoundWindow(e,u-1.55,.74,.95,.135),this.addRoundWindow(e,u+1.55,.74,.98,.135),this.addRoundWindow(e,u+3,.74,.82,.11),this.addWallLantern(e,-.43,.7,.63,.35);const d=this.addBox(e,.72,.05,.42,this.darkWoodMat,.1,1.17,.81);d.rotation.x=-.22;const f=this.addChimney(e,-.48,2,-.36,.4);this.addSmoke(e,f.top);const g=new D(new Ut(.14,.17,.18,8),this.woodMat);return g.position.set(.82,.09,.45),g.castShadow=!0,e.add(g),e.traverse(v=>{v.isMesh&&Ue(v,!0,!0)}),{group:e,smokeOrigins:1}}buildTower(t){const e=new et;e.position.set(t.x,qt(t.x,t.z)-.02,t.z),e.rotation.y=t.rotation;const n=new D(new Ut(.68,.74,.22,12),this.stoneMat);n.position.y=.11,Ue(n),e.add(n);const i=new D(new Ut(.54,.64,1.72,12),this.stoneMat);i.position.y=1.05,Ue(i),e.add(i);for(let x=0;x<4;x++){const y=new D(new $e(.6-x*.015,.018,4,18),this.stoneDarkMat);y.rotation.x=Math.PI/2,y.position.y=.35+x*.38,y.scale.z=.9,e.add(y)}const s=new D(new Ut(.81,.81,.07,12),this.woodMat);s.position.y=1.52,Ue(s),e.add(s);for(let x=0;x<11;x++){const y=x/11*we,_=new D(new Ut(.018,.022,.31,4),this.darkWoodMat);_.position.set(Math.sin(y)*.77,1.72,Math.cos(y)*.77),e.add(_)}const r=new D(new $e(.77,.018,4,28),this.darkWoodMat);r.rotation.x=Math.PI/2,r.position.y=1.87,e.add(r);const a=new D(new Ut(.53,.54,.36,12),this.plasterWarmMat);a.position.y=1.92,e.add(a);const l=new D(new Oe(.78,.8,12,1),this.roofTower);l.position.y=2.1+.4,Ue(l),e.add(l);const c=new D(new $e(.72,.033,5,20),this.ironMat);c.rotation.x=Math.PI/2,c.position.y=2.12,e.add(c);const u=new D(new Ut(.012,.012,.55,4),this.ironMat);u.position.y=2.92,e.add(u);const h=new et;h.position.y=3.14;const d=new D(new _e(.32,.02,.02),this.ironMat);h.add(d);const f=new D(new Oe(.05,.12,4),this.ironMat);f.rotation.z=-Math.PI/2,f.position.x=.2,h.add(f);const g=new D(new _e(.08,.09,.01),this.ironMat);g.position.x=-.16,h.add(g),e.add(h),this.vane=h,this.addArchedDoor(e,0,.2,.64,0,.34,.55),this.addWindow(e,0,1,.61,0,.24,.28),this.addWindow(e,.58,1.3,0,Math.PI/2,.18,.22),this.addWindow(e,0,1.92,.55,0,.2,.2);const v=new bt({color:"#4c7341",roughness:.95,flatShading:!0});for(let x=0;x<12;x++){const y=this.random()*Mt,_=.34+this.random()*1,E=new D(new Xi(.05+this.random()*.035,0),v);E.scale.y=.6,E.position.set(Math.sin(y)*.64,_,Math.cos(y)*.64),E.rotation.set(this.random(),this.random(),this.random()),e.add(E)}const p=new et;p.position.set(.35,1.6,.46),p.rotation.y=-.8;const m=new D(new Ut(.035,.05,.38,8),this.brassMat);m.rotation.x=Math.PI/2.4,m.position.y=.2,p.add(m);for(let x=0;x<3;x++){const y=new D(new Ut(.008,.008,.24,4),this.darkWoodMat);y.position.set(Math.cos(x/3*Mt)*.08,.1,Math.sin(x/3*Mt)*.08),y.rotation.z=Math.cos(x/3*Mt)*.35,y.rotation.x=Math.sin(x/3*Mt)*.35,p.add(y)}return e.add(p),this.addWallLantern(e,-.33,.66,.45,.55),e.traverse(x=>{x.isMesh&&Ue(x,!0,!0)}),{group:e,smokeOrigins:0}}createHouse(t){let e;t.type==="cottage"?e=this.buildCottage(t):t.type==="round"?e=this.buildRoundHouse(t):e=this.buildTower(t);const n=e.group;this.group.add(n);const i=new me({color:"#ffd99a",transparent:!0,opacity:0,depthWrite:!1,blending:Te,side:oe}),s=new D(new fi(.78,1.04,44),i);s.rotation.x=-Math.PI/2,s.position.set(t.x,qt(t.x,t.z)+.055,t.z),s.userData.ignoreRay=!0,this.group.add(s);const r=new D(new _e(2.35,3.5,2.35),new me({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));r.position.y=1.68,r.userData.houseId=t.id,n.add(r),this.interactiveMeshes.push(r),n.traverse(l=>{l.isSprite&&(l.raycast=()=>{})});const a={...t,group:n,halo:s,haloMaterial:i,hitMesh:r,hover:0};return this.houses.push(a),this.housesById[t.id]=a,a}buildHouses(){for(const t of bd)this.createHouse({...t,interiorId:t.id,added:!1})}buildHouseGhosts(){this.houseGhostMat=new me({color:"#9ce59a",transparent:!0,opacity:.3,depthWrite:!1,side:oe}),this.houseGhostRingMat=new me({color:"#9ce59a",transparent:!0,opacity:.7,depthWrite:!1,side:oe}),this.houseGhosts={};const t={cottage:[{geo:new _e(1.75,1.05,1.45),y:.56},{geo:new Oe(1.32,.74,4),y:1.45,ry:Math.PI/4}],round:[{geo:new Ut(.86,.92,1,12),y:.52},{geo:new Oe(1.1,.95,12),y:1.5}],tower:[{geo:new Ut(.58,.68,1.7,10),y:.87},{geo:new Oe(.82,.72,10),y:2.08}]};for(const e of el){const n=new et;for(const s of t[e]){const r=new D(s.geo,this.houseGhostMat);r.position.y=s.y,s.ry&&(r.rotation.y=s.ry),n.add(r)}const i=new D(new fi(1.12,1.3,44),this.houseGhostRingMat);i.rotation.x=-Math.PI/2,i.position.y=.035,n.add(i),n.visible=!1,this.group.add(n),this.houseGhosts[e]=n}}getNextHouseType(){return el[this.houseTypeCursor%el.length]}canPlaceHouse(t,e){if(Math.hypot(t,e)>Me.radius-1.05)return!1;let n=qt(t,e),i=n;for(let s=0;s<8;s++){const r=s/8*we,a=qt(t+Math.cos(r)*.85,e+Math.sin(r)*.85);a<n&&(n=a),a>i&&(i=a)}if(i-n>.36||Math.hypot(t-Lt.x,e-Lt.z)<Lt.radius+1||Pi(t,e).dist<1.5)return!1;for(const s of this.houses)if(Math.hypot(t-s.x,e-s.z)<2.15)return!1;return!(Math.hypot(t-js.x,e-js.z)<1.7||Math.hypot(t-Hi.x,e-Hi.z)<2.5||Math.hypot(t-Xn.x,e-Xn.z)<1.5||Math.hypot(t-ze.x,e-ze.z)<2.3||this.dock&&Math.hypot(t-this.dock.position.x,e-this.dock.position.z)<2.1||gu(t,e,Yi.main)<.7||gu(t,e,Yi.tower)<.7)}showHouseGhost(t,e,n,i){this.hideHouseGhost();const s=this.houseGhosts[t]||this.houseGhosts.cottage;if(!s)return;s.visible=!0,s.position.set(e,qt(e,n)+.005,n);const r=i?"#a8e6a0":"#e79a8a";this.houseGhostMat.color.set(r),this.houseGhostMat.opacity=i?.3:.2,this.houseGhostRingMat.color.set(r)}hideHouseGhost(){if(this.houseGhosts)for(const t of Object.values(this.houseGhosts))t.visible=!1}addHouse(t,e){if(this.addedHouseCount>=this.houseCap)return{ok:!1,reason:"cap"};if(!this.canPlaceHouse(t,e))return{ok:!1,reason:"invalid"};const n=this.getNextHouseType();this.houseTypeCursor++;const i=++this.houseSerial,s=u2[n],r=(i-1)%s.length,a=i>s.length?` ${Math.floor((i-1)/s.length)+1}`:"",l=d2[n],c={id:`added-${n}-${i}`,name:s[r]+a,subtitle:l[(i-1)%l.length],x:t,z:e,rotation:0,type:n,added:!0,interiorId:n==="cottage"?"hazel":n==="round"?"round":"tower"},u=this.createHouse(c);return this.addedHouseCount++,{ok:!0,house:u}}removeHouse(t){const e=this.housesById[t];if(!e)return null;this.group.remove(e.group),this.group.remove(e.halo),e.halo.geometry.dispose(),e.haloMaterial.dispose(),e.group.traverse(s=>{s.isMesh&&s.geometry&&s.geometry.dispose()});const n=this.interactiveMeshes.indexOf(e.hitMesh);n>=0&&this.interactiveMeshes.splice(n,1);const i=this.houses.indexOf(e);return i>=0&&this.houses.splice(i,1),delete this.housesById[t],this.hoveredHouse===t&&(this.hoveredHouse=null),e.added&&(this.addedHouseCount=Math.max(0,this.addedHouseCount-1)),this.smokePuffs=this.smokePuffs.filter(s=>{let r=s;for(;r;){if(r===e.group)return!1;r=r.parent}return!0}),e}resetHouses(){for(const t of[...this.houses])this.removeHouse(t.id);this.addedHouseCount=0,this.houseSerial=0,this.houseTypeCursor=0,this.buildHouses()}buildPaths(){const t=[],e=n=>{for(let i=0;i<n.length-1;i++){const s=n[i],r=n[i+1],a=r.x-s.x,l=r.z-s.z,c=Math.hypot(a,l),u=Math.max(2,Math.round(c/.34));for(let h=0;h<u;h++){const d=h/u,f=s.x+a*d+(this.random()-.5)*.16,g=s.z+l*d+(this.random()-.5)*.16,v=qt(f,g)+.018,p=new Ai(.14+this.random()*.08,0);p.scale(1.15,.22,.85+this.random()*.3),p.rotateY(this.random()*Mt),p.translate(f,v,g);const m=new Z("#a39a88").offsetHSL(0,0,(this.random()-.5)*.12),x=[];for(let y=0;y<p.attributes.position.count;y++)x.push(m.r,m.g,m.b);p.setAttribute("color",new Dt(x,3)),t.push(p)}}};if(e(Yi.main),e(Yi.tower),t.length){const n=Ke(t,!1);t.forEach(r=>r.dispose());const i=new bt({vertexColors:!0,roughness:1,flatShading:!0}),s=new D(n,i);s.receiveShadow=!0,s.castShadow=!0,s.name="stepping-stones",this.group.add(s)}}buildDock(){const t=new S(Lt.x-ei.x,0,Lt.z-ei.z).normalize(),e=new et,n=Math.atan2(t.x,t.z),i=Lt.x-t.x*2.1,s=Lt.z-t.z*2.1;e.position.set(i,Lt.waterY+.22,s),e.rotation.y=n,this.group.add(e);for(let h=0;h<9;h++){const d=this.addBox(e,.95,.045,.18,h%2?this.woodMat:this.darkWoodMat,0,.02,-.8+h*.2);d.castShadow=!0}this.addBox(e,1.02,.05,.08,this.darkWoodMat,0,.05,-.86);for(const h of[-.8,.82])for(const d of[-.42,.42]){const f=new D(new Ut(.045,.05,.8,6),this.darkWoodMat);f.position.set(d,-.4,h),f.castShadow=!0,e.add(f)}const r=this.makeLampPost(.82,"square");r.position.set(.38,.02,.82),r.rotation.y=-.35,e.add(r);const a=new et;a.position.set(1.15,-.2,.3),a.rotation.y=.2;const l=new D(new ea(.17,.42,4,8),this.woodMat);l.rotation.z=Math.PI/2,l.scale.set(1,.62,.55),l.castShadow=!0,a.add(l);const c=new D(new sn(.22,12),this.waterDarkMat);c.rotation.x=-Math.PI/2,c.scale.y=.5,c.position.y=.08,a.add(c);for(const h of[-.15,.15]){const d=new D(new _e(.07,.02,.24),this.darkWoodMat);d.position.set(h,.11,0),a.add(d)}const u=new D(new Ut(.012,.012,.6,4),this.darkWoodMat);u.position.set(.12,.13,.1),u.rotation.z=.3,u.rotation.x=.2,a.add(u),e.add(a),this.boat=a,this.dock=e}buildWell(){const t=new et,e=js.x,n=js.z;t.position.set(e,qt(e,n)-.02,n),this.group.add(t);for(let h=0;h<12;h++){const d=h/12*Mt,f=new D(new _e(.27,.34,.18),h%2?this.stoneMat:this.stoneDarkMat);f.position.set(Math.cos(d)*.46,.2,Math.sin(d)*.46),f.rotation.y=-d,f.rotation.z=(this.random()-.5)*.08,f.castShadow=!0,f.receiveShadow=!0,t.add(f)}const i=new D(new sn(.38,16),this.waterDarkMat);i.rotation.x=-Math.PI/2,i.position.y=.26,t.add(i);const s=new D(new $e(.46,.06,6,18),this.stoneMat);s.rotation.x=Math.PI/2,s.position.y=.38,t.add(s);for(const h of[-1,1]){const d=new D(new Ut(.045,.055,1,6),this.darkWoodMat);d.position.set(h*.5,.75,0),d.castShadow=!0,t.add(d)}const r=new D(new Ut(.035,.035,1.1,6),this.woodMat);r.rotation.z=Math.PI/2,r.position.y=1.16,t.add(r);const a=new D(new _e(.75,.045,.9),this.roofCottage);a.position.set(-.2,1.38,0),a.rotation.z=.5,t.add(a);const l=new D(new _e(.75,.045,.9),this.roofCottage);l.position.set(.2,1.38,0),l.rotation.z=-.5,t.add(l);const c=new D(new Ut(.008,.008,.62,4),this.darkWoodMat);c.position.set(0,.85,0),t.add(c);const u=new D(new Ut(.08,.065,.13,8),this.woodMat);u.position.set(0,.52,0),t.add(u),this.addWallLantern(t,.62,.62,.2,.3);for(let h=0;h<3;h++){const d=new D(new he(.035,5,4),this.greenMat);d.position.set(.4+h*.06,.02,.42-h*.08),t.add(d)}}buildWindmill(){const t=new et,e=qt(Hi.x,Hi.z);t.position.set(Hi.x,e-.02,Hi.z),t.rotation.y=.6,this.group.add(t);const n=new D(new Ut(.42,.56,1.3,10),this.stoneMat);n.position.y=.65,Ue(n),t.add(n);const i=new D(new Ut(.34,.42,.8,10),this.plasterWarmMat);i.position.y=1.65,Ue(i),t.add(i);const s=new D(new Oe(.48,.55,10),this.roofTower);s.position.y=2.3,Ue(s),t.add(s),this.addArchedDoor(t,0,.1,.55,0,.28,.52),this.addWindow(t,0,1.7,.34,0,.2,.2),this.addWallLantern(t,-.33,.75,.35,.4);const r=new et;r.position.set(0,2.05,.48),t.add(r);const a=new D(new Ut(.07,.07,.2,6),this.ironMat);a.rotation.x=Math.PI/2,r.add(a);for(let l=0;l<4;l++){const c=new et;c.rotation.z=l/4*Mt;const u=new D(new _e(.045,1.05,.035),this.darkWoodMat);u.position.y=.55,c.add(u);const h=new D(new _e(.3,.82,.012),this.plasterMat);h.position.set(.18,.58,.01),Ue(h,!0,!1),c.add(h),r.add(c)}this.windmillBlades=r,this.windmillWindAdd=0}makeLantern(t,e,n=1){const i=this.makeLampPost(n,this.random()>.5?"hex":"square");return i.position.set(t,qt(t,e),e),i.rotation.y=(this.random()-.5)*.7,this.group.add(i),i}buildPathLanterns(){const t=[[.05,2.95],[-2.5,4.55],[1.7,3.7],[1.15,4.45]];for(const[e,n]of t)this.makeLantern(e,n,.95+this.random()*.2)}buildFencesAndGarden(){const t=(n,i,s,r)=>{const a=s-n,l=r-i,c=Math.hypot(a,l),u=Math.max(2,Math.round(c/.38));for(let h=0;h<=u;h++){const d=h/u,f=n+a*d,g=i+l*d,v=new D(new _e(.04,.34,.04),this.woodMat);if(v.position.set(f,qt(f,g)+.17,g),v.rotation.y=Math.atan2(a,l),v.castShadow=!0,this.group.add(v),h<u){const p=new D(new _e(.035,.035,c/u),this.woodMat);p.position.set(f+a/u/2,qt(f,g)+.22,g+l/u/2),p.rotation.y=Math.atan2(a,l),p.rotation.x=Math.atan2(qt(s,r)-qt(n,i),c),p.castShadow=!0,this.group.add(p)}}};t(0,4.45,1,4.45),t(1,4.45,1,5.18),t(0,4.45,0,5.18),t(0,5.18,1,5.18);const e=3;for(let n=0;n<e;n++)for(let i=0;i<4;i++){const s=.22+i*.18,r=4.62+n*.16,a=new D(new Xi(.055,0),this.greenMat);a.position.set(s,qt(s,r)+.05,r),a.scale.set(1,.8,1),this.group.add(a)}for(let n=0;n<3;n++){const i=new et,s=1.15,r=4.6+n*.22;i.position.set(s,qt(s,r),r);const a=new D(new Ut(.012,.016,.55,4),this.greenMat);a.position.y=.275,i.add(a);const l=new D(new he(.075,7,5),new bt({color:"#e8b845",roughness:.9}));l.scale.z=.35,l.position.y=.58,i.add(l),this.group.add(i)}}buildProps(){const t=new et,e=-4.3,n=4.2;t.position.set(e,qt(e,n),n),t.rotation.y=.35,this.addBox(t,.75,.05,.25,this.woodMat,0,.25,0),this.addBox(t,.75,.22,.035,this.woodMat,0,.42,-.11);for(const m of[-.3,.3])this.addBox(t,.04,.25,.2,this.darkWoodMat,m,.12,0);this.group.add(t);const i=new D(new Ut(.16,.19,.32,10),this.woodMat);i.position.set(-.55,qt(-.55,4.55)+.16,4.55),i.castShadow=!0,this.group.add(i),this.addBox(this.group,.24,.22,.24,this.woodMat,.05,qt(.05,4.75)+.11,4.75,.4);const s=new et,r=2.05,a=1.45;s.position.set(r,qt(r,a),a),s.rotation.y=-.55;const l=new D(new Ut(.028,.038,.65,5),this.darkWoodMat);l.position.y=.32,s.add(l);const c=new D(new _e(.36,.16,.03),this.woodMat);c.position.set(.12,.57,0),s.add(c);const u=new D(new Oe(.055,.11,3),this.darkWoodMat);u.rotation.z=-Math.PI/2,u.position.set(.32,.57,.021),s.add(u),this.group.add(s);const h=new et,d=3.85,f=-1.25;h.position.set(d,qt(d,f),f);const g=new D(new Ut(.025,.04,.9,5),this.darkWoodMat);g.position.y=.45,h.add(g),this.addBox(h,.22,.2,.2,this.woodMat,0,.98,0);const v=new D(new sn(.04,10),this.darkWoodMat);v.position.set(0,1,.101),h.add(v);const p=new D(new Oe(.19,.14,4),this.roofCottage);p.position.y=1.16,p.rotation.y=Math.PI/4,h.add(p),this.group.add(h);for(let m=0;m<5;m++){const x=new D(new Ut(.045,.045,.38,5),this.woodMat);x.rotation.z=Math.PI/2,x.position.set(-1.55,qt(-1.55,1.4)+.06+m%2*.08,1.35+Math.floor(m/2)*.1),x.castShadow=!0,this.group.add(x)}}buildNightLights(){this.villageLight=new On("#ffb96a",0,9,2),this.villageLight.position.set(ei.x,2.2,ei.z+1.8),this.group.add(this.villageLight),this.dockLight=new On("#ffc37a",0,4.2,2),this.dockLight.position.set(this.dock.position.x,this.dock.position.y+1.1,this.dock.position.z),this.group.add(this.dockLight)}setHoveredHouse(t){this.hoveredHouse!==t&&(this.hoveredHouse=t)}update(t,e,{wind:n=1,night:i=0,snow:s=0}={}){for(const r of this.houses){const a=this.hoveredHouse===r.id?1:0;r.hover+=(a-r.hover)*Math.min(1,t*9),r.haloMaterial.opacity=r.hover*(.28+Math.sin(e*3)*.06),r.halo.scale.setScalar(1+r.hover*.04+Math.sin(e*2+r.hover)*.005)}this.windowMat.emissiveIntensity=.12+i*2.4,this.windowGlassMat.emissiveIntensity=.42+i*1.5,this.windowGlassMat.emissive.setRGB(1-i*.02,.94-i*.16,.84-i*.33),this.windowGlassMat.color.setRGB(1-i*.34,1-i*.3,1-i*.2),this.lampMat.emissiveIntensity=.1+i*2.6,this.lampGlassMat.emissiveIntensity=.18+i*2.1,this.windowGlowMat.opacity=i*.44,this.lanternGlowMat.opacity=i*.5,this.villageLight.intensity=i*4.2,this.dockLight.intensity=i*1.8;for(const r of this.roofSnowUniforms)r.value=s;for(const r of this.smokePuffs){const a=r.userData;a.t+=t*a.speed,a.t>1&&(a.t-=1);const l=a.t;r.position.set(Math.sin(e*.6+a.phase)*.1+l*l*n*.22,l*1.05,Math.cos(e*.5+a.phase)*.06),r.scale.setScalar(.12+l*.42);const c=Math.sin(Math.PI*ae(l*1.4,0,1));r.material.opacity=c*.3,r.material.rotation=l*.5+a.phase}this.windmillBlades&&(this.windmillBlades.rotation.z+=t*(.5+n*.75)),this.vane&&(this.vane.rotation.y=Math.sin(e*.15)*.8+.4),this.boat&&(this.boat.position.y=-.2+Math.sin(e*.9)*.018,this.boat.rotation.z=Math.sin(e*.8+1)*.025,this.boat.rotation.x=Math.cos(e*.7)*.014)}getHouse(t){return this.housesById[t]}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}function vu(o,t){const e=new Float32Array(o.attributes.position.count*3);for(let n=0;n<o.attributes.position.count;n++)e[n*3]=t.r,e[n*3+1]=t.g,e[n*3+2]=t.b;return o.setAttribute("color",new ge(e,3)),o}class p2{constructor({lowPower:t=!1}={}){this.group=new et,this.group.name="clouds",this.lowPower=t,this.clouds=[],this.raycastMeshes=[],this.random=Ee(8771),this.material=new bt({vertexColors:!0,roughness:.96,metalness:0,flatShading:!1,emissive:new Z("#e7eef1"),emissiveIntensity:.38}),this.buildClouds()}makeCloudGeometry(t,e){const n=Ee(e),i=[],s=this.lowPower?5:7+Math.floor(n()*3),r=new Z("#ffffff"),a=new Z("#e2e9ed");for(let c=0;c<s;c++){const u=n()*Mt,h=c===0?0:Math.sqrt(n())*1.65,d=(.75+n()*.7)*(c===0?1.2:1),f=Math.cos(u)*h,g=Math.sin(u)*h*.65,v=(c===0?.15:n()*.55)+.2,p=new Xi(d,1);p.scale(1.15,.74,.95),p.translate(f,v,g);const m=ae((v+d*.5)/1.4,0,1),x=a.clone().lerp(r,Le(0,.95,m));x.offsetHSL(0,0,(n()-.5)*.02),vu(p,x),i.push(p)}for(let c=0;c<(this.lowPower?1:2);c++){const u=.5+n()*.35,h=new Xi(u,1);h.scale(1.1,.7,.9),h.translate((n()-.5)*2.1,.75+n()*.25,(n()-.5)*.8),vu(h,new Z("#fbfdff")),i.push(h)}const l=Ke(i,!1);return i.forEach(c=>c.dispose()),l.scale(t,t,t),l}createCloud(t,e,n,i,s,r,a){const l=new et,c=this.makeCloudGeometry(i,s),u=new D(c,this.material);return u.castShadow=!0,u.receiveShadow=!1,l.add(u),l.position.set(t,e,n),l.userData={baseY:e,initialX:t,initialZ:n,phase:this.random()*Mt,driftX:r,driftZ:a,dragging:!1,seed:s,nudge:0},u.userData.cloud=l,this.raycastMeshes.push(u),this.group.add(l),this.clouds.push(l),l}buildClouds(){[{x:2,y:8.8,z:-31,s:1.25,dx:.15,dz:-.06},{x:-17,y:7.6,z:-30,s:1.1,dx:.09,dz:.12},{x:17,y:8.2,z:-30,s:1,dx:-.08,dz:.14},{x:-30,y:4.6,z:-6,s:.9,dx:-.12,dz:-.07},{x:32,y:6.2,z:-8,s:.9,dx:.11,dz:.06},{x:9,y:14.5,z:18,s:.75,dx:.055,dz:-.1},{x:-10,y:15.8,z:22,s:.7,dx:-.07,dz:.09},{x:25,y:12.2,z:-25,s:.8,dx:.12,dz:.035}].forEach((e,n)=>{this.createCloud(e.x,e.y,e.z,e.s,300+n*73,e.dx,e.dz)})}setDragging(t,e){t.userData.dragging=e}nudge(t){t.userData.nudge=1}reset(){for(const t of this.clouds)t.position.set(t.userData.initialX,t.userData.baseY,t.userData.initialZ),t.userData.dragging=!1,t.userData.nudge=0}update(t,e,n){const i=n?n.wind:.4,s=n?n.cloud:.05,r=n?n.night:0,a=n?n.time:15,l=Le(15.8,17.6,a)*(1-Le(18.7,20.2,a)),c=new Z("#ffffff").lerp(new Z("#c3cbd1"),ae(s*.7,0,.7)).lerp(new Z("#ffd7b0"),l*.26).lerp(new Z("#7086a6"),r*.62).multiplyScalar(1-r*.7);this.material.color.copy(c),this.material.emissive.set("#dfe9ec").lerp(new Z("#44506a"),r),this.material.emissiveIntensity=.3*(1-r*.9)+(n?n.flash*.5:0);for(const u of this.clouds){const h=u.userData;h.dragging||(u.position.x+=h.driftX*t*(.55+i*1.1),u.position.z+=h.driftZ*t*(.55+i*1.1),Math.hypot(u.position.x,u.position.z)>27&&(h.driftX*=-1,h.driftZ*=-1),h.nudge=Math.max(0,h.nudge-t*2.2));const d=Math.sin(e*.22+h.phase)*.22+Math.sin(e*.53+h.phase*1.7)*.08;u.position.y=h.baseY+d+h.nudge*.18}}}const cs=[{id:"acorn",name:"Golden Acorn",clue:"The old oak keeps a secret in its roots.",found:"The Golden Acorn hums with autumn warmth.",color:"#f1c45c",icon:"acorn"},{id:"star",name:"Star Shard",clue:"A splinter of sky rests on a wandering stone.",found:"The Star Shard is cold, and faintly singing.",color:"#9edcff",icon:"star"},{id:"moonstone",name:"Moonstone",clue:"Look where the water leaps and never lands.",found:"The Moonstone glows like a swallowed moon.",color:"#a9c9ff",icon:"moon"},{id:"bell",name:"Brass Bell",clue:"A little bell is tied near the old pier.",found:"The Brass Bell rings, though nothing touched it.",color:"#e6b764",icon:"bell"},{id:"mushroom",name:"Dream Mushroom",clue:"It glows where the grove grows quiet.",found:"The Dream Mushroom smells of rain and honey.",color:"#c69cf0",icon:"mushroom"}];function m2(o,t=1){const e=new mn({map:ra(),color:o,transparent:!0,opacity:.55,depthWrite:!1,blending:Te}),n=new rn(e);return n.scale.setScalar(t),n}class g2{constructor({scene:t,island:e,onCollect:n,onAllFound:i}={}){this.group=new et,this.group.name="collectibles",t.add(this.group),this.scene=t,this.island=e,this.items=[],this.byId={},this.raycastMeshes=[],this.hovered=null,this.foundCount=0,this.onCollect=n,this.onAllFound=i,this.random=Ee(717171),this.build()}getData(){return cs}addItem(t,e,n,i){e.position.copy(n),i.add(e);const s=m2(t.color,1.15);e.add(s);const r=new D(new he(.5,8,6),new me({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));r.userData.collectibleId=t.id,e.add(r),this.raycastMeshes.push(r);const a={...t,group:e,halo:s,hit:r,basePos:n.clone(),baseParent:i,found:!1,collecting:-1,hover:0,spin:this.random()*Mt,bobPhase:this.random()*Mt,worldPosition:new S};this.items.push(a),this.byId[t.id]=a}build(){this.buildAcorn(),this.buildStar(),this.buildMoonstone(),this.buildBell(),this.buildMushroom()}buildAcorn(){const t=new et,e=new bt({color:"#e9b955",emissive:new Z("#b47922"),emissiveIntensity:.55,roughness:.3,metalness:.45}),n=new bt({color:"#b27a3b",roughness:.55,metalness:.2}),i=new D(new he(.15,12,10),e);i.scale.set(1,1.18,1),i.position.y=.17,t.add(i);const s=new D(new he(.165,12,6,0,Mt,0,Math.PI*.55),n);s.position.y=.24,t.add(s);const r=new D(new Ut(.02,.025,.11,5),n);r.position.y=.37,t.add(r),t.traverse(u=>{u.isMesh&&(u.castShadow=!0)});const a=Xn.x+1.25,l=Xn.z+.75,c=new S(a,qt(a,l)+.12,l);this.addItem(cs[0],t,c,this.group)}buildStar(){const t=new et,e=new bt({color:"#c7efff",emissive:new Z("#67bde0"),emissiveIntensity:1.35,roughness:.15,metalness:.2,flatShading:!0}),n=new D(new ys(.18,0),e);n.scale.set(.72,1.5,.72),t.add(n);const i=new D(new ys(.1,0),new me({color:"#e9fbff",transparent:!0,opacity:.9}));i.scale.set(.6,1.3,.6),t.add(i);const s=this.island.getRelicParent(),r=new S(.78,1.28,.52);this.addItem(cs[1],t,r,s)}buildMoonstone(){const t=new et,e=new bt({color:"#b7d5ff",emissive:new Z("#5c88de"),emissiveIntensity:.9,roughness:.12,metalness:.15,transparent:!0,opacity:.92}),n=new D(new ys(.17,1),e);n.scale.set(1,1.25,1),t.add(n);const i=-.581,s=Ye.x,r=ze.x-Ye.x*1.25+i*1.1,a=ze.z-Ye.z*1.25+s*1.1,l=new S(r,qt(r,a)+.36,a);this.addItem(cs[2],t,l,this.group)}buildBell(){const t=new et,e=new bt({color:"#dca85a",emissive:new Z("#8a571f"),emissiveIntensity:.5,roughness:.28,metalness:.75}),n=new D(new Ut(.075,.14,.2,12,1,!0),e);n.position.y=.18,t.add(n);const i=new D(new he(.075,10,6,0,Mt,0,Math.PI/2),e);i.position.y=.28,t.add(i);const s=new D(new he(.032,6,5),e);s.position.y=.09,t.add(s);const r=new D(new $e(.035,.012,5,12),e);r.position.y=.36,t.add(r),t.traverse(d=>{d.isMesh&&(d.castShadow=!0)});const a=new ht(ei.x-Lt.x,ei.z-Lt.z).normalize(),l=new ht(-a.y,a.x),c=Lt.x+a.x*2.02+l.x*.85,u=Lt.z+a.y*2.02+l.y*.85,h=new S(c,Lt.waterY+.28,u);this.addItem(cs[3],t,h,this.group)}buildMushroom(){const t=new et,e=new bt({color:"#efe4f7",roughness:.85}),n=new bt({color:"#b78ae8",emissive:new Z("#6e3fa9"),emissiveIntensity:.85,roughness:.6}),i=new D(new Ut(.055,.08,.25,7),e);i.position.y=.12,t.add(i);const s=new D(new he(.22,12,7,0,Mt,0,Math.PI/2),n);s.position.y=.25,s.scale.y=.65,t.add(s);const r=new me({color:"#efe2ff"});for(let u=0;u<4;u++){const h=u/4*Mt+.3,d=new D(new he(.03,5,4),r);d.position.set(Math.cos(h)*.12,.28,Math.sin(h)*.12),t.add(d)}t.traverse(u=>{u.isMesh&&(u.castShadow=!0)});const a=Gn.x-.4,l=Gn.z-.85,c=new S(a,qt(a,l)+.15,l);this.addItem(cs[4],t,c,this.group)}setHovered(t){this.hovered=t}collect(t){const e=this.byId[t];return!e||e.found||e.collecting>=0?null:(e.collecting=0,e.found=!0,e.collectingPos=new S,e.group.getWorldPosition(e.collectingPos),this.foundCount++,this.onCollect&&this.onCollect(e,e.collectingPos.clone()),this.foundCount===cs.length&&this.onAllFound&&this.onAllFound(),e)}reset(){this.foundCount=0;for(const t of this.items){t.found=!1,t.collecting=-1,t.group.visible=!0,t.group.scale.setScalar(1),t.group.position.copy(t.basePos);const e=t.baseParent||this.group;t.group.parent!==e&&e.add(t.group),t.halo.material.opacity=.55}}update(t,e,n){const i=n?n.night:0;for(const s of this.items){if(s.collecting>=0){s.collecting+=t/.55;const u=ae(s.collecting,0,1),h=1-sa(u);s.group.scale.setScalar(Math.max(.001,h)),s.group.rotation.y+=t*10,s.halo.material.opacity=(1-u)*.95,u>=1&&(s.collecting=-1,s.group.visible=!1);continue}if(s.found)continue;const r=this.hovered===s.id?1:0;s.hover+=(r-s.hover)*Math.min(1,t*8),s.spin+=t*.55,s.baseParent===this.island.getRelicParent()?s.group.position.set(s.basePos.x,s.basePos.y+Math.sin(e*1.1+s.bobPhase)*.06,s.basePos.z):s.group.position.set(s.basePos.x,s.basePos.y+Math.sin(e*1.2+s.bobPhase)*.07,s.basePos.z),s.group.rotation.y=s.spin,s.group.rotation.z=Math.sin(e*.8+s.bobPhase)*.08;const a=.88+Math.sin(e*2.3+s.bobPhase)*.12,l=(1+s.hover*.2)*a;s.group.scale.setScalar(l),s.halo.material.opacity=(.4+i*.28+s.hover*.25)*a;const c=(1.1+s.hover*.35)*a;s.halo.scale.setScalar(c)}}}const xu=new bt({color:"#565248",roughness:.86,metalness:.04}),_u=new bt({color:"#b7a98d",roughness:.9,metalness:0}),To=new bt({color:"#47453f",roughness:.92,metalness:.03,side:oe}),yu=new bt({color:"#8d836f",roughness:.94,metalness:0,side:oe}),v2=new bt({color:"#c2a566",roughness:.55,metalness:.05}),x2=new bt({color:"#14110e",roughness:.3,metalness:.1});function Mu(o,t){const n=[],i=[];for(let r=0;r<=4;r++){const a=r/4,l=t*Math.sin(Math.PI*(.12+a*.88))*(1-a*.35),c=a*o,u=Math.sin(a*Math.PI)*t*.22;if(n.push(c,u,l,c,u,-l),r<4){const h=r*2;i.push(h,h+1,h+2,h+1,h+3,h+2)}}const s=new ie;return s.setAttribute("position",new Dt(n,3)),s.setIndex(i),s.computeVertexNormals(),s}function wu(o){const t=o,e=[],n=[],i=5;for(let r=0;r<=i;r++){const a=r/i,l=a*.19,c=.055-a*.035,u=-.07+a*.02,h=Math.sin(a*Math.PI)*.012;if(e.push(t*l,h,c,t*l,h,u),r<i){const d=r*2;n.push(d,d+2,d+1,d+1,d+2,d+3)}}const s=new ie;return s.setAttribute("position",new Dt(e,3)),s.setIndex(n),s.computeVertexNormals(),s}function bu(o){const t=o,e=new Float32Array([0,0,.025,t*.2,.008,-.005,t*.3,.014,-.06,0,0,-.045]),n=new ie;return n.setAttribute("position",new ge(e,3)),n.setIndex([0,1,3,1,2,3]),n.computeVertexNormals(),n}function _2(){const o=[],t=[],e=[[-.055,-.01],[0,-.002],[.055,-.01]];for(const[i,s]of e){const r=o.length/3;o.push(-i*.25,.006,-.12,i*.4,.004,-.305,s*2.5,.002,-.2),t.push(r,r+1,r+2)}const n=new ie;return n.setAttribute("position",new Dt(o,3)),n.setIndex(t),n.computeVertexNormals(),n}class y2{constructor(t,{radius:e,height:n,speed:i,centerX:s=0,centerZ:r=0,direction:a=1,scale:l=1}){const c=Ee(t);this.group=new et,this.radius=e+(c()-.5)*2.4,this.height=n+(c()-.5)*1.3,this.speed=i,this.centerX=s,this.centerZ=r,this.direction=a,this.phase=c()*Mt,this.bobPhase=c()*Mt,this.flapPhase=c()*Mt,this.glideBias=.45+c()*.4,this.scale=l*(.9+c()*.35),this.group.scale.setScalar(this.scale);const u=new D(new he(1,9,7),xu);u.scale.set(.052,.054,.19),u.position.z=.005,this.group.add(u),this.body=u;const h=new D(new he(1,8,6),_u);h.scale.set(.04,.034,.142),h.position.set(0,-.028,.012),this.group.add(h);const d=new D(new he(.038,8,6),xu);d.scale.set(1,.94,1.15),d.position.set(0,.016,.155),this.group.add(d);const f=new D(new he(.023,7,5),_u);f.scale.set(1,.7,1.1),f.position.set(0,-.008,.168),this.group.add(f);const g=new D(new Oe(.011,.045,5),v2);g.rotation.x=Math.PI/2,g.position.set(0,.012,.198),this.group.add(g);for(const p of[-1,1]){const m=new D(new he(.0065,5,4),x2);m.position.set(p*.024,.026,.172),this.group.add(m)}const v=new D(_2(),To);v.position.z=.01,this.group.add(v),this.tail=v,this.wings=[];for(const p of[-1,1]){const m=new et;m.position.set(p*.03,.026,.025);const x=new D(wu(p),To);m.add(x);const y=new D(wu(p),To);y.scale.set(.55,1,.5),y.position.set(p*.003,-.003,.002),m.add(y);const _=new et;_.position.set(p*.19,0,0);const E=new D(bu(p),To);_.add(E);const T=new D(bu(p),yu);T.scale.set(.98,-.45,.55),_.add(T);for(let R=0;R<5;R++){const w=new D(Mu(.075+R*.019,.0125-R*.001),To);w.position.set(p*(.035+R*.008),.001+R*.001,-.01-R*.008),w.rotation.y=p*(-.26-R*.09),w.rotation.z=p*(.05-R*.015),_.add(w)}const C=new D(Mu(.1,.02),yu);C.position.set(p*.03,-.006,-.01),C.rotation.y=p*-.5,_.add(C),m.add(_),this.group.add(m),this.wings.push({shoulder:m,wrist:_,side:p})}this.group.traverse(p=>{p.isMesh&&(p.frustumCulled=!1)})}update(t){const e=t*this.speed*this.direction+this.phase,n=this.centerX+Math.cos(e)*this.radius,i=this.centerZ+Math.sin(e)*this.radius,s=this.height+Math.sin(e*2.1+this.bobPhase)*.7;this.group.position.set(n,s,i),this.group.rotation.y=-e*this.direction+(this.direction>0?0:Math.PI);const r=Math.sin(e+.8)*.1;this.group.rotation.z=this.direction*.2+r,this.group.rotation.x=Math.cos(e*2.1+this.bobPhase)*.045;const a=Math.sin(t*.55+this.flapPhase),l=Le(this.glideBias,this.glideBias+.35,a),c=Math.sin(t*8.2+this.flapPhase*3)*.62,u=(1-l)*c-.1-l*.16;for(const{shoulder:h,wrist:d,side:f}of this.wings)h.rotation.z=f>0?u:-u,h.rotation.x=f*Math.sin(t*8.2+this.flapPhase*3+.5)*.1*(1-l),d.rotation.z=f*(u*.45-.08),d.rotation.y=f*(.1+Math.sin(t*2.4+this.flapPhase)*.06);this.tail&&(this.tail.rotation.x=Math.sin(e*2.7)*.08,this.tail.rotation.y=Math.sin(e*1.8+.6)*.1),this.body.rotation.z=-this.group.rotation.z*.22}}class M2{constructor({lowPower:t=!1}={}){this.lowPower=t,this.group=new et,this.group.name="wildlife",this.random=Ee(33221),this.birds=[],this.butterflies=[],this.time=0,this.buildBirds(),this.buildButterflies(),this.buildFireflies(),this.buildPollen()}buildBirds(){this.birdGroup=new et,this.group.add(this.birdGroup);const t=this.lowPower?[{count:4,radius:14,height:8.5,speed:.1,direction:1}]:[{count:5,radius:14.5,height:8.2,speed:.11,direction:1},{count:4,radius:20.5,height:12,speed:.075,direction:-1}];let e=441;for(const n of t)for(let i=0;i<n.count;i++){const s=new y2(e++,{...n,scale:i===0?1.15:.9+this.random()*.25});this.birdGroup.add(s.group),this.birds.push({bird:s,lane:i})}}makeButterfly(t,e){const n=Ee(e),i=new et,s=new bt({color:t,roughness:.7,side:oe,transparent:!0,opacity:.92,emissive:new Z(t),emissiveIntensity:.08}),r=new me({color:"#fff7e4",side:oe,transparent:!0,opacity:.8}),a=[];for(const c of[-1,1]){const u=new et,h=new ti;h.moveTo(0,0),h.bezierCurveTo(.1,.12,.19,.1,.17,-.04),h.bezierCurveTo(.14,-.15,.05,-.15,0,-.07),h.lineTo(0,0);const d=new ms(h,6);d.rotateX(-Math.PI/2),d.scale(c,1,1);const f=new D(d,s);u.add(f);const g=new D(new sn(.018,6),r);g.rotation.x=-Math.PI/2,g.position.set(c*.1,.002,-.015),u.add(g),i.add(u),a.push({pivot:u,side:c})}const l=new D(new ea(.012,.09,3,5),new bt({color:"#3a302c",roughness:.9}));return l.rotation.x=Math.PI/2,i.add(l),i.scale.setScalar(.8+n()*.4),{group:i,wings:a,random:n}}buildButterflies(){this.butterflyGroup=new et,this.group.add(this.butterflyGroup);const t=["#f0a24a","#f4d06b","#e88fa8","#9bc3ec","#f3e8c8","#b898e6","#f2b36e"],e=[{x:-2,z:4.6,r:1.5,base:.5},{x:.6,z:4.9,r:1.1,base:.5},{x:4.9,z:4.9,r:1.4,base:1.2},{x:-4.6,z:.8,r:1.5,base:1.4},{x:-6.1,z:.3,r:1.3,base:1.1},{x:1.2,z:-1,r:1.6,base:1.5},{x:-.4,z:2.9,r:1.2,base:.4}],n=this.lowPower?4:e.length;for(let i=0;i<n;i++){const s=this.makeButterfly(t[i%t.length],800+i*47),r=e[i%e.length],a=s.random()*Mt;s.group.position.set(r.x+Math.cos(a)*r.r*s.random(),qt(r.x,r.z)+r.base,r.z+Math.sin(a)*r.r*s.random()),this.butterflyGroup.add(s.group),this.butterflies.push({...s,zone:r,angle:a,speed:.55+s.random()*.5,radius:r.r*(.4+s.random()*.7),height:r.base+s.random()*1.1,phase:s.random()*Mt,flap:12+s.random()*6})}}buildFireflies(){this.fireflies=[];const t=this.lowPower?70:130,e=new Float32Array(t*3),n=new Float32Array(t*3),i=new Float32Array(t),s=new Float32Array(t),r=["#ffe38a","#ffd06e","#fff2b8","#cdf2b0"],a=new Z;for(let u=0;u<t;u++){let h;const d=this.random();d<.34?h={x:Gn.x+(this.random()-.5)*3.4,z:Gn.z+(this.random()-.5)*3.4}:d<.62?h={x:Lt.x-.4+(this.random()-.5)*3.2,z:Lt.z+(this.random()-.5)*2.8}:d<.82?h={x:Xn.x+(this.random()-.5)*2.8,z:Xn.z+(this.random()-.5)*2.8}:h={x:ei.x+(this.random()-.5)*4.2,z:ei.z+(this.random()-.5)*3.4};const f=qt(h.x,h.z)+.35+this.random()*1.9;e[u*3]=h.x,e[u*3+1]=f,e[u*3+2]=h.z,a.set(r[Math.floor(this.random()*r.length)]),n[u*3]=a.r,n[u*3+1]=a.g,n[u*3+2]=a.b,i[u]=.045+this.random()*.055,s[u]=this.random()*Mt}const l=new ie;l.setAttribute("position",new ge(e,3)),l.setAttribute("aColor",new ge(n,3)),l.setAttribute("aSize",new ge(i,1)),l.setAttribute("aPhase",new ge(s,1)),l.boundingSphere=new di(new S(0,2,0),14),this.fireflyMaterial=new an({uniforms:{uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Te,toneMapped:!1});const c=new Qi(l,this.fireflyMaterial);c.frustumCulled=!1,c.renderOrder=4,this.fireflyPoints=c,this.group.add(c)}buildPollen(){const t=this.lowPower?60:110,e=new Float32Array(t*3),n=new Float32Array(t);for(let r=0;r<t;r++){const a=this.random()*Mt,l=Math.sqrt(this.random())*9.2;e[r*3]=Math.cos(a)*l,e[r*3+2]=Math.sin(a)*l,e[r*3+1]=qt(e[r*3],e[r*3+2])+.3+this.random()*3.4,n[r]=this.random()*Mt}const i=new ie;i.setAttribute("position",new ge(e,3)),i.setAttribute("aPhase",new ge(n,1)),i.boundingSphere=new di(new S(0,2,0),14),this.pollenMaterial=new an({uniforms:{uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Te,toneMapped:!1});const s=new Qi(i,this.pollenMaterial);s.frustumCulled=!1,this.pollen=s,this.group.add(s)}setPixelRatio(t){this.fireflyMaterial.uniforms.uPixelRatio.value=t,this.pollenMaterial.uniforms.uPixelRatio.value=t}update(t,e,n={}){const{night:i=0,daylight:s=1,rain:r=0,snow:a=0,wind:l=.4}=n;this.time=e;const c=ae(1-r*.75-a*.5,0,1);this.birdGroup.visible=s>.18;for(const h of this.birds)h.bird.update(e+h.lane*.12);const u=s>.3&&r<.35&&a<.3;if(this.butterflyGroup.visible=u,u)for(const h of this.butterflies){h.angle+=t*h.speed*(.7+l*.4);const d=h.zone.x+Math.cos(h.angle)*h.radius,f=h.zone.z+Math.sin(h.angle*1.13+.6)*h.radius*.8,g=qt(d,f)+h.height+Math.sin(e*1.7+h.phase)*.24,v=-Math.sin(h.angle)*h.radius,p=Math.cos(h.angle*1.13+.6)*h.radius*.8*1.13;h.group.position.set(d,g,f),h.group.rotation.y=Math.atan2(v,p);const m=Math.sin(e*h.flap+h.phase)*.95;h.wings[0].pivot.rotation.z=m,h.wings[1].pivot.rotation.z=-m,h.group.rotation.z=Math.sin(e*2.1+h.phase)*.12}this.fireflyMaterial.uniforms.uTime.value=e,this.fireflyMaterial.uniforms.uOpacity.value=i*c,this.fireflyPoints.visible=i>.03,this.pollenMaterial.uniforms.uTime.value=e,this.pollenMaterial.uniforms.uOpacity.value=ae(s-r*.6-a*.7,0,1)*.55,this.pollen.visible=s>.2&&r<.5&&a<.4}}const ki=[{t:0,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.34,exposure:1.03},{t:4.9,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.33,exposure:1.03},{t:6,top:"#3a5179",mid:"#8b7f99",horizon:"#f0ad83",fog:"#a38982",sun:"#ffc28f",hemiSky:"#5d6f92",hemiGround:"#3b3a2c",hemi:.46,exposure:1.05},{t:7.4,top:"#5b95cd",mid:"#a1c8df",horizon:"#eadfc8",fog:"#c8d7d9",sun:"#ffedc8",hemiSky:"#8db7d5",hemiGround:"#414b2e",hemi:.62,exposure:1.04},{t:11.5,top:"#4c90d0",mid:"#9ccde6",horizon:"#deeddd",fog:"#c9dfe2",sun:"#fff8e6",hemiSky:"#9cc8df",hemiGround:"#44502e",hemi:.72,exposure:1.1},{t:15.2,top:"#5f9acd",mid:"#a6cee2",horizon:"#ecdfc4",fog:"#d0d8d0",sun:"#fff1cf",hemiSky:"#a8c9dd",hemiGround:"#4d5b35",hemi:.82,exposure:1.13},{t:17.15,top:"#7098c1",mid:"#a9c1d0",horizon:"#ffd7a2",fog:"#ddc4a8",sun:"#ffce8c",hemiSky:"#b9b8b0",hemiGround:"#6d583a",hemi:.92,exposure:1.14},{t:18.5,top:"#3f4e79",mid:"#a57186",horizon:"#ff9c66",fog:"#a5756d",sun:"#ffaf74",hemiSky:"#84778d",hemiGround:"#594a34",hemi:.64,exposure:1.05},{t:19.9,top:"#1b2644",mid:"#3d4968",horizon:"#8a5d68",fog:"#554657",sun:"#ffb691",hemiSky:"#4a5777",hemiGround:"#2e2c26",hemi:.38,exposure:1.02},{t:21.2,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.33,exposure:1.03},{t:24,top:"#081022",mid:"#111c36",horizon:"#23344d",fog:"#19263c",sun:"#b7caff",hemiSky:"#33476a",hemiGround:"#23281f",hemi:.34,exposure:1.03}],Dr={sunny:{cloud:.04,rain:0,snow:0,wind:.35,storm:0},rainy:{cloud:.8,rain:1,snow:0,wind:.85,storm:.04},snowy:{cloud:.62,rain:0,snow:1,wind:.45,storm:0},stormy:{cloud:1,rain:1.55,snow:0,wind:1.7,storm:1}},nl={};function Pn(o){return nl[o]||(nl[o]=new Z(o)),nl[o]}const w2=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,b2=`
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
`;class S2{constructor({scene:t,renderer:e,lowPower:n=!1}={}){this.scene=t,this.renderer=e,this.lowPower=n,this.time=17.05,this.auto=!0,this.dayLength=1200,this.mode="sunny",this.flashAmount=0,this.flashSeed=0,this.random=Ee(2026),this.target={...Dr.sunny},this.current={...Dr.sunny},this.weatherState={mode:"sunny",cloud:.04,rain:0,snow:0,wind:.35,storm:0},this.palette={},this.sunDir=new S,this.moonDir=new S,this.lightDir=new S,this.state={time:this.time,skyColor:new Z,midColor:new Z,horizonColor:new Z,fogColor:new Z,sunColor:new Z,sunDir:new S(0,1,0),night:0,daylight:1,windowGlow:0,rain:0,snow:0,wind:.35,cloud:.04,storm:0,flash:0,nightGlow:0},this.buildSky(),this.buildLights(),this.buildStars(),this.buildBodies(),this.buildShootingStar(),this.scene.fog=new ho("#cbdad8",.0049),this.applyPalette(!0)}buildSky(){const t=new he(155,48,28);this.skyMaterial=new an({uniforms:{uTop:{value:new Z},uMid:{value:new Z},uHorizon:{value:new Z},uBottom:{value:new Z},uSunDir:{value:new S(.2,.4,.3)},uSunColor:{value:new Z("#ffd8a0")},uMoonDir:{value:new S(-.3,-.2,.1)},uMoonColor:{value:new Z("#c8d8ff")},uSunGlow:{value:1},uMoonGlow:{value:0},uFlash:{value:0}},vertexShader:w2,fragmentShader:b2,side:fn,depthWrite:!1,depthTest:!1,fog:!1});const e=new D(t,this.skyMaterial);e.frustumCulled=!1,e.renderOrder=-100,e.name="sky-dome",this.scene.add(e),this.sky=e}buildLights(){this.hemi=new ud("#a5c8e2","#4b4b33",.6),this.scene.add(this.hemi),this.sun=new Br("#fff3d0",2.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(this.lowPower?1024:2048,this.lowPower?1024:2048),this.sun.shadow.camera.left=-17,this.sun.shadow.camera.right=17,this.sun.shadow.camera.top=18,this.sun.shadow.camera.bottom=-14,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=90,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=2,this.sun.target.position.set(0,1,0),this.scene.add(this.sun.target),this.scene.add(this.sun),this.fill=new Br("#9db8de",.18),this.fill.position.set(8,9,-10),this.scene.add(this.fill),this.bounce=new Br("#ffd0a0",.24),this.bounce.position.set(4,-7,9),this.scene.add(this.bounce),this.ambient=new pd("#dbe9f0",.08),this.scene.add(this.ambient)}buildStars(){const t=Ee(9271),e=this.lowPower?700:1300,n=new Float32Array(e*3),i=new Float32Array(e),s=new Float32Array(e);for(let l=0;l<e;l++){let c,u,h;if(l<e*.72){const f=t()*Mt;u=-.24+t()*1.16;const g=Math.sqrt(Math.max(0,1-u*u));c=Math.cos(f)*g,h=Math.sin(f)*g}else{const f=t()*Mt,g=new S(.4,.45,-.8).normalize(),p=new S(-.7,.18,-.44).normalize().clone().multiplyScalar(Math.cos(f)*.55);p.add(new S(.2,.32,.2).normalize().multiplyScalar(Math.sin(f)*.22)),p.add(g),p.normalize(),c=p.x,u=Math.max(-.12,p.y),h=p.z}const d=132;n[l*3]=c*d,n[l*3+1]=u*d,n[l*3+2]=h*d,i[l]=1+Math.pow(t(),3)*3.2,s[l]=t()}const r=new ie;r.setAttribute("position",new ge(n,3)),r.setAttribute("aSize",new ge(i,1)),r.setAttribute("aPhase",new ge(s,1)),this.starMaterial=Wv(),this.starMaterial.uniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2);const a=new Qi(r,this.starMaterial);a.frustumCulled=!1,a.renderOrder=-90,this.scene.add(a),this.stars=a}buildBodies(){this.sunSpriteMat=new mn({map:t2(),color:"#ffe6b5",transparent:!0,depthWrite:!1,blending:Te,fog:!1}),this.sunSprite=new rn(this.sunSpriteMat),this.sunSprite.scale.setScalar(19),this.sunSprite.renderOrder=-80,this.scene.add(this.sunSprite),this.moonSpriteMat=new mn({map:e2(),color:"#eef4ff",transparent:!0,depthWrite:!1,blending:ni,opacity:0,fog:!1}),this.moonSprite=new rn(this.moonSpriteMat),this.moonSprite.scale.setScalar(11),this.moonSprite.renderOrder=-80,this.scene.add(this.moonSprite)}buildShootingStar(){this.shootingStar=new rn(new mn({map:n2(),color:"#e8f1ff",transparent:!0,opacity:0,depthWrite:!1,blending:Te,rotation:-.45})),this.shootingStar.scale.set(9,.5,1),this.scene.add(this.shootingStar),this.shootingStarTimer=10+this.random()*18,this.shootingStarProgress=-1,this.shootingStarStart=new S,this.shootingStarEnd=new S}resolvePalette(t){let e=ki[0],n=ki[ki.length-1];for(let d=0;d<ki.length-1;d++)if(t>=ki[d].t&&t<=ki[d+1].t){e=ki[d],n=ki[d+1];break}const i=n.t===e.t?0:Le(0,1,(t-e.t)/(n.t-e.t)),s=Pn(e.top).clone().lerp(Pn(n.top),i),r=Pn(e.mid).clone().lerp(Pn(n.mid),i),a=Pn(e.horizon).clone().lerp(Pn(n.horizon),i),l=Pn(e.fog).clone().lerp(Pn(n.fog),i),c=Pn(e.sun).clone().lerp(Pn(n.sun),i),u=Pn(e.hemiSky).clone().lerp(Pn(n.hemiSky),i),h=Pn(e.hemiGround).clone().lerp(Pn(n.hemiGround),i);return{top:s,mid:r,horizon:a,fog:l,sun:c,hemiSky:u,hemiGround:h,hemi:Qn(e.hemi,n.hemi,i),exposure:Qn(e.exposure,n.exposure,i)}}setTime(t){this.time=(t%24+24)%24,this.applyPalette()}setAuto(t){this.auto=t}setWeather(t){Dr[t]&&(this.mode=t,this.target={...Dr[t]},this.weatherState.mode=t,t==="stormy"&&(this.flashAmount=Math.max(this.flashAmount,.35)))}flash(t=1){this.flashAmount=Math.max(this.flashAmount,ae(t,0,1.4))}getSunDirection(t=this.time,e=new S){const n=(t-6.2)/12*Math.PI,i=-Math.cos(n)*.98,s=Math.sin(n),r=.34-Math.cos(n)*.16;return e.set(i,s,r).normalize()}getMoonDirection(t=this.time,e=new S){const n=(t-18.2)/12*Math.PI;return e.set(Math.cos(n)*.95,Math.sin(n),-.22).normalize()}applyPalette(t=!1){const e=this.time,n=this.resolvePalette(e);this.palette=n;const i=this.getSunDirection(e,this.sunDir),s=this.getMoonDirection(e,this.moonDir),r=i.y,a=Le(-.12,.16,r),l=1-Le(-.2,.02,r),c=1-Le(0,.42,r),u=this.current,h=ae(u.cloud,0,1),d=ae(u.storm,0,1),f=ae(u.snow,0,1),g=new Z("#717d86"),v=new Z("#b3c0c8"),p=g.clone().lerp(v,ae(f*.8,0,1)),m=ae(h*.82+d*.08,0,.94),x=n.top.clone().lerp(p,m*.55).multiplyScalar(1-h*.08-d*.16),y=n.mid.clone().lerp(p,m*.76),_=n.horizon.clone().lerp(p,m*.7),E=n.fog.clone().lerp(p,m*.6),T=n.sun.clone().lerp(new Z("#d5dde1"),h*.5),C=this.flashAmount,R=.0046+h*.0048+d*.0027+f*.0022;this.state.time=e,this.state.skyColor.copy(y),this.state.midColor.copy(y),this.state.horizonColor.copy(_),this.state.fogColor.copy(E).lerp(new Z("#d9e5ea"),C*.35),this.state.sunColor.copy(T),this.state.night=l,this.state.nightGlow=c,this.state.daylight=a,this.state.windowGlow=c,this.state.rain=u.rain,this.state.snow=u.snow,this.state.wind=u.wind,this.state.cloud=h,this.state.storm=d,this.state.flash=C,this.state.mode=this.mode,this.state.lightning=this.flashAmount;const w=this.skyMaterial.uniforms;w.uTop.value.copy(x),w.uMid.value.copy(y),w.uHorizon.value.copy(_),w.uBottom.value.copy(E),w.uSunDir.value.copy(i),w.uMoonDir.value.copy(s),w.uSunColor.value.copy(n.sun),w.uMoonColor.value.set("#b8cbff"),w.uSunGlow.value=ae(a*1.1+.06,0,1.2)*(1-h*.72),w.uMoonGlow.value=l*(1-h*.85),w.uFlash.value=C,this.scene.fog.color.copy(this.state.fogColor),this.scene.fog.density=qa(this.scene.fog.density,R,2.2,1/60),this.sunSprite.position.copy(i).multiplyScalar(122),this.moonSprite.position.copy(s).multiplyScalar(124),this.sunSpriteMat.opacity=ae(Le(-.06,.05,r),0,1)*(1-h*.8)*(1-d*.2),this.sunSpriteMat.color.copy(n.sun),this.moonSpriteMat.opacity=l*(1-h*.75),this.hemi.color.copy(n.hemiSky).lerp(p,h*.5),this.hemi.groundColor.copy(n.hemiGround),this.hemi.intensity=n.hemi*(1-h*.2-d*.12)+C*.6,this.ambient.intensity=.12+a*.05+C*.22;let M=i,L,U;r>-.025?(M=i.clone(),M.y=Math.max(M.y,.07),M.normalize(),L=(.95+Math.max(0,r)*3)*(1-h*.5-d*.12),U=T):(M=s.clone(),M.y=Math.max(M.y,.12),M.normalize(),L=.48*l*(1-h*.6),U=new Z("#bcd0ff")),this.lightDir.copy(M),this.state.sunDir.copy(M),this.sun.position.copy(M).multiplyScalar(34),this.sun.target.position.set(0,.8,0),this.sun.target.updateMatrixWorld(),this.sun.intensity=L+C*1.2,this.sun.color.copy(U),this.fill.color.copy(a>.4?new Z("#aebfe0"):new Z("#6e86b3")),this.fill.intensity=.16+a*.22+l*.06,this.fill.position.copy(M).multiplyScalar(-12),this.fill.position.y=9,this.bounce.intensity=.55+a*1.45+l*.12,this.bounce.position.set(M.x*8,-7,M.z*8+4),this.starMaterial.uniforms.uOpacity.value=l*(1-h*.9)*(1-d*.2),this.starMaterial.uniforms.uTime.value=this.state.time*3,this.renderer.toneMappingExposure=n.exposure*(1-h*.16-d*.04)+C*.15,this.stars.rotation.y=e*.004,this.sunSpriteMat.needsUpdate=!0,this.moonSpriteMat.needsUpdate=!0}update(t){this.auto&&(this.time+=t*24/this.dayLength,this.time>=24&&(this.time-=24));const e=1.6;for(const n of Object.keys(this.target))this.current[n]=qa(this.current[n],this.target[n],e,t);if(this.weatherState.mode=this.mode,this.weatherState.cloud=this.current.cloud,this.weatherState.rain=this.current.rain,this.weatherState.snow=this.current.snow,this.weatherState.wind=this.current.wind,this.weatherState.storm=this.current.storm,this.flashAmount=Math.max(0,this.flashAmount-t*5.2),this.flashAmount<.005&&(this.flashAmount=0),this.applyPalette(),this.scene.fog.density=qa(this.scene.fog.density,this.scene.fog.density,1,t),this.skyMaterial.uniforms.uFlash.value=this.flashAmount,this.shootingStarProgress>=0)if(this.shootingStarProgress+=t/.95,this.shootingStarProgress>=1)this.shootingStarProgress=-1,this.shootingStar.material.opacity=0,this.shootingStarTimer=14+this.random()*22;else{const n=this.shootingStarProgress,i=this.shootingStarStart.clone().lerp(this.shootingStarEnd,n);this.shootingStar.position.copy(i),this.shootingStar.material.opacity=Math.sin(n*Math.PI)*.9*this.state.night,this.shootingStar.material.rotation=-.55}else if(this.state.night>.25&&(this.shootingStarTimer-=t,this.shootingStarTimer<=0)){this.shootingStarProgress=0;const n=this.random()*Mt;this.shootingStarStart.set(Math.cos(n)*100,50+this.random()*35,Math.sin(n)*100),this.shootingStarEnd.copy(this.shootingStarStart).add(new S(-35,-22,-12)),this.shootingStarEnd.setLength(130)}return this.starMaterial.uniforms.uTime.value+=t,this.starMaterial.uniforms.uOpacity.value=this.state.night*(1-this.weatherState.cloud*.9),this.state}getClockString(){const t=Math.floor(this.time),e=Math.floor((this.time-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}getTimeLabel(){const t=this.time;return t<5.4?"Deep night":t<6.8?"Dawn":t<10.5?"Morning":t<15.8?"Afternoon":t<17.8?"Golden hour":t<19.2?"Sunset":t<20.8?"Dusk":"Starry night"}}class T2{constructor({scene:t,lowPower:e=!1,onFlash:n}={}){this.scene=t,this.lowPower=e,this.onFlash=n,this.random=Ee(55021),this.rainGroup=new et,this.snowGroup=new et,this.scene.add(this.rainGroup,this.snowGroup),this.rainAmount=0,this.snowAmount=0,this.stormAmount=0,this.lightningTimer=4,this.flashProgress=-1,this.rainDrops=[],this.snowFlakes=[],this.buildRain(),this.buildSnow(),this.buildLightning()}buildRain(){const t=this.lowPower?700:1500,e=new Float32Array(t*6),n=new Float32Array(t*6),i=new Yr({color:"#cfe4f0",transparent:!0,opacity:0,depthWrite:!1,blending:ni}),s=new ie;s.setAttribute("position",new ge(e,3)),s.setAttribute("color",new ge(n,3));const r=new Qu(s,i);r.frustumCulled=!1,this.rainGroup.add(r),this.rainLines=r,this.rainMaterial=i,this.rainPositions=e;for(let a=0;a<t;a++){const l=this.makeDrop();l.ground=this.groundAt(l.x,l.z),this.positionDrop(l,0),this.rainDrops.push(l);const c=.7+this.random()*.3;n[a*6]=c*.8,n[a*6+1]=c*.9,n[a*6+2]=c,n[a*6+3]=c*.8,n[a*6+4]=c*.9,n[a*6+5]=c}s.attributes.color.needsUpdate=!0}makeDrop(){const t=this.random()*Mt,e=Math.sqrt(this.random())*14;return{x:Math.cos(t)*e,y:4+this.random()*18,z:Math.sin(t)*e,speed:14+this.random()*9,length:.28+this.random()*.42,ground:-2,drift:(this.random()-.5)*.8}}groundAt(t,e){return Math.hypot(t,e)<9.4?qt(t,e):-2.5}resetDrop(t){const e=this.random()*Mt,n=Math.sqrt(this.random())*14;t.x=Math.cos(e)*n,t.z=Math.sin(e)*n,t.y=9+this.random()*14,t.ground=this.groundAt(t.x,t.z)}positionDrop(t,e,n=.4){const i=e*6,s=t.drift*.035+n*.06,r=n*.025;this.rainPositions[i]=t.x,this.rainPositions[i+1]=t.y,this.rainPositions[i+2]=t.z,this.rainPositions[i+3]=t.x+s*t.length*4,this.rainPositions[i+4]=t.y-t.length,this.rainPositions[i+5]=t.z+r*t.length*4}buildSnow(){const t=this.lowPower?600:1200,e=new Float32Array(t*3),n=new Float32Array(t),i=new Float32Array(t);for(let l=0;l<t;l++){const c=this.random()*Mt,u=Math.sqrt(this.random())*13,h={x:Math.cos(c)*u,y:2+this.random()*16,z:Math.sin(c)*u,speed:.8+this.random()*1.4,sway:.2+this.random()*.5,phase:this.random()*Mt};this.snowFlakes.push(h),e[l*3]=h.x,e[l*3+1]=h.y,e[l*3+2]=h.z,n[l]=.06+this.random()*.1,i[l]=h.phase}const s=new ie;s.setAttribute("position",new ge(e,3));const r=new Fo({map:Ho(),color:"#f4f8ff",size:.15,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,blending:ni}),a=new Qi(s,r);a.frustumCulled=!1,this.snowGroup.add(a),this.snowPoints=a,this.snowMaterial=r,this.snowPositions=e}buildLightning(){this.flashLight=new Br("#dce9ff",0),this.flashLight.position.set(-16,26,10),this.flashLight.target.position.set(0,1,0),this.scene.add(this.flashLight,this.flashLight.target),this.bolt=new et,this.bolt.visible=!1,this.boltLines=[];for(let t=0;t<3;t++){const e=new ie;e.setAttribute("position",new ge(new Float32Array(90),3));const n=new Yr({color:"#eaf4ff",transparent:!0,opacity:0,blending:Te,depthWrite:!1,fog:!1}),i=new Ju(e,n);i.frustumCulled=!1,this.boltLines.push(i),this.bolt.add(i)}this.scene.add(this.bolt)}makeBolt(){const t=this.random()*Mt,e=26+this.random()*18,n=Math.cos(t)*e,i=Math.sin(t)*e;for(let s=0;s<this.boltLines.length;s++){const r=this.boltLines[s].geometry.attributes.position.array,a=9+s*2;let l=n,c=i,u=30+this.random()*8;for(let h=0;h<=a&&h<30;h++)if(l+=(this.random()-.5)*(h===0?.2:3.2)+(s-1)*.06,c+=(this.random()-.5)*2.4,u-=(18+this.random()*6)/a,r[h*3]=l,r[h*3+1]=u,r[h*3+2]=c,h===a)for(let d=h+1;d<30;d++)r[d*3]=l,r[d*3+1]=u,r[d*3+2]=c;this.boltLines[s].geometry.attributes.position.needsUpdate=!0,this.boltLines[s].geometry.setDrawRange(0,a+1)}this.flashLight.position.set(n*.7,22,i*.7),this.flashLight.target.position.set(0,1,0),this.flashLight.target.updateMatrixWorld()}triggerLightning(){this.makeBolt(),this.flashProgress=0,this.bolt.visible=!0,this.onFlash&&this.onFlash(.9)}update(t,e,n){this.rainAmount=n.rain,this.snowAmount=n.snow,this.stormAmount=n.storm;const i=n.wind,s=this.rainAmount>.015;if(this.rainGroup.visible=s,this.rainLines.material.opacity=ae(this.rainAmount,0,1)*.48,s){const a=Math.floor(this.rainDrops.length*ae(this.rainAmount,0,1));this.rainLines.geometry.setDrawRange(0,a*2);for(let l=0;l<a;l++){const c=this.rainDrops[l];c.y-=c.speed*t,c.x+=c.drift*t+i*t*.8,c.z+=i*t*.25,c.y<c.ground&&this.resetDrop(c),this.positionDrop(c,l,i)}this.rainLines.geometry.attributes.position.needsUpdate=!0}const r=this.snowAmount>.015;if(this.snowGroup.visible=r,this.snowMaterial.opacity=ae(this.snowAmount,0,1)*.85,this.snowMaterial.size=.13+this.snowAmount*.05,r){const a=Math.floor(this.snowFlakes.length*ae(this.snowAmount,0,1));this.snowPoints.geometry.setDrawRange(0,a);for(let l=0;l<a;l++){const c=this.snowFlakes[l];if(c.y-=c.speed*t,c.x+=Math.sin(e*c.sway+c.phase)*t*.22+i*t*.25,c.z+=Math.cos(e*c.sway*.8+c.phase)*t*.15,Math.hypot(c.x,c.z)>13&&(c.x*=.96,c.z*=.96),c.y<.4){const h=this.random()*Mt,d=Math.sqrt(this.random())*13;c.x=Math.cos(h)*d,c.z=Math.sin(h)*d,c.y=12+this.random()*8}this.snowPositions[l*3]=c.x,this.snowPositions[l*3+1]=c.y,this.snowPositions[l*3+2]=c.z}this.snowPoints.geometry.attributes.position.needsUpdate=!0}if(this.flashProgress>=0){this.flashProgress+=t/.7;const a=this.flashProgress,l=Math.max(0,Math.sin(a*Math.PI*4))*Math.max(0,1-a);this.flashLight.intensity=l*7.5;for(const c of this.boltLines)c.material.opacity=Math.max(0,1-a)*(.35+l*.65);a>=1&&(this.flashProgress=-1,this.bolt.visible=!1,this.flashLight.intensity=0)}else this.stormAmount>.35?(this.lightningTimer-=t,this.lightningTimer<=0&&(this.triggerLightning(),this.lightningTimer=4.2+this.random()*7)):this.lightningTimer=3+this.random()*4}reset(){this.flashProgress=-1,this.bolt.visible=!1,this.flashLight.intensity=0,this.rainAmount=0,this.snowAmount=0,this.lightningTimer=5,this.rainGroup.visible=!1,this.snowGroup.visible=!1}}const E2=`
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
`,A2=`
  uniform sampler2D uMap;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * vAlpha;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(vColor * tex.rgb, alpha);
  }
`;class Su{constructor({scene:t,capacity:e,blending:n,pixelRatio:i,sizeScale:s=1}){this.capacity=e,this.cursor=0,this.sizeScale=s,this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e),this.alphas=new Float32Array(e),this.velocities=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.baseSize=new Float32Array(e),this.gravity=new Float32Array(e),this.drag=new Float32Array(e),this.phase=new Float32Array(e),this.active=new Uint8Array(e);const r=new ie;r.setAttribute("position",new ge(this.positions,3)),r.setAttribute("aColor",new ge(this.colors,3)),r.setAttribute("aSize",new ge(this.sizes,1)),r.setAttribute("aAlpha",new ge(this.alphas,1)),r.setDrawRange(0,e),r.boundingSphere=new di(new S(0,4,0),40),this.material=new an({uniforms:{uMap:{value:Ho()},uPixelRatio:{value:i}},vertexShader:E2,fragmentShader:A2,transparent:!0,depthWrite:!1,blending:n,toneMapped:!1}),this.geometry=r,this.points=new Qi(r,this.material),this.points.frustumCulled=!1,this.points.renderOrder=6,t.add(this.points)}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}spawn({x:t,y:e,z:n,vx:i=0,vy:s=0,vz:r=0,color:a,size:l=.16,life:c=.9,gravity:u=-1.6,drag:h=1.6,alpha:d=1}){let f=-1;for(let g=0;g<this.capacity;g++){const v=(this.cursor+g)%this.capacity;if(!this.active[v]){f=v;break}}f<0&&(f=this.cursor),this.cursor=(f+1)%this.capacity,this.active[f]=1,this.positions[f*3]=t,this.positions[f*3+1]=e,this.positions[f*3+2]=n,this.velocities[f*3]=i,this.velocities[f*3+1]=s,this.velocities[f*3+2]=r,this.colors[f*3]=a.r,this.colors[f*3+1]=a.g,this.colors[f*3+2]=a.b,this.baseSize[f]=l*this.sizeScale,this.sizes[f]=this.baseSize[f],this.alphas[f]=d,this.life[f]=0,this.maxLife[f]=c,this.gravity[f]=u,this.drag[f]=h,this.phase[f]=Math.random()*Math.PI*2}update(t){let e=!1;for(let n=0;n<this.capacity;n++){if(!this.active[n])continue;e=!0,this.life[n]+=t;const i=this.life[n]/this.maxLife[n];if(i>=1){this.active[n]=0,this.alphas[n]=0,this.sizes[n]=0;continue}const s=Math.exp(-this.drag[n]*t);this.velocities[n*3]*=s,this.velocities[n*3+1]=this.velocities[n*3+1]*s+this.gravity[n]*t,this.velocities[n*3+2]*=s,this.positions[n*3]+=this.velocities[n*3]*t,this.positions[n*3+1]+=this.velocities[n*3+1]*t,this.positions[n*3+2]+=this.velocities[n*3+2]*t;const r=1-sa(ae(i,0,1));this.alphas[n]=r;const a=Math.sin(Math.min(1,i*2.4)*Math.PI*.5);this.sizes[n]=this.baseSize[n]*(.55+a*.75)}e&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aAlpha.needsUpdate=!0)}}class C2{constructor({scene:t,lowPower:e=!1}={}){this.scene=t,this.lowPower=e,this.random=Ee(91833);const n=Math.min(window.devicePixelRatio||1,2);this.magic=new Su({scene:t,capacity:e?180:360,blending:Te,pixelRatio:n,sizeScale:1}),this.soft=new Su({scene:t,capacity:e?120:220,blending:ni,pixelRatio:n,sizeScale:1}),this.collectBursts=[]}setPixelRatio(t){this.magic.setPixelRatio(t),this.soft.setPixelRatio(t)}burst(t,e="#ffd98f",n=26,i=2.2){const s=new Z(e),r=new Z;for(let a=0;a<n;a++){const l=this.random()*Math.PI*2,c=this.random()*Math.PI*.62,u=i*(.35+this.random()*.95);r.copy(s).offsetHSL((this.random()-.5)*.07,0,(this.random()-.5)*.12),this.magic.spawn({x:t.x+(this.random()-.5)*.12,y:t.y+(this.random()-.5)*.12,z:t.z+(this.random()-.5)*.12,vx:Math.cos(l)*Math.cos(c)*u,vy:Math.sin(c)*u+.7,vz:Math.sin(l)*Math.cos(c)*u,color:r,size:.15+this.random()*.2,life:.75+this.random()*.9,gravity:-2.1,drag:2.4})}}sparkle(t,e="#eaf6ff",n=8){const i=new Z(e);for(let s=0;s<n;s++)this.magic.spawn({x:t.x+(this.random()-.5)*.4,y:t.y+(this.random()-.5)*.4,z:t.z+(this.random()-.5)*.4,vx:(this.random()-.5)*.3,vy:.3+this.random()*.5,vz:(this.random()-.5)*.3,color:i,size:.05+this.random()*.07,life:.6+this.random()*.7,gravity:.2,drag:.6})}plantPuff(t,e="#b99f78",n=14){const i=new Z(e),s=new Z;for(let r=0;r<n;r++){const a=this.random()*Math.PI*2;s.copy(i).offsetHSL(0,0,(this.random()-.5)*.1),this.soft.spawn({x:t.x+(this.random()-.5)*.18,y:t.y+.04,z:t.z+(this.random()-.5)*.18,vx:Math.cos(a)*(.25+this.random()*.5),vy:.3+this.random()*.55,vz:Math.sin(a)*(.25+this.random()*.5),color:s,size:.1+this.random()*.14,life:.55+this.random()*.5,gravity:-.6,drag:2.6,alpha:.6})}}smokeWisp(t,e="#d8d4ca",n=4){const i=new Z(e);for(let s=0;s<n;s++)this.soft.spawn({x:t.x+(this.random()-.5)*.1,y:t.y,z:t.z+(this.random()-.5)*.1,vx:(this.random()-.5)*.08,vy:.24+this.random()*.2,vz:(this.random()-.5)*.08,color:i,size:.18+this.random()*.18,life:1.2+this.random()*.8,gravity:.04,drag:.5,alpha:.22})}fireflyFlourish(t){const e=["#ffd76e","#fff3b8","#ffe6a1"];for(let n=0;n<34;n++){const i=this.random()*Math.PI*2,s=this.random()*3.2;this.magic.spawn({x:t.x+Math.cos(i)*s,y:t.y+.5+this.random()*2.2,z:t.z+Math.sin(i)*s,vx:Math.cos(i)*.2,vy:.35+this.random()*.4,vz:Math.sin(i)*.2,color:new Z(e[n%e.length]),size:.07+this.random()*.08,life:2.2+this.random()*1.6,gravity:.02,drag:.25})}}update(t){this.magic.update(t),this.soft.update(t)}}const il=33;class P2{constructor({engine:t,terrain:e,village:n,collectibles:i,clouds:s,vegetation:r,effects:a,isBlocked:l,onHouseClick:c,onCollect:u,onPlant:h,onBuild:d,onRemove:f,onCloudGrab:g,onTooltip:v,onPointerIdle:p,onHint:m}){oi(this,"handlePointerDown",t=>{if(!this.enabled||this.isBlocked())return;if(t.pointerType==="touch"&&(this.isTouch=!0),this.updatePointer(t),this.engine.introActive){this.engine.skipIntro(),this.suppressClick=!0;return}this.suppressClick=!1,this.pointerDown={x:t.clientX,y:t.clientY,time:performance.now(),id:t.pointerId};const e=this.raycast();e&&e.type==="cloud"&&this.beginCloudDrag(e.cloud,t)});oi(this,"handlePointerMove",t=>{if(!this.enabled||this.isBlocked())return;if(this.updatePointer(t),this.draggedCloud){this.raycaster.setFromCamera(this.pointer,this.engine.camera);const n=new S;if(this.raycaster.ray.intersectPlane(this.dragPlane,n)){n.add(this.dragOffset);const i=Math.hypot(n.x,n.z);i>il&&(n.x*=il/i,n.z*=il/i),this.draggedCloud.position.x=n.x,this.draggedCloud.position.z=n.z}return}if(t.pointerType==="touch"||this.suppressClick)return;const e=performance.now();if(e-this.lastHoverAt<55){this.hoverQueued=!0;return}this.lastHoverAt=e,this.hoverQueued=!1,this.updateHover()});oi(this,"handlePointerUp",t=>{if(!this.enabled){this.pointerDown=null;return}if(this.draggedCloud){const r=this.draggedCloud;r.userData.dragging=!1,this.clouds.nudge(r),this.draggedCloud=null,this.engine.controls.enabled=!0,this.dom.style.cursor="grab",this.suppressClick=!0,this.onHint?.("The cloud drifts where you leave it."),this.updateHover();return}const e=this.pointerDown;if(this.pointerDown=null,!e||this.suppressClick){this.suppressClick=!1;return}const n=Math.hypot(t.clientX-e.x,t.clientY-e.y),i=performance.now()-e.time;if(n>8||i>620||this.isBlocked())return;this.updatePointer(t);const s=this.raycast();if(s)if(s.type==="collectible"){const r=this.collectibles.byId[s.id];r&&!r.found&&(this.collectibles.setHovered(null),this.onCollect&&this.onCollect(s.id))}else if(s.type==="house"){const r=this.village.getHouse(s.id);if(!r)return;this.tool==="remove"?(this.village.removeHouse(s.id),this.effects.plantPuff(s.point.clone(),"#d8c7a6",24),this.onRemove({kind:"house",house:r}),this.hovered=null,this.hideRemoveRing(),this.updateHover()):this.onHouseClick&&this.onHouseClick(r)}else s.type==="cloud"?(this.clouds.nudge(s.cloud),this.updateHover()):s.type==="ground"&&(this.tool==="remove"?this.removeAt(s.point):this.tool==="house"?this.buildHouseAt(s.point):(this.tool==="tree"||this.tool==="flower"||this.tool==="grass")&&this.plantAt(s.point))});oi(this,"handlePointerCancel",()=>{this.pointerDown=null,this.draggedCloud&&(this.draggedCloud.userData.dragging=!1,this.draggedCloud=null,this.engine.controls.enabled=!0),this.hideHover()});oi(this,"handlePointerLeave",()=>{this.draggedCloud||this.hideHover()});this.engine=t,this.terrain=e,this.village=n,this.collectibles=i,this.clouds=s,this.vegetation=r,this.effects=a,this.isBlocked=l||(()=>!1),this.onHouseClick=c,this.onCollect=u,this.onPlant=h,this.onBuild=d||(()=>{}),this.onRemove=f||(()=>{}),this.onCloudGrab=g,this.onTooltip=v||(()=>{}),this.onPointerIdle=p||(()=>{}),this.onHint=m||(()=>{}),this.raycaster=new md,this.raycaster.far=220,this.pointer=new ht(0,0),this.hasPointer=!1,this.isTouch=!1,this.pointerDown=null,this.draggedCloud=null,this.dragOffset=new S,this.dragPlane=new Ei,this.dragPlanePoint=new S,this.suppressClick=!1,this.tool="explore",this.hovered=null,this.lastHoverAt=0,this.hoverQueued=!1,this.hintCooldown=0,this.enabled=!0,this.dom=t.renderer.domElement,this.removeRing=new D(new fi(.92,1,48),new me({color:"#ffb09a",transparent:!0,opacity:.9,side:oe,depthWrite:!1})),this.removeRing.rotation.x=-Math.PI/2,this.removeRing.visible=!1,this.removeRing.renderOrder=8,this.removeRingRadius=.7,t.scene.add(this.removeRing),this.bind()}bind(){this.dom.addEventListener("pointerdown",this.handlePointerDown,{passive:!0}),this.dom.addEventListener("pointermove",this.handlePointerMove,{passive:!0}),this.dom.addEventListener("pointerup",this.handlePointerUp,{passive:!0}),this.dom.addEventListener("pointercancel",this.handlePointerCancel,{passive:!0}),this.dom.addEventListener("pointerleave",this.handlePointerLeave,{passive:!0}),this.dom.addEventListener("contextmenu",t=>t.preventDefault())}setEnabled(t){this.enabled=t,t||(this.hideHover(),this.dom.style.cursor="default")}setTool(t){this.tool=t,this.vegetation.hideGhosts(),this.village.hideHouseGhost(),this.hideRemoveRing(),this.hovered&&this.hovered.type==="ground"&&this.updateGhost(this.hovered.point,!0),this.dom.style.cursor=t==="explore"?"grab":t==="remove"?"default":"crosshair"}updatePointer(t){const e=this.dom.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.screenX=t.clientX,this.screenY=t.clientY}raycast(){this.raycaster.setFromCamera(this.pointer,this.engine.camera),this.raycaster.ray;const t=[],e=this.raycaster.intersectObjects(this.collectibles.raycastMeshes,!1);e.length&&t.push({type:"collectible",distance:e[0].distance,hit:e[0]});const n=this.raycaster.intersectObjects(this.village.interactiveMeshes,!1);n.length&&t.push({type:"house",distance:n[0].distance,hit:n[0]});const i=this.raycaster.intersectObjects(this.clouds.raycastMeshes,!1);i.length&&t.push({type:"cloud",distance:i[0].distance,hit:i[0]});const s=this.raycaster.intersectObject(this.terrain.mesh,!1);if(s.length&&t.push({type:"ground",distance:s[0].distance,hit:s[0]}),!t.length)return null;t.sort((a,l)=>a.distance-l.distance);const r=t[0];if(r.type==="collectible"){let l=r.hit.object;for(;l&&!l.userData.collectibleId;)l=l.parent;return l?{type:"collectible",id:l.userData.collectibleId,point:r.hit.point.clone(),distance:r.distance}:null}if(r.type==="house"){let l=r.hit.object;for(;l&&!l.userData.houseId;)l=l.parent;return l?{type:"house",id:l.userData.houseId,point:r.hit.point.clone(),distance:r.distance}:null}if(r.type==="cloud"){const a=r.hit.object;return{type:"cloud",object:a,cloud:a.userData.cloud,point:r.hit.point.clone(),distance:r.distance}}return{type:"ground",point:r.hit.point.clone(),distance:r.distance,object:r.hit.object}}beginCloudDrag(t,e){this.draggedCloud=t,this.engine.controls.enabled=!1,t.userData.dragging=!0,this.dom.style.cursor="grabbing",this.onTooltip(null),this.dragPlane.setFromNormalAndCoplanarPoint(new S(0,1,0),t.position),this.raycaster.setFromCamera(this.pointer,this.engine.camera);const n=new S;this.raycaster.ray.intersectPlane(this.dragPlane,n)?this.dragOffset.copy(t.position).sub(n):this.dragOffset.set(0,0,0);try{this.dom.setPointerCapture(e.pointerId)}catch{}this.onCloudGrab&&this.onCloudGrab(t)}updateHover(){const t=this.raycast();if(!t){this.hideHover();return}if(this.hovered&&t.type!=="ground"&&this.hovered.type===t.type&&this.hovered.id===t.id&&this.hovered.object===t.object){this.hovered.point.copy(t.point);return}if(this.hideHover(),t.type==="house"){const e=this.village.getHouse(t.id);if(!e)return;this.hovered=t,this.tool==="remove"?(this.village.setHoveredHouse(null),this.showRemoveRing(e.x,e.z,1.18,e.halo.position.y),this.dom.style.cursor="pointer",this.onTooltip({title:`Remove ${e.name}`,subtitle:"Click to clear this house",x:this.screenX,y:this.screenY,kind:"remove",valid:!1})):(this.village.setHoveredHouse(t.id),this.dom.style.cursor="pointer",this.onTooltip({title:e.name,subtitle:"Click to step inside",x:this.screenX,y:this.screenY,kind:"house"}))}else if(t.type==="collectible"){const e=this.collectibles.byId[t.id];if(!e||e.found)return;this.collectibles.setHovered(t.id),this.hovered=t,this.dom.style.cursor="pointer",this.onTooltip({title:e.name,subtitle:"Click to collect",x:this.screenX,y:this.screenY,kind:"relic"})}else if(t.type==="cloud")this.hovered=t,this.dom.style.cursor="grab",this.onTooltip({title:"A wandering cloud",subtitle:"Drag to move it",x:this.screenX,y:this.screenY,kind:"cloud"});else if(t.type==="ground"){this.hovered=t,this.updateGhost(t.point,!1);const e=t.point.x,n=t.point.z;if(this.tool==="house"){const i=this.canBuildHouse(t.point),s=this.village.getNextHouseType(),r=s==="round"?"a round house":s==="tower"?"a little tower":"a cottage";this.dom.style.cursor=i?"crosshair":"not-allowed",this.onTooltip({title:i?`Raise ${r}`:"Not here",subtitle:i?"Click to build · the next house changes style":"Too steep, too close, or in the water",x:this.screenX,y:this.screenY,kind:"ground",valid:i})}else if(this.tool==="grass"){const i=this.vegetation.canPlant("grass",e,n);this.dom.style.cursor=i?"crosshair":"not-allowed",this.onTooltip({title:i?"Plant a tuft of grass":"Not here",subtitle:i?"Click to grow":"Too steep or already taken",x:this.screenX,y:this.screenY,kind:"ground",valid:i})}else if(this.tool==="remove"){const i=this.vegetation.findRemovable(e,n,.68);if(i){const s=i.kind==="tree"?.62:.3;this.showRemoveRing(i.x,i.z,s,t.point.y+.035),this.dom.style.cursor="pointer",this.onTooltip({title:`Remove ${this.removeLabel(i)}`,subtitle:"Click to clear it away",x:this.screenX,y:this.screenY,kind:"remove",valid:!1})}else this.hideRemoveRing(),this.dom.style.cursor="not-allowed",this.onTooltip({title:"Nothing to remove here",subtitle:"Houses, trees, flowers and grass can be cleared",x:this.screenX,y:this.screenY,kind:"remove",valid:!1})}else if(this.tool==="tree"||this.tool==="flower"){const i=this.tool,s=this.vegetation.canPlant(i,e,n);this.dom.style.cursor=s?"crosshair":"not-allowed",this.onTooltip({title:s?this.tool==="tree"?"Plant a tree here":"Plant wildflowers here":"Not here",subtitle:s?"Click to grow":"Too steep or already taken",x:this.screenX,y:this.screenY,kind:"ground",valid:s})}}}canBuildHouse(t){return this.village.canPlaceHouse(t.x,t.z)&&this.vegetation.isClearForHouse(t.x,t.z)}removeLabel(t){return t.kind==="tree"?"this tree":t.kind==="grass"?"this grass":"these wildflowers"}showRemoveRing(t,e,n,i){this.removeRing&&(this.removeRingRadius=n,this.removeRing.position.set(t,i,e),this.removeRing.scale.setScalar(n),this.removeRing.visible=!0)}hideRemoveRing(){this.removeRing&&(this.removeRing.visible=!1)}updateGhost(t,e){if(this.tool==="explore"||this.tool==="remove"){this.vegetation.hideGhosts(),this.village.hideHouseGhost();return}if(this.tool==="house"){this.vegetation.hideGhosts();const s=this.canBuildHouse(t);this.village.showHouseGhost(this.village.getNextHouseType(),t.x,t.z,s),e&&!s&&this.onHint?.("A house needs a flat, open patch of meadow.");return}this.village.hideHouseGhost();const n=this.tool==="tree"?"tree":this.tool==="grass"?"grass":"flower",i=this.vegetation.canPlant(n,t.x,t.z);if(this.vegetation.showGhost(n,t.x,t.z,i),e&&!i){const s={tree:"A tree needs flatter, open ground.",grass:"Grass needs a little open ground.",flower:"Wildflowers need a little open ground."};this.onHint?.(s[n])}}hideHover(){this.hovered=null,this.hoverQueued=!1,this.village.setHoveredHouse(null),this.collectibles.setHovered(null),this.vegetation.hideGhosts(),this.village.hideHouseGhost(),this.hideRemoveRing(),this.draggedCloud||(this.dom.style.cursor=this.tool==="explore"||this.tool==="remove"?"default":"crosshair"),this.onTooltip(null)}plantAt(t){let e="flower";this.tool==="tree"?e="tree":this.tool==="grass"?e="grass":this.tool==="flower"&&(e="flower");const n=this.vegetation.plant(e,t.x,t.z);if(n.ok)e==="grass"?this.effects.plantPuff(t,"#9fc46a",9):this.effects.plantPuff(t,e==="tree"?"#8a6a49":"#b9a179",e==="tree"?20:10),e==="tree"&&this.effects.sparkle(new S(t.x,t.y+.4,t.z),"#d9f2b0",10),this.onPlant&&this.onPlant(e,t),this.tool!=="explore"&&this.updateHover();else if(n.reason==="cap"){const i={tree:"The island has as many trees as it can hold.",grass:"The meadow is already deep enough in grass here.",flower:"This meadow is already full of flowers."};this.onHint?.(i[e]||"The island is full here.")}else this.tool!=="explore"&&this.onHint?.("That spot is too steep or already taken.")}buildHouseAt(t){const e=this.village.addHouse(t.x,t.z);e.ok?(this.effects.plantPuff(t.clone(),"#d8c6a2",26),this.effects.sparkle(new S(t.x,t.y+.8,t.z),"#ffe6b0",14),this.onBuild("house",e.house),this.hovered=null,this.updateHover()):e.reason==="cap"?this.onHint?.("The village has no room for another house."):this.onHint?.("A house needs a flatter, more open patch of meadow.")}removeAt(t){const e=this.vegetation.findRemovable(t.x,t.z,.72);if(!e){this.onHint?.("Nothing to clear here.");return}const n=this.vegetation.removeTarget(e);n&&(this.effects.plantPuff(t.clone(),"#cbb894",n.kind==="tree"?22:12),this.onRemove(n),this.hovered=null,this.updateHover())}update(t){if(this.hintCooldown=Math.max(0,this.hintCooldown-t),this.hoverQueued&&this.enabled&&!this.isBlocked()&&performance.now()-this.lastHoverAt>=55&&(this.hoverQueued=!1,this.lastHoverAt=performance.now(),this.updateHover()),this.removeRing&&this.removeRing.visible){const e=1+Math.sin(performance.now()*.005)*.055;this.removeRing.scale.setScalar(this.removeRingRadius*e),this.removeRing.material.opacity=.7+Math.sin(performance.now()*.005)*.16}}dispose(){this.dom.removeEventListener("pointerdown",this.handlePointerDown),this.dom.removeEventListener("pointermove",this.handlePointerMove),this.dom.removeEventListener("pointerup",this.handlePointerUp),this.dom.removeEventListener("pointercancel",this.handlePointerCancel),this.dom.removeEventListener("pointerleave",this.handlePointerLeave)}}const R2={acorn:"❖",star:"✦",moonstone:"◐",bell:"♢",mushroom:"❧"};class L2{constructor({onTool:t,onWeather:e,onTime:n,onAuto:i,onReset:s,onInteriorClose:r}={}){this.onTool=t||(()=>{}),this.onWeather=e||(()=>{}),this.onTime=n||(()=>{}),this.onAuto=i||(()=>{}),this.onReset=s||(()=>{}),this.onInteriorClose=r||(()=>{}),this.weather="sunny",this.tool="explore",this.auto=!0,this.scrubbing=!1,this.lastClock="",this.lastLabel="",this.lastSlider=-1,this.clockTimer=0,this.interiorActions=[],this.interiorActionHandler=null,this.toasts=[],this.relicItems=[],this.foundIds=new Set,this.helpOpen=!1,this.cacheElements(),this.bind()}cacheElements(){const t=e=>document.getElementById(e);this.root=document.getElementById("app"),this.loading=t("loading"),this.loadingFill=t("loading-fill"),this.clockEl=t("clock"),this.timeLabelEl=t("time-label"),this.timeRange=t("time-range"),this.autoBtn=t("auto-btn"),this.autoLabel=t("auto-label"),this.weatherBlurb=t("weather-blurb"),this.weatherButtons=Array.from(document.querySelectorAll(".weather-btn")),this.toolButtons=Array.from(document.querySelectorAll(".tool-btn")),this.hintEl=t("hint"),this.tooltipEl=t("tooltip"),this.toastStack=t("toast-stack"),this.relicsBtn=t("relics-btn"),this.relicsCountEl=t("relic-count"),this.relicsPanel=t("relics-panel"),this.relicsCloseBtn=t("relics-close"),this.relicList=t("relic-list"),this.panelScrim=t("panel-scrim"),this.resetBtn=t("reset-btn"),this.helpBtn=t("help-btn"),this.helpModal=t("help-modal"),this.interiorModal=t("interior-modal"),this.interiorTitle=t("interior-title"),this.interiorSubtitle=t("interior-subtitle"),this.interiorKicker=t("interior-kicker"),this.interiorHint=t("interior-hint"),this.interiorActions=t("interior-actions"),this.interiorClose=t("interior-close"),this.interiorStage=document.querySelector(".interior-stage"),this.interiorTooltip=t("interior-tooltip"),this.interiorLoading=t("interior-loading")}bind(){this.weatherButtons.forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.weather;e!==this.weather&&(this.setWeather(e),this.onWeather(e))})}),this.toolButtons.forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.tool;this.setTool(e),this.onTool(e)})}),this.autoBtn.addEventListener("click",()=>{this.onAuto(!this.auto)}),this.timeRange.addEventListener("pointerdown",()=>{this.scrubbing=!0}),window.addEventListener("pointerup",()=>{this.scrubbing=!1}),this.timeRange.addEventListener("input",()=>{const t=Number(this.timeRange.value);this.onTime(t)}),this.resetBtn.addEventListener("click",()=>{this.onReset()}),this.relicsBtn.addEventListener("click",()=>this.toggleRelics()),this.relicsCloseBtn.addEventListener("click",()=>this.closeRelics()),this.panelScrim.addEventListener("click",()=>this.closeRelics()),this.interiorClose.addEventListener("click",()=>this.onInteriorClose()),this.interiorModal.querySelector(".interior-backdrop").addEventListener("click",()=>this.onInteriorClose()),this.helpBtn.addEventListener("click",()=>this.toggleHelp()),this.helpModal.addEventListener("click",t=>{(t.target===this.helpModal||t.target.closest("[data-close-help]"))&&this.toggleHelp(!1)}),window.addEventListener("keydown",t=>{t.key==="Escape"&&(this.interiorModal.hidden?this.helpOpen?this.toggleHelp(!1):this.relicsPanel.classList.contains("open")&&this.closeRelics():this.onInteriorClose())})}setWeather(t){this.weather=t;for(const e of this.weatherButtons){const n=e.dataset.weather===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",String(n))}this.weatherBlurb&&jr[t]&&(this.weatherBlurb.textContent=jr[t].blurb,this.weatherBlurb.classList.remove("pop"),this.weatherBlurb.offsetWidth,this.weatherBlurb.classList.add("pop"))}setTool(t){this.tool=t;for(const n of this.toolButtons){const i=n.dataset.tool===t;n.classList.toggle("active",i),n.setAttribute("aria-pressed",String(i))}const e={explore:"Drag to orbit · scroll to zoom · click a cottage to step inside",tree:"Click open grass to plant a tree · click a house to step inside",grass:"Click the meadow to grow tufts of grass",flower:"Click the meadow to scatter wildflowers · click a house to step inside",house:"Click a flat, open patch to raise a house · the style changes with each build",remove:"Click a house, tree, flower or tuft of grass to clear it away"};this.setHint(e[t]||e.explore)}setHint(t){this.hintEl&&(this.hintEl.textContent=t,this.hintEl.classList.remove("flash"),this.hintEl.offsetWidth,this.hintEl.classList.add("flash"))}setAuto(t){this.auto=t,this.autoBtn.classList.toggle("on",t),this.autoBtn.setAttribute("aria-pressed",String(t)),this.autoLabel.textContent=t?"Cycle: on":"Cycle: paused"}update(t){if(!t)return;this.clockTimer+=1;const e=performance.now();if(this.lastUiUpdate||(this.lastUiUpdate=0),e-this.lastUiUpdate<90)return;this.lastUiUpdate=e;const n=t.time,i=Math.floor(n),s=Math.floor((n-i)*60),r=`${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`;r!==this.lastClock&&(this.lastClock=r,this.clockEl.textContent=r);const a=this.stateLabel(n);a!==this.lastLabel&&(this.lastLabel=a,this.timeLabelEl.textContent=a),!this.scrubbing&&Math.abs(this.timeRange.value-n)>.02&&(this.timeRange.value=String(n)),t.mode&&t.mode!==this.weather&&this.setWeather(t.mode)}stateLabel(t){return t<5.2?"Deep night":t<6.6?"Dawn":t<10.4?"Morning":t<15.7?"Afternoon":t<17.8?"Golden hour":t<19.25?"Sunset":t<20.9?"Dusk":"Starry night"}setLoadingProgress(t){this.loadingFill&&(this.loadingFill.style.width=`${ae(t,0,1)*100}%`)}hideLoading(){this.loading&&(this.loading.classList.add("done"),window.setTimeout(()=>{this.loading&&(this.loading.hidden=!0)},1100))}showTooltip(t){if(!t){this.tooltipEl.hidden=!0,this.tooltipEl.classList.remove("visible");return}this.tooltipEl.hidden=!1,this.tooltipEl.innerHTML=`
      <span class="tt-title">${t.title}</span>
      <span class="tt-sub">${t.subtitle||""}</span>
    `,this.tooltipEl.dataset.kind=t.kind||"",t.valid===!1?this.tooltipEl.dataset.valid="false":delete this.tooltipEl.dataset.valid;const e=16;this.tooltipEl.style.left="0px",this.tooltipEl.style.top="0px";const n=this.tooltipEl.getBoundingClientRect();let i=t.x+18,s=t.y+20;i+n.width+e>window.innerWidth&&(i=t.x-n.width-18),s+n.height+e>window.innerHeight&&(s=t.y-n.height-16),this.tooltipEl.style.transform=`translate3d(${Math.round(i)}px, ${Math.round(s)}px, 0)`,this.tooltipEl.classList.add("visible")}hideTooltip(){this.tooltipEl.hidden=!0,this.tooltipEl.classList.remove("visible")}toast(t,{kind:e="default",icon:n="",duration:i=3800}={}){if(!this.toastStack)return;const s=document.createElement("div");for(s.className=`toast toast-${e}`,s.innerHTML=`${n?`<span class="toast-icon">${n}</span>`:""}<span>${t}</span>`,this.toastStack.appendChild(s);this.toastStack.children.length>3;)this.toastStack.removeChild(this.toastStack.firstChild);requestAnimationFrame(()=>s.classList.add("show"));const r=window.setTimeout(()=>{s.classList.remove("show"),window.setTimeout(()=>s.remove(),420)},i);this.toasts.push({el:s,timer:r})}setRelicItems(t){this.relicItems=t,this.relicList.innerHTML="";for(const e of t){const n=document.createElement("li");n.className="relic-item",n.dataset.id=e.id,n.innerHTML=`
        <div class="relic-glyph" style="--relic:${e.color}">${R2[e.icon]||"✦"}</div>
        <div class="relic-copy">
          <div class="relic-name">???</div>
          <p class="relic-text">${e.clue}</p>
        </div>
        <span class="relic-check" aria-hidden="true">✓</span>
      `,this.relicList.appendChild(n)}this.updateRelicCount()}setRelicFound(t){const e=this.relicItems.find(i=>i.id===t),n=this.relicList.querySelector(`[data-id="${t}"]`);!e||!n||(this.foundIds.add(t),n.classList.add("found"),n.querySelector(".relic-name").textContent=e.name,n.querySelector(".relic-text").textContent=e.found,this.updateRelicCount())}resetRelics(){this.foundIds.clear();const t=this.relicItems;this.setRelicItems(t)}updateRelicCount(){const t=this.relicItems.length||5,e=this.foundIds.size;this.relicsCountEl.textContent=`${e}/${t}`,this.relicsBtn.classList.toggle("complete",e===t)}toggleRelics(t){const e=t===void 0?!this.relicsPanel.classList.contains("open"):t;this.relicsPanel.classList.toggle("open",e),this.panelScrim.hidden=!e,this.relicsBtn.setAttribute("aria-expanded",String(e)),this.relicsPanel.setAttribute("aria-hidden",String(!e))}closeRelics(){this.toggleRelics(!1)}toggleHelp(t){const e=t===void 0?this.helpModal.hidden:t;this.helpOpen=e,this.helpModal.hidden=!e,document.body.classList.toggle("help-open",e)}openInterior(t,{kicker:e="Inside the village",hint:n=""}={}){this.interiorTitle.textContent=t.name,this.interiorSubtitle.textContent=t.subtitle||"",this.interiorKicker.textContent=e,this.interiorHint.textContent=n,this.interiorTooltip.hidden=!0,this.interiorModal.hidden=!1,this.interiorModal.classList.remove("ready"),this.interiorLoading.hidden=!1,requestAnimationFrame(()=>{this.interiorModal.classList.add("open")}),document.body.classList.add("interior-open"),this.closeRelics()}setInteriorReady(){this.interiorModal.classList.add("ready"),this.interiorLoading.hidden=!0}setInteriorKicker(t){this.interiorKicker.textContent=t}closeInterior(){this.interiorModal.classList.remove("open"),document.body.classList.remove("interior-open"),this.interiorTooltip.hidden=!0,window.setTimeout(()=>{this.interiorModal.hidden=!0,this.interiorModal.classList.remove("ready")},340)}setInteriorActions(t,e){this.interiorActions.innerHTML="",this.interiorActionHandler=e;for(const n of t){const i=document.createElement("button");i.className="interior-action",i.type="button",i.textContent=n.label,i.addEventListener("click",()=>{this.interiorActionHandler&&this.interiorActionHandler(n.id)}),this.interiorActions.appendChild(i)}}showInteriorTooltip(t){if(!t){this.interiorTooltip.hidden=!0,this.interiorTooltip.classList.remove("visible");return}this.interiorTooltip.hidden=!1,this.interiorTooltip.innerHTML=`<strong>${t.title}</strong><span>${t.subtitle||""}</span>`;const e=this.interiorStage.getBoundingClientRect(),n=t.x-e.left,i=t.y-e.top,s=this.interiorTooltip.getBoundingClientRect();let r=n+16,a=i-s.height-10;r+s.width+16>e.width&&(r=n-s.width-16),a<12&&(a=i+18),this.interiorTooltip.style.left=`${Math.round(r)}px`,this.interiorTooltip.style.top=`${Math.round(a)}px`,this.interiorTooltip.classList.add("visible")}setInteriorHint(t){this.interiorHint.textContent=t,this.interiorHint.classList.remove("pulse"),this.interiorHint.offsetWidth,this.interiorHint.classList.add("pulse")}}function mi(o,t){const e=document.createElement("canvas");return e.width=o,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function gi(o,{repeatX:t=1,repeatY:e=1,filter:n=!0}={}){const i=new Di(o);return i.colorSpace=ke,i.wrapS=ws,i.wrapT=ws,i.repeat.set(t,e),n&&(i.minFilter=Wi,i.magFilter=Sn),i.anisotropy=4,i}const sl=new Map;function vi(o,t){return sl.has(o)||sl.set(o,t()),sl.get(o)}function Kr(){return vi("floor",()=>{const{canvas:o,ctx:t}=mi(512,512);t.fillStyle="#8a5f3a",t.fillRect(0,0,512,512);const e=512/8;for(let n=0;n<8;n++){const i=n*e,s=.82+Math.abs(Math.sin(n*12.9898)*.25);t.fillStyle=`rgb(${Math.round(138*s)}, ${Math.round(95*s)}, ${Math.round(58*s)})`,t.fillRect(0,i+2,512,e-4),t.fillStyle="rgba(49, 31, 19, 0.55)",t.fillRect(0,i,512,3),t.fillRect(0,i+e-1.5,512,1.5);const r=n%2?150:340;t.fillRect(r,i,2.5,e),t.fillRect((r+256)%512,i,1.5,e),t.strokeStyle="rgba(68, 44, 26, 0.24)",t.lineWidth=1;for(let a=0;a<15;a++){const l=i+7+(a*37+n*53)%(e-14);t.beginPath(),t.moveTo(0,l);for(let c=0;c<=512;c+=32)t.lineTo(c,l+Math.sin((c+a*31)*.03)*1.7);t.stroke()}for(let a=0;a<2;a++){const l=(n*191+a*233)%480+16,c=i+e*.45+a*12;t.strokeStyle="rgba(58, 36, 21, 0.35)",t.beginPath(),t.ellipse(l,c,11,4.5,.2,0,Math.PI*2),t.stroke()}}for(let n=0;n<1600;n++){const i=Math.random()*512,s=Math.random()*512;t.strokeStyle=Math.random()>.5?`rgba(238, 194, 141, ${.02+Math.random()*.06})`:`rgba(50, 30, 16, ${.02+Math.random()*.07})`,t.lineWidth=.6+Math.random()*2.2,t.beginPath();const r=8+Math.random()*34;t.moveTo(i,s),t.quadraticCurveTo(i+r*.5,s+(Math.random()-.5)*2.4,i+r,s+(Math.random()-.5)*1.6),t.stroke()}return gi(o,{repeatX:2.2,repeatY:2.2})})}function sc(){return vi("wall",()=>{const{canvas:o,ctx:t}=mi(512,512);t.fillStyle="#e8dcc4",t.fillRect(0,0,512,512);for(let e=0;e<2600;e++){const n=Math.random()*512,i=Math.random()*512,s=Math.random()*.05;t.fillStyle=Math.random()>.5?`rgba(255,248,228,${s})`:`rgba(120,96,66,${s})`,t.fillRect(n,i,2+Math.random()*3,2+Math.random()*3)}t.strokeStyle="rgba(154, 126, 88, 0.12)";for(let e=0;e<8;e++)t.beginPath(),t.moveTo(0,e*64+Math.random()*20),t.bezierCurveTo(160,e*64+30,330,e*64-20,512,e*64+12),t.stroke();return gi(o,{repeatX:2,repeatY:1.4})})}function Jr(){return vi("stoneWall",()=>{const{canvas:o,ctx:t}=mi(512,512);t.fillStyle="#6f716c",t.fillRect(0,0,512,512);const e=7,n=512/e;for(let i=0;i<e;i++){let s=i%2?-40:0;for(;s<512;){const r=55+Math.random()*55,a=.72+Math.random()*.34;t.fillStyle=`rgb(${Math.round(116*a)}, ${Math.round(116*a)}, ${Math.round(107*a)})`,t.beginPath();const l=i*n+4,c=n-8;t.roundRect(s+3,l,r-6,c,8),t.fill(),t.strokeStyle="rgba(48, 47, 42, 0.5)",t.lineWidth=2,t.stroke(),t.strokeStyle="rgba(224, 216, 197, 0.1)",t.beginPath(),t.moveTo(s+10,l+8),t.lineTo(s+r-14,l+6),t.stroke(),s+=r}}return gi(o,{repeatX:1.8,repeatY:1.2})})}function co(o="#974d3d"){return vi(`rug-${o}`,()=>{const{canvas:t,ctx:e}=mi(512,512);e.fillStyle=o,e.fillRect(0,0,512,512),e.strokeStyle="#e6c98c",e.lineWidth=12,e.strokeRect(16,16,480,480),e.strokeStyle="rgba(48, 26, 26, 0.65)",e.lineWidth=4,e.strokeRect(32,32,448,448),e.strokeStyle="rgba(237, 210, 154, 0.85)",e.lineWidth=3,e.strokeRect(44,44,424,424),e.fillStyle="rgba(240, 218, 170, 0.8)";for(let n=0;n<24;n++){const i=n/24*Math.PI*2,s=256+Math.cos(i)*220,r=256+Math.sin(i)*220;e.save(),e.translate(s,r),e.rotate(i),e.beginPath(),e.moveTo(0,-9),e.lineTo(7,0),e.lineTo(0,9),e.lineTo(-7,0),e.closePath(),e.fill(),e.restore()}e.strokeStyle="rgba(240, 218, 170, 0.7)",e.lineWidth=5,e.beginPath(),e.arc(256,256,120,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(256,256,54,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(72, 38, 34, 0.65)";for(let n=0;n<8;n++){const i=n/8*Math.PI*2+.3;e.beginPath(),e.ellipse(256+Math.cos(i)*84,256+Math.sin(i)*84,13,6,i,0,Math.PI*2),e.fill()}e.fillStyle="rgba(243, 221, 173, 0.9)",e.beginPath();for(let n=0;n<10;n++){const i=n/10*Math.PI*2-Math.PI/2,s=n%2===0?44:18,r=256+Math.cos(i)*s,a=256+Math.sin(i)*s;n===0?e.moveTo(r,a):e.lineTo(r,a)}e.closePath(),e.fill();for(let n=0;n<500;n++)e.fillStyle=`rgba(30, 18, 15, ${Math.random()*.08})`,e.fillRect(Math.random()*512,Math.random()*512,2,2);for(let n=0;n<512;n+=4)e.strokeStyle=n%8===0?"rgba(255, 240, 212, 0.045)":"rgba(32, 18, 14, 0.05)",e.lineWidth=1,e.beginPath(),e.moveTo(0,n),e.lineTo(512,n+Math.sin(n*.3)*1.2),e.stroke();for(let n=0;n<512;n+=5)e.strokeStyle="rgba(28, 16, 12, 0.035)",e.lineWidth=1,e.beginPath(),e.moveTo(n,0),e.lineTo(n+Math.sin(n*.2)*1.4,512),e.stroke();for(let n=0;n<1800;n++){const i=Math.random()*512,s=Math.random()*512;e.strokeStyle=Math.random()>.5?`rgba(255, 235, 196, ${.04+Math.random()*.1})`:`rgba(40, 22, 18, ${.04+Math.random()*.1})`,e.lineWidth=.7+Math.random()*1.2;const r=2+Math.random()*7;e.beginPath(),e.moveTo(i,s),e.lineTo(i+(Math.random()-.5)*2,s+r),e.stroke()}return gi(t)})}function Tu(){return vi("quilt",()=>{const{canvas:o,ctx:t}=mi(512,512),e=["#a85c50","#d8b071","#7e9c7b","#d9d2b8","#8a6d9b","#c38763"],n=4,i=4,s=512/n;for(let r=0;r<i;r++)for(let a=0;a<n;a++){const l=e[(r*n+a+r)%e.length];t.fillStyle=l,t.fillRect(a*s,r*s,s,s),t.strokeStyle="rgba(246, 236, 208, 0.6)",t.lineWidth=3,t.setLineDash([7,7]),t.strokeRect(a*s+8,r*s+8,s-16,s-16),t.setLineDash([]),t.fillStyle="rgba(255, 246, 220, 0.45)";for(let c=0;c<5;c++){const u=a*s+20+Math.random()*(s-40),h=r*s+20+Math.random()*(s-40);t.beginPath(),t.arc(u,h,2.2,0,Math.PI*2),t.fill()}}t.strokeStyle="rgba(70, 44, 34, 0.25)";for(let r=0;r<60;r++)t.beginPath(),t.moveTo(Math.random()*512,Math.random()*512),t.lineTo(Math.random()*512,Math.random()*512),t.stroke();for(let r=0;r<512;r+=3)t.strokeStyle=r%6===0?"rgba(255, 249, 228, 0.06)":"rgba(52, 34, 26, 0.045)",t.lineWidth=.8,t.beginPath(),t.moveTo(0,r),t.lineTo(512,r+Math.sin(r*.18)*.8),t.stroke();for(let r=0;r<512;r+=3)t.strokeStyle="rgba(46, 30, 24, 0.035)",t.lineWidth=.7,t.beginPath(),t.moveTo(r,0),t.lineTo(r+Math.sin(r*.21)*.6,512),t.stroke();for(let r=0;r<700;r++){const a=Math.random()*512,l=Math.random()*512;t.fillStyle=Math.random()>.5?"rgba(255, 248, 226, 0.1)":"rgba(54, 36, 28, 0.08)",t.fillRect(a,l,1+Math.random()*2,1+Math.random()*2)}return gi(o)})}function D2(){return vi("starChart",()=>{const{canvas:o,ctx:t}=mi(512,512),e=t.createRadialGradient(256,256,20,256,256,320);e.addColorStop(0,"#223452"),e.addColorStop(1,"#101a2e"),t.fillStyle=e,t.fillRect(0,0,512,512),t.strokeStyle="rgba(154, 188, 218, 0.14)",t.lineWidth=1;for(let s=0;s<12;s++)t.beginPath(),t.arc(256,256,30+s*19,0,Math.PI*2),t.stroke();const n=[];for(let s=0;s<70;s++)n.push({x:20+Math.random()*472,y:20+Math.random()*472,r:Math.random()*1.8+.5});const i=[[0,12,24,35,41],[3,9,17,28,33],[50,58,63,59,47]];t.strokeStyle="rgba(214, 229, 255, 0.4)";for(const s of i)t.beginPath(),s.forEach((r,a)=>{const l=n[r];a===0?t.moveTo(l.x,l.y):t.lineTo(l.x,l.y)}),t.stroke();for(const s of n)t.fillStyle="rgba(240, 246, 255, 0.9)",t.beginPath(),t.arc(s.x,s.y,s.r,0,Math.PI*2),t.fill(),t.fillStyle="rgba(160, 200, 255, 0.22)",t.beginPath(),t.arc(s.x,s.y,s.r*3.2,0,Math.PI*2),t.fill();return t.strokeStyle="rgba(188, 209, 238, 0.35)",t.lineWidth=1,t.strokeRect(14,14,484,484),t.fillStyle="rgba(219, 230, 246, 0.65)",t.font="italic 16px Georgia",t.fillText("a chart of small heavens",30,490),gi(o)})}function Lo(o="day"){return vi(`window-${o}`,()=>{const{canvas:t,ctx:e}=mi(320,420),n=o==="night",i=e.createLinearGradient(0,0,0,420);if(n?(i.addColorStop(0,"#091226"),i.addColorStop(.5,"#1c2c4a"),i.addColorStop(1,"#5b5c71")):(i.addColorStop(0,"#7aa8cf"),i.addColorStop(.4,"#c6d8df"),i.addColorStop(.72,"#f3c893"),i.addColorStop(1,"#dd9a70")),e.fillStyle=i,e.fillRect(0,0,320,420),n){for(let r=0;r<90;r++){const a=Math.random()*320,l=Math.random()*300,c=Math.random()*1.7+.3;e.fillStyle=`rgba(240, 244, 255, ${.35+Math.random()*.6})`,e.beginPath(),e.arc(a,l,c,0,Math.PI*2),e.fill()}const s=e.createRadialGradient(235,100,4,235,100,60);s.addColorStop(0,"rgba(255, 252, 235, 1)"),s.addColorStop(.35,"rgba(238, 243, 255, 0.95)"),s.addColorStop(1,"rgba(180, 205, 255, 0)"),e.fillStyle=s,e.beginPath(),e.arc(235,100,60,0,Math.PI*2),e.fill(),e.fillStyle="#eef3ff",e.beginPath(),e.arc(235,100,21,0,Math.PI*2),e.fill()}else{const s=e.createRadialGradient(225,120,3,225,120,70);s.addColorStop(0,"rgba(255, 250, 220, 1)"),s.addColorStop(.3,"rgba(255, 236, 178, 0.95)"),s.addColorStop(1,"rgba(255, 220, 150, 0)"),e.fillStyle=s,e.beginPath(),e.arc(225,120,70,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.4)";for(const[r,a,l]of[[80,95,1],[140,70,.7],[260,165,.5]])e.beginPath(),e.ellipse(r,a,34*l,13*l,.03,0,Math.PI*2),e.ellipse(r+24*l,a-7*l,24*l,9*l,.03,0,Math.PI*2),e.fill()}e.fillStyle=n?"rgba(19, 24, 35, 0.92)":"rgba(78, 91, 73, 0.85)",e.beginPath(),e.ellipse(160,296,105,24,0,0,Math.PI*2),e.fill(),e.beginPath(),e.moveTo(60,296),e.quadraticCurveTo(150,390,255,300),e.closePath(),e.fill(),e.fillStyle=n?"rgba(13, 18, 27, 0.9)":"rgba(46, 60, 45, 0.9)",e.beginPath(),e.ellipse(160,293,106,19,0,0,Math.PI*2),e.fill(),e.fillStyle=n?"#151d2a":"#4f6a4b";for(const[s,r,a]of[[120,262,1],[165,268,1.25],[205,264,.8]])e.beginPath(),e.moveTo(s,r+12*a),e.lineTo(s-9*a,r-10*a),e.lineTo(s+9*a,r-10*a),e.closePath(),e.fill();if(!n){e.fillStyle="rgba(92, 112, 96, 0.7)";for(const[s,r]of[[140,286],[175,288],[190,283]])e.fillRect(s,r,8,6)}return e.fillStyle="rgba(30, 35, 38, 0.2)",e.fillRect(0,0,320,10),e.fillRect(0,410,320,10),e.fillRect(0,0,10,420),e.fillRect(310,0,10,420),gi(t)})}function Ed(){return vi("painting",()=>{const{canvas:o,ctx:t}=mi(320,240),e=t.createLinearGradient(0,0,0,240);e.addColorStop(0,"#9dbfd3"),e.addColorStop(.6,"#f2d3a1"),e.addColorStop(1,"#b6945d"),t.fillStyle=e,t.fillRect(0,0,320,240),t.fillStyle="#e8c386",t.beginPath(),t.arc(240,70,28,0,Math.PI*2),t.fill();const n=[["#6d835a",130],["#566c49",155],["#3f5236",180]];for(const[i,s]of n)t.fillStyle=i,t.beginPath(),t.moveTo(0,240),t.lineTo(0,s),t.quadraticCurveTo(70,s-30,150,s+4),t.quadraticCurveTo(235,s+35,320,s-8),t.lineTo(320,240),t.closePath(),t.fill();t.fillStyle="#3b4a31",t.beginPath(),t.arc(98,145,34,0,Math.PI*2),t.fill(),t.fillRect(95,155,6,34),t.fillStyle="rgba(243, 231, 202, 0.65)";for(let i=0;i<40;i++)t.fillRect(Math.random()*320,40+Math.random()*160,1.5,4);return t.strokeStyle="rgba(64, 48, 29, 0.3)",t.lineWidth=2,t.strokeRect(2,2,316,236),gi(o)})}function I2(){return vi("tile",()=>{const{canvas:o,ctx:t}=mi(512,512);t.fillStyle="#514f4a",t.fillRect(0,0,512,512);const e=128;for(let n=0;n<4;n++)for(let i=0;i<4;i++){const s=.8+Math.random()*.3;t.fillStyle=`rgb(${Math.round(100*s)}, ${Math.round(101*s)}, ${Math.round(95*s)})`,t.beginPath(),t.roundRect(i*e+4,n*e+4,e-8,e-8,5),t.fill(),t.strokeStyle="rgba(230, 224, 208, 0.08)",t.strokeRect(i*e+12,n*e+12,e-24,e-24);for(let r=0;r<6;r++)t.strokeStyle="rgba(36, 35, 32, 0.18)",t.beginPath(),t.moveTo(i*e+15+Math.random()*90,n*e+15),t.lineTo(i*e+15+Math.random()*90,n*e+e-15),t.stroke()}return gi(o,{repeatX:1.6,repeatY:1.6})})}function Ec(){return vi("glow",()=>{const{canvas:o,ctx:t}=mi(128,128),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,240,200,0.85)"),e.addColorStop(.7,"rgba(255,200,120,0.25)"),e.addColorStop(1,"rgba(255,190,100,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),gi(o)})}function dt(o,t={}){return new bt({color:o,roughness:.88,metalness:0,...t})}function ft(o,t,e,n,i,s,r,a,l={}){const c=new D(new _e(t,e,n),i);return c.position.set(s,r,a),c.rotation.set(l.rx||0,l.ry||0,l.rz||0),c.castShadow=l.castShadow!==!1,c.receiveShadow=l.receiveShadow!==!1,o.add(c),c}function Ct(o,t,e,n,i,s,r,a,l={}){const c=new D(new Ut(t,e,n,l.segments||14,1,l.openEnded||!1),i);return c.position.set(s,r,a),c.rotation.set(l.rx||0,l.ry||0,l.rz||0),c.castShadow=l.castShadow!==!1,c.receiveShadow=l.receiveShadow!==!1,o.add(c),c}function se(o,t,e,n,i,s,r={}){const a=new D(new he(t,r.widthSegments||16,r.heightSegments||12),e);return a.position.set(n,i,s),a.scale.set(r.sx||1,r.sy||1,r.sz||1),a.castShadow=r.castShadow!==!1,a.receiveShadow=r.receiveShadow!==!1,o.add(a),a}function xe(o,t,e,n,i,s,r,a={}){const l=new D(new $e(t,e,a.radialSegments||8,a.tubularSegments||24),n);return l.position.set(i,s,r),l.rotation.set(a.rx||0,a.ry||0,a.rz||0),l.castShadow=a.castShadow!==!1,l.receiveShadow=a.receiveShadow!==!1,o.add(l),l}const U2=new me({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1});function bn(o,{id:t,x:e,y:n,z:i,radius:s=.4,title:r,subtitle:a,label:l,actionId:c}){const u=new D(new he(s,8,6),U2);return u.position.set(e,n,i),u.userData.hotspot={id:t,title:r,subtitle:a,label:l,actionId:c||t},u.renderOrder=0,o.add(u),u}function Eu(o,t,e=.03){const n=o/2,i=new ti;i.moveTo(-n,0),i.lineTo(n,0),i.lineTo(n,t-n),i.absarc(0,t-n,n,0,Math.PI,!1),i.lineTo(-n,0);const s=new _s(i,{depth:e,bevelEnabled:!1,curveSegments:18});s.translate(0,-t/2,-e/2);const r=s.attributes.position,a=s.attributes.uv;for(let l=0;l<r.count;l++)a.setXY(l,r.getX(l)/o+.5,r.getY(l)/t+.5);return a.needsUpdate=!0,s}function Ad({width:o=1.25,height:t=1.9,glassMaterial:e,frameMaterial:n,depth:i=.08}){const s=new et,r=new D(Eu(o+.16,t+.16,Math.max(.14,i)),n);r.position.z=-.085,r.castShadow=!0,s.add(r);const a=new D(Eu(o,t,.02),e);a.position.z=.018,a.receiveShadow=!0,s.add(a);const l=new D(new _e(.045,t*.9,.04),n);l.position.set(0,-.03,.05),s.add(l);const c=new D(new _e(o*.92,.045,.04),n);c.position.set(0,.06,.05),s.add(c);const u=new D(new _e(o+.28,.08,.24),n);return u.position.set(0,-t/2-.06,.04),u.castShadow=!0,s.add(u),{group:s,glass:a}}function Ac(o,{x:t=0,y:e=0,z:n=0,scale:i=1,light:s=!0,lightColor:r="#ff9c4a",intensity:a=2.2}={}){const l=new et;l.position.set(t,e,n),o.add(l);const c=[{color:"#ffdd9a",h:.34,r:.1,opacity:.95},{color:"#ffac4d",h:.44,r:.13,opacity:.8},{color:"#e8622e",h:.52,r:.17,opacity:.55}],u=[];for(const f of c){const g=new D(new Oe(f.r,f.h,7),new me({color:f.color,transparent:!0,opacity:f.opacity,blending:Te,depthWrite:!1,toneMapped:!1}));g.position.y=f.h/2,l.add(g),u.push(g)}l.scale.setScalar(i);let h=null;s&&(h=new On(r,a,5.5,2),h.position.set(0,.35*i,0),l.add(h));function d(f,g=1){const v=.85+Math.sin(f*9.1)*.09+Math.sin(f*17.3+1.7)*.06;for(let p=0;p<u.length;p++){const m=u[p],x=Math.sin(f*(7+p*2.3)+p*2.1)*.08;m.scale.set(.9+x*.3+(g-1)*.16,v*(1+p*.07)*g,.9+x*.3),m.rotation.z=Math.sin(f*4.3+p)*.08,m.rotation.x=Math.cos(f*3.7+p*1.3)*.07}h&&(h.intensity=a*v*g)}return{group:l,update:d,light:h,flames:u}}function Cd(o,{x:t=0,y:e=0,z:n=0,count:i=10,color:s="#eee7db",size:r=.34,rise:a=1.25,spread:l=.2,speed:c=.22,opacity:u=.24}={}){const h=new et;h.position.set(t,e,n),o.add(h);const d=[];for(let g=0;g<i;g++){const v=new mn({map:Ec(),color:s,transparent:!0,opacity:0,depthWrite:!1,blending:ni}),p=new rn(v);p.userData.phase=g/i*.9+Math.random()*.1,p.userData.speed=c*(.8+Math.random()*.4),p.userData.sway=.15+Math.random()*.2,p.userData.phase2=Math.random()*Mt,h.add(p),d.push(p)}function f(g,v=1){for(const p of d){const m=(g*p.userData.speed+p.userData.phase)%1,x=p.userData.sway;p.position.set(Math.sin(g*.7+p.userData.phase2)*x*(.3+m)+(p.userData.phase2-Math.PI)*.02,m*a,Math.cos(g*.53+p.userData.phase2)*x*.4);const y=r*(.35+m*1.65);p.scale.setScalar(y),p.material.opacity=Math.sin(Math.PI*Math.min(1,m*1.08))*u*v,p.material.rotation=g*.12+p.userData.phase2}}return{group:h,update:f}}function ji(o,t="48px Georgia"){const e=`glyph:${o}:${t}`;if(ji.cache.has(e))return ji.cache.get(e);const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d");i.clearRect(0,0,128,128),i.font=t,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffffff",i.shadowColor="rgba(255, 235, 190, 0.85)",i.shadowBlur=12,i.fillText(o,64,68);const s=new Di(n);return s.colorSpace=ke,ji.cache.set(e,s),s}ji.cache=new Map;function Pd(o,{glyphs:t=["♪","♫"],color:e="#ffe2a2",count:n=7,origin:i=new S,rise:s=1.7,radius:r=.5,speed:a=.35,size:l=.22}={}){const c=new et;c.position.copy(i),o.add(c);const u=[];for(let d=0;d<n;d++){const f=new mn({map:ji(t[d%t.length]),color:e,transparent:!0,opacity:0,depthWrite:!1,blending:Te,toneMapped:!1}),g=new rn(f);g.userData.phase=d/n+Math.random()*.08,g.userData.angle=Math.random()*Mt,g.userData.radius=r*(.4+Math.random()*.8),g.userData.speed=a*(.8+Math.random()*.5),c.add(g),u.push(g)}function h(d,f=1){for(const g of u){const v=(d*g.userData.speed+g.userData.phase)%1,p=g.userData.angle+v*2.4;g.position.set(Math.cos(p)*g.userData.radius*(.7+v*.7),v*s,Math.sin(p)*g.userData.radius*.55),g.scale.setScalar(l*(.7+v*.8)),g.material.opacity=Math.sin(Math.PI*Math.min(1,v*1.05))*f,g.material.rotation=Math.sin(d*1.2+g.userData.angle)*.15}}return{group:c,update:h}}function N2(o){const t=new et;o.add(t);const e=dt("#c98248",{roughness:.95}),n=dt("#e3b37a",{roughness:.95}),i=dt("#5c3a28",{roughness:.9}),s=se(t,.23,e,0,.16,0,{sx:1.25,sy:.82,sz:.95});se(t,.16,n,.02,.1,.13,{sx:1.1,sy:.55,sz:.5});const r=new et;r.position.set(.19,.28,.12),t.add(r),se(r,.14,e,0,0,0,{sx:1,sy:.92,sz:.94}),se(r,.08,n,.025,-.035,.09,{sy:.8,sz:.65});for(const f of[-1,1]){const g=new D(new Oe(.055,.11,4),e);g.position.set(.13*f,.12,-.02),g.rotation.z=-.22*f,r.add(g);const v=new D(new Oe(.028,.06,4),n);v.position.set(.13*f,.12,.006),v.rotation.z=-.22*f,r.add(v);const p=ft(r,.035,.012,.01,i,.085*f,.02,.13,{castShadow:!1});p.rotation.z=.25*f;for(let m=0;m<2;m++){const x=new D(new Ut(.0025,.0025,.16,3),i);x.position.set(.11*f,-.025+m*.025,.12),x.rotation.z=Math.PI/2+f*(m?.2:-.2),x.rotation.y=.4*f,r.add(x)}}const a=new Mc([new S(-.22,.12,.02),new S(-.38,.1,.12),new S(-.44,.2,.26),new S(-.32,.32,.32)]),l=new D(new ao(a,12,.035,5,!1),e);l.castShadow=!0,t.add(l);for(let f=0;f<4;f++){const g=se(t,.05,n,.24+f%2*.1,.035,-.12+Math.floor(f/2)*.22,{sx:1.5,sy:.55,sz:.9});g.castShadow=!0}const c=Pd(t,{glyphs:["♥"],color:"#ff9db0",count:5,origin:new S(.1,.3,.1),rise:.9,radius:.35,speed:.33,size:.15}),u={pet:-1,stretch:0};function h(){u.pet=0,u.stretch=0}function d(f,g){const v=1+Math.sin(f*1.3)*.025;if(s.scale.set(1.25*v,.82*v,.95),l.rotation.y=Math.sin(f*.8)*.12,r.rotation.x=Math.sin(f*.35)*.05,u.pet>=0){u.pet+=g;const p=ae(u.pet/1.9,0,1),m=Math.sin(ae(p*5,0,Math.PI))*.05;t.position.y=m,r.rotation.z=Math.sin(f*10)*.12*(1-p),c.update(f*1.8,Math.sin(Math.PI*p)),p>=1&&(u.pet=-1)}else t.position.y=0,r.rotation.z=0,c.update(f,0)}return{group:t,update:d,trigger:h,state:u}}function Cc(o,{warm:t="#ffbd7c",intensity:e=2.2,windowColor:n="#ffd9a3",windowIntensity:i=.7}={}){const s=new ud("#ffe4c4","#40342c",.62);o.add(s);const r=new pd("#ffe9cf",.28);o.add(r);const a=new On(t,e,13,2);a.position.set(0,2.75,1.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.bias=-.0015,a.shadow.normalBias=.03,a.shadow.camera.far=12,o.add(a);const l=new On(n,i,8,2);l.position.set(0,2,-2.2),o.add(l);const c=new On("#ffd7a8",4.2,12,2);return c.position.set(0,2.15,3.2),o.add(c),{hemi:s,ambient:r,main:a,windowLight:l,fill:c}}function Au({count:o=100,width:t=2.5,height:e=1.8,z:n=0,color:i="#dbe9ff",seed:s=1}={}){const r=(()=>{let p=s;return()=>(p=p*16807%2147483647,(p-1)/2147483646)})(),a=new et,l=new Float32Array(o*3);for(let p=0;p<o;p++)l[p*3]=(r()-.5)*t,l[p*3+1]=(r()-.5)*e,l[p*3+2]=n+(r()-.5)*.1;const c=new ie;c.setAttribute("position",new ge(l,3));const u=new Fo({color:i,size:.035,transparent:!0,opacity:0,depthWrite:!1,blending:Te,map:Ec(),sizeAttenuation:!0,toneMapped:!1}),h=new Qi(c,u);a.add(h);const d=new Yr({color:"#9dc4ff",transparent:!0,opacity:0,blending:Te,depthWrite:!1,toneMapped:!1}),f=new et,g=[[0,7,15,24,32],[4,12,21,27,38],[55,64,72,81,90]];for(const p of g){const m=[];for(let y=0;y<p.length-1;y++){const _=p[y]%o,E=p[y+1]%o;m.push(l[_*3],l[_*3+1],l[_*3+2]),m.push(l[E*3],l[E*3+1],l[E*3+2])}const x=new ie;x.setAttribute("position",new Dt(m,3)),f.add(new Qu(x,d.clone()))}a.add(f);function v(p){u.opacity=p;for(const m of f.children)m.material.opacity=p*.65;a.visible=p>.005}return v(0),{group:a,points:h,lines:f,setOpacity:v,material:u}}function z2(o={}){const t=new ta;t.fog=new ho("#261d17",.026);const e=dt("#d9c4a7",{map:dn("#7d5638","#523522"),bumpMap:dn("#7d5638","#523522"),bumpScale:.02,roughness:.9}),n=dt("#e2d3bd",{map:dn("#4b3320","#2b1a0e"),bumpMap:dn("#4b3320","#2b1a0e"),bumpScale:.02,roughness:.92}),i=dt("#ffffff",{map:Kr(),bumpMap:Kr(),bumpScale:.012,roughness:.86}),s=dt("#ffffff",{map:sc(),roughness:.97}),r=dt("#d7bf99",{roughness:.98}),a=dt("#d8cec0",{map:Jr(),roughness:.95}),l=dt("#8a6a45",{roughness:.9}),c=dt("#3b3833",{roughness:.5,metalness:.55}),u=dt("#bd9552",{roughness:.36,metalness:.6}),h=dt("#b56e42",{roughness:.4,metalness:.5}),d=dt("#efe2c9",{roughness:.9}),f=dt("#ffffff",{map:ic("#f1e6d0","#d8c9ad"),roughness:1}),g=ft(t,7.2,.24,6.2,i,0,-.12,0,{receiveShadow:!0});g.receiveShadow=!0,ft(t,7.2,3.3,.25,s,0,1.65,-3.1),ft(t,.25,3.3,6.2,s,-3.6,1.65,0),ft(t,.25,3.3,6.2,s,3.6,1.65,0),ft(t,7.2,.18,6.2,r,0,3.4,0);for(const N of[-3.55,-1.9,.1,2,3.55])ft(t,.16,3.26,.18,n,N,1.63,-2.96);ft(t,7.1,.2,.22,n,0,2.62,-2.96),ft(t,7.1,.16,.22,n,0,.16,-2.94);for(const N of[-2.4,-.65,1.15,2.75])ft(t,.15,3.28,.16,n,-3.47,1.64,N),ft(t,.15,3.28,.16,n,3.47,1.64,N);ft(t,.2,.22,6,n,-3.46,2.65,0),ft(t,.2,.22,6,n,3.46,2.65,0);for(const N of[-1.55,.4,2.2])ft(t,7.02,.17,.2,n,0,3.24,N);ft(t,.18,.16,5.8,n,0,3.16,0),ft(t,7.02,.08,.08,l,0,.05,-2.98);const v=new et;t.add(v),ft(v,2.4,.18,.95,a,-1.45,.09,-2.55),ft(v,.42,1.32,.6,a,-2.44,.75,-2.72),ft(v,.42,1.32,.6,a,-.46,.75,-2.72),ft(v,2.4,.38,.62,a,-1.45,1.48,-2.72),ft(v,2.1,1.7,.52,a,-1.45,2.53,-2.8),ft(v,1.18,.92,.16,dt("#171310",{roughness:1}),-1.45,.5,-2.96),ft(v,1.86,.1,.68,n,-1.45,1.7,-2.6),ft(v,.1,1.1,.7,n,-2.2,.55,-2.6),ft(v,.1,1.1,.7,n,-.7,.55,-2.6);for(let N=0;N<5;N++){const ct=Ct(v,.07,.08+Math.random()*.02,.65,e,-1.45+(Math.random()-.5)*.2,.2+N*.045,-2.42+N%2*.08,{rx:Math.PI/2,rz:Math.PI/2,segments:7});ct.rotation.z=Math.PI/2}for(let N=0;N<5;N++)ft(v,.02,.44,.02,c,-1.8+N*.17,.38,-2.32);const p=Ac(v,{x:-1.45,y:.16,z:-2.45,scale:1.35,intensity:2.5});ft(v,.08,.08,1.1,c,-1.45,1.68,-2.55,{rz:0}),Ct(v,.012,.012,.44,c,-1.45,1.44,-2.15);const m=new et;m.position.set(-1.45,1.13,-2.15),v.add(m),se(m,.23,h,0,0,0,{sy:.88,sz:1.05}),Ct(m,.21,.23,.06,h,0,.1,0,{segments:18}),Ct(m,.05,.06,.1,h,0,.16,0);const x=Ct(m,.035,.055,.32,h,.24,.06,0,{rz:-.9,segments:8});x.rotation.z=-1.05,xe(m,.2,.018,c,0,.23,0,{rx:Math.PI/2,rz:0,tubularSegments:20}),se(m,.035,u,0,.23,0);const y=Cd(m,{x:.28,y:.1,z:.02,count:9,size:.27,rise:1.1,speed:.28,opacity:.2,color:"#f2ebdf"}),_=bn(m,{id:"kettle",x:0,y:.03,z:0,radius:.33,title:"The copper kettle",subtitle:"Still warm from this morning.",label:"Put the kettle on"});Ct(v,.055,.06,.13,u,-2.05,1.8,-2.56),Ct(v,.05,.055,.22,dt("#6d8b79",{roughness:.85}),-1.92,1.85,-2.55);const E=new et;E.position.set(-2.45,1.76,-2.5),v.add(E),Ct(E,.045,.05,.17,d,0,.085,0);const T=new D(new Oe(.025,.075,6),new me({color:"#ffd88f",transparent:!0,opacity:.95,blending:Te,depthWrite:!1,toneMapped:!1}));T.position.y=.21,E.add(T);const C=new On("#ffb562",.4,3,2);C.position.set(-2.45,2.05,-2.45),v.add(C);for(let N=0;N<3;N++)se(v,.05,dt(["#8c5d3d","#6e4a34","#b07949"][N],{roughness:1}),-1.05+N*.12,1.8,-2.55);const R=new et;R.position.set(-1.45,2.16,-3.02),v.add(R),Ct(R,.2,.2,.055,d,0,0,0,{rx:Math.PI/2,segments:24}),xe(R,.2,.025,n,0,0,.02,{rx:0,ry:0,rz:0});for(let N=0;N<12;N++){const ct=N/12*Math.PI*2;ft(R,.012,.035,.012,n,Math.cos(ct)*.15,Math.sin(ct)*.15,.045,{rz:-ct})}ft(R,.018,.1,.012,n,0,.03,.055,{rz:.5}),ft(R,.014,.14,.012,n,0,.05,.058,{rz:0});const w=new et;w.position.set(3.46,1.95,-.55),w.rotation.y=-Math.PI/2,t.add(w);const M=new bt({map:o.windowTexture||Lo("day"),emissive:new Z("#ffd49b"),emissiveIntensity:o.windowTexture?.08:.34,roughness:o.windowTexture?.22:.7,metalness:o.windowTexture?.12:0});M.userData.live=!!o.windowTexture;const L=Ad({width:1.25,height:1.8,glassMaterial:M,frameMaterial:n,depth:.1});w.add(L.group);const U=dt("#ffffff",{map:ic("#c58c62","#9a6848"),roughness:1,side:oe});for(const N of[-1,1]){const ct=ft(w,.34,2.15,.08,U,N*.73,.02,.16);ct.rotation.z=N*.05,xe(w,.05,.018,u,N*.76,-.12,.2,{rx:Math.PI/2})}Ct(w,.022,.022,1.75,n,0,1.08,.13,{rz:Math.PI/2}),Ct(w,.07,.1,.17,dt("#b46c4f",{roughness:.9}),.45,-.98,.06);const O=new et;O.position.set(.45,-.9,.1),w.add(O);for(let N=0;N<5;N++){const ct=se(O,.08,dt("#57784f",{roughness:.95}),Math.cos(N*2.2)*.06,.08+N*.015,Math.sin(N*2.2)*.06,{sx:1.4,sy:.55,sz:.8});ct.rotation.z=.4}const j=bn(w,{id:"window",x:0,y:0,z:.2,radius:.75,title:"The little window",subtitle:"The island keeps drifting by.",label:"Look outside"}),H=new et;H.position.set(-2.35,0,-1.18),t.add(H),ft(H,2,.22,1.5,n,0,.3,0),ft(H,.14,1.05,1.62,n,-1.04,.6,0),ft(H,1.78,.27,1.32,f,0,.51,0),ft(H,1.5,.08,1.35,dt("#ffffff",{map:Tu(),bumpMap:Tu(),bumpScale:.012,roughness:1}),.13,.68,0),ft(H,.2,.16,1.24,f,-.77,.68,0);for(const N of[-.32,.32])ft(H,.48,.15,.5,f,-.53,.78,N,{ry:.02});ft(H,2.06,.09,1.58,n,0,.19,0),ft(H,.75,.05,1.44,dt("#ffffff",{map:to("#ba6c58","#94513f"),roughness:1}),.62,.72,0),xe(H,.11,.015,n,-1.04,1.1,0,{rx:0,ry:Math.PI/2,rz:0,tubularSegments:18});const Y=new et;Y.position.set(-3.28,2.35,-.4),t.add(Y),xe(Y,.21,.014,n,0,0,0,{ry:Math.PI/2,rx:0}),xe(Y,.13,.008,u,0,0,0,{ry:Math.PI/2,rx:0});for(let N=0;N<7;N++){const ct=N/7*Math.PI*2;ft(Y,.02,.17,.02,d,Math.cos(ct)*.17,Math.sin(ct)*.17-.07,.02,{rz:ct+.2})}const it=bn(H,{id:"bed",x:0,y:.75,z:0,radius:.8,title:"A quilted nest",subtitle:"Smells of lavender and woodsmoke.",label:"Rest a moment"}),$=new D(new sn(1,48),new bt({map:co(),bumpMap:co(),bumpScale:.014,roughness:1,side:oe,polygonOffset:!0,polygonOffsetFactor:-1}));$.rotation.x=-Math.PI/2,$.scale.set(2,1.32,1),$.position.set(.55,.015,.1),$.receiveShadow=!0,t.add($);const pt=new et;pt.position.set(.5,0,-1.42),pt.rotation.y=.62,t.add(pt);const St=dt("#ffffff",{map:to("#8b5541","#6e4030"),roughness:1}),At=dt("#ffffff",{map:to("#b3735a","#8f5743"),roughness:1});ft(pt,.95,.24,.85,St,0,.35,0),ft(pt,.82,.12,.72,At,0,.5,.02),ft(pt,.95,.85,.22,St,0,.8,-.37,{rx:-.13}),ft(pt,.92,.13,.2,At,0,.78,-.24,{rx:-.13});for(const N of[-1,1])ft(pt,.18,.42,.82,St,N*.5,.55,.02),ft(pt,.19,.08,.76,At,N*.5,.77,.02),ft(pt,.08,.2,.08,n,N*.37,.1,.28),ft(pt,.08,.2,.08,n,N*.37,.1,-.28);ft(pt,1.2,.05,.95,dt("#6e8b78",{roughness:1}),-.04,.57,.16,{ry:.15});const Ot=N2(pt);Ot.group.position.set(-.04,.56,.15),Ot.group.rotation.y=-.5,Ot.group.scale.setScalar(.92);const Qt=bn(pt,{id:"cat",x:-.02,y:.78,z:.15,radius:.36,title:"Marmalade",subtitle:"A cat with nowhere to be.",label:"Pet the cat"}),Bt=new et;Bt.position.set(1.55,0,.9),t.add(Bt),Ct(Bt,.68,.68,.07,e,0,.79,0,{segments:24}),Ct(Bt,.09,.12,.72,n,0,.4,0),Ct(Bt,.38,.44,.05,n,0,.045,0,{segments:16}),Ct(Bt,.5,.5,.012,d,0,.833,0,{segments:24});const Yt=new et;Yt.position.set(1.32,.89,.82),t.add(Yt),se(Yt,.12,dt("#7f9b90",{roughness:.5}),0,.06,0,{sy:.78}),Ct(Yt,.04,.05,.09,dt("#7f9b90",{roughness:.5}),.1,.09,0,{rz:-.7}),xe(Yt,.06,.012,dt("#7f9b90",{roughness:.5}),-.11,.08,0,{rx:0,rz:0});const nt=new et;nt.position.set(1.82,.87,1.13),t.add(nt),Ct(nt,.05,.042,.09,d,0,.045,0,{segments:12}),xe(nt,.032,.009,d,.055,.05,0,{rz:0,rx:0});const lt=nt.clone();lt.position.set(1.45,.87,1.28),t.add(lt),ft(Bt,.3,.025,.2,d,-.2,.86,.28,{ry:.3}),se(Bt,.05,dt("#a87845",{roughness:1}),-.2,.9,.28,{sy:.7});const Pt=new et;Pt.position.set(1.55,.86,.86),t.add(Pt),Ct(Pt,.04,.045,.16,d,0,.08,0);const kt=new D(new Oe(.022,.065,7),new me({color:"#ffd68f",transparent:!0,opacity:.95,blending:Te,depthWrite:!1,toneMapped:!1}));kt.position.y=.19,Pt.add(kt);const zt=new On("#ffbb66",.5,3,2);zt.position.y=.22,Pt.add(zt);const re=bn(Pt,{id:"candle",x:0,y:.15,z:0,radius:.25,title:"A squat candle",subtitle:"It has burned for years without shortening.",label:"Touch the flame"});for(const[N,ct,Tt]of[[.62,1.35,.4],[2.2,1.55,-.3]]){const mt=new et;mt.position.set(N,0,ct),mt.rotation.y=Tt,t.add(mt),Ct(mt,.2,.22,.06,At,0,.46,0,{segments:14});for(const[$t,F]of[[-.13,.13],[.13,.13],[-.13,-.13],[.13,-.13]])ft(mt,.035,.46,.035,n,$t,.23,F)}Ct(t,.012,.012,.62,c,1.55,2.96,.9);const le=new et;le.position.set(1.55,2.56,.9),t.add(le),xe(le,.2,.02,c,0,0,0,{rx:Math.PI/2,rz:0}),se(le,.13,dt("#ffdc9d",{emissive:new Z("#ffae57"),emissiveIntensity:1.5,roughness:.4}),0,-.14,0),Ct(le,.02,.1,.13,h,0,.03,0);const I=new On("#ffbe74",1.1,5.5,2);I.position.set(1.55,2.35,.9),t.add(I),ft(t,.6,.07,.6,e,1.55,2.72,.9);const ot=new et;ot.position.set(1.55,0,-2.92),t.add(ot),ft(ot,2.6,.08,.32,e,0,1.62,0),ft(ot,2.6,.08,.32,e,0,2.25,0);for(const N of[-1.15,.1,1.15])ft(ot,.07,.5,.25,n,N,1.86,0);const rt=["#8c5a4a","#5f7d6a","#b28b4f","#6b6b8c","#a8743f","#7d5b70"];for(let N=0;N<10;N++){const ct=.22+Math.random()*.12;ft(ot,.07+Math.random()*.035,ct,.2,dt(rt[N%rt.length],{roughness:.9}),-1.1+N*.115,1.66+ct/2,.02,{rz:N===5?-.12:0})}for(let N=0;N<3;N++){const ct=new et;ct.position.set(-.2+N*.38,2.3,.01),ot.add(ct),Ct(ct,.08,.085,.19,dt("#a8c4b0",{roughness:.15,transparent:!0,opacity:.45}),0,.095,0,{segments:14}),Ct(ct,.09,.09,.035,u,0,.21,0),se(ct,.055,dt(["#cf9b5e","#8fa86c","#a4b68b"][N],{roughness:1}),0,.07,0,{sy:.75})}Ct(ot,.08,.1,.14,dt("#9a6b4e",{roughness:.9}),.85,1.72,.02);for(let N=0;N<4;N++)se(ot,.09,dt("#5f7c50",{roughness:.95}),.85+Math.cos(N*2.1)*.08,1.9+N*.035,.02+Math.sin(N*2.1)*.06,{sx:1.3,sy:.4,sz:.8});const Q=new et;Q.position.set(2.35,2.72,-3),t.add(Q),ft(Q,.82,.62,.06,n,0,0,0);const st=new D(new Rn(.72,.52),new bt({map:Ed(),roughness:.85}));st.position.z=.035,Q.add(st);const wt=bn(Q,{id:"painting",x:0,y:0,z:.1,radius:.38,title:"A small painting",subtitle:"The island, from a little farther away.",label:"Study the painting"});Ct(t,.22,.18,.24,dt("#b99a6e",{roughness:1}),2.75,.12,2.35,{segments:12}),xe(t,.18,.022,n,2.75,.24,2.35,{rx:Math.PI/2});for(const[N,ct,Tt]of[[-2.5,2.3,.25],[-2.2,2.36,-.1]]){const mt=new et;mt.position.set(N,0,ct),mt.rotation.y=Tt,t.add(mt),ft(mt,.15,.34,.17,n,0,.17,0),ft(mt,.15,.12,.34,n,0,.06,.09),xe(mt,.07,.015,dt("#8a6a45",{roughness:1}),0,.33,0,{rx:Math.PI/2})}ft(t,1.1,.025,.6,dt("#a9885f",{roughness:1}),.35,.015,2.72);const at=dt("#5f7a4e",{roughness:.95}),xt=dt("#b85d44",{roughness:.8});for(let N=0;N<30;N++){const ct=-3.1+N/29*6.2,Tt=-1.55+Math.sin(N*.9)*.28,mt=se(t,.055,at,ct,3.1+Math.sin(N*1.7)*.04,Tt,{sx:1.7,sy:.4,sz:.7,castShadow:!1});mt.rotation.z=Math.sin(N)*.8,N%4===0&&se(t,.025,xt,ct,3.07,Tt,{castShadow:!1})}for(let N=0;N<8;N++){const ct=-2.8+N*.8,Tt=new D(new he(.026,6,5),new me({color:"#ffd69a",toneMapped:!1}));Tt.position.set(ct,2.99,-1.25+Math.sin(N*2.1)*.2),t.add(Tt)}const Xt=Cc(t,{warm:"#ffbd7c",intensity:2.35,windowColor:"#ffd7a0",windowIntensity:.8});Xt.windowLight.position.set(2.7,2.1,-.4);let Vt=1,P=0,b=0,B=!1,q=!0,ut=1;const tt=[{id:"kettle",label:"Put the kettle on"},{id:"fire",label:"Stoke the fire"},{id:"cat",label:"Pet the cat"},{id:"window",label:"Look outside"}],Nt={kettle:"The kettle begins to murmur, then sing.",fire:"The fire leans up the chimney and settles, content.",cat:"Marmalade stretches, purrs, and pretends not to notice you.",window:"The window holds a small, moving piece of the sky.",bed:"The quilt is warm. The pillow smells of summer.",candle:"The flame bends toward you, as if listening.",painting:"The island in the painting has one more tree than it should."};function gt(N){return N==="kettle"?(b=4.6,Vt=Math.max(Vt,1.15)):N==="fire"?(P=4.2,Vt=1.65):N==="cat"?Ot.trigger():N==="window"?(B=!B,M.userData.live||(M.map=Lo(B?"night":"day")),M.emissiveIntensity=B?.6:M.userData.live?.08:.34,M.needsUpdate=!0,Xt.windowLight.color.set(B?"#a9c5ff":"#ffd7a0")):N==="candle"&&(q=!q,kt.visible=q,zt.intensity=q?.5:0),Nt[N]||"The cottage breathes quietly around you."}function Ft(N,ct){P=Math.max(0,P-N),Vt+=((P>0?1.55:1)-Vt)*Math.min(1,N*2.4),p.update(ct,Vt);const Tt=.85+Math.sin(ct*11)*.1+Math.sin(ct*23.1)*.05;T.scale.set(.9,Tt,.9),C.intensity=q?.4*Tt:.1,kt.scale.set(1,.85+Math.sin(ct*12.3)*.12,1),kt.visible=q,ut=q?.85+Math.sin(ct*13.7)*.12:0,zt.intensity=ut*.55,I.intensity=1.05+Math.sin(ct*1.7)*.07,b=Math.max(0,b-N);const mt=b>0?1.1:.35;y.update(ct,mt);const $t=b>0?Math.sin(ct*9)*.012:Math.sin(ct*1.1)*.005;m.position.y=1.13+$t,m.rotation.z=b>0?Math.sin(ct*15)*.025:0,Ot.update(ct,N),w.children.forEach((F,_t)=>{F.isMesh&&F.geometry.type==="BoxGeometry"&&F.material===U&&(F.rotation.x=Math.sin(ct*.7+_t)*.02)}),G(ct)}let z=Xt.main.intensity;function G(N){Xt.main.intensity=z+Math.sin(N*1.9)*.06}return{scene:t,camera:{radius:6.3,theta:.06,phi:1.31,target:new S(0,1.2,-.1)},hotspots:[_,Qt,j,it,re,wt],allHotspots:t.children,actions:tt,trigger:gt,update:Ft,hint:"The cottage smells of tea and woodsmoke. Click the kettle, the fire, the window — or the cat.",kicker:"Hazel Cottage · inside",dispose(){}}}function Ir(o,t,e,n,i,s=6){const r=new S().subVectors(e,t),a=r.length(),l=new D(new Ut(n,n,a,s),i);return l.position.copy(t).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new S(0,1,0),r.normalize()),l.castShadow=!0,l.receiveShadow=!0,o.add(l),l}function F2(o={}){const t=new ta;t.fog=new ho("#2a2118",.03);const e=dt("#d9c4a7",{map:dn("#7d5638","#523522"),bumpMap:dn("#7d5638","#523522"),bumpScale:.018,roughness:.9}),n=dt("#e2d3bd",{map:dn("#4b3320","#2b1a0e"),bumpMap:dn("#4b3320","#2b1a0e"),bumpScale:.018,roughness:.94}),i=dt("#ffffff",{map:Kr(),bumpMap:Kr(),bumpScale:.012,roughness:.88});dt("#ffffff",{map:sc(),roughness:.97}),dt("#ffffff",{map:Jr(),roughness:.97});const s=dt("#393733",{roughness:.48,metalness:.6}),r=dt("#c39c56",{roughness:.35,metalness:.65}),a=dt("#b56e45",{roughness:.4,metalness:.5}),l=dt("#efe0c3",{roughness:.9}),c=dt("#a85c42",{roughness:.92}),u=dt("#5c7d4f",{roughness:.95}),h=dt("#789b5d",{roughness:.95}),d=Math.PI*2-1.3,f=.65,g=new D(new sn(3.5,64),i);g.rotation.x=-Math.PI/2,g.receiveShadow=!0,t.add(g);const v=new D(new fi(3.35,3.52,64),n);v.rotation.x=-Math.PI/2,v.position.y=.01,t.add(v);const p=new D(new Ut(3.48,3.52,1.15,40,1,!0,f,d),dt("#ffffff",{map:Jr(),roughness:.98,side:oe}));p.position.y=.575,p.receiveShadow=!0,p.castShadow=!0,t.add(p);const m=new D(new Ut(3.44,3.46,1.95,40,1,!0,f,d),dt("#ffffff",{map:sc(),roughness:.98,side:oe}));m.position.y=2.125,m.receiveShadow=!0,t.add(m);const x=new D(new Ut(3.5,3.5,.14,40,1,!0,f,d),e);x.position.y=1.16,t.add(x);const y=new D(new Ut(3.52,3.52,.12,40,1,!0,f,d),n);y.position.y=3.06,t.add(y);const _=new D(new Oe(3.8,1.7,32,1,!0),dt("#7d5c3b",{side:fn,roughness:1}));_.position.y=3.1+.85,_.receiveShadow=!0,t.add(_);const E=new et;t.add(E);for(let z=0;z<10;z++){const G=f+.2+z/9*(d-.4),N=new S(Math.sin(G)*3.38,3.08,Math.cos(G)*3.38);Ir(E,new S(0,4.48,0),N,.045,n,5)}xe(E,3.32,.05,n,0,3.06,0,{rx:Math.PI/2,rz:f+.1,tubularSegments:40});for(const z of[-1,1])Ct(t,.1,.13,3.15,n,z*2.72,1.57,2.35);ft(t,5.8,.2,.22,n,0,3.12,2.35);for(const z of[-1,1])ft(t,.07,.07,1,n,z*2.3,2.93,2.05,{rx:-.55,ry:z*.65});const T=new et;T.position.set(0,2.08,-3.33),t.add(T),xe(T,.62,.075,n,0,0,0,{tubularSegments:32});const C=new bt({map:o.windowTexture||Lo("day"),roughness:o.windowTexture?.2:.7,metalness:o.windowTexture?.14:0,emissive:new Z("#ffca84"),emissiveIntensity:o.windowTexture?.08:.3}),R=new D(new sn(.55,36),C);R.position.z=.012,T.add(R),ft(T,.045,1.05,.035,n,0,0,.04),ft(T,1.05,.045,.035,n,0,0,.04),ft(T,1.5,.09,.3,e,0,-.68,.02);for(let z=0;z<3;z++)Ct(T,.05,.055,.11,dt(["#9c6345","#789a66","#c79d58"][z],{roughness:1}),-.34+z*.3,-.59,.06);const w=bn(T,{id:"window",x:0,y:0,z:.15,radius:.66,title:"The round window",subtitle:"The pond flashes between the leaves.",label:"Look at the pond"}),M=new D(new sn(1.9,48),new bt({map:co("#4f7062"),bumpMap:co("#4f7062"),bumpScale:.014,roughness:1,side:oe,polygonOffset:!0,polygonOffsetFactor:-1}));M.rotation.x=-Math.PI/2,M.scale.set(1.2,1,1),M.position.set(.2,.018,.1),M.receiveShadow=!0,t.add(M);const L=new et;L.position.set(.15,0,-.25),t.add(L);for(let z=0;z<12;z++){const G=z/12*Mt,N=se(L,.19,dt(z%2?"#7c7a72":"#969287",{roughness:1}),Math.cos(G)*.9,.1,Math.sin(G)*.9,{sx:1.35,sy:.62,sz:1});N.rotation.y=G}Ct(L,.82,.9,.12,dt("#5a5750",{roughness:1}),0,.07,0,{segments:24});for(let z=0;z<4;z++)Ct(L,.06,.075,.85,e,0,.18+z*.04,0,{rx:Math.PI/2,rz:Math.PI/2+z*.5,segments:6});const U=Ac(L,{x:0,y:.12,z:0,scale:1.15,intensity:2.3}),O=new et;O.position.set(.15,.95,-.25),t.add(O);const j=new D(new he(.52,24,16,0,Mt,0,Math.PI*.62),dt("#35322e",{roughness:.55,metalness:.55,side:oe}));j.scale.y=.78,j.castShadow=!0,O.add(j),xe(O,.475,.045,s,0,.29,0,{rx:Math.PI/2,tubularSegments:32});for(let z=0;z<3;z++){const G=z/3*Mt+.5;Ir(t,new S(.15+Math.cos(G)*.42,1.15,-.25+Math.sin(G)*.42),new S(.15+Math.cos(G)*.68,.16,-.25+Math.sin(G)*.68),.022,s,5)}const H=new bt({color:"#b68650",roughness:.55,emissive:new Z("#6e4b24"),emissiveIntensity:.35}),Y=new D(new sn(.43,24),H);Y.rotation.x=-Math.PI/2,Y.position.y=.285,O.add(Y);const it=[];for(let z=0;z<11;z++){const G=Math.random()*Mt,N=Math.sqrt(Math.random())*.32,ct=se(O,.035+Math.random()*.03,dt("#e4d3a8",{roughness:.4}),Math.cos(G)*N,.29,Math.sin(G)*N,{castShadow:!1});ct.userData={phase:Math.random(),speed:.18+Math.random()*.18,x:Math.cos(G)*N,z:Math.sin(G)*N,size:.7+Math.random()*.6},it.push(ct)}for(let z=0;z<8;z++){const G=Math.random()*Mt,N=Math.random()*.28;se(O,.024,dt(z%2?"#8f9a5e":"#d79251",{roughness:1}),Math.cos(G)*N,.3,Math.sin(G)*N,{sy:.35,castShadow:!1})}const $=new et;$.position.set(0,.25,0),O.add($);const pt=new et;$.add(pt),Ct(pt,.018,.018,1,n,.28,.38,0,{rz:-.55}),se(pt,.09,s,.52,.12,0,{sy:.45});const St=Cd(O,{x:0,y:.32,z:0,count:12,color:"#f4ecdc",size:.35,rise:1.35,speed:.2,opacity:.24}),At=bn(O,{id:"cauldron",x:0,y:.3,z:0,radius:.56,title:"The soup pot",subtitle:"Something root-and-honey is simmering.",label:"Stir the soup"}),Ot=new et;Ot.position.set(.15,3.05,-.15),t.add(Ot),Ct(Ot,.014,.014,.9,s,0,.45,0),xe(Ot,.48,.03,s,0,-.02,0,{rx:Math.PI/2,tubularSegments:24});for(let z=0;z<6;z++){const G=z/6*Mt;Ct(Ot,.028,.033,.14,l,Math.cos(G)*.46,.06,Math.sin(G)*.46);const N=new D(new Oe(.022,.07,6),new me({color:"#ffdda0",transparent:!0,opacity:.95,blending:Te,depthWrite:!1,toneMapped:!1}));N.position.set(Math.cos(G)*.46,.17,Math.sin(G)*.46),Ot.add(N)}const Qt=new On("#ffbc73",.8,6,2);Qt.position.set(.15,2.75,-.15),t.add(Qt);const Bt=new et;Bt.position.set(-2.05,0,.5),Bt.rotation.y=.38,t.add(Bt),ft(Bt,2,.09,1,e,0,.86,0);for(const[z,G]of[[-.85,-.38],[.85,-.38],[-.85,.38],[.85,.38]])ft(Bt,.07,.82,.07,n,z,.43,G);ft(Bt,1.5,.035,.4,n,.02,.92,.02,{ry:.03});for(let z=0;z<3;z++)Ct(Bt,.035,.045,.18,dt("#e08a4e",{roughness:.9}),-.45+z*.11,.96,.08,{rz:Math.PI/2,segments:7});se(Bt,.12,dt("#8ba25e",{roughness:.95}),.05,1.02,.02,{sy:.75}),se(Bt,.07,dt("#b44f3f",{roughness:.9}),.33,.99,.12),ft(Bt,.32,.02,.1,dt("#b8b2a2",{roughness:.6,metalness:.3}),-.2,.945,-.25),ft(Bt,.2,.02,.05,n,-.2,.955,-.36),Ct(Bt,.2,.13,.12,l,.48,.985,-.08,{segments:20}),xe(Bt,.15,.018,l,.48,1.02,-.08,{rx:Math.PI/2}),Ct(Bt,.16,.16,.02,dt("#a48347",{roughness:1}),.48,.94,-.08),Ct(Bt,.24,.27,.09,n,-.3,.49,.85,{segments:12});for(let z=0;z<3;z++){const G=z/3*Mt+.3;ft(Bt,.05,.46,.05,n,-.3+Math.cos(G)*.16,.24,.85+Math.sin(G)*.16)}const Yt=new et;Yt.position.set(2.15,0,.85),Yt.rotation.y=-.55,t.add(Yt),ft(Yt,1,.7,.62,n,0,.6,0),ft(Yt,1.06,.06,.68,e,0,.98,0);for(const[z,G]of[[-.38,-.2],[.38,-.2],[-.38,.2],[.38,.2]])ft(Yt,.06,.25,.06,n,z,.14,G);const nt=Ct(Yt,.28,.28,.03,dt("#2f2b27",{roughness:.3,metalness:.15}),0,1.03,0,{segments:24});Ct(nt,.055,.055,.035,dt("#a66c46",{roughness:.6}),0,1.02,0,{segments:16}),Ct(Yt,.012,.012,.4,r,.12,1.12,-.12,{rz:1.1,rx:.4});const lt=new et;lt.position.set(-.1,1.22,.12),lt.rotation.set(.25,.35,-.15),Yt.add(lt);const Pt=new D(new Ut(.32,.065,.55,16,1,!0),dt("#bd8c45",{roughness:.35,metalness:.7,side:oe}));Pt.rotation.z=-.8,Pt.position.set(-.12,.18,0),lt.add(Pt),xe(lt,.32,.02,r,-.3,.45,0,{rx:Math.PI/2,rz:.1,ry:.3}),Ct(lt,.03,.05,.22,r,-.02,.02,0,{rz:.5});const kt=Ct(Yt,.014,.014,.18,r,.52,.82,0,{rz:Math.PI/2});kt.rotation.z=Math.PI/2;const zt=Pd(Yt,{glyphs:["♪","♫","♩"],color:"#ffdda0",count:9,origin:new S(-.3,1.5,.1),rise:1.9,radius:.75,speed:.32,size:.22}),re=bn(Yt,{id:"gramophone",x:0,y:1.1,z:.1,radius:.55,title:"The gramophone",subtitle:"A record of rain and faraway fiddles.",label:"Wind the gramophone"}),le=new et;le.position.set(-2.55,0,-1.85),t.add(le),Ct(le,.3,.22,.46,c,0,.23,0,{segments:16}),xe(le,.3,.035,c,0,.45,0,{rx:Math.PI/2});const I=new et;I.position.y=.43,le.add(I);for(let z=0;z<9;z++){const G=z/9*Mt,N=se(I,.09,z%2?u:h,Math.cos(G)*.24,.28+Math.random()*.14,Math.sin(G)*.24,{sx:1.5,sy:.18,sz:.9});N.rotation.y=-G,N.rotation.z=.5}for(let z=0;z<6;z++){const G=z/6*Mt+.4;Ir(I,new S(0,.02,0),new S(Math.cos(G)*.55,.65+z%3*.08,Math.sin(G)*.55),.012,u,4);for(let N=0;N<4;N++){const ct=.35+N*.15;se(I,.06,N%2?u:h,Math.cos(G)*.55*ct,.02+(.65+z%3*.08)*ct,Math.sin(G)*.55*ct,{sx:1.6,sy:.25,sz:.55,castShadow:!1}).rotation.y=-G}}const ot=new et;ot.position.y=.62,I.add(ot);for(let z=0;z<7;z++){const G=z/7*Mt,N=new et;N.position.set(Math.cos(G)*.2,.15+Math.sin(z*2.2)*.2,Math.sin(G)*.2),ot.add(N);for(let ct=0;ct<5;ct++){const Tt=ct/5*Mt;se(N,.035,dt("#e5a1b0",{roughness:.9}),Math.cos(Tt)*.035,0,Math.sin(Tt)*.035,{sx:1,sy:.35,sz:1,castShadow:!1})}se(N,.02,dt("#f3d884",{roughness:.8}),0,.005,0,{castShadow:!1})}ot.scale.setScalar(.01);const rt=bn(le,{id:"fern",x:0,y:.9,z:0,radius:.55,title:"The potted fern",subtitle:"It has been waiting for a drink.",label:"Water the fern"}),Q=new et;Q.position.set(-1.7,2.78,-.25),t.add(Q),Ct(Q,.012,.012,.45,n,0,.22,0);const st=new et;st.position.y=-.02,Q.add(st);for(let z=0;z<5;z++){const G=z/5*Mt;Ir(st,new S(0,0,0),new S(Math.cos(G)*.1,-.28-z%2*.1,Math.sin(G)*.1),.008,u,4);for(let N=0;N<4;N++){const ct=se(st,.035,N%2?u:h,Math.cos(G)*(.06+N*.02),-.1-N*.06,Math.sin(G)*(.06+N*.02),{sx:1.4,sy:.25,sz:.55,castShadow:!1});ct.rotation.y=-G}}for(let z=0;z<3;z++){const G=z/3*Mt+.5;se(st,.028,dt("#b4614a",{roughness:.8}),Math.cos(G)*.05,-.3,Math.sin(G)*.05,{castShadow:!1})}const wt=bn(Q,{id:"herbs",x:0,y:-.14,z:0,radius:.34,title:"Bundles of thyme",subtitle:"A little dusty, very fragrant.",label:"Breathe in the herbs"}),at=new et;at.position.set(0,0,-2.9),t.add(at),ft(at,1.9,.78,.5,e,0,.39,0),ft(at,1.98,.07,.56,n,0,.8,0);for(const z of[-.55,.55])ft(at,.6,.5,.03,n,z,.41,.27),se(at,.025,r,z,.41,.3);for(let z=0;z<4;z++)Ct(at,.07+z%2*.02,.08+z%2*.02,.18+z%3*.03,dt(["#c5aa77","#8c9a76","#b98f6b","#aeb5a4"][z],{roughness:.8}),-.62+z*.34,.92,.02,{segments:12}),Ct(at,.06,.06,.02,l,-.62+z*.34,1.01+z%3*.015,.02,{segments:10});for(let z=0;z<2;z++)se(at,.1,dt("#cf9a4f",{roughness:.95}),.75,.91+z*.13,.02,{sy:.75});for(let z=0;z<3;z++){const G=2.35+z*.33,N=new et;N.position.set(Math.sin(G)*3.3,2.2+z*.22,Math.cos(G)*3.3),N.rotation.y=-G,t.add(N),Ct(N,.2,.2,.045,a,0,0,0,{rx:Math.PI/2}),xe(N,.2,.02,r,0,0,.02),Ct(N,.018,.018,.2,s,0,.27,0)}const xt=new et;xt.position.set(-2.2,2.42,-2.2),xt.rotation.y=.8,t.add(xt);for(let z=0;z<6;z++)se(xt,.055,l,Math.sin(z*1.9)*.07,-z*.11,Math.cos(z*1.9)*.04,{sy:1.15});Ct(xt,.006,.006,.5,u,0,.3,0);const Xt=new et;Xt.position.set(2.75,0,2),t.add(Xt),Ct(Xt,.33,.24,.4,dt("#b18a57",{roughness:1}),0,.2,0,{segments:14}),xe(Xt,.31,.025,dt("#8a673d",{roughness:1}),0,.4,0,{rx:Math.PI/2}),xe(Xt,.2,.02,dt("#8a673d",{roughness:1}),0,.55,0,{rx:0,ry:0,rz:0});for(let z=0;z<4;z++)se(Xt,.07,dt(["#b36a3d","#d69c4e","#8e9a57"][z%3],{roughness:1}),-.1+z*.07,.42,.02,{sy:.8});for(let z=0;z<2;z++)se(t,.17,dt(z?"#d18c3e":"#b76839",{roughness:.95}),-2.9+z*.4,.17,1.95,{sy:.7}),Ct(t,.025,.025,.09,u,-2.9+z*.4,.31,1.95);Ct(t,.26,.29,.42,n,1.5,.21,1.75,{segments:12});for(let z=0;z<7;z++)se(t,.035,dt("#b84d37",{roughness:.9}),-2.6+Math.sin(z)*.1,2.7-z*.13,-2.3,{sy:1.4});for(let z=0;z<12;z++){const G=f+.35+z/11*(d-.7),N=Math.sin(G)*3.32,ct=Math.cos(G)*3.32,Tt=new D(new he(.026,5,4),new me({color:"#ffd69a",toneMapped:!1}));Tt.position.set(N,2.9,ct),t.add(Tt)}const Vt=Cc(t,{warm:"#ffbc74",intensity:2.15,windowColor:"#ffd39a",windowIntensity:.85});Vt.windowLight.position.set(0,2.1,-2.6);let P=0,b=!1,B=0,q=0;const ut=[{id:"cauldron",label:"Stir the soup"},{id:"gramophone",label:"Wind the gramophone"},{id:"fern",label:"Water the fern"},{id:"herbs",label:"Breathe the herbs"}],tt={cauldron:"The ladle turns. The soup answers with a bubble and a sigh.",gramophone:"The record crackles; a small orchestra of rain begins.",fern:"The fern unfurls tiny pink stars, one by one.",herbs:"Thyme, rosemary, and something sweeter. Your shoulders drop.",window:"Beyond the glass, the pond is all little silver coins."};function Nt(z){if(z==="cauldron"){P=4.2;for(const G of it)G.userData.phase=Math.random()}else z==="gramophone"?b=!b:z==="fern"?B=1:z==="herbs"&&(q=3.2);return tt[z]||"The round house settles around you like a held breath."}const gt=Vt.main.intensity;function Ft(z,G){P=Math.max(0,P-z),q=Math.max(0,q-z),U.update(G,P>0?1.25:1),Qt.intensity=.78+Math.sin(G*1.4)*.06,Vt.main.intensity=gt+Math.sin(G*1.1)*.04;for(const Tt of it){const mt=Tt.userData;mt.phase+=z*mt.speed*(P>0?2.4:1),mt.phase>1&&(mt.phase-=1);const $t=mt.phase,F=Math.sin(Math.PI*$t);Tt.position.set(mt.x,.29+$t*.035,mt.z),Tt.scale.setScalar(Math.max(.001,F)*mt.size)}St.update(G,P>0?1.5:.8);const N=P>0?Math.sin(G*5.2)*.5+G*.9:Math.sin(G*.5)*.08;$.rotation.y+=(N-$.rotation.y)*Math.min(1,z*6),pt.rotation.x=P>0?Math.sin(G*4)*.16:0,H.emissiveIntensity=.3+Math.sin(G*1.2)*.08+(P>0?.12:0),nt.rotation.y+=z*(b?3.4:.15),zt.update(G,b?1:0),Yt.rotation.z=b?Math.sin(G*.8)*.003:0,B=Math.max(0,B-z*.06);const ct=B>.02?1:.01;ot.scale.setScalar(ot.scale.x+(ct-ot.scale.x)*Math.min(1,z*2.2)),I.rotation.z=Math.sin(G*.9)*.012,Q.rotation.z=Math.sin(G*1.1)*(.02+(q>0?.06:0)),st.rotation.x=Math.sin(G*1.4+.6)*.025,Ot.rotation.y=Math.sin(G*.25)*.03,T.rotation.z=Math.sin(G*.6)*.002}return{scene:t,camera:{radius:6.6,theta:.04,phi:1.3,target:new S(.1,1.15,-.2)},hotspots:[At,re,rt,wt,w],actions:ut,trigger:Nt,update:Ft,hint:"Soup nudges the lid. The gramophone is quiet. The fern could use a drink.",kicker:"The Round House · inside",dispose(){}}}function Cu(o,t,e,n,i,s=6){const r=new S().subVectors(e,t),a=r.length(),l=new D(new Ut(n,n,a,s),i);return l.position.copy(t).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new S(0,1,0),r.normalize()),l.castShadow=!0,l.receiveShadow=!0,o.add(l),l}function O2(o={}){const t=new ta;t.fog=new ho("#181d27",.028);const e=dt("#d4bfa1",{map:dn("#7d5638","#523522"),bumpMap:dn("#7d5638","#523522"),bumpScale:.018,roughness:.9}),n=dt("#dccdb7",{map:dn("#4b3320","#2b1a0e"),bumpMap:dn("#4b3320","#2b1a0e"),bumpScale:.018,roughness:.94}),i=dt("#ffffff",{map:Jr(),roughness:.98,side:oe}),s=dt("#37352f",{roughness:.45,metalness:.6}),r=dt("#c7a25d",{roughness:.3,metalness:.7}),a=dt("#b7794d",{roughness:.4,metalness:.5}),l=dt("#f0e3c8",{roughness:.9}),c=dt("#efe6d1",{roughness:.96}),u=dt("#162238",{roughness:.95}),h=new bt({map:co("#3d566a"),bumpMap:co("#3d566a"),bumpScale:.014,roughness:1,side:oe,polygonOffset:!0,polygonOffsetFactor:-1}),d=Math.PI*2-1.35,f=.675,g=new D(new sn(3.15,64),dt("#ffffff",{map:I2(),roughness:.82}));g.rotation.x=-Math.PI/2,g.receiveShadow=!0,t.add(g);const v=new D(new fi(3,3.17,64),n);v.rotation.x=-Math.PI/2,v.position.y=.012,t.add(v);const p=new D(new Ut(3.08,3.14,3.8,40,1,!0,f,d),i);p.position.y=1.9,p.receiveShadow=!0,p.castShadow=!0,t.add(p);const m=new D(new Ut(3.06,3.1,.95,40,1,!0,f,d),dt("#65462f",{roughness:.93,side:oe}));m.position.y=.475,t.add(m);const x=new D(new Ut(3.09,3.09,.07,40,1,!0,f,d),n);x.position.y=.97,t.add(x);const y=new D(new Ut(3.11,3.11,.13,40,1,!0,f,d),n);y.position.y=3.15,t.add(y);const _=new D(new sn(3.1,48),u);_.rotation.x=Math.PI/2,_.position.y=3.82,t.add(_);const E=Au({count:90,width:5.2,height:5.2,seed:67});E.group.rotation.x=-Math.PI/2,E.group.position.y=3.79,E.setOpacity(.75),t.add(E.group);for(let k=0;k<8;k++){const X=k/8*Mt;Cu(t,new S(0,3.78,0),new S(Math.cos(X)*3.02,3.22,Math.sin(X)*3.02),.045,n,5)}xe(t,3.02,.05,n,0,3.22,0,{rx:Math.PI/2,tubularSegments:40}),Ct(t,.1,.14,.62,n,0,3.5,0);for(const k of[-1,1])Ct(t,.085,.11,3.1,n,k*2.4,1.55,2.05);ft(t,5.1,.17,.2,n,0,3.08,2.05);const T=new et;T.position.set(0,2.25,-2.98),t.add(T);const C=new bt({map:o.windowTexture||Lo("night"),roughness:o.windowTexture?.2:.6,metalness:o.windowTexture?.14:0,emissive:new Z("#7c9bd6"),emissiveIntensity:o.windowTexture?.06:.28}),R=Ad({width:1.5,height:2.25,glassMaterial:C,frameMaterial:n,depth:.11});T.add(R.group);const w=new rn(new mn({map:ji("☾"),color:"#dbe8ff",transparent:!0,opacity:.35,depthWrite:!1,blending:Te,toneMapped:!1}));w.position.set(.26,.42,.18),w.scale.setScalar(.33),T.add(w),ft(T,1.85,.1,.34,e,0,-1.17,.04);for(let k=0;k<2;k++)Ct(T,.06,.07,.15,dt("#809a86",{roughness:.9}),-.5+k*.16,-1.08,.08);const M=Au({count:180,width:1.35,height:2,seed:123,color:"#dbe9ff"});M.group.position.set(0,2.28,-2.88),t.add(M.group);const L=new rn(new mn({map:ji("✦"),color:"#a8ccff",transparent:!0,opacity:0,depthWrite:!1,blending:Te,toneMapped:!1}));L.position.set(0,2.55,-2.86),L.scale.setScalar(.7),t.add(L);const U=new D(new sn(1.75,48),h);U.rotation.x=-Math.PI/2,U.scale.set(1.2,1,1),U.position.set(.15,.016,.2),U.receiveShadow=!0,t.add(U);const O=new et;O.position.set(-2.72,2.15,-.95),O.rotation.y=Math.PI/2,t.add(O),ft(O,1.5,1.5,.06,n,0,0,0);const j=new D(new Rn(1.34,1.34),new bt({map:D2(),roughness:.85,emissive:new Z("#3a568f"),emissiveIntensity:.18}));j.position.z=.04,O.add(j);const H=new et;H.position.set(-1.75,0,-1.62),H.rotation.y=.28,t.add(H),ft(H,1.95,.09,1,e,0,.82,0);for(const[k,X]of[[-.82,-.34],[.82,-.34],[-.82,.34],[.82,.34]])ft(H,.07,.78,.07,n,k,.4,X);ft(H,1.88,.07,.1,n,0,.4,-.38);const Y=new et;Y.position.set(-.25,.87,.05),Y.rotation.y=-.18,H.add(Y),ft(Y,.62,.035,.45,n,0,0,0),ft(Y,.29,.025,.42,c,-.15,.035,0,{ry:.04}),ft(Y,.29,.025,.42,c,.15,.035,0,{ry:-.04});for(let k=-1;k<=1;k+=2){for(let X=0;X<6;X++)ft(Y,.17,.003,.008,dt("#7f7462",{roughness:1}),k*.14,.052,-.13+X*.045,{castShadow:!1});ft(Y,.07,.004,.03,dt("#9e4d44",{roughness:1}),k*.16,.052,-.155,{castShadow:!1});for(let X=0;X<3;X++){const vt=new D(new he(.006,4,3),new me({color:"#6f88b8",toneMapped:!1}));vt.position.set(k*.14+(X-1)*.03,.054,.01+X*.06),Y.add(vt)}}const it=new et;it.position.set(.02,.052,0),Y.add(it);const $=ft(it,.28,.006,.4,c,.14,0,0,{castShadow:!1});$.visible=!1;const pt=bn(Y,{id:"book",x:0,y:.1,z:0,radius:.35,title:"The star atlas",subtitle:"Every page is a different sky.",label:"Turn the page"});Ct(H,.055,.06,.12,u,.58,.9,-.22,{segments:8}),Ct(H,.01,.012,.34,l,.62,1.08,-.24,{rz:-.45});for(let k=0;k<3;k++)se(H,.03,dt(k===1?"#8fa9c6":"#d9c190",{roughness:.8}),.62+k*.02,1.24+k*.03,-.24,{sy:.4,castShadow:!1});Ct(H,.045,.05,.15,l,.38,.94,.26);const St=new D(new Oe(.025,.07,6),new me({color:"#ffd998",transparent:!0,opacity:.95,blending:Te,depthWrite:!1,toneMapped:!1}));St.position.set(.38,1.07,.26),H.add(St);const At=new On("#ffc67b",.5,3.5,2);At.position.set(.38,1.2,.26),H.add(At);for(let k=0;k<3;k++)Ct(H,.045,.045,.65,c,-.75+k*.1,.87,-.28,{rz:Math.PI/2,ry:.1*k,segments:8});xe(H,.16,.015,r,.12,.93,-.3,{rx:Math.PI/2,tubularSegments:24}),Ct(H,.012,.012,.2,r,.12,1,-.3,{rz:.5});const Ot=new et;Ot.position.set(.3,0,-1.35),Ot.rotation.y=-.06,t.add(Ot);const Qt=new et;Qt.position.y=1.25,Ot.add(Qt);for(let k=0;k<3;k++){const X=k/3*Mt+.5;Cu(Qt,new S(0,0,0),new S(Math.cos(X)*.55,-1.24,Math.sin(X)*.55),.024,n,5)}xe(Qt,.12,.025,r,0,0,0,{rx:Math.PI/2});const Bt=new et;Bt.rotation.x=-1.05,Bt.rotation.z=.02,Qt.add(Bt),Ct(Bt,.08,.11,.95,r,0,.38,0,{segments:18}),Ct(Bt,.12,.13,.22,a,0,.85,0,{segments:18}),xe(Bt,.12,.02,s,0,.74,0,{rx:Math.PI/2}),se(Bt,.1,new bt({color:"#9fbfe0",roughness:.2,metalness:.1,transparent:!0,opacity:.6,emissive:new Z("#4b6c9c"),emissiveIntensity:.4}),0,0,0,{sy:.25});const Yt=bn(Ot,{id:"telescope",x:0,y:1.5,z:0,radius:.55,title:"The brass telescope",subtitle:"Pointed at a particular patch of nothing.",label:"Peer outside"}),nt=new et;nt.position.set(-1.95,0,1),t.add(nt),Ct(nt,.35,.42,.1,n,0,.05,0,{segments:20}),Ct(nt,.12,.16,.72,n,0,.44,0,{segments:14}),Ct(nt,.25,.75,.16,r,0,.88,0,{segments:20});const lt=new et;lt.position.y=1.05,nt.add(lt);const Pt=se(lt,.12,new bt({color:"#ffd78c",emissive:new Z("#ffae4f"),emissiveIntensity:1.4,roughness:.4}),0,.28,0),kt=[],zt=[{radius:.34,speed:.7,size:.042,color:"#7fa9d1",tilt:.06},{radius:.48,speed:.42,size:.055,color:"#c28c70",tilt:-.08},{radius:.64,speed:.25,size:.038,color:"#9c85c2",tilt:.12}];for(const k of zt){const X=new et;X.rotation.x=k.tilt,lt.add(X),xe(X,k.radius,.005,r,0,.28,0,{rx:Math.PI/2,tubularSegments:40});const vt=new et;X.add(vt);const Jt=Ct(vt,.008,.008,k.radius,r,k.radius/2,.28,0,{rz:Math.PI/2,segments:4});Jt.rotation.z=Math.PI/2,se(vt,k.size,dt(k.color,{roughness:.5,metalness:.2}),k.radius,.28,0),kt.push({pivot:vt,speed:k.speed})}xe(lt,.72,.015,r,0,.28,0,{rx:Math.PI/2+.16,tubularSegments:40});const re=new On("#ffb964",.5,3,2);re.position.set(0,1.42,0),nt.add(re);const le=bn(nt,{id:"orrery",x:0,y:1.25,z:0,radius:.55,title:"The little orrery",subtitle:"The planets are not to scale. Nobody minds.",label:"Spin the orrery"}),I=new et;I.position.set(-2.86,0,.85),I.rotation.y=Math.PI/2,t.add(I),ft(I,1.35,2.45,.4,n,0,1.22,-.02),ft(I,1.2,2.25,.36,dt("#2b211a",{roughness:1}),0,1.2,0);for(let k=0;k<4;k++)ft(I,1.2,.055,.4,e,0,.32+k*.55,0);const ot=["#7e4d42","#4d6560","#a27d4d","#5b5e7b","#8a6a4d","#4f6b52"];for(let k=0;k<4;k++){let X=-.5;for(;X<.5;){const vt=.045+Math.random()*.05,Jt=.2+Math.random()*.18,fe=.18+Math.random()*.06;ft(I,vt,Jt,fe,dt(ot[Math.floor(Math.random()*ot.length)],{roughness:.9}),X+vt/2,.38+k*.55+Jt/2,.02,{rz:Math.random()>.85?.12:0}),X+=vt+.012,Math.random()>.86&&(X+=.12)}}for(let k=0;k<3;k++)Ct(I,.05,.055,.18,r,-.3+k*.24,2.3,.03,{segments:10}),se(I,.038,new me({color:"#b4d7ff",toneMapped:!1}),-.3+k*.24,2.32,.03);se(I,.09,dt("#b58bce",{roughness:.3,transparent:!0,opacity:.85,emissive:new Z("#665080"),emissiveIntensity:.5}),.34,2.34,.02),xe(I,.11,.012,r,.34,2.34,0,{rx:Math.PI/2});const rt=new et;rt.position.set(2.45,1.55,.4),rt.rotation.z=-.24,rt.rotation.y=-.15,t.add(rt);for(const k of[-1,1])ft(rt,.07,3.1,.07,n,k*.28,0,0);for(let k=0;k<8;k++)ft(rt,.62,.05,.06,e,0,-1.25+k*.36,0);const Q=new et;Q.position.set(2.18,0,-1.35),t.add(Q),Ct(Q,.42,.5,.16,s,0,.08,0,{segments:18}),se(Q,.42,s,0,.5,0,{sy:1.2}),Ct(Q,.14,.18,.12,s,0,.92,0),Ct(Q,.12,.12,1.45,s,0,1.7,0),ft(Q,.28,.24,.02,dt("#201d19",{roughness:.8}),0,.46,.4),ft(Q,.22,.18,.02,dt("#ffb45e",{emissive:new Z("#ff9a45"),emissiveIntensity:1.2,roughness:.4}),0,.45,.42),xe(Q,.38,.02,s,0,.94,0,{rx:Math.PI/2});const st=Ac(Q,{x:0,y:.3,z:.25,scale:.35,intensity:.8}),wt=bn(Q,{id:"stove",x:0,y:.55,z:.35,radius:.45,title:"The little iron stove",subtitle:"Warm as a held hand.",label:"Warm your hands"}),at=new et;at.position.set(1.55,0,1.3),at.rotation.y=-.7,t.add(at);const xt=dt("#ffffff",{map:to("#5b6e6e","#425252"),roughness:1}),Xt=dt("#ffffff",{map:to("#71837f","#566865"),roughness:1});ft(at,.95,.24,.85,xt,0,.34,0),ft(at,.82,.12,.72,Xt,0,.49,.02),ft(at,.95,.85,.22,xt,0,.78,-.37,{rx:-.13}),ft(at,.95,.1,.2,Xt,0,.8,-.24,{rx:-.13});for(const k of[-1,1])ft(at,.18,.4,.82,xt,k*.5,.55,.02),ft(at,.19,.08,.78,Xt,k*.5,.76,.02),ft(at,.08,.2,.08,n,k*.37,.1,.28),ft(at,.08,.2,.08,n,k*.37,.1,-.28);ft(at,1.15,.04,.9,dt("#ffffff",{map:to("#b39361","#8c7045"),roughness:1}),-.05,.56,.13,{ry:.14}),xe(at,.09,.012,r,.23,.72,.31,{rx:0});const Vt=new et;Vt.position.set(2.35,0,.45),t.add(Vt),Ct(Vt,.28,.28,.06,e,0,.55,0,{segments:16}),Ct(Vt,.045,.065,.52,n,0,.27,0),Ct(Vt,.2,.24,.04,n,0,.03,0,{segments:16}),Ct(Vt,.06,.05,.09,l,-.05,.62,0),xe(Vt,.04,.01,l,.02,.65,0,{rx:0});const P=[],b=[[-1.3,2.62,.55],[1.15,2.82,-.55],[.05,2.42,1.35]];for(let k=0;k<b.length;k++){const[X,vt,Jt]=b[k],fe=new et;fe.position.set(X,vt,Jt),t.add(fe),Ct(fe,.008,.008,.82,s,0,.48,0),xe(fe,.12,.012,r,0,0,0,{rx:Math.PI/2,tubularSegments:18}),xe(fe,.12,.012,r,0,0,0,{rx:0,ry:Math.PI/2,tubularSegments:18}),se(fe,.09,new me({color:"#ffe3aa",toneMapped:!1}),0,0,0);const ve=new rn(new mn({map:ji("✦"),color:"#ffd99a",transparent:!0,opacity:.6,depthWrite:!1,blending:Te,toneMapped:!1}));ve.scale.setScalar(.55),fe.add(ve);const Ln=new On("#ffcf8c",.4,3.5,2);Ln.position.y=-.05,fe.add(Ln),P.push({group:fe,halo:ve,light:Ln,baseY:vt,phase:k*2.1,sway:.05+k*.015})}for(let k=0;k<4;k++)ft(t,.3,.05+k*.02,.4,c,2.2,.03+k*.02,1.9,{ry:.4+k*.2});Ct(t,.04,.04,.7,c,-2.35,.05,2.1,{rz:Math.PI/2,ry:.4,segments:8}),Ct(t,.035,.035,.55,c,-2.1,.05,2.2,{rz:Math.PI/2,ry:-.3,segments:8});const B=new et;B.position.set(2.55,0,2.15),t.add(B),Ct(B,.16,.2,.05,n,0,.03,0,{segments:14}),Ct(B,.02,.025,.22,r,0,.16,0),se(B,.18,dt("#7c9379",{roughness:.7}),0,.38,0),xe(B,.21,.012,r,0,.38,0,{rx:.4,rz:.3}),se(B,.05,dt("#597a70",{roughness:.8}),.06,.44,.12,{sx:1.4,sy:.7,sz:1.1});const q=new et;q.position.set(2.72,2.2,-.3),q.rotation.y=-Math.PI/2,t.add(q),ft(q,.62,.48,.05,n,0,0,0);const ut=new D(new Rn(.53,.39),new bt({map:Ed(),roughness:.9}));ut.position.z=.03,q.add(ut);const tt=new et;tt.position.set(.72,.86,.05),H.add(tt),Ct(tt,.07,.08,.12,dt("#9b654b",{roughness:.9}),0,.06,0,{segments:10});for(let k=0;k<6;k++){const X=k/6*Mt;se(tt,.055,dt("#66836b",{roughness:1}),Math.cos(X)*.05,.15+k%2*.04,Math.sin(X)*.05,{sx:1.3,sy:.4,sz:.7,castShadow:!1}).rotation.z=.5}const Nt=Cc(t,{warm:"#ffc27e",intensity:1.85,windowColor:"#8fb0e0",windowIntensity:1});Nt.windowLight.position.set(0,2.4,-2.1),Nt.windowLight.color.set("#9bbcff");let gt=0,Ft=0,z=1,G=-1,N=0;const ct=[{id:"telescope",label:"Peer outside"},{id:"orrery",label:"Spin the orrery"},{id:"book",label:"Turn the page"},{id:"stove",label:"Warm your hands"}],Tt={telescope:"The glass fills with stars. They are closer than they look.",orrery:"The little planets hurry through their private centuries.",book:"The page turns itself. It has been waiting to show you that constellation.",stove:"Warmth climbs your sleeves and settles in your chest.",lantern:"The lantern holds a little piece of captured evening.",chair:"The blanket smells of cedar and cold air."};function mt(k){return k==="telescope"?Ft=Ft>.5?0:1:k==="orrery"?z=z>1.5?1:4:k==="book"?G=0:k==="stove"&&(st.update(N,2.4),$t=2.2),Tt[k]||"The tower keeps its small, starry quiet."}let $t=0;const F=Nt.main.intensity,_t=Nt.windowLight.intensity;function Et(k,X){N=X,gt+=(Ft-gt)*Math.min(1,k*2.2),M.setOpacity(gt*.95),L.material.opacity=gt*.55,M.group.rotation.z=Math.sin(X*.04)*.03+X*.006,M.points.rotation.z=X*.01;for(const vt of M.lines.children)vt.rotation.z=X*.004;Nt.main.intensity=F*(1-gt*.6)+Math.sin(X*1.3)*.025,Nt.windowLight.intensity=_t+gt*.9,Nt.windowLight.color.setRGB(.56-gt*.2,.69+gt*.02,1);for(const vt of kt)vt.pivot.rotation.y+=k*vt.speed*z;if(lt.rotation.y+=k*.08*z,Pt.scale.setScalar(1+Math.sin(X*2.2)*.06),re.intensity=.42+Math.sin(X*2.2)*.08,G>=0){G+=k;const vt=ae(G/1.3,0,1);$.visible=!0,it.rotation.y=-sa(vt)*Math.PI,it.position.y=.052+Math.sin(vt*Math.PI)*.12,vt>=1&&(G=-1,$.visible=!1,it.rotation.y=0,it.position.y=.052)}for(const vt of P)vt.group.position.y=vt.baseY+Math.sin(X*.55+vt.phase)*.05,vt.group.rotation.z=Math.sin(X*.5+vt.phase)*vt.sway,vt.halo.material.opacity=.42+Math.sin(X*2.1+vt.phase)*.12,vt.light.intensity=.34+Math.sin(X*1.7+vt.phase)*.08;st.update(X,.9+$t*.4),$t=Math.max(0,$t-k*.9),St.scale.set(1,.9+Math.sin(X*9.3)*.1,1),At.intensity=.42+Math.sin(X*7.1)*.06,w.material.opacity=.25+Math.sin(X*1.1)*.05,E.group.rotation.z=X*.002,Ht(X)}function Ht(k){Ot.rotation.y=-.06+Math.sin(k*.3)*.008}return{scene:t,camera:{radius:6.5,theta:-.05,phi:1.3,target:new S(0,1.25,-.1)},hotspots:[Yt,le,pt,wt],actions:ct,trigger:mt,update:Et,hint:"A tower full of small heavens. The telescope is pointed at the dark.",kicker:"Fern Tower · inside",dispose(){}}}const k2={hazel:z2,round:F2,tower:O2};class B2{constructor({canvas:t,onReady:e,onHint:n,onTooltip:i}={}){oi(this,"handlePointerDown",t=>{if(this.isOpen){this.dragging=!0,this.moved=0,this.lastX=t.clientX,this.lastY=t.clientY;try{this.canvas.setPointerCapture(t.pointerId)}catch{}}});oi(this,"handlePointerMove",t=>{if(!this.isOpen)return;if(this.lastClientX=t.clientX,this.lastClientY=t.clientY,this.pointerFromEvent(t),this.dragging){const i=t.clientX-this.lastX,s=t.clientY-this.lastY;this.moved+=Math.abs(i)+Math.abs(s),this.lastX=t.clientX,this.lastY=t.clientY,this.targetTheta=ae(this.targetTheta-i*.0045,-.5,.5),this.targetPhi=ae(this.targetPhi-s*.0035,1.13,1.55),this.onTooltip(null);return}const e=performance.now();if(e-this.lastHoverCheck<45)return;this.lastHoverCheck=e;const n=this.raycastHotspot();n?!this.hovered||this.hovered.id!==n.data.id?this.setHovered(n):this.onTooltip({title:n.data.title,subtitle:n.data.subtitle,x:t.clientX,y:t.clientY}):this.hovered&&this.setHovered(null)});oi(this,"handlePointerUp",t=>{if(this.isOpen){if(this.dragging&&this.moved<7){this.pointerFromEvent(t),this.lastClientX=t.clientX,this.lastClientY=t.clientY;const e=this.raycastHotspot();e&&(this.trigger(e.data.id),this.onTooltip({title:e.data.title,subtitle:"Click to look closer",x:t.clientX,y:t.clientY}))}this.dragging=!1}});this.canvas=t,this.onReady=e||(()=>{}),this.onHint=n||(()=>{}),this.onTooltip=i||(()=>{}),this.isOpen=!1,this.currentId=null,this.windowSource=null,this.scenes={},this.current=null,this.elapsed=0,this.raycaster=new md,this.pointer=new ht,this.dragging=!1,this.moved=0,this.lastX=0,this.lastY=0,this.hovered=null,this.hoveredObject=null,this.lastHoverCheck=0,this.renderer=new Md({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=ke,this.renderer.toneMapping=lc,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ac,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.pixelRatio),this.camera=new wn(40,1,.1,60),this.targetTheta=0,this.theta=0,this.targetPhi=1.35,this.phi=1.35,this.targetRadius=6.5,this.radius=6.5,this.cameraTarget=new S(0,1.3,0),this.hoverHalo=new rn(new mn({map:Ec(),color:"#ffdda0",transparent:!0,opacity:0,depthWrite:!1,blending:Te,toneMapped:!1})),this.hoverHalo.scale.setScalar(.55),this.hoverHalo.visible=!1,this.bind(),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t.parentElement||t),window.addEventListener("resize",()=>this.resize())}bind(){this.canvas.addEventListener("pointerdown",this.handlePointerDown),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("pointercancel",this.handlePointerUp),this.canvas.addEventListener("pointerleave",()=>{this.dragging||this.setHovered(null)}),this.canvas.addEventListener("wheel",t=>{this.isOpen&&(t.preventDefault(),this.targetRadius=ae(this.targetRadius+t.deltaY*.0032,5.1,8.4))},{passive:!1})}setWindowSource(t){this.windowSource=t}buildScene(t){const e=k2[t];if(!e)return null;const n={windowTexture:this.windowSource?this.windowSource.texture:null},i=e(n);return i.scene.add(this.hoverHalo),i.scene.userData.hotspotList=i.hotspots,this.scenes[t]=i,i}open(t){const e=this.scenes[t]||this.buildScene(t);e&&(this.currentId=t,this.current=e,this.isOpen=!0,this.elapsed=0,this.setHovered(null),this.cameraTarget.copy(e.camera.target),this.targetTheta=e.camera.theta,this.theta=e.camera.theta,this.targetPhi=e.camera.phi,this.phi=e.camera.phi,this.targetRadius=e.camera.radius,this.radius=e.camera.radius,this.updateCamera(1),requestAnimationFrame(()=>this.resize()),window.setTimeout(()=>this.resize(),120),this.onReady(e))}close(){this.isOpen=!1,this.setHovered(null),this.dragging=!1}resize(){!this.current&&this.isOpen;const t=this.canvas.parentElement,e=Math.max(1,t?t.clientWidth:this.canvas.clientWidth),n=Math.max(1,t?t.clientHeight:this.canvas.clientHeight);this.renderer.setSize(e,n,!1),this.renderer.setPixelRatio(this.pixelRatio),this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}updateCamera(t){const e=Math.min(1,t*9);this.theta+=(this.targetTheta-this.theta)*e,this.phi+=(this.targetPhi-this.phi)*e,this.radius+=(this.targetRadius-this.radius)*e;const n=Math.sin(this.phi);this.camera.position.set(this.cameraTarget.x+this.radius*n*Math.sin(this.theta),this.cameraTarget.y+this.radius*Math.cos(this.phi),this.cameraTarget.z+this.radius*n*Math.cos(this.theta)),this.camera.lookAt(this.cameraTarget)}pointerFromEvent(t){const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1}raycastHotspot(){if(!this.current)return null;this.raycaster.setFromCamera(this.pointer,this.camera);const t=this.raycaster.intersectObjects(this.current.hotspots,!1);if(!t.length)return null;const e=t[0].object;return e.userData.hotspot?{object:e,data:e.userData.hotspot}:null}setHovered(t){if(!t){this.hovered=null,this.hoveredObject=null,this.hoverHalo.visible=!1,this.hoverHalo.material.opacity=0,this.canvas.style.cursor="grab",this.onTooltip(null);return}this.hovered=t.data,this.hoveredObject=t.object,this.hoverHalo.visible=!0,this.canvas.style.cursor="pointer",this.onTooltip({title:t.data.title,subtitle:t.data.subtitle,x:this.lastClientX,y:this.lastClientY})}trigger(t){if(!this.current)return;const e=this.current.trigger(t);e&&this.onHint(e,t),this.setHovered(this.hovered?{object:this.hoveredObject,data:this.hovered}:null)}triggerAction(t){this.trigger(t)}update(t){if(!(!this.isOpen||!this.current)&&(this.elapsed+=t,this.updateCamera(t),this.current.update(t,this.elapsed),this.hoveredObject)){const e=new S;this.hoveredObject.getWorldPosition(e),this.hoverHalo.position.copy(e),this.hoverHalo.material.opacity=.3+Math.sin(this.elapsed*3.2)*.08,this.hoverHalo.scale.setScalar(.5+Math.sin(this.elapsed*2.4)*.04)}}render(){this.current&&this.renderer.render(this.current.scene,this.camera)}dispose(){this.resizeObserver.disconnect(),this.renderer.dispose()}}class H2{constructor({renderer:t,scene:e,width:n=256,height:i=192}={}){this.renderer=t,this.scene=e,this.width=n,this.height=i,this.timer=0,this.interval=1/4,this.ready=!1,this.house=null,this.canvas=document.createElement("canvas"),this.canvas.width=n,this.canvas.height=i,this.context=this.canvas.getContext("2d",{willReadFrequently:!1}),this.texture=new Di(this.canvas),this.texture.colorSpace=ke,this.texture.minFilter=Sn,this.texture.magFilter=Sn,this.texture.generateMipmaps=!1,this.target=new Ji(n,i,{minFilter:Sn,magFilter:Sn,format:Wn,type:ii,depthBuffer:!0,stencilBuffer:!1,samples:0}),this.target.texture.colorSpace=ke,this.pixels=new Uint8Array(n*i*4),this.image=this.context.createImageData(n,i),this.camera=new wn(58,n/i,.05,260),this.camera.rotation.order="YXZ",this.veil=document.createElement("canvas"),this.veil.width=n,this.veil.height=i,this.veilContext=this.veil.getContext("2d")}setHouse(t){if(!t||!t.group)return;this.house=t;const e=t.rotation||0;let n=0,i=-1;t.type==="cottage"?(n=Math.cos(e),i=-Math.sin(e)):(n=-Math.sin(e),i=-Math.cos(e));const s=t.group.position.y,r=t.x+n*1.1,a=t.z+i*1.1;this.camera.position.set(r,s+1.95,a),this.camera.lookAt(r+n*12,s+.82,a+i*12),this.ready=!1,this.timer=this.interval}update(t=0){this.house&&(this.timer+=t,!(this.timer<this.interval)&&(this.timer=0,this.capture()))}capture(){if(!this.renderer||!this.scene)return;const t=this.renderer,e=t.getRenderTarget();try{t.setRenderTarget(this.target),t.render(this.scene,this.camera),t.readRenderTargetPixels(this.target,0,0,this.width,this.height,this.pixels)}catch{t.setRenderTarget(e);return}t.setRenderTarget(e);const n=this.width*4,i=this.image.data;for(let l=0;l<this.height;l++){const c=(this.height-1-l)*n;i.set(this.pixels.subarray(c,c+n),l*n)}this.context.putImageData(this.image,0,0);const s=this.veilContext;s.clearRect(0,0,this.width,this.height);const r=s.createLinearGradient(0,0,this.width,this.height);r.addColorStop(0,"rgba(255,252,236,0.16)"),r.addColorStop(.22,"rgba(255,252,236,0.03)"),r.addColorStop(.24,"rgba(255,252,236,0)"),r.addColorStop(1,"rgba(255,252,236,0)"),s.fillStyle=r,s.fillRect(0,0,this.width,this.height),s.strokeStyle="rgba(255, 250, 232, 0.18)",s.lineWidth=9,s.beginPath(),s.moveTo(-20,this.height*.22),s.lineTo(this.width*.5,-20),s.stroke();const a=s.createRadialGradient(this.width*.5,this.height*.48,this.height*.2,this.width*.5,this.height*.5,this.width*.7);a.addColorStop(0,"rgba(32,20,10,0)"),a.addColorStop(.75,"rgba(32,20,10,0.04)"),a.addColorStop(1,"rgba(32,20,10,0.24)"),s.fillStyle=a,s.fillRect(0,0,this.width,this.height),this.context.drawImage(this.veil,0,0),this.texture.needsUpdate=!0,this.ready=!0}dispose(){this.target.dispose(),this.texture.dispose()}}const Bi=()=>new Promise(o=>requestAnimationFrame(()=>o()));function G2(){const o=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile|Silk/i.test(o),e=navigator.hardwareConcurrency||8,n=navigator.deviceMemory||8,i=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;return t||e<=4||n<=4||i}const Zn=G2();let Ne,jn,fs,gs,vs,Vi,xs,Kn,Ks,Je,Go,Ti,on,Qe,ui,ee,ol=!1,oc=0,Xe=0;const V2=document.getElementById("scene");ee=new L2({onTool:o=>{on&&on.setTool(o)},onWeather:o=>{if(!Je)return;Je.setWeather(o);const t=jr[o]?jr[o].blurb:"";if(t){const e={sunny:"☀",rainy:"☂",snowy:"❄",stormy:"ϟ"};ee.toast(t,{kind:"weather",icon:e[o]||""})}},onTime:o=>{Je&&(Je.setTime(o),Je.setAuto(!1),ee.setAuto(!1))},onAuto:o=>{Je&&(Je.setAuto(o),ee.setAuto(o))},onReset:()=>Rd(),onInteriorClose:()=>Pc()});async function W2(){if(!ol){ol=!0;try{if(ee.setLoadingProgress(.08),await Bi(),Ne=new kv({container:V2,lowPower:Zn}),!Ne.renderer)throw new Error("WebGL could not start.");ee.setLoadingProgress(.18),await Bi(),jn=new Qv({lowPower:Zn}),Ne.scene.add(jn.group),ee.setLoadingProgress(.3),await Bi(),fs=new i2({terrain:jn,lowPower:Zn}),Ne.scene.add(fs.group),gs=new r2({lowPower:Zn}),Ne.scene.add(gs.group),ee.setLoadingProgress(.43),await Bi(),vs=new f2({lowPower:Zn}),Ne.scene.add(vs.group),Vi=new c2({terrain:jn,lowPower:Zn}),Ne.scene.add(Vi.root),fs.attachTreeSource(Vi),xs=new p2({lowPower:Zn}),Ne.scene.add(xs.group),ee.setLoadingProgress(.57),await Bi(),Ti=new C2({scene:Ne.scene,lowPower:Zn}),Kn=new g2({scene:Ne.scene,island:fs,onCollect:(o,t)=>{Ti.burst(t,o.color,38,2.8),Ti.sparkle(t,"#fff3cf",24),ee.setRelicFound(o.id);const e=Kn.getData().length;ee.toast(`${o.name} found · ${Kn.foundCount} of ${e}`,{kind:"relic",icon:"✦",duration:4200})},onAllFound:()=>{window.setTimeout(()=>{Ti.fireflyFlourish(new S(0,2.2,0)),ee.toast("All five relics found. The island hums with an old, quiet joy.",{kind:"magic",icon:"✺",duration:7e3}),ee.toggleRelics(!0)},900)}}),ee.setLoadingProgress(.68),await Bi(),Ks=new M2({lowPower:Zn}),Ne.scene.add(Ks.group),Je=new S2({scene:Ne.scene,renderer:Ne.renderer,lowPower:Zn}),Go=new T2({scene:Ne.scene,lowPower:Zn,onFlash:o=>{Je&&Je.flash(o)}}),ee.setLoadingProgress(.8),await Bi(),Qe=new B2({canvas:document.getElementById("interior-canvas"),onReady:o=>{ee.setInteriorReady(),ee.setInteriorKicker(o.kicker||"Inside the village"),ee.setInteriorHint(o.hint||""),ee.setInteriorActions(o.actions||[],t=>{Qe&&Qe.triggerAction(t)})},onHint:o=>{ee.setInteriorHint(o)},onTooltip:o=>{ee.showInteriorTooltip(o)}}),ui=new H2({renderer:Ne.renderer,scene:Ne.scene}),Qe.setWindowSource(ui),on=new P2({engine:Ne,terrain:jn,village:vs,collectibles:Kn,clouds:xs,vegetation:Vi,effects:Ti,isBlocked:()=>!!(Qe&&Qe.isOpen),onHouseClick:o=>Pu(o),onCollect:o=>Kn.collect(o),onPlant:o=>{o==="tree"?ee.toast("A tree takes root, and the island grows a little wilder.",{kind:"hint",duration:2500}):o==="grass"&&ee.toast("A little more green in the meadow.",{kind:"hint",duration:1600})},onBuild:(o,t)=>{o==="house"&&t&&ee.toast(`${t.name} rises from the meadow.`,{kind:"magic",icon:"⌂",duration:3e3})},onRemove:o=>{o&&(o.kind==="house"?ee.toast(`${o.house.name} settles back into the meadow.`,{kind:"hint",duration:2400}):o.kind==="tree"?ee.toast("The tree is cleared, and the light comes through.",{kind:"hint",duration:2e3}):o.kind==="grass"?ee.toast("The meadow smooths over.",{kind:"hint",duration:1500}):o.kind==="flower"&&ee.toast("The wildflowers are gathered away.",{kind:"hint",duration:1500}))},onCloudGrab:()=>{ee.hideTooltip()},onTooltip:o=>{o?ee.showTooltip(o):ee.hideTooltip()},onHint:o=>{o&&ee.toast(o,{kind:"hint",duration:2600})}}),Ne.onPixelRatioChange=o=>{Ti.setPixelRatio(o),Ks.setPixelRatio(o),Je&&(Je.starMaterial.uniforms.uPixelRatio.value=o)},ee.setRelicItems(Kn.getData()),ee.setWeather("sunny"),ee.setAuto(!0),ee.setTool("explore"),on.setTool("explore"),jn.snowUniform.value=0,ee.setLoadingProgress(1),await Bi(),ee.hideLoading(),window.setTimeout(()=>{document.getElementById("app").classList.add("ready")},250),window.__tiny={engine:Ne,terrain:jn,island:fs,water:gs,village:vs,vegetation:Vi,clouds:xs,collectibles:Kn,wildlife:Ks,atmosphere:Je,weather:Go,effects:Ti,interactions:on,interiorView:Qe,outsideView:ui,ui:ee,openInterior:Pu,closeInterior:Pc,resetWorld:Rd},oc=performance.now(),requestAnimationFrame(Ld)}catch(o){console.error(o),ol=!1;const t=document.getElementById("loading");if(t){t.classList.add("error");const e=t.querySelector("p"),n=document.getElementById("loading-fill");e&&(e.textContent="This browser could not grow the island. WebGL 2 is required."),n&&(n.style.width="0%")}}}}function Pu(o){Qe&&(ee.hideTooltip(),on&&on.hideHover(),ui&&(ui.setHouse(o),ui.capture()),ee.openInterior(o,{kicker:"A door left ajar",hint:"Looking around…"}),Qe.open(o.interiorId||o.id),on&&on.setEnabled(!1))}function Pc(){Qe&&(Qe.close(),ee.closeInterior(),on&&on.setEnabled(!0))}function Rd(){Kn&&(Qe&&Qe.isOpen&&Pc(),Kn.reset(),Vi.clearPlanted(),vs.resetHouses(),xs.reset(),Go.reset(),Je.setWeather("sunny"),Je.setTime(17.05),Je.setAuto(!0),on&&(on.hideHover(),on.setTool("explore")),ee.setWeather("sunny"),ee.setAuto(!0),ee.setTool("explore"),ee.resetRelics(),Ne.flyHome(1.8),ee.toast("The island settles back into its first evening.",{kind:"magic",icon:"✦",duration:3600}))}function Ld(o){if(requestAnimationFrame(Ld),!Ne||!Je)return;const t=Math.min(.05,Math.max(1e-4,(o-oc)/1e3||.016));if(oc=o,Qe&&Qe.isOpen){Xe+=t;const n=Je.update(t);Go.update(t,Xe,n),gs.update(t,Xe),gs.sync({skyColor:n.skyColor,sunColor:n.sunColor,sunDir:n.sunDir,rain:n.rain,night:n.night,time:Xe}),jn.update(t,Xe),jn.snowUniform.value=n.snow,Vi.update(t,Xe,{wind:n.wind,snow:n.snow}),vs.update(t,Xe,{wind:n.wind,night:n.nightGlow,snow:n.snow}),xs.update(t,Xe,n),Kn.update(t,Xe,n),Ks.update(t,Xe,n),Ti.update(t),fs.update(t,Xe,{wind:n.wind}),ui&&ui.update(t),Qe.update(t),Qe.render(),ee.update(n);return}Xe+=t;const e=Je.update(t);Go.update(t,Xe,e),gs.update(t,Xe),gs.sync({skyColor:e.skyColor,sunColor:e.sunColor,sunDir:e.sunDir,rain:e.rain,night:e.night,time:Xe}),jn.update(t,Xe),jn.snowUniform.value=e.snow,Vi.update(t,Xe,{wind:e.wind,snow:e.snow}),vs.update(t,Xe,{wind:e.wind,night:e.nightGlow,snow:e.snow}),xs.update(t,Xe,e),Kn.update(t,Xe,e),Ks.update(t,Xe,e),Ti.update(t),fs.update(t,Xe,{wind:e.wind}),on&&on.update(t),Ne.update(t),Ne.noteFrame(t),Ne.render(),ee.update(e)}window.addEventListener("beforeunload",()=>{Ne&&Ne.dispose(),Qe&&Qe.dispose(),ui&&ui.dispose(),on&&on.dispose()});W2();
