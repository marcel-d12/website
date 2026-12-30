(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var sr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},sl={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cl=1e3,yl=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,M=1031,N=1033,P=33776,F=33777,ee=33778,I=33779,L=35840,te=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2300,ot=2301,R=2302,st=2303,ct=2400,lt=2401,z=2402,ut=3200,dt=3201,ft=`srgb`,pt=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=35048,yt=2e3;function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,B(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=1234567,nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t){return(e%t+t)%t}function sn(e,t,n){return(1-n)*e+n*t}function cn(e){return 2**Math.floor(Math.log2(e))}function ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fn={DEG2RAD:nn,RAD2DEG:rn,generateUUID:an,clamp:H,euclideanModulo:on,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sn,damp:function(e,t,n,r){return sn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(on(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(tn=e);let t=tn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*nn},radToDeg:function(e){return e*rn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:cn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:dn,denormalize:un},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new W,hn=new pn,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new G,_n=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yn=function(){let e={enabled:!0,workingColorSpace:pt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sn,Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=bt(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bn(t[e]/255)*255):t[e]=bn(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(En(r[t].image)):e.push(En(r[t]))}else e=En(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function En(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var er=0,tr=new W,nr=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=yl,i=yl,a=c,o=u,s=E,l=d,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=an(),this.name=``,this.source=new Tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=s,this.internalFormat=null,this.type=l,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tr).x}get height(){return this.source.getSize(tr).y}get depth(){return this.source.getSize(tr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cl:e.x-=Math.floor(e.x);break;case yl:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cl:e.y-=Math.floor(e.y);break;case yl:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nr.DEFAULT_IMAGE=null,nr.DEFAULT_MAPPING=300,nr.DEFAULT_ANISOTROPY=1;var rr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ir=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rr(0,0,e,t),this.scissorTest=!1,this.viewport=new rr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ar=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends nr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=yl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends nr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=yl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},cr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),i=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dr,e,fr)}lookAt(e,t,n){let r=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),pr.crossVectors(n,hr),pr.lengthSq()===0&&(Math.abs(n.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),pr.crossVectors(n,hr)),pr.normalize(),mr.crossVectors(hr,pr),r[0]=pr.x,r[4]=mr.x,r[8]=hr.x,r[1]=pr.y,r[5]=mr.y,r[9]=hr.y,r[2]=pr.z,r[6]=mr.z,r[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lr.set(r[0],r[1],r[2]).length(),o=lr.set(r[4],r[5],r[6]).length(),s=lr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ur.copy(this);let c=1/a,l=1/o,u=1/s;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=l,ur.elements[5]*=l,ur.elements[6]*=l,ur.elements[8]*=u,ur.elements[9]*=u,ur.elements[10]*=u,t.setFromRotationMatrix(ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new W,ur=new cr,dr=new W(0,0,0),fr=new W(1,1,1),pr=new W,mr=new W,hr=new W,gr=new cr,_r=new pn,vr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _r.setFromEuler(this),this.setFromQuaternion(_r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER=`XYZ`;var yr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},br=0,xr=new W,Sr=new pn,Cr=new cr,wr=new W,Tr=new W,Er=new W,ei=new pn,ti=new W(1,0,0),ni=new W(0,1,0),ri=new W(0,0,1),ii={type:`added`},ai={type:`removed`},oi={type:`childadded`,child:null},si={type:`childremoved`,child:null},ci=!0,li=!0,ui=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new vr,r=new pn,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new cr},normalMatrix:{value:new G}}),this.matrix=new cr,this.matrixWorld=new cr,this.matrixAutoUpdate=ci,this.matrixWorldAutoUpdate=li,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(ti,e)}rotateY(e){return this.rotateOnAxis(ni,e)}rotateZ(e){return this.rotateOnAxis(ri,e)}translateOnAxis(e,t){return xr.copy(e).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ti,e)}translateY(e){return this.translateOnAxis(ni,e)}translateZ(e){return this.translateOnAxis(ri,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Tr,wr,this.up):Cr.lookAt(wr,Tr,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Cr),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Er),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li=e}};ui.DEFAULT_UP=new W(0,1,0);var di=class extends ui{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fi={type:`move`},pi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hi={h:0,s:0,l:0},gi={h:0,s:0,l:0};function _i(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yn.workingColorSpace){if(e=on(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_i(i,r,e+1/3),this.g=_i(i,r,e),this.b=_i(i,r,e-1/3)}return yn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=mi[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return yn.workingToColorSpace(vi.copy(this),e),Math.round(H(vi.r*255,0,255))*65536+Math.round(H(vi.g*255,0,255))*256+Math.round(H(vi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.workingToColorSpace(vi.copy(this),t);let n=vi.r,r=vi.g,i=vi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yn.workingColorSpace){return yn.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=ft){yn.workingToColorSpace(vi.copy(this),e);let t=vi.r,n=vi.g,r=vi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(gi),hi.s===0&&(hi.h=gi.h),gi.s===0&&(gi.h=hi.h);let n=sn(hi.h,gi.h,t),r=sn(hi.s,gi.s,t),i=sn(hi.l,gi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new K;K.NAMES=mi;var yi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},bi=class extends ui{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new W,Si=new W,Ci=new W,wi=new W,Ti=new W,Ei=new W,ea=new W,ta=new W,na=new W,ra=new W,ia=new rr,aa=new rr,oa=new rr,sa=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xi.subVectors(e,t),r.cross(xi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xi.subVectors(r,t),Si.subVectors(n,t),Ci.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Si),s=xi.dot(Ci),c=Si.dot(Si),l=Si.dot(Ci),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wi)!==null&&wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wi.x),s.addScaledVector(a,wi.y),s.addScaledVector(o,wi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ia.setScalar(0),aa.setScalar(0),oa.setScalar(0),ia.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,n),oa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ia,i.x),a.addScaledVector(aa,i.y),a.addScaledVector(oa,i.z),a}static isFrontFacing(e,t,n,r){return xi.subVectors(n,t),Si.subVectors(e,t),xi.cross(Si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),xi.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ti.subVectors(r,n),Ei.subVectors(i,n),ta.subVectors(e,n);let s=Ti.dot(ta),c=Ei.dot(ta);if(s<=0&&c<=0)return t.copy(n);na.subVectors(e,r);let l=Ti.dot(na),u=Ei.dot(na);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ti,a);ra.subVectors(e,i);let f=Ti.dot(ra),p=Ei.dot(ra);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ei,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ea.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ea,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ti,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ca=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ua.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ua.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ua.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ua):ua.fromBufferAttribute(r,t),ua.applyMatrix4(e.matrixWorld),this.expandByPoint(ua);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ua),ua.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),ya.subVectors(this.max,va),fa.subVectors(e.a,va),pa.subVectors(e.b,va),ma.subVectors(e.c,va),!Ca(Sa,fa,pa,ma,ya)))return!1;ha.subVectors(pa,fa),ga.subVectors(ma,pa),_a.subVectors(fa,ma);let t=[0,-ha.z,ha.y,0,-ga.z,ga.y,0,-_a.z,_a.y,ha.z,0,-ha.x,ga.z,0,-ga.x,_a.z,0,-_a.x,-ha.y,ha.x,0,-ga.y,ga.x,0,-_a.y,_a.x,0];return Ca(t,fa,pa,ma,ya)?(ba.crossVectors(ha,ga),t=[ba.x,ba.y,ba.z],Ca(t,fa,pa,ma,ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ua).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ua).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(la[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),la[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),la[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),la[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),la[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),la[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),la[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),la[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(la)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},la=[new W,new W,new W,new W,new W,new W,new W,new W],ua=new W,da=new ca,fa=new W,pa=new W,ma=new W,ha=new W,ga=new W,_a=new W,va=new W,ya=new W,ba=new W,xa=new W,Sa=[1,0,0,0,1,0,0,0,1];function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xa.fromArray(e,a);let o=i.x*Math.abs(xa.x)+i.y*Math.abs(xa.y)+i.z*Math.abs(xa.z),s=t.dot(xa),c=n.dot(xa),l=r.dot(xa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new W,Ta=new U,Ea=0,eo=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},ro=new ca,io=new W,ao=new W,oo=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ro.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(io,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ao)),this.expandByPoint(io.copy(e.center).sub(ao)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},so=0,co=new cr,lo=new ui,uo=new W,fo=new ca,po=new ca,mo=new W,ho=new W,go=new W,_o=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return co.makeRotationFromQuaternion(e),this.applyMatrix4(co),this}rotateX(e){return co.makeRotationX(e),this.applyMatrix4(co),this}rotateY(e){return co.makeRotationY(e),this.applyMatrix4(co),this}rotateZ(e){return co.makeRotationZ(e),this.applyMatrix4(co),this}translate(e,t,n){return co.makeTranslation(e,t,n),this.applyMatrix4(co),this}scale(e,t,n){return co.makeScale(e,t,n),this.applyMatrix4(co),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,fo.min),go.addVectors(this.boundingBox.max,fo.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(fo.min),this.boundingBox.expandByPoint(fo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(fo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(fo.min,po.min),go.addVectors(fo.max,po.max),fo.expandByPoint(ho),fo.expandByPoint(go)):(fo.expandByPoint(po.min),fo.expandByPoint(po.max))}fo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mo.fromBufferAttribute(a,t),o&&(uo.fromBufferAttribute(e,t),mo.add(uo)),r=Math.max(r,n.distanceToSquared(mo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mo.fromBufferAttribute(e,t),mo.normalize(),e.setXYZ(t,mo.x,mo.y,mo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=new W,yo=new W,bo=new G,xo=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vo.subVectors(n,t).cross(yo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bo.getNormalMatrix(e),r=this.coplanarPoint(vo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},So=0,Co=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wo=new W,To=new W,Eo=new W,es=new W,ts=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wo.copy(this.origin).addScaledVector(this.direction,t),wo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){To.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),es.copy(this.origin).sub(To);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=es.dot(this.direction),s=-es.dot(Eo),c=es.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(To).addScaledVector(Eo,d),f}intersectSphere(e,t){if(e.radius<0)return null;wo.subVectors(e.center,this.origin);let n=wo.dot(this.direction),r=wo.dot(wo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,L=E-F*D,te=O-P*A,ne=k-F*A,re=j-P*N,ie=M-F*N,ae=re*ne-ie*te,oe=I*ie-L*re,se=te*L-ne*I;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=ee*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends Co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rs=new cr,is=new ts,as=new oo,os=new W,ss=new W,cs=new W,ls=new W,us=new W,ds=new W,fs=new W,ps=new U,ms=new U,hs=new U,gs=new rr,_s=new rr,vs=new W,ys=new W,bs=class extends ui{constructor(e=new _o,t=new ns){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){_s.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(gs.fromBufferAttribute(a[e],t),o?_s.addScaledVector(gs,r):_s.addScaledVector(gs.sub(n),r))}n.add(_s)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(i),is.copy(e.ray).recast(e.near),as.containsPoint(is.origin)===!1&&(is.intersectSphere(as,os)===null||is.origin.distanceToSquared(os)>(e.far-e.near)**2)||(rs.copy(i).invert(),is.copy(e.ray).applyMatrix4(rs),(n.boundingBox===null||is.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ss),e.getVertexAttribute(`position`,c,cs),e.getVertexAttribute(`position`,l,ls);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ys.copy(s),ys.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ys);return c<n.near||c>n.far?null:{distance:c,point:ys.clone(),object:e}}(e,t,n,r,ss,cs,ls,vs);if(u){let t=new W;sa.getBarycoord(vs,ss,cs,ls,t),i&&(e.getVertexAttribute(`uv`,s,ps),e.getVertexAttribute(`uv`,c,ms),e.getVertexAttribute(`uv`,l,hs),u.uv=new U().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ps),e.getVertexAttribute(`uv1`,c,ms),e.getVertexAttribute(`uv1`,l,hs),u.uv1=new U().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),o&&(e.getVertexAttribute(`normal`,s,us),e.getVertexAttribute(`normal`,c,ds),e.getVertexAttribute(`normal`,l,fs),u.normal=new W().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};sa.getNormal(ss,cs,ls,n.normal),u.face=n,u.barycoord=t}return u}var Ss=class extends nr{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=class extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new cr,Ts=new cr,Es=[],ec=new ca,tc=new cr,nc=new bs,rc=new oo,ic=class extends bs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ca),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ec.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),rc.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(rc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nc.geometry=this.geometry,nc.material=this.material,nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(n),e.ray.intersectsSphere(rc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ws),Ts.multiplyMatrices(n,ws),nc.matrixWorld=Ts,nc.raycast(e,Es);for(let e=0,n=Es.length;e<n;e++){let n=Es[e];n.instanceId=i,n.object=this,t.push(n)}Es.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ac=new oo,oc=new U(.5,.5),sc=new W,cc=class{constructor(e=new xo,t=new xo,n=new xo,r=new xo,i=new xo,a=new xo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ac.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ac.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ac)}intersectsSprite(e){return ac.center.set(0,0,0),ac.radius=.7071067811865476+oc.distanceTo(e.center),ac.applyMatrix4(e.matrixWorld),this.intersectsSphere(ac)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sc.x=r.normal.x>0?e.max.x:e.min.x,sc.y=r.normal.y>0?e.max.y:e.min.y,sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lc=new cr,uc=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];lc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cc),n[e].setFromProjectionMatrix(lc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dc=class extends Co{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new W,pc=new W,mc=new cr,hc=new ts,gc=new oo,_c=new W,vc=new W,yc=class extends ui{constructor(e=new _o,t=new dc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fc.fromBufferAttribute(t,e-1),pc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fc.distanceTo(pc);e.setAttribute(`lineDistance`,new q(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),gc.radius+=i,e.ray.intersectsSphere(gc)===!1)return;mc.copy(r).invert(),hc.copy(e.ray).applyMatrix4(mc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=bc(this,e,hc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=bc(this,e,hc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=bc(this,e,hc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=bc(this,e,hc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(fc.fromBufferAttribute(s,i),pc.fromBufferAttribute(s,a),n.distanceSqToSegment(fc,pc,_c,vc)>r)return;_c.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:vc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var xc=new W,Sc=new W,Cc=class extends yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)xc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+xc.distanceTo(Sc);e.setAttribute(`lineDistance`,new q(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},wc=class extends nr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tc=class extends nr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ec=class extends nr{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},el=class extends Ec{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tl=class extends nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nl=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rl=class e extends _o{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},il=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},al=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new U:new W);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new cr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ol=class extends al{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends ol{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ll=new W,ul=new W,dl=new n,fl=new n,pl=new n,ml=class extends al{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ul.subVectors(n[0],n[1]).add(n[0]),s=ul);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ll.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ll),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),dl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),fl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),pl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(dl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),fl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),pl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(dl.calc(o),fl.calc(o),pl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function gl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function _l(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var vl=class extends al{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(_l(e,n.x,r.x,i.x,a.x),_l(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},r=class extends al{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(_l(e,n.x,r.x,i.x,a.x),_l(e,n.y,r.y,i.y,a.y),_l(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends al{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends al{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends al{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(gl(e,n.x,r.x,i.x),gl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends al{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(gl(e,n.x,r.x,i.x),gl(e,n.y,r.y,i.y),gl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends al{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(hl(a,o.x,s.x,c.x,l.x),hl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},Tl=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:ml,CubicBezierCurve:vl,CubicBezierCurve3:r,EllipseCurve:ol,LineCurve:bl,LineCurve3:xl,QuadraticBezierCurve:Sl,QuadraticBezierCurve3:Cl,SplineCurve:wl}),El=class extends al{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Tl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Tl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},eu=class extends El{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bl(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Sl(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new vl(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new wl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ol(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tu=class extends eu{constructor(e){super(e),this.uuid=an(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new eu().fromJSON(n))}return this}};function nu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ru(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ru(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(mu(o))}i.sort(uu);for(let e=0;e<i.length;e++)n=du(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return au(a,o,n,s,c,l,0),o}function ru(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Tu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Tu(i/r|0,e[i],e[i+1],a);return a&&yu(a,a.next)&&(Eu(a),a=a.next),a}function iu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(yu(n,n.next)||vu(n.prev,n,n.next)===0)){if(Eu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function au(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=pu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?su(e,r,i,a):ou(e))t.push(c.i,e.i,l.i),Eu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=cu(iu(e),t),au(e,t,n,r,i,a,2)):o===2&&lu(e,t,n,r,i,a):au(iu(e),t,n,r,i,a,1);break}}}function ou(e){let t=e.prev,n=e.next;if(vu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&gu(r,o,i,s,a,c,p.x,p.y)&&vu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function su(e,t,n,r){let i=e.prev,a=e.next;if(vu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=pu(f,p,t,n,r),_=pu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&gu(o,l,s,u,c,d,v.x,v.y)&&vu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&gu(o,l,s,u,c,d,y.x,y.y)&&vu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&gu(o,l,s,u,c,d,v.x,v.y)&&vu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&gu(o,l,s,u,c,d,y.x,y.y)&&vu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!yu(r,i)&&bu(r,n,n.next,i)&&Cu(r,i)&&Cu(i,r)&&(t.push(r.i,n.i,i.i),Eu(n),Eu(n.next),n=e=i),n=n.next}while(n!==e);return iu(n)}function lu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&_u(o,e)){let s=wu(o,e);o=iu(o,o.next),s=iu(s,s.next),au(o,t,n,r,i,a,0),au(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function uu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function du(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(yu(e,n))return n;do{if(yu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&hu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Cu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&fu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=wu(n,e);return iu(r,r.next),iu(n,n.next)}function fu(e,t){return vu(e.prev,e,t.prev)<0&&vu(t.next,e,e.next)<0}function pu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function mu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function hu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function gu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&hu(e,t,n,r,i,a,o,s)}function _u(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&bu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Cu(e,t)&&Cu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(vu(e.prev,e,t.prev)||vu(e,t.prev,t))||yu(e,t)&&vu(e.prev,e,e.next)>0&&vu(t.prev,t,t.next)>0)}function vu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function yu(e,t){return e.x===t.x&&e.y===t.y}function bu(e,t,n,r){let i=Su(vu(e,t,n)),a=Su(vu(e,t,r)),o=Su(vu(n,r,e)),s=Su(vu(n,r,t));return!!(i!==a&&o!==s||i===0&&xu(e,n,t)||a===0&&xu(e,r,t)||o===0&&xu(n,e,r)||s===0&&xu(n,t,r))}function xu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Su(e){return e>0?1:e<0?-1:0}function Cu(e,t){return vu(e.prev,e,e.next)<0?vu(e,t,e.next)>=0&&vu(e,e.prev,t)>=0:vu(e,t,e.prev)<0||vu(e,e.next,t)<0}function wu(e,t){let n=ed(e.i,e.x,e.y),r=ed(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Tu(e,t,n,r){let i=ed(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Eu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ed(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var td=class{static triangulate(e,t,n=2){return nu(e,t,n)}},nd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];rd(e),id(n,e);let a=e.length;t.forEach(rd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,id(n,t[e]);let o=td.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function rd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function id(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ad=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},od=class e extends _o{constructor(e=new tu([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new q(r,3)),this.setAttribute(`normal`,new q(i,3)),this.setAttribute(`uv`,new q(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;nd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];nd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=nd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},sd=class e extends _o{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function cd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ud(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ud(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ld(e){let t={};for(let n=0;n<e.length;n++){let r=cd(e[n]);for(let e in r)t[e]=r[e]}return t}function ud(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var fd={clone:cd,merge:ld},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hd=class extends Co{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new cr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gd=class extends hd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_d=class extends Co{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vd=class extends Co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ut,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yd=class extends Co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cd=class extends Sd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ct,endingEnd:ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case z:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case z:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wd=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Td=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ed=class extends Sd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nf(n,t,g,y,r);i[p]=ef(x,o,_,b,m)}return i}};function ef(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ef(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bd(t,this.TimeBufferType),this.values=bd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bd(e.times,Array),values:bd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xd(e.settings)&&(n.settings={inTangents:bd(e.settings.inTangents,Array),outTangents:bd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ed(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case R:t=this.InterpolantFactoryMethodSmooth;break;case st:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return R;case this.InterpolantFactoryMethodBezier:return st}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xd(this.settings)&&(af(this.settings.inTangents,e),af(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xd(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===R,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function af(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function of(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rf.prototype.ValueTypeName=``,rf.prototype.TimeBufferType=Float32Array,rf.prototype.ValueBufferType=Float32Array,rf.prototype.DefaultInterpolation=ot;var sf=class extends rf{constructor(e,t,n){super(e,t,n)}};sf.prototype.ValueTypeName=`bool`,sf.prototype.ValueBufferType=Array,sf.prototype.DefaultInterpolation=at,sf.prototype.InterpolantFactoryMethodLinear=void 0,sf.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};cf.prototype.ValueTypeName=`color`;var lf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};lf.prototype.ValueTypeName=`number`;var uf=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},df=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new uf(this.times,this.values,this.getValueSize(),e)}};df.prototype.ValueTypeName=`quaternion`,df.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends rf{constructor(e,t,n){super(e,t,n)}};ff.prototype.ValueTypeName=`string`,ff.prototype.ValueBufferType=Array,ff.prototype.DefaultInterpolation=at,ff.prototype.InterpolantFactoryMethodLinear=void 0,ff.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};pf.prototype.ValueTypeName=`vector`;var mf=class extends ui{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hf=class extends mf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gf=new cr,_f=new W,vf=new W,yf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new cr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new rr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bf=new W,xf=new pn,Sf=new W,Cf=class extends ui{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new cr,this.projectionMatrix=new cr,this.projectionMatrixInverse=new cr,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bf,xf,Sf),Sf.x===1&&Sf.y===1&&Sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bf,xf,Sf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bf,xf,Sf),Sf.x===1&&Sf.y===1&&Sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bf,xf,Sf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wf=new W,Tf=new U,Ef=new U,ep=class extends Cf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wf.x,wf.y).multiplyScalar(-e/wf.z),wf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wf.x,wf.y).multiplyScalar(-e/wf.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Ef),t.subVectors(Ef,Tf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tp=class extends Cf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},np=class extends yf{constructor(){super(new tp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rp=class extends mf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.shadow=new np}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ip=class extends _o{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ap=-90,op=1,sp=class extends ui{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ep(ap,op,e,t);r.layers=this.layers,this.add(r);let i=new ep(ap,op,e,t);i.layers=this.layers,this.add(i);let a=new ep(ap,op,e,t);a.layers=this.layers,this.add(a);let o=new ep(ap,op,e,t);o.layers=this.layers,this.add(o);let s=new ep(ap,op,e,t);s.layers=this.layers,this.add(s);let c=new ep(ap,op,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cp=class extends ep{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lp=RegExp(`[\\[\\]\\.:\\/]`,`g`),up=`[^\\[\\]\\.:\\/]`,dp=`((?:WC+[\\/:])*)`.replace(`WC`,up),fp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,up),pp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,up),mp=RegExp(`^`+dp+`([^\\[\\]:\\/]+)?`+fp+pp+`$`),hp=[`material`,`materials`,`bones`,`map`],gp=[`__proto__`,`constructor`,`prototype`],_p=class{constructor(e,t,n){let r=n||vp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lp,``)}static parseTrackName(e){let t=mp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(gp.includes(r)||gp.includes(n.objectIndex)||gp.includes(i)||gp.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vp.Composite=_p,vp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vp.prototype.GetterByBindingType=[vp.prototype._getValue_direct,vp.prototype._getValue_array,vp.prototype._getValue_arrayElement,vp.prototype._getValue_toArray],vp.prototype.SetterByBindingTypeAndVersioning=[[vp.prototype._setValue_direct,vp.prototype._setValue_direct_setNeedsUpdate,vp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vp.prototype._setValue_array,vp.prototype._setValue_array_setNeedsUpdate,vp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vp.prototype._setValue_arrayElement,vp.prototype._setValue_arrayElement_setNeedsUpdate,vp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vp.prototype._setValue_fromArray,vp.prototype._setValue_fromArray_setNeedsUpdate,vp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yp=new cr,bp=class{constructor(e,t,n=0,r=1/0){this.ray=new ts(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return yp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yp),this}intersectObject(e,t=!0,n=[]){return Sp(e,this,n,t),n.sort(xp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Sp(e[r],this,n,t);return n.sort(xp),n}};function xp(e,t){return e.distance-t.distance}function Sp(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Sp(r[e],t,n,!0)}}var Cp=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=H(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(H(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var wp=class extends Et{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Tp(e,t,n,r){let i=function(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ee:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case re:return Math.max(e,16)*Math.max(t,8)/4;case L:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Ep(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function em(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var tm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},nm=class extends ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nl(5,5,5),i=new hd({name:`CubemapFromEquirect`,uniforms:cd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new bs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new sp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},rm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sp(1,10,null),this._boxMesh=new bs(new nl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=om(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function im(e,t,n){return new nm(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:pt,depthBuffer:n})}function am(e,t,n){return new hd({name:e,uniforms:t,vertexShader:tm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function om(e){return am(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function sm(e){return am(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cm=256,lm=256,um=512,dm=class{constructor(e){this._cubeMapGenerator=new rm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(cn(6/i),16),cm),o=Math.min(2*a,lm),s=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-s*s/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=im(a,!1,!1),n.texture.minFilter=c);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=am(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cn(n),lm),um);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=im(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},fm={basic:{uniforms:ld([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:tm.meshbasic_vert,fragmentShader:tm.meshbasic_frag},lambert:{uniforms:ld([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:tm.meshlambert_vert,fragmentShader:tm.meshlambert_frag},phong:{uniforms:ld([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tm.meshphong_vert,fragmentShader:tm.meshphong_frag},standard:{uniforms:ld([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tm.meshphysical_vert,fragmentShader:tm.meshphysical_frag},toon:{uniforms:ld([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:tm.meshtoon_vert,fragmentShader:tm.meshtoon_frag},matcap:{uniforms:ld([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:tm.meshmatcap_vert,fragmentShader:tm.meshmatcap_frag},points:{uniforms:ld([J.points,J.fog]),vertexShader:tm.points_vert,fragmentShader:tm.points_frag},dashed:{uniforms:ld([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tm.linedashed_vert,fragmentShader:tm.linedashed_frag},depth:{uniforms:ld([J.common,J.displacementmap]),vertexShader:tm.depth_vert,fragmentShader:tm.depth_frag},normal:{uniforms:ld([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:tm.meshnormal_vert,fragmentShader:tm.meshnormal_frag},sprite:{uniforms:ld([J.sprite,J.fog]),vertexShader:tm.sprite_vert,fragmentShader:tm.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tm.background_vert,fragmentShader:tm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:tm.backgroundCube_vert,fragmentShader:tm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tm.cube_vert,fragmentShader:tm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tm.equirect_vert,fragmentShader:tm.equirect_frag},distance:{uniforms:ld([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tm.distance_vert,fragmentShader:tm.distance_frag},shadow:{uniforms:ld([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:tm.shadow_vert,fragmentShader:tm.shadow_frag}};fm.physical={uniforms:ld([fm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:tm.meshphysical_vert,fragmentShader:tm.meshphysical_frag};var pm={r:0,b:0,g:0},mm=new cr,hm=new G;hm.set(-1,0,0,0,1,0,0,0,1);function gm(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new dm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(pm,dd(e)),n.buffers.color.setClear(pm.r,pm.g,pm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new bs(new nl(1,1,1),new hd({name:`BackgroundCubeMaterial`,uniforms:cd(fm.backgroundCube.uniforms),vertexShader:fm.backgroundCube.vertexShader,fragmentShader:fm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hm),l.material.toneMapped=yn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new bs(new ad(2,2),new hd({name:`BackgroundMaterial`,uniforms:cd(fm.background.uniforms),vertexShader:fm.background.vertexShader,fragmentShader:fm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function _m(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function vm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ym(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function bm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xo,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var xm=256,Sm=3,Cm=20,wm=256,Tm=16,Em=3,eh=new W,th=new K,nh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=eh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(th));let h=new sp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xm,cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=im(e,!1,!1),n=Math.log2(e)-Sm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=im(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=am(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wm}u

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
	`),this._integrationMaterial=am(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Em)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=am(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function rh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new nh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new nh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new nm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ih(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ah(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function oh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function sh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function ch(e,t,n){let r=new WeakMap,i=new rr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new or(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function lh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var uh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function dh(e,t,n,r,i,a){let o=new ar(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _o;u.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new q([0,2,0,0,2,0],2));let d=new gd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bs(u,d),p=new tp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new ar(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new ar(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ec(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=uh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var fh=new nr,ph=new Ec(1,1),mh=new el(1),hh=new or,gh=new e,_h=new wc,vh=[],yh=[],bh=new Float32Array(16),xh=new Float32Array(9),Sh=new Float32Array(4);function Ch(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=vh[i];if(a===void 0&&(a=new Float32Array(i),vh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function wh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Th(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Eh(e,t){let n=yh[t];n===void 0&&(n=new Int32Array(t),yh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wh(n,t))return;e.uniform2fv(this.addr,t),Th(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wh(n,t))return;e.uniform3fv(this.addr,t),Th(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wh(n,t))return;e.uniform4fv(this.addr,t),Th(n,t)}}function ig(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Th(n,t)}else{if(wh(n,r))return;Sh.set(r),e.uniformMatrix2fv(this.addr,!1,Sh),Th(n,r)}}function ag(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Th(n,t)}else{if(wh(n,r))return;xh.set(r),e.uniformMatrix3fv(this.addr,!1,xh),Th(n,r)}}function og(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Th(n,t)}else{if(wh(n,r))return;bh.set(r),e.uniformMatrix4fv(this.addr,!1,bh),Th(n,r)}}function sg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wh(n,t))return;e.uniform2iv(this.addr,t),Th(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wh(n,t))return;e.uniform3iv(this.addr,t),Th(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wh(n,t))return;e.uniform4iv(this.addr,t),Th(n,t)}}function dg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wh(n,t))return;e.uniform2uiv(this.addr,t),Th(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wh(n,t))return;e.uniform3uiv(this.addr,t),Th(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wh(n,t))return;e.uniform4uiv(this.addr,t),Th(n,t)}}function hg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function gg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?hg(ph):fh,n.setTexture2D(t||a,i)}function _g(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||gh,i)}function vg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?hg(mh):_h,n.setTextureCube(t||a,i)}function yg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||hh,i)}function bg(e,t){e.uniform1fv(this.addr,t)}function xg(e,t){let n=Ch(t,this.size,2);e.uniform2fv(this.addr,n)}function Sg(e,t){let n=Ch(t,this.size,3);e.uniform3fv(this.addr,n)}function Cg(e,t){let n=Ch(t,this.size,4);e.uniform4fv(this.addr,n)}function wg(e,t){let n=Ch(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Tg(e,t){let n=Ch(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Eg(e,t){let n=Ch(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function e_(e,t){e.uniform1iv(this.addr,t)}function t_(e,t){e.uniform2iv(this.addr,t)}function n_(e,t){e.uniform3iv(this.addr,t)}function r_(e,t){e.uniform4iv(this.addr,t)}function i_(e,t){e.uniform1uiv(this.addr,t)}function a_(e,t){e.uniform2uiv(this.addr,t)}function o_(e,t){e.uniform3uiv(this.addr,t)}function s_(e,t){e.uniform4uiv(this.addr,t)}function c_(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i),o;wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?hg(ph):fh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function l_(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i);wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||gh,a[e])}function u_(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i),o;wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?hg(mh):_h;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function d_(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i);wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||hh,a[e])}var f_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return rg;case 35674:return ig;case 35675:return ag;case 35676:return og;case 5124:case 35670:return sg;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}(t.type)}},p_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return bg;case 35664:return xg;case 35665:return Sg;case 35666:return Cg;case 35674:return wg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return r_;case 5125:return i_;case 36294:return a_;case 36295:return o_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}(t.type)}},m_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},h_=/(\w+)(\])?(\[|\.)?/g;function g_(e,t){e.seq.push(t),e.map[t.id]=t}function __(e,t,n){let r=e.name,i=r.length;for(h_.lastIndex=0;;){let a=h_.exec(r),o=h_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){g_(n,l===void 0?new f_(s,e,t):new p_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new m_(s),g_(n,e)),n=e}}}var v_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);__(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function y_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var b_=37297,x_=0,S_=new G;function C_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var w_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},T_=new W;function E_(e){return e!==``}function e1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function t1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function r1(e){return e.replace(n1,i1)}function i1(e,t){let n=tm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return r1(n)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o1(e){return e.replace(a1,s1)}function s1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function c1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var l1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},u1={302:`ENVMAP_MODE_REFRACTION`},d1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function f1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return l1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:u1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:d1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(E_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(E_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(E_).join(`
`)).length>0&&(g+=`
`)):(h=[c1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(E_).join(`
`),g=[c1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:tm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=w_[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,tm.colorspace_pars_fragment,function(e,t){let n=function(e){yn._getMatrix(S_,yn.workingColorSpace,e);let t=`mat3( ${S_.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(yn.getLuminanceCoefficients(T_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${T_.x.toFixed(4)}, ${T_.y.toFixed(4)}, ${T_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(E_).join(`
`)),o=r1(o),o=e1(o,n),o=t1(o,n),s=r1(s),s=e1(s,n),s=t1(s,n),o=o1(o),s=o1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=y_(i,i.VERTEX_SHADER,v),x=y_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=C_(i,b,`vertex`),n=C_(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new v_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,b_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=x_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var p1=0,m1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new h1(e),t.set(e,n)),n}},h1=class{constructor(e){this.id=p1++,this.code=e,this.usedTimes=0}};function g1(e,t,n,r,i,a){let o=new yr,s=new m1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=fm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,I=!!x,L=I&&x.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,R=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,z={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:yn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:L,envMapMaxLod:L?lt.length-1:null,envMapSize:L?lt[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:R,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&yn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&yn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=fm[t];n=fd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new f1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function _1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function v1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function b1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||v1),r.length>1&&r.sort(t||y1),i.length>1&&i.sort(t||y1)}}}function x1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new b1,e.set(t,[i])):n>=r.length?(i=new b1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function S1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new K};break;case`SpotLight`:n={position:new W,direction:new W,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var C1=0;function w1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function T1(e){let t=new S1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new cr,o=new cr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(w1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=C1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function E1(e){let t=new T1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function e0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new E1(e),t.set(n,[a])):r>=i.length?(a=new E1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var t0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n0=`uniform sampler2D shadow_pass;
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
}`,r0=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],i0=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],a0=new cr,o0=new W,s0=new W;function c0(e,t,n){let r=new cc,i=new U,o=new U,s=new rr,l=new vd,u=new yd,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new hd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:t0,fragmentShader:n0}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new _o;y.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new bs(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ar(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ec(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new nm(i.x),p.map.depthTexture=new el(i.x,g)):(p.map=new ar(i.x,i.y),p.map.depthTexture=new Ec(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),o0.setFromMatrixPosition(d.matrixWorld),e.position.copy(o0),s0.copy(e.position),s0.add(r0[t]),e.up.copy(i0[t]),e.lookAt(s0),e.updateMatrixWorld(),n.makeTranslation(-o0.x,-o0.y,-o0.z),a0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(a0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new ar(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function l0(e,t){let n=new function(){let t=!1,n=new rr,r=null,i=new rr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),I=new rr().fromArray(F),L=new rr().fromArray(ee);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function u0(e,t,n,r,d,f,p){let m=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new U,_=new WeakMap,v=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):bt(`canvas`)}function T(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function D(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mt:yn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,x.add(t),S.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function F(e){I(e.target)}function ee(e){L(e.target)}function I(e){e.removeEventListener(`dispose`,F),P(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=b.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&b.delete(n)}r.remove(e)}(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function L(t){t.removeEventListener(`dispose`,ee),P(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&I(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=b.get(i);delete a[n.__cacheKey],p.memory.textures--}let ne=0;function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=le(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=yn.getPrimaries(yn.workingColorSpace),r=i.colorSpace===``?null:yn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=T(i.image[e],!0,d.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ye(i,m[e]);let h=m[0],g=f.convert(i.format,i.colorSpace),_=f.convert(i.type),v=A(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=M(i,h),C;if(ce(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=j(i.format===O,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[cl]:e.REPEAT,[yl]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},oe={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,i){let s=i.magFilter,c=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=a,c=c!==1003&&c!==1006&&i.mipmaps.length>0?o:a),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[c]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,d.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),N(n));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=le(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=yn.getPrimaries(yn.workingColorSpace),r=i.colorSpace===``?null:yn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=T(i.image,!1,d.maxTextureSize);r=ye(i,r);let u=f.convert(i.format,i.colorSpace),p=f.convert(i.type),m=A(i.internalFormat,u,p,i.normalized,i.colorSpace,i.isVideoTexture);ce(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=M(i,r);if(i.isDepthTexture)m=j(i.format===O,i.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,p,null));else if(i.isDataTexture){if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data);i.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,u,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(b){if(i.layerUpdates.size>0){let r=Tp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,u,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data):u===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=Tp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,u,p,r.data)}else if(i.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,u,p,r.data);else if(i.isFramebufferTexture){if(y){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,u,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),v.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=be(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,p,h):n.texImage2D(e.TEXTURE_2D,t,m,u,p,h);i.generateMipmaps=!1}else if(_){if(y){let t=be(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,u,p,r);E(i)&&i.mipmapsAutoUpdate===!0&&D(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function fe(t,i,a,o,s,c){let l=f.convert(a.format,a.colorSpace),u=f.convert(a.type),d=A(a.internalFormat,l,u,a.normalized,a.colorSpace),p=r.get(i),h=r.get(a);if(h.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,_e(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=A(a.internalFormat,o,s,a.normalized,a.colorSpace);ve(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let l=s.__webglTexture,u=_e(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ve(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[];function _e(e){return Math.min(d.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=ne;return e>=d.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ee),N(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,p.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&ve(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?D(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ce(l,o),fe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&D(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?D(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),h===!0&&(ge.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ge.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?L(t):I(t))}x.clear(),v.clear()}}function d0(e,t){return{convert:function(n,r=``){let i,a=yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var f0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p0=`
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

}`,m0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hd({vertexShader:f0,fragmentShader:p0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bs(new ad(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h0=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new m0,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new U,k=null,A=null,j=new ep;j.viewport=new rr;let M=new ep;M.viewport=new rr;let N=[j,M],P=new cp,F=null,ee=null;function I(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,ee=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ar(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new Ec(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ar(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||ee!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,ee=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ne(P,i);for(let e=0;e<a.length;e++)ne(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let re=null,ie=new Ep;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new ep,o.layers.enable(n),o.viewport=new rr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tl,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},g0=new cr,_0=new G;_0.set(-1,0,0,0,1,0,0,0,1);function v0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(g0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,dd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function y0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var b0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),x0=null,S0=class{constructor(e={}){let{canvas:t=function(){let e=bt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=d}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=_,w=new Set([N,M,A]),T=new Set([d,g,m,x,y,b]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,P=null,F=[],ee=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=ft;let oe=0,se=0,ce=null,le=-1,ue=null,de=new rr,fe=new rr,pe=null,me=new K(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new rr(0,0,ge,_e),Se=new rr(0,0,ge,_e),Ce=!1,we=new cc,Te=new uc,Ee=!1,et=!1,tt=new cr,nt=new W,rt=new rr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let R=n;function st(e,n){return t.getContext(e,n)}let ct,lt,z,ut,dt,pt,mt,ht,gt,_t,vt,xt,Ct,wt,Tt,Et,en,tn,nn,rn,an,H,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),R===null){let t=`webgl2`;if((R=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),V(`WebGLRenderer: `+e.message),e}function sn(){ct=new ih(R),ct.init(),an=new d0(R,ct),lt=new ym(R,ct,e,an),z=new l0(R,ct),lt.reversedDepthBuffer&&h&&z.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),ut=new sh(R),dt=new _1,pt=new u0(R,ct,z,dt,lt,an,ut),mt=new rh(L),ht=new em(R),H=new _m(R,ht),gt=new ah(R,ht,ut,H),_t=new lh(R,gt,ht,H,ut),tn=new ch(R,lt,pt),Tt=new bm(dt),vt=new g1(L,mt,ct,lt,H,Tt),xt=new v0(L,dt),Ct=new x1,wt=new e0(ct),en=new gm(L,mt,z,_t,S,s),Et=new c0(L,_t,lt),on=new y0(R,ut,lt,z),nn=new vm(R,ct,ut),rn=new oh(R,ct,ut),ut.programs=vt.programs,L.capabilities=lt,L.extensions=ct,L.properties=dt,L.renderLists=Ct,L.shadowMap=Et,L.state=z,L.info=ut}C!==1009&&(I=new dh(C,t.width,t.height,o,r,i));let cn=new h0(L,R);function ln(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),te=!0}function un(){St(`WebGLRenderer: Context Restored.`),te=!1;let e=ut.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;sn(),ut.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function dn(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=dt.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),dt.remove(e)}(t)}function U(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Ee===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=cn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){cn.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}I.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),z.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){z.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=w.has(t)}if(e){let e=ce.texture.type,t=T.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferuiv(R.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferiv(R.COLOR,0,D))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),I!==null&&I.dispose(),en.dispose(),Ct.dispose(),wt.dispose(),pt.dispose(),dt.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),H.dispose(),on.dispose(),vt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,mn),cn.removeEventListener(`sessionend`,hn),G.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=it),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?L.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:yn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=mt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(g=L.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=_===void 0?0:_.length,b=dt.get(r),x=P.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;Tt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Tt.numPlanes||b.numIntersection!==Tt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Sn(P.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=dt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):Cn(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),A=b.uniforms;if(z.useProgram(w.program)&&(D=E=T=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(R,`projectionMatrix`,e.projectionMatrix),k.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(R,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&k.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(R,`sunShadowMap`,x.state.sunShadowMap,pt),x.state.directionalShadowMap.length>0&&k.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,pt),x.state.spotShadowMap.length>0&&k.setValue(R,`spotShadowMap`,x.state.spotShadowMap,pt),x.state.pointShadowMap.length>0&&k.setValue(R,`pointShadowMap`,x.state.pointShadowMap,pt)),i.isSkinnedMesh){k.setOptional(R,i,`bindMatrix`),k.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(R,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(k.setOptional(R,i,`batchingTexture`),k.setValue(R,`batchingTexture`,i._matricesTexture,pt),k.setOptional(R,i,`batchingIdTexture`),k.setValue(R,`batchingIdTexture`,i._indirectTexture,pt),k.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(R,`batchingColorTexture`,i._colorsTexture,pt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&tn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(x0===null&&(x0=new Ss(b0,16,16,j,v),x0.name=`DFG_LUT`,x0.minFilter=c,x0.magFilter=c,x0.wrapS=yl,x0.wrapT=yl,x0.generateMipmaps=!1,x0.needsUpdate=!0),x0)),E){if(k.setValue(R,`toneMappingExposure`,L.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&xt.refreshFogUniforms(A,a),xt.refreshMaterialUniforms(A,r,ve,_e,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}v_.upload(R,wn(b),A,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(v_.upload(R,wn(b),A,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(R,`center`,i.center),k.setValue(R,`modelViewMatrix`,i.modelViewMatrix),k.setValue(R,`normalMatrix`,i.normalMatrix),k.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=gt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;H.setup(i,r,s,n,l);let g,_=nn;if(l!==null&&(g=ht.get(l),(_=rn).setIndex(g)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*ot()),_.setMode(R.LINES)):_.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*ot()),i.isLineSegments?_.setMode(R.LINES):i.isLineLoop?_.setMode(R.LINE_LOOP):_.setMode(R.LINE_STRIP)}else i.isPoints?_.setMode(R.POINTS):i.isSprite&&_.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?ht.get(l).bytesPerElement:1,o=dt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),P=wt.get(n),P.init(t),ee.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),ne!==null&&ne.updateLights(P.state.lightsArray),et=this.localClippingEnabled,(Ee=Tt.init(this.clippingPlanes,et))===!0&&Tt.setGlobalState(this.clippingPlanes,t),ne!==null&&Et.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];U(o,n,t,e),r.add(o)}else U(i,n,t,e),r.add(i)}}),P=ee.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=dt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){G.stop()}function hn(){G.start()}let G=new Ep;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=_t.update(e),a=e.material;a.visible&&k.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,rt.z,s,t)}}else a.visible&&k.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),Ee===!0&&Tt.setGlobalState(L.clippingPlanes,n),r&&z.viewport(de.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new ar(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*L.transmissionResolutionScale,o.w*L.transmissionResolutionScale);let s=L.getRenderTarget(),c=L.getActiveCubeFace(),l=L.getActiveMipmapLevel();L.setRenderTarget(a),L.getClearColor(me),(he=L.getClearAlpha())<1&&L.setClearColor(0xffffff,.5),L.clear(),at&&en.render(n);let f=L.toneMapping;L.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),Ee===!0&&Tt.setGlobalState(L.clippingPlanes,r),bn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}L.setRenderTarget(s,c,l),L.setClearColor(me,he),p!==void 0&&(r.viewport=p),L.toneMapping=f}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(L,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(L,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=2):L.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(L,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=it);let r=dt.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=vt.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,L),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=v_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=dt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=dt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}G.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&G.setContext(self),this.setAnimationLoop=function(e){pn=e,cn.setAnimationLoop(e),e===null?G.stop():G.start()},cn.addEventListener(`sessionstart`,mn),cn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=I!==null&&(ce===null||n)&&I.begin(L,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(L,e,t,ce),P=wt.get(e,ee.length),P.init(t),P.state.textureUnits=pt.getTextureUnits(),ee.push(P),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,yt,t.reversedDepth),et=this.localClippingEnabled,Ee=Tt.init(this.clippingPlanes,et),k=Ct.get(e,F.length),k.init(),F.push(k),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=L.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,L.sortObjects)}gn(e,t,0,L.sortObjects),k.finish(),ne!==null&&ne.updateLights(P.state.lightsArray),L.sortObjects===!0&&k.sort(ye,be),(at=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&en.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Tt.beginShadows();let i=P.state.shadowsArray;if(Et.render(i,e,t),Ee===!0&&Tt.endShadows(),(r&&I.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);at&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(k,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),at&&en.render(e),_n(k,e,t)}ce!==null&&se===0&&(pt.updateMultisampleRenderTarget(ce),pt.updateRenderTargetMipmap(ce)),r&&I.end(L),e.isScene===!0&&e.onAfterRender(L,e,t),H.resetDefaultState(),le=-1,ue=null,ee.pop(),ee.length>0?(P=ee[ee.length-1],pt.setTextureUnits(P.state.textureUnits),Ee===!0&&Tt.setGlobalState(L.clippingPlanes,P.state.camera)):P=null,F.pop(),k=F.length>0?F[F.length-1]:null,ne!==null&&ne.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=dt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),dt.get(e.texture).__webglTexture=t,dt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=dt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=dt.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,z.viewport(de),z.scissor(fe),z.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,dt.get(e.texture).__webglTexture,dt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&dt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=dt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?dt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=re),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(de),z.scissor(fe),z.setScissorTest(pe),i){let r=dt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=dt.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=dt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=dt.get(e),r=dt.get(t),h=dt.get(n.__renderTarget),g=dt.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,dt.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,dt.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||dt.has(e)){let n=dt.get(e),r=dt.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){dt.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,z.reset(),H.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=yn._getUnpackColorSpace()}},C0={type:`change`},w0={type:`start`},T0={type:`end`},E0=new ts,ev=new xo,tv=Math.cos(70*fn.DEG2RAD),nv=new W,rv=2*Math.PI,iv={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},av=1e-6,ov=class extends wp{constructor(e,t=null){super(e,t),this.state=iv.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:sr.ROTATE,MIDDLE:sr.DOLLY,RIGHT:sr.PAN},this.touches={ONE:sl.ROTATE,TWO:sl.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new pn,this._lastTargetPosition=new W,this._quat=new pn().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cp,this._sphericalDelta=new Cp,this._scale=1,this._panOffset=new W,this._rotateStart=new U,this._rotateEnd=new U,this._rotateDelta=new U,this._panStart=new U,this._panEnd=new U,this._panDelta=new U,this._dollyStart=new U,this._dollyEnd=new U,this._dollyDelta=new U,this._dollyDirection=new W,this._mouse=new U,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cv.bind(this),this._onPointerDown=sv.bind(this),this._onPointerUp=lv.bind(this),this._onContextMenu=gv.bind(this),this._onMouseWheel=fv.bind(this),this._onKeyDown=pv.bind(this),this._onTouchStart=mv.bind(this),this._onTouchMove=hv.bind(this),this._onMouseDown=uv.bind(this),this._onMouseMove=dv.bind(this),this._interceptControlDown=_v.bind(this),this._interceptControlUp=vv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=iv.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(C0),this.update(),this.state=iv.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;nv.copy(t).sub(this.target),nv.applyQuaternion(this._quat),this._spherical.setFromVector3(nv),this.autoRotate&&this.state===iv.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=rv:n>Math.PI&&(n-=rv),r<-Math.PI?r+=rv:r>Math.PI&&(r-=rv),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(nv.setFromSpherical(this._spherical),nv.applyQuaternion(this._quatInverse),t.copy(this.target).add(nv),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=nv.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new W(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new W(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=nv.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(E0.origin.copy(this.object.position),E0.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(E0.direction))<tv?this.object.lookAt(this.target):(ev.setFromNormalAndCoplanarPoint(this.object.up,this.target),E0.intersectPlane(ev,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>av||8*(1-this._lastQuaternion.dot(this.object.quaternion))>av||this._lastTargetPosition.distanceToSquared(this.target)>av?(this.dispatchEvent(C0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?rv/60/60*this.autoRotateSpeed:rv/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nv.setFromMatrixColumn(t,0),nv.multiplyScalar(-e),this._panOffset.add(nv)}_panUp(e,t){this.screenSpacePanning===!0?nv.setFromMatrixColumn(t,1):(nv.setFromMatrixColumn(t,0),nv.crossVectors(this.object.up,nv)),nv.multiplyScalar(e),this._panOffset.add(nv)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;nv.copy(r).sub(this.target);let i=nv.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(rv*this._rotateDelta.x/t.clientHeight),this._rotateUp(rv*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(rv*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-rv*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(rv*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-rv*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(rv*this._rotateDelta.x/t.clientHeight),this._rotateUp(rv*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new U,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function sv(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function cv(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function lv(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(T0),this.state=iv.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function uv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case sr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=iv.DOLLY;break;case sr.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=iv.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=iv.ROTATE}break;case sr.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=iv.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=iv.PAN}break;default:this.state=iv.NONE}this.state!==iv.NONE&&this.dispatchEvent(w0)}function dv(e){switch(this.state){case iv.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case iv.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case iv.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function fv(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===iv.NONE&&(e.preventDefault(),this.dispatchEvent(w0),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(T0))}function pv(e){this.enabled!==!1&&this._handleKeyDown(e)}function mv(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case sl.ROTATE:if(this.enableRotate===!1){this.state=iv.NONE;break}this._handleTouchStartRotate(e),this.state=iv.TOUCH_ROTATE;break;case sl.PAN:if(this.enablePan===!1){this.state=iv.NONE;break}this._handleTouchStartPan(e),this.state=iv.TOUCH_PAN;break;default:this.state=iv.NONE}break;case 2:switch(this.touches.TWO){case sl.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=iv.TOUCH_DOLLY_PAN;break;case sl.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=iv.TOUCH_DOLLY_ROTATE;break;default:this.state=iv.NONE}break;default:this.state=iv.NONE}this.state!==iv.NONE&&this.dispatchEvent(w0)}function hv(e){switch(this._trackPointer(e),this.state){case iv.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case iv.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case iv.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case iv.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=iv.NONE}}function gv(e){this.enabled!==!1&&e.preventDefault()}function _v(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function vv(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var yv=new xo,bv=new bp,xv=new U,Sv=new W,Cv=class extends ov{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:sr.PAN,MIDDLE:sr.DOLLY,RIGHT:sr.ROTATE},this.touches={ONE:sl.PAN,TWO:sl.DOLLY_ROTATE},this._panWorldStart=new W}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;yv.setFromNormalAndCoplanarPoint(this.object.up,this.target);let t=this.domElement.getBoundingClientRect();xv.x=(e.clientX-t.left)/t.width*2-1,xv.y=-((e.clientY-t.top)/t.height)*2+1,bv.setFromCamera(xv,this.object),bv.ray.intersectPlane(yv,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}let t=this.domElement.getBoundingClientRect();xv.x=(e.clientX-t.left)/t.width*2-1,xv.y=-((e.clientY-t.top)/t.height)*2+1,bv.setFromCamera(xv,this.object),bv.ray.intersectPlane(yv,Sv)&&(Sv.sub(this._panWorldStart),this._panOffset.copy(Sv).negate(),this.update())}},wv=-4e3,Tv=6500,Ev=9e3,ey=11e3,ty=-4500,ny=1801,ry=2201,iy=new URL(`data/`,document.baseURI).href;async function ay(e){let t=await fetch(iy+e+`?v=myakgciw`);if(!t.ok)throw Error(e+` `+t.status);let n=await t.arrayBuffer(),r=new Uint8Array(n,0,2);return r[0]!==31||r[1]!==139?n:new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}var oy,sy=e=>{oy=e},cy=()=>{let e=new Ss(oy,ny,ry,A,m);return e.internalFormat=`R16UI`,e.unpackAlignment=2,e.needsUpdate=!0,e},ly=(e,t)=>oy[Math.min(2200,Math.max(0,t))*ny+Math.min(1800,Math.max(0,e))]/150+100,uy=[],dy=e=>{uy.push(e)};function Y(e,t,n){let r=0;if(!n)for(let n of uy)r=Math.max(r,n(e,t));return function(e,t){let n=Math.max(0,Math.min(1799.999,(e-wv)/5)),r=Math.max(0,Math.min(2199.999,(t-ty)/5)),i=n|0,a=r|0,o=n-i,s=r-a;return o+s<=1?ly(i,a)*(1-o-s)+o*ly(i+1,a)+s*ly(i,a+1):ly(i+1,a+1)*(o+s-1)+(1-o)*ly(i,a+1)+(1-s)*ly(i+1,a)}(e,t)+r}var X={zeit:{value:0},nacht:{value:0},sonne:{value:null},himmel:{value:null},lampen:{value:null},ao:{value:null},rausch:{value:null},horizont:{value:null},mat:{value:null}},fy=[],py=0,my=(e,t)=>{let n={gen:e,fertig:t,weg:!1};return fy.push(n),n};function hy(e,t){e.clearUpdateRanges(),t&&(e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0)}function gy(e){let t=e.attributes.position.array,n=e.attributes.normal.array,r=e.index.array;for(let e=0;e<r.length;e+=3){let i=r[e]*3,a=r[e+1]*3,o=r[e+2]*3,s=t[a]-t[i],c=t[a+1]-t[i+1],l=t[a+2]-t[i+2],u=t[o]-t[i],d=t[o+1]-t[i+1],f=t[o+2]-t[i+2];if((c*f-l*d)*(n[i]+n[a]+n[o])+(l*u-s*f)*(n[i+1]+n[a+1]+n[o+1])+(s*d-c*u)*(n[i+2]+n[a+2]+n[o+2])<0){let t=r[e+1];r[e+1]=r[e+2],r[e+2]=t}}return e}var _y=e=>e.split(` `).map(e=>e.split(`,`).map(Number)),vy=_y(`574.7,-707.1 607,-708.4 608.2,-705.2 612.2,-694.9 614.7,-688.4 617.1,-682.2 628.6,-652.3 635.4,-634.6 584.7,-615.1 579.1,-615.3 571.2,-615.6 571.3,-618.6 572.8,-658.6 573.1,-666.2 574.2,-693.3`),yy=_y(`585.7,-658.9 584.8,-635.7 620.8,-649.4 611.6,-672.4`),by=_y(`610.9,-726.5 653.4,-742.8 660.8,-705.8 661.8,-700.7 666.9,-675.2 670.1,-658.9 638,-657.1 632.1,-672.3 627.9,-683.1 626.3,-687.1`),xy=_y(`627.5,-714.8 634,-696.8 647.7,-703.8 644.2,-721.3`),Sy=_y(`684.6,-759.8 694.6,-741.8 670.6,-728.4 660.5,-746.6`),Cy=_y(`694.6,-741.8 700.1,-731.8 676,-718.6 670.6,-728.4`),wy=_y(`704.2,-723.8 718,-697.8 677.8,-675.9 671.3,-706.9`),Ty=_y(`566,-611 566.5,-709 577,-718 611,-730 655,-747 686,-764 705,-741 722,-697 703,-660 684,-637 664,-626 646,-629 632,-622 600,-613`),Ey=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++)e[i][1]>n!=e[a][1]>n&&t<(e[a][0]-e[i][0])*(n-e[i][1])/(e[a][1]-e[i][1])+e[i][0]&&(r=!r);return r},e2=(e,t)=>{let n=e.reduce((e,t)=>e+t[0],0)/e.length,r=e.reduce((e,t)=>e+t[1],0)/e.length;return e.map(([e,i])=>{let a=Math.hypot(e-n,i-r);return[e+(e-n)/a*t,i+(i-r)/a*t]})},t2=[vy,by,[...Sy.slice(0,1),Cy[0],Cy[1],Cy[2],Cy[3],Sy[3]],wy].map(e=>e2(e,1.2)),n2=(e,t)=>e>565&&e<722&&t>-765&&t<-610&&t2.some(n=>Ey(n,e,t)),r2=[`#f00`,`#0f0`,`#00f`,`#0ff`,`#0ff`],i2=500,a2=class{constructor(e,t,n,r,i){this.str=n,this.rend=r,this.ziel=i;let a=new Uint16Array(e);this.g=t?1024:2048,this.max=t?6:12,this.k=new Map,this.cache=new Map,i.value=m2(this.g,this.max+1),r.initTexture(i.value),this.frei=Array.from({length:this.max+1},(e,t)=>t);let o=3,s=e=>wv+e/65535*Ev,c=e=>ty+e/65535*ey,l=(e,t,n)=>{let r=1e9,i=-1e9,a=1e9,o=-1e9;for(let t of e)r=Math.min(r,t[0]),i=Math.max(i,t[0]),a=Math.min(a,t[1]),o=Math.max(o,t[1]);for(let e=Math.floor((a-t-ty)/i2);e<=Math.floor((o+t-ty)/i2);e++)for(let a=Math.floor((r-t-wv)/i2);a<=Math.floor((i+t-wv)/i2);a++){let t=a+`,`+e;(this.k.get(t)||this.k.set(t,[[],[],[],[]]).get(t))[n[0]].push(n)}},u=e=>{let t=[];for(let n=0;n<e;n++,o+=2)t.push([s(a[o]),c(a[o+1])]);return t};for(let e=0;e<a[0];e++){let e=a[o],t=a[o+1]/10,n=a[o+2];o+=3;let r=u(n);l(r,t/2+3,[0,e&15,t,e&16,e&32,r])}for(let e=0;e<a[1];e++){let e=a[o],t=a[o+1];o+=2;let n=u(t);l(n,0,[1,e,n])}l(Ty,0,[1,1,Ty]);for(let e=0;e<a[2];e++,o+=4){let e=[s(a[o]),c(a[o+1])];l([e],8,[2,e,a[o+2]/65535*6.283185,a[o+3]/10])}let d=a[o++];for(let e=0;e<d;e++){let e=a[o++],t=Array.from({length:a[o++]},()=>u(a[o++]));l(t[0].length>2?t.flat():[],0,[3,e,t])}}*male(e,t){let n=0,r=this.k.get(e+`,`+t),i=document.createElement(`canvas`);i.width=i.height=this.g;let a=i.getContext(`2d`,{willReadFrequently:!1}),o=this.g/i2;if(a.fillStyle=`#000`,a.fillRect(0,0,this.g,this.g),r){yield,a.setTransform(o,0,0,o,-(wv+e*i2)*o,-(ty+t*i2)*o),a.lineJoin=`round`;let i=e=>{a.beginPath(),e.forEach((e,t)=>t?a.lineTo(e[0],e[1]):a.moveTo(e[0],e[1]))},s=(e,t,n,r=`round`)=>{a.lineCap=r,a.strokeStyle=n,a.lineWidth=t,i(e),a.stroke()},c=e=>{a.beginPath();for(let t of e)t.forEach((e,t)=>t?a.lineTo(e[0],e[1]):a.moveTo(e[0],e[1])),a.closePath()};a.globalCompositeOperation=`copy`,a.setTransform(1,0,0,1,0,0);{let n=document.createElement(`canvas`);n.width=n.height=this.g;let i=n.getContext(`2d`);i.fillStyle=`#000`,i.fillRect(0,0,this.g,this.g),i.setTransform(o,0,0,o,-(wv+e*i2)*o,-(ty+t*i2)*o),i.globalCompositeOperation=`destination-out`;let s=0;for(let[,e,t]of r[3])if(e===5){i.beginPath();for(let e of t)e.forEach((e,t)=>t?i.lineTo(e[0],e[1]):i.moveTo(e[0],e[1])),i.closePath();i.fill(`evenodd`),++s%40==0&&(yield)}yield,a.fillStyle=`rgba(0,0,0,.5)`,a.fillRect(0,0,this.g,this.g),a.globalCompositeOperation=`source-over`,a.drawImage(n,0,0),n.width=n.height=1}a.setTransform(o,0,0,o,-(wv+e*i2)*o,-(ty+t*i2)*o);for(let[,e,t]of r[3])e!==5&&(c(t),a.fillStyle=r2[e],a.fill(`evenodd`));for(let[,e,t]of r[1])i(t),a.fillStyle=r2[e],a.fill();for(let e of r[0])e[1]===3&&s(e[5],e[2],r2[3]);let l=[];if(this.str)for(let n of[0,1])for(let r of[0,1]){let i=this.str.lies(e*2+n,t*2+r);i&&l.push(i),yield}let u=(e,t)=>{a.beginPath();for(let t of e){for(let e=0;e<t.length;e+=2)e?a.lineTo(t[e],t[e+1]):a.moveTo(t[e],t[e+1]);a.closePath()}a.fillStyle=t,a.fill(`evenodd`)};for(let e of l)for(let t of e.geh)u(t,r2[1]),++n%12==0&&(yield);for(let e of r[0])e[1]===1&&s(e[5],e[2],r2[1]);for(let e of r[0])e[1]===4&&s(e[5],e[2],r2[3],`butt`);for(let e of r[0])e[1]===2&&s(e[5],e[2],r2[2]);for(let e of r[0])e[1]===0&&(s(e[5],e[2],r2[0]),++n%25==0&&(yield));for(let e of l)for(let t of e.zwi)u([t],r2[0]);yield}return i}update(e,t){let n=0;this.zeit=t;for(let r of e){let e=r.i+`,`+r.j;if(r.bel=0,r.d<420&&n<this.max&&this.k.has(e)){n++;let i=this.cache.get(e);if(i)i.t=t,r.bel=i.l+1;else if(!this.laeuft){let n=this.frei.pop();if(n===void 0){let e=null;for(let[n,r]of this.cache)t-r.t>.5&&(!e||r.t<e[1].t)&&(e=[n,r]);if(!e)continue;n=e[1].l,this.cache.delete(e[0])}this.laeuft=!0,my(this.male(r.i,r.j),t=>createImageBitmap(t,{imageOrientation:`flipY`,premultiplyAlpha:`none`}).then(e=>(t.width=t.height=1,b2({bild:e},[e]))).then(t=>{g2(this.rend,t,this.ziel.value,n,()=>{this.laeuft=!1,this.cache.set(e,{t:this.zeit,l:n})})}))}}}}},o2=`uniform sampler2D uLampen; uniform float uNacht; vec3 lampenlicht(vec3 w,float h){ vec2 q=vec2((w.x-(${wv.toFixed(1)}))/${Ev.toFixed(1)}, 1.-(w.z-(${ty.toFixed(1)}))/${ey.toFixed(1)}); float l=(q.x<0.||q.y<0.||q.x>1.||q.y>1.)?0.:texture2D(uLampen,q).r; return vec3(1.,.72,.42)*l*uNacht*h*1.35; }`,s2=`uniform sampler2D uAO; float ao(vec3 w,float v){ vec2 q=vec2((w.x-(${wv.toFixed(1)}))/${Ev.toFixed(1)},1.-(w.z-(${ty.toFixed(1)}))/${ey.toFixed(1)}); if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return 1.; return mix(texture2D(uAO,q).r,1.,smoothstep(0.,16.,v)*.85); }`,c2=`uniform highp sampler2DArray uMat; vec3 mt3(vec2 p,float l){ vec3 a=texture(uMat,vec3(p,l)).rgb; return a*a*4.; }`,l2={fein:{value:null},mittel:{value:null},karte:{value:null},stadt:{value:null},belag:{value:null}},u2=`uniform highp sampler2DArray uLuftF,uLuftM; uniform sampler2D uStadt; uniform highp sampler2D uKarte; vec4 feld(vec2 w){ return floor(texelFetch(uKarte,clamp(ivec2(floor((w-vec2(${wv.toFixed(1)},${ty.toFixed(1)}))/500.)),ivec2(0),ivec2(17,21)),0)*255.+.5); }
vec4 luftbild(vec2 w,vec4 k,float lod){ vec4 e=vec4(0.); vec2 o=w-vec2(${wv.toFixed(1)},${ty.toFixed(1)}); vec2 gx=dFdx(w)*vec2(1.,-1.), gy=dFdy(w)*vec2(1.,-1.); if(k.x<.5){ vec2 g=vec2(${Ev.toFixed(1)},${ey.toFixed(1)}), q=o/g; q.y=1.-q.y; return lod<0.?textureGrad(uStadt,q,gx/g,gy/g):textureLod(uStadt,q,lod); } float s=k.y<1.5?500.:1000.; vec2 q=fract(o/s); vec3 p=vec3(q.x,1.-q.y,k.x-1.); if(k.y<1.5) return lod<0.?textureGrad(uLuftF,p,gx/s,gy/s):textureLod(uLuftF,p,lod); return lod<0.?textureGrad(uLuftM,p,gx/s,gy/s):textureLod(uLuftM,p,lod); }`,d2=e=>Object.assign(e.uniforms,{uLuftF:l2.fein,uLuftM:l2.mittel,uStadt:l2.stadt,uKarte:l2.karte,uBelA:l2.belag}),f2=[1,2,4,10],p2=class{constructor(e,t,n,r,i,a,o,s,c){this.rend=c,this.fein=new Set(t.map(e=>e.join())),this.cache=new Map,this.lauf=0,this.mobil=a,this.tiles=[],this.mF=a?8:20,this.mM=a?14:28,l2.stadt.value=n,this.frei={};for(let[e,t,n]of[[`fein`,2048,this.mF+(a?1:3)],[`mittel`,1024,this.mM+2]])l2[e].value=m2(t,n),c.initTexture(l2[e].value),this.frei[e]=Array.from({length:n},(e,t)=>n-1-t);this.K=new Uint8Array(1584);let l=l2.karte.value=new Ss(this.K,18,22);l.needsUpdate=!0,this.belag=new a2(o,a,s,c,l2.belag);for(let e=0;e<22;e++)for(let t=0;t<18;t++){let n=1e9,r=0;for(let i=0;i<=100;i+=10)for(let a=0;a<=100;a+=10){let o=ly(t*100+a,e*100+i);n=Math.min(n,o),r=Math.max(r,o)}let i={i:t,j:e,x:wv+t*500+250,z:ty+e*500+250,y:ly((t+.5)*500/5,(e+.5)*500/5),d:0,m:(n+r)/2,r:Math.hypot(354,(r-n)/2+20)};this.tiles.push(i)}let u=function(){let e=new _d;return e.onBeforeCompile=e=>{d2(e),Object.assign(e.uniforms,{uMat:X.mat,uHoehe:{value:cy()},uLampen:X.lampen,uNacht:X.nacht,uZeit:X.zeit,uSonne:X.sonne,uHimmel:X.himmel,uAO:X.ao,uRausch:X.rausch}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; attribute vec3 aO; uniform highp usampler2D uHoehe; float hG(ivec2 p){ return float(texelFetch(uHoehe,clamp(p,ivec2(0),ivec2(${ny-1},${ry-1})),0).r)/150.+100.; }`).replace(`#include <beginnormal_vertex>`,`ivec2 gp=ivec2(min(aO.xy+position.xy*aO.z+.5,vec2(${ny-1}.,${ry-1}.)+.5)); vec3 objectNormal=normalize(vec3(hG(gp-ivec2(1,0))-hG(gp+ivec2(1,0)),10.,hG(gp-ivec2(0,1))-hG(gp+ivec2(0,1))));`).replace(`#include <begin_vertex>`,`vec3 transformed=vec3(${wv.toFixed(1)}+float(gp.x)*5.,hG(gp)-position.z,${ty.toFixed(1)}+float(gp.y)*5.); vW=transformed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform highp sampler2DArray uBelA; uniform float uZeit; uniform vec3 uSonne,uHimmel; float wasser=0.; uniform sampler2D uRausch; ${o2} ${s2} ${c2} ${u2}
      float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace(`#include <map_fragment>`,`vec4 fk=feld(vW.xz), foto=luftbild(vW.xz,fk,-1.); vec3 c=pow(foto.rgb,vec3(2.2));
      wasser=1.-smoothstep(.58,.9,foto.a); float d=distance(vW,cameraPosition), nah=1.-smoothstep(40.,260.,d), ganz=1.-smoothstep(12.,70.,d);
      float hell=dot(c,vec3(.3,.6,.1)); c=mix(vec3(hell),c,.92); c=c*.95/(1.+.85*c); float gr=max(smoothstep(.005,.05,c.g-max(c.r,c.b)*1.0+.012),smoothstep(.02,.05,max(c.r,c.g)-c.b)*smoothstep(-.035,-.01,c.g-c.r));
      vec4 n1=texture2D(uRausch,vW.xz*.31), n2=texture2D(uRausch,vW.xz*1.9), n3=texture2D(uRausch,vW.xz*.037);
      vec3 gras=c*(.7+.6*n1.r)*mix(vec3(1.),mt3(vW.xz/2.3,8.)*mix(vec3(1.),mt3(vW.zx/7.1,8.),.6),.9); gras=mix(gras,dot(gras,vec3(.35,.55,.1))*vec3(.92,1.12,.42),.45*nah); gras=mix(gras,gras*vec3(1.12,1.02,.75),n3.a*.5); vec3 belag=c*(.8+.13*n1.g+.27*n2.b); c=mix(c,mix(belag,gras,gr),nah*.85); c*=mix(1.,.72+.56*texture2D(uRausch,vW.xz*7.3).b,ganz*.35*(1.-gr));
      float nb=(1.-smoothstep(230.,400.,d))*(1.-wasser); if(nb>.001){ vec2 kq=fract((vW.xz-vec2(${wv.toFixed(1)},${ty.toFixed(1)}))/500.); vec4 B4=fk.z<.5?vec4(0.,0.,0.,1.):textureGrad(uBelA,vec3(kq.x,1.-kq.y,fk.z-1.),dFdx(vW.xz)*vec2(1.,-1.)/500.,dFdy(vW.xz)*vec2(1.,-1.)/500.); vec3 B=B4.rgb; float px=max(length(dFdx(vW.xz)),length(dFdy(vW.xz)));
        float mk=smoothstep(.5,.8,min(B.r,B.b)), sr=smoothstep(.5,.8,min(B.g,B.b)), bord=smoothstep(.2,.42,min(B.r,B.g))*(1.-smoothstep(.04,.2,B.b)), asp=max(0.,B.r), pl=B.g*(1.-sr), pf=B.b*(1.-sr)*(1.-mk), alle=clamp(max(B.r,max(B.g,B.b))*1.6,0.,1.);
        vec3 weich=pow(luftbild(vW.xz,fk,5.).rgb,vec3(2.2)); float lw=mix(clamp(dot(weich,vec3(.33))*3.2,.7,1.35),1.,.45); vec4 f1=texture2D(uRausch,vW.xz*3.1), f2=texture2D(uRausch,vW.zx*.11); float nah1=1.-smoothstep(.02,.09,px), nah2=1.-smoothstep(.06,.25,px);
        vec3 cA=vec3(.172,.169,.164)*(.85+.3*f2.r)*mt3(vW.xz/4.3,5.); cA*=1.-.18*smoothstep(.62,.66,texture2D(uRausch,vW.xz*.023).g);
        vec3 cP=vec3(.33,.32,.295)*(.85+.3*f2.g)*mt3(vW.xz/2.1,7.);
        vec2 k=vW.xz/.13; float zr=floor(k.y); k.x+=mod(zr,2.)*.5+.3*sin(zr); vec2 kz=vec2(floor(k.x),zr), kg=abs(fract(k)-.5); vec3 cK=vec3(.255,.24,.215)*(.8+.4*f2.b)*mt3(vW.xz/1.5,6.);
        vec3 cS=mix(vec3(.31,.275,.215),weich,.45)*mt3(vW.xz/2.,9.)*(.8+.4*f2.r); float su=asp*(1.-bord)+pl+pf+sr+.001; vec3 b=(cA*asp*(1.-bord)+cP*pl+cK*pf+cS*sr)/su; b=mix(b,vec3(.42,.41,.39),bord*nah2); b=mix(b,vec3(.72)*(.8+.3*f1.g),mk*.9); c*=1.-(1.-alle)*(1.-gr)*(1.-smoothstep(.02,.045,max(c.r,c.g)-c.b))*.7*smoothstep(.05,.12,hell)*(1.-dot(mt3(vW.xz/1.5,6.),vec3(.333))); 
        // Rest: bekanntes Grün wird Rasen, Höfe und Vorplätze an Häusern werden befestigt statt verschmiertes Luftbild
        float gruen=smoothstep(.05,.3,1.-B4.a)*(1.-alle), hof=fk.z<.5?0.:(1.-smoothstep(.9,.985,ao(vW,0.)))*(1.-alle)*(1.-gruen); vec3 f3=pow(luftbild(vW.xz,fk,3.5).rgb,vec3(2.2)); float gb=smoothstep(.004,.03,f3.g-max(f3.r,f3.b)*.98); hof*=1.-gb*.9;
        float wi=nb*(1.-smoothstep(.12,.45,px)); vec3 ra=mix(vec3(.105,.135,.04),vec3(.15,.15,.06),smoothstep(.35,.7,n3.r*.6+f2.g*.4))*(.7+.6*n1.r)*mix(vec3(1.),mt3(vW.xz/2.3,8.),.9)*(.8+.4*f1.b)*mix(1.,lw,.6); c=mix(c,mix(c*.8,ra,.82),gruen*wi);
        float art=smoothstep(.47,.53,n3.b*.7+f2.b*.3); vec3 ho=mix(vec3(.27,.26,.24)*mt3(vW.xz/2.1,7.),vec3(.2,.195,.185)*mt3(vW.xz/4.3,5.),art)*(.85+.3*f2.r)*mix(lw,1.,.3); c=mix(c,ho,hof*wi*.93);
        c=mix(c,b*lw,alle*nb); gr*=1.-alle;
        float wb=(1.-smoothstep(.03,.085,hell))*(1.-alle)*(1.-max(hof,gruen))*nb; if(wb>.01){ vec3 bo=mix(vec3(.105,.082,.048),vec3(.062,.088,.03),smoothstep(.4,.62,n3.g*.6+f2.r*.5))*(.55+.9*n1.r)*mix(vec3(1.),mt3(vW.xz/2.7,8.),.8)*(.8+.5*f1.b); c=mix(c,bo,wb); } }
      float fw=smoothstep(2300.,3500.,d)*(1.-wasser)*(1.-smoothstep(.06,.13,hell))*smoothstep(.002,.014,c.g-c.b); if(fw>.0){ float n=texture2D(uRausch,vW.xz*.013).g*.5+texture2D(uRausch,vW.xz*.04).b*.6; c=mix(c,vec3(.042,.078,.02)*(.35+1.15*n),fw*.8); }
      diffuseColor.rgb=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.12)*1.02;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
float aO=ao(vW,0.); reflectedLight.indirectDiffuse*=.62+.38*aO; reflectedLight.directDiffuse*=.8+.2*aO;`).replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*lampenlicht(vW,1.5);
      if(wasser>.01){ vec2 p=vW.xz; float t=uZeit; vec3 V=normalize(cameraPosition-vW); float d=distance(vW,cameraPosition), k=.16/(1.+d*.0025);
        vec3 n=normalize(vec3((nn(p*.7+t*.5)-nn(p*.7+vec2(.4,0.)+t*.5))*k*2.+(nn(p*.18-t*.2)-.5)*k,1.,(nn(p*.7+9.-t*.4)-nn(p*.7+vec2(9.,9.4)-t*.4))*k*2.+(nn(p*.21+t*.17+4.)-.5)*k));
        float fr=.05+.95*pow(1.-max(dot(n,V),0.),5.); vec3 R=reflect(-V,n); float gl=pow(max(dot(R,uSonne),0.),260.)*3.*(1.-uNacht);
        vec3 tief=mix(vec3(.028,.052,.045),diffuseColor.rgb*.35,.35)*mix(1.,.12,uNacht); vec3 w=mix(tief,uHimmel,fr)+gl; outgoingLight=mix(outgoingLight,w,wasser*.94); }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`boden2`,e}();this.netze=f2.map(t=>{let n=new bs(function(e){let t=100/e,n=t+1,r=n*n+8*n,i=new Uint8Array(r*4),a=[],o=0,s=(e,t,n)=>{i[o*4]=e,i[o*4+1]=t,i[o++*4+2]=n};for(let e=0;e<=t;e++)for(let n=0;n<=t;n++)s(n,e,0);let c=[[e=>[e,0],0],[e=>[e,t],1],[e=>[0,e],1],[e=>[t,e],0]];for(let[e]of c)for(let n=0;n<=t;n++)s(...e(n),0),s(...e(n),14);for(let e=0;e<t;e++)for(let r=0;r<t;r++){let t=e*n+r,i=t+1,o=t+n,s=o+1;a.push(t,o,i,i,o,s)}c.forEach(([,e],r)=>{let i=n*n+r*2*n;for(let n=0;n<t;n++){let t=i+n*2;e?a.push(t,t+1,t+2,t+2,t+1,t+3):a.push(t,t+2,t+1,t+2,t+3,t+1)}});let l=new ip;l.setAttribute(`position`,new eo(i,4)),l.setIndex(new eo(new Uint16Array(a),1));let u=new Cs(new Float32Array(1188),3);return u.setUsage(vt),l.setAttribute(`aO`,u),l.instanceCount=0,l.boundingSphere=new oo(new W,1e5),l}(t),u);return n.frustumCulled=!1,n.receiveShadow=!0,n.userData.rang=2,n.matrixAutoUpdate=!1,e.add(n),n}),this.F=new cc,this.Q=new cr,this.k=new oo;let d=[],f=[],p=[],m=[],h=(e,t)=>i[Math.min(300,Math.max(0,t))*301+Math.min(300,Math.max(0,e))]/50;for(let e=0;e<301;e++)for(let t=0;t<301;t++){d.push(-14500+t*100,h(t,e)-1,-14e3+e*100);let n=h(t-1,e)-h(t+1,e),r=h(t,e-1)-h(t,e+1),i=Math.hypot(n,200,r);f.push(n/i,200/i,r/i),p.push(t/300,1-e/300)}for(let e=0;e<300;e++)for(let t=0;t<300;t++){let n=-14500+t*100,r=-14e3+e*100;if(n>=-4e3&&n<5e3&&r>=-4500&&r<6500)continue;let i=e*301+t,a=i+1,o=i+301;m.push(i,o,a,a,o,o+1)}let g=new _o;g.setAttribute(`position`,new q(d,3)),g.setAttribute(`normal`,new q(f,3)),g.setAttribute(`uv`,new q(p,2)),g.setIndex(m);let _=new _d({map:r});_.onBeforeCompile=e=>{e.uniforms.uRausch=X.rausch,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform sampler2D uRausch;`).replace(`#include <map_fragment>`,`#include <map_fragment>
      { vec3 c=diffuseColor.rgb; float l=dot(c,vec3(.3,.6,.1)); c=c*.95/(1.+.85*c); float wald=(1.-smoothstep(.07,.15,l))*smoothstep(.002,.014,c.g-c.b); float n=texture2D(uRausch,vW.xz*.004).r*.5+texture2D(uRausch,vW.xz*.013).g*.35+texture2D(uRausch,vW.xz*.04).b*.4; c=mix(mix(c,c*vec3(.92,1.06,.8),.6),vec3(.042,.078,.02)*(.35+1.15*n),wald*.85); diffuseColor.rgb=c; }`)},this.um=new bs(g,_),this.um.userData.rang=2.5,e.add(this.um)}sicht(e){this.F.setFromProjectionMatrix(this.Q.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let t=[0,0,0,0];for(let e of this.sort||this.tiles){if(this.k.center.set(e.x,e.m,e.z),this.k.radius=e.r,!this.F.intersectsSphere(this.k))continue;let n=e.d<(this.mobil?260:420)?0:e.d<1500?1:e.d<3400?2:3,r=this.netze[n].geometry.attributes.aO,i=t[n]++*3;r.array[i]=e.i*500/5,r.array[i+1]=e.j*500/5,r.array[i+2]=f2[n]}this.netze.forEach((e,n)=>{let r=e.geometry;r.instanceCount=t[n],e.visible=t[n]>0,hy(r.attributes.aO,t[n])})}lage(e,t,n){let r=this.cache.get(t);if(r)return r.t=this.zeit,r.l;if(this.lauf>=3)return-1;let i=this.frei[e].pop();if(i===void 0){let t=null;for(let[n,r]of this.cache)r.art===e&&r.l>=0&&this.zeit-r.t>.6&&(!t||r.t<t[1].t)&&(t=[n,r]);if(!t)return-1;i=t[1].l,this.cache.delete(t[0])}this.lauf++;let a={art:e,t:this.zeit,l:-1};return this.cache.set(t,a),b2({url:new URL(iy+n+`?v=myakgciw`,location.href).href}).then(t=>g2(this.rend,t,l2[e].value,i,()=>{a.l=i,this.lauf--})).catch(()=>{this.frei[e].push(i),this.lauf--}),-1}update(e,t){this.zeit=t;for(let t of this.tiles){let n=Math.max(0,Math.abs(e.x-t.x)-250),r=Math.max(0,Math.abs(e.z-t.z)-250);t.d=Math.hypot(n,r,Math.max(0,e.y-t.y))}this.sort??=[...this.tiles],this.sort.sort((e,t)=>e.d-t.d);let n=0,r=!1,i=new Set,a=this.K,o=(e,t,n,i)=>{let o=(e.j*18+e.i)*4;(a[o]!==t||a[o+1]!==n||a[o+2]!==i)&&(a[o]=t,a[o+1]=n,a[o+2]=i,r=!0)};this.belag.update(this.sort,t);for(let e of this.sort){let t=21-e.j,r=e.i+`,`+t,a=(e.i>>1)+`_`+(t>>1),s=e.bel||0;if(e.d<(this.mobil?550:1e3)&&this.fein.has(r)&&n<this.mF){n++;let i=this.lage(`fein`,r,`luft/f_${e.i}_${t}.webp`);if(i>=0){o(e,i+1,1,s);continue}}if(e.d<(this.mobil?2600:3600)&&(i.has(a)||i.size<this.mM)){i.add(a);let t=this.lage(`mittel`,a,`luft/m_${a}.webp`);if(t>=0){o(e,t+1,2,s);continue}}o(e,0,0,s)}r&&(l2.karte.value.needsUpdate=!0)}};function m2(e,t){let n=new or(null,e,e,t);return n.minFilter=u,n.magFilter=c,n.generateMipmaps=!0,n.anisotropy=8,n.colorSpace=``,n.source.dataReady=!1,n.needsUpdate=!0,n}var h2=new W;function g2(e,{w:t,h:n,d:r},i,a,o){let s=n>1024?8:2,c=n/s;my((function*(){for(let n=0;n<s;n++){let o=new Ss(r.subarray(n*c*t*4,(n+1)*c*t*4),t,c);i.generateMipmaps=!1,e.copyTextureToTexture(o,i,null,h2.set(0,n*c,a)),yield}(function(e,t,n){let r=e.getContext(),i=e.state,a=e.properties.get(t).__webglTexture;x2??=r.createFramebuffer(),S2??=r.createFramebuffer(),i.setScissorTest(!1),i.bindFramebuffer(r.READ_FRAMEBUFFER,x2),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,S2);for(let e=t.image.width,i=1;e>1;e>>=1,i++)r.framebufferTextureLayer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,a,i-1,n),r.framebufferTextureLayer(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,a,i,n),r.blitFramebuffer(0,0,e,e,0,0,e>>1,e>>1,r.COLOR_BUFFER_BIT,r.LINEAR);i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,null)})(e,i,a),yield,o()})())}var _2,v2=new Map,y2=0;function b2(e,t=[]){return _2||(_2=new Worker(new URL(new URL(`bildarbeiter-CaeZaY1x.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),_2.onmessage=({data:e})=>{let[t,n]=v2.get(e.id);v2.delete(e.id),e.fehler?n(Error(e.fehler)):t(e)}),new Promise((n,r)=>{v2.set(++y2,[n,r]),_2.postMessage({...e,id:y2},t)})}var x2,S2;async function C2(e,t){let n=await createImageBitmap(await(await fetch(iy+e+`?v=myakgciw`)).blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),r=n.height/n.width,i=1024,a=new Uint8Array(i*i*4*r),o=document.createElement(`canvas`);o.width=o.height=i;let s=o.getContext(`2d`,{willReadFrequently:!0});for(let e=0;e<r;e++)s.drawImage(n,0,e*n.width,n.width,n.width,0,0,i,i),a.set(s.getImageData(0,0,i,i).data,e*i*i*4);n.close();let l=new or(a,i,i,r);return l.wrapS=l.wrapT=cl,l.minFilter=u,l.magFilter=c,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,l}async function w2(e){let t=await E2(e);return t.format=k,t.generateMipmaps=!1,t.minFilter=c,t.anisotropy=1,t}var T2=async e=>{let t=await fetch(iy+e+`?v=myakgciw`);if(!t.ok)throw Error(e);return createImageBitmap(await t.blob(),{imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`})};async function E2(e,t){let n=new nr(await T2(e));return n.flipY=!1,n.anisotropy=8,n.colorSpace=t?ft:``,n.wrapS=n.wrapT=yl,n.needsUpdate=!0,n}var e4=null,t4,n4=new cc,r4=new cr,i4=new oo;function a4(e,t,n=()=>1e9,r=()=>1e9){let i=t.length,a={c:new Int32Array(i),s:new Int32Array(i),o:new Int32Array(i),n:0};e.frustumCulled=!1,e.geometry.boundingSphere=new oo(new W,1e5),e.folge=t.slice();let o=(t,n)=>{n4.setFromProjectionMatrix(r4.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let r=0,i=-1;for(let t of e.folge)!t.n||t.d>n||(i4.center.set(t.x,t.y,t.z),i4.radius=t.r,n4.intersectsSphere(i4)&&(t.s===i?a.c[r-1]+=t.n:(a.s[r]=t.s,a.o[r]=t.s*4,a.c[r++]=t.n),i=t.s+t.n));a.n=r,e4=a};return e.onBeforeRender=(e,t,r)=>o(r,n()),e.onBeforeShadow=(e,t,n,i)=>o(i,r()),e.ordne=()=>e.folge.sort((e,t)=>e.d-t.d),e}var Z={PUTZ:0,STEIN:1,GLAS:2,LACK:3,ZIEGEL:4,METALL:5,KLINKER:6,BLAUGLAS:7,LEUCHTE:8,LAUB:9},Q=e=>[0,2,4].map(t=>(parseInt(e.slice(t,t+2),16)/255)**2.2*255),o4=class{constructor(e=512){this.v=e,this.P=new Float32Array(e*3),this.N=new Int8Array(e*4),this.C=new Uint8Array(e*4),this.T=new Float32Array(e*2),this.I=new Uint32Array(e*2),this.n=0,this.z=0}platz(e,t){if(this.n+e>this.v){this.v=Math.max(this.v*2,this.n+e);for(let[e,t]of[[`P`,3],[`N`,4],[`C`,4],[`T`,2]]){let n=new this[e].constructor(this.v*t);n.set(this[e]),this[e]=n}}if(this.z+t>this.I.length){let e=new Uint32Array(Math.max(this.I.length*2,this.z+t));e.set(this.I),this.I=e}}ecke(e,t,n,r,i,a){let o=this.n++,s=o*3,c=o*4,l=this.P,u=this.N,d=this.C;l[s]=e[0],l[s+1]=e[1],l[s+2]=e[2],u[c]=t[0]*127,u[c+1]=t[1]*127,u[c+2]=t[2]*127,d[c]=n[0],d[c+1]=n[1],d[c+2]=n[2],d[c+3]=r,this.T[o*2]=i,this.T[o*2+1]=a}viereck(e,t,n,r,i,a,o,s){this.platz(4,6);let c=this.n,l=0,u=0;s||(l=Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]),u=Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])),this.ecke(e,i,a,o,s?s[0]:0,s?s[1]:0),this.ecke(t,i,a,o,s?s[2]:l,s?s[3]:0),this.ecke(n,i,a,o,s?s[4]:l,s?s[5]:u),this.ecke(r,i,a,o,s?s[6]:0,s?s[7]:u);let d=this.I,f=this.z;d[f]=c,d[f+1]=c+1,d[f+2]=c+2,d[f+3]=c,d[f+4]=c+2,d[f+5]=c+3,this.z+=6}quader(e,t,n,r,i,a,o,s=3,c=!0){-t[2]*n[0]+t[0]*n[2]<0&&(t=[-t[0],0,-t[2]]);let l=(o,s,c)=>[e[0]+t[0]*o*r/2+n[0]*s*i/2,e[1]+c*a,e[2]+t[2]*o*r/2+n[2]*s*i/2],u=[0,1,0],d=e=>[-e[0],-e[1],-e[2]];this.viereck(l(-1,1,0),l(1,1,0),l(1,1,1),l(-1,1,1),n,o,s),this.viereck(l(1,-1,0),l(-1,-1,0),l(-1,-1,1),l(1,-1,1),d(n),o,s),this.viereck(l(1,1,0),l(1,-1,0),l(1,-1,1),l(1,1,1),t,o,s),this.viereck(l(-1,-1,0),l(-1,1,0),l(-1,1,1),l(-1,-1,1),d(t),o,s),this.viereck(l(-1,1,1),l(1,1,1),l(1,-1,1),l(-1,-1,1),u,o,s),c&&this.viereck(l(-1,-1,0),l(1,-1,0),l(1,1,0),l(-1,1,0),[0,-1,0],o,s)}flaeche(e,t,n,r,i,a){this.platz(e.length,t.length);let o=this.n;for(let t=0;t<e.length;t++)this.ecke(e[t],n,r,i,a[t][0],a[t][1]);for(let e of t)this.I[this.z++]=o+e}dreh(e,t,n,r,i,a,o=0,s=1,c=1){for(let l=0;l<n.length-1;l++){let[u,d]=n[l],[f,p]=n[l+1],m=Math.hypot(f-u,p-d)||1;if(!(m<.001))for(let n=0;n<r;n++){let l=o+n/r*6.28319,h=o+(n+1)/r*6.28319,g=(n,r,i)=>[e+Math.cos(n)*r*s,i,t+Math.sin(n)*r*c],_=(l+h)/2,v=e=>[Math.cos(e)*(p-d)/m,(u-f)/m,Math.sin(e)*(p-d)/m];if(this.viereck(g(h,u,d),g(l,u,d),g(l,f,p),g(h,f,p),v(_),i,a),r>20){let e=this.n*4;[h,l,l,h].forEach((t,n)=>v(t).forEach((t,r)=>{this.N[e-16+n*4+r]=t*127}))}}}}geometrie(){let e=new _o;return e.setAttribute(`position`,new eo(this.P.slice(0,this.n*3),3)),e.setAttribute(`normal`,new eo(this.N.slice(0,this.n*4),4,!0)),e.setAttribute(`aC`,new eo(this.C.slice(0,this.n*4),4,!0)),e.setAttribute(`aT`,new eo(this.T.slice(0,this.n*2),2)),e.setIndex(new eo(this.I.slice(0,this.z),1)),e}},s4=(e,t,n)=>{let r=Math.cos(t);return[r*n,e.spitz?1.5*n*Math.max(0,1-Math.abs(r))**.62:Math.sin(t)*n]};function c4(e,t,n,r,i,{putz:a,stein:o,steinBis:s=0,fascheF:c,rahmenF:l,uv0:u=0,mp:d=Z.PUTZ}){let f=Math.hypot(t[2]-t[0],t[3]-t[1]),p=[(t[2]-t[0])/f,0,(t[3]-t[1])/f],m=[-p[2],0,p[0]],h=(e,n,r=0)=>[t[0]+p[0]*e+m[0]*r,n,t[1]+p[2]*e+m[2]*r],g=(t,r,a,o)=>{if(r-t<.02)return;let s=new tu([[0,t],[f,t],[f,r],[0,r]].map(e=>new U(...e)));for(let e of i){let n=e.y+e.h;if(n<=t+.01||e.y>=r-.01)continue;let i=new eu,a=e.u-e.b/2,o=e.u+e.b/2,c=e.b/2,l=Math.max(t+.001,e.y);if(i.moveTo(a,l),i.lineTo(o,l),e.bogen){let t=e.spitz?1.5*c:c;for(let r=0;r<=24;r++){let a=s4(e,r/24*Math.PI,c);i.lineTo(e.u+a[0],n-t+a[1])}}else i.lineTo(o,Math.min(r-.001,n)),i.lineTo(a,Math.min(r-.001,n));i.closePath(),s.holes.push(i)}let c=new od(s,12),l=c.attributes.position,d=[],p=[];for(let e=0;e<l.count;e++)d.push(h(l.getX(e),l.getY(e))),p.push([l.getX(e)+u,l.getY(e)-n]);e.flaeche(d,c.index.array,m,a,o,p)};s>n&&g(n,s,o,Z.STEIN),g(Math.max(n,s),r,a,d);for(let t of i){let r=-(t.tiefe??.28),i=t.b/2,a=t.spitz?1.5*i:i,u=t.u-i,d=t.u+i,f=t.y+t.h,g=t.y+t.h*.5<s,_=t.laibung||(g?o.map(e=>e*.95):c),v=g?Z.STEIN:Z.PUTZ,y=[];if(t.bogen){y.push([u,t.y],[d,t.y],[d,f-a]);for(let e=1;e<=14;e++){let n=s4(t,e/14*Math.PI,i);y.push([t.u+n[0],f-a+n[1]])}}else y.push([u,t.y],[d,t.y],[d,f],[u,f]);for(let t=0;t<y.length;t++){let n=y[t],i=y[(t+1)%y.length],a=Math.hypot(i[0]-n[0],i[1]-n[1]);if(a<.001)continue;let o=[-(i[1]-n[1])/a,(i[0]-n[0])/a];e.viereck(h(n[0],n[1]),h(n[0],n[1],r),h(i[0],i[1],r),h(i[0],i[1]),[p[0]*o[0],o[1],p[2]*o[0]],_,v)}let b=t.u,x=y.map(e=>h(e[0],e[1],r)),S=[];for(let e=1;e<y.length-1;e++)S.push(0,e,e+1);if(e.flaeche(x,S,m,t.fuell||[12,13,13],t.fuell?Z.LACK:Z.GLAS,y.map(e=>[e[0],e[1]-n])),t.fuell)continue;let C=t.rahmen||l,w=r+.05,T=(t,n,r,i)=>e.viereck(h(t,n,w),h(r,n,w),h(r,i,w),h(t,i,w),m,C,Z.LACK),E=t.tuer?.11:.075,D=t.bogen?f-a:f;if(T(u,t.y,u+E,D),T(d-E,t.y,d,D),T(u,t.y,d,t.y+(t.tuer?.28:E)),!t.bogen)T(u,f-E,d,f);else{for(let n=0;n<14;n++){let r=n/14*Math.PI,a=(n+1)/14*Math.PI,o=(e,n)=>{let r=s4(t,e,n);return h(b+r[0],D+r[1],w)};e.viereck(o(r,i-E),o(r,i),o(a,i),o(a,i-E),m,C,Z.LACK)}T(u,D-.06,d,D+.06);for(let e of[-.5,0,.5])T(b+e*i-.025,D,b+e*i+.025,D+(t.spitz?1.5*(1-Math.abs(e))**.62:Math.sqrt(1-e*e))*i)}let[O,k]=t.teil||[2,2];for(let e=1;e<O;e++){let n=u+t.b*e/O,r=e*2===O?.04:.022;T(n-r,t.y,n+r,D)}for(let e=1;e<k;e++){let n=t.y+(D-t.y)*e/k,r=k===2?.045:.02;T(u,n-r,d,n+r)}if(t.fasche){let n=t.fasche,r=.035;if(t.bogen)for(let a=0;a<14;a++){let o=a/14*Math.PI,s=(a+1)/14*Math.PI,l=(e,n,r)=>{let i=s4(t,e,n);return h(b+i[0],D+i[1],r)};e.viereck(l(o,i,r),l(o,i+n,r),l(s,i+n,r),l(s,i,r),m,c,Z.STEIN),e.viereck(l(o,i+n,0),l(s,i+n,0),l(s,i+n,r),l(o,i+n,r),[p[0]*Math.cos(o),Math.sin(o),p[2]*Math.cos(o)],c,Z.STEIN)}for(let a of[-1,1]){let o=h(b+a*(i+n/2),t.y,r/2);e.quader(o,p,m,n,r,D-t.y,c,Z.PUTZ)}t.bogen||e.quader(h(b,f,r/2),p,m,t.b+2*n,r,n,c,Z.PUTZ)}if(!t.tuer&&t.bank!==0&&e.quader(h(b,t.y-.09,.06),p,m,t.b+2*(t.fasche||.06),.16,.09,c,Z.PUTZ),t.balkon){let n=t.b+1.1,r=t.y-.2;e.quader(h(b,r,.475),p,m,n,.95,.18,Q(`a9a498`),Z.STEIN);for(let t of[-.36,-.12,.12,.36])e.quader(h(b+t*n,r-.28,.3),p,m,.16,.6,.28,Q(`a9a498`),Z.STEIN);let i=[34,36,36];e.quader(h(b,r+1.15,.9099999999999999),p,m,n,.05,.05,i,Z.METALL);for(let t of[-1,1])e.quader(h(b+t*(n/2-.02),r+1.15,.475),p,m,.05,.95,.05,i,Z.METALL);for(let t=0;t<=16;t++)e.quader(h(b+(t/16-.5)*(n-.04),r+.18,.9099999999999999),p,m,.022,.022,.98,i,Z.METALL,!1);for(let t of[-1,1])for(let a=1;a<7;a++)e.quader(h(b+t*(n/2-.02),r+.18,.95*a/7),p,m,.022,.022,.98,i,Z.METALL,!1)}}return{l:f,t:p,n:m,p:h}}function l4(e,t,n,r,i,a,{konsolen:o=0,m:s=Z.PUTZ,vor:c=0}={}){let l=Math.hypot(t[2]-t[0],t[3]-t[1]),u=[(t[2]-t[0])/l,0,(t[3]-t[1])/l],d=[-u[2],0,u[0]],f=(e,r)=>[t[0]+u[0]*e+d[0]*r,n,t[1]+u[2]*e+d[2]*r];if(e.quader(f(l/2,r/2),u,d,l+r*2*(c||1),r,i,a,s),o){let t=Math.round(l/o);for(let n=0;n<=t;n++){let i=f(n/t*l,r*.4);i[1]-=.22,e.quader(i,u,d,.2,r*.8,.22,a.map(e=>e*.92),s)}}}var $=Q,u4=(e,t,n=0)=>{let r=Math.hypot(e[2]-e[0],e[3]-e[1]),i=[(e[2]-e[0])/r,(e[3]-e[1])/r];return[e[0]+i[0]*t-i[1]*n,e[1]+i[1]*t+i[0]*n]},d4=[[81.4,-97.2,76.1,-86.8],[75.4,-87.1,70.9,-78.3],[71.8,-77.6,68,-70.1]],f4={ark:[-195.3,-397.7,-187.3,-410.9],ob:[-198.1,-399.4,-190.4,-411.9],gi:[-190,-412.6,-183.8,-422.8]},p4=[-1639.1,-587.8],m4=[[335.3,-484.5,337.4,-497.5],[338.1,-502.1,340,-513.5]],h4=[527.1,-704.3,475.4,-708.9],g4=[[379.1,-562.7,384.9,-563],[384.9,-563,390.8,-563.3]],_4=[-226.8,-463.7,-263.8,-480.4],v4=[293.8,-196.7,293.3,-208.4],y4=[[126.7,-649.2,129.9,-648.7],[129.9,-648.7,132.2,-648.4],[132.2,-648.4,140.3,-647.1]],b4=[...g4,_4,v4,...y4,...m4,h4,...d4,f4.ark,f4.ob,f4.gi],x4=[[332.3,-619.2,8.2,200,`kirche`],[85.6,-653.2,6.5,175.2,`tor`],[...p4,9,300,`bismarck`],[335,-500.2,5,164,`rathaus`],[-9.2,-795,5.6,203,`frieden`],[514.9,-420,7.5,100,`roterturm`]];function S4(e,t,n,r,i,a,o,s){let c=Math.hypot(t[2]-t[0],t[3]-t[1]),l=[(t[2]-t[0])/c,0,(t[3]-t[1])/c],u=[-l[2],0,l[0]],d=(e,n,r)=>{let i=u4(t,e,r);return[i[0],n,i[1]]},f=n[0][1];for(let t=0;t<n.length-1;t++){let[c,p]=n[t],[m,h]=n[t+1];if(m-c>.001)for(let[t,n]of[[r+i,1],[r,-1]]){let r=[d(c,f,t),d(m,f,t),d(m,h,t),d(c,p,t)];e.viereck(...n>0?r:[r[1],r[0],r[3],r[2]],u.map(e=>e*n),a,o,[c,0,m,0,m,h-f,c,p-f])}let g=Math.hypot(m-c,h-p)||1,_=-(h-p)/g,v=(m-c)/g;e.viereck(d(c,p,r+i+.08),d(m,h,r+i+.08),d(m,h,r-.05),d(c,p,r-.05),[l[0]*_,v,l[2]*_],s,Z.STEIN),e.viereck(d(c-_*.2,p-v*.2,r+i+.08),d(m-_*.2,h-v*.2,r+i+.08),d(m,h,r+i+.08),d(c,p,r+i+.08),u,s,Z.STEIN)}return{t:l,n:u,p:d}}var C4=(e,t,n,r,i,a,o,s,c)=>{e.quader(t.p(n,r-.12,o+.06),t.t,t.n,i+.5,.12,a+.24,c,Z.STEIN),e.quader(t.p(n,r,o+.1),t.t,t.n,i,.1,a,[12,13,13],Z.GLAS);for(let c of[-.5,0,.5])e.quader(t.p(n+c*i,r,o+.14),t.t,t.n,.07,.08,a,s,Z.LACK,!1);for(let c of[0,.5,1])e.quader(t.p(n,r+c*a-.03,o+.14),t.t,t.n,i,.08,.07,s,Z.LACK,!1)};function w4(e,t,n,r,i,a,o,s,c){let l=Math.hypot(i-n,a-r)||1,u=-(a-r)/l*o/2,d=(i-n)/l*o/2;e.viereck(t.p(n-u,r-d,s),t.p(i-u,a-d,s),t.p(i+u,a+d,s),t.p(n+u,r+d,s),t.n,c,Z.PUTZ)}function T4(e,t,n,r,i,a,o,s,c,l=.06){let[u,d]=i(n),[f,p]=i(r),m=n+(r-n)*.36,[h,g]=i(m);e.viereck(t.p(u,n,l-.04),t.p(d,n,l-.04),t.p(p,r,l-.04),t.p(f,r,l-.04),t.n,s,Z.PUTZ),w4(e,t,u,n+.13,d,n+.13,.28,l,o),w4(e,t,f,r-.1,p,r-.1,.2,l,o),w4(e,t,h,m,g,m,.16,l,o);let _=Math.max(2,Math.round((d-u)/1.05)),v=e=>{let t=r;for(let a=0;a<12;a++){let[a,o]=i(t);if(e>=a-.01&&e<=o+.01)break;t-=(r-n)/12}return t};for(let r=0;r<=_;r++){let i=u+(d-u)*r/_,a=v(i);if(a>n+.4&&w4(e,t,i,n,i,a,.19,l+.01,o),r<_){let a=u+(d-u)*(r+1)/_;Math.min(v(i),v(a))>m&&(w4(e,t,i,n+.2,a,m,.13,l,o),w4(e,t,a,n+.2,i,m,.13,l,o))}}for(let n of[0,1]){let i=n?d:u,a=n?d-1.5:u+1.5;v(a)>=r-.01&&v(i)>=r-.3&&w4(e,t,i,r,a,m,.16,l,o)}for(let n of a)e.quader(t.p(n,m+.08,l+.02),t.t,t.n,1.14,.1,r-m-.3,c,Z.LACK),e.quader(t.p(n,m+.15,l+.05),t.t,t.n,1,.08,r-m-.44,[12,13,13],Z.GLAS),e.quader(t.p(n,m+.15,l+.07),t.t,t.n,.07,.07,r-m-.44,c,Z.LACK,!1),e.quader(t.p(n,m+(r-m)*.55,l+.07),t.t,t.n,1,.07,.06,c,Z.LACK,!1)}var E4=Q(`cfc9bf`),e3=Q(`c2bcb1`),t3=Q(`57534d`),n3=Q(`8b867d`),r3=Q(`bdb4ab`),i3=Q(`b3b9bc`),a3=Q(`2c2e31`),o3=Q(`9aa0a3`),s3=(e,t)=>{let n=(e=>e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n[0]*i[1]-i[0]*n[1]},0))(e)>0==!t?[...e].reverse():e;return n.map((e,t)=>[...e,...n[(t+1)%n.length]]).filter(e=>Math.hypot(e[2]-e[0],e[3]-e[1])>.4)},c3=e=>{let t=Math.hypot(e[2]-e[0],e[3]-e[1]),n=[(e[2]-e[0])/t,0,(e[3]-e[1])/t],r=[-n[2],0,n[0]];return{l:t,t:n,n:r,p:(t,i,a=0)=>[e[0]+n[0]*t+r[0]*a,i,e[1]+n[2]*t+r[2]*a]}};function l3(e,t,n,r,{eg:i=4.4,band:a=1.15,n:o=3,arkade:s=0,ecke:c=[0,0],attika:l=1.1,takt:u=2.02,unten:d=!0}){let{l:f,t:p,n:m,p:h}=c3(t);if(f<1.4){e.quader(h(f/2,n+(d?0:i),-.3),p,m,f,.6,r-n-(d?0:i),E4,Z.STEIN);return}let g=Math.max(1,Math.round((f-.5)/u)),_=(f-.5)/g,v=n+i+a,y=(r-l-v)/o,b=s||!d;e.viereck(h(0,v,-.52),h(f,v,-.52),h(f,r-l,-.52),h(0,r-l,-.52),m,[11,12,13],Z.GLAS),e.quader(h(f/2,n+i,-.26),p,m,f,.54,a,E4,Z.STEIN),e.quader(h(f/2,r-l,-.26),p,m,f,.54,l,E4,Z.STEIN),e.quader(h(f/2,r,-.2),p,m,f+.06,.5,.06,o3,Z.METALL);for(let t=0;t<=g;t++)e.quader(h(.25+t*_,b?v:n-.6,-.26),p,m,.5,.52,r-l-(b?v:n-.6),E4,Z.STEIN,!1);for(let t=1;t<o;t++)e.quader(h(f/2,v+t*y-.2,-.26-.03),p,m,f-.1,.46,.4,e3,Z.STEIN);for(let t=0;t<g;t++){let n=.25+t*_+.25,r=_-.5;for(let i=0;i<o;i++){let a=v+i*y+(i?.2:0),s=v+(i+1)*y-(i<o-1?.2:0),c=-.52+.05,l=(t+i)%2;e.viereck(h(n+(l?0:r-.36),a,c),h(n+(l?.36:r),a,c),h(n+(l?.36:r),s,c),h(n+(l?0:r-.36),s,c),m,n3,Z.METALL);for(let[t,i,o,c]of[[0,.05,a,s],[r-.05,r,a,s],[0,r,a,a+.07],[0,r,s-.07,s],[l?.36:r-.41,l?.41:r-.36,a,s]])e.viereck(h(n+t,o,-.45),h(n+i,o,-.45),h(n+i,c,-.45),h(n+t,c,-.45),m,t3,Z.METALL)}}if(!d)return;let x=b?-(s||.52):-.52,S=c[0],C=f-c[1];e.viereck(h(S,n-.6,x),h(C,n-.6,x),h(C,n+i,x),h(S,n+i,x),m,[12,14,14],Z.GLAS);let w=Math.max(1,Math.round((C-S)/1.3));for(let t=0;t<=w;t++)e.quader(h(S+(C-S)*t/w,n-.6,x+.06),p,m,.07,.16,i+.6,t3,Z.METALL,!1);for(let t of[0,2.9,i-.12])e.quader(h((S+C)/2,n+t,x+.05),p,m,C-S,.1,.1,t3,Z.METALL)}var u3=(e,t)=>e.map((n,r)=>{let i=c3(n),a=(n,a)=>{let o=c3(e[n]),s=i.t[0]*o.n[0]+i.t[2]*o.n[2],c=i.n[0]*o.n[0]+i.n[2]*o.n[2];if(Math.abs(s)<.15)return 0;let l=(-t[n]+t[r]*c)/s;return Math.max(-3,Math.min(6,a?l:-l))},o=e.length;return[a((r+o-1)%o,!0),a((r+1)%o,!1)]});function d3(e,t,n,r){let{l:i,t:a,n:o,p:s}=c3(t),c=Math.max(1,Math.round((r-n)/3.9)),l=(r-n)/c;e.viereck(s(0,n-.6,-.12),s(i,n-.6,-.12),s(i,r,-.12),s(0,r,-.12),o,[12,15,16],Z.GLAS);for(let t=1;t<=c;t++)e.quader(s(i/2,n+t*l-1.15,-.06),a,o,i,.2,1.15,a3,Z.METALL);let u=Math.max(1,Math.round(i/1.35));for(let t=0;t<=u;t++)e.quader(s(i*t/u,n-.6,-.06),a,o,.06,.12,r-n+.6,t3,Z.METALL,!1)}function f3(e,t,n,r,i,a,o){let s=e=>e.map(e=>new U(...e)),c=s(t),l=n.map(s),u=nd.triangulateShape(c,l).flat(),d=[...t,...n.flat()];e.flaeche(d.map(e=>[e[0],r,e[1]]),u,[0,o?-1:1,0],i,a,d.map(e=>[e[0]*.4,e[1]*.4]))}function p3(e,t,n){for(let r of t){let{l:t,t:i,n:a,p:o}=c3(r);t>1&&e.quader(o(t/2,n-1.05,-.6),i,a,t,.12,1.05,e3,Z.STEIN,!1)}}var m3=(e,t,n,r,i,a,o,s,c=o3)=>{let l=[Math.cos(r),0,Math.sin(r)];e.quader([t,s,n],l,[-l[2],0,l[0]],i,a,o,c,Z.METALL)},h3=[],g3=e=>Q(e),_3={sued:[35.1,-1161.5,64.4,-1175.6],rw:[28.9,-1157.9,35.2,-1160.9],ro:[64.7,-1175.2,71.1,-1178.2],ost:[[71.1,-1178.2,68.1,-1184.3],[68.1,-1184.3,64.3,-1192.3],[64.3,-1192.3,59.2,-1202.7],[59.2,-1202.7,55.1,-1211.3]],west:[18.6,-1179.2,28.9,-1157.9]},v3=[[84.4,-649,89.1,-648.5],[90,-656.3,84.7,-656.9]],y3=[...b4,...v3,_3.sued,_3.rw,_3.ro,..._3.ost,_3.west],b3=(e,t,n,r)=>y3.some(i=>Math.abs(i[0]-e)+Math.abs(i[1]-t)+Math.abs(i[2]-n)+Math.abs(i[3]-r)<.5),x3=(e,t,n)=>n2(e,n)||x4.some(r=>t>r[3]&&Math.hypot(e-r[0],n-r[1])<r[2]),S3=e=>[0,2,4].map(t=>(parseInt(e.slice(t,t+2),16)/255)**2.2),C3={cw:2.9,ww:1.15,wh:1.4,br:.85,tiefe:.14,fasche:0,sockel:.45,teil:1,eg:0,band:0,wand:0,sockelF:`9a948a`,rahmen:`f2f0ea`,laden:0,kranz:.1,traufe:.45,balkon:0,loggia:0,egPutz:0,oben:0,kamin:.5,fascheF:`e9e4d8`},w3=[{...C3,cw:3.4,ww:1.3,wh:1.3,laden:.35,sockelF:`a39c90`,kamin:.8},{...C3,cw:2.35,ww:1.05,wh:1.95,br:.75,tiefe:.2,fasche:.16,sockel:1,teil:2,band:.8,kranz:.35,traufe:.55,balkon:.3,egPutz:.5,kamin:1,sockelF:`b0a48e`,fascheF:`d8ccb0`},{...C3,cw:2.3,ww:.95,wh:1.45,br:.8,tiefe:.16,fasche:.13,sockel:.5,teil:5,band:.35,kranz:.25,traufe:.45,kamin:1,sockelF:`a89c86`,fascheF:`e6dcc6`},{...C3,cw:2.8,ww:1.2,wh:1.4,tiefe:.15,fasche:.1,sockel:.8,laden:.5,balkon:.35,kamin:.8,kranz:.15,sockelF:`a0988a`},{...C3,cw:3,ww:1.6,wh:1.4,br:.9,tiefe:.1,sockel:.9,wand:4,loggia:1,kamin:0,kranz:.05,traufe:.06,sockelF:`8f8d88`,rahmen:`f6f6f4`},{...C3,cw:3.3,ww:2.15,wh:2.15,br:.2,tiefe:.16,sockel:.3,teil:1,balkon:.8,kamin:0,kranz:.06,traufe:.08,rahmen:`4a4d50`,sockelF:`8c8a86`},{...C3,cw:2.7,ww:2.35,wh:1.75,br:.95,tiefe:.16,sockel:.4,teil:3,wand:4,kamin:0,kranz:.1,traufe:.1,rahmen:`5a5e62`,sockelF:`85847f`},{...C3,cw:2.6,ww:1.25,wh:2.05,br:.85,tiefe:.24,fasche:.17,sockel:1,teil:2,band:.5,kranz:.4,traufe:.5,egPutz:.4,kamin:.5,sockelF:`b5a98f`,fascheF:`dccfae`},{...C3,cw:5,ww:4.2,wh:1.1,br:2.6,tiefe:.08,sockel:.5,teil:3,wand:3,eg:4,kamin:0,kranz:.06,traufe:.08,rahmen:`6b7074`,sockelF:`7e7d79`},{...C3,cw:4,ww:.7,wh:.6,br:1.3,tiefe:.06,sockel:.15,teil:0,eg:4,kamin:0,kranz:0,traufe:.2},{...C3,cw:4.6,ww:1.5,wh:4.6,br:2.2,tiefe:.5,fasche:.22,sockel:1.2,teil:5,wand:1,eg:2,kamin:0,kranz:.4,traufe:.4,rahmen:`4c4a46`,sockelF:`a3977f`,fascheF:`bdb196`},{...C3,cw:1.35,ww:1.27,wh:3,br:.5,tiefe:.05,sockel:.2,teil:0,wand:5,kamin:0,kranz:0,traufe:.02,rahmen:`7f8c94`,sockelF:`555b60`},{...C3,cw:3.6,ww:2.9,wh:2.6,br:.9,tiefe:.22,fasche:0,sockel:.9,teil:5,wand:2,band:.4,kamin:0,kranz:.2,traufe:.25,rahmen:`3f4446`,sockelF:`8d8474`},{...C3,cw:4.2,ww:3.9,wh:2.7,br:.15,tiefe:.1,sockel:.15,teil:3,wand:4,eg:1,kamin:0,kranz:.15,traufe:.25,rahmen:`4a4e52`,sockelF:`77767a`},{...C3,cw:2.62,ww:1.3,wh:1.95,br:.95,tiefe:.28,fasche:.13,sockel:.9,teil:4,eg:2,egPutz:1,oben:1,kranz:.75,traufe:.75,kamin:0,rahmen:`d9d3c2`,sockelF:`b7a994`,fascheF:`cdbf9f`},{...C3,cw:2.9,ww:1.5,wh:1.45,tiefe:.12,sockel:.8,balkon:.5,kamin:.3,kranz:.12,traufe:.2,sockelF:`96928a`},{...C3,cw:3,ww:1.5,wh:2.2,br:.9,tiefe:.35,fasche:.2,sockel:1.4,teil:5,wand:1,kranz:.3,traufe:.6,kamin:.4,rahmen:`f1ede2`,sockelF:`a89a80`,fascheF:`c9ba98`,egPutz:.7},{...C3,cw:3.4,ww:1.5,wh:2,br:1,tiefe:.3,fasche:.18,sockel:.6,teil:5,wand:1,eg:2,kranz:.3,traufe:.5,kamin:.3,sockelF:`b3a78d`,fascheF:`c4b594`},{...C3,cw:3.2,ww:1.6,wh:2.6,br:.9,tiefe:.3,fasche:.2,sockel:1.2,teil:5,wand:1,eg:2,egPutz:.7,kranz:.4,traufe:.5,kamin:0,sockelF:`a3957a`,fascheF:`c8b994`},{...C3,cw:5,ww:.45,wh:1.1,br:1.4,tiefe:.5,sockel:0,teil:0,wand:1,eg:3,kranz:.35,traufe:.3,kamin:0,rahmen:`2c2a26`},{...C3,cw:3.7,ww:2,wh:2.6,br:.9,tiefe:.3,fasche:.2,sockel:.9,teil:5,kranz:.3,traufe:.5,kamin:0,fascheF:`f3ead2`,sockelF:`b39a72`},{...C3,cw:2.05,ww:1.4,wh:1.75,br:.95,tiefe:.16,fasche:.09,sockel:.8,teil:2,kamin:0,kranz:.3,traufe:.15,rahmen:`e8e8e4`,sockelF:`8d8a82`,fascheF:`c3beb2`},{...C3,cw:2.7,ww:1.3,wh:2.3,br:.9,tiefe:.22,fasche:0,sockel:1.1,teil:2,wand:2,band:.3,kranz:.3,traufe:.5,kamin:.5,rahmen:`f0eee8`,sockelF:`b5a888`}];function T3(e=256){let t=new Uint8Array(e*e*4),n=7,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=[4,8,16,32,64,128].map(t=>{let n=Float32Array.from({length:t*t},r);return(r,i)=>{let a=r*t/e,o=i*t/e,s=a|0,c=o|0,l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(e,r)=>n[r%t*t+e%t];return(p(s,c)*(1-d)+p(s+1,c)*d)*(1-f)+(p(s,c+1)*(1-d)+p(s+1,c+1)*d)*f}}),a=(e,t,n,r)=>{let a=0,o=0,s=1;for(let c=n;c<r;c++)a+=i[c](e,t)*s,o+=s,s*=.55;return a/o};for(let n=0;n<e;n++)for(let o=0;o<e;o++)t.set([a(o,n,0,6),a(o,n,2,6),.5*i[5](o,n)+.5*r(),Math.max(0,Math.min(1,(a(o,n,1,5)-.5)*2.6+.5))].map(e=>e*255),(n*e+o)*4);let o=new Ss(t,e,e);return o.wrapS=o.wrapT=cl,o.minFilter=u,o.magFilter=c,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}var E3=new Set([7,14,16,17,18,19,20]),e6=e=>(e/255)**2.2,t6=()=>{let e=document.createElement(`canvas`);e.width=1024,e.height=1536;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,1024,1536),t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`;let n=[`700 78px "Bricolage Grotesque",sans-serif`,`600 76px Georgia,serif`,`italic 600 80px Georgia,serif`,`700 74px "Trebuchet MS",sans-serif`];[`Bäckerei`,`Apotheke`,`Buchladen`,`Café`,`FRISEUR`,`Optik`,`Blumen`,`MODE`,`Schuhe`,`Eiscafé`,`Spielwaren`,`Reisebüro`,`BISTRO`,`Fahrräder`,`Schmuck`,`Weinladen`,`Papier & Stift`,`IMBISS`,`Kiosk`,`DROGERIE`,`Goldschmiede`,`Antiquariat`,`Konditorei`,`Tee & Kaffee`].forEach((e,r)=>{t.font=n[r%4],t.fillText(e,r%2*512+256,(r>>1)*128+66,480)});let r=new Tc(e);return r.anisotropy=4,r},n6=`vec3 spiegelung(vec3 R,vec3 w){ float hl=dot(uHimmel,vec3(.333)); vec3 him=mix(uHorizont,uHimmel,smoothstep(0.,.55,R.y)); float a=atan(R.z,R.x)*2.4; float sk=.07+.13*texture2D(uRausch,vec2(a*.21+w.x*.002,.37)).r+.05*texture2D(uRausch,vec2(a*1.7,.11)).g; vec3 st=vec3(.5,.48,.43)*hl*(.25+.85*texture2D(uRausch,vec2(a*.8,R.y*1.5+w.y*.01)).g); return mix(st,him,smoothstep(sk-.012,sk+.012,R.y)); }`,r6=11,i6=()=>(r6=r6*16807%0x7fffffff)/0x7fffffff,a6=12,o6=[4,32,64],s6=5,c6=160,l6=.62,u6=`vec3 baumfarbe(vec3 l,vec3 f){ return mix(f*(.2+.97*l.r)*mix(vec3(.86,.97,1.12),vec3(1.16,1.04,.8),smoothstep(.45,.95,l.r)),vec3(.125,.103,.08)*(.6+.6*l.r),l.g); }`,d6=class{constructor(e,t,n,r){this.zahlen=new Uint32Array(e,0,396),this.buf=e,this.szene=t,this.mobil=n,this.weit=n?2600:4e3,this.R=n?90:140,this.tiles=[];let i=1584,a=0;for(let e of this.zahlen)this.tiles.push({n:e*6,o:i,m:e,i0:a,s:a*6}),i+=e*8,a+=e;{let e=Math.ceil(a/1024);this.PA=new Float32Array(1024*e*4),this.FA=new Uint8Array(1024*e*4),this.tiles.forEach((e,t)=>this.bau(e,t)),this.tP=new Ss(this.PA,1024,e,E,_),this.tF=new Ss(this.FA,1024,e),this.tP.needsUpdate=this.tF.needsUpdate=!0,this.anz=a}r6=11;let o=function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);[[95,15,9.5],[170,10.5,7],[0],[210,7.5,5.5]].forEach(([e,n,r],i)=>{let a=i%2*256+128,o=(i>>1)*256+128;if(i===2)for(let e=0;e<9;e++){let n=-Math.PI/2+(e-4)*.3,r=256*(.44-Math.abs(e-4)*.025);for(let e=0;e<46;e++){let i=e/46,s=a+Math.cos(n)*r*i,c=o+76.8+Math.sin(n)*r*1.55*i,l=95+i6()*100+i*40;t.strokeStyle=`rgb(${l},${l},${l})`,t.lineWidth=3.4,t.beginPath(),t.moveTo(s,c);let u=(12+i6()*10)*(1.1-i*.6);t.lineTo(s+u*(i6()<.5?-1:1),c+u*(i6()-.7)),t.stroke()}}else for(let s=0;s<e;s++){let c=s/e,l=i6()*6.283,u=i6()**.62*256*.43*(1-.12*Math.sin(l*3+i)),d=140+c*70+i6()*40;t.save(),t.translate(a+Math.cos(l)*u,o+Math.sin(l)*u),t.rotate(i6()*6.283),t.fillStyle=`rgb(${d},${d},${d})`,t.beginPath(),t.moveTo(-n,0),t.quadraticCurveTo(0,-r*1.5,n,0),t.quadraticCurveTo(0,r*1.5,-n,0),t.fill(),t.restore()}});let n=t.getImageData(0,0,512,512).data,r=new Uint8Array(n.length);for(let e=0;e<512;e++)for(let t=0;t<2048;t+=4){let i=(511-e)*2048+t,a=e*2048+t,o=n[i+3]/255;for(let e=0;e<3;e++)r[a+e]=n[i+e]*o+165*(1-o);r[a+3]=n[i+3]}let i=new Ss(r,512,512);return i.minFilter=u,i.magFilter=c,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}(),s=Array.from({length:s6},(e,t)=>function(e){let t=[],n=[],r=[],i=[],a=[],o=new W,s=new pn,c=new W,l=new W,u=new W,d=(e,o,s,d,f=5)=>{let p=t.length/3,m=u.copy(o).sub(e).normalize(),h=c.set(m.y,-m.x+.01,.3).cross(m).normalize(),g=l.crossVectors(m,h);for(let a=0;a<2;a++)for(let c=0;c<=f;c++){let l=c/f*6.283,u=a?d:s,p=a?o:e,m=[0,1,2].map(e=>h.getComponent(e)*Math.cos(l)+g.getComponent(e)*Math.sin(l));t.push(p.x+m[0]*u,p.y+m[1]*u,p.z+m[2]*u),n.push(...m),r.push(.25,.25),i.push(.8,1,a?.6:.9)}for(let e=0;e<f;e++)a.push(p+e,p+e+1,p+e+f+1,p+e+1,p+e+f+2,p+e+f+1)},f=(e,u,d,f,p,h=0)=>{let g=t.length/3;s.setFromUnitVectors(o.set(0,0,1),u);let _=h?0:i6()*6.283,v=c.set(Math.cos(_),Math.sin(_),0).applyQuaternion(s),y=l.set(-Math.sin(_),Math.cos(_),0).applyQuaternion(s);for(let[a,s]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=[0,1,2].map(t=>e.getComponent(t)+(v.getComponent(t)*a+y.getComponent(t)*s)*d);t.push(...c);let l=o.set(c[0]*2.2,(c[1]-m)*1.6+.16,c[2]*2.2).normalize();n.push(l.x,l.y,l.z),r.push(f%2*.5+.01+(a+1)*.24,1-((f>>1)*.5+.01+(1-s)*.24)),i.push(1,0,p)}a.push(g,g+1,g+2,g,g+2,g+3)},p=(e,t,n)=>new W(e,t,n),m=.6;if(e===3){m=.45,d(p(0,0,0),p(0,.97,0),.022,.003);for(let e=0;e<11;e++){let t=e/10,n=.13+t*.8,r=(1-t)*.25+.025,i=Math.round(9-t*5);for(let a=0;a<i;a++){let o=a/i*6.283+e*1.1+i6()*.4,s=p(Math.cos(o),0,Math.sin(o));f(p(s.x*r*.55,n,s.z*r*.55),p(s.x*.45,.9,s.z*.45).normalize(),r*.62+.02,2,.5+.5*t),f(p(s.x*r*.45,n+.02,s.z*r*.45),p(Math.cos(o+1.4),.35,Math.sin(o+1.4)).normalize(),r*.55+.02,2,.45+.5*t)}}}else{let[t,n,r,i,a,o]=[[.36,.3,.6,9,0,.16],[.27,.36,.6,9,1,.15],[.2,.38,.58,8,3,.13],0,[.42,.4,.44,7,1,.02]][e];m=r;let s=e===2;if(e<4){{let e=s?.6:1,t=[[0,-.02,0,.034],[0,.025,0,.024],[.006,r*.3,-.004,.019],[-.004,r*.55,.006,.015],[.008,r*.85,.004,.008]];for(let n=1;n<t.length;n++)d(p(...t[n-1]),p(...t[n]),t[n-1][3]*e,t[n][3]*e,8)}for(let e=0;e<8;e++){let n=e*2.4+i6()*.6,i=r*(.4+e*.055),a=t*(.5+i6()*.25),o=p(Math.cos(n)*a*.5,i+.06+i6()*.04,Math.sin(n)*a*.5),s=p(Math.cos(n+.25)*a,o.y+.06+i6()*.1,Math.sin(n+.25)*a);d(p(0,i,0),o,.0095,.006,5),d(o,s,.006,.002,4),d(o,p(Math.cos(n-.5)*a*.85,o.y+.1,Math.sin(n-.5)*a*.85),.0045,.0015,3)}}let c=Array.from({length:i},(e,a)=>{let o=a/i*6.283*1.9+i6(),s=(a+.5)/i,c=r+(s-.5)*n*1.45,l=t*.52*Math.sqrt(Math.max(.05,1-((s-.5)*1.7)**2))*(.75+i6()*.5);return[Math.cos(o)*l,c,Math.sin(o)*l,t*(.42+i6()*.16)]});c.push([0,r+n*.42,0,t*.45],[0,r,0,t*.5]);let l=e===4?64:s?200:235;for(let i=0;i<l;i++){let l=c[i%c.length],u=i6()*2-1,d=i6()*6.283,m=Math.sqrt(1-u*u),h=p(Math.cos(d)*m,u*.95,Math.sin(d)*m),g=l[3]*(.55+.45*Math.sqrt(i6())),_=p(l[0]+h.x*g,l[1]+h.y*g*.85,l[2]+h.z*g);_.y<o&&(_.y=o+i6()*.05);let v=Math.min(1,Math.hypot(_.x/t,(_.y-r)/n,_.z/t));f(_,h.clone().add(p(i6()-.5,i6()*.7,i6()-.5)).normalize(),(s?.06:.078)*(.75+i6()*.6)*(e===4?1.35:1),a,.4+.34*v*v+.3*Math.max(0,Math.min(1,(_.y-r)/n+.5)))}}let h=new _o;return h.setAttribute(`position`,new q(t,3)),h.setAttribute(`normal`,new q(n,3)),h.setAttribute(`uv`,new q(r,2)),h.setAttribute(`aL`,new q(i,3)),h.setIndex(a),h}(t)),[l,d]=function(e,t,n){let r=s6*o6.length*c6,i={minFilter:u,magFilter:c,generateMipmaps:!0,colorSpace:``,depthBuffer:!0,samples:0},a=()=>new ar(1920,r,i),o=[a(),a()],s=new bi,l=new tp(-.62,l6,l6,-.62,.1,10),d=new hd({side:2,uniforms:{blatt:{value:n},art:{value:0}},vertexShader:`attribute vec3 aL; varying vec3 l,n; varying vec2 u; void main(){ l=aL; n=normal; u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 l,n; varying vec2 u; uniform sampler2D blatt; uniform int art; void main(){ vec4 b=texture2D(blatt,u); if(l.g<.5&&b.a<.4) discard; gl_FragColor=art==0?vec4(l.g>.5?.8:b.r,l.g,l.b,1.):vec4(normalize(n)*.5+.5,1.); }`}),f=e.getRenderTarget(),p=new K,m=e.getClearAlpha(),h=e.autoClear;e.getClearColor(p),e.autoClear=!1;let g=e.shadowMap.enabled;return e.shadowMap.enabled=!1,o.forEach((n,i)=>{d.uniforms.art.value=i,e.setRenderTarget(n),n.viewport.set(0,0,1920,r),n.scissorTest=!1,e.setRenderTarget(n),e.setClearColor(new K().setRGB(.5,.5,.5,pt),0),e.clear(),t.forEach((t,r)=>{let i=new bs(t,d);s.add(i),o6.forEach((t,i)=>{for(let a=0;a<a6;a++){let o=a/a6*2*Math.PI,c=t*Math.PI/180;l.position.set(Math.cos(o)*Math.cos(c)*4,.5+Math.sin(c)*4,Math.sin(o)*Math.cos(c)*4),l.lookAt(0,.5,0),n.viewport.set(a*c6,(r*o6.length+i)*c6,c6,c6),n.scissor.copy(n.viewport),n.scissorTest=!0,e.setRenderTarget(n),e.render(s,l)}}),s.remove(i)})}),e.setRenderTarget(f),e.setClearColor(p,m),e.autoClear=h,e.shadowMap.enabled=g,o.map(e=>e.texture)}(r,s,o);this.atlas=l;let f=this.un={uWeit:{value:this.weit},uNah:{value:new rr(0,0,0,this.R)},uZeit:X.zeit,uLampen:X.lampen,uAO:X.ao,uNacht:X.nacht,uSonne:X.sonne,uRausch:X.rausch,tP:{value:this.tP},tF:{value:this.tF},tA:{value:l},tN:{value:d}},p=`uniform highp sampler2D tP,tF; vec4 aP,aF; vec2 ek; uniform vec4 uNah; uniform float uWeit,uZeit; uniform vec3 uSonne; varying vec3 vF,vW; varying float vGr; varying float vWi;`,m=e=>`ivec2 bi=ivec2((gl_VertexID/4)%1024,gl_VertexID/4096); aP=texelFetch(tP,bi,0); aF=texelFetch(tF,bi,0); int ec=gl_VertexID%4; ek=vec2(ec==1||ec==2?.5:-.5,ec>1?.5:-.5); float dd=distance(aP.xyz,cameraPosition); float art=floor(aF.w*255.+.5); float gr=aP.w; ${e?``:`gr*=1.-smoothstep(uWeit*.8,uWeit,dd); if(distance(aP.xyz,uNah.xyz)<uNah.w) gr=0.;`} float wi=fract(aP.x*.37+aP.z*.71)*6.2832; vec3 mi=aP.xyz+vec3(0.,gr*.5,0.); vec3 zu=${e?`uSonne`:`normalize(cameraPosition-mi)`}; vec3 re=normalize(vec3(zu.z,0.,-zu.x)), ho=cross(zu,re); float breit=.86+.3*fract(aP.x*1.7);
      vec3 transformed=mi+(re*ek.x*breit+ho*ek.y)*gr*${(2*l6).toFixed(3)}; float az=mod(atan(zu.z,zu.x)+wi,6.2832)/6.2832*${a6}.; float ai=mod(floor(az+.5),${a6}.); float el=degrees(asin(clamp(zu.y,-1.,1.))); float ei=el<18.?0.:el<48.?1.:2.; vec2 uvA=(vec2(ai,art*${o6.length}.+ei)+clamp(ek+.5,.01,.99))/vec2(${a6}.,${s6*o6.length}.);`,h=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vF,vW; varying float vGr,vWi; uniform vec3 uSonne; vec3 bN=vec3(0.,1.,0.); float bA=1.; ${o2} ${s2} ${u6}`).replace(`#include <normal_fragment_begin>`,`vec3 normal=normalize((viewMatrix*vec4(normalize(bN+uSonne*.45),0.)).xyz); vec3 nonPerturbedNormal=normal;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
vec3 zuK=normalize(cameraPosition-vW); reflectedLight.directDiffuse*=.35+.65*bA; reflectedLight.directDiffuse*=1.+.7*pow(max(dot(-zuK,uSonne),0.),3.)*vec3(1.1,1.15,.5); reflectedLight.indirectDiffuse*=(.3+.75*bA)*(.65+.35*ao(vW,vGr*.5));`).replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*lampenlicht(vW,1.);
#include <opaque_fragment>`)},g=`#include <worldpos_vertex>
#ifdef USE_SHADOWMAP
worldPosition=vec4(transformed+uSonne*aP.w*.42,1.);
#endif`;this.mat=new _d({alphaTest:.4,alphaToCoverage:!0,side:2}),this.mat.onBeforeCompile=e=>{Object.assign(e.uniforms,f),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vA; `+p).replace(`#include <begin_vertex>`,m(!1)+` vF=aF.rgb*aF.rgb; vW=transformed; vGr=gr; vWi=wi; vA=uvA;`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=vec3(0.,1.,0.);`).replace(`#include <worldpos_vertex>`,g),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vA; uniform sampler2D tA,tN;`),h(e),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`vec4 l=texture2D(tA,vA); float lod=log2(max(1.,length(fwidth(vA*vec2(1920.,${s6*o6.length*c6}.))))); diffuseColor.a=l.a*(1.+lod*.3); if(diffuseColor.a<.1) discard; l.rgb=(l.rgb-(1.-l.a)*.5)/max(l.a,.2); diffuseColor.rgb=baumfarbe(clamp(l.rgb,0.,1.),vF); bA=clamp(l.b,0.,1.); vec3 q=texture2D(tN,vA).xyz*2.-1.; float cw=cos(vWi),sw=sin(vWi); bN=normalize(vec3(cw*q.x+sw*q.z,q.y,-sw*q.x+cw*q.z));`)},this.mat.customProgramCacheKey=()=>`baumkarte2`,this.tiefe=new vd({depthPacking:dt,alphaTest:.4,side:2}),this.tiefe.onBeforeCompile=e=>{Object.assign(e.uniforms,f),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vA; `+p).replace(`#include <begin_vertex>`,m(!0)+` vA=uvA;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vA; uniform sampler2D tA;`).replace(`#include <map_fragment>`,`diffuseColor.a=texture2D(tA,vA).a;`)};{let e=new Uint32Array(this.anz*6);for(let t=0;t<this.anz;t++){let n=t*4,r=t*6;e[r]=e[r+3]=n,e[r+1]=n+1,e[r+2]=e[r+4]=n+2,e[r+5]=n+3}let n=new _o;n.setIndex(new eo(e,1)),this.karte=a4(new bs(n,this.mat),this.tiles,()=>this.weit,()=>900),this.karte.customDepthMaterial=this.tiefe,this.karte.castShadow=this.karte.receiveShadow=!0,this.karte.matrixAutoUpdate=!1,t.add(this.karte)}this.matN=new _d({map:o,alphaTest:.4,alphaToCoverage:!0,side:2}),this.matN.onBeforeCompile=e=>{Object.assign(e.uniforms,f),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aL; varying vec3 vL,vNo; varying float vAr; attribute vec4 aP,aF; uniform vec4 uNah; uniform float uWeit,uZeit; uniform vec3 uSonne; varying vec3 vF,vW; varying float vGr; varying float vWi;`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=vec3(0.,1.,0.);`).replace(`#include <begin_vertex>`,`float wi=fract(aP.x*.37+aP.z*.71)*6.2832, cw=cos(wi), sw=sin(wi), breit=.86+.3*fract(aP.x*1.7); vec3 p=position; p.xz*=breit; vec3 transformed=vec3(cw*p.x+sw*p.z,p.y,-sw*p.x+cw*p.z)*aP.w; vNo=vec3(cw*normal.x+sw*normal.z,normal.y,-sw*normal.x+cw*normal.z); float wd=sin(uZeit*1.2+aP.x*.3+p.y*2.)*p.y*p.y*.013; transformed.x+=wd*aP.w; transformed+=(1.-aL.g)*vec3(sin(uZeit*3.1+p.x*40.+aP.z),cos(uZeit*2.7+p.z*37.),sin(uZeit*2.3+p.y*31.))*.018; transformed+=aP.xyz; vL=aL; vF=aF.rgb*aF.rgb; vW=transformed; vGr=aP.w; vWi=wi; vAr=floor(aF.w*255.+.5);`).replace(`#include <worldpos_vertex>`,g),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vL,vNo; varying float vAr; uniform sampler2D uRausch;`),h(e),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`vec4 b=texture2D(map,vMapUv); diffuseColor.a=vL.g>.5?1.:b.a*1.35; diffuseColor.rgb=baumfarbe(vec3(vL.g>.5?.8:b.r,vL.g,vL.b),vF); bA=vL.b; bN=normalize(vNo); if(vL.g>.5){ float wk=atan(vNo.z,vNo.x); vec2 bu=vec2(wk*.32,vW.y*.09); float ri=texture2D(uRausch,bu*vec2(3.,1.)).b, r2=texture2D(uRausch,bu*vec2(1.,.6)+.3).g; bool bi=vAr>1.5&&vAr<2.5; vec3 bo=bi?mix(vec3(.5,.49,.46),vec3(.03),smoothstep(.56,.7,texture2D(uRausch,vec2(wk*.03,vW.y*.3)).b)):vec3(.15,.125,.1)*(.35+1.25*smoothstep(.25,.75,ri))*(.75+.5*r2); if(!bi) bo=mix(bo,vec3(.085,.1,.05),smoothstep(.5,.8,r2)*.5); diffuseColor.rgb=bo; }`)},this.matN.customProgramCacheKey=()=>`baumnah2`,this.nah=s.map(e=>{let r=n?400:1400,i=new ip;i.index=e.index;for(let t of[`position`,`normal`,`uv`,`aL`])i.setAttribute(t,e.attributes[t]);for(let[e,t]of[[`aP`,4],[`aF`,4]]){let n=new Cs(new Float32Array(r*t),t);n.setUsage(vt),i.setAttribute(e,n)}i.instanceCount=0;let a=new bs(i,this.matN);return a.frustumCulled=!1,a.receiveShadow=!0,t.add(a),{g:i,m:a,max:r,n:0}})}bau(e,t){let n=t%18,r=t/18|0;if(e.x=wv+n*500+250,e.z=Tv-r*500-250,e.y=Y(e.x,e.z),e.r=420,e.d=0,!e.m)return;let i=new DataView(this.buf,e.o,e.m*8),a=e.P=this.PA.subarray(e.i0*4,(e.i0+e.m)*4),o=e.F=this.FA.subarray(e.i0*4,(e.i0+e.m)*4);for(let t=0;t<e.m;t++){let e=t*8,s=wv+n*500+i.getUint16(e,!0)/131.07,c=Tv-r*500-i.getUint16(e+2,!0)/131.07,l=i.getUint8(e+4)/8,u=[5,6,7].map(t=>(i.getUint8(e+t)/255)**2.2),d=u[0]*.3+u[1]*.6+u[2]*.1,f=Math.abs(Math.sin(s*12.9+c*78.2)*43758.5)%1,p=Math.abs(Math.sin(s*39.3+c*11.1)*9631.7)%1,m=l<3.6?4:d<.022&&p<.45?3:f<.5?0:f<.86?1:l<15?2:1;a.set([s,Y(s,c)-.2,c,l*(m===4||m===3?1.15:1.05)],t*4);let h=m===3?[.03,.058,.03]:m===2?[.115,.165,.048]:[.06+.035*p,.118+.03*f,.024],g=.95+2.6*Math.min(d,.13);o.set([0,1,2].map(e=>Math.sqrt(Math.min(1,(h[e]*.85+u[e]*[.16,.2,.1][e])*g))*255).concat(m),t*4)}}update(e){let t=[];for(let n of this.tiles){if(!n.m)continue;let r=Math.hypot(Math.max(0,Math.abs(e.x-n.x)-250),Math.max(0,Math.abs(e.z-n.z)-250));n.d=Math.hypot(r,Math.max(0,e.y-260)),r<this.R&&t.push(n)}this.karte.ordne(),this.un.uNah.value.set(e.x,e.y,e.z,this.R);for(let e of this.nah)e.n=0;let n=this.R*this.R,r=!1;for(let i of t)for(let t=0;t<i.m;t++){let a=t*4,o=i.P[a]-e.x,s=i.P[a+1]-e.y,c=i.P[a+2]-e.z;if(o*o+s*s+c*c>=n)continue;let l=this.nah[i.F[a+3]];if(l.n>=l.max){r=!0;continue}let u=l.g.attributes.aP.array,d=l.g.attributes.aF.array,f=l.n++*4;for(let e=0;e<4;e++)u[f+e]=i.P[a+e],d[f+e]=i.F[a+e]/255}r&&(this.R=Math.max(30,this.R*.85));for(let e of this.nah)e.g.instanceCount=e.n,e.m.visible=e.n>0,hy(e.g.attributes.aP,e.n),hy(e.g.attributes.aF,e.n)}},f6=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},p6=e=>(e/255)**2.2*255,m6=[92,98,102],h6=[178,172,160],g6={0:.4,1:.88,2:.75,3:.45,7:.5},_6=class{constructor(e,t,n,r){this.A=e.A,this.teile=e.teile,this.szene=t,this.mat=n,this.R=r?300:700,this.liste=new Map}*baue(e){let t=[],n=()=>{if(!r.n)return;let e=new bs(r.geometrie(),this.mat);e.castShadow=e.receiveShadow=!0,e.matrixAutoUpdate=!1,t.push(e),r=new o4(4096)},r=new o4(4096),i=this.A,{B:a,X:o,Y:s,Z:c}=e,l=e.w0,u=a.map(()=>null);{let t=e.r0;for(let n=0;n<e.nr;n++,t+=11){let e=i[t]&4095,n=i[t+10];i[t]>>12&&!u[e]&&(u[e]=[(n>>11)*8.226,(n>>5&63)*4.048,(n&31)*8.226].map(e=>p6(e)*.8))}}let d=a.map(()=>[]),f=new Set;{let t=e.r0;for(let n=0;n<e.nr;n++,t+=11){let e=i[t]&4095,n=i[t]>>12;if(n!==1&&n!==2||!g6[a[e].stil])continue;let r=[0,1,2].map(e=>[o(i[t+1+e*3]),s(i[t+3+e*3]),c(i[t+2+e*3])]),l=[0,1,2].map(e=>r[1][e]-r[0][e]),u=[0,1,2].map(e=>r[2][e]-r[0][e]),f=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],p=Math.hypot(...f);p<6||(f=f.map(e=>e/p*(f[1]<0?-1:1)),f[1]>.935||f[1]<.42||d[e].push({P:r,n:f}))}}for(let t=0;t<e.nw;t++,l+=9){t%12==11&&(r.n>24e3&&n(),yield);let p=i[l]>>12,m=a[i[l]&4095],h=w3[m.stil],g=o(i[l+1]),_=c(i[l+2]),v=o(i[l+3]),y=c(i[l+4]),b=s(i[l+5]),x=s(i[l+6]),S=s(i[l+7]),C=Math.hypot(v-g,y-_);if(C<.4||m.stil===11||m.stil===19||m.stil===17&&x>165||b3(g,_,v,y))continue;let w=(v-g)/C,T=(y-_)/C,E=[w,0,T],D=[-T,0,w],O=(e,t,n)=>[g+w*e+D[0]*n,t,_+T*e+D[2]*n],k=p&1,A=u[i[l]&4095],j=Math.abs(x-S)<.1,M=j&&x>m.eave-1.2;if(j&&M){if(!m.flach&&A&&h.traufe>.1){let e=k?.12:h.traufe,t=e*.62,n=A.map(e=>e*.82);if(r.viereck(O(-.05,x+.06,-.05),O(-.05,x+.06-t,e),O(C+.05,x+.06-t,e),O(C+.05,x+.06,-.05),[D[0]*.5,.85,D[2]*.5],n,Z.ZIEGEL),r.viereck(O(0,x-.1,0),O(C,x-.1,0),O(C,x-t-.04,e),O(0,x-t-.04,e),[0,-1,0],h6,Z.LACK),r.viereck(O(0,x-t-.05,e),O(C,x-t-.05,e),O(C,x-t+.07,e),O(0,x-t+.07,e),D,[60,50,42],Z.LACK),!k&&C>2&&(r.quader(O(C/2,x-t-.04,e+.07),E,D,C,.13,.11,m6,Z.METALL),C>5)){let e=O(.25,b,.08);r.quader(e,E,D,.09,.09,x-t-b,m6,Z.METALL,!1)}h.kranz>.2&&!k&&(r.quader(O(C/2,x-.42,h.kranz*.3),E,D,C,h.kranz*.6,.26,h6,Z.PUTZ),r.quader(O(C/2,x-.2,h.kranz*.5),E,D,C,h.kranz,.14,h6,Z.PUTZ))}else if(m.flach&&!k&&h.kranz>.04){let e=m.stil===9?.12:.16;r.quader(O(C/2,x-.02,h.kranz/2-.1),E,D,C+h.kranz*2,h.kranz+.2,e,m.stil===14?[70,74,70]:m6,Z.METALL)}}else if(!j&&!m.flach&&A&&m.stil!==10){let e=Math.hypot(C,S-x),t=A.map(e=>e*.7),n=k?.05:.16;r.viereck(O(0,x+.1,-.05),O(0,x+.1,n),O(C,S+.1,n),O(C,S+.1,-.05),[0,1,0],t,Z.ZIEGEL),r.viereck(O(0,x-.12,n),O(C,S-.12,n),O(C,S+.1,n),O(0,x+.1,n),D,t,Z.LACK,[0,0,e,0,e,.2,0,.2]),k||r.viereck(O(0,x-.12,0),O(C,S-.12,0),O(C,S-.12,n),O(0,x-.12,n),[0,-1,0],h6,Z.LACK)}if(j&&M&&!m.flach&&A&&!k&&C>4.5&&g6[m.stil]&&f6(m.s,21)<g6[m.stil]&&this.gauben(r,i[l]&4095,m,d[i[l]&4095],{l:C,ya:x,T:E,n:D,p:O,D:A,C:e.w0},f),p&8&&h.balkon&&!h.loggia&&m.n>2&&C>6&&f6(m.s,5)<h.balkon){let e=Math.max(1,Math.floor(C/(h.cw*(m.stil<4||[5,6,7,15].includes(m.stil)?.84+.36*(m.s*37%16)/15:1))+.35)),t=C/e,n=Math.max(2.3,(m.eave-m.g0-.35)/m.n),i=Math.floor(m.s/43),a=m.s%3;for(let o=1;o<e-+(e>3);o++){if((o+m.s)%3)continue;let e=(o+.5)*t,s=Math.min(3.3,t*1.15),c=1.35;for(let t=1;t<m.n;t++){let o=m.g0+.35+t*n-.12;if(o<b+1.5||o+1.2>x)continue;r.quader(O(e,o,c/2),E,D,s,c,.16,[150,148,142],Z.PUTZ);let l=a===0?[54,58,62]:a===1?[165,163,156]:[[120,62,34],[58,84,96],[96,110,70]][i%3];if(a===0){r.quader(O(e,o+1.05,1.32),E,D,s,.05,.05,l,Z.METALL);for(let t=0;t<=12;t++)r.quader(O(e+(t/12-.5)*(s-.04),o+.16,1.32),E,D,.025,.025,.9,l,Z.METALL,!1)}else r.quader(O(e,o+.2,1.32),E,D,s,.05,.86,l,Z.LACK);for(let t of[-1,1])r.quader(O(e+t*(s/2-.02),o+.2,c/2),E,D,.04,c,.86,a?l:[70,74,78],Z.LACK);if(a===1)for(let t of[-1,1])r.quader(O(e+t*(s/2-.06),o+.16,1.29),E,D,.1,.1,n-.16,[170,168,162],Z.METALL,!1)}}}}let p=new Map,m=e.r0;for(let t=0;t<e.nr;t++,m+=11){t%40==39&&(r.n>24e3&&n(),yield);let e=i[m]>>12,l=i[m]&4095,u=a[l];if(w3[u.stil],e<1||e>2||u.stil===10||u.stil===9||u.stil===19)continue;let d=[0,1,2].map(e=>[o(i[m+1+e*3]),s(i[m+3+e*3]),c(i[m+2+e*3])]),h=[0,1,2].map(e=>d[1][e]-d[0][e]),g=[0,1,2].map(e=>d[2][e]-d[0][e]),_=[h[1]*g[2]-h[2]*g[1],h[2]*g[0]-h[0]*g[2],h[0]*g[1]-h[1]*g[0]],v=Math.hypot(..._)||1;if(_=_.map(e=>e/v*(_[1]<0?-1:1)),v<6)continue;if(f.has(l)){let e=[...d].sort((e,t)=>t[1]-e[1]),t=p.get(l)||p.set(l,[]).get(l);e[0][1]-e[1][1]<.3&&t.push([e[0],e[1]]);continue}let y=[...d].sort((e,t)=>t[1]-e[1]),b=p.get(l)||p.set(l,[]).get(l);y[0][1]-y[1][1]<.3&&b.push([y[0],y[1]]);let x=[-_[0]*_[1],1-_[1]*_[1],-_[2]*_[1]],S=Math.hypot(...x);if(S<.25)continue;let C=x.map(e=>e/S),w=[C[1]*_[2]-C[2]*_[1],C[2]*_[0]-C[0]*_[2],C[0]*_[1]-C[1]*_[0]],T=Math.min(3,Math.floor(v/2/16));for(let e=0;e<T;e++){if(f6(u.s+t,e)>.42)continue;let n=f6(t,e+3)*.5+.2,i=f6(t,e+7)*.5+.2;n+i>.8&&(n*=.6,i*=.6);let a=[0,1,2].map(e=>d[0][e]+h[e]*n+g[e]*i+_[e]*.07),o=(e,t,n=.42,r=.62)=>[0,1,2].map(i=>a[i]+w[i]*e*n+C[i]*t*r);r.viereck(o(-1,-1,.5,.7),o(1,-1,.5,.7),o(1,1,.5,.7),o(-1,1,.5,.7),_,[60,62,64],Z.METALL);let s=e=>e.map((e,t)=>e+_[t]*.03);r.viereck(s(o(-1,-1)),s(o(1,-1)),s(o(1,1)),s(o(-1,1)),_,[10,12,14],Z.GLAS)}}{let t=e.r0;for(let l=0;l<e.nr;l++,t+=11){if(l%60==59&&(r.n>24e3&&n(),yield),i[t]>>12)continue;let e=a[i[t]&4095];if(!e.flach||[9,10,11,14,19].includes(e.stil))continue;let u=[0,1,2].map(e=>[o(i[t+1+e*3]),s(i[t+3+e*3]),c(i[t+2+e*3])]);if(Math.abs(u[0][1]-u[1][1])+Math.abs(u[0][1]-u[2][1])>.4)continue;let d=[u[1][0]-u[0][0],u[1][2]-u[0][2]],f=[u[2][0]-u[0][0],u[2][2]-u[0][2]],p=Math.abs(d[0]*f[1]-d[1]*f[0])/2,m=Math.max(Math.hypot(...d),Math.hypot(...f),Math.hypot(d[0]-f[0],d[1]-f[1]));if(p<28||p/m<2.4)continue;let h=[d,f,[f[0]-d[0],f[1]-d[1]]].sort((e,t)=>Math.hypot(...t)-Math.hypot(...e))[1],g=Math.hypot(...h),_=[h[0]/g,0,h[1]/g],v=[-_[2],0,_[0]],y=Math.min(9,Math.max(1,Math.floor(p/55))),b=[6,7,8,13,12,15,21].includes(e.stil);for(let t=0;t<y;t++){let n=f6(e.s+l,t+31),i=f6(e.s+l*3,t+47);n+i>1&&(n=1-n,i=1-i),n=.33+(n-.33)*.55,i=.33+(i-.33)*.55;let a=[u[0][0]+d[0]*n+f[0]*i,u[0][1],u[0][2]+d[1]*n+f[1]*i],o=f6(e.s+l,t+61);if(b&&p>110&&o<.3){let e=1.8+o*5;r.quader([a[0],a[1]+.2,a[2]],_,v,e,1.5,1.25,[150,152,150],Z.METALL),r.quader([a[0],a[1],a[2]],_,v,e-.3,1.2,.2,[70,72,74],Z.METALL,!1),r.dreh(a[0],a[2],[[.5,a[1]+1.45],[.5,a[1]+1.55],[0,a[1]+1.55]],12,[44,46,48],Z.METALL)}else o<.62?(r.quader(a,_,v,1.35,1.35,.32,[150,148,142],Z.METALL,!1),r.quader([a[0],a[1]+.32,a[2]],_,v,1.15,1.15,.16,[205,210,210],Z.LACK,!1)):o<.9?r.dreh(a[0],a[2],[[.11,a[1]],[.11,a[1]+.7],[.2,a[1]+.72],[.2,a[1]+.85],[0,a[1]+.95]],10,[120,122,122],Z.METALL):(r.quader(a,_,v,2.6,2.2,2.1,e.c.map(e=>e*.85),Z.PUTZ,!1),r.quader([a[0],a[1]+2.1,a[2]],_,v,2.9,2.5,.14,m6,Z.METALL))}}}for(let[e,t]of p){let n=a[e],i=w3[n.stil];if(!t.length||!i.kamin)continue;t.sort((e,t)=>Math.max(t[0][1],t[1][1])-Math.max(e[0][1],e[1][1]));let[o,s]=t[0],c=Math.hypot(s[0]-o[0],s[2]-o[2]);if(c<2.5)continue;let l=[(s[0]-o[0])/c,0,(s[2]-o[2])/c],u=[-l[2],0,l[0]],d=c>14&&i.kamin>.9?2:1;for(let e=0;e<d;e++){if(f6(n.s,e+11)>i.kamin)continue;let t=.18+.64*(d>1?e*.8+f6(n.s,e)*.2:f6(n.s,2)),a=f6(n.s,9)<.5?.5:-.5,c=o[1]+(s[1]-o[1])*t,f=n.s%4?[96,44,28]:[128,122,112],p=1.9+f6(n.s,4)*.5,m=i.kamin>.9?1.05:.55;r.quader([o[0]+(s[0]-o[0])*t+u[0]*a,c-1.1,o[2]+(s[2]-o[2])*t+u[2]*a],l,u,m,.5,p,f,n.s%4?Z.KLINKER:Z.PUTZ,!1),r.quader([o[0]+(s[0]-o[0])*t+u[0]*a,c-1.1+p,o[2]+(s[2]-o[2])*t+u[2]*a],l,u,m+.12,.62,.09,[70,70,68],Z.METALL)}}n(),yield;let h=new di;return h.matrixAutoUpdate=!1,t.length&&h.add(...t),h}gauben(e,t,n,r,{l:i,ya:a,n:o,T:s,p:c,D:l},u){let d=r.filter(e=>e.n[0]*o[0]+e.n[2]*o[2]>.97*Math.hypot(e.n[0],e.n[2]));if(!d.length)return;let f=c(i/2,a,0),p=d.find(e=>Math.abs(e.P[0][1]-(e.n[0]*(f[0]-e.P[0][0])+e.n[2]*(f[2]-e.P[0][2]))/e.n[1]-a)<.7);if(!p)return;let m=Math.hypot(p.n[0],p.n[2])/p.n[1],h=Math.max(...d.flatMap(e=>e.P.map(e=>e[1])));if(m<.52||m>2)return;let g=(e,t)=>d.some(({P:n})=>{let r=0;for(let i=0;i<3;i++){let a=n[i],o=n[(i+1)%3],s=(o[0]-a[0])*(t-a[2])-(o[2]-a[2])*(e-a[0]);r+=s>0?1:-1}return Math.abs(r)===3}),_=n.s%3,v=_===1?2.5:1.35+f6(n.s,22)*.4,y=m<.6?1.2:1.45,b=.5+f6(n.s,23)*.5,x=(_===1?y*1.6:y+.75)/m,S=a+m*b;if(S+y+(_?.3:.9)>h-.2)return;let C=_===1?5.4:3+f6(n.s,24)*2,w=Math.floor((i-1.6)/C);if(w<1)return;let T=n.c.map(e=>e*.92),E=l.map(e=>e*1.05),D=[205,202,194];for(let n=0;n<w;n++){let r=i/2+(n-(w-1)/2)*C,a=(e,t,n)=>c(r+e,t,-n);if(![-1,1].every(e=>{let t=a(e*(v/2+.25),0,b+x),n=a(e*(v/2+.1),0,b);return g(t[0],t[2])&&g(n[0],n[2])}))continue;u.add(t);let l=v/2,d=[s[0],0,s[2]],f=d.map(e=>-e),p=S+y;b+x,e.viereck(a(-l,S-.1,b),a(l,S-.1,b),a(l,p,b),a(-l,p,b),o,T,Z.PUTZ);for(let t of[-1,1]){let n=[a(t*l,S-.1,b),a(t*l,p,b+y/m),a(t*l,p,b),a(t*l,p,b)];e.viereck(...t>0?n:[n[0],n[2],n[1],n[1]],t>0?d:f,T,Z.PUTZ)}for(let t of _===1?[-.58,.58]:[0]){let n=_===1?.48:l-.24,r=b-.03;e.viereck(a(t-n-.07,S+.13,r),a(t+n+.07,S+.13,r),a(t+n+.07,p-.1,r),a(t-n-.07,p-.1,r),o,D,Z.LACK);for(let i of[-1,1])e.viereck(a(t+i*n/2-n/2+.035,S+.2,r-.02),a(t+i*n/2+n/2-.035,S+.2,r-.02),a(t+i*n/2+n/2-.035,p-.17,r-.02),a(t+i*n/2-n/2+.035,p-.17,r-.02),o,[12,13,14],Z.GLAS)}let h=l+.16;if(_===0){let t=l*.85,n=p+t,r=b+(y+t)/m+.1,i=Math.hypot(h,t);e.viereck(a(-l,p,b),a(l,p,b),a(0,n,b),a(0,n,b),o,T,Z.PUTZ);for(let o of[-1,1]){let s=[d[0]*o*t/i,h/i,d[2]*o*t/i],c=[a(o*h,p-.12,b-.18),a(o*h,p-.12,b+y/m),a(0,n+.06,r),a(0,n+.06,b-.18)];e.viereck(...o>0?c:[c[1],c[0],c[3],c[2]],s,E,Z.ZIEGEL)}}else{let t=_===1?m*.36:.03,n=_===1?y/(m-t):y/m,r=p+.06,i=Math.hypot(1,t),s=[o[0]*t/i,1/i,o[2]*t/i],c=_===1?E:[92,98,102],u=_===1?Z.ZIEGEL:Z.METALL;if(e.viereck(a(-h,r-t*.18,b-.18),a(h,r-t*.18,b-.18),a(h,r+t*n,b+n+.05),a(-h,r+t*n,b+n+.05),s,c,u),e.viereck(a(-h,r-t*.18-.16,b-.18),a(h,r-t*.18-.16,b-.18),a(h,r-t*.18,b-.18),a(-h,r-t*.18,b-.18),o,[110,104,96],Z.LACK),_===1)for(let i of[-1,1]){let o=[a(i*l,p,b),a(i*l,r+t*n,b+n),a(i*l,r,b),a(i*l,r,b)];e.viereck(...i>0?o:[o[0],o[2],o[1],o[1]],i>0?d:f,T,Z.PUTZ)}}}}update(e){let t=[];for(let n of this.teile){let r=n.T,i=Math.hypot(Math.max(0,Math.abs(e.x-r.x)-270),Math.max(0,Math.abs(e.z-r.z)-270),Math.max(0,e.y-r.y-20)),a=this.liste.get(n);if(i<this.R)a===void 0?t.push([i,n]):a&&(a.visible=!0);else if(a){if(i>this.R*2.2){for(let e of a.children)e.geometry.dispose();this.szene.remove(a),this.liste.delete(n)}else a.visible=!1}}if(t.length&&(t.sort((e,t)=>e[0]-t[0]),!this.laeuft)){let e=t[0][1];this.laeuft=!0,my(this.baue(e),t=>{this.laeuft=!1,this.liste.set(e,t),this.szene.add(t)})}}},v6=Object.fromEntries(Object.entries({westkante:[[-366,531.6],[-375,530.2],[-388,529.6],[-396,526],[-414,526],[-419,528.7],[-425,528.9],[-440,529.7],[-460,532],[-470,533],[-480,534],[-490,534.8],[-505,535.8],[-515,536.4],[-540,537.3],[-570,537.7],[-600,538],[-620,538.8],[-640,539.7],[-662,540.4]],strichW:[[-366,534.6],[-392,533],[-405,532],[-420,532],[-430,532.2],[-445,533.5],[-460,535.4],[-472,536.6],[-487,537.7],[-505,539],[-523,540],[-550,540.7],[-590,540.9],[-606,541.3],[-643,542.8],[-662,543.7]],gleisW:[[-366,540.7],[-383,537.6],[-395,536.5],[-418,532.6],[-430,536],[-445,537.4],[-460,538.9],[-480,540.7],[-505,542.2],[-530,543.2],[-570,544.2],[-600,544.3],[-620,545.3],[-640,546],[-662,547]],gleisO:[[-366,545],[-383,541.7],[-395,540.7],[-415,535.2],[-420,538],[-425,539.7],[-430,540.9],[-440,542.3],[-450,543],[-460,543.8],[-480,545.8],[-500,547.5],[-515,548.1],[-530,548.8],[-550,549.5],[-565,550.2],[-575,551],[-590,553.3],[-600,554.1],[-610,555],[-640,555.9],[-662,556.8]],ostkante:[[-366,551.8],[-375,550],[-382,548.7],[-392,547.3],[-400,546.4],[-410,545.6],[-425,545.6],[-440,546.7],[-460,548.4],[-470,549.4],[-480,550.4],[-490,551],[-500,551.8],[-510,552.5],[-520,553.4],[-540,554.4],[-555,555.3],[-565,555.8],[-575,556.3],[-606,558.6],[-620,560],[-640,562],[-662,563.3]]}).map(([e,t])=>[e,e=>{let n=1;for(;n<t.length-1&&t[n][0]>e;)n++;let r=t[n-1],i=t[n],a=Math.max(0,Math.min(1,(e-r[0])/(i[0]-r[0]))),o=e=>{let n=t[Math.max(0,e-1)],r=t[Math.min(t.length-1,e+1)];return(r[1]-n[1])/(r[0]-n[0])},s=i[0]-r[0],c=a*a,l=c*a;return r[1]*(2*l-3*c+1)+o(n-1)*s*(l-2*c+a)+i[1]*(3*c-2*l)+o(n)*s*(l-c)}])),y6=-366,b6=-662,x6=4.2,S6=4.4,C6=.11,w6=[[-396,-416],[-471,-479.5]],T6=[[-577,-604]],E6=(e,t)=>{let n=1;for(let[r,i]of e)n=Math.min(n,Math.max(0,Math.min(1,Math.max(t-r,i-t)/1.5)));return n};dy((e,t)=>{if(t>y6||t<b6||e<520||e>572)return 0;let n=v6.westkante(t),r=v6.ostkante(t);return e<n&&e>n-x6?C6*E6(w6,t)+.045:e>r&&e<r+S6?C6*E6(T6,t)+.045:0});var eb=(e,t,n)=>{let r=[];for(let i=t;i>n;i-=6)r.push([e(i),i]);return r},tb=[[14,eb(e=>v6.westkante(e)-1.9,-422,-655)],[10,eb(e=>v6.ostkante(e)+1.9,-372,-572)],[5,eb(e=>v6.ostkante(e)+2,-610,-655)]];function nb(){let e=new _d({side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uMat:X.mat,uLampen:X.lampen,uNacht:X.nacht,uAO:X.ao,uRausch:X.rausch,uSonne:X.sonne,uHimmel:X.himmel,uHorizont:X.horizont}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aK; varying vec3 vW; varying vec2 vS; flat varying float vK;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position; vS=aK.yz; vK=aK.x;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; varying vec2 vS; flat varying float vK; uniform sampler2D uRausch; uniform vec3 uSonne,uHimmel,uHorizont; float spi=0.; vec3 nP=vec3(0.,1.,0.); ${o2} ${s2} ${c2} ${n6} float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace(`#include <map_fragment>`,`int k=int(vK+.5); vec2 p=vW.xz; float px=max(length(dFdx(p)),length(dFdy(p))); vec3 c; vec4 r0=texture2D(uRausch,p*.021), r1=texture2D(uRausch,p*.11), r2=texture2D(uRausch,p*.9), r3=texture2D(uRausch,p*5.3); float fein=1.-smoothstep(.008,.05,px);
      if(k==0||k==1||k==6){ // Asphalt: Korn, Fahrspuren, Flicken, vergossene Risse
        vec3 g=mt3(p/3.1,5.); g=mix(vec3(dot(g,vec3(.333))),g,.4); c=(k==1?vec3(.195,.188,.178):vec3(.172,.169,.164))*(.84+.32*r1.r)*g; c*=1.+fein*.55*(r3.b-.5);
        if(k==0){ float sp=abs(fract(vS.x)-.5); c*=1.+.10*smoothstep(.22,.1,abs(sp-.24)); c*=1.-.13*smoothstep(.10,.0,sp)*r1.g*1.6; }
        vec2 fl=floor(vec2(vS.x*1.,vS.y/7.3)+.5*r0.rg); float fh=hs(fl); vec2 ff=fract(vec2(vS.x,vS.y/7.3)+.5*r0.rg); if(fh>.86){ c*=.8; }
        float ri=abs(vS.x*3.3+1.6*(texture2D(uRausch,vec2(vS.y*.013,.37)).r-.5)+.35*(texture2D(uRausch,vec2(vS.y*.11,.11)).g-.5)-2.15); float an=smoothstep(.5,.56,texture2D(uRausch,vec2(vS.y*.006,.8)).b); if(k==0) c=mix(c,vec3(.03),an*.5*(1.-smoothstep(.022,.022+max(.012,px),ri)));
        if(k==6) c=mix(c,vec3(.24,.075,.055)*(.8+.4*r1.g)*g,.85); spi=.05; nP=normalize(vec3((r3.r-.5)*.5*fein,1.,(r3.g-.5)*.5*fein)); }
      else if(k==2){ // Gehweg: Betonrechtecke im Verband, Randstreifen Kleinpflaster
        vec2 q=vS.x<.55?vec2(vS.y,vS.x)/.105:vec2(vS.x/.105,vS.y/.21); if(vS.x<.55) q.x+=.25*sin(floor(q.y)*2.3); else q.y+=mod(floor(q.x),2.)*.5; vec2 id=floor(q), f=min(fract(q),1.-fract(q))*(vS.x<.55?vec2(.105):vec2(.105,.21)); float fu=smoothstep(.0,.007+px,min(f.x,f.y)), st=1.-smoothstep(.03,.12,px); c=(vS.x<.55?vec3(.16,.155,.15):vec3(.235,.23,.222))*(.8+.4*r1.g)*mix(vec3(1.),mt3(p/2.1,7.),.8); c*=mix(1.,(.9+.2*hs(id))*mix(.68,1.,fu),st); c*=.94+.12*r2.r; float kg=smoothstep(.035,.02,length(fract(p*1.3+r2.rg)-.5)*hs(floor(p*1.3))); c*=1.-.35*kg*fein; }
      else if(k==3){ float f=abs(fract(vS.y)-.5); c=vec3(.30,.29,.275)*(.8+.3*hs(vec2(floor(vS.y),3.)))*(.75+.5*r2.g)*mix(vec3(1.),mt3(p/1.7+vW.y,7.),.6); c*=1.-.6*smoothstep(.49-px,.495,f)*(1.-smoothstep(.05,.2,px)); if(vS.x>.5) c*=.78; }
      else if(k==4){ vec2 q=vec2(vS.x/.15,vS.y/.24); q.y+=mod(floor(q.x),2.)*.5; vec2 f=min(fract(q),1.-fract(q)); float st=1.-smoothstep(.04,.14,px); c=vec3(.15,.145,.135)*(.8+.4*r1.g)*mt3(p/1.9,7.); c*=mix(1.,(.8+.4*hs(floor(q)))*mix(.45,1.,smoothstep(0.,.07,min(f.x,f.y))),st); c*=.75+.35*r2.b; }
      else if(k==5){ float ab=smoothstep(.36,.58,r2.b*.55+r1.g*.45+.06); c=mix(vec3(.17),vec3(.62,.62,.6),.35+.65*ab)*(.9+.2*r3.g); }
      else if(k==7){ c=vec3(.17,.17,.18); spi=.22; } else if(k==9){ vec2 q=vS-.5; float r=length(q); if(r>.5) discard; c=vec3(.11,.105,.1)*(.8+.4*r2.r); c=mix(c,vec3(.2,.195,.185),step(.41,r)); c*=1.-.6*(1.-smoothstep(.008,.02+px,abs(r-.41))); vec2 m=abs(fract(vS*9.)-.5); c*=1.-.4*step(.3,max(m.x,m.y))*step(r,.39)*fein; }
      else if(k==10){ float s=step(.12,vS.x)*step(vS.x,.88)*step(.06,vS.y)*step(vS.y,.94)*smoothstep(.22,.3,abs(fract(vS.y*8.)-.5)); c=mix(vec3(.13,.125,.12),vec3(.008),s); }
      else if(k==11){ if(fract(vS.y/.62)>.42) discard; c=vec3(.21,.2,.185)*(.75+.5*r1.g)*mt3(p/1.7,7.); }
      else { c=vec3(.035); spi=.03; }
      diffuseColor.rgb=c;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
float aO=ao(vW,0.); if(k==3) aO=mix(aO,1.,.3); reflectedLight.indirectDiffuse*=.25+.75*aO; reflectedLight.directDiffuse*=.8+.2*aO;`).replace(`#include <opaque_fragment>`,`vec3 V=normalize(cameraPosition-vW), Rr=reflect(-V,nP); float fr=pow(1.-max(dot(V,nP),0.),4.); outgoingLight+=mix(uHorizont,uHimmel,clamp(Rr.y,0.,1.))*spi*(.12+fr*1.4)*(1.-uNacht*.8); outgoingLight+=diffuseColor.rgb*lampenlicht(vW,1.4);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`strasse4`,e}var rb=class{constructor(){this.p=[],this.n=[],this.k=[],this.i=[]}band(e,t,n,r,i=1.5){let a=Math.max(1,Math.ceil(Math.abs(r-n)/i)),o=t.length,s=this.p.length/3;for(let i=0;i<=a;i++){let c=n+(r-n)*i/a,l=t.map(e=>{let[t,n,r]=e(c);return[t,Y(t,c,!0)+n,c,r]});for(let t=0;t<o;t++){let n=l[Math.max(0,t-1)],r=l[Math.min(o-1,t+1)],a=r[0]-n[0],u=r[1]-n[1],d=Math.hypot(a,u)||1;if(this.p.push(l[t][0],l[t][1],c),this.n.push(-u/d*Math.sign(a||1),Math.abs(a)/d,0),this.k.push(e,l[t][3],-c),i&&t){let e=s+i*o+t;this.i.push(e,e-o,e-1,e-1,e-o,e-o-1)}}}}zug(e,t,n,r,i=0){let a=this.p.length/3,o=0;t.forEach((s,c)=>{let l=t[Math.max(0,c-1)],u=t[Math.min(t.length-1,c+1)],d=Math.hypot(u[0]-l[0],u[1]-l[1])||1,f=-(u[1]-l[1])/d*n/2,p=(u[0]-l[0])/d*n/2;c&&(o+=Math.hypot(s[0]-t[c-1][0],s[1]-t[c-1][1]));for(let t of[-1,1]){let n=s[0]+f*t,a=s[1]+p*t;this.p.push(n,Y(n,a,!0)+r,a),this.n.push(0,1,0),this.k.push(e,i+(t+1)/2,o)}if(c){let e=a+c*2;this.i.push(e-2,e-1,e,e,e-1,e+1)}})}mesh(e){let t=new _o;t.setAttribute(`position`,new q(this.p,3)),t.setAttribute(`normal`,new q(this.n,3)),t.setAttribute(`aK`,new q(this.k,3)),t.setIndex(this.i);let n=new bs(t,e);return n.receiveShadow=!0,n}};function ib(e,t,n,r){e.dreh(t,n,[[.17,r],[.17,r+.1],[.13,r+.16],[.12,r+.95],[.15,r+1],[.15,r+1.08],[.09,r+1.16],[.06,r+1.7],[.05,r+4.1],[.09,r+4.14],[.09,r+4.2],[.05,r+4.26]],12,Q(`6b7f90`),Z.LACK),e.dreh(t,n,[[.1,r+4.26],[.19,r+4.72]],12,Q(`e6e0cc`),Z.LEUCHTE),e.dreh(t,n,[[.36,r+4.68],[.36,r+4.73],[.2,r+4.86],[.07,r+5.06],[.03,r+5.24],[0,r+5.24]],14,Q(`6b7f90`),Z.LACK)}var ab=new Map,ob=24,sb=[];function cb(e,t,n,r,i=.3){let a;for(let o of ab.get(Math.floor(e/ob)+`,`+Math.floor(t/ob))||[]){let s=o.b[0]-o.a[0],c=o.b[1]-o.a[1],l=s*s+c*c||1,u=((e-o.a[0])*s+(t-o.a[1])*c)/l;if(u<-.02||u>1.02)continue;let d=Math.sqrt(l),f=Math.abs((e-o.a[0])*c-(t-o.a[1])*s)/d;if(f>o.w+i||n!==void 0&&Math.abs(n*s+r*c)<.8*d)continue;let p=o.a[2]+(o.b[2]-o.a[2])*u+(o.k===`s`&&f>o.w-1.25?.14:.02);(a===void 0||p>a)&&(a=p)}return a}function lb(e,t,n){let r=null;for(let i of ab.get(Math.floor(e/ob)+`,`+Math.floor(t/ob))||[]){let a=i.b[0]-i.a[0],o=i.b[1]-i.a[1],s=a*a+o*o||1,c=((e-i.a[0])*a+(t-i.a[1])*o)/s;if(c<0||c>1)continue;let l=i.a[2]+(i.b[2]-i.a[2])*c;if(Math.abs(l-n)>1.2)continue;let u=Math.sqrt(s),d=(-(e-i.a[0])*o+(t-i.a[1])*a)/u;if(Math.abs(d)>i.w+1.5)continue;let f={q:Math.abs(d),w:i.w,nx:-o/u*Math.sign(d),nz:a/u*Math.sign(d)};(!r||f.q-f.w<r.q-r.w)&&(r=f)}return r}var ub=class{constructor(){this.p=[],this.n=[],this.k=[],this.i=[]}v(e,t,n,r,i,a,o){return this.p.push(e,t,n),this.n.push(...r),this.k.push(i,a,o),this.p.length/3-1}vier(e,t,n,r,i,a,o,s){let c=[[e,0,0],[t,o,0],[n,o,s],[r,0,s]].map(([e,t,n])=>this.v(...e,i,a,t,n));this.i.push(c[0],c[1],c[2],c[0],c[2],c[3])}kiste(e,t,n,r,i,a,o,s){let c=[i[1],-i[0]],l=(n,r,s)=>[e+i[0]*n*a+c[0]*r*o,s,t+i[1]*n*a+c[1]*r*o];for(let[e,t,u,d]of[[[-1,-1],[1,-1],[-c[0],0,-c[1]],2*a],[[1,-1],[1,1],[i[0],0,i[1]],2*o],[[1,1],[-1,1],[c[0],0,c[1]],2*a],[[-1,1],[-1,-1],[-i[0],0,-i[1]],2*o]])this.vier(l(...e,n),l(...t,n),l(...t,r),l(...e,r),u,s,d,r-n);this.vier(l(-1,-1,r),l(1,-1,r),l(1,1,r),l(-1,1,r),[0,1,0],s,2*a,2*o)}saeule(e,t,n,r,i,a){let o;for(let s=0;s<=14;s++){let c=s/14*6.2832,l=[Math.cos(c),0,Math.sin(c)],u=[this.v(e+l[0]*i,n,t+l[2]*i,l,a,c*i,0),this.v(e+l[0]*i,r,t+l[2]*i,l,a,c*i,r-n)];o&&this.i.push(o[0],u[0],u[1],o[0],u[1],o[1]),o=u}}mesh(e){let t=new _o;return t.setAttribute(`position`,new q(this.p,3)),t.setAttribute(`normal`,new q(this.n,3)),t.setAttribute(`aK`,new q(this.k,3)),t.setIndex(this.i),new bs(t,e)}};function db(e){let t=new _d({side:2,transparent:!!e,depthWrite:!e});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{uNacht:X.nacht,uLampen:X.lampen,uRausch:X.rausch,uMat:X.mat}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aK; varying vec3 vW,vK;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position; vK=aK;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW,vK; uniform sampler2D uRausch; ${o2} ${c2} float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace(`#include <map_fragment>`,`int k=int(vK.x+.5); vec2 q=vK.yz; float px=max(length(dFdx(q)),length(dFdy(q)))+.0005; vec4 r1=texture2D(uRausch,q*.06), r2=texture2D(uRausch,vec2(q.x*.5,q.y*.05)); vec3 c;
    if(k==2){ float st=abs(fract(q.x/.13)-.5)*.13, ho=min(abs(q.y-.1),abs(q.y-.92)), pf=abs(fract(q.x/2.)-.5)*2.; float a=max(max(1.-smoothstep(.009,.009+px,st),1.-smoothstep(.018,.018+px,ho)),1.-smoothstep(.03,.03+px,pf)); a=mix(a,.36,smoothstep(.03,.12,px)); if(a<.01) discard; diffuseColor.a=a; c=vec3(.16,.18,.185); }
    else if(k==3) c=vec3(.2,.22,.225);
    else if(k==1){ vec2 b=vec2(q.x/.72,q.y/.36); b.x+=.5*mod(floor(b.y),2.)+.3*hs(vec2(floor(b.y),1.)); vec2 f=min(fract(b),1.-fract(b))*vec2(.72,.36); float fu=1.-smoothstep(.01,.02+px,min(f.x,f.y)), st=1.-smoothstep(.06,.25,px); c=vec3(.46,.42,.345)*(.75+.5*hs(floor(b))*st+.25*(1.-st))*(.7+.6*r1.g)*mix(vec3(1.),mt3(q/2.3,2.),.7); c*=1.-.5*fu*st; }
    else { c=vec3(.36,.355,.34)*(.8+.4*r1.r)*mix(vec3(1.),mt3(q/3.,10.),.6); c*=1.-.28*smoothstep(.5,.8,r2.g); float fu=min(abs(fract(q.x/5.)-.5)*5.,9.); c*=1.-.35*(1.-smoothstep(.012,.02+px,abs(fu-2.5)))*(1.-smoothstep(.05,.3,px)); if(k==4) c*=.72; }
    diffuseColor.rgb=c;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*lampenlicht(vW,1.5);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>`bruecke2`,t}var fb=(e,t,n,r,i)=>{for(let a of ab.get(Math.floor(e/ob)+`,`+Math.floor(t/ob))||[]){if(a.id===r||i&&a.k!==i)continue;let o=a.b[0]-a.a[0],s=a.b[1]-a.a[1],c=o*o+s*s||1,l=((e-a.a[0])*o+(t-a.a[1])*s)/c;if(l<-.1||l>1.1||Math.abs((e-a.a[0])*s-(t-a.a[1])*o)/Math.sqrt(c)>a.w)continue;let u=a.a[2]+(a.b[2]-a.a[2])*l;if(Math.abs(u-n)<1.5)return u}},pb=class{constructor(){this.p=[],this.n=[],this.c=[],this.l=[]}tri(e,t,n,r,i,a){let o=new W(...e),s=new W(...t).sub(o).cross(new W(...n).sub(o)).normalize();for(let o of[e,t,n])this.p.push(...o),this.n.push(s.x,s.y,s.z),this.c.push(...r,i),this.l.push(a)}quad(e,t,n,r,i,a=0,o=0){this.tri(e,t,n,i,a,o),this.tri(e,n,r,i,a,o)}box(e,t,n,r,i,a,o=0,s=0,c=0){this.prisma([[e,n],[t,n],[t,r],[e,r]],i,i,a,o,s,c)}prisma(e,t,n,r,i=0,a=0,o=0){let s=Math.min(...e.map(e=>e[1])),c=Math.max(...e.map(e=>e[1])),l=e=>(t+(n-t)*(e-s)/(c-s||1))/2,u=e.map(e=>[e[0],e[1],o+l(e[1])]),d=e.map(e=>[e[0],e[1],o-l(e[1])]),f=e.length;for(let e=0;e<f;e++){let t=(e+1)%f;this.quad(u[e],d[e],d[t],u[t],r,i,a)}for(let e=1;e<f-1;e++)this.tri(u[0],u[e],u[e+1],r,i,a),this.tri(d[0],d[e+1],d[e],r,i,a)}rad(e,t,n=.33,r=.24){let i=[.025,.025,.028],a=[.42,.43,.45];for(let o=0;o<10;o++){let s=o/10*6.2832,c=(o+1)/10*6.2832,l=[e+Math.cos(s)*n,n+Math.sin(s)*n],u=[e+Math.cos(c)*n,n+Math.sin(c)*n],d=Math.sign(t),f=t-d*r;this.quad([...l,t],[...l,f],[...u,f],[...u,t],i);let p=t=>[e+(t[0]-e)*.62,n+(t[1]-n)*.62],m=(e,t,n,r)=>d>0?this.tri(e,t,n,r,0,0):this.tri(e,n,t,r,0,0);m([...l,t],[...u,t],[...p(u),t],i),m([...l,t],[...p(u),t],[...p(l),t],i),m([e,n,t+d*.01],[...p(l),t],[...p(u),t],a)}}geo(){let e=new _o;return e.setAttribute(`position`,new q(this.p,3)),e.setAttribute(`normal`,new q(this.n,3)),e.setAttribute(`aFarbe`,new q(this.c,4)),e.setAttribute(`aLicht`,new q(this.l,1)),e}},mb=[.02,.028,.035],hb=[.03,.03,.033],gb=[1,1,1],_b=[.85,.87,.9],vb=[.42,.02,.02];pb.prototype.haut=function(e,t,n=0,r=0){let i=e.length,a=e[0].length,o=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],s=e.map((t,n)=>t.map((t,r)=>{let s=o(e[Math.min(i-1,n+1)][r],e[Math.max(0,n-1)][r]),c=o(e[n][Math.min(a-1,r+1)],e[n][Math.max(0,r-1)]),l=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]],u=Math.hypot(...l)||1;return l.map(e=>-e/u)}));for(let o=0;o<i-1;o++)for(let i=0;i<a-1;i++)for(let[a,c]of[[o,i],[o+1,i+1],[o+1,i],[o,i],[o,i+1],[o+1,i+1]])this.p.push(...e[a][c]),this.n.push(...s[a][c]),this.c.push(...typeof t==`function`?t(o,i):t,n),this.l.push(r)};function yb(e,t,n,r=1.8){let i=new pb,a=e/2,o=t*.59,s=r/2,c=(e,t)=>{for(let n=1;n<e.length;n++)if(t<=e[n][0]){let r=(t-e[n-1][0])/(e[n][0]-e[n-1][0]);return e[n-1][1]+(e[n][1]-e[n-1][1])*r}return e.at(-1)[1]},l=n[0]<-a+.35,u=[[-a,.52],[-a+.03,o-.1],[-a+.12,o-.01],[n[0],o+.02],[n[3],o],[a-.55,o-.1],[a-.16,o-.2],[a-.03,o-.32],[a,.46]],d=[[-a,.8],[-a+.1,.93],[-a+.5,.99],[0,1],[a-.7,.98],[a-.25,.9],[a,.74]],f=[[-a,.36],[-a+.15,.24],[a-.2,.22],[a,.34]],p=[-a,-a+.03,-a+.12,-a+.3,-a*.55,0,a*.45,n[3],a-.55,a-.3,a-.16,a-.07,a-.03,a].sort((e,t)=>e-t),m=p.map(e=>{let t=c(u,e),n=Math.min(c(f,e),t-.05),r=c(d,e)*s,i=t-n;return[[-r*.9,n],[-r,n+i*.2],[-r,n+i*.55],[-r*.975,n+i*.82],[-r*.9,t-.02],[-r*.72,t+.012],[0,t+.03],[r*.72,t+.012],[r*.9,t-.02],[r*.975,n+i*.82],[r,n+i*.55],[r,n+i*.2],[r*.9,n]].map(([t,n])=>[e,n,t])});i.haut(m,gb,1);for(let e of[0,m.length-1]){let t=m[e],n=[p[e],.42,0];for(let r=0;r<12;r++)e?i.tri(n,t[r+1],t[r],gb,1,0):i.tri(n,t[r],t[r+1],gb,1,0)}let h=s*.9,g=s*.7,_=o-.02,v=t-.05,y=[[n[3],_,-h*.93],[n[3]+.12,_,0],[n[3],_,h*.93]],b=[[n[2],v,-g*.95],[n[2]+.05,v+.02,0],[n[2],v,g*.95]],x=[[n[0],_+.02,-h*.93],[n[0]-.06,_+.02,0],[n[0],_+.02,h*.93]],S=[[n[1],v,-g*.95],[n[1]-.04,v+.02,0],[n[1],v,g*.95]];i.haut([b,y],mb),i.haut([x,S],mb);for(let e of[-1,1]){let t=[n[0],_,e*h],r=[n[3],_,e*h],a=[n[1],v,e*g],o=[n[2],v,e*g];e>0?i.quad(t,r,o,a,mb):i.quad(r,t,a,o,mb);let s=(t,n,r,a)=>{let o=.012*e,s=[t[0],t[1],t[2]+o],c=[n[0],n[1],n[2]+o],l=[t[0]+r,t[1],t[2]+o],u=[n[0]+r*a,n[1],n[2]+o];e>0==r>0?i.quad(s,l,u,c,gb,1):i.quad(l,s,c,u,gb,1)};s(r,o,-.09,.8),s(t,a,l?.2:.16,.9);let c=(n[1]+n[2])/2+.05;s([c,_,e*h],[c-.04,v,e*g],.09,1)}let C=[n[1]-.03,n[1]+.15,(n[1]+n[2])/2,n[2]-.15,n[2]+.03];i.haut(C.map((e,t)=>{let n=[0,.035,.05,.035,0][t];return[[e,v-.035,-g*1.03],[e,v+n*.7,-g*.9],[e,v+.01+n,0],[e,v+n*.7,g*.9],[e,v-.035,g*1.03]]}),gb,1);let w=.325,T=[-e*.295,e*.305];for(let t of[-1,1]){for(let e of T){for(let n=0;n<9;n++){let r=-.25+n/9*3.64,a=-.25+(n+1)/9*3.64,o=n=>[e+Math.cos(n)*.395,w+Math.sin(n)*.395,t*(s+.004)];t>0?i.tri([e,w,t*(s+.004)],o(r),o(a),hb,0,0):i.tri([e,w,t*(s+.004)],o(a),o(r),hb,0,0)}i.rad(e,t*(s+.02),w,.22)}i.prisma([[a-.3,o-.3],[a-.075,o-.33],[a-.06,o-.26],[a-.2,o-.19]],.4,.4,_b,0,1,t*s*.7),i.box(a-.1,a-.035,o-.36,o-.27,.3,_b,0,1,t*s*.62),i.box(-a-.006,-a+.16,o-.27,o-.09,.26,vb,0,2,t*s*.76),i.box(n[3]-.42,n[3]-.24,o+.02,o+.15,.17,gb,1,0,t*(s+.07)),i.box(-e*.02,.02,o-.17,o-.13,.02,hb,0,0,t*s*.985)}return i.box(a-.08,a+.012,.3,.45,r*.62,hb),i.box(-a-.014,-a+.05,.27,.4,r*.7,hb),i.box(-e*.2,e*.2,.17,.27,r*.985,hb),i.box(-a-.02,-a+.03,.56,.67,.52,[.72,.72,.7]),i.box(a-.02,a+.02,.36,.46,.52,[.72,.72,.7]),i.geo()}var bb={kompakt:yb(4.1,1.5,[-1.95,-1.55,.35,1.15]),limousine:yb(4.7,1.45,[-1.75,-1,.45,1.25],1.84),kombi:yb(4.7,1.5,[-2.2,-1.85,.4,1.25],1.84),suv:yb(4.5,1.72,[-2.1,-1.75,.4,1.15],1.9),transporter:yb(5.2,2.15,[-2.55,-2.45,1.3,2.05],1.95)},xb={kompakt:4.1,limousine:4.7,kombi:4.7,suv:4.5,transporter:5.2,bus:12,lkw:11.7},Sb={kompakt:{l:4.1,h:1.47,w:1.79,k:[-1.97,-1.4,.26,1.13],g:.96,m:.79,r:.325,x:[-1.23,1.28],heck:.99,f:[.047,.03,0,0]},limousine:{l:4.7,h:1.43,w:1.84,k:[-1.78,-.8,.38,1.24],g:.93,m:.76,r:.34,x:[-1.4,1.43],heck:1.01,f:[.038,.085,0,0]},kombi:{l:4.7,h:1.47,w:1.84,k:[-2.26,-1.8,.38,1.25],g:.94,m:.77,r:.34,x:[-1.4,1.43],heck:.98,f:[.042,.06,0,1]},suv:{l:4.45,h:1.66,w:1.87,k:[-2.12,-1.6,.32,1.1],g:1.07,m:.95,r:.365,x:[-1.31,1.36],heck:1.1,f:[.043,.09,1,1]},transporter:{l:5.1,h:1.98,w:1.95,k:[-2.5,-2.38,1.1,1.95],g:1.13,m:.98,r:.35,x:[-1.55,1.6],heck:1.16,f:[.06,.05,0,0]}},Cb=e=>{let t=e.length,n=e.map((n,r)=>{if(!r||r===t-1)return 0;let i=(e[r][1]-e[r-1][1])/(e[r][0]-e[r-1][0]),a=(e[r+1][1]-e[r][1])/(e[r+1][0]-e[r][0]);return i*a<=0?0:2*i*a/(i+a)});return n[0]=(e[1][1]-e[0][1])/(e[1][0]-e[0][0]),n[t-1]=(e[t-1][1]-e[t-2][1])/(e[t-1][0]-e[t-2][0]),r=>{let i=1;for(;i<t-1&&e[i][0]<r;)i++;let a=e[i-1],o=e[i],s=o[0]-a[0],c=Math.max(0,Math.min(1,(r-a[0])/s)),l=c*c,u=l*c;return a[1]*(2*u-3*l+1)+n[i-1]*s*(u-2*l+c)+o[1]*(3*l-2*u)+n[i]*s*(u-l)}},wb,Tb={},Eb=e=>Tb[e]??=[function(e){let t=e.l/2,n=e.w/2,[r,i,a,o]=e.k,s=e.h,c=[],l=[],u=[],d=[],f=Cb([[-t,.72],[-t+.03,e.heck-.08],[-t+.1,e.heck],[Math.max(r,-t+.16),e.heck+.035],[i-(i-r)*.12,s-.075],[i+.14,s-.02],[(i+a)/2,s],[a-.12,s-.025],[a+.1,s-.085],[o-.06,e.g+.055],[o+.1,e.g+.005],[t-.6,e.m+.085],[t-.24,e.m+.02],[t-.09,e.m-.045],[t-.025,e.m-.11],[t,e.m-.17]].filter((e,t,n)=>!t||e[0]>n[t-1][0]+.012)),p=Cb([[-t,.33],[-t+.05,.255],[-t+.25,.2],[t-.25,.185],[t-.05,.21],[t,.27]]),m=Cb([[-t,.78],[-t+.04,.87],[-t+.15,.945],[-t+.7,.99],[0,1],[t-.9,.99],[t-.4,.955],[t-.14,.88],[t-.04,.8],[t,.7]]),h=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},g=(s,c,l)=>{let u=Math.min(1,Math.abs(l)/n)**2.2;return s-.2*u*h(e.x[1]+.1,t,s)+.13*u*h(e.x[0]-.1,-t,s)-.1*u*h(e.g-.02,e.g+.1,c)*(h(a-.4,o,s)-h(i+.5,r,s)*.9)},_=[...new Set([-t,-t+.02,-t+.05,-t+.1,-t+.18,-t+.3,r,r+(i-r)*.35,r+(i-r)*.7,i,i+.15,i+.4,(i+a)/2,a-.35,a-.12,a,a+.12,a+(o-a)*.35,a+(o-a)*.65,o-.06,o+.06,o+.2,t-.75,t-.5,t-.33,t-.2,t-.12,t-.06,t-.025,t,e.x[0]-.4,e.x[0],e.x[0]+.4,e.x[1]-.4,e.x[1],e.x[1]+.4].map(e=>+e.toFixed(3)))].filter(e=>e>=-t&&e<=t).sort((e,t)=>e-t).filter((e,t,n)=>!t||e-n[t-1]>.012),v=(t,r,i)=>{let a=m(t)*n,o=r<.5?.955+.045*Math.sin(Math.max(0,(r-.15)/.35)*1.571):r<e.g?1-.03*((r-.5)/(e.g-.5))**2:.97-.235*((r-e.g)/(s-e.g))**1.12,c=0;for(let n of e.x)c+=Math.exp(-(((t-n)/.4)**2));return a*o*(1+.02*c*Math.max(0,Math.min(1,(e.g-.06-r)/.2)))},y=_.map(e=>{let t=f(e),n=Math.min(p(e),t-.06),r=Math.min(.11,(t-n)*.3),i=t-r,a=[];for(let r=0;r<=8;r++){let o=n+(i-n)*r/8;a.push([e,o,v(e,o,t)])}let o=a[8][2];for(let t=1;t<=7;t++){let n=t/7*1.5708,s=Math.cos(n)**.62;a.push([e,i+r*Math.sin(n)**.8,o*(t===7?0:s)])}return[...a,...a.slice(0,-1).reverse().map(e=>[e[0],e[1],-e[2]])]}),b=y.map(e=>e.map(([e,t,n])=>[g(e,t,n),t,n])),x=[],S=b[0].length,C=b.length,w=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]];for(let e=0;e<C;e++)for(let t=0;t<S;t++){let n=w(b[Math.min(C-1,e+1)][t],b[Math.max(0,e-1)][t]),r=w(b[e][Math.min(S-1,t+1)],b[e][Math.max(0,t-1)]),i=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],a=-(Math.hypot(...i)||1);if(i=i.map(e=>e/a),e&&e!==C-1||(i=[e?1:-1,0,0]),c.push(...b[e][t]),x.push(...y[e][t]),l.push(...i),u.push(0,0,0),e&&t){let n=e*S+t;d.push(n,n-1,n-S,n-1,n-S-1,n-S)}}for(let e of[0,C-1]){let t=e*S;for(let n=1;n<S-1;n++)e?d.push(t,t+n+1,t+n):d.push(t,t+n,t+n+1)}let T=(e,t,n,r)=>{let i=c.length/3;for(let t of e)c.push(...t),x.push(...t);for(let e of t)l.push(...e);for(let t of e)u.push(...n);for(let e of r)d.push(i+e)};{let e=[[-t+.2,.2,-n*.7],[-t+.5,.2,-n*.86],[t-.7,.2,-n*.86],[t-.25,.2,-n*.6],[t-.25,.2,n*.6],[t-.7,.2,n*.86],[-t+.5,.2,n*.86],[-t+.2,.2,n*.7]];T(e,e.map(()=>[0,-1,0]),[1,0,0],[1,2,3,4,5,6,7].slice(0,6).flatMap(e=>[0,e,e+1]))}for(let t of e.x)for(let r of[-1,1]){let i=[],a=[],o=[],s=e.r+.055;for(let c=0;c<=14;c++){let l=-.22+c/14*3.58;for(let o of[0,1])i.push([t+Math.cos(l)*s,e.r+Math.sin(l)*s,r*(n*.95-o*.3)]),a.push([-Math.cos(l),-Math.sin(l),0]);if(c){let e=c*2;o.push(e-2,e-1,e,e,e-1,e+1)}}let c=i.length;for(let e=0;e<=14;e++)i.push(i[e*2+1]),a.push([0,0,r]);for(let e=1;e<14;e++)o.push(c,c+e,c+e+1);T(i,a,[1,0,0],o);let l=[],u=[],d=[],f=[[e.r*.66,-.19],[e.r*.93,-.2],[e.r,-.165],[e.r,-.035],[e.r*.95,0],[e.r*.72,.004],[e.r*.69,-.012],[e.r*.64,-.03],[e.r*.3,-.022],[0,-.012]];f.forEach(([i,a],o)=>{let s=f[Math.max(0,o-1)],c=f[Math.min(f.length-1,o+1)],p=c[0]-s[0],m=c[1]-s[1],h=Math.hypot(p,m)||1;for(let s=0;s<=22;s++){let c=s/22*6.28319;if(l.push([t+Math.cos(c)*i,e.r+Math.sin(c)*i,r*(n*.965+a)]),u.push([Math.cos(c)*m/h,Math.sin(c)*m/h,r*-p/h]),s&&o){let e=o*23+s;d.push(e,e-1,e-22-1,e-1,e-22-2,e-22-1)}}}),T(l,u,[2,t,r*n*.9],d)}for(let t of[-1,1]){let r=[],i=[],a=[];for(let s=0;s<=6;s++)for(let c=0;c<=8;c++){let l=s/6*3.1416,u=c/8*6.28319,d=[Math.cos(l),Math.sin(l)*Math.cos(u),Math.sin(l)*Math.sin(u)],f=e=>Math.sign(e)*Math.abs(e)**.7;if(r.push([o-.34+f(d[0])*.075,e.g+.1+f(d[1])*.075,t*(n+.075)+f(d[2])*.115]),i.push(d),s&&c){let e=s*9+c;a.push(e,e-1,e-9,e-1,e-10,e-9)}}T(r,i,[3,0,0],a)}let E=(e,t,n,r,i,a,o,s=0)=>{let c=(t,n,i)=>[n===r?t+(t===e?s:-s*.2):t,n,i];for(let[s,l]of[[[1,0,0],[[t,n,i],[t,r,i],[t,r,a],[t,n,a]]],[[-1,0,0],[[e,n,i],[e,n,a],[e,r,a],[e,r,i]]],[[0,1,0],[[e,r,i],[e,r,a],[t,r,a],[t,r,i]]],[[0,0,1],[[e,n,a],[t,n,a],[t,r,a],[e,r,a]]],[[0,0,-1],[[e,n,i],[e,r,i],[t,r,i],[t,n,i]]]])T(l.map(e=>c(...e)),l.map(()=>s),[o,0,0],[0,1,2,0,2,3])};if(s<1.9&&E(i+.16,i+.31,f(i+.25)-.01,f(i+.25)+.042,-.012,.012,1,.1),e.f[3])for(let e of[-1,1]){let t=e*n*.69,r=f((i+a)/2)-.045;E(i+.1,a-.12,r+.025,r+.05,t-.014,t+.014,4,.06);for(let e of[i+.16,(i+a)/2,a-.24])E(e,e+.07,r-.06,r+.03,t-.012,t+.012,4)}for(let t of[-1,1])E(o-.37,o-.3,e.g+.02,e.g+.075,n*.93*t-.06,n*.93*t+.09,1);let D=new _o;return D.setAttribute(`aO`,new q(x,3)),D.setAttribute(`position`,new q(c,3)),D.setAttribute(`normal`,new q(l,3)),D.setAttribute(`aT`,new q(u,3)),D.setIndex(d),gy(D)}(Sb[e]),function(e){let t=new _d({side:2,shadowSide:2,userData:{fahrzeug:!0}}),n=e.l/2;return t.onBeforeCompile=t=>{Object.assign(t.uniforms,{uK:{value:new rr(...e.k)},uB:{value:new rr(e.g,e.h,e.w/2,n)},uR:{value:new rr(e.x[0],e.x[1],e.r,e.m)},uHe:{value:e.heck},uF:{value:new rr(...e.f)},uKz:{value:function(){if(wb)return wb;let e=document.createElement(`canvas`);e.width=2048,e.height=1356;let t=e.getContext(`2d`),n=[`J`,`J`,`J`,`J`,`J`,`J`,`SHK`,`WE`,`AP`,`EF`,`G`,`L`],r=`ABCDEFGHKLMNPRSTUVWXYZ`,i=77,a=e=>(i=i*16807%0x7fffffff)%e;for(let e=0;e<48;e++){let i=e%4*512,o=(e>>2)*113,s=n[a(n.length)],c=r[a(22)]+(a(5)?r[a(22)]:``),l=String(s.length>2?10+a(980):100+a(9800));t.fillStyle=`#111`,t.fillRect(i,o,512,113),t.fillStyle=`#f3f3ee`,t.beginPath(),t.roundRect(i+4,o+4,504,105,9),t.fill(),t.fillStyle=`#12399a`,t.beginPath(),t.roundRect(i+6,o+6,42,101,7),t.fill(),t.fillStyle=`#ffd400`;for(let e=0;e<12;e++)t.beginPath(),t.arc(i+27+Math.cos(e*Math.PI/6)*13,o+34+Math.sin(e*Math.PI/6)*13,2.2,0,7),t.fill();t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`bold 30px Arial,sans-serif`,t.fillText(`D`,i+27,o+82),t.fillStyle=`#0c0c0c`,t.font=`700 96px "DIN Alternate","Bahnschrift","Roboto Condensed","Arial Narrow",Arial,sans-serif`;let u=t.measureText(s).width,d=t.measureText(c).width,f=t.measureText(l).width,p=u+30+d+16+f,m=Math.min(1,436/p);t.save(),t.translate(i+54+(450-p*m)/2,o+56.5+5),t.scale(m,1),t.textAlign=`left`,t.fillText(s,0,0),t.fillText(c,u+30,0),t.fillText(l,u+30+d+16,0),t.restore();let h=i+54+(450-p*m)/2+(u+15)*m;t.fillStyle=`#c9862b`,t.beginPath(),t.arc(h,o+34,11,0,7),t.fill(),t.fillStyle=`#b9bcc0`,t.beginPath(),t.arc(h,o+76,13,0,7),t.fill(),t.fillStyle=`#c0201c`,t.fillRect(h-5,o+70,10,11)}return wb=new Tc(e),wb.colorSpace=``,wb.anisotropy=16,wb.generateMipmaps=!0,wb.minFilter=u,wb}()},uNacht:X.nacht,uLampen:X.lampen,uHimmel:X.himmel,uHorizont:X.horizont,uRausch:X.rausch,uSonne:X.sonne}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aT,aO; varying vec3 vVo,vPo; attribute vec4 aLack; attribute vec3 aRoll; flat varying vec2 vRo; uniform vec4 uR; varying vec3 vO,vT,vW,vNo,vNw; flat varying vec4 vLa;`).replace(`#include <beginnormal_vertex>`,`vec3 pp=position, no=normal; if(aT.x>1.5&&aT.x<2.5){ float a=-aRoll.x,c=cos(a),d=sin(a); vec2 e=pp.xy-vec2(aT.y,uR.z); pp.xy=vec2(e.x*c-e.y*d,e.x*d+e.y*c)+vec2(aT.y,uR.z); no.xy=vec2(no.x*c-no.y*d,no.x*d+no.y*c); if(aT.y>0.){ float b=aRoll.y; c=cos(b); d=sin(b); vec2 f=pp.xz-aT.yz; pp.xz=vec2(f.x*c-f.y*d,f.x*d+f.y*c)+aT.yz; no.xz=vec2(no.x*c-no.z*d,no.x*d+no.z*c); } } vec3 objectNormal=no;`).replace(`#include <begin_vertex>`,`vec3 transformed=pp; vO=aO; vPo=position; vT=aT; vLa=aLack; vRo=aRoll.zz; vNo=normal; vW=(modelMatrix*instanceMatrix*vec4(pp,1.)).xyz; vNw=mat3(instanceMatrix)*no; vVo=(cameraPosition-vW)*mat3(instanceMatrix);`).replace(`#include <shadowmap_vertex>`,tm.shadowmap_vertex.replaceAll(`.shadowNormalBias`,`.shadowNormalBias*2.+.07`)),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vO,vT,vW,vNo,vNw,vVo,vPo; flat varying vec4 vLa; flat varying vec2 vRo; uniform sampler2D uKz; uniform vec4 uK,uB,uR,uF; uniform float uHe; uniform vec3 uHimmel,uHorizont,uSonne; uniform sampler2D uRausch; ${o2} ${n6} vec3 licht=vec3(0.); float gl=0.,lack=0.,rau=0.;
      float kast(vec2 p,vec2 m,vec2 h,float r){ vec2 d=abs(p-m)-h+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; } float linie(vec2 p,vec2 a,vec2 b){ vec2 q=p-a,e=b-a; return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.)); }
      // Blick durch die Scheibe: Sitze, Kopfstützen, Lenkrad, Fahrer und die Fenster der Gegenseite
      vec3 innen(vec3 p,vec3 d,vec3 wd,float fahrer){ float g=uB.x,H=uB.y,B=uB.z,bs=mix(uK.y,uK.z,.56); vec3 c=vec3(.012,.012,.013); float best=99.;
        { float t=((d.z>0.?1.:-1.)*B*.86-p.z)/(abs(d.z)<1e-4?1e-4:d.z); vec3 q=p+d*t; float ty=(q.y-g)/(H-g); if(t>.05&&ty>.06&&ty<.82&&q.x<mix(uK.w,uK.z,ty)-.15&&q.x>mix(uK.x,uK.y,ty)+.2&&abs(q.x-bs)>.05){ best=t; c=wd.y>-.02?mix(uHorizont,uHimmel,clamp(wd.y*2.,0.,1.))*.42:vec3(.10)*dot(uHimmel,vec3(.4)); } }
        { float x=d.x>0.?uK.z+(uK.w-uK.z)*.45:uK.y+(uK.x-uK.y)*.45, t=(x-p.x)/(abs(d.x)<1e-4?1e-4:d.x); vec3 q=p+d*t; if(t>.05&&t<best&&q.y>g+.04&&q.y<H-.1&&abs(q.z)<B*.74){ best=t; c=wd.y>-.02?mix(uHorizont,uHimmel,clamp(wd.y*2.,0.,1.))*.42:vec3(.10)*dot(uHimmel,vec3(.4)); } }
        float hell=(1.-uNacht)*.9+.1;
        for(int i=0;i<4;i++){ float x=i==0?bs-.12:i==1?max(uK.y+.12,bs-1.05):i==2?uK.w-.72:bs+.12, t=(x-p.x)/(abs(d.x)<1e-4?1e-4:d.x); if(t<.02||t>best) continue; vec3 q=p+d*t; q.x=x; if(abs(q.z)>B*.8) continue; vec2 e=vec2(abs(q.z)-.37,q.y); float s=9.; vec3 f=vec3(.035,.034,.036);
          if(i<2){ s=min(kast(e,vec2(0.,g-.12),vec2(.235,.24),.1),kast(e,vec2(0.,g+.2),vec2(.12,.075),.05)); if(i==1) s=kast(e,vec2(0.,g-.18),vec2(.25,.24),.08); }
          else if(i==2){ float r=length(vec2(q.z+.37,(q.y-g+.03)*1.1)); s=min(abs(r-.18)-.016,max(abs(q.y-g+.03)-.022,r-.18)); f=vec3(.02); }
          else if(fahrer>.5){ vec2 k=vec2(q.z+.37,q.y-g-.23); s=length(k*vec2(1.12,.9))-.1; f=k.y>.045||abs(k.x)>.075?vec3(.05,.03,.02):vec3(.32,.19,.13); float ru=kast(k,vec2(0.,-.36),vec2(.22,.24),.13); if(ru<s){ s=ru; f=mix(vec3(.05,.07,.12),vec3(.22,.2,.18),fract(vRo.x*.37)); } }
          if(s<0.){ best=t; c=f*hell*(.45+.55*smoothstep(g-.3,g+.3,q.y)); } }
        { float t=(g-.02-p.y)/(d.y>-1e-4?-1e-4:d.y); vec3 q=p+d*t; if(t>0.&&t<best&&q.x>uK.w-.62) c=vec3(.03)*hell; } return c; }`).replace(`#include <map_fragment>`,`vec3 c=vLa.rgb; vec3 o=vO; float az=abs(o.z), px=max(length(dFdx(vO)),length(dFdy(vO))); vec3 n0=normalize(vNo); int t=int(vT.x+.5); float fahrer=step(99.,vRo.x), kzn=vRo.x-100.*fahrer;
      #define AN(d) (1.-smoothstep(-.5*px,.5*px+.001,d))
      if(t==1){ c=vec3(.012); }
      else if(t==4){ c=vec3(.3,.31,.32); gl=.15; } else if(t==5) lack=1.;
      else if(t==3){ c=mix(c,vec3(.018),AN(o.y-uB.x-.052)); lack=1.; float bl=AN(kast(vec2(az,o.y),vec2(uB.z+.09,uB.x+.075),vec2(.08,.007),.005))*step(.3,n0.x); c=mix(c,vec3(.5,.2,.03),bl); if(n0.x<-.75){ c=vec3(.03); gl=1.; lack=0.; } }
      else if(t==2){ vec2 e=o.xy-vec2(vT.y,uR.z); float r=length(e)/uR.z, w=atan(e.y,e.x), art=mod(vRo.x,3.), q4=px/uR.z; c=vec3(.017)*(1.+.6*step(.965,r)*step(.5,fract(w*22.)));
        if(r<.735){ float zahl=art<1.?5.:art<2.?10.:7., a=abs(fract(w/6.28319*zahl)-.5)/zahl*6.28319, sp;
          if(art<1.) sp=min(abs(a-(.16+.10*r))*r-.036,a*r-.0); else sp=(3.14159/zahl-a)*r-(art<2.?.034:.05)*(1.15-.4*r); if(art<1.) sp=abs(a-(.15+.12*r))*r-.036;
          vec3 al=art==1.?vec3(.16,.165,.17):vec3(.42,.43,.45); float disc=smoothstep(.5+q4,.5-q4,r); c=mix(vec3(.01),vec3(.13,.125,.12)*(.8+.2*sin(r*90.)),disc); float so=1.-smoothstep(0.,.012+q4,sp); c=mix(c,al*(.75+.35*smoothstep(-.03,0.,sp)),so); gl=.22*so; float fr=smoothstep(.655-q4,.655+q4,r); c=mix(c,al*1.1,fr); gl=max(gl,fr*.3); float na=1.-smoothstep(.17,.17+q4,r); c=mix(c,al*.95,na); float mu=length(vec2(r-.115,(fract(w/6.28319*5.)-.5)*.72*.18*6.28))-.018; c*=1.-.7*na*(1.-smoothstep(0.,q4,mu)); if(r<.062){ c=vec3(.05); gl=.2; } } else if(r<.76) c=vec3(.006); else c*=1.+.8*smoothstep(.02,.0,abs(r-.86)); }
      else { lack=1.; float g=uB.x,H=uB.y,B=uB.z,v=uB.w; float sei=step(.62,abs(n0.z)), F=smoothstep(.0,.0,0.);
        float rk=min(length(o.xy-vec2(uR.x,uR.z)),length(o.xy-vec2(uR.y,uR.z))); if(az>B*.7&&rk<uR.z+.05) discard;
        float fuge=9., glas=9., schw=9.; float ty=(o.y-g)/(H-g);
        float va=mix(uK.w,uK.z,ty), ha=mix(uK.x,uK.y,ty); float bs=mix(uK.y,uK.z,.56);
        if(sei>.5){ // Seite
          float d=max(max(g+.025-o.y,o.y-(H-.105)),max(o.x-(va-.13),(ha+.17)-o.x)); schw=d-.02; float zl=AN(abs(d-.028)-.005)*step(o.y,g+.03+uF.w); c=mix(c,vec3(.42),zl*.8); glas=max(d,.045-abs(o.x-bs)); if(uK.y<-1.6) glas=max(glas,.03-abs(o.x-(uK.y+.42)));
          float dv=uK.w-.1; fuge=min(fuge,linie(o.xy,vec2(dv,g),vec2(dv+.03,.55))); fuge=min(fuge,linie(o.xy,vec2(dv+.03,.55),vec2(dv-.06,.3))); fuge=min(fuge,linie(o.xy,vec2(bs,g+.02),vec2(bs-.01,.3))); float hx=uR.x+uR.z+.12; fuge=min(fuge,linie(o.xy,vec2(uR.x+.12,g),vec2(uR.x+uR.z*1.0,.72))); fuge=min(fuge,linie(o.xy,vec2(uR.x+uR.z*1.0,.72),vec2(hx,.3))); fuge=min(fuge,linie(o.xy,vec2(hx,.3),vec2(dv-.06,.3)));
          float gr=min(kast(o.xy,vec2(bs+.14,g-.1),vec2(.085,.014),.012),kast(o.xy,vec2(uR.x+.36,g-.1),vec2(.085,.014),.012)); c*=1.-.45*AN(gr-.02); c=mix(c,vLa.rgb*1.05+.02,AN(gr)); schw=min(schw,o.y-.255-.1*uF.z); schw=min(schw,rk-uR.z-.06-.05*uF.z); float tk=abs(length(o.xy-vec2(uR.x+.1,g-.1))-.075); if(o.z>0.) fuge=min(fuge,tk); if(uK.y<-2.){ fuge=min(fuge,max(abs(o.y-g+.02),max(o.x-bs+.05,-2.2-o.x))); } }
        else { float bw=B*(.95-.235*pow(max(ty,0.),1.12)); if(o.y>g-.02&&o.x>uK.z-.05){ float d=max(max(g+.045-o.y,o.y-(H-.075)),az-bw+.075); schw=min(schw,d-.03); glas=min(glas,d); } if(o.x<uK.y+.1&&o.y>uHe-.05){ float d=max(max(uHe+.09-o.y,o.y-(H-.1)),az-bw+.105); schw=min(schw,d-.025); glas=min(glas,d); if(kast(vec2(o.z,o.y),vec2(0.,H-.075),vec2(.16,.012),.008)<0.){ c=vec3(.25,.01,.01); licht+=vec3(1.,.03,.02)*vLa.a*1.6; lack=0.; } }
          if(o.x>uK.w&&o.y>uR.w-.06) fuge=min(fuge,abs(az-(B*.80-.10*(o.x-uK.w)))); }
        // Front
        if(o.x>v-.75){ float hy=uR.w-.1+.045*(v-o.x)+.035*(az/B-.7), hh=uF.x; vec2 q=vec2(az,o.y);
          float d=max(kast(q,vec2(B*.80,hy),vec2(B*.27,hh),hh*.55),(v-.5)-o.x); if(d<.012){ schw=min(schw,d-.007); if(d<0.){ lack=0.; gl=.75; float l1=length(q-vec2(B*.72,hy+.004))-hh*.62, l2=length(q-vec2(B*.85,hy+.006))-hh*.58; c=vec3(.05,.052,.055)+.05*step(.5,fract(az*46.)); c=mix(c,vec3(.32,.34,.37),AN(min(l1,l2))); c=mix(c,vec3(.03),AN(abs(min(l1,l2))-.004)); float drl=min(abs(o.y-hy+hh*.78)-.006,max(abs(az-B*.565+(o.y-hy)*.4)-.007,abs(o.y-hy)-hh*.8)); c=mix(c,vec3(.75),AN(drl)); licht+=vec3(1.,.97,.9)*(uNacht*3.4*AN(min(l1,l2))+(.35+uNacht)*AN(drl)); if(o.x<v-.36){ c=mix(c,vec3(.5,.16,.01),.7); } schw=9.; } }
          if(o.x>v-.4){ float gh=uF.y; float gr=kast(q,vec2(0.,uR.w-.125-gh*.5),vec2(B*(.5-(o.y-uR.w)*.25),gh),gh*.5); if(gr<.008){ schw=min(schw,gr-.0); lack=0.; c=gr>-.006?vec3(.45):vec3(.012)+.05*step(.5,fract(o.y*48.))*(1.-smoothstep(.003,.012,px)); }
            float un=max(kast(q,vec2(0.,.31),vec2(B*.62-(o.y-.31)*.5,.065),.02),-9.); float ec=kast(q,vec2(B*.83,.36),vec2(B*.09,.085),.03); if(min(un,ec)<0.){ lack=0.; c=vec3(.012)+.025*step(.5,fract((o.y+az*.0)*34.))*(1.-smoothstep(.004,.015,px)); if(abs(o.y-.265)<.006&&un<-.01){ c=vec3(.22); } } schw=min(schw,o.y-.235-.08*uF.z);
            float ey=length(vec2(o.z,o.y-uR.w+.125+gh*.5))-.038; if(ey<0.){ c=mix(vec3(.02),vec3(.55),AN(abs(ey+.012)-.006)+AN(abs(o.z)-.006)); gl=.4; lack=0.; schw=9.; } }
          if(o.x<v-.06) fuge=min(fuge,o.y<uR.w-.05?abs(o.x-(v-.52))+step(.5,1.-sei):9.); }
        // Heck
        if(o.x<-v+.6){ float ry=uHe-.12; vec2 q=vec2(az,o.y); bool steil=uK.x<-v+.35; float hoch=steil?.095:.055, br=steil?.24:.36; float d=max(kast(q,vec2(B*(1.02-br),ry),vec2(B*br,hoch),.03),o.x-(-v+.36)); if(d<.008) schw=min(schw,d-.004); if(d<0.){ lack=0.; gl=.7; schw=9.; c=vec3(.16,.006,.008); float led=AN(kast(q,vec2(B*(1.02-br),ry),vec2(B*br-.03,hoch-.03),.02)); led=AN(abs(kast(q,vec2(B*(1.02-br),ry),vec2(B*br-.028,hoch-.026),.02))-.007); c=mix(c,vec3(.5,.03,.03),led*.7); licht+=vec3(1.,.035,.02)*(.03+led*(uNacht*2.2+.25)+uNacht*.12+vLa.a*(1.3+led)); if(abs(o.y-ry)<hoch*.28&&az<B*.86&&az>B*.7) c=vec3(.42,.38,.36); fuge=9.; }
          if(sei<.5){ fuge=min(fuge,max(abs(az-B*.64),abs(o.y-.76)-.28)); fuge=min(fuge,max(abs(o.y-.5),az-B*.64)); float gf=kast(q,vec2(0.,.60+.1*uF.z+.0),vec2(.3,.09),.03); c*=1.-.3*AN(abs(gf)-.006); float ey=length(vec2(o.z,o.y-uHe+.03))-.036; if(ey<0.){ c=mix(vec3(.02),vec3(.5),AN(abs(ey+.011)-.006)+AN(abs(o.z)-.006)); lack=0.; gl=.4; } if(uF.x<.0385&&abs(o.y-ry)<.012&&az<B*.5){ c=vec3(.3,.01,.01); licht+=vec3(1.,.03,.02)*(uNacht*1.2+vLa.a*.4); }
            schw=min(schw,o.y-.36-.06*uF.z); float au=kast(q,vec2(B*.66,.285),vec2(.075,.024),.02); if(au<0.){ c=vec3(.3); lack=0.; gl=.3; if(au<-.007) c=vec3(.006); schw=9.; } if(kast(q,vec2(B*.8,.42),vec2(.07,.014),.01)<0.){ c=vec3(.3,.01,.01); schw=9.; lack=0.; } } }
        // Kennzeichen
        if(sei<.5&&abs(o.x)>v-.2){ float y=o.x>0.?.43:.6+.1*uF.z; vec2 q=vec2(o.z*sign(o.x)*-1.,o.y-y); float d=kast(q,vec2(0.),vec2(.262,.058),.01); if(d<.006){ lack=0.; gl=.05; c=vec3(.02); fuge=9.; schw=9.; } if(d<0.){ c=texture2D(uKz,vec2((mod(kzn,4.)+clamp(q.x/.524+.5,.002,.998))/4.,1.-(floor(kzn/4.)+clamp(.5-q.y/.116,.01,.99))/12.)).rgb; c*=c; c*=.82; } }
        float s1=AN(schw); if(glas<8.||schw<8.){ c=mix(c,vec3(.013),s1); lack*=1.-s1*.6; } float s2=AN(glas); if(s2>.01){ vec3 dd=normalize(-vVo); c=mix(c,innen(vPo,dd,normalize(vW-cameraPosition),fahrer),s2); if(o.x>uK.z&&sei<.5&&abs(linie(vec2(o.z,o.y),vec2(-.12,g+.055),vec2(.5,g+.085)))<.009) c=vec3(.008); if(o.x>uK.z&&sei<.5&&abs(linie(vec2(o.z,o.y),vec2(-.62,g+.055),vec2(-.1,g+.075)))<.009) c=vec3(.008); } gl=max(gl,s2); lack*=1.-s2; float fd=1.-smoothstep(.0025,.0045+px*.6,fuge); c*=1.-.75*fd*(1.-s1)*(1.-smoothstep(.01,.05,px)); }
      vec3 V=normalize(cameraPosition-vW), nn=normalize(vNw); if(t==0&&abs(n0.z)>.5&&o.y<uB.x){ float sk=o.y-(uB.x-.17+.022*o.x), un=o.y-(.44+.03*o.x); nn.y+=.42*sign(sk)*exp(-abs(sk)*22.)+.22*sign(-un)*exp(-abs(un)*16.)*step(abs(o.x),uR.y-uR.z-.1); nn=normalize(nn); } if(t==0&&n0.y>.6&&o.x>uK.w&&lack>.5){ float hk=az-(uB.z*.52-.08*(o.x-uK.w)); c*=1.+.10*sign(-hk)*exp(-abs(hk)*20.); } if(dot(nn,V)<0.) nn=-nn; float nv=max(dot(nn,V),0.); if(lack>.01) c*=mix(1.,.72+.42*nv,lack); diffuseColor.rgb=c;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(nn,0.)).xyz);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.indirectDiffuse*=mix(.45,1.,smoothstep(.15,.9,vO.y))*(t==1?.3:1.);`).replace(`#include <opaque_fragment>`,`vec3 Rf=reflect(-V,nn); vec3 sp=spiegelung(vec3(Rf.x,max(Rf.y,.0),Rf.z),vW); sp=mix(sp,vec3(.1)*dot(uHimmel,vec3(.4)),smoothstep(.02,-.12,Rf.y)); float fr=pow(1.-nv,5.); outgoingLight+=sp*(lack*(.07+.75*fr)+gl*(.085+.8*fr)); outgoingLight+=vec3(1.,.93,.8)*(lack*2.6+gl*4.)*pow(max(dot(Rf,uSonne),0.),420.)*(1.-uNacht)*reflectedLight.directDiffuse.g/(diffuseColor.g+.02)*.9; outgoingLight+=licht+diffuseColor.rgb*lampenlicht(vW,1.4);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>`auto3`,t}(Sb[e])],e8,t8=class{constructor(e,t){this.max=t,this.m={};for(let n in Sb){let[r,i]=Eb(n),a=r.clone(),o=new ic(a,i,t);o.lack=new Cs(new Float32Array(t*4),4),o.roll=new Cs(new Float32Array(t*3),3),a.setAttribute(`aLack`,o.lack),a.setAttribute(`aRoll`,o.roll),o.count=0,o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,o.sk=Sb[n],e.add(o),this.m[n]=o}this.f=new ic(new ad(1,1).rotateX(-Math.PI/2),e8??=new hd({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 u; void main(){ vec2 d=smoothstep(vec2(1.),vec2(.62),abs(u)); gl_FragColor=vec4(0.,0.,0.,.62*d.x*d.y); }`}),t*5),this.f.frustumCulled=!1,this.f.count=0,e.add(this.f),this.M=new cr,this.S=new cr}leer(){for(let e in this.m)this.m[e].count=0;this.f.count=0}dazu(e,t,n,r,i,a,o=0,s=0,c=0){let l=this.m[e];if(!l||l.count>=this.max)return!1;let u=l.count++;return l.setMatrixAt(u,t),l.lack.setXYZW(u,n,r,i,a),l.roll.setXYZ(u,o,s,c>=100?100+c%48:c%48),this.S.makeScale(l.sk.l*1.12,1,l.sk.w*1.3).setPosition(0,.025,0),this.f.setMatrixAt(this.f.count++,this.M.multiplyMatrices(t,this.S)),!0}fertig(){for(let e in this.m){let t=this.m[e];t.visible=t.count>0;for(let e of[t.instanceMatrix,t.lack,t.roll])hy(e,t.count)}this.f.visible=this.f.count>0,hy(this.f.instanceMatrix,this.f.count)}},n8=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return t-Math.floor(t)},r8=500,i8=[`d9dadb`,`d9dadb`,`1b1c1e`,`1b1c1e`,`6d7276`,`9ba0a4`,`9ba0a4`,`1d2f4f`,`7a1f1c`,`2a4b77`,`4a5a48`,`c9b79a`,`303437`,`a8622a`].map(e=>Q(e).map(e=>e/255)),a8=`attribute vec4 aI,aJ; attribute float aT,aB; float hh(float n){ return fract(sin(n*91.7)*4758.5); } vec2 dreh(vec2 q,vec2 m,float a){ q-=m; float c=cos(a),s=sin(a); return m+vec2(q.x*c-q.y*s,q.x*s+q.y*c); }
  void pose(inout vec3 p,inout vec3 n,float id){ if(aB==0.&&p.y>1.47&&(aT<.5||aT>2.5)) p=vec3(p.x*.97,p.y-.035,p.z*.97); bool frau=hh(id+9.)<.5; float s=sign(aB), ph=aJ.x+(s<0.?3.14159:0.), z=aJ.z; bool bein=abs(aB)>.9, arm=aB!=0.&&!bein;
    if(aT>4.5&&aT<5.5&&hh(id+11.)>.28) p=vec3(0.,1.2,0.); if(aT>5.5&&aT<6.5&&(!frau||hh(id+12.)>.65)) p=vec3(0.,1.65,0.); if(aT>6.5&&(!frau||hh(id+13.)>.22||aJ.w>.5)) p=vec3(0.,.9,0.);
    if(frau&&aB==0.&&aT>.5&&aT<1.5){ p.z*=mix(1.06,.87,smoothstep(.95,1.3,p.y)); p.x+=.028*exp(-pow((p.y-1.24)*13.,2.))*step(0.,p.x); p.xz*=1.-.08*exp(-pow((p.y-1.07)*10.,2.)); } if(frau&&arm) p.z-=s*.022; if(!frau&&aB==0.&&aT>.5&&aT<1.5) p.x+=(hh(id+14.)*.07)*exp(-pow((p.y-1.02)*7.,2.))*step(0.,p.x);
    if(aJ.w>.5){ // Rad
      if(bein){ float w=aJ.x*.9+(s<0.?3.14159:0.); vec2 h=vec2(-.12,.98), f=vec2(-.08+.17*cos(w),.36+.17*sin(w)); vec2 d=f-h; float l=min(length(d),.83), a0=atan(d.x,-d.y), k=acos(clamp(l*.5/.42,-1.,1.)); float hu=a0+k, kn=-2.*k; if(p.y<.48){ p.xy=dreh(p.xy,vec2(0.,.48),kn); n.xy=dreh(n.xy,vec2(0.),kn); if(aT>3.5) p.xy=p.xy; } p.xy=dreh(p.xy,vec2(0.,.9),hu)+vec2(-.12,.08); n.xy=dreh(n.xy,vec2(0.),hu); }
      else { if(arm){ if(p.y<1.13){ p.xy=dreh(p.xy,vec2(0.,1.13),.35); n.xy=dreh(n.xy,vec2(0.),.35); } p.xy=dreh(p.xy,vec2(0.,1.38),1.25); n.xy=dreh(n.xy,vec2(0.),1.25); } float a=-.38*smoothstep(.9,1.1,arm?1.38:p.y); if(!arm&&p.y>1.46){ p.xy=dreh(p.xy,vec2(0.,1.46),.3); } p.xy=dreh(p.xy,vec2(0.,.9),a); n.xy=dreh(n.xy,vec2(0.),a); p.xy+=vec2(-.12,.1); } }
    else { float gang=sin(ph)*z; if(bein||(aT>6.5)){ if(aT>6.5){ float w=smoothstep(.95,.5,p.y); p.x+=w*.1*sin(aJ.x)*z*sign(p.z)*smoothstep(0.,.1,abs(p.z)); } else { float kn=-(.12+.68*pow(max(0.,sin(ph+1.75+1.5708)),2.))*z; if(aT>3.5){ float fu=(.25*gang+.35*max(0.,-sin(ph-.6))*-1.)*z; p.xy=dreh(p.xy,vec2(-.01,.09),fu*.6); } if(p.y<.5){ float kk=kn*smoothstep(.53,.44,p.y); p.xy=dreh(p.xy,vec2(0.,.48),kk); n.xy=dreh(n.xy,vec2(0.),kk); } float hu=gang*.42+.06*z; p.xy=dreh(p.xy,vec2(0.,.9),hu); n.xy=dreh(n.xy,vec2(0.),hu); } }
      else if(arm){ float el=.22+.28*z+.2*max(0.,-gang); if(hh(id+15.)<.12&&s>0.) el=1.9; float ka=el*smoothstep(1.17,1.08,p.y); p.xy=dreh(p.xy,vec2(0.,1.13),ka); n.xy=dreh(n.xy,vec2(0.),ka); float sc=-gang*.45; p.xy=dreh(p.xy,vec2(0.,1.38),sc); n.xy=dreh(n.xy,vec2(0.),sc); }
      else if(p.y>.95){ float tw=-sin(aJ.x)*.09*z*smoothstep(.95,1.35,p.y)*step(p.y,1.45); p.xz=dreh(p.xz,vec2(0.),tw); p.x+=(p.y-.95)*.05*z; if(p.y>1.46){ float kw=(hh(id+16.)-.5)*.7; p.xz=dreh(p.xz,vec2(0.),kw); n.xz=dreh(n.xz,vec2(0.),kw); } } p.y+=(abs(cos(aJ.x))*.03-.02)*z; }
    p*=(frau?.9:.97)+.11*hh(id+7.); }
  vec3 platz(vec3 p){ float cw=cos(aI.w),sw=sin(aI.w); return vec3(cw*p.x-sw*p.z,p.y,sw*p.x+cw*p.z); }`,o8=e=>e.mobil,s8=class{constructor(e,t,n,r,i){let a=new Uint16Array(e),[o,s,c,l]=a,u=4;this.szene=t,this.mobil=n,this.bauMat=i;let d=e=>wv+e/65535*Ev,f=e=>ty+e/65535*ey;this.k=new Map;let p=(e,t)=>{let n=(e-wv)/r8|0,r=(t-ty)/r8|0,i=r*100+n;return this.k.get(i)||this.k.set(i,{x:-4e3+n*r8+r8/2,z:-4500+r*r8+r8/2,autos:[],zaun:[],punkte:[],wege:[]}).get(i)},m=[`kompakt`,`kombi`,`limousine`,`suv`,`kompakt`,`kombi`,`transporter`];this.typen=[...new Set(m)];for(let e=0;e<o;e++,u+=3){let t=d(a[u]),n=f(a[u+1]),r=n8(e);p(t,n).autos.push([t,n,a[u+2]/65535*6.283185,m[r*15|0]??m[(r*97|0)%6],i8[n8(e+.5)*i8.length|0]])}let h=e=>{let t=a[u++],n=a[u++],r=[];for(let e=0;e<n;e++,u+=2)r.push([d(a[u]),f(a[u+1])]);n>1&&e(t,r)},g=0,_=(e,t)=>{if(!function(e){let t=0,n=0;for(let r=1;r<e.length;r++){let i=Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]),a=Math.max(1,Math.ceil(i/2));for(let o=0;o<a;o++){let s=(o+.5)/a,c=e[r-1][0]+(e[r][0]-e[r-1][0])*s,l=e[r-1][1]+(e[r][1]-e[r-1][1])*s;n+=i/a,l<y6&&l>b6&&c>v6.westkante(l)-.5&&c<v6.ostkante(l)+.5&&(t+=i/a)}}return t<3||t/n<.3}(t))return;let n=[0];for(let e=1;e<t.length;e++)n.push(n[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));let r=n.at(-1);if(r<3)return;let i={p:t,S:n,L:r,leute:[]};for(let t=0;t<e;t++){let e=n8(g*3.7+1),t=n8(g*1.3)<.08;i.leute.push({id:g++,s0:e*2*r,v:t?4.2+e:1.1+e*.5,q:(n8(g*5.1)-.5)*1.6,rd:t,steht:!t&&n8(g*7.7)<.12})}let a=t[t.length>>1];i.x=a[0],i.z=a[1],i.R=r/2+5,p(a[0],a[1]).wege.push(i)};for(let e=0;e<s;e++)h(_);for(let[e,t]of tb)_(e,t);for(let e=0;e<c;e++)h((e,t)=>p(...t[0]).zaun.push([e,t]));for(let e=0;e<l;e++,u+=3){let e=d(a[u+1]),t=f(a[u+2]);p(e,t).punkte.push([a[u],e,t])}this.RA=n?450:800,this.RP=n?200:400,this.fein=new t8(t,n?40:110),this.am={};let v=n?500:1600;for(let e of this.typen){let n=bb[e].clone(),i=new ic(n,r,v);i.lack=new Cs(new Float32Array(v*4),4),n.setAttribute(`aLack`,i.lack),i.count=0,i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,i.max=v,t.add(i),this.am[e]=i}let y=(e,t,n)=>{for(let[r,i]of n){let n=new Cs(new Float32Array(t*i),i);n.setUsage(vt),e.setAttribute(r,n)}return e.instanceCount=0,e.maxN=t,e},b=e=>{let t=new _d({side:2});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,{uLampen:X.lampen,uNacht:X.nacht}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aI; attribute vec4 aJ; varying vec3 vF,vW; ${e?`attribute vec4 aC;`:`attribute float aT,aB;`} float hh(float n){return fract(sin(n*91.7)*4758.5);}`).replace(`#include <beginnormal_vertex>`,`float cw=cos(aI.w),sw=sin(aI.w); vec3 objectNormal=vec3(cw*normal.x-sw*normal.z,normal.y,sw*normal.x+cw*normal.z);`).replace(`#include <begin_vertex>`,`vec3 p=position; float id=aJ.y; ${e?`vF=aC.r>.9?.5*pow(vec3(hh(id),hh(id+1.),hh(id+2.)),vec3(1.6))+.02:aC.rgb;`:`float gr=.92+.14*hh(id+7.); float an=sin(aJ.x)*aB*aJ.z; float dr=aB==0.?0.:(abs(aB)>.9?.84:1.38); if(aB!=0.){ float a=an*.52; vec2 q=vec2(p.x,p.y-dr); p.x=q.x*cos(a)-q.y*sin(a); p.y=dr+q.x*sin(a)+q.y*cos(a); } if(aJ.w>.5){ if(abs(aB)>.9){ float a=.75+.35*sin(aJ.x*.9)*sign(aB); vec2 q=vec2(p.x,p.y-.84); p.x=q.x*cos(a)-q.y*sin(a)-.12; p.y=.98+(q.x*sin(a)+q.y*cos(a))*.86; } else { float l=(p.y-.84); p.x+=l*.42-.12; p.y+=.12-l*.06; if(aB!=0.) p.x+=(1.38-p.y)*.62; } } p*=gr; p.y+=abs(cos(aJ.x))*.025*aJ.z;
        vec3 haut=mix(vec3(.62,.38,.26),vec3(.2,.1,.06),step(.85,hh(id+3.))), ob=mix(vec3(dot(pow(vec3(hh(id),hh(id+1.),hh(id+2.)),vec3(2.4)),vec3(.333))),pow(vec3(hh(id),hh(id+1.),hh(id+2.)),vec3(2.4)),.42)*.75+.025, ho=mix(vec3(.03,.045,.09),vec3(hh(id+5.)*.25+.02),step(.5,hh(id+4.))); vF=aT<.5?haut:aT<1.5?ob:aT<2.5?ho:aT<3.5?mix(vec3(.03,.018,.01),vec3(.3,.18,.07),hh(id+6.)*hh(id+8.)):vec3(.03);`} vec3 transformed=vec3(cw*p.x-sw*p.z,p.y,sw*p.x+cw*p.z)+aI.xyz; vW=transformed;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vF,vW; ${o2}`).replace(`#include <map_fragment>`,`diffuseColor.rgb=vF;`).replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*lampenlicht(vW,1.3);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>`raum`+e,t},x=n?600:1800;this.pm=new bs(y(function(){let e=[],t=[],n=[],r=[],i=[],a=(a,o,s=0,c=!0)=>{let l=e.length/3;a.forEach(([i,c,l,u,d],f)=>{let p=a[Math.max(0,f-1)],m=a[Math.min(a.length-1,f+1)],h=Math.max(.01,m[0]-p[0]),g=(p[3]+p[4]-(m[3]+m[4]))/2/h;for(let a=0;a<8;a++){let f=(a+.5)/8*6.28319,p=Math.cos(f),m=Math.sin(f),h=Math.hypot(p,m,g);e.push(c+p*u,i,l+m*d),t.push(p/h,g/h,m/h),n.push(o),r.push(s)}});for(let e=0;e<a.length-1;e++)for(let t=0;t<8;t++){let n=l+e*8,r=(t+1)%8;i.push(n+t,n+8+t,n+8+r,n+t,n+8+r,n+r)}if(c){let e=l+(a.length-1)*8;for(let t=1;t<7;t++)i.push(e,e+t+1,e+t)}};for(let e of[-1,1]){let t=e*.09,n=e*.225;a([[.07,-.01,t,.052,.05],[.28,-.02,t,.064,.058],[.48,.01,t,.066,.06],[.7,0,t,.088,.078],[.86,0,t*.85,.1,.085]],2,e),a([[0,.045,t,.125,.045],[.05,.04,t,.125,.048],[.1,-.005,t,.06,.045]],4,e),a([[.84,.03,n*1.05,.035,.034],[1.08,-.005,n*1.06,.045,.042],[1.3,0,n,.054,.048],[1.4,0,n*.9,.05,.045],[1.44,0,n*.75,.025,.03]],1,-e*.8),a([[.74,.05,n*1.03,.02,.016],[.8,.042,n*1.04,.036,.02],[.85,.03,n*1.05,.026,.024]],0,-e*.8)}a([[.8,0,0,.115,.165],[.95,0,0,.112,.16],[1.12,0,0,.108,.15],[1.28,.01,0,.122,.18],[1.38,0,0,.105,.185],[1.44,-.005,0,.075,.12],[1.47,0,0,.05,.055]],1),a([[1.43,0,0,.05,.05],[1.54,.008,0,.048,.047]],0),a([[1.5,.025,0,.045,.04],[1.55,.02,0,.082,.062],[1.62,.012,0,.098,.075],[1.7,.005,0,.092,.074],[1.75,0,0,.06,.05]],0),a([[1.55,-.05,0,.055,.066],[1.63,-.028,0,.086,.084],[1.69,-.008,0,.1,.086],[1.75,-.006,0,.085,.073],[1.785,-.01,0,.04,.035]],3);let o=new ip;for(let[i,a,s]of[[`position`,e,3],[`normal`,t,3],[`aT`,n,1],[`aB`,r,1]])o.setAttribute(i,new q(a,s));return o.setIndex(i),o}(),x,[[`aI`,4],[`aJ`,4]]),b(!1));let S=function(){let e=new o4,t=[24,26,28],n=[150,152,155],r=[255,255,255],i=(t,n,i,a=r,o=5)=>{let s=n.map((e,n)=>e-t[n]),c=Math.hypot(...s),l=s.map(e=>e/c),u=Math.abs(l[2])>.9?[0,1,0]:[0,0,1],d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],f=Math.hypot(...d);d=d.map(e=>e/f);let p=[l[1]*d[2]-l[2]*d[1],l[2]*d[0]-l[0]*d[2],l[0]*d[1]-l[1]*d[0]],m=(e,t)=>e.map((e,n)=>e+(d[n]*Math.cos(t)+p[n]*Math.sin(t))*i);for(let r=0;r<o;r++){let i=r/o*6.2832,s=(r+1)/o*6.2832,c=d.map((e,t)=>e*Math.cos((i+s)/2)+p[t]*Math.sin((i+s)/2));e.viereck(m(t,i),m(n,i),m(n,s),m(t,s),c,a,Z.LACK)}};for(let r of[-.52,.52]){let a=(e,t,n)=>[r+Math.cos(e)*t,.345+Math.sin(e)*t,n];for(let r=0;r<22;r++){let i=r/22*6.2832,o=(r+1)/22*6.2832,s=(i+o)/2,c=Math.cos(s),l=Math.sin(s);e.viereck(a(i,.345,-.013),a(o,.345,-.013),a(o,.345,.013),a(i,.345,.013),[c,l,0],t,Z.LACK);for(let r of[-1,1])e.viereck(a(i,.345,r*.013),a(o,.345,r*.013),a(o,.318,r*.017),a(i,.318,r*.017),[c*.3,l*.3,r*.95],t,Z.LACK),e.viereck(a(i,.318,r*.012),a(o,.318,r*.012),a(o,.303,r*.01),a(i,.303,r*.01),[0,0,r],n,Z.METALL);r>2&&r<13&&e.viereck(a(i,.37,-.03),a(o,.37,-.03),a(o,.37,.03),a(i,.37,.03),[c,l,0],t,Z.LACK)}for(let e=0;e<9;e++){let t=e/9*6.2832+.1;i([r,.345,.02*(e%2?1:-1)],a(t,.305,0),.0028,n,3)}i([r,.345,-.05],[r,.345,.05],.02,n,6)}let a=[-.52,.345],o=[-.08,.3],s=[-.2,.8],c=[.33,.82],l=[.52,.345],u=(e,t=0)=>[...e,t];i(u(o),u(s),.017),i(u([-.185,.76]),u(c),.018),i(u(o),u([.35,.76]),.021);for(let e of[-1,1])i(u(a,e*.05),u(o,e*.025),.01),i(u(a,e*.05),u([-.19,.74],e*.02),.009),i(u(l,e*.05),u([.375,.68],e*.035),.012,t),i(u([-.52,.345],e*.06),u([-.62,.76],e*.06),.006,t,4);i(u([.375,.68]),u([.315,.96]),.017,t),i(u(s),u([-.225,.91]),.013,n),e.quader([-.24,.915,0],[1,0,0],[0,0,1],.16,.14,.05,t,Z.LACK),e.quader([-.13,.925,0],[1,0,0],[0,0,1],.14,.05,.035,t,Z.LACK);for(let e of[-1,1])i([.31,.97,0],[.29,1,e*.2],.011,n),i([.29,1,e*.2],[.2,1,e*.28],.015,t);e.quader([-.5,.77,0],[1,0,0],[0,0,1],.36,.13,.015,t,Z.LACK),e.quader([.42,.8,0],[1,0,0],[0,0,1],.06,.07,.07,[235,235,225],Z.LACK),e.quader([-.7,.72,0],[1,0,0],[0,0,1],.02,.07,.05,[170,12,10],Z.LACK);for(let n=0;n<12;n++){let r=n/12*6.2832,i=(n+1)/12*6.2832;e.flaeche([[-.08,.3,.045],[-.08+Math.cos(r)*.09,.3+Math.sin(r)*.09,.045],[-.08+Math.cos(i)*.09,.3+Math.sin(i)*.09,.045]],[0,1,2],[0,0,1],t,Z.METALL,[[0,0],[1,0],[0,1]])}return i([-.08,.3,.07],[.06,.22,.08],.01,n,4),i([-.08,.3,-.07],[-.22,.38,-.08],.01,n,4),e.quader([.06,.2,.13],[1,0,0],[0,0,1],.09,.08,.02,t,Z.LACK),e.quader([-.22,.36,-.13],[1,0,0],[0,0,1],.09,.08,.02,t,Z.LACK),e}().geometrie(),C=new ip;C.index=S.index;for(let e in S.attributes)C.setAttribute(e,S.attributes[e]);this.rm=new bs(y(C,n?350:1e3,[[`aI`,4],[`aJ`,4]]),b(!0)),this.fm=new bs(y(function(){let e=[],t=[],n=[],r=[],i=[],a=(a,o,s=0,c=12,l=!0)=>{let u=e.length/3;a.forEach(([i,l,u,d,f,p=1],m)=>{let h=a[Math.max(0,m-1)],g=a[Math.min(a.length-1,m+1)],_=g[0]-h[0]||.01,v=(h[3]+h[4]-(g[3]+g[4]))/2/Math.abs(_);for(let a=0;a<c;a++){let m=(a+.5)/c*6.28319,h=Math.sign(Math.cos(m))*Math.abs(Math.cos(m))**p,g=Math.sign(Math.sin(m))*Math.abs(Math.sin(m))**p,_=Math.hypot(h/d,g/f),y=h/d/_,b=g/f/_,x=Math.hypot(1,v);e.push(l+h*d,i,u+g*f),t.push(y/x,v/x,b/x),n.push(o),r.push(s)}});for(let e=0;e<a.length-1;e++)for(let t=0;t<c;t++){let n=u+e*c,r=(t+1)%c;i.push(n+t,n+c+t,n+c+r,n+t,n+c+r,n+r)}if(l)for(let e of[0,a.length-1]){let t=u+e*c;for(let e=1;e<c-1;e++)i.push(t,t+e+1,t+e)}};for(let e of[-1,1]){let t=e*.085;a([[.08,-.012,t,.046,.044],[.14,-.014,t,.05,.047],[.28,-.024,t,.063,.056],[.38,-.018,t,.06,.054],[.46,0,t,.058,.055],[.52,.004,t,.063,.06],[.66,.004,t,.077,.07],[.8,0,t*.98,.09,.08],[.9,-.006,t*.8,.1,.085]],2,e),a([[0,.055,t*1.08,.132,.046,.8],[.022,.055,t*1.08,.136,.049,.8],[.05,.035,t*1.06,.112,.046,.85],[.075,.005,t*1.03,.078,.044],[.11,-.012,t,.052,.046]],4,e),a([[.86,.012,e*.262,.03,.023],[.96,.004,e*.252,.036,.032],[1.08,0,e*.238,.042,.038],[1.14,-.004,e*.232,.044,.04],[1.26,-.004,e*.212,.049,.042],[1.33,-.004,e*.195,.051,.044],[1.372,-.005,e*.168,.046,.044],[1.396,-.008,e*.135,.03,.03]],1,e*.75,10),a([[.7,.02,e*.262,.016,.01],[.735,.018,e*.264,.034,.014],[.79,.014,e*.264,.042,.018],[.83,.012,e*.263,.035,.018],[.87,.01,e*.261,.025,.02]],0,e*.75,8),a([[.745,.05,e*.25,.01,.01],[.79,.052,e*.25,.013,.012],[.83,.03,e*.255,.016,.014]],0,e*.75,6)}a([[.84,-.006,0,.105,.15,.9],[.92,-.008,0,.112,.162,.9],[1,-.002,0,.104,.148,.9],[1.1,.004,0,.1,.143,.9],[1.2,.01,0,.114,.165,.85],[1.3,.006,0,.116,.186,.85],[1.36,-.004,0,.106,.193,.9],[1.4,-.01,0,.088,.168],[1.43,-.013,0,.07,.115],[1.455,-.012,0,.06,.072],[1.468,-.01,0,.054,.057]],1,0,16),a([[1.42,-.012,0,.05,.052],[1.5,-.004,0,.046,.046],[1.56,.004,0,.047,.046]],0,0,10,!1),a([[1.505,.05,0,.022,.022],[1.52,.042,0,.045,.038],[1.555,.03,0,.066,.056],[1.6,.02,0,.08,.067],[1.65,.012,0,.09,.073],[1.7,.006,0,.09,.074],[1.745,0,0,.074,.062],[1.77,-.004,0,.04,.036]],0,0,14),a([[1.592,.098,0,.012,.014],[1.606,.106,0,.014,.015],[1.65,.094,0,.009,.009]],0,0,6);for(let e of[-1,1])a([[1.605,0,e*.072,.012,.009],[1.63,-.002,e*.078,.019,.01],[1.655,-.002,e*.076,.014,.008]],0,0,6);a([[1.545,-.052,0,.035,.05],[1.58,-.05,0,.052,.066],[1.63,-.036,0,.074,.077],[1.675,-.018,0,.092,.082],[1.715,-.006,0,.1,.082],[1.755,-.004,0,.088,.073],[1.785,-.008,0,.056,.05],[1.795,-.01,0,.02,.02]],3,0,14),a([[1.33,-.115,0,.02,.07],[1.4,-.105,0,.034,.088],[1.5,-.075,0,.052,.092],[1.6,-.048,0,.07,.094],[1.68,-.03,0,.084,.088],[1.74,-.02,0,.08,.078]],6,0,12),a([[1,-.17,0,.07,.13,.6],[1.05,-.18,0,.085,.145,.6],[1.25,-.178,0,.08,.14,.6],[1.37,-.15,0,.055,.115,.6],[1.4,-.14,0,.03,.08,.7]],5,0,12),a([[.5,0,0,.2,.235],[.6,0,0,.185,.222],[.75,0,0,.155,.198],[.9,0,0,.125,.172],[1,0,0,.108,.152]],7,0,20,!1);let o=new ip;for(let[i,a,s]of[[`position`,e,3],[`normal`,t,3],[`aT`,n,1],[`aB`,r,1]])o.setAttribute(i,new q(a,s));return o.setIndex(i),o}(),n?60:160,[[`aI`,4],[`aJ`,4]]),function(){let e=new _d({side:2});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uLampen:X.lampen,uNacht:X.nacht,uRausch:X.rausch}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP,vW,vNo; flat varying vec3 vI;
`+a8).replace(`#include <beginnormal_vertex>`,`vec3 fp=position,fn=normal; pose(fp,fn,aJ.y); vec3 objectNormal=platz(fn); vNo=objectNormal;`).replace(`#include <begin_vertex>`,`vec3 transformed=platz(fp)+aI.xyz; vW=transformed; vP=position; vI=vec3(aT,aB,aJ.y);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP,vW,vNo; flat varying vec3 vI; uniform sampler2D uRausch; float hh(float n){ return fract(sin(n*91.7)*4758.5); } ${o2}`).replace(`#include <map_fragment>`,`int t=int(vI.x+.5); float id=vI.z, h1=hh(id), h2=hh(id+1.), h3=hh(id+2.); bool frau=hh(id+9.)<.5, arm=vI.y!=0.&&abs(vI.y)<.9; vec3 p=vP;
    vec3 haut=mix(vec3(.6,.37,.26),vec3(.46,.26,.17),hh(id+3.)); if(hh(id+17.)>.87) haut=mix(vec3(.24,.12,.07),vec3(.1,.05,.03),hh(id+18.)); vec3 haar=mix(vec3(.02,.013,.009),vec3(.2,.11,.045),pow(hh(id+6.),2.)); if(hh(id+19.)>.86) haar=vec3(.24,.23,.215);
    vec3 of=h1<.16?vec3(.72,.71,.68):h1<.3?vec3(.022,.024,.028):h1<.42?vec3(.03,.05,.11):h1<.53?vec3(.2,.21,.22):h1<.62?vec3(.33,.04,.035):h1<.71?vec3(.12,.2,.33):h1<.79?vec3(.1,.14,.075):h1<.87?vec3(.5,.41,.27):h1<.93?vec3(.5,.24,.06):vec3(.42,.2,.24); of*=.8+.4*h2;
    vec3 ho=h3<.5?vec3(.045,.07,.13)*(.6+1.1*h2):h3<.72?vec3(.022):h3<.88?vec3(.3,.25,.17):vec3(.13,.135,.14); bool kurz=hh(id+4.)<.36, tshirt=hh(id+5.)<.62, rock=frau&&hh(id+13.)<.22;
    vec3 c=haut; float stoff=0.; if(t==1){ c=of; stoff=1.; if(arm&&tshirt&&p.y<1.2) { c=haut; stoff=0.; } else { if(hh(id+20.)<.16) c=mix(c,vec3(.7),step(.5,fract(p.y*16.))*step(p.y,1.4)); if(!arm&&!tshirt&&p.x>0.){ float o=abs(p.z)-.012-.1*smoothstep(1.2,1.42,p.y); c=mix(c,vec3(.6,.6,.58),step(o,0.)*step(hh(id+21.),.35)); } if(!arm&&p.y>(p.x>0.?1.405:1.45)+p.z*p.z*7.) c=haut; if(!arm&&p.y<.9) c*=.85; } }
    else if(t==2){ c=ho; stoff=1.; if((kurz&&p.y<.52)||rock){ c=haut; stoff=0.; if(p.y<.16) c=mix(vec3(.6),haut,step(.5,h2)); } else c*=1.+.35*smoothstep(.07,0.,abs(p.z*sign(vI.y)-.085))*step(h3,.5)*step(.2,p.y); }
    else if(t==3||t==6){ c=haar*(.75+.5*texture2D(uRausch,vec2(atan(p.z,p.x)*1.2,p.y*.6)).b); } else if(t==4){ c=h2<.4?vec3(.6):h2<.7?vec3(.03):vec3(.13,.07,.035); if(p.y<.024) c=h2<.7?vec3(.62):vec3(.02); } else if(t==5) c=mix(vec3(.03,.035,.045),vec3(.3,.07,.03),step(.7,h3)); else if(t==7){ c=mix(of,ho,.5)*1.2; stoff=1.; }
    if(t==0&&p.y>1.5){ float z=abs(p.z), nah=1.-smoothstep(6.,16.,distance(vW,cameraPosition)); if(p.x>.05){ float au=length(vec2(z-.031,(p.y-1.643)*1.7)); c=mix(c,vec3(.55),(1.-smoothstep(.0105,.0125,au))*nah); c=mix(c,vec3(.02),(1.-smoothstep(.0055,.007,length(vec2(z-.031,p.y-1.643))))*nah); c=mix(c,haar*.9,(1.-smoothstep(.003,.006,abs(p.y-1.668+z*.04)))*step(abs(z-.032),.02)*nah*.85); c=mix(c,vec3(.34,.12,.1),(1.-smoothstep(.004,.007,abs(p.y-1.562)))*(1.-smoothstep(.018,.024,z))*nah*.8); if(!frau&&hh(id+22.)<.3&&p.y<1.585) c=mix(c,haar,.75); if(hh(id+23.)<.2){ float br=abs(au-.026); c=mix(c,vec3(.015),(1.-smoothstep(.002,.004,br))*nah); } } c*=.86+.14*smoothstep(1.5,1.56,p.y); }
    if(stoff>.5){ vec4 r=texture2D(uRausch,vec2(p.z*1.3+p.x*.9+id*.13,p.y*.75)); c*=.72+.55*r.g; } c*=mix(.62,1.,smoothstep(.0,.055,arm||t!=2?1.:abs(p.z)))*(arm?.9:1.); diffuseColor.rgb=c;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(vNo,0.)).xyz);`).replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*lampenlicht(vW,1.3);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`figur2`,e}()),this.fm.customDepthMaterial=function(){let e=new vd({depthPacking:dt});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+a8).replace(`#include <begin_vertex>`,`vec3 fp=position,fn=normal; pose(fp,fn,aJ.y); vec3 transformed=platz(fp)+aI.xyz;`)},e.customProgramCacheKey=()=>`figurT1`,e}(),this.fm.castShadow=!0;for(let e of[this.pm,this.rm,this.fm])e.frustumCulled=!1,e.receiveShadow=!0,t.add(e);this.alt=new W(1e9,0,0)}*zaunbau(e){let t=new o4,n=(e,t)=>Y(e,t);for(let[r,i]of e.zaun)for(let e=0;e<i.length-1;e++){e%6==5&&(yield);let a=i[e],o=i[e+1],s=Math.hypot(o[0]-a[0],o[1]-a[1]);if(s<.3||s>300)continue;let c=Math.ceil(s/(r?5:3)),l=[(o[0]-a[0])/s,0,(o[1]-a[1])/s],u=[-l[2],0,l[0]];for(let e=0;e<c;e++){let i=(e+.5)/c,d=a[0]+(o[0]-a[0])*i,f=a[1]+(o[1]-a[1])*i,p=s/c,m=n(d,f)-.15;if(!((cb(d,f,void 0,void 0,1.5)??-99)>m+1)){if(r===0){let e=1.4+n8(a[0])*.3,n=n8(a[1]);t.quader([d,m,f],l,u,p+.05,.84,e-.1,[58+n*18,84+n*14,34],Z.LAUB,!1),t.quader([d,m+e-.1,f],l,u,p+.05,.66,.1,[58+n*18,84+n*14,34],Z.LAUB,!1)}else if(r===2)t.quader([d,m,f],l,u,p,.32,1.2,[92,84,70],Z.STEIN,!1);else{for(let e of[.35,1.1])t.quader([d,m+e,f],l,u,p,.04,.06,[44,48,48],Z.METALL,!1);t.quader([d-l[0]*p/2,m,f-l[2]*p/2],l,u,.06,.06,1.35,[44,48,48],Z.METALL,!1)}}}}yield,e.raeder=[];for(let[r,i,a]of e.punkte){let o=n8(i)*6.28,s=[Math.cos(o),0,Math.sin(o)],c=[-s[2],0,s[0]],l=n(i,a);if(r===0){let e=[58,34,18];for(let n=0;n<4;n++){let r=(n-1.5)*.112;t.quader([i+c[0]*r,l+.42,a+c[2]*r],s,c,1.75,.09,.035,e,Z.LACK)}for(let n=0;n<3;n++){let r=-.225-n*.022;t.quader([i+c[0]*r,l+.53+n*.125,a+c[2]*r],s,c,1.75,.03,.092,e,Z.LACK)}for(let e of[-.65,.65])t.quader([i+s[0]*e,l-.1,a+s[2]*e],s,c,.07,.4,.52,[36,38,40],Z.METALL,!1)}else for(let n=0;n<6;n++){let r=(n-2.5)*.75,u=i+c[0]*r,d=a+c[2]*r;{let e=[120,125,128];for(let n of[-.36,.36])t.quader([u+s[0]*n,l-.1,d+s[2]*n],s,c,.045,.045,.88,e,Z.METALL,!1);t.quader([u,l+.76,d],s,c,.765,.045,.045,e,Z.METALL),t.quader([u,l+.36,d],s,c,.72,.03,.03,e,Z.METALL)}n8(i+n)<.75&&e.raeder.push([u+c[0]*.12,l,d+c[2]*.12,o,i+n])}}if(!t.n)return null;let r=new bs(t.geometrie(),this.bauMat);return r.castShadow=r.receiveShadow=!0,this.szene.add(r),r}update(e){for(let t of this.k.values()){t.d=Math.hypot(Math.max(0,Math.abs(e.x-t.x)-r8/2),Math.max(0,Math.abs(e.z-t.z)-r8/2),Math.max(0,e.y-Y(t.x,t.z)-30));let n=t.d<this.RA*.6;n&&t.m===void 0&&!this.laeuft&&(this.laeuft=!0,my(this.zaunbau(t),e=>{t.m=e,this.laeuft=!1,this.alt.x=1e9})),t.m&&(t.m.visible=n)}if(this.alt.distanceTo(e)<12)return;this.alt.copy(e);for(let e of Object.values(this.am))e.n=0;this.fein.leer();let t=(o8(this)?45:85)**2,n=new cr,r=this.RA**2;for(let i of this.k.values())if(i.d<this.RA)for(let a of i.autos){let i=a.y??=Y(a[0],a[1]),o=a[0]-e.x,s=i-e.y,c=a[1]-e.z;if(o*o+s*s+c*c>r)continue;let l=this.am[a[3]];l.n>=l.max||(n.makeRotationY(a[2]).setPosition(a[0],i+.02,a[1]),o*o+s*s+c*c<t&&this.fein.dazu(a[3],n,...a[4],0,0,0,Math.abs(a[0]*7+a[1]*13|0)))||(l.setMatrixAt(l.n,n),l.lack.setXYZW(l.n++,...a[4],0))}for(let e of Object.values(this.am))e.count=e.n,e.visible=e.n>0,hy(e.instanceMatrix,e.n),hy(e.lack,e.n);this.fein.fertig(),this.steh=[];for(let t of this.k.values())if(t.raeder&&t.d<this.RP)for(let n of t.raeder)Math.hypot(n[0]-e.x,n[1]-e.y,n[2]-e.z)<this.RP*.8&&this.steh.push(n)}schritt(e,t,n,r){let i=this.kugel??=new oo,a=this.pm.geometry.attributes,o=this.rm.geometry.attributes,s=this.pm.geometry.maxN,c=this.rm.geometry.maxN,l=this.fm.geometry,u=l.attributes,d=(o8(this)?32:60)**2,f=0,p=0,m=0,h=this.RP;for(let e of this.steh||[]){if(p>=c)break;o.aI.setXYZW(p,e[0],e[1],e[2],e[3]),o.aJ.setXYZW(p++,0,e[4],0,0)}for(let g of this.k.values())if(g.d<h){for(let _ of g.wege)if(!(Math.hypot(_.x-t.x,_.z-t.z)>h+_.R)&&!(r&&Math.hypot(_.x-t.x,_.z-t.z)>_.R+40&&(i.center.set(_.x,_.y??=Y(_.x,_.z),_.z),i.radius=_.R+25,!r.intersectsSphere(i))))for(let r of _.leute){if(n>.5&&r.id%3)continue;if(f>=s)break;let i=_.L,g=r.steht?r.s0%i:(r.s0+e*r.v)%(2*i),v=1;g>i&&(g=2*i-g,v=-1);let y=r.j||1;for(y>=_.S.length&&(y=1);y>1&&_.S[y-1]>g;)y--;for(;y<_.S.length-1&&_.S[y]<g;)y++;r.j=y;let b=_.p[y-1],x=_.p[y],S=_.S[y]-_.S[y-1]||1,C=(g-_.S[y-1])/S,w=(x[0]-b[0])/S,T=(x[1]-b[1])/S,E=r.q+v*.35,D=b[0]+(x[0]-b[0])*C-T*E,O=b[1]+(x[1]-b[1])*C+w*E,k=D,A=O;if(this.weg){let e=this.weg,t=e.pos.dx,n=e.pos.dz,r=D-e.x,i=O-e.z,a=Math.sign(e.v||1),o=(r*t+i*n)*a,s=-r*n+i*t,c=e.hl+1+Math.abs(e.v)*.9,l=e.hb+1;if(o>-e.hl-2.5&&o<c+3&&Math.abs(s)<l){let r=Math.min(1,Math.min(o+e.hl+2.5,c+3-o)/2.5),i=(l-Math.abs(s))*Math.max(0,r)*(s<0?-1:1);k-=n*i,A+=t*i}}let j=Math.max(Y(k,A),cb(k,A,w,T)??-99);if(Math.hypot(k-t.x,j-t.y,A-t.z)>h)continue;let M=r.steht?r.id:Math.atan2(T*v,w*v),N=m<l.maxN&&(k-t.x)**2+(j-t.y)**2+(A-t.z)**2<d,P=N?u:a,F=N?m++:f++;P.aI.setXYZW(F,k,j+.03,A,M),P.aJ.setXYZW(F,r.rd?e*r.v*1.6:e*r.v*4.3+r.id,r.id%977,r.steht?0:+!r.rd,+!!r.rd),r.rd&&p<c&&(o.aI.setXYZW(p,k,j+.03,A,M),o.aJ.setXYZW(p++,0,r.id%977,0,0))}}if(this.ich){let e=this.ich,t=Math.min(m,l.maxN-1);u.aI.setXYZW(t,e.x,e.y+.02,e.z,e.yaw),u.aJ.setXYZW(t,e.ph,341,Math.min(1.5,e.v/1.5),0),m=t+1}for(let[e,t]of[[l,m],[this.pm.geometry,f],[this.rm.geometry,p]])e.instanceCount=t,hy(e.attributes.aI,t),hy(e.attributes.aJ,t);this.fm.visible=m>0,this.pm.visible=f>0,this.rm.visible=p>0}},c8=250,l8=36,u8=44,d8=.12,f8=.022,p8=(e,t)=>{let n=[];for(let t=0;t<e.length;t+=2)(!t||Math.hypot(e[t]-e[t-2],e[t+1]-e[t-1])>.02)&&n.push([e[t],e[t+1]]);for(let e=0;e<3&&n.length>2;e++){let r=[n[0]];for(let i=1;i<n.length;i++){let a=n[i-1],o=n[i],s=Math.hypot(o[0]-a[0],o[1]-a[1])||1,c=Math.min(.25,t/s/(1<<e)),l=e=>[a[0]+(o[0]-a[0])*e,a[1]+(o[1]-a[1])*e];i>1&&r.push(l(c)),i<n.length-1&&r.push(l(1-c))}r.push(n.at(-1)),n=r}return n.flat()},m8=class{constructor(e,t,n,r,i,a,o,s=!0){this.R=i,this.setze=o,this.k=new Map;for(let e of r){let t=Math.floor(e[0]/100)+`,`+Math.floor(e[1]/100);(this.k.get(t)||this.k.set(t,[]).get(t)).push(e)}this.m=new ic(t,n,a),this.m.count=0,this.m.frustumCulled=!1,this.m.castShadow=s,this.m.receiveShadow=!0,this.max=a,e.add(this.m),this.alt=new W(1e9,0,0),this.M=new cr}update(e){if(this.alt.distanceTo(e)<this.R*.07)return;this.alt.copy(e);let t=0,n=Math.ceil(this.R/100),r=Math.floor(e.x/100),i=Math.floor(e.z/100);if(e.y-Y(e.x,e.z,!0)<this.R)for(let a=-n;a<=n;a++)for(let o=-n;o<=n;o++)for(let n of this.k.get(r+a+`,`+(i+o))||[])t>=this.max||(n[0]-e.x)**2+(n[1]-e.z)**2>this.R**2||(this.setze(n,this.M,t),this.m.setMatrixAt(t++,this.M));this.m.count=t,this.m.visible=t>0,this.m.instanceMatrix.needsUpdate=!0,this.nach&&this.nach()}},h8=(e=.1)=>(t,n)=>{n.makeRotationY(-t[2]||0).setPosition(t[0],(t.y??=cb(t[0],t[1],void 0,void 0,1)??Y(t[0],t[1],!0))+e,t[1])},g8=e=>{let t=new o4,n=Q(e===1?`9a9fa1`:`53595c`),r=Q(`efe9d6`);if(e===3)return ib(t,0,0,0),t.geometrie();if(e===2)return t.dreh(0,0,[[.06,-.4],[.055,3.7]],8,n,Z.LACK),t.dreh(0,0,[[.1,3.7],[.13,4.15]],10,r,Z.LEUCHTE),t.dreh(0,0,[[.24,4.15],[.24,4.2],[0,4.3]],12,n,Z.LACK),t.geometrie();let i=e?8.4:5.2,a=e?1.5:.45;return t.dreh(0,0,[[e?.1:.07,-.4],[e?.1:.07,1.2],[e?.06:.045,i],[0,i]],10,n,Z.LACK),t.quader([a/2,i-.1,0],[1,0,0],[0,0,1],a,.06,.06,n,Z.LACK),t.quader([a+.28,i-.12,0],[1,0,0],[0,0,1],.66,.27,.1,n,Z.LACK),t.quader([a+.3,i-.135,0],[1,0,0],[0,0,1],.5,.2,.02,r,Z.LEUCHTE),t.geometrie()},_8=()=>{let e=new o4,t=Q(`4a5256`),n=[0,0,1],r=[1,0,0];for(let i of[-2,0,2])e.quader([-.65,-.2,i],n,r,.08,.08,2.6,t,Z.METALL);for(let i of[-2,2])e.quader([.55,-.2,i],n,r,.08,.08,2.6,t,Z.METALL);e.quader([-.05,2.36,0],n,r,4.3,1.6,.1,t,Z.METALL);for(let t of[-1,1])e.quader([-.65,.25,t],n,r,1.86,.015,1.95,Q(`9fb0b5`),Z.GLAS);e.quader([-.05,.25,-2],r,n,1.1,.015,1.95,Q(`9fb0b5`),Z.GLAS),e.quader([-.05,.25,2],r,n,1.1,.1,1.95,Q(`d8d4c6`),Z.LEUCHTE),e.quader([-.35,.42,-.3],n,r,2.8,.38,.06,Q(`8a6a45`),Z.LACK);for(let i of[-1.4,.8])e.quader([-.35,0,i],n,r,.06,.3,.42,t,Z.METALL);return e.geometrie()},v8=e=>{let t=new o4;if(e){let e=Q(`8d9493`);for(let n of[-.13,.13])t.quader([0,-.5,n],[1,0,0],[0,0,1],.1,.05,8.6,e,Z.METALL);for(let n=.3;n<7.8;n+=.55)t.quader([0,n,0],[1,0,0],[0,0,1],.04,.26,.04,e,Z.METALL,!1)}else t.dreh(0,0,[[.15,-.4],[.15,.3],[.12,.35],[.09,7.6],[0,7.65]],10,Q(`a3b3a8`),Z.LACK);return t.geometrie()},y8=e=>{let t=new o4,n=Q(`6f7675`),r=e?6.6:6.3;return t.quader([.5,r,0],[1,0,0],[0,0,1],1,.05,.05,n,Z.METALL),t.viereck([0,r+1.1,-.012],[1,r+.05,-.012],[1,r+.05,.012],[0,r+1.1,.012],[0,1,0],n,Z.METALL),t.geometrie()},b8=[.66,0,.95,.72,.82,.6,.46,.8],x8=[5,10,20,30,40,50,60,70,80,100,120],S8=class{constructor(e,t){let n=new DataView(e).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n)));Object.assign(this,r),this.A=new Int16Array(e,4+n),this.mobil=t,this.R=t?170:330,this.kach=new Map,this.zus=new Map,this.roh=new Map}lies(e,t){let n=t*l8+e,r=this.kopf[n];if(!(r>=0))return null;let i=this.roh.get(n);if(i)return i;let a=this.A,o=wv+e*c8,s=ty+t*c8,c=r+4,l=()=>{let e=a[c++],t=new Float32Array(e*2);for(let n=0;n<e*2;n+=2)t[n]=o+a[c++]/100,t[n+1]=s+a[c++]/100;return t},u=(e,t)=>Array.from({length:e},t);return i={geh:u(a[r],()=>u(a[c++],l)),zwi:u(a[r+1],l),bord:u(a[r+2],()=>[a[c++],l()]),mark:u(a[r+3],()=>[a[c++],a[c++]/100,l()])},this.roh.set(n,i),this.roh.size>80&&this.roh.delete(this.roh.keys().next().value),i}start(e,t,n){this.szene=e,this.mat=nb(),this.mat.polygonOffsetFactor=-1.5,this.mat.polygonOffsetUnits=-4,this.draht=new dc({color:1776927,transparent:!0,opacity:.5});let r=this.mobil,i=r?260:520;this.streu=[0,1,2,3].map(n=>new m8(e,g8(n),t,this.lat.filter(e=>e[3]===n),i,r?250:900,h8()));for(let n of[0,1]){let r=this.mast.filter(e=>e[4]===n);this.streu.push(new m8(e,v8(n),t,r,i,400,h8(0)),new m8(e,y8(n),t,r,i,400,(e,t)=>{h8(0)(e,t),t.scale(C8.set(e[3],1,1))}))}this.streu.push(new m8(e,_8(),t,this.halt,i,60,h8()));{let n=new o4;n.dreh(0,0,[[.17,.25],[.2,.85],[.21,.88],[0,.92]],10,Q(`4d5a52`),Z.LACK),n.dreh(0,0,[[.03,-.2],[.03,.3]],6,Q(`4d5a52`),Z.LACK),this.streu.push(new m8(e,n.geometrie(),t,this.korbe,i*.5,200,h8()))}let a=this.schild.filter(e=>e[0]<8).map(([e,t,n,r])=>[t,n,r,e]),o=this.schild.filter(e=>e[0]===9).map(([,e,t,n,r])=>[e,t,n,Math.max(0,x8.indexOf(r))]),s=this.schild.filter(e=>e[0]===8).map(([,e,t,n,r],i)=>[e,t,n,r,i%2]);{let n=new o4;n.dreh(0,0,[[.03,-.3],[.03,2.95],[0,2.96]],8,Q(`8b8f90`),Z.METALL),this.streu.push(new m8(e,n.geometrie(),t,[...a,...o,...s.filter(e=>!e[4])],i*.6,700,h8()))}let c=(t,n,r,a,o)=>{let s=new ad(1,1).rotateY(-Math.PI/2),c=new Cs(new Float32Array(1600),4);s.setAttribute(`aU`,c);let l=new m8(e,s,function(e,t){let n=new _d({map:e,side:2,alphaTest:.5});return n.onBeforeCompile=e=>{Object.assign(e.uniforms,{uLampen:X.lampen,uNacht:X.nacht}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aU; varying vec4 vU; varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vU=aU; vW=(instanceMatrix*vec4(position,1.)).xyz;`).replace(`#include <uv_vertex>`,`vMapUv=uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vU; varying vec3 vW; ${o2}`).replace(`#include <map_fragment>`,`vec2 q=vMapUv; if(!gl_FrontFacing) q.x=1.-q.x; vec4 tx=texture2D(map,vU.xy+q*vU.zw); diffuseColor=tx; ${t?``:`if(!gl_FrontFacing) diffuseColor.rgb=vec3(.3,.31,.32);`}`).replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*lampenlicht(vW,1.2);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`tafel`+!!t,n}(n,r),t,i*.6,400,(e,t,n)=>{o(e,t),c.setXYZW(n,...a(e))},!1);l.nach=()=>{c.needsUpdate=!0},this.streu.push(l)},l=(e,t,n,r,i,a)=>{t.makeRotationY(-e[2]).setPosition(e[0]-Math.cos(e[2])*a,(e.y??=Y(e[0],e[1],!0))+.1+n,e[1]-Math.sin(e[2])*a),t.scale(C8.set(1,i,r))},u=function(){let e=document.createElement(`canvas`);e.width=2048,e.height=256;let t=e.getContext(`2d`),n=`#f4f4f0`,r=`#15549a`,i=e=>t.setTransform(1,0,0,1,128+e*256,128),a=(e,n)=>{t.fillStyle=n,t.beginPath(),t.arc(0,0,e,0,7),t.fill()},o=(e,n)=>{t.fillStyle=n,t.beginPath(),e.forEach((e,n)=>n?t.lineTo(...e):t.moveTo(...e)),t.closePath(),t.fill()},s=(e,n,r,i)=>{t.fillStyle=i,t.font=`bold ${n}px "Atkinson Hyperlegible",sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,0,r)};i(0),t.rotate(Math.PI/4);for(let[e,r]of[[86,`#222`],[83,n],[56,`#e9b21a`]])t.fillStyle=r,t.beginPath(),t.roundRect(-e,-e,2*e,2*e,10),t.fill();i(1),a(124,n),a(118,r),i(2),o([[-124,-100],[124,-100],[0,114]],`#c0201c`),o([[-78,-74],[78,-74],[0,62]],n),i(3),t.fillStyle=n,t.fillRect(-124,-124,248,248),t.fillStyle=r,t.fillRect(-118,-118,236,236),o([[0,-92],[98,78],[-98,78]],n),t.strokeStyle=`#111`,t.lineWidth=13,t.lineCap=`round`,t.beginPath(),t.moveTo(2,-18),t.lineTo(0,22),t.lineTo(-20,56),t.moveTo(0,22),t.lineTo(20,56),t.moveTo(-20,12),t.lineTo(2,-10),t.lineTo(22,10),t.stroke(),t.fillStyle=`#111`,t.beginPath(),t.arc(3,-38,11,0,7),t.fill(),i(4),t.fillStyle=n,t.fillRect(-126,-48,252,96),t.fillStyle=r,t.fillRect(-122,-44,244,88),o([[-112,-22],[52,-22],[52,-38],[114,0],[52,38],[52,22],[-112,22]],n),s(`Einbahnstraße`,24,1,r),i(5),a(124,n),a(119,`#c0201c`),t.fillStyle=n,t.fillRect(-84,-22,168,44),i(6),a(124,`#1c7a3c`),a(108,`#f0c419`),s(`H`,170,10,`#1c7a3c`),i(7);{let e=e=>Array.from({length:8},(t,n)=>[Math.cos((n+.5)*Math.PI/4)*e,Math.sin((n+.5)*Math.PI/4)*e]);o(e(127),n),o(e(119),`#c0201c`),s(`STOP`,82,4,n)}let c=new Tc(e);return c.colorSpace=ft,c.anisotropy=8,c}(),d=e=>[e[3]/8,0,1/8,1];c(a.filter(e=>e[3]!==6),u,!1,d,(e,t)=>l(e,t,2.55,b8[e[3]],b8[e[3]],.045)),c(a.filter(e=>e[3]===6),u,!0,d,(e,t)=>l(e,t,2.65,b8[6],b8[6],.04)),c(o,function(){let e=document.createElement(`canvas`);e.width=2048,e.height=128;let t=e.getContext(`2d`);x8.forEach((e,n)=>{let r=n*128+64;for(let[e,n]of[[63,`#f4f4f0`],[61,`#c0201c`],[47,`#f4f4f0`]])t.fillStyle=n,t.beginPath(),t.arc(r,64,e,0,7),t.fill();t.fillStyle=`#111`,t.font=`bold ${e>99?46:62}px "Atkinson Hyperlegible",sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,r,68)});let n=new Tc(e);return n.colorSpace=ft,n.anisotropy=8,n}(),!1,e=>[e[3]/16,0,1/16,1],(e,t)=>l(e,t,2.55,.6,.6,.045)),c(s,function(e,t){let n=t?1024:2048,r=document.createElement(`canvas`);r.width=r.height=n;let i=n/2048,a=r.getContext(`2d`);a.scale(i,i),a.textAlign=`center`,a.textBaseline=`middle`,e.forEach((e,t)=>{let n=t%10*204.8+102.4,r=(Math.floor(t/10)+.5)*26.94736842105263,i=18;a.font=`bold ${i}px "Atkinson Hyperlegible",sans-serif`;let o=a.measureText(e).width;o>182&&(i*=182/o,o=182,a.font=`bold ${i}px "Atkinson Hyperlegible",sans-serif`),a.fillStyle=`#f4f4f0`,a.fillRect(n-o/2-10,r-12.4,o+20,24.8),a.fillStyle=`#1c4f8f`,a.fillRect(n-o/2-8.6,r-11,o+17.2,22),a.fillStyle=`#f7f7f3`,a.fillText(e,n,r+1.3)});let o=new Tc(r);return o.colorSpace=ft,o.anisotropy=8,o}(this.namen,r),!0,e=>[e[3]%10/10,1-(Math.floor(e[3]/10)+1)/76,.1,1/76],(e,t)=>l(e,t,e[4]?2.62:2.84,1.5,.197,.035));for(let e of n.lampen){if(e.l<6)continue;let t=(t,n)=>{let r=e.s.length-2;for(;r>0&&e.s[r]>t;)r--;let i=e.p[r],a=e.p[r+1],o=(t-e.s[r])/(e.s[r+1]-e.s[r]),s=e.de[0],c=e.de[1];return[i[0]+(a[0]-i[0])*o-c*n,i[1]+(a[1]-i[1])*o+s*n]},n=e.spuren.length>1?(e.spuren[1]-e.spuren[0])/2:Math.max(1.3,Math.min(1.9,e.spuren[0]||1.7)),r=e.spuren[0]-n+.12,i=e.spuren.at(-1)+n-.15,a=t(e.l-1,r),o=t(e.l-1,i);if(a[1]<-362&&a[1]>-666&&a[0]>518&&a[0]<574)continue;let s=Math.floor((a[1]-ty)/c8)*l8+Math.floor((a[0]-wv)/c8);(this.zus.get(s)||this.zus.set(s,[]).get(s)).push([1,.5,[...a,...o]])}for(let e of n.S.K)if(e.turn&&!e.t)for(let t of[7,30,55]){if(e.l<t+7)break;e.spuren.forEach((n,r)=>{let i=e.turn[r];if(!i)return;let[a,o,s,c]=w8(e,e.l-t,n);if(cb(a,o)!==void 0)return;let l=Math.floor((o-ty)/c8)*l8+Math.floor((a-wv)/c8);(this.zus.get(l)||this.zus.set(l,[]).get(l)).push([10,i,[a-s*4.6,o-c*4.6,a,o]])})}dy((e,t)=>{let n=this.kach.get(Math.floor((t-ty)/c8)*l8+Math.floor((e-wv)/c8));return n?.hoch&&n.hoch[((t- -4500)%c8*2|0)*500+((e- -4e3)%c8*2|0)]?d8:0})}*bau(e,t){let n=this.lies(e,t),r=t*l8+e,i=new rb,a=wv+e*c8,o=ty+t*c8,s=(e,t)=>Y(e,t,!0),c=[],l=(e,t,n,r,a,o,c,l,u)=>(i.p.push(e,s(e,n)+t,n),i.n.push(r,a,o),i.k.push(c,l,u),i.p.length/3-1),u=new Map;for(let[,e]of n.bord)for(let t=2;t<e.length;t+=2){if(Math.hypot(e[t]-e[t-2],e[t+1]-e[t-1])<.8)continue;let n=Math.atan2(e[t+1]-e[t-1],e[t]-e[t-2]),r=Math.floor(e[t]/10)+`,`+Math.floor(e[t+1]/10);u.has(r)||u.set(r,n)}let d=(e,t)=>{let n=Math.floor(e/10),r=Math.floor(t/10);for(let[e,t]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let i=u.get(n+e+`,`+(r+t));if(i!==void 0)return i}return 0},f=(e,t,n,r)=>{let i=[];for(let a=0;a<e.length;a++){let o=e[a],s=e[(a+1)%e.length],c=t*o[0]+n*o[1]-r,l=t*s[0]+n*s[1]-r;if(c<=0&&i.push(o),c<0&&l>0||c>0&&l<0){let e=c/(c-l);i.push([o[0]+(s[0]-o[0])*e,o[1]+(s[1]-o[1])*e])}}return i},p=(e,t)=>{let n=Math.floor(Math.min(...e.map(e=>e[0]))/5),r=Math.ceil(Math.max(...e.map(e=>e[0]))/5),s=Math.floor(Math.min(...e.map(e=>e[1]))/5),c=Math.ceil(Math.max(...e.map(e=>e[1]))/5);for(let u=n;u<r;u++){let n=f(f(e,-1,0,-u*5),1,0,u*5+5);if(!(n.length<3))for(let e=s;e<c;e++){let r=f(f(n,0,-1,-e*5),0,1,e*5+5);if(r.length<3)continue;let s=d((u+.5)*5,(e+.5)*5),c=Math.cos(s),p=Math.sin(s),m=(u+e+1)*5;for(let e of[f(r,1,1,m),f(r,-1,-1,-m)]){if(e.length<3)continue;let n=e.map(([e,n])=>{let r=e-a,i=n-o;return l(e,t,n,0,1,0,2,400-r*p+i*c,400+r*c+i*p)});for(let e=2;e<n.length;e++)i.i.push(n[0],n[e],n[e-1])}}}};yield;for(let e of n.geh){yield;let t=e.map(e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(new U(e[n],e[n+1]));return t}),n=t.flat(),r=nd.triangulateShape(t[0],t.slice(1)),s=0;for(let e of r)++s%25==0&&(yield),p(e.map(e=>[n[e].x,n[e].y]),d8);for(let e of t)for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length],s=(e,t)=>Math.abs(n[e]-t)<.03&&Math.abs(r[e]-t)<.03;if(s(`x`,a)||s(`x`,a+c8)||s(`y`,o)||s(`y`,o+c8))continue;let c=n.distanceTo(r),u=Math.max(1,Math.ceil(c/5)),d=(r.y-n.y)/(c||1),f=-(r.x-n.x)/(c||1);for(let e=0;e<u;e++){let t=[e/u,(e+1)/u].map(e=>[n.x+(r.x-n.x)*e,n.y+(r.y-n.y)*e]),a=[l(t[0][0],d8,t[0][1],d,.2,f,3,.2,.2),l(t[1][0],d8,t[1][1],d,.2,f,3,.2,.3),l(t[1][0],-.1,t[1][1],d,.2,f,3,.2,.3),l(t[0][0],-.1,t[0][1],d,.2,f,3,.2,.2)];i.i.push(a[0],a[1],a[2],a[0],a[2],a[3])}}}for(let[e,t]of n.bord){yield;let n=0,r=null,a=t.length/2;for(let o=0;o<a;o++){let s=Math.max(0,o-1),c=Math.min(a-1,o+1),u=t[c*2]-t[s*2],d=t[c*2+1]-t[s*2+1],f=Math.hypot(u,d)||1;u/=f,d/=f;let p=d,m=-u,h=t[o*2],g=t[o*2+1];o&&(n+=Math.hypot(h-t[o*2-2],g-t[o*2-1]));let _=(e,t,r,i,a)=>l(h+p*e,t,g+m*e,r?-p:0,r?.15:1,r?-m:0,i,a,n),v=[_(-.32,.014,0,4,0),_(-.02,.014,0,4,.3),_(-.02,.01,1,3,1),_(-.005,.114,1,3,.8),_(-.005,.114,0,3,.3),_(.015,.126,0,3,.2),_(.13,.126,0,3,0)];if(e===1?v.push(_(.13,.124,0,2,.15),_(.52,.124,0,2,.54)):v.push(_(.13,.126,0,3,.2),_(.14,-.05,0,3,.2)),r)for(let e of[0,2,4,5,7])i.i.push(r[e],r[e+1],v[e],v[e],r[e+1],v[e+1]);r=v}}let m=e=>{let t=[],n=[0];for(let r=0;r<e.length;r+=2)t.push([e[r],e[r+1]]),r&&n.push(n.at(-1)+Math.hypot(e[r]-e[r-2],e[r+1]-e[r-1]));return[t,n]},h=(e,t,n,r)=>{let i=[],a=n=>{let r=1;for(;r<e.length-1&&t[r]<n;)r++;let i=(n-t[r-1])/(t[r]-t[r-1]||1);return[e[r-1][0]+(e[r][0]-e[r-1][0])*i,e[r-1][1]+(e[r][1]-e[r-1][1])*i]};return i.push(a(n)),t.forEach((t,a)=>{t>n+.05&&t<r-.05&&i.push(e[a])}),i.push(a(r)),i},g={2:[3,6],3:[6,12],4:[1,1],5:[.5,.25],6:[.4,.3]},_=(e,t,n)=>{let r=e.map((t,n)=>{let r=e[Math.max(0,n-1)],i=e[Math.min(e.length-1,n+1)],a=Math.hypot(i[0]-r[0],i[1]-r[1])||1;return[t,-(i[1]-r[1])/a,(i[0]-r[0])/a]}),a=e=>r.map(([t,n,r])=>[t[0]+n*e,t[1]+r*e]);n&&i.zug(11,e,2.5,.05);for(let e of[-1,1]){let o=e*(t/2+.035);if(!n)i.zug(8,a(e*t/2),.2,.016),i.zug(7,a(o),.06,.024),i.zug(7,a(e*(t/2-.053)),.025,.024);else{i.zug(7,a(o),.07,.2);for(let e of[-1,1]){let t=null;a(o+e*.035).forEach((n,a)=>{let o=r[a],s=[l(n[0],.2,n[1],o[1]*e,.3,o[2]*e,8,0,0),l(n[0],.02,n[1],o[1]*e,.3,o[2]*e,8,0,0)];t&&i.i.push(t[0],t[1],s[0],s[0],t[1],s[1]),t=s})}}}let o=n?5.9:5.5,u=e.map(e=>{let t=0;for(let n=-20;n<=20;n+=10)for(let r=-20;r<=20;r+=10)t+=s(e[0]+n,e[1]+r);return Math.max(s(...e)-.25,Math.min(s(...e)+.5,t/25))+o});for(let t=1;t<e.length;t++){let[r,i]=[e[t-1],e[t]];c.push(r[0],u[t-1],r[1],i[0],u[t],i[1]),n&&c.push(r[0],u[t-1]+1.1,r[1],i[0],u[t]+1.1,i[1])}};for(let[e,t,a]of[...n.mark,...this.zus.get(r)||[]]){yield;let[n,r]=m(e<5||e===7||e===8?p8(a,e>5?5:2):a),o=r.at(-1);if(!(o<.1)){if(e===1)i.zug(5,n,t,f8);else if(g[e]){let[a,s]=g[e];for(let e=0;e<o-.1;e+=a+s)i.zug(5,h(n,r,e,Math.min(o,e+a)),t,f8)}else if(e===7||e===8)_(n,e===7?1:1.435,e===8);else if(e===9){let e=[(n[1][0]-n[0][0])/o,(n[1][1]-n[0][1])/o];for(let t=.1;t<o-.4;t+=1){let r=[n[0][0]+e[0]*(t+.25),n[0][1]+e[1]*(t+.25)];i.zug(5,[[r[0]-e[1]*2,r[1]+e[0]*2],r,[r[0]+e[1]*2,r[1]-e[0]*2]],.5,f8)}}else if(e===10){let e=[(n[1][0]-n[0][0])/o,(n[1][1]-n[0][1])/o],r=(t,r)=>[n[0][0]+e[0]*t-e[1]*r,n[0][1]+e[1]*t+e[0]*r],a=e=>{let t=i.p.length/3;for(let t of e){let e=r(...t);l(e[0],f8,e[1],0,1,0,5,.5,t[0])}i.i.push(t,t+1,t+2,t,t+2,t+1)};i.zug(5,[r(0,0),r(t&1?3.1:2.1,0)],.15,f8),t&1&&a([[3,-.36],[3,.36],[4.6,0]]);for(let[e,n]of[[2,-1],[4,1]])if(t&e){let e=t&1?.9:1.9;i.zug(5,[r(e,0),r(e+.55,n*.16),r(e+.8,n*.5),r(e+.85,n*.62)],.15,f8),a([[e+.35,n*.58],[e+1.35,n*.58],[e+.85,n*1.25]])}t&8&&(i.zug(5,[r(2,0),r(2.4,-.25),r(2.2,-.6),r(1.5,-.65)],.15,f8),a([[1.6,-.95],[1.6,-.35],[.7,-.65]]))}}}yield;let v={id:r,x:a+c8/2,z:o+c8/2};if(i.i.length&&(v.m=i.mesh(this.mat),this.szene.add(v.m),yield),c.length){let e=new _o;e.setAttribute(`position`,new q(c,3)),v.d=new Cc(e,this.draht),this.szene.add(v.d)}if(n.geh.length){let e=(this.cv??=new OffscreenCanvas(500,500)).getContext(`2d`,{willReadFrequently:!0});e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,500,500),e.setTransform(2,0,0,2,-a*2,-o*2),e.fillStyle=`#fff`;for(let t of n.geh){e.beginPath();for(let n of t){for(let t=0;t<n.length;t+=2)t?e.lineTo(n[t],n[t+1]):e.moveTo(n[t],n[t+1]);e.closePath()}e.fill(`evenodd`)}let t=e.getImageData(0,0,500,500).data;v.hoch=new Uint8Array(25e4);for(let e=0;e<25e4;e++)v.hoch[e]=+(t[e*4+3]>127)}return v}update(e){let t=e.y-Y(e.x,e.z,!0),n=this.R,r=null,i=n;if(t<n){let a=Math.floor((e.x-wv)/c8),o=Math.floor((e.z-ty)/c8),s=Math.ceil(n/c8);for(let n=a-s;n<=a+s;n++)for(let a=o-s;a<=o+s;a++){if(n<0||a<0||n>=l8||a>=u8||!(this.kopf[a*l8+n]>=0)||this.kach.has(a*l8+n))continue;let o=this.weit(wv+n*c8+c8/2,ty+a*c8+c8/2,e,t);o<i&&(i=o,r=[n,a])}}r&&!this.laeuft&&(this.laeuft=!0,my(this.bau(...r),e=>{this.laeuft=!1,this.kach.set(e.id,e)}));for(let[r,i]of this.kach){let a=this.weit(i.x,i.z,e,t),o=a<n*1.05;for(let e of[i.m,i.d])e&&(e.visible=o);if(a>n*1.6){for(let e of[i.m,i.d])e&&(this.szene.remove(e),e.geometry.dispose());this.kach.delete(r)}}for(let t of this.streu)t.update(e)}weit(e,t,n,r){return Math.hypot(Math.max(0,Math.abs(n.x-e)-c8/2),Math.max(0,Math.abs(n.z-t)-c8/2),Math.max(0,r))}},C8=new W,w8=(e,t,n)=>{let r=e.s.length-2;for(;r>0&&e.s[r]>t;)r--;let i=e.p[r],a=e.p[r+1],o=e.s[r+1]-e.s[r],s=(t-e.s[r])/o,c=(a[0]-i[0])/o,l=(a[1]-i[1])/o;return[i[0]+(a[0]-i[0])*s-l*n,i[1]+(a[1]-i[1])*s+c*n,c,l]};function T8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new _o;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=E8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=E8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function E8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?_:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new eo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var ex=class{constructor(e){this.typ=e,this.p=[],this.n=[],this.t=[],this.i=[]}punkt(e,t,n){return this.p.push(...e),this.n.push(...t),this.t.push(this.typ,n),this.p.length/3-1}kasten(e,t=0){let n=e.map(([e,t,n,r,i])=>{let a=[],o=Math.min(.12,(r-n)*.3),s=Math.min(i,(r-n)*.45,t*.8);a.push([e,n,0],[e,n,t-o]);for(let r=1;r<=3;r++){let i=r/3*1.5708;a.push([e,n+o-Math.cos(i)*o,t-o+Math.sin(i)*o])}for(let i=1;i<5;i++)a.push([e,n+o+(r-s-n-o)*i/5,t]);for(let n=0;n<=6;n++){let i=n/6*1.5708;a.push([e,r-s+Math.sin(i)*s,t-s+Math.cos(i)*s])}return a.push([e,r+.02,0]),[...a,...a.slice(1,-1).reverse().map(e=>[e[0],e[1],-e[2]])]}),r=n[0].length,i=n.length,a=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=[];for(let s=0;s<i;s++)for(let c=0;c<r;c++){let l=a(n[Math.min(i-1,s+1)][c],n[Math.max(0,s-1)][c]),u=a(n[s][(c+1)%r],n[s][(c+r-1)%r]),d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],f=n[s][c],p=(e[s][2]+e[s][3])/2,m=Math.hypot(...d)||1;d[1]*(f[1]-p)+d[2]*f[2]<0&&(m=-m),o.push(this.punkt(f,d.map(e=>e/m),t))}let s=o[0];for(let e=1;e<i;e++)for(let t=0;t<r;t++){let n=(t+1)%r,i=s+(e-1)*r,a=s+e*r;this.i.push(i+t,a+t,i+n,i+n,a+t,a+n)}for(let a of[0,i-1]){let i=this.punkt([e[a][0],(e[a][2]+e[a][3])/2,0],[a?1:-1,0,0],t),o=n[a].map(e=>this.punkt(e,[a?1:-1,0,0],t));for(let e=0;e<r;e++)this.i.push(i,o[e],o[(e+1)%r])}return this}box(e,t,n,r,i,a,o){for(let[s,c]of[[[1,0,0],[[t,n,i],[t,n,a],[t,r,a],[t,r,i]]],[[-1,0,0],[[e,n,i],[e,n,a],[e,r,a],[e,r,i]]],[[0,1,0],[[e,r,i],[t,r,i],[t,r,a],[e,r,a]]],[[0,-1,0],[[e,n,i],[t,n,i],[t,n,a],[e,n,a]]],[[0,0,1],[[e,n,a],[t,n,a],[t,r,a],[e,r,a]]],[[0,0,-1],[[e,n,i],[t,n,i],[t,r,i],[e,r,i]]]]){let e=c.map(e=>this.punkt(e,s,o));this.i.push(e[0],e[1],e[2],e[0],e[2],e[3])}return this}stab(e,t,n,r){let i=t.map((t,n)=>t-e[n]),a=Math.hypot(...i),o=i.map(e=>e/a),s=Math.abs(o[1])>.9?[1,0,0]:[0,1,0],c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],l=Math.hypot(...c);c=c.map(e=>e/l);let u=[o[1]*c[2]-o[2]*c[1],o[2]*c[0]-o[0]*c[2],o[0]*c[1]-o[1]*c[0]],d=null;for(let i=0;i<=5;i++){let a=i/5*6.2832,o=c.map((e,t)=>e*Math.cos(a)+u[t]*Math.sin(a)),s=[e,t].map(e=>this.punkt(e.map((e,t)=>e+o[t]*n),o,r));d&&this.i.push(d[0],d[1],s[0],s[0],d[1],s[1]),d=s}}rad(e,t,n,r=.28){let i=Math.sign(t),a=[[n*.55,-r,2],[n*.95,-r,2],[n,-r+.04,2],[n,-.04,2],[n*.94,0,2],[n*.66,0,2],[n*.6,-.03,3],[n*.42,-.09,3],[n*.2,-.02,3],[0,-.02,3]],o=null;a.forEach(([r,s,c],l)=>{let u=a[Math.max(0,l-1)],d=a[Math.min(a.length-1,l+1)],f=d[0]-u[0],p=d[1]-u[1],m=Math.hypot(f,p)||1,h=[];for(let a=0;a<=20;a++){let l=a/20*6.2832;h.push(this.punkt([e+Math.cos(l)*r,n+Math.sin(l)*r,t+i*s],[Math.cos(l)*p/m,Math.sin(l)*p/m,-i*f/m],c)),o&&a&&this.i.push(o[a-1],o[a],h[a],o[a-1],h[a],h[a-1])}o=h})}geo(){let e=new _o;return e.setAttribute(`position`,new q(this.p,3)),e.setAttribute(`normal`,new q(this.n,3)),e.setAttribute(`aTeil`,new q(this.t,2)),e.setIndex(this.i),gy(e)}};function tx(e,t){for(let n of[-.5,.5])e.stab([t-.9,3.62,n*.7],[t+.35,4.55,n*.4],.025,7);e.stab([t+.35,4.55,-.2],[t-.45,5.42,0],.022,7),e.stab([t+.35,4.55,.2],[t-.45,5.42,0],.022,7);for(let n of[-.62,-.3])e.stab([t+n,5.46,-.75],[t+n,5.46,.75],.022,1);e.box(t-1.1,t-.6,3.5,3.64,-.5,.5,7)}function nx(e){let t=new ex(0),n=1.15;return e===`K`?t.kasten([[-2.755,n,.3,3.42,.3],[1.475,n,.3,3.42,.3],[1.925,n*.995,.3,3.42,.34],[2.2350000000000003,n*.985,.3,3.38,.36],[2.355,n*.975,.3,3.24,.36],[2.475,n*.965,.3,2.9,.3],[2.595,n*.95,.3,2.4,.26],[2.715,n*.93,.31,1.88,.22],[2.815,n*.9,.32,1.42,.18],[2.895,n*.86,.33,1.2,.14],[2.955,n*.8,.36,1.06,.12],[3.005,n*.7,.44,.92,.1],[3.025,n*.4,.52,.84,.06]]):t.kasten([[-2.755,n,.3,3.42,.3],[0,n,.3,3.42,.3],[2.755,n,.3,3.42,.3]]),t.kasten([[-3.215,n*.93,.4,3.34,.28],[-2.975+.24,n*.93,.4,3.34,.28]],5),t.box(-2.475,e===`K`?1.175:2.475,3.4,3.66,-.72,.72,4),t.box(-1.3,1.1,.08,.34,-.8,.8,1),e===`P`&&tx(t,.3),t.geo()}function rx(e){let t=new ex(3),n=1.42;e?t.kasten([[-9,n,.55,4.05,.5],[6.300000000000001,n,.55,4.05,.5],[6.9,n*.995,.55,4.02,.52],[7.4,n*.985,.55,3.85,.55],[7.9,n*.97,.55,3.4,.5],[8.350000000000001,n*.94,.55,2.85,.42],[8.8,n*.89,.56,2.25,.34],[9.100000000000001,n*.82,.6,1.8,.26],[9.3,n*.72,.7,1.45,.2]]):t.kasten([[-9,n,.55,4.05,.5],[0,n,.55,4.05,.5],[9,n,.55,4.05,.5]]),t.kasten([[-9.3-.32,n*.85,.8,3.8,.4],[-8.96,n*.85,.8,3.8,.4]],5),t.box(-9.3+1.5,5.300000000000001,4,4.3,-.9,.9,4);for(let e of[-6,5]){t.box(e-1.5,e+1.5,.25,.7,-1.1,1.1,1);for(let n of[-1,1])for(let r of[-1,1])t.rad(e+n,r*.85,.42,.12)}return e&&tx(t,-3),t.geo()}var ix,ax=()=>{if(ix)return{value:ix};let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,256,256),t.fillStyle=`#fff`,t.font=`bold 27px Consolas,monospace`,t.textAlign=`center`,t.textBaseline=`middle`,[`ERNST-ABBE-PLATZ`,`LOBEDA-WEST`,`ZWÄTZEN`,`WINZERLA`,`BEUTENBERG`,`JENA-OST`,`LOBEDA-OST`,`WESTBAHNHOF`].forEach((e,n)=>t.fillText(e,128,n*32+17,250));let n=new Tc(e);return n.anisotropy=8,{value:ix=n}},ox={bus:function(){let e=new ex(1),t=1.275;e.kasten([[-6,t*.93,.5,2.86,.2],[-5.94,t*.975,.36,2.98,.22],[-5.75,t,.32,3.05,.22],[0,t,.32,3.05,.22],[5.25,t,.3,3.05,.22],[5.6,t*.985,.3,3.02,.24],[5.8,t*.96,.3,2.94,.26],[5.92,t*.92,.32,2.74,.24],[5.98,t*.87,.36,2.2,.2],[6.03,t*.82,.42,1.3,.16],[6.05,t*.78,.5,1,.12],[6.065,t*.4,.6,.9,.06]]),e.box(-4.8,-2,3.02,3.28,-.8,.8,4),e.box(1,3.2,3.02,3.2,-.75,.75,4);for(let t of[-1,1]){for(let n of[-3.05,3.35])e.rad(n,t*1.287,.48);e.stab([5.85,2.75,t*1.18],[6.32,2.55,t*1.32],.025,1),e.box(6.24,6.36,2.05,2.55,t*1.32-.11,t*1.32+.11,1)}return e.geo()}(),lkw:function(){let e=new ex(2);e.kasten([[3.55,1.2,.95,3.25,.22],[4.4,1.22,.55,3.3,.24],[5.1,1.22,.5,3.2,.26],[5.42,1.21,.48,3.02,.28],[5.56,1.19,.48,2.8,.26],[5.68,1.16,.48,2.1,.2],[5.76,1.12,.5,1.6,.16],[5.8,1.05,.55,1.2,.12]]),e.kasten([[-5.85,1.25,1.08,3.75,.05],[3.42,1.25,1.08,3.75,.05]],6),e.box(-5.6,4.2,.72,1.05,-.5,.5,1);for(let t of[-1,1]){for(let n of[-4.55,-3.3,4.55])e.rad(n,t*1.24,.5,.3);e.box(-2.5,3.2,.45,.95,t*1.2-.02,t*1.2+.02,7),e.box(-5.9,-5.75,.45,.62,t*.62-.6,t*.62+.6,7),e.stab([5.35,2.7,t*1.15],[5.7,2.7,t*1.4],.02,1),e.box(5.55,5.72,1.95,2.7,t*1.42-.12,t*1.42+.12,1)}return e.geo()}(),tramK:nx(`K`),tramM:nx(`M`),tramP:nx(`P`),zugK:rx(!0),zugM:rx(!1)},sx=[6,4,5,3.4,2.2,.9,.35,.08],cx=Math.random,lx=[[.75,.76,.78],[.8,.8,.8],[.03,.03,.035],[.02,.02,.025],[.18,.19,.21],[.32,.34,.36],[.09,.1,.12],[.03,.07,.2],[.05,.13,.32],[.35,.02,.02],[.02,.12,.08],[.55,.5,.4]].map(e=>new K(...e));function ux(e,t){let n=[],r=e.nodes.map(()=>[]),i=e.nodes.map(()=>[]);e.edges.forEach((e,t)=>{let a=[];for(let t=0;t<e.p.length;t+=2)a.push([e.p[t],e.p[t+1],e.y?e.y[t/2]:null]);let o=[a[0]];for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e],r=Math.hypot(n[0]-t[0],n[1]-t[1]),i=Math.max(1,Math.ceil(r/5));for(let e=1;e<=i;e++){let r=e/i;o.push([t[0]+(n[0]-t[0])*r,t[1]+(n[1]-t[1])*r,t[2]===null?null:t[2]+(n[2]-t[2])*r])}}for(let e of o)e[2]=e[2]===null||!(e[2]>0)?Y(e[0],e[1])+.06:e[2]+.04;let s=(a,o,s,c)=>{let l=[0];for(let e=1;e<a.length;e++)l.push(l[e-1]+Math.max(.01,Math.hypot(a[e][0]-a[e-1][0],a[e][1]-a[e-1][1])));let u=a.length,d=(e,t)=>{let n=Math.hypot(a[t][0]-a[e][0],a[t][1]-a[e][1])||1;return[(a[t][0]-a[e][0])/n,(a[t][1]-a[e][1])/n]},f=e.f?c?e.n-e.f:e.f:0,p=e.o?e.n||1:f||Math.max(1,(e.n||2)>>1),m=e.c===0?e.w-3:e.w,h=[];for(let t=0;t<p;t++)h.push(e.w?e.o?-m/2+(t+.5)*m/p:f?m/2-m/e.n*(p-t-.5):(t+.5)*m/2/p:0);let g={id:n.length,g:sx[e.c]*(e.k?.16:1),p:a,s:l,l:l[u-1],a:o,b:s,ei:t,r:c,c:e.c,v:(e.v||50)/3.6,t:e.t,spuren:h,w:e.w,o:e.o,name:e.q,tempo:e.v,turn:c?e.tb:e.tf,regel:c?e.gb:e.gf,da:d(0,Math.min(1,u-1)),de:d(u-2,u-1),cars:h.map(()=>[])};return r[o].push(g),i[s].push(g),n.push(g),g},c=s(o,e.a,e.b,0);if(!e.o){let t=s([...o].reverse(),e.b,e.a,1);c.gegen=t,t.gegen=c}});for(let[e,n,r]of t||[])for(let t of i[r])t.ei===e&&(t.verb??=new Set).add(n);return{K:n,aus:r,ein:i,nodes:e.nodes}}function dx(e,t,n,r){let i=e.s,a=i.length;t=Math.max(0,Math.min(e.l,t));let o=Math.min(a-2,e.l>0?t/e.l*(a-1)|0:0);for(;o>0&&i[o]>t;)o--;for(;o<a-2&&i[o+1]<t;)o++;let s=e.p[o],c=e.p[o+1],l=i[o+1]-i[o],u=(t-i[o])/l,d=(c[0]-s[0])/l,f=(c[1]-s[1])/l;return r.x=s[0]+(c[0]-s[0])*u-f*n,r.z=s[1]+(c[1]-s[1])*u+d*n,r.y=s[2]+(c[2]-s[2])*u,r}var fx=(e,t)=>-e.de[1]*t.da[0]+e.de[0]*t.da[1],px=(e,t)=>e.de[0]*t.da[0]+e.de[1]*t.da[1],mx={},hx={},gx={},_x={},vx=new cr,yx=170**2,bx=[1,3,4,8],xx={},Sx={},Cx={},wx={},Tx=class{constructor(e,t,n){this.szene=t,this.mobil=n,this.S=ux(e.strasse,e.verbot),this.strn=e.strn,this.T=ux(e.tram),this.R=ux(e.bahn),this.t=0,this.cars=[],this.zuege=[],this.weit=n?1800:4200,this.ampeln(e),this.gleise(this.T),this.gleise(this.R),this.meshes(),e.decks.forEach((e,t)=>{e.w2=e.w/2;let n=[];for(let t=0;t<e.p.length;t++){let r=e.p[t];if(t){let i=e.p[t-1],a=Math.hypot(r[0]-i[0],r[1]-i[1]);if(a<.05)continue;let o=Math.ceil(a/3);for(let e=1;e<o;e++)n.push(i.map((t,n)=>t+(r[n]-t)*e/o))}n.push([...r])}if(e.k===`f`){for(let e=1;e<n.length-1;e++)n[e][2]=Math.max(n[e][2],Y(n[e][0],n[e][1],!0)+.3);for(let e=0;e<8;e++)for(let e=1;e<n.length-1;e++)n[e][2]=Math.max(n[e][2],(n[e-1][2]+n[e+1][2])/2)}e.P=n;for(let r=1;r<n.length;r++){let i={a:n[r-1],b:n[r],w:e.w2,k:e.k,id:t};sb.push(i);let a=e.w2+2;for(let e=Math.floor((Math.min(i.a[0],i.b[0])-a)/ob);e<=Math.floor((Math.max(i.a[0],i.b[0])+a)/ob);e++)for(let t=Math.floor((Math.min(i.a[1],i.b[1])-a)/ob);t<=Math.floor((Math.max(i.a[1],i.b[1])+a)/ob);t++){let n=e+`,`+t;(ab.get(n)||ab.set(n,[]).get(n)).push(i)}}}),function(e,t){let n=new ub,r=new ub,i=new rb,a=[];e.forEach((e,t)=>{let o=e.w2,s=e.k===`s`?o-1.2:o,c=e.b&&e.k===`s`,l=e.P,u=[0];for(let e=1;e<l.length;e++)u.push(u[e-1]+Math.hypot(l[e][0]-l[e-1][0],l[e][1]-l[e-1][1]));let d=u.at(-1);if(d<1)return;let f=e=>{let t=1;for(;t<l.length-1&&u[t]<e;)t++;let n=Math.max(0,Math.min(1,(e-u[t-1])/(u[t]-u[t-1]))),r=l[t-1],i=l[t];return[r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n,r[2]+(i[2]-r[2])*n]},p=c?d>200?33:19:e.k===`f`?26:25,m=Math.max(1,Math.round(d/p)),h=d/m,g=c?h*.1:0,_=e.k===`f`?.45:c?.9:Math.max(.75,Math.min(1.7,Math.min(h,d)/17)),v=u.slice();if(c){v=[];for(let e=0;e<m;e++){let t=e*h,n=t+h;v.push(t,t+g/2-.01,t+g/2);for(let e=1;e<20;e++){let n=-Math.cos(e/20*Math.PI);v.push(t+h/2+n*(h-g)/2)}v.push(n-g/2,n-g/2+.01)}v.push(d)}let y=v.map(f),b=y.map((e,t)=>{let n=y[Math.max(0,t-1)],r=y[Math.min(y.length-1,t+1)],i=Math.hypot(r[0]-n[0],r[1]-n[1])||1;return[-(r[1]-n[1])/i,(r[0]-n[0])/i]}),x=(e,t,n)=>[y[e][0]+b[e][0]*t,y[e][2]+n,y[e][1]+b[e][1]*t],S=e.k===`r`&&fb(...f(d/2),t,`s`)!==void 0,C=y.length,w=(e,n,r,a,o,s,c,l=0)=>{let u=i.p.length/3;for(let d=0;d<C;d++){let f=0;S&&(f=Math.max(0,(fb(y[d][0],y[d][1],y[d][2],t,`s`)??-99)-y[d][2]));for(let[t,u,p]of[[n,a+f,s],[r,o+f,c]])i.p.push(...x(d,t,u+l)),i.n.push(0,1,0),i.k.push(e,p,v[d]);if(d){let e=u+d*2;i.i.push(e-2,e-1,e,e,e-1,e+1)}}},T=(e,t,n,r)=>{let a=f(t),o=f(n),s=Math.hypot(o[0]-a[0],o[1]-a[1])||1,c=-(o[1]-a[1])/s,l=(o[0]-a[0])/s,u=i.p.length/3;for(let[s,u]of[[a,t],[o,n]])for(let t of[-r/2,r/2])i.p.push(s[0]+c*(e+t),s[2]+.035,s[1]+l*(e+t)),i.n.push(0,1,0),i.k.push(5,.5,u);i.i.push(u,u+1,u+2,u+2,u+1,u+3)},E=(e,t)=>{for(let n of[-1,1])for(let r=1;r<C;r++)e(r,n,t)},D=(e,n)=>[.5,1.6].some(r=>fb(y[e][0]+b[e][0]*n*(o+r),y[e][1]+b[e][1]*n*(o+r),y[e][2],t)!==void 0),O=(e,t)=>Y(y[e][0]+b[e][0]*t*(o+1),y[e][1]+b[e][1]*t*(o+1),!0)<y[e][2]-.5,k={};for(let e of[-1,1]){let t=y.map((t,n)=>n>0&&!(D(n,e)&&D(n-1,e))&&(O(n,e)||O(n-1,e)));for(let e=1;e<C;){if(!t[e]){e++;continue}let n=e;for(;n<C&&t[n];)n++;v[n-1]-v[e-1]<8&&d>20&&t.fill(!1,e,n),e=n}k[e]=t}if(e.k===`s`){let t=Math.max(1,e.n||2);w(0,-s,s,.012,.012,0,t);for(let t of[-1,1])if(w(3,t*s,t*s,.01,.14,1,.6),w(3,t*s,t*(s+.16),.14,.14,.5,0),e.a?w(3,t*(s+.16),t*o,.14,.14,.2,.2):w(2,t*(s+.16),t*o,.14,.14,.6,1.65),e.a)for(let e=0;e<d;e+=3)T(t*(s-.3),e,Math.min(d,e+3),.15);for(let n=1;n<t;n++){let r=-s+2*s*n/t,i=!e.o&&n===t/2,[a,o]=e.a?[6,12]:[3,6];if(i&&t>2)for(let e=0;e<d;e+=3)T(r,e,Math.min(d,e+3),.12);else for(let t=0;t<d-1;t+=a+o)T(r,t,Math.min(d,t+a),e.a?.15:.12)}}else if(e.k===`f`)w(1,-o,o,.012,.012,.1,.4);else{S||(w(1,-o,o,.01,.01,.1,.4),e.g>1.2&&w(11,-1.25,1.25,.05,.05,0,1));let t=e.g>1.2?.2:.04;for(let n of[-1,1])if(e.g<1.2&&w(8,n*e.g/2-.1,n*e.g/2+.1,t-.008,t-.008,0,1),w(7,n*(e.g/2+.035)-.032,n*(e.g/2+.035)+.032,t,t,0,1),e.g>1.2)for(let r of[-.032,.032])w(8,n*(e.g/2+.035)+r,n*(e.g/2+.035)+r,.02,t,0,1);let n=e.g>1.2?5.9:5.5;for(let e=1;e<C;e++)a.push(...x(e-1,0,n),...x(e,0,n));if(S)return}let A=e.k===`s`?.14:e.k===`r`?.35:.1,j=+!!c,M=-.42,N=o>2.6?o*.66:o*.72,P=-_;E((t,i)=>{let a=D(t,i)&&D(t-1,i),s=[b[t][0]*i,0,b[t][1]*i],l=v[t]-v[t-1],u=(e,r,a,o,s,c)=>{let u=[x(t-1,i*e,r),x(t,i*e,r),x(t,i*a,o),x(t-1,i*a,o)],d=c,f=v[t-1],p=Math.max(.01,Math.hypot(o-r,a-e)),m=[[u[0],f,r],[u[1],f+l,r],[u[2],f+l,r+p],[u[3],f,r+p]].map(([e,t,r])=>n.v(...e,d,s,t,r));n.i.push(m[0],m[1],m[2],m[0],m[2],m[3])};if(!a){if(e.k===`r`&&(u(o-.25,A,o,A,0,[0,1,0]),u(o-.25,0,o-.25,A,0,s.map(e=>-e))),u(o,M,o,A,0,s),e.a&&(u(o-.3,A+.42,o-.3,A+.74,3,s),Math.floor(v[t]/3)!==Math.floor(v[t-1]/3)||!c)){let e=x(t,i*(o-.22),0);n.kiste(e[0],e[2],e[1]+A,e[1]+A+.7,b[t],.04,.04,3)}if(k[i][t]){let n=e.k===`f`?1.2:1.05,a=o-.06,c=[x(t-1,i*a,A),x(t,i*a,A),x(t,i*a,A+n),x(t-1,i*a,A+n)],d=[[c[0],0,0],[c[1],l,0],[c[2],l,1],[c[3],0,1]].map(([e,n,i])=>r.v(...e,s,2,v[t-1]+n,i));r.i.push(d[0],d[1],d[2],d[0],d[2],d[3]),u(a-.035,A+n,a+.035,A+n,3,[0,1,0]),u(a+.035,A+n-.05,a+.035,A+n,3,s),u(a-.035,A+n-.05,a-.035,A+n,3,s.map(e=>-e))}}if(c){u(o,M,o-.25,M,4,[0,-1,0]);let e=e=>{let t=v[e],n=Math.min(m-1,Math.floor(t/h+1e-6)),r=(t-n*h-h/2)/((h-g)/2),i=Y(y[e][0],y[e][1],!0)-1-y[e][2];if(Math.abs(r)>1)return i;let a=f((n+.5)*h),o=a[2]-Y(a[0],a[1],!0),s=Math.max(.5,Math.min((h-g)/2,o*.78));return Math.max(i,Math.min(-_,-_-s+s*Math.sqrt(Math.max(0,1-r*r))))},r=e(t-1),a=e(t),c=o-.25,d=[x(t-1,i*c,r),x(t,i*c,a),x(t,i*c,M),x(t-1,i*c,M)],p=[[d[0],v[t-1],r],[d[1],v[t],a],[d[2],v[t],M],[d[3],v[t-1],M]].map(([e,t,r])=>n.v(...e,s,1,t,r));if(n.i.push(p[0],p[1],p[2],p[0],p[2],p[3]),i>0){let e=[(y[t][0]-y[t-1][0])/(l||1),(y[t][1]-y[t-1][1])/(l||1)],i=(a-r)/(l||.01),o=Math.hypot(i,1),s=[e[0]*i/o,-1/o,e[1]*i/o],u=[[x(t-1,-c,r),0],[x(t,-c,a),0],[x(t,c,a),2*c],[x(t-1,c,r),2*c]].map(([e,r],i)=>n.v(...e,s,1,r,v[i===1||i===2?t:t-1]));n.i.push(u[0],u[1],u[2],u[0],u[2],u[3])}}else if(u(o,M,N,-.54,4,[0,-1,0]),u(N,P,N,-.54,0,s),i>0){let e=[x(t-1,-N,P),x(t,-N,P),x(t,N,P),x(t-1,N,P)];n.vier(...e,[0,-1,0],4,l,2*N)}});for(let[r,a]of[[0,-1],[C-1,1]]){let s=[b[r][1]*a,-b[r][0]*a],c=y[r][0],l=y[r][1],u=y[r][2];if(fb(c+s[0]*1.2,l+s[1]*1.2,u,t,e.k)!==void 0)continue;let d=[],f=e.k===`f`?3:6,p=Y(c+s[0]*f,l+s[1]*f);if(Math.abs(p-u)>1.6)continue;for(let t=0;t<=5;t++)for(let n=0;n<=8;n++){let i=t/5,a=(n/8*2-1)*o,m=c+s[0]*f*i+b[r][0]*a,h=l+s[1]*f*i+b[r][1]*a,g=Y(c+s[0]*f+b[r][0]*a,l+s[1]*f+b[r][1]*a),_=Math.max(g,p-.25);d.push([m,u*(1-i)+_*i-(e.k===`r`?.2:.07)*Math.min(1,i*5),h])}let m=i.p.length/3;d.forEach((e,t)=>{i.p.push(...e),i.n.push(0,1,0),i.k.push(1,.1+t%9*.3/8,(t/9|0)*f/5)});for(let e=0;e<5;e++){for(let t=0;t<8;t++){let n=m+e*9+t,r=n+8+1;a>0?i.i.push(n,n+1,r,r,n+1,r+1):i.i.push(n,r,n+1,r,r+1,n+1)}for(let t of[0,8]){let i=d[e*9+t],a=d[(e+1)*9+t],o=e=>[e[0],e[1]-2.2,e[2]],s=t?1:-1;n.vier(o(i),o(a),a,i,[b[r][0]*s,0,b[r][1]*s],j,f/5,2.2)}}}if(!c)for(let t=1;t<m;t++){let r=t*h,i=f(r),a=f(r-.5),s=f(r+.5),c=Math.hypot(s[0]-a[0],s[1]-a[1])||1,l=[(s[0]-a[0])/c,(s[1]-a[1])/c],u=Y(i[0],i[1],!0)-1,d=i[2]-_;if(d-u<2.6)continue;let p=-l[1],m=l[0];if(e.k===`f`)n.saeule(i[0],i[1],u,d,.32,0);else if(e.k===`r`)n.kiste(i[0],i[1],u,d,[p,m],o*.62,.5,0);else{let e=o>6?3:2;n.kiste(i[0],i[1],d-.8,d,[p,m],N,.55,0);for(let t=0;t<e;t++){let r=(t/(e-1)-.5)*2*N*.74;n.saeule(i[0]+p*r,i[1]+m*r,u,d-.8,.5,0)}}}});let o=n.mesh(db());o.castShadow=o.receiveShadow=!0,t.add(o);let s=r.mesh(db(!0));s.renderOrder=2,t.add(s);let c=i.mesh(nb());c.castShadow=!1,t.add(c);let l=new _o;return l.setAttribute(`position`,new q(a,3)),t.add(new Cc(l,new dc({color:2303786}))),[o,c]}(e.decks,this.szene),this.wahl=[];let r=0;for(let e of this.S.K)e.l<12||e.t||(r+=e.l*e.g*e.spuren.length,this.wahl.push([r,e]));this.sum=r;let i=(e,t,n)=>{let r,i=1e9;for(let a of e.K)for(let e=0;e<a.p.length;e++){let o=Math.hypot(a.p[e][0]-t,a.p[e][1]-n);o<i&&(i=o,r=[a,a.s[e]])}return i<12?r:null};for(let t of e.halte){let e=i(this.T,t[0],t[1]);e&&((e[0].halt??=[]).push(e[1]),e[0].gegen&&(e[0].gegen.halt??=[]).push(e[0].l-e[1]))}for(let e=0;e<26;e++)this.zuege.push(this.neuerZug(this.T,5,5.95,`tram`));for(let e=0;e<5;e++)this.zuege.push(this.neuerZug(this.R,e%2?3:4,18.6,`zug`));this.zuege=this.zuege.filter(Boolean)}ampeln(e){let t=this.S.nodes,n=e.ampeln.map(e=>({c:e,k:[],ver:cx()*60}));t.forEach((e,t)=>{if(e[2]>=0)for(let r of this.S.ein[t])n[e[2]].k.push(r)}),this.lampen=[];for(let e of n){if(e.k.sort((e,t)=>e.c-t.c),!e.k.length)continue;let n=e.k[0].de;for(let r of e.k){let i=t[r.b],a=Math.hypot(i[0]-e.c[0],i[1]-e.c[1]),o=Math.hypot(i[0]-r.de[0]*10-e.c[0],i[1]-r.de[1]*10-e.c[1]);(i[3]?i[3]===1!=(r.r===0):a>6&&o<a)||(r.amp=e,r.gr=Math.abs(n[0]*r.de[0]+n[1]*r.de[1])>.7?0:1,this.lampen.push(r))}e.zwei=e.k.some(e=>e.gr===1)}let r=this.sig=[];for(let e of this.lampen){dx(e,e.l-.5,(e.spuren.at(-1)||0)+2.4,xx),xx.y=Math.max(xx.y,Y(xx.x,xx.z)),e.lp={...xx},e.arm=e.c<=3;let t=-Math.atan2(e.de[1],e.de[0]);if(r.push([e,xx.x,xx.y+2.25,xx.z,t]),e.arm){let n=Math.max(2.2,Math.min(4.6,2.4+(e.spuren.length-1)*1.6));r.push([e,xx.x+e.de[1]*n,xx.y+4.75,xx.z-e.de[0]*n,t]),e.aq=n}}let i=(e,t)=>{let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)r.set(t,e*3);return e.deleteAttribute(`uv`),e.setAttribute(`color`,new eo(r,3)),e.index?e.toNonIndexed():e},a=(e,t,n,r,a,o,s)=>i(new nl(e,t,n).translate(r,a,o),s),o=[.012,.016,.014],s=[.62,.62,.6],c=[.25,.26,.27],l=[a(.16,.92,.28,0,.46,0,o),a(.012,1.06,.42,.03,.46,0,s),a(.013,1,.36,.028,.46,0,o)];for(let e of[.16,.46,.76]){let t=new il(.115,.115,.17,14,1,!0,-.35,3.84).rotateZ(Math.PI/2).translate(-.16,e,0);l.push(i(t,o),i(new rl(.1,16).rotateY(-Math.PI/2).translate(-.083,e,0),[.02,.022,.022]))}let u=new _d({vertexColors:!0,side:2}),d=new ic(T8([i(new il(.055,.075,3.35,10).translate(.14,1.67,0),c)]),u,this.lampen.length),f=this.lampen.filter(e=>e.arm),p=new ic(T8([i(new il(.045,.06,1,8).rotateX(-Math.PI/2).translate(.14,5.85,-.5),c)]),u,Math.max(1,f.length)),m=new ic(T8(l),u,r.length);p.count=f.length,this.ampL=new ic(new rl(.098,18).rotateY(-Math.PI/2),new ns({toneMapped:!1}),r.length);let h=new cr,g=new cr;this.lampen.forEach((e,t)=>{h.makeRotationY(-Math.atan2(e.de[1],e.de[0])).setPosition(e.lp.x,e.lp.y,e.lp.z),e.arm&&h.multiply(g.makeScale(1.25,1.75,1.25)),d.setMatrixAt(t,h)}),f.forEach((e,t)=>{h.makeRotationY(-Math.atan2(e.de[1],e.de[0])).setPosition(e.lp.x,e.lp.y,e.lp.z).multiply(g.makeScale(1,1,e.aq)),p.setMatrixAt(t,h)}),r.forEach(([e,t,n,r,i],a)=>{h.makeRotationY(i).setPosition(t,n,r),m.setMatrixAt(a,h),this.ampL.setMatrixAt(a,h),this.ampL.setColorAt(a,new K(1,0,0))});for(let e of[d,p,m,this.ampL])e.frustumCulled=!1,e.castShadow=e!==this.ampL,this.szene.add(e)}phase(e){let t=e.amp,n=(this.t+t.ver)%60;return t.zwei?e.gr===0?n<29?2:+(n<32):n<34?0:n<55?2:+(n<58):n<46?2:+(n<49)}gleise(e){let t=e.K.filter(e=>!e.r).map(e=>({k:e,pr:[.2,.5,.8].map(t=>dx(e,e.l*t,0,{}))}));for(let{k:n,pr:r}of t){let t=0;for(let i of r){dx(n,0,0,xx);let r=7,a=0,o=dx(n,n.l*.5+1,0,{}),s=dx(n,n.l*.5-1,0,{}),c=o.x-s.x,l=o.z-s.z,u=Math.hypot(c,l)||1;for(let t of e.K)if(!(t.ei===n.ei||t.r))for(let e of t.p){let t=e[0]-i.x,n=e[1]-i.z,o=Math.hypot(t,n),s=(t*-l+n*c)/u;o<r&&Math.abs(s)>2.2&&(r=o,a=Math.sign(s))}t+=a}t<0&&n.gegen&&(n.gegen.falsch=1),t>0&&n.gegen&&(n.falsch=1)}}meshes(){let e=this.matF=new _d;e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uNacht:X.nacht,uLampen:X.lampen,uHimmel:X.himmel,uHorizont:X.horizont,uRausch:X.rausch,uSonne:X.sonne}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aFarbe; attribute float aLicht; attribute vec4 aLack; varying vec4 vF; varying float vL,vBr; varying vec3 vW,vNw;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vF=vec4(mix(aFarbe.rgb,aLack.rgb,aFarbe.a),aFarbe.a); vL=aLicht; vBr=aLack.a; vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz; vNw=mat3(instanceMatrix)*normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vF; varying float vL,vBr; varying vec3 vW,vNw; uniform vec3 uHimmel,uHorizont,uSonne; uniform sampler2D uRausch; ${o2} ${n6}`).replace(`#include <map_fragment>`,`diffuseColor.rgb=vF.rgb;`).replace(`#include <opaque_fragment>`,`vec3 V=normalize(cameraPosition-vW),nn=normalize(vNw); float fr=pow(1.-abs(dot(V,nn)),4.); vec3 Rf=reflect(-V,nn); outgoingLight+=vec3(1.,.93,.8)*(vF.a>.5||vF.r<.024?1.:0.)*pow(max(dot(Rf,uSonne),0.),180.)*5.*(1.-uNacht); outgoingLight+=spiegelung(Rf,vW)*(vL>.5&&vL<2.5?0.:(vF.a>.5?.05+.42*fr:(vF.r<.024?.1+.5*fr:0.)));
        if(vL>.5&&vL<1.5) outgoingLight+=vec3(1.,.95,.82)*(uNacht*3.+.12); else if(vL>1.5&&vL<2.5) outgoingLight+=vec3(1.,.04,.02)*(uNacht*.8+vBr*1.6); else if(vL>2.5) outgoingLight+=vec3(1.,.9,.7)*uNacht*.55; outgoingLight+=diffuseColor.rgb*lampenlicht(vW,1.4);
#include <opaque_fragment>`)},this.fein=new t8(this.szene,this.mobil?24:60),this.fM=new cr,this.M={};let t={kompakt:1300,limousine:1e3,kombi:1e3,suv:1e3,transporter:500,bus:120,lkw:260,tramK:120,tramM:160,tramP:60,zugK:20,zugM:30},n=function(){let e=new _d({side:2,shadowSide:2,userData:{fahrzeug:!0}});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uNacht:X.nacht,uLampen:X.lampen,uHimmel:X.himmel,uHorizont:X.horizont,uRausch:X.rausch,uSonne:X.sonne,uAnz:ax()}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aTeil; attribute vec4 aLack; flat varying vec2 vT; flat varying vec4 vC; varying vec3 vP,vN1,vW,vNw,vVo;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vT=aTeil; vC=aLack; vP=position; vN1=normal; vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz; vNw=mat3(instanceMatrix)*normal; vVo=(cameraPosition-vW)*mat3(instanceMatrix);`).replace(`#include <shadowmap_vertex>`,tm.shadowmap_vertex.replaceAll(`.shadowNormalBias`,`.shadowNormalBias*2.+.07`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
flat varying vec2 vT; flat varying vec4 vC; varying vec3 vP,vN1,vW,vNw,vVo; uniform vec3 uHimmel,uHorizont,uSonne; uniform sampler2D uRausch,uAnz; ${o2} ${n6} vec3 leucht=vec3(0.); float glanz=0.;
    float kante(float a,float b,float x,float p){ return smoothstep(a-p,a+p,x)*(1.-smoothstep(b-p,b+p,x)); } float fuge(float d,float w,float p){ return 1.-smoothstep(w,w+p,abs(d)); } float h1(float n){ return fract(sin(n*91.7)*4758.5); } float led(float a,float b,float r){ if(a<0.||a>1.||b<0.||b>1.) return 0.; vec2 q=vec2(a,1.-(r+1.-b)/8.); return smoothstep(.25,.6,texture2D(uAnz,q).r); }
    // Blick in den Fahrgastraum: Sitzreihen, Fahrgäste, Haltestangen, Fenster der Gegenseite
    vec3 raumblick(vec3 p,vec3 d,vec3 wd,float bo,float w,vec4 L){ float hell=(1.-uNacht)*.8+.2; float tz=((d.z>0.?1.:-1.)*w-p.z)/(abs(d.z)<1e-3?1e-3:d.z); if(tz<.06) tz=99.; vec3 q=p+d*min(tz,14.); vec3 c=vec3(.10,.105,.11)*hell; float best=min(tz,14.);
      if(q.y>bo+.85&&q.y<bo+2.35&&tz<14.) c=(wd.y>-.02?mix(uHorizont,uHimmel,clamp(wd.y*2.,0.,1.))*.42:vec3(.10)*dot(uHimmel,vec3(.4)))*step(.035,abs(fract(q.x/1.45)-.5)); else if(tz>=14.) c=vec3(.03)*hell;
      float ty=((d.y>0.?bo+2.5:bo)-p.y)/(abs(d.y)<1e-3?1e-3:d.y); if(ty>0.&&ty<best){ best=ty; vec3 e=p+d*ty; c=d.y>0.?vec3(.22)*hell+vec3(1.,.93,.8)*(.1+uNacht*.9)*step(abs(abs(e.z)-.55),.09):vec3(.045)*hell; }
      float s=d.x>0.?1.:-1., x0=(floor(p.x/.86)+(d.x>0.?1.:0.))*.86; for(int i=0;i<6;i++){ float x=x0+s*float(i)*.86, t=(x-p.x)/(abs(d.x)<1e-3?1e-3*s:d.x); if(t>best) break; if(t<.03) continue; vec3 e=p+d*t; float a=abs(e.z), k=h1(floor(x/.86+.5)*3.+(e.z>0.?1.7:0.)+floor(a/.5)*.9+L.r*31.); vec2 m=vec2(a-(a>.68?.93:.47),e.y-bo);
        float sitz=max(abs(m.x)-.2,abs(m.y-.72)-.42); if(a>.24&&sitz<0.&&e.y>bo+.1){ best=t; c=mix(vec3(.02,.05,.16),vec3(.16,.17,.18),step(.36,m.y-.72))*hell; break; }
        if(k>.58&&a>.24){ float kopf=length(m*vec2(1.12,.92)-vec2(0.,1.24))-.1, sch=length(max(abs(m-vec2(0.,.86))-vec2(.1,.12),0.))-.1; if(min(kopf,sch)<0.){ best=t; c=(kopf<0.?(m.y>1.39||k>.9?vec3(.05,.03,.02):vec3(.33,.2,.14)):vec3(fract(k*17.),fract(k*31.),fract(k*47.))*.28+.02)*hell; break; } }
        if(mod(floor(x/.86+.5),3.)<.5&&abs(a-.24)<.02){ best=t; c=vec3(.55,.4,.03)*hell; break; } }
      return c*(1.+uNacht*2.2); }
    vec3 lampe(vec2 q,vec2 m,vec2 h,inout vec3 le){ vec2 e=(q-m)/h.y; float l=min(length(e-vec2(-h.x/h.y*.4,0.)),length(e-vec2(h.x/h.y*.35,0.))); vec3 c=vec3(.05); c=mix(c,vec3(.5),1.-smoothstep(.6,.72,l)); c=mix(c,vec3(.04),1.-smoothstep(.03,.1,abs(l-.45))); float drl=step(e.y,-.72); c=mix(c,vec3(.8),drl); le=vec3(1.,.97,.88)*((1.-smoothstep(.3,.6,l))*uNacht*4.+drl*(.35+uNacht)); return c; }`).replace(`#include <map_fragment>`,`int ty=int(vT.x+.5), te=int(vT.y+.5); vec3 p=vP,c=vec3(.5); float px=max(length(dFdx(p)),length(dFdy(p)))*.8+.002, x=p.x,y=p.y,z=abs(p.z); vec3 no=normalize(vN1); bool seite=abs(no.z)>.55, rechts=p.z>0.; float n1=uNacht, row=mod(floor(vC.r*100.+.5),8.); vec3 G=vec3(.016,.02,.024), innen=vec3(1.,.88,.68)*n1*(.05+.16*smoothstep(1.4,2.7,p.y)+.5*kante(2.62,2.7,p.y,px)*step(.12,fract(p.x*.8))); { float sx=p.x/.78, sf=fract(sx)-.5, hh=1.72+.12*h1(floor(sx)); innen*=1.-.7*step(.35,h1(floor(sx)+3.))*max(step(length(vec2(sf*.78,p.y-hh)),.11),step(abs(sf),.24)*step(p.y,hh-.12)); }
    if(te==1) c=vec3(.02); else if(te==2) c=vec3(.022); else if(te==3){ c=vec3(.34); glanz=.05; } else if(te==4) c=vec3(.33,.345,.35)*(.85+.15*step(.08,abs(fract(p.x*1.3)-.5))); else if(te==5) c=vec3(.42,.43,.44)*(.72+.28*abs(sin(p.x*62.))); else if(te==7) c=vec3(.32,.33,.34);
    else if(te==6){ c=vec3(.74,.75,.75); if(seite){ float r=fuge(abs(fract((x+5.85)/1.16)-.5)*1.16-.58,.006,px); c*=1.-.18*r; c=mix(c,vC.rgb*.8+.05,kante(1.62,2.95,y,px)*kante(-4.4,1.9,x,px)*.85); c=mix(c,vec3(.3),1.-smoothstep(1.16,1.17+px,y)); float t=mod(floor(x*1.2),2.); if(y<1.2&&y>1.14) c=mix(vec3(.75,.35,.02),vec3(.7),t); } else if(no.x<-.5){ c*=1.-.5*fuge(p.z,.012,px); for(int i=0;i<4;i++){ float q=(float(i)-1.5)*.52; c=mix(c,vec3(.3),fuge(p.z-q,.018,px)); } if(y<1.35){ c=vec3(.05); if(z>.8){ c=vec3(.4,.02,.01); leucht=vec3(1.,.04,.02)*(n1*.8+vC.a*1.6); } } } glanz=.02; }
    else if(ty==0){ // Straßenbahn: weiß, dunkles Fensterband, blauer Streifen
      vec3 W=vec3(.8,.81,.82), B=vec3(.012,.05,.27); c=W; glanz=.05; float v=2.975; bool front=no.x>.22&&x>v-1.25;
      if(!front){ float bd=kante(.99,1.2,y,px), gl=kante(1.2,3.02,y,px); c=mix(c,B,bd); c=mix(c,G,gl); if(gl>.5){ glanz=.34; leucht=innen*step(1.35,y)*step(y,2.8); }
        float f=min(abs(x+1.95),min(abs(x-.1),abs(x-2.05))); c=mix(c,vec3(.004),gl*fuge(f,.03,px)); float dt=abs(x-(-.95)); if(dt<.72&&y>.42&&y<2.95&&seite){ float r=min(abs(dt-.68),abs(dt)); c=mix(G,vec3(.32,.34,.36),max(fuge(r,.03,px),1.-smoothstep(.62,.66,y))); glanz=.3*step(.66,y); if(abs(dt-.2)<.045&&y>1.15&&y<1.4){ c=vec3(.8,.22,.01); leucht=vec3(.8,.22,.01)*.15; } } if(y>2.62&&y<2.84&&x>1.2&&x<2.2&&seite) { leucht=vec3(1.,.8,.4)*.8*led(rechts?(x-1.2):(2.2-x),(y-2.62)/.2,row); } if(y<.42) c=vec3(.03); }
      else { c=mix(W,B,kante(.98,1.2,y+z*z*.06,px)); float g=smoothstep(1.2-px,1.2+px,y+z*z*.06)*(1.-smoothstep(3.1,3.12+px,y))*(1.-smoothstep(1.02,1.04+px,z)); c=mix(c,G,g); glanz=mix(.05,.27,g); if(g>.5){ leucht=innen*.12; if(y>2.72&&y<2.98&&z<.72){ leucht+=vec3(.85,.93,1.)*.95*led(.5-p.z/1.5,(y-2.74)/.2,row); } vec2 l=vec2(p.z+.62,y-1.42); float r=length(l); if(r<.1) c=mix(vec3(.02,.25,.6),vec3(.85,.6,.02),step(.03,l.x*.4-l.y+.03)); c=mix(c,vec3(0.),fuge(dot(vec2(p.z-.1,y-1.3),vec2(.83,-.55)),.012,px)*step(1.3,y)*step(y,2.3)); }
        if(y>.95+(z-.5)*.12&&y<1.07+(z-.5)*.2&&z>.46&&z<.9){ c=lampe(vec2(z,y-(z-.5)*.16),vec2(.68,1.01),vec2(.22,.055),leucht); } if(y<.46) c=vec3(.03); } if(no.y>.75&&y>3.2) c=vec3(.5,.51,.52); }
    else if(ty==1){ // Bus
      vec3 W=vC.rgb, B=vec3(.012,.05,.27); c=W; glanz=.05; bool front=no.x>.3&&x>5.3, heck=no.x<-.5; float rk=min(distance(vec2(x,y),vec2(-3.05,.48)),distance(vec2(x,y),vec2(3.35,.48)));
      if(front){ float g=smoothstep(1.12-px,1.12+px,y)*(1.-smoothstep(2.9,2.92,y))*(1.-smoothstep(1.13,1.15,z)); c=mix(c,G,g); glanz=mix(.05,.34,g); if(g>.5){ leucht=innen*.15; if(y>2.5&&y<2.76&&z<.85){ leucht+=vec3(1.,.62,.08)*led(.5-p.z/1.7,(y-2.52)/.22,row); } c=mix(c,vec3(0.),fuge(abs(p.z)-.05-(y-1.15)*.45,.012,px)*step(y,2.)); } if(y>.64+(z-.66)*.1&&y<.8+(z-.66)*.2&&z>.62){ c=lampe(vec2(z,y-(z-.66)*.15),vec2(.88,.72),vec2(.26,.08),leucht); } if(y<.44) c=vec3(.03); }
      else if(heck){ float g=kante(1.75,2.7,y,px)*(1.-smoothstep(.95,.97,z)); c=mix(c,G,g); glanz=mix(.05,.3,g); if(z>.98&&y>.8&&y<1.9){ c=vec3(.4,.02,.01); leucht=vec3(1.,.04,.02)*(n1*.8+vC.a*1.6); } c*=1.-.6*kante(.75,1.35,y,px)*step(z,.8)*step(.5,fract(y*14.)); }
      else if(seite){ float g=kante(1.2,2.68,y,px)*step(-5.8,x); c=mix(c,B,kante(.98,1.2,y,px)); c=mix(c,G,g); glanz=mix(.05,.32,g); if(g>.5) leucht=innen; float f=abs(fract((x+5.9)/1.43)-.5)*1.43-.7; c=mix(c,vec3(.004),g*fuge(f,.03,px)); if(rechts){ float d=min(abs(x-4.78),min(abs(x-.15),abs(x+4.45)));  if(d<.66&&y>.38&&y<2.72){ c=mix(G,vec3(.03),max(fuge(d-.62,.03,px),fuge(d,.02,px))); glanz=.3; leucht=innen*.8; } } if(y<.98&&y>.42){ c*=1.-.45*max(fuge(abs(fract((x+5.9)/1.43)-.5)*1.43-.71,.005,px),fuge(y-.74,.004,px)*step(1.,abs(x-.15))); if(abs(x+1.5)<.13&&abs(y-.86)<.05) c*=.6; } if(abs(y-.9)<.022&&abs(fract(x/2.2)-.5)<.03){ c=vec3(.6,.25,.02); } if(rk<.6&&y>.2) c=vec3(.012); if(y<.42) c=min(c,vec3(.05)); } if(no.y>.75) c=vec3(.62); }
    else if(ty==2){ c=vC.rgb; glanz=.06; bool front=no.x>.3&&x>5.; if(front){ float g=kante(1.82,2.78,y,px)*(1.-smoothstep(1.12,1.14,z)); c=mix(c,G,g); glanz=mix(.06,.33,g); if(y>.98&&y<1.66&&z<.88) c=mix(vec3(.02),vec3(.07),step(.45,fract(y*9.))); if(y<.62) c=vec3(.04); if(y>.66&&y<.92&&z>.62) c=lampe(vec2(z,y),vec2(.86,.79),vec2(.24,.13),leucht); if(y>2.86&&y<2.95&&z<.5) c=vec3(.5); } else if(seite){ float g=kante(1.85,2.72,y,px)*kante(4.35,5.36,x,px); c=mix(c,G,g); glanz=mix(.06,.3,g); float d=max(abs(x-4.88)-.6,abs(y-1.95)-.95); c*=1.-.6*fuge(d,.006,px); if(distance(vec2(x,y),vec2(4.55,.5))<.62) c=vec3(.012); if(abs(x-4.42)<.09&&abs(y-1.68)<.025) c=vec3(.03); } }
    else { // Regionalzug
      c=vC.rgb; glanz=.05; float v=9.3; bool front=no.x>.2&&x>v-2.6; if(front){ float g=smoothstep(2.02-px,2.02+px,y)*(1.-smoothstep(3.55,3.57+px,y))*(1.-smoothstep(1.2,1.22+px,z)); c=mix(c,G,g); glanz=mix(.05,.34,g); if(y>3.3&&y<3.5&&z<.5) leucht=vec3(1.,.62,.08)*.5; if(y>1.4&&y<1.62&&z>.6) c=lampe(vec2(z,y),vec2(.84,1.51),vec2(.24,.11),leucht); if(y<1.) c=vec3(.08); } else { float g=kante(1.95,3.05,y,px); c=mix(c,G,g); if(g>.5){ glanz=.32; leucht=innen; } float f=abs(fract(x/1.9)-.5)*1.9-.92; c=mix(c,vec3(.004),g*fuge(f,.05,px)); float d=min(abs(x+4.4),abs(x-3.4)); if(d<.72&&y>.85&&y<3.2){ c=mix(vec3(.6),G,kante(1.9,2.95,y,px)*step(abs(d-.36),.24)); c*=1.-.6*max(fuge(d,.012,px),fuge(d-.7,.012,px)); } c=mix(c,vec3(.62),kante(.98,1.1,y,px)); if(y<.85) c=vec3(.1); if(no.y>.6) c=vec3(.3); } }
    if(te==0&&ty!=2&&distance(c,G)<.004){ vec3 dd=normalize(-vVo); c=G*.5+raumblick(vP,dd,normalize(vW-cameraPosition),ty==3?1.02:.36,ty==3?1.36:1.1,vC)*.62; glanz*=.62; leucht*=.35; }
    diffuseColor.rgb=c;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(normalize(vNw),0.)).xyz);`).replace(`#include <opaque_fragment>`,`vec3 V=normalize(cameraPosition-vW),nn=normalize(vNw); if(dot(V,nn)<0.) nn=-nn; float fr=pow(1.-abs(dot(V,nn)),4.); vec3 Rf=reflect(-V,nn); outgoingLight+=spiegelung(Rf,vW)*glanz*(.35+.65*fr+.0)*1.25+vec3(1.,.93,.8)*step(.04,glanz)*pow(max(dot(Rf,uSonne),0.),220.)*4.*(1.-uNacht); outgoingLight+=leucht+diffuseColor.rgb*lampenlicht(vW,1.4);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`gross5`,e}();for(let[r,i]of Object.entries({...bb,...ox})){let a=new ic(i.clone(),ox[r]?n:e,t[r]);a.lack=new Cs(new Float32Array(t[r]*4),4),a.lack.setUsage(vt),a.instanceMatrix.setUsage(vt),a.geometry.setAttribute(`aLack`,a.lack),a.count=0,a.max=t[r],a.frustumCulled=!1,a.castShadow=!0,a.receiveShadow=!0,this.M[r]=a,this.szene.add(a)}let r=new ad(1,1).rotateX(-Math.PI/2).translate(.5,0,0);this.kegel=new ic(r,new hd({transparent:!0,depthWrite:!1,blending:2,uniforms:{uNacht:X.nacht},vertexShader:`varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); gl_Position.z-=.0006*gl_Position.w;}`,fragmentShader:`varying vec2 u; uniform float uNacht; void main(){float x=u.x,y=abs(u.y-.5)*2.; float a=smoothstep(0.,.12,x)*pow(1.-x,1.6)*smoothstep(1.,.1,y/(.35+.65*x)); gl_FragColor=vec4(vec3(1.,.93,.76)*a*uNacht*.42,1.);}`}),4e3),this.kegel.instanceMatrix.setUsage(vt),this.kegel.frustumCulled=!1,this.kegel.renderOrder=3,this.szene.add(this.kegel)}folge(e){let t=this.S.aus[e.b].filter(t=>t!==e.gegen);if(e.verb){let n=t.filter(t=>!e.verb.has(t.ei));n.length&&(t=n)}if(!t.length)return null;let n=0,r=t.map(t=>{let r=px(e,t);return n+=r<-.6?1e-4:t.g*(.35+Math.max(0,r)**2*1.6)}),i=cx()*n;return t[r.findIndex(e=>e>=i)]}setze(e,t){for(let n=0;n<12;n++){let n=cx()*this.sum,r=0,i=this.wahl.length-1;for(;r<i;){let e=r+i>>1;this.wahl[e][0]<n?r=e+1:i=e}let a=this.wahl[r][1],o=4+cx()*(a.l-8),s=cx()*a.spuren.length|0;if(!(t&&(dx(a,o,0,xx),Math.hypot(xx.x-t.x,xx.z-t.z)<900))&&!a.cars[s].some(e=>Math.abs(e.s-o)<14))return e.k=a,e.sp=s,e.s=o,e.vor=null,e.v=a.v*.7,e.q=[],e.warte=0,e.yaw=void 0,a.cars[s].push(e),this.plane(e),!0}return!1}spur(e,t,n){let r=e.spuren.length;if(r===1)return 0;let i=px(e,t)>.75?1:fx(e,t)>0?4:2,a=[...Array(r).keys()];if(this.S.aus[e.b].length>1+ +!!e.gegen){let t=e.turn,n=t?a.filter(e=>(t[e]||1)&i):i===4?[r-1]:i===2?[0]:a;n.length&&(a=n)}return a.reduce((e,t)=>Math.abs(t-n)<Math.abs(e-n)?t:e)}plane(e){for(;e.q.length<4;){let t=e.q.at(-1),n=t?.k||e.k,r=this.folge(n);if(!r)break;t&&(t.sp=this.spur(n,r,t.sp));let i=t?t.sp:e.sp,a=r.spuren.length,o=px(n,r),s=0;if(a>1){if(o<.75)s=fx(n,r)>0?a-1:0;else{let e=1e9;r.spuren.forEach((t,r)=>{let a=Math.abs(t-n.spuren[i]);a<e&&(e=a,s=r)}),cx()<.12&&(s=Math.max(0,Math.min(a-1,s+(cx()<.5?-1:1))))}}e.q.push({k:r,sp:s})}}menge(e){for(;this.cars.length<e;){let e=cx(),t=e<.27?`kompakt`:e<.47?`kombi`:e<.65?`suv`:e<.85?`limousine`:e<.945?`transporter`:e<.965?`bus`:`lkw`,n={typ:t,L:xb[t],f:t===`bus`?new K(.75+(cx()*6|0)*.01,.79,.79):t===`transporter`&&cx()<.6?lx[1]:lx[cx()*lx.length|0],T:1.1+cx()*.7,w:.88+cx()*.22,br:0};if(!this.setze(n))break;this.cars.push(n)}for(;this.cars.length>e;){let e=this.cars.pop(),t=e.k.cars[e.sp];t.splice(t.indexOf(e),1)}}vorfahrt(e,t){if(t.vf===void 0){let e=this.S.ein[t.b],n=Math.min(...e.map(e=>e.c)),r=this.S.aus[t.b].length>2||e.length>2,i=t.regel,a=!i&&t.c>=5&&t.c<=n&&!e.some(e=>e.regel);t.vf=r&&(i||a||t.c>n)&&!this.lampen.some(e=>Math.hypot(e.lp.x-t.p.at(-1)[0],e.lp.z-t.p.at(-1)[1])<45)?e.filter(e=>e!==t&&e.ei!==t.ei&&(i?!e.regel:a?e.de[0]*-t.de[1]+e.de[1]*t.de[0]<-.5:e.c<t.c)):null,t.vf&&!t.vf.length&&(t.vf=null)}if(!t.vf)return!1;for(let e of t.vf)for(let t of e.cars)for(let n of t)if(e.l-n.s<5+n.v*2.5&&n.v>1)return!0;return!1}schritt(e){let t=this.takt=(this.takt||0)+1;this.cam;let n=this.t;if(!this.ringe||this.anz!==this.cars.length||t%12==0){this.anz=this.cars.length,this.ringe=bx.map(e=>Array.from({length:e},()=>[]));for(let e of this.cars){let t=e.d2===void 0||e.d2<4e4||e===this.sicht?0:e.d2<81e4?1:e.d2<4e6?2:3;e.fern=bx[t],this.ringe[t][e.k.id%bx[t]].push(e)}}let r=this.dran??=[];r.length=0,this.ringe.forEach((e,n)=>{for(let i of e[t%bx[n]])r.push(i)});for(let i of r){i.dt=i.zt===void 0?e:Math.min(.5,n-i.zt),i.zt=n,i.neu=t;let r=i.k.cars[i.sp];if(r.length>1&&r.takt!==t){r.takt=t;for(let e=1;e<r.length;e++)if(r[e-1].s>r[e].s){r.sort((e,t)=>e.s-t.s);break}}}for(let e=0;e<r.length;e++){let n=r[e],i=n.dt,a=n.fern>1?1:n.d2<62500?2:4;if(n.a!==void 0&&(e+t)%a){n.nv=Math.max(0,n.v+n.a*i);continue}let o=n.k.cars[n.sp],s=o.length>1?o.indexOf(n):0,c=n.k,l=1e3,u=0,d=o[s+1];if(d)l=d.s-n.s-(d.L+n.L)/2,u=n.v-d.v;else{let e=c.l-n.s;for(let t of n.q){if(e>75)break;let r=t.k.cars[t.sp]?.[0];if(r&&r!==n){l=e+r.s-(r.L+n.L)/2,u=n.v-r.v;break}e+=t.k.l}}let f=null;if(this.hind&&n.pos?.dx!==void 0)for(let e of this.hind){if(n.um&&Math.hypot(e.x-n.um.x,e.z-n.um.z)<1.5)continue;let t=e.x-n.pos.x,r=e.z-n.pos.z;if(t*t+r*r>2500||Math.abs(e.y-n.pos.y)>3)continue;let{dx:i,dz:a}=n.pos,o=t*i+r*a,s=Math.abs(-t*a+r*i),c=Math.abs(e.c*i+e.s*a),d=Math.sqrt(Math.max(0,1-c*c)),p=e.hl*c+e.hb*d,m=e.hl*d+e.hb*c,h=-e.vx*a+e.vz*i;if(o<=0||s>m+1.15&&Math.abs(-t*a+r*i+h*1.1)>m+1)continue;let g=Math.max(.2,o-n.L/2-p);g<l&&(l=g,u=n.v-(e.vx*i+e.vz*a),g<7&&Math.abs(e.vx)+Math.abs(e.vz)<.4&&(f=[e,-t*a+r*i,m]))}if(f&&n.v<.4&&n.L<7){if(n.bl=(n.bl||0)+i*a,n.bl>4){let[e,t,r]=f,i=t>.5?-1:t<-.5?1:-1;n.bl=0,n.um={x:e.x,z:e.z,o:t+i*(r+1.35),t:0}}}else f||(n.bl=0);let p=1e3,m=c.l-n.s,h=n.um?Math.min(3.5,c.v):c.v*n.w,g=c;for(let e=-1;e<n.q.length&&m<90;e++){let t=n.q[e+1];if(g.amp&&m-n.L/2>.5){let e=this.phase(g);if(e===0||e===1&&m>n.v*2){p=m-n.L/2-1.2;break}}if(e===-1&&m<26&&m-n.L/2>1.5&&this.vorfahrt(n,g)&&(n.warte+=i*a,n.warte<6)){p=m-n.L/2-1.5;break}if(!t)break;let r=px(g,t.k),o=r>.94?99:r>.7?11:r>.3?7.5:5.2;h=Math.min(h,Math.sqrt(o*o+4*Math.max(0,m-4)),Math.sqrt((t.k.v*n.w)**2+3.6*m)),m+=t.k.l,g=t.k}let _=n.L>6?1.1:1.9,v=_*(1-(n.v/Math.max(.5,h))**4),y=(e,t)=>_*((2+Math.max(0,n.v*n.T+n.v*t/(2*Math.sqrt(_*2.4))))/Math.max(.15,e))**2;l<200&&(v-=y(l,u)),p<200&&(v=Math.min(v,_*(1-(n.v/Math.max(.5,h))**4)-y(p+1.6,n.v))),v=Math.max(-7.5,v),n.br+=(+(v<-.7||n.v<.2)-n.br)*.55,n.a=v,n.nv=Math.max(0,n.v+v*i)}for(let e of r){let t=e.dt;e.nv===void 0&&(e.nv=e.v),e.s+=(e.v+e.nv)/2*t,e.v=e.nv,e.v>2&&(e.warte=0),e.steht=e.v<.4?(e.steht||0)+t:0;let n=0;if(e.steht>50&&this.cam&&!(e.pos&&Math.hypot(e.pos.x-this.cam.x,e.pos.z-this.cam.z)<500)){let t=e.k.cars[e.sp],n=[e.k,e.sp,e.s,e.vor,e.q];t.splice(t.indexOf(e),1),e.steht=0,this.setze(e,this.cam)||([e.k,e.sp,e.s,e.vor,e.q]=n,t.push(e))}else for(;e.s>e.k.l&&n++<6;){let t=e.k.cars[e.sp];t.splice(t.indexOf(e),1);let n=e.q.shift();if(!n){this.setze(e,this.cam)||(e.k=this.wahl[0][1],e.sp=0,e.s=5,e.q=[],e.vor=null,e.k.cars[0].push(e));break}e.s-=e.k.l,e.vor={k:e.k,sp:e.sp},e.k=n.k,e.sp=n.sp,n.k.cars[n.sp].push(e),this.plane(e)}}}punktAuf(e,t,n){return dx(e,t,n,{})}bogen(e,t,n,r,i,a,o){let s=e.spuren[t],c=n.spuren[r];dx(e,e.l-i,s,xx),dx(n,i,c,Sx),dx(e,e.l,s,Cx),dx(n,0,c,wx);let l=(Cx.x+wx.x)/2,u=(Cx.z+wx.z)/2,d=(1-a)**2,f=2*a*(1-a),p=a*a;return o.x=xx.x*d+l*f+Sx.x*p,o.z=xx.z*d+u*f+Sx.z*p,o.y=xx.y*d+(Cx.y+wx.y)/2*f+Sx.y*p,o}ort(e,t,n,r,i,a){if(i){let r=Math.min(9,e.l/2,i.k.l/2);if(n>e.l-r)return this.bogen(e,t,i.k,i.sp,r,(n-e.l+r)/(2*r),a)}if(r){let i=Math.min(9,e.l/2,r.k.l/2);if(n<i)return n<0?this.ort(r.k,r.sp,r.k.l+n,null,{k:e,sp:t},a):this.bogen(r.k,r.sp,e,t,i,.5+n/(2*i),a)}return dx(e,n,e.spuren[t],a)}neuerZug(e,t,n,r){let i=e.K.filter(e=>!e.falsch&&e.l>60&&!e.t);if(!i.length)return null;let a;for(let e=0;e<30&&(a=i[cx()*i.length|0],this.zuege.some(e=>e.k===a));e++);return{N:e,n:t,l:n,art:r,k:a,s:a.l*cx(),v:5,weg:[],halt:0,pfad:null}}zugSchritt(e,t){if(e.halt>0){e.halt-=t,e.v=0;return}let n=e.art===`tram`?12.5:25,r=e.k,i=r.l-e.s;for(let t of r.halt||[]){let i=t+e.n*e.l/2-e.s;i>.3&&i<90&&e.letzter!==r.id+`:`+t&&(n=Math.min(n,Math.sqrt(2.2*i)+.3),i<.8&&(e.letzter=r.id+`:`+t,e.halt=10+cx()*8))}for(let t of this.zuege)if(t!==e&&t.N===e.N){let a=1e3;t.k===r&&t.s>e.s?a=t.s-e.s:e.next===t.k&&(a=i+t.s),a<1e3&&(n=Math.min(n,Math.max(0,(a-t.n*t.l-12)*.35)))}if(e.next??=this.gleisWahl(e),e.next&&px(r,e.next)<.97&&(n=Math.min(n,Math.sqrt(36+2*i))),e.v+=Math.max(-1.6*t,Math.min(.9*t,n-e.v)),e.s+=e.v*t,e.s>r.l){if(!e.next){let t=this.neuerZug(e.N,e.n,e.l,e.art);Object.assign(e,t,{s:Math.min(t.s,5),next:void 0});return}e.weg.unshift(r),e.weg.length=Math.min(e.weg.length,14),e.s-=r.l,e.k=e.next,e.next=void 0}}gleisWahl(e){let t=e.N.aus[e.k.b].filter(t=>t!==e.k.gegen&&px(e.k,t)>.55);if(!t.length)return null;let n=t.map(e=>(e.falsch?.02:1)*(.2+cx()));return t[n.indexOf(Math.max(...n))]}zurueck(e,t,n){let r=e.s-t,i=e.k,a=0;for(;r<0&&a<e.weg.length;)i=e.weg[a++],r+=i.l;return n.tun=i.t,r<0?(dx(i,0,0,n),n.x+=i.da[0]*r,n.z+=i.da[1]*r,n):dx(i,r,0,n)}setzeInstanz(e,t,n,r,i,a){let o=this.M[e];if(o.count>=o.max||a)return-1;let s=t.x-n.x,c=t.z-n.z,l=Math.hypot(s,c)||1,u=t.y-n.y,d=Math.hypot(l,u),f=o.instanceMatrix.array,p=o.count*16,m=s/d,h=u/d,g=c/d,_=-c/l,v=s/l;f[p]=m,f[p+1]=h,f[p+2]=g,f[p+4]=-v*h,f[p+5]=v*m-_*g,f[p+6]=_*h,f[p+8]=_,f[p+9]=0,f[p+10]=v,f[p+12]=(t.x+n.x)/2,f[p+13]=(t.y+n.y)/2,f[p+14]=(t.z+n.z)/2,f[p+3]=f[p+7]=f[p+11]=0,f[p+15]=1;let y=o.lack.array,b=o.count++*4;return y[b]=r.r,y[b+1]=r.g,y[b+2]=r.b,y[b+3]=i,p}kegelAn(e,t,n,r,i,a,o=1){if(this.kg>=4e3)return;let s=this.kegel.instanceMatrix.array,c=this.kg++*16;s[c]=e*20*o,s[c+1]=t*20*o,s[c+2]=n*20*o,s[c+3]=s[c+4]=s[c+6]=s[c+7]=s[c+9]=s[c+11]=0,s[c+5]=s[c+15]=1,s[c+8]=-n*8*o,s[c+10]=e*8*o,s[c+12]=r,s[c+13]=i,s[c+14]=a}update(e,t,n){this.cam=t,e=Math.min(e,.1),this.t+=e,this.schritt(e),this.fein.leer();let r=(this.mobil?55:95)**2;for(let e in this.M)this.M[e].count=0;this.kg=0;let i=X.nacht.value>.05,a=gx,o=_x,s=this.weit**2,c=this.bildk??=new cc;n&&c.setFromProjectionMatrix(vx.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let l=c.planes,u=(e,t,r,i)=>{if(!n)return!0;for(let n=0;n<4;n++){let a=l[n].normal;if(a.x*e+a.y*t+a.z*r+l[n].constant<-i)return!1}return!0},d=this.takt;for(let n=0;n<4;n++)for(let c of n<3?this.ringe[n]:[this.ringe[3][d%bx[3]]])for(let n of c){let c=n.k,l=n.L*.3,f=n.q[0];if(c.t){n.ab=null,n.d2=n.pos?(n.pos.x-t.x)**2+(n.pos.z-t.z)**2:0;continue}if(!n.uo&&!n.versatz&&(n.fern>1||n.d2>6400)){let r=n.pos??={},o=r.x===void 0||u(r.x,r.y,r.z,14+Math.sqrt(n.d2)*.06);if(n.fern>1||!o){if(n.neu===d||r.dx===void 0){this.ort(c,n.sp,n.s,n.vor,f,a);let e=c.p.length-1,t=Math.min(e-1,Math.max(0,n.s/c.l*e|0)),i=c.p[t],o=c.p[t+1],s=o[0]-i[0],l=o[1]-i[1],u=Math.hypot(s,l)||1;r.x=a.x,r.y=a.y,r.z=a.z,r.dx=s/u,r.dz=l/u,n.sy=(o[2]-i[2])/u}else if(o&&n.d2<4e6){let t=n.v*e;r.x+=r.dx*t,r.z+=r.dz*t,r.y+=(n.sy||0)*t}let u=n.d2=(r.x-t.x)**2+(r.z-t.z)**2+(r.y-t.y)**2;if(!o||u>s)continue;let p=r.dx,m=r.dz,h=n.sy||0;mx.x=r.x+p*l,mx.y=r.y+h*l,mx.z=r.z+m*l,hx.x=r.x-p*l,hx.y=r.y-h*l,hx.z=r.z-m*l,this.setzeInstanz(u>yx&&this.M[n.typ+`_`]?n.typ+`_`:n.typ,mx,hx,n.f,n.br,!1),i&&u<22e5&&this.kegelAn(p,h,m,r.x+p*n.L/2,r.y+.22+h*n.L/2,r.z+m*n.L/2);continue}}let p=n.s+l>c.l&&f?this.ort(f.k,f.sp,n.s+l-c.l,n.eck=Object.assign(n.eck||{},{k:c,sp:n.sp}),n.q[1],a):this.ort(c,n.sp,n.s+l,n.vor,f,a);if(this.ort(c,n.sp,n.s-l,n.vor,f,o),n.s-l<0&&!n.vor&&(dx(c,0,c.spuren[n.sp],o),o.x+=c.da[0]*(n.s-l),o.z+=c.da[1]*(n.s-l)),n.um){let t=n.um,r=(t.x-n.pos.x)*n.pos.dx+(t.z-n.pos.z)*n.pos.dz;t.t+=e,n.uo=(n.uo||0)+Math.max(-1,Math.min(1,t.o-(n.uo||0)))*Math.min(1,e*(.25+n.v*.5)),(r<-n.L||t.t>25)&&(n.um=null)}else n.uo&&(n.uo*=Math.exp(-e*Math.min(1,n.v*.4)));if(n.uo){let e=p.x-o.x,t=p.z-o.z,r=Math.hypot(e,t)||1,i=n.uo;p.x-=t/r*i,p.z+=e/r*i,o.x-=t/r*i,o.z+=e/r*i,Math.abs(i)<.02&&(n.uo=0)}if(n.versatz){let t=n.versatz,r=t[2]*t[2]*(3-2*t[2]);p.x+=t[0]*r,p.z+=t[1]*r,o.x+=t[0]*r,o.z+=t[1]*r,t[2]-=Math.min(.02,n.v*e*.08),t[2]<=0&&(n.versatz=null)}let m=p.x-o.x,h=p.z-o.z,g=Math.hypot(m,h)||1,_=n.pos??={},v=_.dx,y=_.dz,b=(p.y-o.y)/g;_.x=(p.x+o.x)/2,_.y=(p.y+o.y)/2,_.z=(p.z+o.z)/2,_.dx=m/g,_.dz=h/g;let x=n.d2=(_.x-t.x)**2+(_.z-t.z)**2+(_.y-t.y)**2;if(v!==void 0&&e>0){let t=v*_.dz-y*_.dx;n.lenk=(n.lenk||0)*.9+.1*Math.max(-.6,Math.min(.6,Math.atan(t*2.7/Math.max(.02,n.v*e))))}if(n.roll=((n.roll||0)+n.v*e/.33)%6.28319,this.sicht&&n!==this.sicht&&x<14)continue;let S=this.setzeInstanz(x>yx&&this.M[n.typ+`_`]?n.typ+`_`:n.typ,p,o,n.f,n.br,!1);S>=0&&x<r&&n!==this.ohne&&this.fein.dazu(n.typ,this.fM.fromArray(this.M[n.typ].instanceMatrix.array,S),n.f.r,n.f.g,n.f.b,n.br,n.roll,n.lenk||0,(n.kz??=cx()*48|0)+100)&&this.M[n.typ].count--,i&&x<22e5&&this.kegelAn(_.dx,b,_.dz,_.x+_.dx*n.L/2,_.y+.22+b*n.L/2,_.z+_.dz*n.L/2)}for(let e of this.frei||[]){let n=e.hl*.6,a=e.pos.dx,o=e.pos.dz,s=((e.hv??e.y)-(e.hh??e.y))/2,c={x:e.x+a*n,y:e.y+s+.03,z:e.z+o*n},l={x:e.x-a*n,y:e.y-s+.03,z:e.z-o*n},u=this.setzeInstanz(e.typ,c,l,e.f,e.br,!1);if(u<0)continue;let d=this.M[e.typ].instanceMatrix.array.subarray(u,u+16),f=e.hb*.9,p=Y(e.x+o*f,e.z-a*f),m=Y(e.x-o*f,e.z+a*f),h=(Math.abs(e.y-(p+m)/2)<.5?Math.max(-.4,Math.min(.4,(p-m)/(2*f))):0)*.8-e.wank;for(let[t,n,r]of[[4,8,h],[0,4,e.nick]]){let e=Math.cos(r),i=Math.sin(r);for(let r=0;r<3;r++){let a=d[t+r],o=d[n+r];d[t+r]=a*e+o*i,d[n+r]=o*e-a*i}}let g=(e.x-t.x)**2+(e.z-t.z)**2+(e.y-t.y)**2;(this.sicht&&e!==this.sicht&&g<9||g<r&&this.fein.dazu(e.typ,this.fM.fromArray(d),e.f.r,e.f.g,e.f.b,e.br,e.roll,e.lenk,(e.kz||0)+(e.fahrer?100:0)))&&this.M[e.typ].count--,i&&e.fahrer&&this.kegelAn(a,s/n,o,e.x+a*e.hl,e.y+.24+s,e.z+o*e.hl,1.3)}this.wf??=new K(.82,.82,.78);let f=this.rf??=new K(.5,.02,.02);for(let t of this.zuege){this.zugSchritt(t,e),t.l*t.n;for(let e=0;e<t.n;e++){this.zurueck(t,e*t.l+t.l*.12,a),this.zurueck(t,e*t.l+t.l*.88,o),e===0&&(t.pos={x:a.x,y:a.y,z:a.z});{let n=a.x-o.x,r=a.z-o.z,i=Math.hypot(n,r)||1;(t.wag??=[]).length=t.n,t.wag[e]={x:(a.x+o.x)/2,y:(a.y+o.y)/2,z:(a.z+o.z)/2,dx:n/i,dz:r/i,l:a.tun?0:t.l}}let n=e===t.n-1,r=t.art===`tram`?`tram`:`zug`;this.setzeInstanz(r+(e===0||n?`K`:r===`tram`&&e===2?`P`:`M`),n?o:a,n?a:o,t.art===`tram`?t.f??=new K(.8+(t.nr=this.znr=(this.znr||0)+1)%4*.01,.82,.82):f,0,a.tun)}}this.fein.fertig(),this.kegel.count=this.kg,this.kegel.visible=i&&this.kg>0,hy(this.kegel.instanceMatrix,this.kg);for(let e in this.M){let t=this.M[e];t.visible=t.count>0,hy(t.instanceMatrix,t.count),hy(t.lack,t.count)}if((this.ta=(this.ta||0)+e)>.25){this.ta=0;let e=new cr,n=[new K(1,.05,.02),new K(1,.6,.05),new K(.05,.95,.35)];this.sig.forEach(([r,i,a,o,s],c)=>{if((i-t.x)**2+(o-t.z)**2>4e6)return;let l=this.phase(r);e.makeRotationY(s).setPosition(i-r.de[0]*.09,a+.76-l*.3,o-r.de[1]*.09),this.ampL.setMatrixAt(c,e),this.ampL.setColorAt(c,n[l])}),this.ampL.instanceMatrix.needsUpdate=!0,this.ampL.instanceColor.needsUpdate=!0}}},Ex={kompakt:[.88,1250,5,48,2.5],limousine:[.92,1550,6.3,62,2.8],kombi:[.92,1550,5.7,56,2.8],suv:[.95,1900,5.4,53,2.7],transporter:[.98,2300,3.7,41,3.1],bus:[1.27,12e3,1.9,24,6],lkw:[1.25,14e3,1.7,25,5.5]},e5={kompakt:`Kleinwagen`,limousine:`Limousine`,kombi:`Kombi`,suv:`SUV`,transporter:`Transporter`,bus:`Stadtbus`,lkw:`Lastwagen`},t5=9.81,n5=(e,t,n)=>Math.max(t,Math.min(n,e)),r5=e=>Math.atan2(Math.sin(e),Math.cos(e)),i5=(e,t)=>(e+5e3)*2e4+t+5e3,a5=(e,t,n)=>{let r=Y(e,t),i=cb(e,t);return i!==void 0&&i>r&&i<=n+1.1?i:r},o5=class{constructor(e,t,n,r,i){this.g=new Map,this.offen=[],this.strasse=new Map;for(let e of r.S.K)if(!e.r)for(let t=1;t<e.p.length;t++){let n=e.p[t-1],r=e.p[t],i=Math.ceil(e.s[t]-e.s[t-1])/10|0,a=-1;for(let o=0;o<=i+1;o++){let s=o/(i+1),c=i5(Math.floor((n[0]+(r[0]-n[0])*s)/20),Math.floor((n[1]+(r[1]-n[1])*s)/20));c!==a&&(this.strasse.get(c)||this.strasse.set(c,[]).get(c)).push([e,t]),a=c}}e.teile.forEach(t=>{t.T&&this.offen.push([t.T.x,t.T.z,()=>this.haus(t,e.A)])});let a=Ev/500;t.tiles.forEach((e,t)=>{e.n&&this.offen.push([wv+t%a*500+250,Tv-(t/a|0)*500-250,()=>{if(!e.P)return!1;for(let t=0;t<e.m;t++){let n=t*4,r=e.P[n+3];e.F[n+3]===4||this.naechste(e.P[n],e.P[n+2],1.2)||this.dazu([e.P[n],e.P[n+2],e.P[n],e.P[n+2],.1+r*.013,e.P[n+1]-2,e.P[n+1]+r,1])}}])});let o=(e,t,n)=>{let r=cb(e,t,void 0,void 0,1)??Y(e,t);this.dazu([e,t,e,t,n,r-1,r+7,1])};for(let e of n.lat)o(e[0],e[1],.1);for(let e of n.mast)o(e[0],e[1],.16);for(let e of r.lampen)o(e.lp.x,e.lp.z,.1);for(let e of i.k.values())for(let[t,n]of e.zaun)for(let e=1;e<n.length;e++){let[r,i]=[n[e-1],n[e]],a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.ceil(a/6);if(!(a<.3||a>300))for(let e=0;e<o;e++){let n=[e/o,(e+1)/o].map(e=>[r[0]+(i[0]-r[0])*e,r[1]+(i[1]-r[1])*e]),a=[(n[0][0]+n[1][0])/2,(n[0][1]+n[1][1])/2];if(this.naechste(...a,2.5))continue;let s=Y(...a);this.dazu([...n[0],...n[1],t===0?.35:.06,s-1,s+1.3,2])}}}dazu(e){let t=Math.hypot(e[2]-e[0],e[3]-e[1]),n=Math.ceil(t/5),r=-1;for(let t=0;t<=n;t++){let i=n?t/n:0,a=i5(Math.floor((e[0]+(e[2]-e[0])*i)/10),Math.floor((e[1]+(e[3]-e[1])*i)/10));a!==r&&(this.g.get(a)||this.g.set(a,[]).get(a)).push(e),r=a}}haus(e,t){if(Math.abs(e.T.x-750)<1&&Math.abs(e.T.z+750)<1)for(let e of h3){let t=Y(e[0],e[1]);this.dazu([...e,.1,t-2,t+15,1])}for(let n=0;n<e.nw;n++){let r=e.w0+n*9,i=[e.X(t[r+1]),e.Z(t[r+2])],a=[e.X(t[r+3]),e.Z(t[r+4])];if(n2((i[0]+a[0])/2,(i[1]+a[1])/2))continue;let o=e.Y(t[r+5]),s=Math.max(e.Y(t[r+6]),e.Y(t[r+7])),c=Math.hypot(a[0]-i[0],a[1]-i[1]);if(c<.15||s-o<.9||o>Y(i[0],i[1])+2.4)continue;let l=Math.ceil(c/4),u=!1;for(let e=0;e<=l&&!u;e++)u=this.naechste(i[0]+(a[0]-i[0])*e/l,i[1]+(a[1]-i[1])*e/l,1);u||this.dazu([...i,...a,.02,o,s,0])}}lade(e,t,n){for(let r=0;r<this.offen.length;r++){let[i,a,o]=this.offen[r];if(Math.max(Math.abs(i-e),Math.abs(a-t))<250+(n?120:300)){if(o()===!1)continue;if(this.offen.splice(r--,1),!n)return}}}um(e,t,n,r){let i=Math.floor((e+n)/10),a=Math.floor((t+n)/10);for(let o=Math.floor((e-n)/10);o<=i;o++)for(let e=Math.floor((t-n)/10);e<=a;e++){let t=this.g.get(i5(o,e));if(t)for(let e of t)r(e)}}naechste(e,t,n){let r=null,i=n,a=Math.floor(e/20),o=Math.floor(t/20),s=Math.ceil(n/20);for(let n=a-s;n<=a+s;n++)for(let a=o-s;a<=o+s;a++)for(let[o,s]of this.strasse.get(i5(n,a))||[]){if(o.t)continue;let n=o.p[s-1],a=o.p[s],c=a[0]-n[0],l=a[1]-n[1],u=n5(((e-n[0])*c+(t-n[1])*l)/(c*c+l*l||1),0,1),d=Math.hypot(e-n[0]-c*u,t-n[1]-l*u);d<i&&(i=d,r={k:o,s:o.s[s-1]+(o.s[s]-o.s[s-1])*u,d,dx:c,dz:l,y:n[2]+(a[2]-n[2])*u})}return r}strahl(e,t,n,r,i,a){let o=1,s=Math.hypot(r-e,a-n),c=Math.ceil(s/4),l=new Set;for(let s=0;s<=c;s++)this.um(e+(r-e)*s/c,n+(a-n)*s/c,1,s=>{if(s[7]||l.has(s))return;l.add(s);let c=r-e,u=a-n,d=s[2]-s[0],f=s[3]-s[1],p=c*f-u*d;if(Math.abs(p)<1e-6)return;let m=((s[0]-e)*f-(s[1]-n)*d)/p,h=((s[0]-e)*u-(s[1]-n)*c)/p;m>0&&m<o&&h>=0&&h<=1&&t+(i-t)*m<s[6]&&(o=m)});return o}},s5=class{constructor(){this.an=!0}start(){if(this.c)this.c.resume();else try{let e=this.c=new AudioContext,t=this.g=e.createGain();t.gain.value=.5,t.connect(e.destination);let n=this.f=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=420,this.m=e.createGain(),this.m.gain.value=0,n.connect(this.m).connect(t),this.o=[[1,`sawtooth`],[.5,`square`],[1.51,`triangle`]].map(([t,r])=>{let i=e.createOscillator();return i.type=r,i.k=t,i.frequency.value=40*t,i.connect(n),i.start(),i});let r=e.createBuffer(1,e.sampleRate,e.sampleRate),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=r,a.loop=!0;let o=e.createBiquadFilter();o.type=`bandpass`,o.frequency.value=1900,o.Q.value=5,this.r=e.createGain(),this.r.gain.value=0,a.connect(o).connect(this.r).connect(t);let s=e.createBiquadFilter();s.type=`lowpass`,s.frequency.value=500,this.w=e.createGain(),this.w.gain.value=0,a.connect(s).connect(this.w).connect(t),this.st=e.createGain(),this.st.gain.value=0;let c=e.createBiquadFilter();c.type=`lowpass`,c.frequency.value=900,a.connect(c).connect(this.st).connect(t),a.start()}catch{this.c=null}}bild(e,t,n,r){if(!this.c)return;let i=this.c.currentTime,a=Math.abs(e),o=[0,9,17,26,36,200].findIndex((e,t,n)=>a<n[t+1]),s=[0,9,17,26,36,80],c=34+92*n5((a-s[o]*.55)/(s[o+1]-s[o]*.55),0,1);for(let e of this.o)e.frequency.setTargetAtTime(c*e.k,i,.07);this.f.frequency.setTargetAtTime(260+t*620+c*3,i,.08),this.m.gain.setTargetAtTime(r?.1+t*.13:0,i,.08),this.r.gain.setTargetAtTime(r?n5(n-.25,0,1)*.3:0,i,.05),this.w.gain.setTargetAtTime(r?n5(a/60,0,1)*.4:0,i,.1),this.g.gain.setTargetAtTime(this.an?.5:0,i,.05)}stoss(e){if(!this.c||e<.8)return;let t=this.c.currentTime,n=this.st.gain;n.cancelScheduledValues(t),n.setValueAtTime(n5(e/9,.1,1.3),t),n.exponentialRampToValueAtTime(.001,t+.35),n.setValueAtTime(0,t+.36)}hupe(e,t=.16){if(this.c){if(e&&!this.h)this.h=[415,523].map(e=>{let n=this.c.createOscillator(),r=this.c.createGain();return n.type=`square`,n.frequency.value=e,r.gain.value=t*.3,n.connect(r).connect(this.g),n.start(),n});else if(!e&&this.h){for(let e of this.h)e.stop();this.h=null}}}still(){this.hupe(!1),this.c?.suspend()}},c5=class{constructor({huelle:e,vk:t,raum:n,geb:r,bm:i,strn:a,szene:o,netz:s,mobil:c}){Object.assign(this,{huelle:e,vk:t,raum:n,geb:r,bm:i,strn:a,szene:o,netz:s,mobil:c}),this.an=!1,this.wracks=[],this.t=new Set,this.kam=0,this.blickW=0,this.blickH=0,this.klang=new s5,this.geld=0,this.oberflaeche()}oberflaeche(){let e=this.d=document.createElement(`div`);e.id=`spiel`,e.hidden=!0,e.innerHTML=`<div id="sp-karte"><canvas width="336" height="336" aria-hidden="true"></canvas></div><div id="sp-tacho"><p id="sp-strasse"></p><p><b id="sp-v">0</b> km/h <span id="sp-limit" hidden></span></p></div><div id="sp-auftrag" role="status" hidden></div><div id="sp-knoepfe"><button type="button" data-k="ein">Aussteigen</button><button type="button" data-k="auftrag">Kurierfahrt</button><button type="button" data-k="kamera">Kamera</button><button type="button" data-k="zurueck">Auf die Straße</button><button type="button" data-k="ton">Ton aus</button><button type="button" data-k="ende">Beenden</button></div><p id="sp-hilfe"></p><div id="sp-tasten"><span><button type="button" data-t="links" aria-label="Nach links">◀</button><button type="button" data-t="rechts" aria-label="Nach rechts">▶</button></span><span><button type="button" data-t="hand" aria-label="Handbremse">Hand</button><button type="button" data-t="rueck" aria-label="Bremsen und rückwärts">▼</button><button type="button" data-t="vor" aria-label="Gas geben">▲</button></span></div>`,this.huelle.append(e);let t=t=>e.querySelector(t);this.e={karte:t(`canvas`).getContext(`2d`),strasse:t(`#sp-strasse`),v:t(`#sp-v`),limit:t(`#sp-limit`),auftrag:t(`#sp-auftrag`),hilfe:t(`#sp-hilfe`),ein:t(`[data-k=ein]`),ton:t(`[data-k=ton]`),kb:t(`[data-k=auftrag]`)};let n={ein:()=>this.wechsel(),auftrag:()=>this.auftragAnAus(),kamera:()=>{this.kam=(this.kam+1)%3},zurueck:()=>this.zurueck(),ton:()=>{this.klang.an=!this.klang.an,this.e.ton.textContent=this.klang.an?`Ton aus`:`Ton an`},ende:()=>this.ende()};e.querySelectorAll(`[data-k]`).forEach(e=>{e.onclick=()=>{n[e.dataset.k](),e.blur()}}),e.querySelectorAll(`[data-t]`).forEach(e=>{let t=e.dataset.t;e.onpointerdown=n=>{n.preventDefault(),e.setPointerCapture(n.pointerId),this.t.add(t),this.klang.start()},e.onpointerup=e.onpointercancel=e.onlostpointercapture=()=>this.t.delete(t),e.oncontextmenu=e=>e.preventDefault()});let r={KeyW:`vor`,ArrowUp:`vor`,KeyS:`rueck`,ArrowDown:`rueck`,KeyA:`links`,ArrowLeft:`links`,KeyD:`rechts`,ArrowRight:`rechts`,Space:`hand`,ShiftLeft:`schnell`,ShiftRight:`schnell`,KeyH:`hupe`},i={KeyF:`ein`,KeyE:`ein`,KeyJ:`auftrag`,KeyC:`kamera`,KeyR:`zurueck`,KeyM:`ton`,Escape:`ende`};addEventListener(`keydown`,e=>{if(!this.an||e.ctrlKey||e.metaKey||e.altKey)return;let t=r[e.code],a=i[e.code];(t||a)&&(e.preventDefault(),this.klang.start(),t?this.t.add(t):e.repeat||n[a]())}),addEventListener(`keyup`,e=>{r[e.code]&&this.t.delete(r[e.code])}),addEventListener(`blur`,()=>this.t.clear());let a=this.huelle.querySelector(`canvas`),o=null;a.addEventListener(`pointerdown`,e=>{this.an&&(o=[e.clientX,e.clientY])}),addEventListener(`pointermove`,e=>{this.an&&o&&(this.blickW+=(e.clientX-o[0])*.006,this.blickH=n5(this.blickH+(e.clientY-o[1])*.004,-.25,.9),o=[e.clientX,e.clientY],this.blickT=1.6)}),addEventListener(`pointerup`,()=>{o=null})}hilfe(e,t=9){this.e.hilfe.textContent=e,this.hz=t}start(e,t){if(this.an)return;this.fest??=new o5(this.geb,this.bm,this.strn,this.vk,this.raum);let n=this.vk.cars.filter(e=>e.pos?.dx!==void 0&&!e.k.t&&e.k.c<=5&&e.k.l>25&&Ex[e.typ][1]<2e3),r=n=>Math.hypot(n.pos.x-e,n.pos.z-t),i=null,a;for(let e of n)(!i||r(e)<r(i))&&(i=e);if(i)a=this.ausVerkehr(i);else{if(!this.fest.naechste(e,t,400))return;a=this.koerper(`kombi`,e,t,0,new K(.35,.02,.02))}this.an=!0,this.auto=a,this.fuss=null,a.fahrer=!0,this.fest.lade(a.x,a.z,!0),this.d.hidden=!1,this.huelle.classList.add(`spielt`),this.kw=a.yaw,this.camP=null,this.klang.start(),this.vk.frei=[a,...this.wracks],this.e.ein.textContent=`Aussteigen`,this.hilfe(this.mobil?`Links lenken, rechts Gas und Bremse. Ziehen dreht die Kamera.`:`W A S D oder Pfeile fahren · Leertaste Handbremse · F aussteigen · C Kamera · H Hupe · J Kurierfahrt · R zurück auf die Straße · Esc beenden`,14)}ende(){this.an&&(this.an=!1,this.t.clear(),this.auto&&this.ablegen(this.auto),this.auto=null,this.fuss=null,this.raum.ich=null,this.auftragWeg(),this.klang.still(),this.d.hidden=!0,this.huelle.classList.remove(`spielt`),this.beiEnde?.())}koerper(e,t,n,r,i,a){let[o,s,c,l,u]=Ex[e],d=xb[e]/2;return{typ:e,f:i,kz:a??Math.random()*48|0,x:t,z:n,yaw:r,y:a5(t,n,1e4),vx:0,vz:0,vy:0,w:0,hl:d,hb:o,m:s,I:s*(d*d+o*o)/3,a:c,vm:l,rs:u,L:d*2,br:0,roll:0,lenk:0,nick:0,wank:0,ruhe:0,pos:{x:t,y:0,z:n,dx:Math.cos(r),dz:Math.sin(r)}}}ausVerkehr(e){let t=e.k.cars[e.sp],n=t.indexOf(e);n>=0&&t.splice(n,1);let r=this.vk.cars.indexOf(e);r>=0&&(this.vk.cars.splice(r,1),this.vk.anz=-1);let i=e.pos,a=this.koerper(e.typ,i.x,i.z,Math.atan2(i.dz,i.dx),e.f,e.kz);return a.y=i.y,a.vx=i.dx*e.v,a.vz=i.dz*e.v,a.roll=e.roll||0,a.alt=e,a}ausParken(e,t){e.autos.splice(e.autos.indexOf(t),1),this.raum.alt.x=1e9;let n=this.koerper(t[3],t[0],t[1],-t[2],t[4],Math.abs(t[0]*7+t[1]*13|0)%48);return n.y=t.y??n.y,n}ablegen(e){for(e.fahrer=!1,e.ruhe=0,e.br=0,this.wracks.push(e);this.wracks.length>(this.mobil?12:28);)this.zurueckInVerkehr(this.wracks.shift())}zurueckInVerkehr(e){let t=e.alt;t&&(t.pos=null,t.steht=0,t.a=void 0,this.vk.setze(t,this.vk.cam)&&this.vk.cars.push(t))}wechsel(){if(this.auto){let e=this.auto,t;if(Math.hypot(e.vx,e.vz)>4){this.hilfe(`Zum Aussteigen erst anhalten`,3);return}for(let n of[-1,1]){let r=e.x-Math.sin(e.yaw)*n*(e.hb+.55),i=e.z+Math.cos(e.yaw)*n*(e.hb+.55),a=!0;if(this.fest.um(r,i,1,t=>{this.abstand(t,r,i)[0]<.35+t[4]&&e.y+1>t[5]&&e.y+.4<t[6]&&(a=!1)}),a){t=[r,i];break}}t||=[e.x-Math.cos(e.yaw)*(e.hl+.6),e.z-Math.sin(e.yaw)*(e.hl+.6)],this.ablegen(e),this.auto=null,this.fuss={typ:`fuss`,x:t[0],z:t[1],y:a5(...t,e.y),yaw:e.yaw,v:0,vy:0,ph:0,pos:{}},this.e.ein.textContent=`Einsteigen`,this.hilfe(this.mobil?`Geh zu einem Auto und tippe auf „Einsteigen“.`:`W A S D gehen · Umschalt rennen · F am Auto einsteigen, auch in fremde`,8);return}let e=this.fuss,t=null,n=5.5,r=(r,i,a,o)=>{let s=Math.hypot(r-e.x,i-e.z)-a*.5;s<n&&(n=s,t=o)};for(let e of this.wracks)r(e.x,e.z,e.hl,()=>(this.wracks.splice(this.wracks.indexOf(e),1),e));for(let e of this.vk.cars)e.pos?.dx!==void 0&&!e.k.t&&e.v<7&&r(e.pos.x,e.pos.z,e.L/2,()=>this.ausVerkehr(e));for(let[t,n]of this.geparkt(e.x,e.z,9))r(n[0],n[1],2,()=>this.ausParken(t,n));if(!t){this.hilfe(`Kein Auto in Reichweite`,3);return}let i=t();i.fahrer=!0,this.auto=i,this.fuss=null,this.raum.ich=null,this.e.ein.textContent=`Aussteigen`,this.hilfe(e5[i.typ],3)}geparkt(e,t,n){let r=[];for(let i of this.raum.k.values())if(!(Math.abs(i.x-e)>260+n||Math.abs(i.z-t)>260+n))for(let a of i.autos)Math.abs(a[0]-e)<n&&Math.abs(a[1]-t)<n&&r.push([i,a]);return r}zurueck(){let e=this.auto||this.fuss,t=this.fest.naechste(e.x,e.z,600);if(!t)return;let n=Math.hypot(t.dx,t.dz)||1,r=t.dx/n,i=t.dz/n;!t.k.o&&r*Math.cos(e.yaw)+i*Math.sin(e.yaw)<0&&(r=-r,i=-i);let a=t.k.spuren,o=a[a.length-1]||0,s=t.k.p,c=Math.max(1,t.k.s.findIndex(e=>e>=t.s)),l=s[c-1],u=s[c],d=(t.s-t.k.s[c-1])/(t.k.s[c]-t.k.s[c-1]||1);e.x=l[0]+(u[0]-l[0])*d-i*o,e.z=l[1]+(u[1]-l[1])*d+r*o,e.y=Math.max(a5(e.x,e.z,t.y+.5),Math.min(t.y,a5(e.x,e.z,t.y+.5)+.3)),e.yaw=Math.atan2(i,r),e.vx=e.vz=e.vy=e.w=e.v=0,this.kw=e.yaw,this.camP=null}abstand(e,t,n){let r=e[2]-e[0],i=e[3]-e[1],a=r*r+i*i,o=a?n5(((t-e[0])*r+(n-e[1])*i)/a,0,1):0,s=t-e[0]-r*o,c=n-e[1]-i*o;return[Math.hypot(s,c),s,c]}impuls(e,t,n,r,i,a,o){let s=t-e.x,c=n-e.z,l=e.vx-e.w*c,u=e.vz+e.w*s,d=l*r+u*i;if(d>=0)return 0;let f=s*i-c*r,p=-(1+a)*d/(1/e.m+f*f/e.I),m=-i,h=l*m+u*r,g=s*r-c*m,_=n5(-h/(1/e.m+g*g/e.I),-o*p,o*p);return e.vx+=(r*p+m*_)/e.m,e.vz+=(i*p+r*_)/e.m,e.w+=(f*p+g*_)/e.I,-d}aufSpur(e){let t=this.fest.naechste(e.x,e.z,5);if(!t||t.k.t||!t.k.spuren?.length)return!1;let n=Math.hypot(t.dx,t.dz)||1,r=this.vk.punktAuf(t.k,Math.max(.1,Math.min(t.k.l-.1,t.s)),0),i=-(e.x-r.x)*t.dz/n+(e.z-r.z)*t.dx/n;return Math.abs(e.y-r.y)>2.5?!1:t.k.spuren.some(e=>Math.abs(i-e)<.95)||(t.k.gegen?.spuren||[]).some(e=>Math.abs(i+e)<.95)}wand(e){e.fahrer&&(e.spt=(e.spt||0)+1)%4==1&&(e.spur=this.aufSpur(e));let t=Math.cos(e.yaw),n=Math.sin(e.yaw),r=e.hl-e.hb,i=e.hl>4?6:3;for(let a=0;a<i;a++){let o=r*(a/(i-1)*2-1),s=e.x+t*o,c=e.z+n*o;this.fest.um(s,c,e.hb+.5,t=>{if(e.y+1.2<t[5]||e.y+.35>t[6]||e.fahrer&&e.spur&&t[7]!==1)return;let[n,r,i]=this.abstand(t,s,c),a=e.hb+t[4];if(n>=a||n<1e-4)return;let o=r/n,l=i/n;e.x+=o*(a-n),e.z+=l*(a-n),s+=o*(a-n),c+=l*(a-n);let u=this.impuls(e,s-o*e.hb,c-l*e.hb,o,l,.18,.25);e.fahrer&&u>.8&&this.stoss(u)})}let a=lb(e.x,e.z,e.y);if(a&&a.q>a.w-e.hb){let t=a.q-(a.w-e.hb);if(Y(e.x+a.nx*1.5,e.z+a.nz*1.5)<e.y-1){e.x-=a.nx*t,e.z-=a.nz*t;let n=this.impuls(e,e.x+a.nx*e.hb,e.z+a.nz*e.hb,-a.nx,-a.nz,.1,.2);e.fahrer&&n>.8&&this.stoss(n)}}}stoss(e){this.klang.stoss(e),this.ruck=Math.min(.5,e*.03)}paar(e,t,n){let r=Math.hypot(e.hl,e.hb)+Math.hypot(t.hl,t.hb),i=e.x-t.x,a=e.z-t.z;if(i*i+a*a>r*r||Math.abs(e.y-t.y)>2.2)return 0;let o=[Math.cos(e.yaw),Math.sin(e.yaw)],s=[Math.cos(t.yaw),Math.sin(t.yaw)],c=1e9,l=null;for(let[n,r]of[o,[-o[1],o[0]],s,[-s[1],s[0]]]){let u=(e,t)=>Math.abs(e[0]*n+e[1]*r)*t.hl+Math.abs(-e[1]*n+e[0]*r)*t.hb,d=i*n+a*r,f=u(o,e)+u(s,t)-Math.abs(d);if(f<=0)return 0;f<c&&(c=f,l=d<0?[-n,-r]:[n,r])}let u=(e,t)=>[[1,1],[1,-1],[-1,1],[-1,-1]].map(([n,r])=>[e.x+t[0]*e.hl*n-t[1]*e.hb*r,e.z+t[1]*e.hl*n+t[0]*e.hb*r]),d=(e,t,n)=>{let r=e[0]-t.x,i=e[1]-t.z;return Math.abs(r*n[0]+i*n[1])<t.hl+.05&&Math.abs(-r*n[1]+i*n[0])<t.hb+.05},f=[...u(e,o).filter(e=>d(e,t,s)),...u(t,s).filter(t=>d(t,e,o))],p=f.length?f.reduce((e,t)=>e+t[0],0)/f.length:(e.x+t.x)/2,m=f.length?f.reduce((e,t)=>e+t[1],0)/f.length:(e.z+t.z)/2,h=n?1:t.m/(e.m+t.m);e.x+=l[0]*c*h,e.z+=l[1]*c*h,n||(t.x-=l[0]*c*(1-h),t.z-=l[1]*c*(1-h));let g=[p-e.x,m-e.z],_=[p-t.x,m-t.z],v=[e.vx-e.w*g[1],e.vz+e.w*g[0]],y=[t.vx-t.w*_[1],t.vz+t.w*_[0]],b=(v[0]-y[0])*l[0]+(v[1]-y[1])*l[1];if(b>=0)return 0;let x=+!n,S=g[0]*l[1]-g[1]*l[0],C=_[0]*l[1]-_[1]*l[0],w=-1.2*b/(1/e.m+S*S/e.I+x*(1/t.m+C*C/t.I));return e.vx+=l[0]*w/e.m,e.vz+=l[1]*w/e.m,e.w+=S*w/e.I,x&&(t.vx-=l[0]*w/t.m,t.vz-=l[1]*w/t.m,t.w-=C*w/t.I),e.w=n5(e.w,-5,5),t.w=n5(t.w,-5,5),t.ruhe=0,-b}bewege(e,t,n,r,i,a){let o=Math.cos(e.yaw),s=Math.sin(e.yaw),c=e.vx*o+e.vz*s,l=-e.vx*s+e.vz*o,u=e.y>e.hy+.25,d=e.gras?.62:1,f=n5((e.hv-e.hh)/(e.hl*1.2),-1,1)||0;if(!u){let o=Math.abs(c),s=0;n&&(s+=c<-.5?8.5*n:e.a*n*(1-(o/e.vm)**2)*(e.gras?.7:1)),r&&(s-=c>.5?9*d*r:c>-9?e.a*.6*r:0),s-=t5*f/Math.sqrt(1+f*f),c+=s*t;let u=.12+9e-4*c*c+(e.gras?.5+o*.05:0)+(a?6*d:0)+(e.fahrer?!n&&!r?.7:0:7);!n&&!r&&o<.6&&(u+=6),c-=Math.sign(c)*Math.min(Math.abs(c),u*t);let p=i*(.62/(1+(o/11)**1.7)+.012);e.lenk+=n5(p-e.lenk,-2.4*t,2.4*t);let m=c*Math.tan(e.lenk)/e.rs,h=10.5*d*(a?1.35:1);m=n5(m,-h/Math.max(3,o),h/Math.max(3,o)),e.w+=(m-e.w)*Math.min(1,t*(e.fahrer?a?5:9:2.2));let g=(a?3.6:13)*d;e.rutsch=n5(Math.abs(l)/5,0,1)+(a&&o>4?.5:0),l-=Math.sign(l)*Math.min(Math.abs(l),g*t),e.nick+=(n5(n*e.a-(c>.5?r*8:0),-8,6)*.0055-e.nick)*Math.min(1,t*6),e.wank+=(n5(e.w*c*.0065,-.07,.07)-e.wank)*Math.min(1,t*6)}e.yaw+=e.w*t;let p=Math.cos(e.yaw),m=Math.sin(e.yaw);if(u)e.x+=e.vx*t,e.z+=e.vz*t;else{let n=c*o-l*s,r=c*s+l*o;e.vx=n,e.vz=r,e.x+=n*t,e.z+=r*t}e.roll=(e.roll+c*t/.33)%6.28319,e.v=c,e.x=n5(e.x,wv+60,wv+Ev-60),e.z=n5(e.z,ty+60,Tv-60);let h=e.hl*.6,g=a5(e.x+p*h,e.z+m*h,e.y),_=a5(e.x-p*h,e.z-m*h,e.y);e.hv=g,e.hh=_;let v=(g+_)/2;e.hy=v,e.vy-=t5*t,e.y+=e.vy*t,e.y<=v+.04&&(e.vy<-5&&e.fahrer&&this.stoss(-e.vy*.8),e.y+=(v-e.y)*Math.min(1,t*22),e.y<v-.4&&(e.y=v-.4),e.vy=n5(c*f,-12,12)),e.br=r&&c>.5||a||e.fahrer&&Math.abs(c)<.3?1:0}nass(e,t,n){for(let r of this.netz.wasser){r.box??=(()=>{let e=[1e9,-1e9,1e9,-1e9];for(let t=0;t<r.o.length;t+=2)e[0]=Math.min(e[0],r.o[t]),e[1]=Math.max(e[1],r.o[t]),e[2]=Math.min(e[2],r.o[t+1]),e[3]=Math.max(e[3],r.o[t+1]);return e})();let i=r.box;if(e<i[0]||e>i[1]||t<i[2]||t>i[3])continue;let a=n=>{let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2)n[i+1]>t!=n[a+1]>t&&e<(n[a]-n[i])*(t-n[i+1])/(n[a+1]-n[i+1])+n[i]&&(r=!r);return r};if(a(r.o)&&!(r.i||[]).some(a)&&n<Y(e,t)+.6)return!0}return!1}tunnel(e,t){if(this.tz=Math.max(0,(this.tz||0)-t),!(this.tz||Math.hypot(e.vx,e.vz)<3)){this.tun??=this.vk.S.K.filter(e=>e.t&&e.l>100);for(let t of this.tun)for(let n of[0,1]){let r=n?[...t.p].reverse():t.p,i=r[0];if(Math.abs(i[0]-e.x)>14||Math.abs(i[1]-e.z)>14||Math.hypot(i[0]-e.x,i[1]-e.z)>13)continue;let a=Math.hypot(r[1][0]-i[0],r[1][1]-i[1]),o=(r[1][0]-i[0])/a,s=(r[1][1]-i[1])/a;if((e.vx*o+e.vz*s)/Math.hypot(e.vx,e.vz)<.7)continue;let c=r.at(-1),l=r.at(-2),u=Math.hypot(c[0]-l[0],c[1]-l[1]),d=(c[0]-l[0])/u,f=(c[1]-l[1])/u;this.dunkel||(this.dunkel=document.createElement(`div`),this.dunkel.style.cssText=`position:absolute;inset:0;background:#07090b;opacity:0;pointer-events:none;transition:opacity .35s;z-index:3`,this.huelle.append(this.dunkel));let p=this.dunkel;p.style.opacity=1,this.tz=6,this.hilfe(this.vk.strn[t.name]||`Tunnel`,4),setTimeout(()=>{if(this.auto!==e){p.style.opacity=0;return}let t=Math.max(12,Math.hypot(e.vx,e.vz));e.x=c[0]+d*16,e.z=c[1]+f*16;let n=this.fest.naechste(e.x,e.z,30);e.y=a5(e.x,e.z,(n?n.y:c[2])+.5),e.yaw=Math.atan2(f,d),e.vx=d*t,e.vz=f*t,e.vy=e.w=0,this.kw=e.yaw,this.camP=null,this.fest.lade(e.x,e.z,!0),setTimeout(()=>{p.style.opacity=0},500)},380);return}}}schritt(e){if(!this.an&&!this.wracks.length)return;this.an&&this.auto&&this.tunnel(this.auto,e);let t=this.vk;this.an&&this.eingabe();let n=this.auto,r=n||this.fuss,i=Math.max(1,Math.ceil(e/.009)),a=e/i;r&&(this.fest.lade(r.x,r.z),(this.tn=(this.tn||0)-e)<0&&(this.tn=.12,this.strasse=this.fest.naechste(r.x,r.z,26),n&&(n.gras=!(this.strasse&&this.strasse.d<this.strasse.k.w/2+3)&&cb(n.x,n.z)===void 0),this.nahP=n?this.geparkt(n.x,n.z,22):[],this.nass(r.x,r.z,r.y)?(this.nz=(this.nz||0)+1,this.nz>8&&(this.nz=0,this.zurueck(),this.hilfe(`Aus dem Wasser gezogen`,4))):this.nz=0));let o=this.ein||{},s=[],c=[];if(this.an&&r){for(let e of t.cars)e.pos?.dx!==void 0&&!e.k.t&&Math.abs(e.pos.x-r.x)<30&&Math.abs(e.pos.z-r.z)<30&&s.push(e);for(let e of t.zuege)for(let t of e.wag||[])Math.abs(t.x-r.x)<40&&Math.abs(t.z-r.z)<40&&c.push({x:t.x,y:t.y,z:t.z,yaw:Math.atan2(t.dz,t.dx),vx:t.dx*e.v,vz:t.dz*e.v,w:0,hl:t.l/2,hb:e.art===`tram`?1.18:1.45,m:1e6,I:1e8})}for(let e=0;e<i;e++){if(n){this.bewege(n,a,o.gas,o.bremse,o.lenk,o.hand),this.wand(n);for(let e=s.length-1;e>=0;e--){let t=s[e],r=t.pos,[i,a]=Ex[t.typ];if(Math.hypot(r.x-n.x,r.z-n.z)>n.hl+t.L/2+1.5)continue;let o=t.L/2,c={x:r.x,y:r.y,z:r.z,yaw:Math.atan2(r.dz,r.dx),vx:r.dx*t.v,vz:r.dz*t.v,w:0,hl:o,hb:i,m:a,I:a*(o*o+i*i)/3},l={...n},u=this.paar(l,c,!1);if(u>1.2){let r=this.ausVerkehr(t);Object.assign(r,{x:c.x,z:c.z,vx:c.vx,vz:c.vz,w:c.w}),Object.assign(n,{x:l.x,z:l.z,vx:l.vx,vz:l.vz,w:l.w}),s.splice(e,1),this.ablegen(r),this.stoss(u)}else c.vx=r.dx*t.v,c.vz=r.dz*t.v,c.x=r.x,c.z=r.z,c.w=0,this.paar(n,c,!0)}for(let e=this.nahP.length-1;e>=0;e--){let[t,r]=this.nahP[e];if(Math.hypot(r[0]-n.x,r[1]-n.z)>n.hl+4)continue;let i=this.nahP[e][2]??=this.koerper(r[3],r[0],r[1],-r[2],r[4],0),a=this.paar(n,i,!1);if(a||i.x!==r[0]){let n=this.ausParken(t,r);Object.assign(n,{x:i.x,z:i.z,vx:i.vx,vz:i.vz,w:i.w,y:i.y}),this.nahP.splice(e,1),this.ablegen(n),this.stoss(a)}}for(let e of c){let t=this.paar(n,e,!0);t>.8&&this.stoss(t),e.x+=e.vx*a,e.z+=e.vz*a}}for(let e of this.wracks){if(n){let t=this.paar(n,e,!1);t>.8&&this.stoss(t)}if(e.schlaf){if(e.vx||e.vz||e.w)e.schlaf=!1;else continue}this.bewege(e,a,0,0,0,!1),this.wand(e);for(let t of this.wracks)t!==e&&!(t.schlaf&&e.schlaf)&&this.paar(e,t,!1);e.br=0,Math.hypot(e.vx,e.vz)<.05&&Math.abs(e.w)<.02&&Math.abs(e.y-e.hy)<.06&&(e.vx=e.vz=e.w=0,e.schlaf=!0)}this.fuss&&this.gehe(this.fuss,a,o,s,c)}for(let t=this.wracks.length-1;t>=0;t--){let n=this.wracks[t];n.schlaf&&(n.ruhe+=e);let r=this.vk.cam,i=r?Math.hypot(n.x-r.x,n.z-r.z):0;n.ruhe>5&&n.alt&&this.weiter(n)?this.wracks.splice(t,1):n.ruhe>10&&i>220&&(this.wracks.splice(t,1),this.zurueckInVerkehr(n))}let l=n?[n,...this.wracks]:this.wracks;for(let e of l){let t=Math.cos(e.yaw),n=Math.sin(e.yaw);Object.assign(e.pos,{x:e.x,y:e.y,z:e.z,dx:t,dz:n})}if(t.frei=l,t.hind=l.map(e=>({x:e.x,y:e.y,z:e.z,vx:e.vx,vz:e.vz,hl:e.hl,hb:e.hb,c:Math.cos(e.yaw),s:Math.sin(e.yaw)})),this.fuss){let e=this.fuss;e.pos={x:e.x,y:e.y,z:e.z,dx:Math.cos(e.yaw),dz:Math.sin(e.yaw)},t.hind.push({x:e.x,y:e.y,z:e.z,vx:0,vz:0,hl:.5,hb:.5,c:1,s:0})}this.an&&(this.raum.weg=n&&Math.hypot(n.vx,n.vz)>.5?n:null,this.raum.ich=this.fuss,this.klang.bild(n?n.v:0,o.gas||0,n?.rutsch||0,!!n),this.klang.hupe(this.t.has(`hupe`)&&!!n),this.anzeige(e))}weiter(e){let t=e.alt,n=this.fest.naechste(e.x,e.z,6);if(!n||n.k.t)return!1;let r=Math.hypot(n.dx,n.dz)||1,i=(n.dx*Math.cos(e.yaw)+n.dz*Math.sin(e.yaw))/r,a=i>0?n.k:n.k.gegen;if(!a||Math.abs(i)<.97)return!1;let o=i>0?n.s:a.l-n.s,s=n.dx/r*Math.sign(i),c=n.dz/r*Math.sign(i),l=0,u=2.2,d=this.vk.punktAuf(a,o,0),f=-(e.x-d.x)*c+(e.z-d.z)*s;if(a.spuren.forEach((e,t)=>{let n=Math.abs(e-f);n<u&&(u=n,l=t)}),u>=2.2||o<5||o>a.l-5||a.cars[l].some(e=>Math.abs(e.s-o)<9))return!1;let p=this.auto;if(p&&Math.hypot(p.x-e.x,p.z-e.z)<6)return!1;let m=this.vk.punktAuf(a,o,a.spuren[l]);return Object.assign(t,{k:a,sp:l,s:o,v:0,a:void 0,nv:0,q:[],vor:null,steht:0,versatz:[e.x-m.x,e.z-m.z,1],pos:{...e.pos}}),a.cars[l].push(t),this.vk.plane(t),this.vk.cars.push(t),!0}gehe(e,t,n,r,i){let a=n.gas-n.bremse,o=n.lenk,s=0;if(a||o){let n=this.kw+Math.atan2(o,a);e.yaw+=r5(n-e.yaw)*Math.min(1,t*10),s=this.t.has(`schnell`)||this.mobil?5.6:2.1}e.v+=(s-e.v)*Math.min(1,t*9),e.x+=Math.cos(e.yaw)*e.v*t,e.z+=Math.sin(e.yaw)*e.v*t,e.ph+=e.v*t*(e.v>3?2.6:3.7),this.fest.um(e.x,e.z,1,t=>{if(e.y+1.5<t[5]||e.y+.4>t[6])return;let[n,r,i]=this.abstand(t,e.x,e.z),a=.3+t[4];n<a&&n>1e-4&&(e.x+=r/n*(a-n),e.z+=i/n*(a-n))});let c=(t,n,r,i,a,o)=>{let s=e.x-t,c=e.z-n,l=s*r+c*i,u=-s*i+c*r,d=a+.3-Math.abs(l),f=o+.3-Math.abs(u);d<=0||f<=0||(d<f?(e.x+=r*d*Math.sign(l),e.z+=i*d*Math.sign(l)):(e.x-=i*f*Math.sign(u),e.z+=r*f*Math.sign(u)))};for(let t of r)Math.abs(t.pos.y-e.y)<2&&c(t.pos.x,t.pos.z,t.pos.dx,t.pos.dz,t.L/2,Ex[t.typ][0]);for(let t of i)Math.abs(t.y-e.y)<2&&c(t.x,t.z,Math.cos(t.yaw),Math.sin(t.yaw),t.hl,t.hb);for(let e of this.wracks)c(e.x,e.z,Math.cos(e.yaw),Math.sin(e.yaw),e.hl,e.hb);let l=lb(e.x,e.z,e.y);l&&l.q>l.w-.35&&Y(e.x+l.nx,e.z+l.nz)<e.y-1&&(e.x-=l.nx*(l.q-l.w+.35),e.z-=l.nz*(l.q-l.w+.35));let u=a5(e.x,e.z,e.y);e.vy-=t5*t,e.y+=e.vy*t,e.y<=u+.05&&(e.y=u,e.vy=0)}eingabe(){let e=this.t,t=this.ein={gas:+e.has(`vor`),bremse:+e.has(`rueck`),lenk:e.has(`rechts`)-e.has(`links`),hand:e.has(`hand`)},n=navigator.getGamepads?.()[0];if(n?.connected){let e=e=>n.buttons[e]?.value||0,r=e=>Math.abs(n.axes[e]||0)>.12?n.axes[e]:0;this.auto?(t.gas=Math.max(t.gas,e(7)),t.bremse=Math.max(t.bremse,e(6))):(t.gas=Math.max(t.gas,-r(1)),t.bremse=Math.max(t.bremse,r(1))),t.lenk=n5(t.lenk+r(0),-1,1),t.hand||=e(0)>.5,r(2)&&(this.blickW+=r(2)*.04,this.blickT=1.2);let i=e(3)>.5;i&&!this.gp&&this.wechsel(),this.gp=i}}kamera(e,t,n){let r=this.auto,i=r||this.fuss,a=r?Math.hypot(r.vx,r.vz):0;this.blickT=Math.max(0,(this.blickT||0)-e),!this.blickT&&r&&a>3&&(this.blickW*=Math.exp(-e*2.5),this.blickH*=Math.exp(-e*2.5));let o=r?a>2.5&&r.v>0?+Math.atan2(r.vz,r.vx):r.yaw:this.fuss.yaw;r?this.kw+=r5((a>2.5&&r.v>0?r.yaw+r5(o-r.yaw)*.55:r.yaw)-this.kw)*(1-Math.exp(-e*4.2)):this.ein?.gas&&!this.blickT&&(this.kw+=r5(o-this.kw)*(1-Math.exp(-e*1.3))),!r&&this.blickW&&(this.kw+=this.blickW,this.blickW=0),this.ruck=(this.ruck||0)*Math.exp(-e*7);let s=this.ruck*(Math.random()-.5),c=this.kw+(r?this.blickW:0),l=Math.cos(c),u=Math.sin(c),d=this.camP,f=r&&this.kam===2;if(this.nah=f,f){let e=Math.cos(r.yaw),i=Math.sin(r.yaw),a=r.typ===`bus`||r.typ===`lkw`,o=r.typ===`bus`?5.9:r.typ===`lkw`?5.2:r.typ===`transporter`?1.35:.72,c=a?2.3:r.typ===`transporter`?1.72:r.typ===`suv`?1.52:1.36,l=((r.hv??0)-(r.hh??0))/(r.hl*1.2);t.position.set(r.x+e*o+i*.1,r.y+c+l*o+s,r.z+i*o-e*.1);let u=r.yaw+this.blickW;n.set(t.position.x+Math.cos(u)*30,t.position.y-1.4+l*28,t.position.z+Math.sin(u)*30)}else{let o=r?r.L:0,c=r?(o*.95+3.6)*(this.kam===1?1.75:1)+a*.035:this.kam===1?6.5:3.9,f=(r?(o>7?4.4:2.35)*(this.kam===1?1.7:1):2.05)+this.blickH*c,p=i.y+(r?1.2:1.5),m=i.x-l*c,h=i.z-u*c,g=i.y+f,_=Math.max(.12,this.fest.strahl(i.x,p+.3,i.z,m,g,h)-.06);this.zug=this.zug===void 0||_<this.zug?_:this.zug+(_-this.zug)*Math.min(1,e*3),this.cy=d&&Math.abs((this.cy??g)-g)<6?this.cy+(g-this.cy)*(1-Math.exp(-e*9)):g;let v=this.zug,y=n5(((r?r.hl+1.6:1.1)/c-v)*2.5,0,1);t.position.set(i.x+(m-i.x)*v,p+(this.cy-p)*v+y*(r?2.6:.7)+s,i.z+(h-i.z)*v),this.camP=!0;let b=r?5+a*.1:2.5;n.set(i.x+l*b,p+(this.cy-g)*.6+(r?.15:.1),i.z+u*b)}return t.lookAt(n),{fov:r?54+Math.min(16,a*.32):52}}auftragAnAus(){this.auftrag?(this.auftragWeg(),this.hilfe(`Kurierfahrt abgebrochen`,3)):this.neuerAuftrag()}auftragWeg(){this.auftrag=null,this.e.auftrag.hidden=!0,this.e.kb.setAttribute(`aria-pressed`,!1),this.saeule&&(this.saeule.visible=!1)}neuerAuftrag(){let e=this.auto||this.fuss,t=null;for(let n=0;n<400;n++){let n=this.vk.S.K[Math.random()*this.vk.S.K.length|0],r=n.p[n.p.length>>1],i=Math.hypot(r[0]-e.x,r[1]-e.z);if(n.t||n.name===void 0||n.c<3||n.l<30||i<450||i>2200||cb(r[0],r[1])!==void 0)continue;let a=this.weg(e,n);if(a){t={k:n,x:r[0],z:r[1],y:r[2],name:this.vk.strn[n.name],weg:a.p,l:a.l};break}}t?(t.t=25+t.l/9.5,t.lohn=5+Math.round(t.l/120),this.auftrag=t,this.e.kb.setAttribute(`aria-pressed`,!0),this.saeule??=(()=>{let e=new bs(new il(6,6,60,32,1,!0).translate(0,30,0),new hd({transparent:!0,depthWrite:!1,side:2,vertexShader:`varying float h; void main(){ h=position.y/60.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying float h; void main(){ gl_FragColor=vec4(1.,.62,.12,pow(1.-h,3.)*.6); }`}));return e.frustumCulled=!1,this.szene.add(e),e})(),this.saeule.position.set(t.x,t.y-1,t.z),this.saeule.visible=!0):this.hilfe(`Hier in der Nähe gibt es gerade keinen Auftrag`,4)}weg(e,t){let n=this.fest.naechste(e.x,e.z,200);if(!n)return null;let r=this.vk.S,i=new Map,a=new Map,o=[],s=(e,t)=>{let n=o.push([e,t])-1;for(;n;){let e=n-1>>1;if(o[e][0]<=o[n][0])break;[o[e],o[n]]=[o[n],o[e]],n=e}},c=()=>{let e=o[0],t=o.pop();if(o.length){o[0]=t;let e=0;for(;;){let t=e*2+1;if(t>=o.length||(t+1<o.length&&o[t+1][0]<o[t][0]&&t++,o[e][0]<=o[t][0]))break;[o[t],o[e]]=[o[e],o[t]],e=t}}return e};for(let e of[n.k,n.k.gegen])e&&(i.set(e,0),s(0,e));let l=null;for(;o.length;){let[e,n]=c();if(!(e>i.get(n))){if(n===t||n===t.gegen){l=n;break}for(let t of r.aus[n.b]){if(t===n.gegen||n.verb?.has(t.ei))continue;let r=e+t.l/t.v;r<(i.get(t)??1e9)&&(i.set(t,r),a.set(t,n),s(r,t))}}}if(!l)return null;let u=[],d=0;for(let e=l;e;e=a.get(e))u.unshift(e),d+=e.l;return{p:u,l:d}}anzeige(e){let t=this.auto||this.fuss,n=this.auto,r=this.e;this.hz>0&&(this.hz-=e)<=0&&(r.hilfe.textContent=``);let i=this.auftrag;if(i){i.t-=e;let r=Math.hypot(i.x-t.x,i.z-t.z),a=n?Math.abs(n.v):0;if(r<13&&a<5)this.geld+=i.lohn,this.hilfe(`Geliefert! +${i.lohn} €`,5),this.neuerAuftrag();else if(i.t<=0)this.auftragWeg(),this.hilfe(`Zu spät, der Auftrag ist verfallen`,5);else if((this.tw=(this.tw||0)+e)>2.5){this.tw=0;let e=this.weg(t,i.k);e&&(i.weg=e.p)}}if((this.ta=(this.ta||0)+e)<.1)return;this.ta=0;let a=Math.round(n?Math.abs(n.v)*3.6:this.fuss.v*3.6),o=this.strasse,s=(e,t)=>{e.textContent!==t&&(e.textContent=t)};s(r.v,String(a)),s(r.strasse,o&&o.d<o.k.w/2+8&&o.k.name!==void 0?this.vk.strn[o.k.name]:``);let c=n&&o&&o.d<o.k.w/2+3?o.k.tempo:0;r.limit.hidden=!c,c&&(s(r.limit,String(c)),r.limit.classList.toggle(`zu`,a>c+5));let l=this.auftrag;r.auftrag.hidden=!l,l&&s(r.auftrag,`Paket für ${l.name}: ${Math.round(Math.hypot(l.x-t.x,l.z-t.z)/10)*10} m, ${Math.max(0,Math.ceil(l.t))} s. Verdient: ${this.geld} €`),this.karte(t)}karte(e){let t=this.e.karte,n=-this.kw-Math.PI/2;if(t.setTransform(1,0,0,1,0,0),t.fillStyle=`#23282d`,t.fillRect(0,0,336,336),t.translate(168,208),t.rotate(n),t.scale(.72,.72),t.translate(-e.x,-e.z),t.lineCap=t.lineJoin=`round`,!this.kl||Math.hypot(this.kl.x-e.x,this.kl.z-e.z)>25){let t=new Set,n=Math.floor(e.x/20),r=Math.floor(e.z/20);for(let e=n-15;e<=n+15;e++)for(let n=r-15;n<=r+15;n++)for(let[r]of this.fest.strasse.get(i5(e,n))||[])t.add(r);this.kl={x:e.x,z:e.z,K:[...t].sort((e,t)=>t.c-e.c)}}let r=e=>{t.beginPath(),e.p.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.stroke()};t.fillStyle=`#35576b`;for(let n of this.netz.wasser)if(!(!n.box||n.box[1]<e.x-320||n.box[0]>e.x+320||n.box[3]<e.z-320||n.box[2]>e.z+320)){t.beginPath();for(let e=0;e<n.o.length;e+=2)e?t.lineTo(n.o[e],n.o[e+1]):t.moveTo(n.o[e],n.o[e+1]);t.fill()}for(let e of this.kl.K)t.strokeStyle=e.c<=3?`#d8d0bd`:`#8d959c`,t.lineWidth=e.c<=3?11:7,r(e);let i=this.auftrag;if(i){t.strokeStyle=`#e3a63b`,t.lineWidth=9;for(let e of i.weg)r(e)}t.fillStyle=`#6fa8c8`;for(let n of this.vk.cars)n.pos&&Math.abs(n.pos.x-e.x)<300&&Math.abs(n.pos.z-e.z)<300&&(t.beginPath(),t.arc(n.pos.x,n.pos.z,4,0,7),t.fill());if(i){let n=i.x-e.x,r=i.z-e.z,a=Math.min(1,165/Math.hypot(n,r));t.fillStyle=`#e3a63b`,t.beginPath(),t.arc(e.x+n*a,e.z+r*a,15,0,7),t.fill()}t.translate(e.x,e.z),t.rotate(e.yaw),t.fillStyle=`#fff`,t.strokeStyle=`#1c1f23`,t.lineWidth=3,t.beginPath(),t.moveTo(19,0),t.lineTo(-13,12),t.lineTo(-7,0),t.lineTo(-13,-12),t.closePath(),t.fill(),t.stroke()}},l5=e=>document.getElementById(e),u5=l5(`jena`),d5=new URLSearchParams(location.search),f5=matchMedia(`(prefers-reduced-motion: reduce)`).matches,p5=matchMedia(`(pointer: coarse)`).matches||innerWidth<700;d5.get(`ui`)===`0`&&u5.classList.add(`ohne-ui`);var m5={innenstadt:[`Innenstadt`,[130,-600],750,24,205],paradies:[`Paradies`,[480,-80],520,20,130],westviertel:[`Westviertel`,[-500,60],620,24,60],lobeda:[`Lobeda`,[2150,4450],950,24,200],saaletal:[`Saaletal`,[600,300],4300,22,190],fuchsturm:[`Fuchsturm`,[2740,-108],420,14,115]},h5=(e,t)=>{l5(`ladebalken`).style.width=e+`%`,t&&(l5(`ladetext`).textContent=t)},g5=()=>new Promise(e=>setTimeout(e));(async function(){let e=new S0({canvas:l5(`szene`),antialias:!0,powerPreference:`high-performance`,logarithmicDepthBuffer:!1}),t=Math.min(devicePixelRatio,p5?1.5:1.75);e.setPixelRatio(t),e.shadowMap.enabled=!0,e.shadowMap.type=1,e.toneMapping=4,e.toneMappingExposure=.96,function(e){let t=e.getContext(),n=t.drawElements,r=t.drawArrays;t4=t.getExtension(`WEBGL_multi_draw`),t.drawElements=function(e,r,i,a){let o=e4;if(!o)return n.call(t,e,r,i,a);if(e4=null,o.n){if(t4)t4.multiDrawElementsWEBGL(e,o.c,0,i,o.o,0,o.n);else for(let r=0;r<o.n;r++)n.call(t,e,o.c[r],i,o.o[r])}},t.drawArrays=function(e,n,i){let a=e4;if(!a)return r.call(t,e,n,i);if(e4=null,a.n){if(t4)t4.multiDrawArraysWEBGL(e,a.s,0,a.c,0,a.n);else for(let n=0;n<a.n;n++)r.call(t,e,a.s[n],a.c[n])}}}(e);let n=new bi,r=new ep(42,1,2,32e3);n.fog=new yi(0xb9cbd3,6e-5),X.sonne.value=new W(0,1,0),X.himmel.value=new K(.5,.6,.7);let i=new rp(0xffffff,3),a=new hf(0xbfd4e6,7039576,1.2);i.castShadow=!0,i.shadow.mapSize.setScalar(p5?2048:4096),i.shadow.bias=-6e-4,i.shadow.normalBias=.6,n.add(i,i.target,a);let o=new bs(new sd(26e3,32,20),new hd({side:1,depthWrite:!1,fog:!1,uniforms:{oben:{value:new K},unten:{value:new K},glut:{value:new K},uSonne:X.sonne,uNacht:X.nacht,uZeit:X.zeit},vertexShader:`varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 d; uniform vec3 oben,unten,glut,uSonne; uniform float uNacht,uZeit; float h(vec3 p){p=fract(p*vec3(.1031,.103,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);} float h2(vec2 p){return h(vec3(p,1.7));} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
    void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(unten,oben,pow(smoothstep(0.,.75,y),.55)); float s=max(dot(v,uSonne),0.); c+=glut*(pow(s,6.)*.35+pow(s,60.)*.5)*(1.-uNacht); c+=vec3(1.,.93,.8)*smoothstep(.99985,.99995,s)*6.*(1.-uNacht);
    if(v.y>.03){ vec2 p=v.xz/(v.y+.12)*1.5+uZeit*.004; float w=n(p)*.5+n(p*2.1)*.27+n(p*4.3)*.14+n(p*8.7)*.09; w=smoothstep(.5,.8,w)*smoothstep(.03,.25,v.y); vec3 wc=mix(unten*1.12+glut*.25*pow(s,3.),unten*.8,.3); c=mix(c,wc,w*.62*(1.-uNacht*.75)); vec3 g=floor(v*230.); c+=step(.9975,h(g))*uNacht*(1.-w)*smoothstep(.05,.3,v.y)*.7; } gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));o.renderOrder=-1,n.add(o),h5(8);let s=async e=>JSON.parse(new TextDecoder().decode(await ay(e))),c=0,l=e=>e.then(e=>(h5(8+ ++c*5.6),e));X.rausch.value=T3(),X.horizont.value=new K(.6,.65,.7);let[u,d,f,p,m,h,g,v,y,b,x,S,C]=await Promise.all([ay(`gelaende.bin`),ay(`umland.bin`),ay(`gebaeude.bin`),ay(`baeume.bin`),s(`netz.bin`),E2(`luft/stadt.webp`),E2(`luft/umland.webp`,!0),fetch(iy+`fein.json?v=myakgciw`).then(e=>e.json()),w2(`himmelslicht.webp`),ay(`raum.bin`),ay(`belag.bin`),C2(`material.webp`,p5),ay(`strassen.bin`)].map(l));sy(new Uint16Array(u)),X.ao.value=y,X.mat.value=S;let w=new S8(C,p5);X.lampen.value=function(e,t){let n=document.createElement(`canvas`);n.width=Ev/4,n.height=ey/4;let r=n.getContext(`2d`);r.fillStyle=`#000`,r.fillRect(0,0,n.width,n.height),r.globalCompositeOperation=`lighter`;let i=document.createElement(`canvas`);i.width=i.height=16;let a=i.getContext(`2d`),o=a.createRadialGradient(8,8,0,8,8,8);o.addColorStop(0,`rgba(255,255,255,.75)`),o.addColorStop(.35,`rgba(255,255,255,.28)`),o.addColorStop(1,`rgba(255,255,255,0)`),a.fillStyle=o,a.fillRect(0,0,16,16);let s=(e,t,n)=>{let a=n/4;r.drawImage(i,(e-wv)/4-a,(t-ty)/4-a,2*a,2*a)};for(let[e,n,r,i]of t){let t=i===1?1.6:i===0?.7:0;s(e+Math.cos(r)*t,n+Math.sin(r)*t,i===1?20:17)}let c=new Tc(n);return c.colorSpace=``,c}(m,w.lat),function(e){for(let t of e.strasse.edges){if(!t.o||t.c>4)continue;let e=[];for(let n=0;n<t.p.length;n+=2)e.push([t.p[n],t.p[n+1]]);let n=([e,t])=>t>y6||t<b6?0:e>v6.westkante(t)-2&&e<v6.gleisW(t)+1.5?1:e>v6.gleisO(t)-1.5&&e<v6.ostkante(t)+2.5?2:0;if(e.filter(n).length<e.length*.6||Math.abs(e.at(-1)[1]-e[0][1])<4)continue;let r=[e[0]];for(let t=1;t<e.length;t++){let n=e[t-1],i=e[t],a=Math.max(1,Math.ceil(Math.hypot(i[0]-n[0],i[1]-n[1])/6));for(let e=1;e<=a;e++)r.push([n[0]+(i[0]-n[0])*e/a,n[1]+(i[1]-n[1])*e/a])}t.p=r.flatMap(e=>{let t=n(e),r=e[1];return t===1?[(v6.westkante(r)+v6.gleisW(r))/2,r]:t===2?[r>-396?(v6.gleisO(r)+v6.ostkante(r))/2:(v6.gleisO(r)+v6.ostkante(r)-1.35)/2,r]:e}),delete t.y}}(m),h5(84,`Gebäude werden gesetzt`),await g5();let T=new p2(n,v,h,g,new Uint16Array(d),p5,x,w,e),D=function(e,t,n,r){let i=new Uint16Array(e),a=function(e){let t=new _d({side:2}),n={value:function(){let e=new Float32Array(6*w3.length*4);w3.forEach((t,n)=>e.set([t.cw,t.ww,t.wh,t.br,t.tiefe,t.fasche,t.sockel,t.teil,t.eg,t.band,t.wand,t.laden,...S3(t.sockelF),t.egPutz,...S3(t.rahmen),t.loggia,...S3(t.fascheF),t.oben],n*6*4));let t=new Ss(e,6,w3.length,E,_);return t.needsUpdate=!0,t}()};return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{uLampen:X.lampen,uAO:X.ao,uNacht:X.nacht,uHimmel:X.himmel,uHorizont:X.horizont,uSonne:X.sonne,uStil:n,uSchrift:{value:t6()},uRausch:X.rausch,uMat:X.mat}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aA,aB,aC,aD; varying vec3 vA; varying vec3 vW; flat varying vec4 vB,vC,vD; flat varying vec3 vT;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vA=vec3(aA.xy*.01,aA.w*.01); vB=vec4(aB.x*.01,aA.z*.01,aB.z*.001,aB.w*.01); vC=aC; vD=aD; vW=(modelMatrix*vec4(position,1.)).xyz; vT=normalize(vec3(normal.z,0.,-normal.x));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vA; varying vec3 vW; flat varying vec4 vB,vC,vD; flat varying vec3 vT; uniform vec3 uHimmel,uHorizont,uSonne; uniform sampler2D uStil,uRausch,uSchrift; ${o2} ${s2} ${c2} ${n6}
      vec3 leucht=vec3(0.), nReveal=vec3(0.); float sonneM=1., aoM=1., revealM=0.;
      float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      vec4 st(int k){ return texelFetch(uStil,ivec2(k,int(vC.a*255.+.5)),0); }
      float kante(vec2 p,vec2 h){ vec2 d=abs(p)-h; return max(d.x,d.y); }
      float oeff(vec2 p,vec2 h,float bogen){ if(bogen<.5) return kante(p,h); if(bogen>1.5){ float s=h.x*.3, R=(h.x*h.x+s*s)/(2.*s); return max(kante(p,h),p.y>h.y-s-.3?length(p-vec2(0.,h.y-R))-R:-9.); } float r=h.x, y=h.y-r; return p.y>y?length(vec2(p.x,p.y-y))-r:kante(vec2(p.x,p.y),vec2(h.x,h.y+9.)*vec2(1.,1.))>0.?abs(p.x)-h.x:max(abs(p.x)-h.x,-h.y-p.y); }`).replace(`#include <map_fragment>`,`
      vec4 T0=st(0),T1=st(1),T2=st(2),T3=st(3),T4=st(4),T5=st(5); float seed=vD.x, flag=vD.y*255.+.5, nG=floor(vD.z*255.+.5); int F=int(flag);
      bool brand=(F&1)!=0, strasse=(F&2)!=0, laden=(F&4)!=0, balk=(F&8)!=0, trauf=(F&16)!=0; float u=vA.x, v=vA.y, top=vA.z, v0=vB.x, L=vB.y, fh=vB.z, tuer=vB.w; int wt=int(T2.z+.5);
      vec3 N=normalize(cross(vT,vec3(0.,1.,0.))); vec3 D=normalize(vW-cameraPosition); float dN=-dot(D,N); if(dN<0.){ dN=-dN; } dN=max(dN,.06); vec2 dt=vec2(dot(D,vT),D.y)/dN; float sN=dot(uSonne,N); vec2 stg=vec2(dot(uSonne,vT),uSonne.y)/max(sN,.05); float sonnig=step(.02,sN);
      float d=distance(vW,cameraPosition); vec2 g1=vec2(length(vec2(dFdx(u),dFdy(u))),length(vec2(dFdx(v),dFdy(v)))); float px=max(max(g1.x,g1.y),.002); vec4 ra=texture2D(uRausch,vec2(u,v)*.045+seed*7.), rb=texture2D(uRausch,vec2(u*.9,v*.06)+seed*3.);
      vec3 wandF=vC.rgb; float sX=float((int(seed*255.+.5)*13)%97);
      // Lange Fronten sind meist mehrere Häuser: eigene Farbe je Abschnitt
      if((int(vC.a*255.+.5)==1||int(vC.a*255.+.5)==2)&&vB.y>26.){ float nS=floor(vB.y/17.+.5), k=floor(vA.x/vB.y*nS), q=hs(vec2(k+sX,3.7)), e=dot(vC.rgb,vec3(.33)); vec3 P=q<.2?vec3(.80,.66,.38):q<.36?vec3(.80,.78,.72):q<.5?vec3(.62,.66,.52):q<.64?vec3(.72,.50,.38):q<.78?vec3(.84,.74,.54):q<.88?vec3(.56,.60,.62):vec3(.74,.60,.52); wandF=mix(vC.rgb,P*P*mix(.85,1.1,hs(vec2(k,sX))),.8); }
      // Jedes Haus weicht etwas vom Grundmuster seines Stils ab
      int sI=int(vC.a*255.+.5), sN2=int(seed*255.+.5); bool frei=sI<4||sI==5||sI==6||sI==7||sI==15; if(frei){ float q1=float((sN2*37)%16)/15., q2=float((sN2*53)%11)/10., q3=float((sN2*29)%13)/12., q4=float((sN2*71)%17)/16.; T0.x*=.84+.36*q1; T0.y*=.82+.4*q2; T0.z*=.88+.24*q3; if(sI<4||sI==7){ T1.y*=.4+1.1*q4; T5.xyz=mix(T5.xyz,wandF*(q1<.5?1.25:.72),step(.45,q3)*.75); if(q4>.78) T4.xyz=vec3(.13,.075,.04); else if(q4>.7) T4.xyz=vec3(.05,.09,.06); } T3.xyz*=.7+.55*q2; }
      // Neuere Bauten: vier Arten von Außenhaut statt überall grauer Platten
      int art2=0; float gr0=dot(wandF,vec3(.333)), satt=(max(wandF.r,max(wandF.g,wandF.b))-min(wandF.r,min(wandF.g,wandF.b)))/(gr0+.01); if(sI==6||sI==13||sI==15||sI==5||sI==8){ float q5=float((sN2*61)%19)/18., q6=float((sN2*43)%23)/22.; if(sI==6||sI==13) art2=q5<.3?1:q5<.62?2:q5<.76?3:0; else if(sI==5||sI==15) art2=q5<.55?1:2;
        if(satt<.32&&sI!=8){ vec3 P=q6<.2?vec3(.80,.77,.70):q6<.36?vec3(.80,.72,.58):q6<.5?vec3(.76,.76,.75):q6<.62?vec3(.76,.63,.51):q6<.74?vec3(.74,.78,.74):q6<.86?vec3(.82,.72,.50):vec3(.72,.74,.78); if(art2==1||art2==2) wandF=P*P*(1.+.2*q5); else if(art2==3) wandF=q6<.5?vec3(.26,.105,.06):vec3(.2,.16,.13); else wandF*=1.08; }
        if(art2==1||art2==2) wt=0; else if(art2==3) wt=2; if(q6>.45) T4.xyz=vec3(.05,.055,.06); }
      // Zellen und Geschosse
      float nC=max(1.,floor(L/T0.x+.35)), cw=L/nC, i=clamp(floor(u/cw),0.,nC-1.), x=u-(i+.5)*cw, w=v-.35, r=floor(w/fh), y=w-r*fh; vec2 cell=vec2(i,r); float h=hs(cell+seed*7.31), h2=hs(cell*1.7+seed*3.3);
      float hx=min(T0.y,cw-.45)*.5, br=T0.w, wh=min(T0.z,fh-br-.3), tiefe=T1.x, bogen=0.; int teil=int(T1.w+.5), eg=int(T2.x+.5); float art=0.; // 0 Fenster, 1 Schaufenster, 2 Tür, 3 Tor, 4 Loggia
      bool da=L>1.7&&!brand&&r<nG, giebel=false; if(r>=nG){ giebel=true; da=L>4.&&!brand&&T2.z<.5&&top-(r*fh+.35+br+wh)>.7&&(mod(nC,2.)<.5?abs(i+.5-nC*.5)<1.:abs(i+.5-nC*.5)<.6)&&r<nG+2.; hx*=.85; }
      if(r<0.){ da=da&&v0<-fh*.75&&r*fh+.35+br>v0+.6; } if(r*fh+.35+br+.2<v0) da=false; if(T2.z>2.5&&T2.z<3.5&&h<.35) da=false;
      if(da&&r==0.&&!giebel){ if(laden||(eg==1&&(strasse||h>.4))){ art=1.; hx=cw*.5-.28; br=.35; wh=max(1.8,min(fh-1.15,2.9)); tiefe=.32; teil=3; } else if(eg==2){ bogen=1.; hx=min(cw*.5-.45,1.15); br=1.; wh=fh-1.75; tiefe*=1.5; } else if(eg==3) da=false;
        else if(eg==4&&(strasse||wt==3)&&h>.45){ art=3.; hx=min(cw*.5-.25,1.9); br=0.; wh=min(fh-.5,wt==3?4.:2.15); tiefe=.14; } }
      if(eg==1&&r>0.){ hx=min(cw*.5-.3,1.05); br=.9; wh=min(1.5,fh-1.4); teil=1; } if(T5.w>.5&&r==nG-1.){ br=.05; wh=fh-1.15; hx=.62; }
      if(T0.z>4.&&!giebel){ bogen=1.; if(L<3.4) da=false; hx=min(.95,cw*.28); br=max(1.6,fh*.2); wh=min(fh*.62,13.); if(fh<4.5){ wh=fh*.5; hx*=.6; } tiefe=.55; }
      bool bg=(sI==22||(sI==1&&seed>.72))&&da&&art<.5&&!giebel; if(bg) bogen=sI==22&&r==nG-1.&&nG>1.?1.:2.;
      if(balk&&T4.w>.5&&r>=(0.)&&da&&mod(i,3.)<.5+step(.5,seed)&&cw>2.2){ art=4.; hx=cw*.5-.12; br=.0; wh=fh-.22; tiefe=1.25; }
      float tm=tuer>0.?tuer:(strasse&&!laden&&L>7.&&T2.z<2.5&&eg==0?(floor(nC*.5)+.5)*cw:-99.); if(L>1.7&&!brand&&tm>0.&&r==0.&&abs(u-tm)<cw*.5+.4){ float dx=u-tm; if(abs(dx)<.95){ da=true; art=2.; bogen=0.; x=dx; hx=.68; br=-.35; wh=min(fh-.2,2.55); tiefe=.3; } else if(abs(x-dx)<cw&&abs(tm-(i+.5)*cw)<hx+.85) da=false; }
      vec2 mi=vec2(0.,br+wh*.5), hw=vec2(hx,wh*.5), p=vec2(x,y)-mi; float sd=da?oeff(p,hw,bogen):9.; float aa=px*.75; float cov=da?clamp(.5-sd/(2.*aa),0.,1.):0.;
      // Wandfläche
      vec3 c=wandF; float fein=1.-smoothstep(.012,.05,px), mittel=1.-smoothstep(.06,.22,px); bool stein=(r==0.&&T3.w>.05&&!giebel)||v<T1.z; vec3 grund=c; if(v<T1.z) c=T3.rgb; else if(r<=0.&&T3.w>.05) c=mix(c,T3.rgb*1.12,T3.w);
      if(wt==1||(stein&&T3.w+T1.z>.6)){ c*=mt3(vec2(u+seed*5.,v)/(v<T1.z?3.:2.6),2.); c*=.92+.14*ra.g; }
      else if(wt==2&&!(v<T1.z)){ c*=mix(vec3(1.),mt3(vec2(u+seed*5.,v)/1.15,4.),.8); }
      else if(wt==3){ float k=u*6.2832/.3; c*=1.+.13*cos(k)*mittel*fein; c*=.95+.08*rb.r; }
      else if(wt==4&&!(v<T1.z)){ float e=min(min(cw*.5-abs(x),y),fh-y); float bn=hs(vec2(floor((i+.5)*.5),r)+seed); c*=.965+.06*bn*mittel; c*=mix(vec3(1.),mt3(vec2(u+seed*9.,v)/4.,10.),.45); c*=1.-.22*(1.-smoothstep(.012,.012+px,e))*(1.-smoothstep(.05,.35,px)); }
      if(wt==0&&!stein) c*=mix(vec3(1.),mt3(vec2(u+seed*9.,v)/3.7,3.),.85);
      if(wt!=5){ c*=.88+.24*ra.a; c*=mix(1.,.93+.14*texture2D(uRausch,vec2(u,v)*.9).b,fein); c*=1.-.16*smoothstep(.55,.9,rb.r)*smoothstep(3.,0.,top-v); c*=mix(.74+.2*ra.g,1.,smoothstep(0.,.9,v-v0-.35+ra.r*.5)); }
      if(art2==2&&!giebel&&r>=0.&&!stein&&!brand&&L>4.){ float yb=y-br, imB=clamp(yb/px+.5,0.,1.)*clamp((wh-yb)/px+.5,0.,1.)*clamp((L*.5-.45-abs(u-L*.5))/px+.5,0.,1.); float q7=float((sN2*31)%7)/6.; vec3 pf=q7<.25?vec3(.045,.05,.055):q7<.45?vec3(.19,.075,.04):q7<.65?vec3(.3,.29,.27):q7<.85?vec3(.16,.115,.07):vec3(.06,.1,.13); float ft=abs(fract((u+cw*.25)/(cw*.5))-.5)*cw*.5; pf*=(.86+.28*hs(vec2(floor((u+cw*.25)/(cw*.5)),r)+seed))*(.9+.2*ra.g); pf*=1.-.6*(1.-smoothstep(.008,.012+px,ft))*(1.-smoothstep(.04,.2,px)); c=mix(c,pf,imB); }
      if(art2==1&&!stein&&!giebel){ float yf=min(y,fh-y); c*=1.-.3*(1.-smoothstep(.01,.016+px,yf))*(1.-smoothstep(.04,.25,px)); }
      if(art2>0||wt==4){ float ls=smoothstep(.42,.8,rb.r)*smoothstep(4.,0.,top-v); c*=1.-.2*ls; }
      // Gesimse, Faschen, Fensterbänke, Schlagschatten
      float sch=1.; if(T2.y>.05&&r>=1.&&!giebel&&(r==1.||T2.y>.6)){ float b=y+.02, hb=.2; float k=clamp((b+px*.5)/px,0.,1.)*clamp((hb-b)/px+.5,0.,1.); c=mix(c,T5.rgb,k*.85); float sl=.16*stg.y; float un=fh-y; } if(T2.y>.05&&!giebel&&r>=0.&&(r==0.||T2.y>.6)&&r<nG-1.){ float un=fh-y-.02; sch=min(sch,1.-.8*sonnig*clamp((.15*stg.y-un)/px+.5,0.,1.)*step(0.,un)); aoM*=1.-.25*smoothstep(.35,0.,un); }
      float ue=T1.y>.0?.35:.2; if(trauf){ float t=top-v; sch=min(sch,1.-.85*sonnig*clamp((ue*stg.y-t)/(px+.04)+.5,0.,1.)); aoM*=1.-.35*smoothstep(1.1,0.,t); }
      if(da&&art<1.5){ float fb=T1.y*step(art,.5); if(fb>.01&&(!giebel)){ float sf=bogen>.5?sd-fb:kante(p-vec2(0.,fb*.3),hw+vec2(fb,fb*1.)); float k=clamp(.5-sf/(2.*aa),0.,1.); c=mix(c,T5.rgb*(.95+.1*ra.g),k*.92); vec2 q=p-vec2(0.,fb*.3)+stg*.05; }
        float bk=y-br; float inb=step(abs(x),hx+.09+fb); float kb=inb*clamp((bk+.075)/px+.5,0.,1.)*clamp(-bk/px+.5,0.,1.); c=mix(c,mix(T5.rgb,vec3(.5),.4),kb); sch=min(sch,1.-.6*sonnig*step(abs(x),hx+.07+fb)*step(bk,-.075)*clamp((bk+.075+.1*stg.y)/px+.5,0.,1.)); c*=1.-.1*step(abs(x),hx)*smoothstep(-1.2,-.08,bk)*step(bk,-.075)*rb.g;
        if(T2.w>.01&&!giebel&&hs(vec2(seed,3.))<T2.w&&r>=0.&&cw>ww()*2.){ float a=abs(x)-hx-.02, lb=hx*.95; float k=clamp(a/px+.5,0.,1.)*clamp((lb-a)/px+.5,0.,1.)*clamp((hw.y-abs(p.y))/px+.5,0.,1.); vec3 lf=seed<.33?vec3(.05,.12,.07):seed<.66?vec3(.16,.07,.035):vec3(.1,.13,.16); lf*=.75+.35*step(.45,fract(y*14.))*fein+.15*(1.-fein); c=mix(c,lf,k); } }
      if(bg&&sI==22&&sd<.27&&p.y>hw.y-hx*(bogen>1.5?.36:1.05)){ float R=bogen>1.5?hx*1.817:hx; vec2 e=p-vec2(0.,hw.y-R); float wk=atan(e.x,e.y)*(R+.13)/.085; float fu=smoothstep(.1,.1+px*12.,abs(fract(wk)-.5)); vec3 zb=mix(wandF*.62,wandF*1.25,step(.5,fract(floor(wk)*.5)))*(.9+.2*ra.g); zb=mix(wandF*.85,zb,fein); c=mix(c,mix(vec3(.45,.42,.37),zb,mix(1.,fu,fein)),clamp((.25-sd)/px+.5,0.,1.)*.9); if(abs(e.x)<.11) c=mix(c,T5.rgb,.8); }
      if(laden&&r==0.&&L>1.7){ float a=y-(br+wh)-.12, sh=clamp(fh-(br+wh)-.2,.3,.55); float k=clamp(a/px+.5,0.,1.)*clamp((sh-a)/px+.5,0.,1.)*step(abs(u-L*.5),L*.5-.2); float lb=L/max(1.,floor(L/max(cw*2.,5.))); float q=floor(seed*8.+floor(u/lb)*3.); float ls0=(fract(u/lb)-.5)*lb, lx=abs(ls0); k*=step(lx,max(1.25,lb*(.22+.2*fract(q*.61)))); vec3 sf=.5+.5*cos(6.283*(q*.137+vec3(0.,.33,.67))); sf=mix(vec3(.1,.1,.11),mix(vec3(.2),sf,.55)*.42,step(.55,fract(q*.37))); vec2 tq=vec2(.5+sign(dot(cross(D,vec3(0.,1.,0.)),vT))*ls0/(sh*4.),a/sh); float tx=0.; if(tq.x>0.&&tq.x<1.&&tq.y>0.&&tq.y<1.){ float nr=mod(q*7.+floor(u/lb)*5.+sX,24.); tx=textureLod(uSchrift,vec2((mod(nr,2.)+tq.x)*.5,1.-(floor(nr*.5)+1.-tq.y)/12.),max(0.,log2(px*233.))).r; } vec3 tf=hs(vec2(q,2.))<.7?vec3(.85,.83,.78):vec3(.8,.62,.25); c=mix(c,mix(sf,tf,tx),k*.92); leucht+=k*mix(sf,tf*1.2,tx)*uNacht*.9; }
      // Öffnung: Laibung, Rahmen, Scheibe, Raum dahinter
      float offen=cov*(1.-smoothstep(.45,1.3,px)); vec3 glasD=vec3(0.), glasL=vec3(0.);
      if(cov>.001){ vec2 q=p+dt*tiefe; float sq=oeff(q,hw,bogen); bool inn=sq<0.; float fw=.065; vec3 inC=vec3(.03);
        if(art>3.5){ // Loggia mit Brüstung
          vec3 bru=mix(wandF,.5+.5*cos(6.283*(floor(seed*5.)*.21+vec3(.05,.38,.62))),.28)*.95; float bh=y-.98; if(y<1.02&&y>.02){ inn=false; glasD=bru*(.93+.1*ra.g); revealM=0.; sonneM=1.; }
          else { vec2 hq=vec2(hx,wh*.5); if(inn){ float yy=q.y+mi.y; float fen=max(abs(q.x+hx*.15)-hx*.62,max(yy-2.25,-yy+.1)); glasD=wandF*.8; if(fen<0.){ glasD=vec3(.05,.06,.07); float fr2=step(-.07,fen)+step(abs(q.x+hx*.3),.05); glasD=mix(glasD,vec3(.8),min(1.,fr2)); vec3 R=reflect(D,N); glasL=(1.-min(1.,fr2))*spiegelung(R,vW)*.14; leucht+=(1.-min(1.,fr2))*vec3(1.,.72,.4)*step(.6,h2)*uNacht*.8; } } else { glasD=wandF*.78; } vec2 sq2=q+stg*tiefe; sonneM=sonnig*step(oeff(sq2,hw,0.),0.)*step(.98-.0,(q+stg*tiefe).y+mi.y); aoM*=.55; } }
        else if(!inn){ // Laibung
          vec2 e=vec2(hw.x-abs(q.x),hw.y-abs(q.y)); revealM=1.; nReveal=e.x<e.y&&bogen<.5?vT*-sign(q.x):vec3(0.,-sign(q.y),0.); glasD=mix(grund,T5.rgb,T1.y>.01?1.:.0)*.92; if(T2.z>4.5) glasD=T4.rgb; vec2 zz=p+dt*tiefe*.5; vec2 s2=zz+stg*tiefe*.5; aoM*=.72; if(nReveal.y>.5) glasD*=.95; float ss=dot(uSonne,nReveal); sonneM=step(0.,ss)*step(0.,sN); }
        else { float jal=0.; vec3 jalF=vec3(0.); float ri=-sq; float rah=1.-clamp((ri-fw)/px+.5,0.,1.); float sp=9.; vec2 n0=vec2(q.x,q.y/hw.y);
          if(teil==1) sp=abs(q.x)-.045; else if(teil==2){ float ok=hw.y*.38; sp=min(q.y<ok?abs(q.x)-.04:9.,abs(q.y-ok)-.045); } else if(teil==3){ float k=max(1.,floor(hw.x*2./1.25+.5)), b=hw.x*2./k; float z=abs(fract((q.x+hw.x)/b+.5)-.5)*b; sp=z-.035; if(art<.5) sp=min(sp,abs(q.y+hw.y*.45)-.03); } else if(teil==4){ sp=min(abs(q.x)-.035,abs(q.y+hw.y*.12)-.045); } else if(teil==5){ float z=abs(fract((q.y+hw.y)/.52+.5)-.5)*.52; sp=min(abs(q.x)-.035,z-.014); if(hw.x>.9) sp=min(sp,abs(abs(q.x)-hw.x*.5)-.018); }
          rah=max(rah,1.-clamp(sp/px+.5,0.,1.)); vec3 rf=T4.rgb;
          vec2 s2=q+stg*tiefe; sonneM=sonnig*clamp(.5-oeff(s2,hw,bogen)/(px+.02),0.,1.);
          if(art<.5&&!giebel&&(sI==4||sI==5||sI==6||sI==7||sI==15||sI==21)){ float zu=h2<.42?0.:h<.3?.9:h*.7, un=hw.y-zu*2.*hw.y; if(zu>0.&&q.y>un&&ri>fw*.6){ float la=abs(fract(q.y/.075)-.5)*2.; jal=1.; jalF=(sI==7||seed<.6?vec3(.52,.53,.53):seed<.8?vec3(.5,.45,.36):vec3(.2,.21,.22))*mix(.82,mix(.5,1.08,la),1.-smoothstep(.015,.06,px)); if(q.y<un+.05) jalF*=.7; } }
          if(art>1.5){ rf=art>2.5?mix(vec3(.55),vec3(.2,.24,.28),step(.5,seed)):(seed<.3?vec3(.13,.07,.035):seed<.55?vec3(.05,.09,.07):seed<.8?vec3(.6):vec3(.16,.17,.18)); float pan=art>2.5?step(.06,abs(fract(q.y*2.)-.5)*.5):1.; bool gl=art<2.5&&(q.y>hw.y-.5||(abs(q.x)<hw.x*.55&&q.y>-.1&&seed>.4)); if(gl) rah=max(1.-clamp((ri-fw)/px+.5,0.,1.),0.); else { rah=1.; rf*=mix(.8,1.,pan); } }
          vec3 raum; float an=0.; { // Raum hinter der Scheibe
            float tz=art>.5?5.:3.6; vec3 rd=vec3(dt,1.); vec2 lo=vec2(-cw*.5,-(br+wh*.5)+.0)+vec2(.05,0.), hi=vec2(cw*.5,fh-(br+wh*.5)-.25); vec2 tt=max((lo-q)/rd.xy,(hi-q)/rd.xy); float t=min(min(tt.x,tt.y),tz); vec3 hp=vec3(q,0.)+rd*t; vec3 wf=mix(vec3(.55,.5,.42),vec3(.62,.6,.58),h2)*(.55+.45*hs(vec2(h,seed)));
            if(t>tz-.001){ vec2 mb=hp.xy; float mo=step(hs(floor(mb*vec2(1.4,1.1)+cell*3.)+h),.45)*step(mb.y,lo.y+1.7); wf*=mix(1.,.35,mo); if(art>.5&&art<1.5){ float hy=mb.y-lo.y, rw=floor(hy/.42), ry=fract(hy/.42)*.42; wf=vec3(.6,.58,.54); if(hy<2.1&&hs(vec2(seed,cell.x*.37))<.75){ float k=hs(vec2(floor(mb.x/.17),rw)+seed*5.), hu=hs(vec2(rw,floor(mb.x/1.1))+seed); vec3 wa=mix(vec3(.55,.5,.42),.5+.5*cos(6.283*(hu+k*.12+vec3(0.,.33,.67))),.3)*(.45+.4*k); wf=ry<.035?vec3(.55,.45,.33):ry<.12+.22*k?wa:vec3(.16,.15,.14); } } } else if(t==tt.y){ wf=hp.y>0.?vec3(.7):vec3(.22,.17,.12); } raum=wf*exp(-hp.z*(art==1.?.2:.38));
            if(art==1.){ vec2 f=q+dt*.6; float gy=f.y-lo.y-.0, j=floor(f.x/.8), fx=(fract(f.x/.8)-.5)*.8, k=hs(vec2(j,3.)+cell*1.3+seed), k2=hs(vec2(j,7.)+cell+seed); vec3 wa=mix(vec3(.6,.56,.5),.5+.5*cos(6.283*(k2+vec3(0.,.33,.67))),.3); gy-=.55; if(gy<0.) raum=vec3(.5,.48,.45)*(gy>-.04?1.25:.8); else if(hs(vec2(seed,.77))<.4&&k<.6){ float ko=length(vec2(fx,(gy-1.55)*.85))-.085, to=max(abs(fx)-.17+.05*abs(gy-1.2),abs(gy-1.08)-.36), be=max(abs(abs(fx)-.07)-.06,abs(gy-.38)-.38); if(ko<0.) raum=vec3(.62,.58,.54); else if(to<0.) raum=wa*.6; else if(be<0.) raum=mix(vec3(.06,.07,.1),vec3(.4,.36,.3),step(.6,k2)); } else if(k>.25&&k<.8){ float hh2=.18+.55*k2, st=step(.5,fract(gy/.19*.5)); if(abs(fx)<.2+.09*k-.05*floor(gy/.19)&&gy<hh2) raum=wa*(.5+.22*st)*(1.-.5*step(fract(gy/.19),.07)); } else if(k>.9&&abs(fx)<.24&&abs(gy-1.1)<.36) raum=abs(gy-1.18)<.1?vec3(.75):wa*.7; } }
          float vor=step(art,.5)*step(T2.z,2.5)*step(.35,h2); float vh=(abs(q.x)>hw.x*(.45+.4*h)||h2>.86)?vor:0.; vec3 stoff=mix(vec3(.72,.7,.66),vec3(.6,.52,.42),h)*(.86+.14*sin(q.x*42.)*fein);
          float tagl=clamp(dot(uHimmel,vec3(.4)),0.,1.); an=step(art==1.?.12:(wt==4||T0.y>2.2?.62:.6),h2)*uNacht; vec3 lf=mix(vec3(1.,.6,.27),vec3(1.,.85,.62),h); if(art==1.||T0.y>2.2) lf=mix(vec3(1.,.86,.66),vec3(.9,.95,1.),step(.6,h));
          vec3 drin=mix(raum*tagl*.55+vec3(.02,.026,.032)*tagl,stoff*tagl*.5,vh*.8); vec3 R=reflect(D,normalize(N+vec3(h-.5,(h2-.5)*.7,h2-.5)*.035)); float fr=.17+.78*pow(1.-min(dN,1.),4.); if(wt==5) fr=max(fr,.42); vec3 sp3=spiegelung(R,vW); sp3+=vec3(1.,.9,.72)*pow(max(dot(R,uSonne),0.),900.)*18.*(1.-uNacht);
          glasL=(1.-rah)*(drin*(1.-fr)+sp3*fr); vec3 li=mix(raum*2.1,stoff*1.1,vh*.75)*lf; leucht+=(1.-rah)*li*an*(.55+.5*h)*(giebel?.7:1.)*(wt==5?.55:1.)*offen; glasD=rah*rf; if(jal>.5){ glasD=jalF; glasL=vec3(0.); leucht*=.25; } }
         c=mix(c,glasD,cov); leucht+=glasL*cov; revealM*=cov; sonneM=mix(1.,sonneM,cov); sch=mix(sch,1.,cov*.6); }
      if(wt==5){ vec3 R=reflect(D,normalize(N+vec3(0.,.02*(h-.5),0.))); leucht+=(1.-cov)*spiegelung(R,vW)*.42; }
      sonneM*=sch; aoM*=ao(vW+N*1.6,max(v-v0-.4,0.)); diffuseColor.rgb=c;`.replace(/ww\(\)/g,`T0.y`)).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
if(revealM>.5) normal=normalize((viewMatrix*vec4(nReveal,0.)).xyz);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.directDiffuse*=sonneM*smoothstep(.0,.14,dot(normalize(cross(vT,vec3(0.,1.,0.))),uSonne)); reflectedLight.indirectDiffuse*=mix(.55,1.,aoM); reflectedLight.directDiffuse*=mix(1.,aoM,.25);`).replace(`#include <opaque_fragment>`,`outgoingLight+=leucht+diffuseColor.rgb*lampenlicht(vW+N*1.5,1.5*exp(-max(vA.y-3.,0.)*.16));
#include <opaque_fragment>`)},t}(r),o=[],s=[],c=[],l=0,u=0;for(;l<i.length;){let[e,n,r,a,d]=i.subarray(l,l+5);l+=5;let f=wv+e*500-70,p=Tv-n*500+70,m=[];u+=r;for(let e=0;e<r;e++,l+=6){let e=e=>i[l+e];m.push({c:[e(0)&255,e(0)>>8,e(1)&255].map(e=>e6(e)*255),stil:e(1)>>8,g0:100+e(2)/100,eave:100+e(3)/100,n:e(4)&255,s:e(4)>>8,flach:e(5)&1})}let h=e=>f+e/100,g=e=>p-e/100,_=e=>100+e/100,v=l;for(let e=0;e<a;e++){let t=l+e*9;n2((h(i[t+1])+h(i[t+3]))/2,(g(i[t+2])+g(i[t+4]))/2)&&(m[i[t]&4095].stil=11)}let y=new Float32Array(a*12),b=new Int8Array(a*16),x=new Int16Array(a*16),S=new Int16Array(a*16),C=new Uint8Array(a*16),w=new Uint8Array(a*16),T=new Uint32Array(a*6);for(let e=0;e<a;e++,l+=9){let t=m[i[l]&4095],n=h(i[l+1]),r=g(i[l+2]),a=h(i[l+3]),o=g(i[l+4]),s=_(i[l+5]),c=t.stil===19&&Math.hypot(n-85.6,r+653.2)<8?175.3:1e4,u=Math.min(c,_(i[l+6])),d=Math.min(c,_(i[l+7])),f=Math.hypot(a-n,o-r)||1,p=i[l]>>12|(Math.abs(u-d)<.1?16:0),v=Math.max(2.3,(t.eave-t.g0-.35)/t.n);y.set([n,s,r,a,s,o,a,d,o,n,u,r],e*12);let E=-(o-r)/f,D=(a-n)/f,O=e=>Math.max(-32767,Math.min(32767,Math.round(e*100)));for(let n=0;n<4;n++){let r=n<2?s:n===2?d:u,a=n===1||n===2?d:u;b.set([E*127,0,D*127],e*16+n*4),x.set([n===1||n===2?O(f):0,O(r-t.g0),O(f),O(a-t.g0)],e*16+n*4),S.set([O(s-t.g0),0,Math.min(32767,v*1e3),i[l+8]],e*16+n*4),C.set([...t.c,t.stil],e*16+n*4),w.set([t.s,p,t.n,0],e*16+n*4)}t.stil!==11&&!(E3.has(t.stil)&&(b3(n,r,a,o)||f<2.6&&s>300&&x3(n,u,r)||t.stil===17&&u>165&&x3(n,u,r)||t.stil===19&&u<168&&x3(n,u,r)))&&T.set([0,1,2,0,2,3].map(t=>t+e*4),e*6)}s.push([y,b,x,S,C,w,T]);let E=l,D=new Float32Array(d*9),O=new Int8Array(d*12),k=new Uint8Array(d*12),A=new W,j=new W,M=new W;for(let e=0;e<d;e++,l+=11){let t=i[l]>>12,n=i[l+10],r=[(n>>11)*8.226,(n>>5&63)*4.048,(n&31)*8.226].map(e=>e6(e)*255),a=e=>[h(i[l+1+e*3]),_(i[l+3+e*3]),g(i[l+2+e*3])],o=[a(0),a(1),a(2)];x3((o[0][0]+o[1][0]+o[2][0])/3,(o[0][1]+o[1][1]+o[2][1])/3,(o[0][2]+o[1][2]+o[2][2])/3)&&(o=[o[0],o[0],o[0]]),A.set(...o[0]),j.set(...o[1]).sub(A),M.set(...o[2]).sub(A),j.cross(M).normalize(),j.y<0&&(j.negate(),o=[o[0],o[2],o[1]]);for(let n=0;n<3;n++)D.set(o[n],e*9+n*3),O.set([j.x*127,j.y*127,j.z*127],e*12+n*4),k.set([...r,t],e*12+n*4)}c.push([D,O,k]);let N=t.tiles[(21-n)*18+e];o.push({T:N,B:m,w0:v,r0:E,nw:a,nr:d,X:h,Y:_,Z:g})}let d=(e,t,n,r)=>{let i=new e[0][t].constructor(e.reduce((e,n)=>e+n[t].length,0)),a=0;for(let n of e)i.set(n[t],a),a+=n[t].length;return new eo(i,n,r)},f=new _o,p=new _o,m=[],h=[],g=new W,v=e=>{let t=new ca;for(let n=0;n<e.length;n+=3)t.expandByPoint(g.set(e[n],e[n+1],e[n+2]));let n=t.getBoundingSphere(new oo);return{x:n.center.x,y:n.center.y,z:n.center.z,r:n.radius}},y=0,b=0,x=0;s.forEach((e,t)=>{let n=o[t].T,r=e[6];for(let e=0;e<r.length;e++)r[e]+=y;let i=v(e[0]);m.push({s:b,n:r.length,...i,get d(){return n.d}}),y+=e[0].length/3,b+=r.length;let a=c[t][0].length/3;h.push({s:x,n:a,...v(c[t][0]),get d(){return n.d}}),x+=a});for(let[e,t,n,r]of[[`position`,0,3],[`normal`,1,4,!0],[`aA`,2,4],[`aB`,3,4],[`aC`,4,4,!0],[`aD`,5,4,!0]])f.setAttribute(e,d(s,t,n,r));f.setIndex(d(s,6,1));for(let[e,t,n,r]of[[`position`,0,3],[`normal`,1,4,!0],[`aDach`,2,4,!0]])p.setAttribute(e,d(c,t,n,r));let S=a4(new bs(f,a),m,void 0,()=>1500),C=a4(new bs(p,function(){let e=new _d({side:2});return e.onBeforeCompile=e=>{d2(e),Object.assign(e.uniforms,{uLampen:X.lampen,uAO:X.ao,uNacht:X.nacht,uSonne:X.sonne,uHimmel:X.himmel,uHorizont:X.horizont,uRausch:X.rausch,uMat:X.mat}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aDach; varying vec3 vW; flat varying vec4 vDach; flat varying vec3 vN2;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz; vDach=aDach; vN2=normalize(normal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; flat varying vec4 vDach; flat varying vec3 vN2; uniform sampler2D uRausch; uniform vec3 uSonne,uHimmel,uHorizont; vec3 nD=vec3(0.),glanz=vec3(0.); ${o2} ${c2} ${u2} ${n6} float hr(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace(`#include <map_fragment>`,`
      vec4 fk=feld(vW.xz); int mat=int(vDach.a*255.+.5); vec3 foto=pow(luftbild(vW.xz,fk,-1.).rgb,vec3(2.2)); vec3 c; vec3 n=vN2; float px=max(length(dFdx(vW)),length(dFdy(vW)));
      vec4 r1=texture2D(uRausch,vW.xz*.06), r2=texture2D(uRausch,vW.xz*.9);
      if(mat==0){ c=foto*.95/(1.+1.1*foto); float g=dot(c,vec3(.33)); c=mix(vec3(g),c,.92); float nah=1.-smoothstep(.02,.12,px); c*=1.+nah*.5*(r2.b-.5)+.16*(r1.a-.5); nD=n;
        // Flachdach aus der Nähe: Bahnen oder Kies statt des unscharfen Luftbilds, Gründächer bleiben
        float grund=1.-smoothstep(.05,.28,px); vec3 w=luftbild(vW.xz,fk,4.).rgb; w=pow(w,vec3(2.2)); w=w*.95/(1.+1.1*w); float gruen=smoothstep(.0,.025,w.g-max(w.r,w.b)), l=dot(w,vec3(.33)); vec3 e=mix(vec3(l),w,.45); float a=vN2.y>.98?1.:0.;
        if(l<.2){ vec2 q=vec2(vW.x*.98+vW.z*.18,vW.z*.98-vW.x*.18); float f=fract(q.x), k=floor(q.x), y=fract(q.y/7.5+hr(vec2(k,3.))); float na=min(min(f,1.-f),min(y,1.-y)*7.5); e*=.9+.2*hr(vec2(k,floor(q.y/7.5+hr(vec2(k,3.))))); e*=1.-.2*(1.-smoothstep(.0,.03+px,na)); e*=.88+.24*r2.r; } else { e*=.72+.56*r2.b; e*=.92+.16*r2.g; } e*=.86+.28*r1.r; c=mix(c,e,grund*.82*a*(1.-gruen)); }
      else { vec3 hang=normalize(vec3(-n.x*n.y,1.-n.y*n.y,-n.z*n.y)), quer=normalize(cross(n,hang)); vec2 q=vec2(dot(vW,quer),dot(vW,hang)); vec3 weich=pow(luftbild(vW.xz,fk,3.5).rgb,vec3(2.2)); float lw=dot(weich,vec3(.33)); c=vDach.rgb; c*=mix(1.,clamp(lw/max(dot(c,vec3(.33)),.03),.6,1.5),.25); c*=.8+.42*r1.a; nD=n;
        if(mat==1||mat==2){ float nah=1.-smoothstep(.05,.2,px); c*=mat==1?mt3(vec2(q.x+vDach.r*40.,q.y)/2.6,0.):mt3(vec2(q.x+vDach.r*40.,q.y)/3.,1.); if(mat==1){ float g=dot(c,vec3(.3,.5,.2)); c=mix(vec3(g),c,.76); c/=1.+1.6*max(c.r-.15,0.); float f=fract(q.y/.26); nD=normalize(n+hang*(.25*(f-.5))*nah); } float moos=smoothstep(.6,.85,texture2D(uRausch,vW.xz*.021+.3).r+.12*step(n.z,-.1)); c=mix(c,vec3(.075,.085,.04),moos*.35); }
        else if(mat==3){ c*=(.95+.12*r1.a)/(.8+.42*r1.a); float f=abs(fract(q.x/.55)-.5); float ga=1.-smoothstep(.03,.14,px); c*=1.-.35*ga*(1.-smoothstep(.0,.05,.5-f)); c*=.92+.12*r1.g; vec3 R=reflect(normalize(vW-cameraPosition),n); glanz=spiegelung(R,vW)*.1*(1.-uNacht*.7); }
        else { vec2 z=q/vec2(1.05,1.7), f=min(fract(z),1.-fract(z))*vec2(1.05,1.7); c=vec3(.012,.018,.035); c=mix(vec3(.3),c,smoothstep(.02,.02+px,min(f.x,f.y))); vec3 R=reflect(normalize(vW-cameraPosition),n); float fr=.05+.8*pow(1.-abs(dot(normalize(vW-cameraPosition),n)),5.); glanz=spiegelung(R,vW)*fr; } }
      diffuseColor.rgb=c;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(nD,0.)).xyz);`).replace(`#include <opaque_fragment>`,`outgoingLight+=glanz+diffuseColor.rgb*lampenlicht(vW,.1);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`dach6`,e}()),h,void 0,()=>1500);for(let e of[S,C])e.castShadow=e.receiveShadow=!0,e.matrixAutoUpdate=!1,n.add(e);return{zahl:u,teile:o,A:i,mat:a,wm:S,dm:C}}(f,T,n,p5),O=function(){let e=new _d({side:2});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uLampen:X.lampen,uAO:X.ao,uNacht:X.nacht,uHimmel:X.himmel,uHorizont:X.horizont,uSonne:X.sonne,uRausch:X.rausch,uMat:X.mat}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aC; attribute vec2 aT; varying vec3 vW,vN2; varying vec2 vT; flat varying vec4 vC;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vC=aC; vT=aT;
#ifdef USE_INSTANCING
vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz; vN2=mat3(instanceMatrix)*normal;
#else
vW=(modelMatrix*vec4(position,1.)).xyz; vN2=normal;
#endif
`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW,vN2; varying vec2 vT; flat varying vec4 vC; uniform vec3 uHimmel,uHorizont,uSonne; uniform sampler2D uRausch; vec3 licht2=vec3(0.); ${o2} ${s2} ${c2} ${n6} float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace(`#include <map_fragment>`,`int mt=int(vC.a*255.+.5); vec3 c=vC.rgb; float px=max(length(dFdx(vW)),length(dFdy(vW))); vec4 ra=texture2D(uRausch,vT*.045), rf=texture2D(uRausch,vT*.9); float fein=1.-smoothstep(.012,.05,px), mit=1.-smoothstep(.06,.22,px);
      if(mt==0){ c*=mix(vec3(1.),mt3(vT/3.7,3.),.85); c*=.92+.16*ra.a; c*=mix(1.,.92+.16*rf.b,fein); }
      else if(mt==1){ c*=mt3(vT/2.8,2.); c*=.9+.2*rf.r; }
      else if(mt==6){ c*=mt3(vT/2.6,4.); }
      else if(mt==4){ c*=.85+.3*rf.r; }
      else if(mt==9){ vec3 an=abs(vN2); vec2 q=(an.y>.6?vW.xz:an.x>an.z?vW.zy:vW.xy); float lh=0., la=0.; for(int i=0;i<3;i++){ float dr=.5+float(i)*1.1; vec2 g=mat2(cos(dr),-sin(dr),sin(dr),cos(dr))*q*(i==0?15.:i==1?19.:25.)+float(i)*7.3+1.6*texture2D(uRausch,q*.5).rg, z=floor(g), f=fract(g)-.5; float h=fract(sin(dot(z,vec2(12.99,78.23)))*43758.5), w=h*6.283; f+=(vec2(hb(z+3.1),hb(z+5.7))-.5)*.35; f=mat2(cos(w),-sin(w),sin(w),cos(w))*f; float b=1.-smoothstep(.75,1.,length(f*vec2(1.9,3.4))); if(b>.01){ la=max(la*(1.-b),b); lh=mix(lh,h,b); } } float gr=texture2D(uRausch,q*.35).r; vec3 bl=c*(.55+.9*lh)*la+c*.16*(1.-la); c=mix(c*.62,bl,fein)*(.6+.8*gr)*mix(vec3(.9,1.,1.05),vec3(1.12,1.04,.8),lh*fein); }
      else if(mt==8){ licht2=vec3(1.,.8,.52)*uNacht*2.2; }
      else if(mt==7){ vec3 D=normalize(vW-cameraPosition), n=normalize(vN2); float h=hb(floor(vW.xz*.6)+floor(vW.y*.29)*7.); vec3 R=reflect(D,normalize(n+vec3(h-.5,(h-.5)*.5,.5-h)*.03)); float fr=.42+.5*pow(1.-abs(dot(D,n)),3.); licht2=spiegelung(R,vW)*vec3(.62,.86,1.08)*fr+vec3(1.,.9,.72)*pow(max(dot(R,uSonne),0.),400.)*9.*(1.-uNacht); licht2+=vec3(1.,.86,.62)*step(.78,h)*uNacht*.32; c=vec3(.03,.06,.09); }
      else if(mt==2){ vec3 D=normalize(vW-cameraPosition), n=normalize(vN2); n*=-sign(dot(D,n)); float h=hb(floor(vW.xz*.37)+floor(vW.y*.29)); float fr=.17+.78*pow(1.-abs(dot(D,n)),4.); vec3 R=reflect(D,normalize(n+vec3(h-.5,0.,.5-h)*.02)); licht2=spiegelung(R,vW)*fr+vec3(1.,.9,.72)*pow(max(dot(R,uSonne),0.),900.)*18.*(1.-uNacht); licht2+=vec3(1.,.74,.42)*step(.5,h)*uNacht*.75*(.6+.4*rf.r); c=vec3(.05,.055,.055); }
      diffuseColor.rgb=c;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
float aO=mix(.45,1.,ao(vW+normalize(vN2)*1.5,8.)); reflectedLight.indirectDiffuse*=aO*(vN2.y<-.5?.55:1.);`).replace(`#include <opaque_fragment>`,`outgoingLight+=licht2+diffuseColor.rgb*lampenlicht(vW,.5);
#include <opaque_fragment>`)},e}(),k=new _6(D,n,O,p5);{{let e=new o4(8192),t=e=>e.reduce((e,t)=>e+Y(...t),0)/e.length,r=16.6,i=20.3,a=12.8;{let n=Math.max(143.1,t(vy)),o=_y(`574.7,-707.1 607,-708.4 608.2,-705.2 612.2,-694.9 574.2,-693.3`),s=_y(`574.2,-693.3 612.2,-694.9 614.7,-688.4 595,-677.9 573.1,-666.2`),c=_y(`573.1,-666.2 595,-677.9 614.7,-688.4 617.1,-682.2 628.6,-652.3 635.4,-634.6 584.7,-615.1 579.1,-615.3 571.2,-615.6 571.3,-618.6 572.8,-658.6`),l=e=>e.filter((t,n)=>{let r=e[(n+e.length-1)%e.length],i=e[(n+1)%e.length],a=[t[0]-r[0],t[1]-r[1]],o=[i[0]-t[0],i[1]-t[1]];return Math.abs(a[0]*o[1]-a[1]*o[0])/Math.hypot(...a)/Math.hypot(...o)>.06});for(let[t,u,d,f]of[[o,i,4,0],[s,a,2,0],[c,r,3,1]]){let r=n+u,i=s3(l(t)),a=i.map(e=>{let{n,l:r}=c3(e);return r>1.5&&(n[2]>.3||n[0]<-.9&&t===c||n[2]<-.9)?2.9:.52}),o=u3(i,a);for(let[c,l]of i.entries()){let i=(l[0]+l[2])/2,u=(l[1]+l[3])/2,{n:f}=c3(l),p=Ey(vy,i+f[0]*.8,u+f[2]*.8);if(Math.hypot(l[2]-l[0],l[3]-l[1]),p){if(t===s)continue;l3(e,l,n+9.3-1.2,r,{eg:0,band:3.6,n:1,unten:!1})}else l3(e,l,n,r,{n:d,ecke:o[c],arkade:a[c]>1?2.9:0})}f3(e,t,f?[yy]:[],r-.75,r3,Z.PUTZ),p3(e,i,r)}f3(e,vy,[yy],n+4.4,e3,Z.STEIN,!0);for(let t of s3(yy,!0))d3(e,t,n,n+r);f3(e,yy,[],n+.06,Q(`b9b5ad`),Z.STEIN);for(let[t,r,i,a]of[[596,-650,5,2.2],[603,-657,3.4,3],[597,-640,6,1.8]])e.quader([t,n,r],[.93,0,-.36],[.36,0,.93],i,a,.55,Q(`8f8c86`),Z.STEIN),e.quader([t,n+.55,r],[.93,0,-.36],[.36,0,.93],i-.3,a-.3,.5,[22,46,12],Z.ZIEGEL);for(let t=0;t<11;t++){let r=581+t*7.3%26,i=-688+t*3.1%8;e.quader([r,n+a-.75,i],[.88,0,-.47],[.47,0,.88],1.3,1.3,.45,Q(`dcdedd`),Z.LACK,!1)}m3(e,590,-699,.04,9,3.2,2.4,n+i-.75,Q(`a7abab`)),m3(e,603,-702,.04,3,2,1.6,n+i-.75),m3(e,579.5,-641,1.61,34,8,2.9,n+r-.75,Q(`8d9498`)),m3(e,598,-628,-.36,27,6,2.9,n+r-.75,Q(`8d9498`)),m3(e,621,-640,-.36,6,4.6,1.9,n+r-.75,e3),h3.push(...s3(vy))}{let n=Math.max(143.1,t(by)),o=_y(`610.9,-726.5 653.4,-742.8 660.8,-705.8 661.8,-700.7 627.9,-683.1 626.3,-687.1`),s=_y(`627.9,-683.1 661.8,-700.7 666.9,-675.2 632.1,-672.3`),c=_y(`632.1,-672.3 666.9,-675.2 670.1,-658.9 638,-657.1`);for(let[t,l,u,d]of[[o,r,3,1],[s,a,2,0],[c,i,4,0]]){let r=n+l,i=s3(t);for(let a of i){let i=(a[0]+a[2])/2,o=(a[1]+a[3])/2,{n:l}=c3(a),d=Math.hypot(a[2]-a[0],a[3]-a[1]);Ey(by,i+l[0]*.8,o+l[2]*.8)?t!==s&&l3(e,a,n+8.1,r,{eg:0,band:3.6,n:t===c?2:1,unten:!1}):l3(e,a,n,r,{n:u,arkade:d>20&&Math.abs(l[2])>.8?2.6:0})}f3(e,t,d?[xy]:[],r-.75,i3,Z.PUTZ),p3(e,i,r)}f3(e,by,[xy],n+4.4,e3,Z.STEIN,!0);for(let t of s3(xy,!0))d3(e,t,n,n+r);f3(e,xy,[],n+.06,Q(`b9b5ad`),Z.STEIN),m3(e,634,-726,-.37,22,6,2.8,n+r-.75,Q(`c9cbca`)),m3(e,652,-720,1.37,14,4.5,2.6,n+r-.75,Q(`8d9498`)),m3(e,650,-665,.06,12,3.5,2.2,n+i-.75);for(let t=0;t<8;t++)e.quader([640+t%4*5,n+a-.75,-687+(t>>2)*6],[.88,0,-.47],[.47,0,.88],1.4,1.4,.45,Q(`dcdedd`),Z.LACK,!1);h3.push(...s3(by))}{let i=Math.max(142.6,t(Sy)),a=i+57.5;for(let t of s3(Sy)){let{n}=c3(t);n[2]>.5&&n[0]<.9&&Ey(e2(Cy,.5),(t[0]+t[2])/2+n[0],(t[1]+t[3])/2+n[2])?l3(e,t,i+15,a,{eg:0,band:1.6,n:10,attika:4.3,unten:!1}):l3(e,t,i,a,{n:13,attika:4.3})}f3(e,Sy,[],a-.9,i3,Z.PUTZ),p3(e,s3(Sy),a),m3(e,678,-745,-.5,13,8,3.2,a-.75,Q(`b9bcbb`)),m3(e,686,-746,-.5,3,3,4.4,a-.75,Q(`8d9498`));let o=i+r;for(let t of s3(Cy)){let{n}=c3(t);Ey(Sy,(t[0]+t[2])/2+n[0],(t[1]+t[3])/2+n[2])||l3(e,t,i,o,{n:3})}f3(e,Cy,[],o-.75,r3,Z.PUTZ),p3(e,s3(Cy),o),h3.push(...s3(Sy),...s3(Cy));let{l:s,t:c,n:l,p:u}=c3(s3(Sy).find(e=>c3(e).n[2]<-.7)),d=new bs(new ad(13.2,4.125),new hd({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{b:{value:function(){let e=document.createElement(`canvas`);e.width=1024,e.height=320;let t=e.getContext(`2d`);t.fillStyle=`#fff`,t.textBaseline=`alphabetic`,t.font=`800 118px "Bricolage Grotesque",sans-serif`,t.fillText(`UNIVERSITÄT`,12,128),t.fillText(`JENA`,12,250),t.font=`italic 92px "Segoe Script","Brush Script MT",cursive`,t.fillText(`light. life. liberty.`,372,268,640);let n=new Tc(e);return n.anisotropy=8,n}()},uNacht:X.nacht},vertexShader:`varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform sampler2D b; uniform float uNacht; void main(){ float a=texture2D(b,u).a; gl_FragColor=vec4(mix(vec3(.13,.13,.14),vec3(1.,.97,.9),uNacht),a); }`}));d.matrixAutoUpdate=!1,d.matrix.makeBasis(new W(...c),new W(0,1,0),new W(...l)).setPosition(...u(7.1,a-2.25,.05)),n.add(d)}{let n=Math.max(142.8,t(wy)),r=n+i,a=s3(wy);for(let t of a)l3(e,t,n,r,{n:4});f3(e,wy,[],r-.75,i3,Z.PUTZ),p3(e,a,r);let o=[.89,0,-.456],s=[.456,0,.89];for(let t=0;t<12;t++)for(let n=0;n<4;n++){let i=(t%6-2.5)*4.4+0,a=(n-1.5)*3+(t>5?-9:5),c=694+o[0]*i+s[0]*a,l=-701+o[2]*i+s[2]*a;if(!Ey(e2(wy,-4),c,l))continue;let u=[s[0]*.75,.28,s[2]*.75],d=(e,t)=>[c+o[0]*e*2+u[0]*t,r-.2+u[1]*t,l+o[2]*e*2+u[2]*t];e.viereck(d(-1,1),d(1,1),d(1,-1),d(-1,-1),[-s[0]*.34,.94,-s[2]*.34],[5,8,18],Z.LACK)}m3(e,702,-690,-.47,9,4,2.6,r-.75),h3.push(...a)}let o=new bs(e.geometrie(),O);o.geometry.computeBoundingSphere(),o.castShadow=o.receiveShadow=!0,n.add(o)}let e=new o4,t=g3(`dfc18a`),r=g3(`e9e2cf`),i=g3(`b9ad9a`),a=g3(`e6dfcd`),o=g3(`a8743c`),s=g3(`cbb277`),c=g3(`8c8f8c`),l=187.62,u={putz:t,stein:i,steinBis:176,fascheF:a,rahmenF:o};{let t=Math.hypot(_3.sued[2]-_3.sued[0],_3.sued[3]-_3.sued[1]),n=t/14,r=[],a=e=>Y(_3.sued[0]+(_3.sued[2]-_3.sued[0])*e/t,_3.sued[1]+(_3.sued[3]-_3.sued[1])*e/t+1.5),o=Math.max(...[0,.25,.5,.75,1].map(e=>a(e*t)))+.55;for(let e=0;e<14;e++){let t=(e+.5)*n;for(let e of[176.45,179.75])r.push({u:t,y:e,b:1.22,h:1.95,tiefe:.32,teil:[2,2],fasche:.15})}for(let e=0;e<7;e++){let t=(2*e+1)*n,i=e>1&&e<5;r.push({u:t,y:182.95,b:1.12,h:2.75,tiefe:.3,teil:[2,4],fasche:.15,balkon:!0,bank:0}),r.push({u:t,y:i?o:o+.95,b:2,h:174.95-(i?o:o+.95),bogen:!0,tiefe:i?.75:.5,teil:[i?4:6,i?3:5],tuer:i,rahmen:i?s:g3(`4a3a2c`),fasche:.24,bank:+!i})}let d=c4(e,_3.sued,165,l,r,u);l4(e,_3.sued,175.98,.14,.24,i,{m:Z.STEIN}),l4(e,_3.sued,186.35,.62,.3,c,{konsolen:.78});for(let n=0;n<6;n++)e.quader(d.p(t/2,o-.16*(n+1),.4+n*.33),d.t,d.n,14.5,.8+n*.66,.16,g3(`9b9488`),Z.STEIN);for(let n of[-1,1])e.quader(d.p(t/2+n*7.7,o-1.3,1.3),d.t,d.n,.9,2.7,1.75,i,Z.STEIN);for(let t of[4,6,8,10])e.quader(d.p(t*n,173.15,.34),d.t,d.n,.3,.3,.62,[70,52,10],Z.METALL),e.quader(d.p(t*n,173.77,.34),d.t,d.n,.42,.42,.1,[14,14,14],Z.METALL),e.quader(d.p(t*n,173.05,.18),d.t,d.n,.08,.34,.1,[14,14,14],Z.METALL);for(let t of[6,8])e.quader(d.p(t*n,171.75,.04),d.t,d.n,1,.06,.55,g3(`b49a90`),Z.PUTZ)}for(let[t,n]of[[_3.rw,1],[_3.ro,1]]){let n=Math.hypot(t[2]-t[0],t[3]-t[1]),a=[];for(let e of[-.62,.62]){for(let t of[176.45,179.6,183.1])a.push({u:n/2+e,y:t,b:.86,h:t>183?1.8:t>179?2.2:1.9,tiefe:.3,teil:[1,3],fasche:.1});a.push({u:n/2+e*1.35,y:172.2,b:.8,h:1.7,tiefe:.34,teil:[1,3]})}let o=c4(e,t,165,l,a,{...u,putz:r});l4(e,t,175.98,.14,.24,i,{m:Z.STEIN}),l4(e,t,186.35,.62,.3,c),e.quader(o.p(n/2,179.35,.42),o.t,o.n,3.1,.84,.16,g3(`a9a498`),Z.STEIN);let s=[34,36,36];e.quader(o.p(n/2,180.45,.8),o.t,o.n,3.1,.05,.05,s,Z.METALL);for(let t=0;t<=22;t++)e.quader(o.p(n/2+(t/22-.5)*3.06,179.51,.8),o.t,o.n,.022,.022,.95,s,Z.METALL,!1)}for(let t of[..._3.ost,_3.west]){let n=Math.hypot(t[2]-t[0],t[3]-t[1]),r=Math.max(1,Math.round(n/3.7)),a=n/r,o=[],s=t[0]===59.2?189:l;for(let e=0;e<r;e++)for(let t of[-.56,.56]){let n=(e+.5)*a+t;for(let e of[176.45,179.75,183.05])o.push({u:n,y:e,b:.84,h:1.9,tiefe:.3,teil:[1,3],fasche:.1});o.push({u:n,y:172.7,b:.8,h:1.7,tiefe:.34,teil:[1,3]})}c4(e,t,165,s,o,u),l4(e,t,175.98,.14,.24,i,{m:Z.STEIN}),l4(e,t,186.35,.62,.3,c,{konsolen:.8})}for(let t of[_3.sued,_3.rw,_3.ro,..._3.ost.slice(0,3),_3.west])l4(e,t,187.6,.12,.1,c,{m:Z.METALL});{let t=128.2,n=-592.6,r=17.15,i=282.4,a=3.4842105263157888,o=g3(`d5dade`);for(let i=0;i<38;i++){let s=150+i*a;e.dreh(t,n,[[r,s+.75],[r,s+a]],72,[8,14,20],Z.BLAUGLAS),e.dreh(t,n,[[r,s],[17.31,s],[17.31,s+.75],[r,s+.75]],72,o,Z.METALL)}for(let r=0;r<36;r++){let i=r/36*6.28319,a=Math.cos(i),s=Math.sin(i);e.quader([t+a*17.209999999999997,150,n+s*17.209999999999997],[-s,0,a],[a,0,s],.09,.14,132.39999999999998,o,Z.METALL,!1)}e.dreh(t,n,[[17.45,i],[17.45,282.9],[15.2,282.9],[15.2,283.4],[0,283.4]],72,o,Z.METALL),e.dreh(t,n,[[13.2,283.4],[13.2,289]],48,[8,14,20],Z.BLAUGLAS);for(let r of[2.6,4.6,6.6])e.dreh(t,n,[[13.2,i+r],[13.4,i+r],[13.4,i+r+.3],[13.2,i+r+.3]],48,o,Z.METALL);e.dreh(t,n,[[13.4,289.29999999999995],[10,290.79999999999995],[5,291.79999999999995],[0,292.09999999999997]],48,g3(`aeb8bd`),Z.METALL),e.dreh(t,n,[[.55,291.79999999999995],[.4,299.4],[.16,299.4],[.1,308.4],[0,308.4]],8,g3(`c9cdd0`),Z.METALL)}{let t=-500.2,n=g3(`ece8dc`),r=g3(`3f444a`),i=[-Math.sin(-.16),0,-Math.cos(.16)],a=[-i[2],0,i[0]];e.quader([334,159.7,t],i,a,7,7,14.7,n,Z.PUTZ),e.quader([334,174.4,t],i,a,7.6,7.6,.35,r,Z.METALL);for(let n of[-1.7,0,1.7])for(let r of[169.6,172])e.quader([334+i[0]*n+a[0]*3.52,r,t+i[2]*n+a[2]*3.52],i,a,.9,.08,1.4,[16,18,20],Z.GLAS);e.dreh(334,t,[[3.35,174.7],[3.35,181]],8,n,Z.PUTZ,.39),e.dreh(334,t,[[3.75,181],[3.75,181.3],[3.5,182.2],[2.7,183.6],[1.5,184.7],[1.15,185.2]],8,r,Z.METALL,.39),e.dreh(334,t,[[.95,185.1],[.95,187.4]],8,n,Z.PUTZ,.39),e.dreh(334,t,[[1.35,187.4],[1.1,188.2],[.45,189.2],[.14,190.2],[.05,194.4],[0,194.4]],8,r,Z.METALL,.39);for(let[n,r]of[[a[0],a[2]],[-a[0],-a[2]],[i[0],i[2]],[-i[0],-i[2]]]){let i=[-r,0,n],a=[n,0,r];e.quader([334+n*3.2,177.2,t+r*3.2],i,a,1.9,.2,1.9,[14,15,17],Z.LACK),e.quader([334+n*3.33,178.1,t+r*3.33],i,a,.09,.05,.85,[190,150,60],Z.METALL),e.quader([334+n*3.33+i[0]*.3,178.08,t+r*3.33+i[2]*.3],i,a,.65,.05,.09,[190,150,60],Z.METALL)}}for(let t of v3){let n=Math.hypot(t[2]-t[0],t[3]-t[1]),r=g3(`c9b48e`),i=Y(t[0],t[1])-.3;c4(e,t,154.3,175.3,[{u:n/2,y:Math.max(154.4,i),b:2.9,h:4.6,bogen:!0,tiefe:1.6,fuell:[5,5,5],tuer:!0}],{putz:r,stein:r,steinBis:175.3,fascheF:r,rahmenF:r})}{let t=[];for(let e=0;e<=14;e++){let n=e/14*Math.PI/2;t.push([12.2*Math.cos(n),154.6+11.2*Math.sin(n)])}e.dreh(276.4,-929.4,t,40,g3(`8fa79a`),Z.METALL)}{let t=e;{let e=332.3,n=-619.2,r=Math.PI/8,i=$(`cdbd9a`),a=$(`c0ae88`),o=$(`565b5e`),s=$(`b98f3c`),c=6.68;t.dreh(e,n,[[7.029999999999999,177],[7.029999999999999,177.6],[c,178]],8,a,Z.STEIN,r);for(let i of[189.2,201.6])t.dreh(e,n,[[6.66,i],[6.9799999999999995,i+.25],[6.9799999999999995,i+.6],[6.66,i+.8]],8,a,Z.STEIN,r);t.dreh(e,n,[[c,199],[c,204.6],[7.18,205],[7.18,205.5],[6.779999999999999,205.6]],8,i,Z.STEIN,r),t.dreh(e,n,[[6.9799999999999995,205.55],[6.8,207],[5.9799999999999995,208.9],[4.4799999999999995,210.6],[2.78,211.7],[2.1,212.3]],8,o,Z.LACK,r),t.dreh(e,n,[[2.2,212.2],[2.2,212.6],[1.75,212.7],[1.75,215.6],[2.15,215.8]],8,$(`6d7378`),Z.LACK,r),t.dreh(e,n,[[2.15,215.8],[1.9,216.7],[1.05,217.6],[.55,218.3],[.5,219.2],[.75,219.6],[.35,220.6],[.1,224],[0,224]],8,o,Z.LACK,r),t.dreh(e,n,[[0,223.6],[.34,223.95],[0,224.3]],8,s,Z.METALL);for(let i=0;i<8;i++){let o=i*Math.PI/4,l=[Math.cos(o),0,Math.sin(o)],u=[l[2],0,-l[0]],d=c*Math.cos(r),f=(t,r,i)=>[e+l[0]*(d+i)+u[0]*t,r,n+l[2]*(d+i)+u[2]*t];t.quader(f(0,212.95,1.62-d),u,l,.8,.1,2.2,[10,11,12],Z.GLAS),t.quader(f(0,191.6,.02),u,l,1.7,.06,5.2,[14,13,12],Z.LACK),t.quader(f(0,191.6,.05),u,l,.16,.1,5.2,a,Z.STEIN);for(let e of[-1,1])t.quader(f(e*.95,191.5,.06),u,l,.22,.16,5.6,a,Z.STEIN);if(t.quader(f(0,196.8,.06),u,l,2.1,.16,.3,a,Z.STEIN),t.quader(f(0,181,.02),u,l,.7,.06,2.4,[14,13,12],Z.LACK),i%2==0){for(let e=0;e<20;e++){let n=e/20*6.2832,r=(e+1)/20*6.2832,i=(e,t,n)=>f(Math.cos(e)*t,202.6+Math.sin(e)*t,n);t.viereck(f(0,202.6,.2),i(r,1.75,.2),i(n,1.75,.2),f(0,202.6,.2),l,[18,20,26],Z.LACK),t.viereck(i(n,1.65,.24),i(r,1.65,.24),i(r,1.9,.24),i(n,1.9,.24),l,s,Z.METALL)}for(let e=0;e<12;e++){let n=e/12*6.2832;t.quader(f(Math.cos(n)*1.42,202.5+Math.sin(n)*1.42,.24),u,l,.12,.06,.24,s,Z.METALL)}t.quader(f(0,202.6,.28),u,l,.1,.05,1.35,s,Z.METALL),t.quader(f(.4,202.55,.28),u,l,.9,.05,.1,s,Z.METALL)}}}{let e=85.6,n=-653;-Math.sin(-.1)*-1;let r=[Math.cos(.11),0,Math.sin(.11)],i=[-r[2],0,r[0]],a=$(`d2c6a6`),o=$(`b9ab88`);t.quader([e,175,n],r,i,9.5,9.1,.5,o,Z.STEIN),t.quader([e,175.4,n],r,i,8.4,8,.15,$(`8d8775`),Z.STEIN);for(let[o,s,c]of[[r,i,9.5],[r,i.map(e=>-e),9.5],[i,r,9.1],[i,r.map(e=>-e),9.1]]){let r=c===9.5?4.4:4.6;t.quader([e+s[0]*r,175.5,n+s[2]*r],o,s,c,.3,.75,a,Z.STEIN);for(let i of[176.6,176.95])t.quader([e+s[0]*r,i,n+s[2]*r],o,s,c,.05,.05,[40,42,42],Z.METALL);for(let i of[-.5,.5])t.quader([e+s[0]*r+o[0]*i*(c-.7),176.2,n+s[2]*r+o[2]*i*(c-.7)],o,s,.7,.5,.9,a,Z.STEIN)}t.dreh(e,n,[[2.5,175.5],[2.5,176.6],[2.6,176.7],[.7,183],[.25,184.2],[0,184.3]],8,$(`cbc0a4`),Z.STEIN,.4),t.dreh(e,n,[[.2,184.2],[.32,184.6],[0,185]],8,o,Z.STEIN)}{let[e,n]=p4,r=$(`c9b78f`),i=$(`b7a47c`),a=Y(e,n)-1;t.dreh(e,n,[[8.2,a],[8.2,a+2.6],[7.9,a+2.8],[6.6,a+2.8]],40,i,Z.STEIN),t.dreh(e,n,[[6.4,a],[6.05,a+13],[6.9,a+13.7],[6.9,a+14.5],[6.6,a+14.5],[6.6,a+13.9],[4,a+13.9]],40,r,Z.STEIN),t.dreh(e,n,[[3.9,a+13.8],[3.9,a+20.8],[3.4,a+20.8],[3.4,a+19.6],[0,a+19.6]],32,i,Z.STEIN),t.dreh(e,n,[[5.6,a+18.2],[5.6,a+19.2],[4.6,a+19.5],[3.9,a+19.5]],32,r,Z.STEIN),t.dreh(e,n,[[3.9,a+18.2],[5.6,a+18.2]],32,i,Z.STEIN);for(let o=0;o<8;o++){let s=o*Math.PI/4,c=[Math.cos(s),0,Math.sin(s)],l=[-c[2],0,c[0]];t.quader([e+c[0]*5.3,a+13.9,n+c[2]*5.3],l,c,1.35,1.6,5.9,r,Z.STEIN),t.quader([e+c[0]*5.4,a+19.8,n+c[2]*5.4],l,c,.5,.6,1.2,i,Z.STEIN);let u=s+Math.PI/8,d=[Math.cos(u),0,Math.sin(u)],f=[-d[2],0,d[0]];t.quader([e+d[0]*6.12,a+10,n+d[2]*6.12],f,d,.7,.12,1.1,[12,12,12],Z.LACK),t.quader([e+d[0]*3.92,a+14.3,n+d[2]*3.92],f,d,1.3,.1,2.8,[14,13,12],Z.LACK)}}{let e=$(`efe3c4`),n=$(`f7f0dd`),r=$(`b0976c`),i=$(`f3eee2`),a={putz:e,stein:r,steinBis:148.4,fascheF:n,rahmenF:i};for(let[e,r]of[[d4[0],3],[d4[2],2]]){let i=Math.hypot(e[2]-e[0],e[3]-e[1]),o=[],s=i/r;for(let e=0;e<r;e++){let t=(e+.5)*s;o.push({u:t,y:156.4,b:2,h:2.8,bogen:!0,teil:[3,2],fasche:.35},{u:t,y:151.8,b:2,h:2.65,teil:[3,2],fasche:.25},{u:t-.6,y:148.6,b:.9,h:1.3,teil:[2,1]},{u:t+.6,y:148.6,b:.9,h:1.3,teil:[2,1]})}let c=c4(t,e,145.4,160.7,o,a);for(let e=0;e<r;e++)t.quader(c.p((e+.5)*s,154.95,.03),c.t,c.n,2,.06,.95,$(`cdbd97`),Z.STEIN);l4(t,e,150.7,.15,.22,n),l4(t,e,160.3,.55,.35,n,{konsolen:.5})}let o=d4[1],s=Math.hypot(o[2]-o[0],o[3]-o[1]),c=[],l=s/2;for(let e of[-2.45,2.45])c.push({u:l+e,y:156.5,b:2.6,h:3,bogen:!0,teil:[4,2],fasche:.3});for(let e of[-3,0,3])c.push({u:l+e,y:150.3,b:2.1,h:4,bogen:!0,tiefe:1.1,teil:[3,3],rahmen:$(`6b3a22`),laibung:$(`a5512e`),bank:0});c.push({u:l,y:147.6,b:1.3,h:2,tuer:!0,rahmen:$(`5a2c22`),teil:[2,2]});for(let e of[-2.6,2.6])c.push({u:l+e,y:147.9,b:1.1,h:1.5,teil:[2,2]});c4(t,o,145.4,161,c,{...a,steinBis:150.1});let u=s/2+.15,d=[[-u,160.9],[-u,161.2]];for(let e=0;e<=8;e++){let t=e/8*Math.PI/2;d.push([-u+1.5*(1-Math.cos(t))*.9+.15,161.2+2.2*Math.sin(t)])}for(let e=0;e<=12;e++){let t=Math.PI*(1-e/12);d.push([Math.cos(t)*(u-1.5),163.5+Math.sin(t)*4.2])}let f=d.slice(0,11),p=f.slice().reverse().map(e=>[-e[0],e[1]]),m=S4(t,o,[...f,...d.slice(11),...p].map(e=>[e[0]+l,e[1]]),-.45,.5,e,Z.PUTZ,$(`cbb98f`));for(let e of[-2,2])C4(t,m,l+e,161.6,1.5,2.2,.05,i,n);let h=$(`b39d72`);t.quader(m.p(l,161.5,.08),m.t,m.n,.28,.06,3,h,Z.PUTZ);for(let e=0;e<26;e++){let n=e*2.4,r=Math.sqrt((e+1)/26);t.quader(m.p(l+Math.cos(n)*r*2.1,165.1+Math.sin(n)*r*1.35,.08),m.t,m.n,.42,.05,.34,h,Z.PUTZ)}for(let[n,r]of[[84.5,-85.5],[74,-66.5]])t.dreh(n,r,[[.95,164],[.95,167.6],[1.25,167.8],[1.2,168.1],[.8,168.9],[.25,169.4],[.08,170.6],[0,170.6]],8,$(`5a5148`),Z.LACK,.39),t.dreh(n,r,[[1,165.6],[1,167.5]],8,e,Z.PUTZ,.39)}{let e=$(`e8e2d3`),n=$(`9d968a`),r=$(`ece8de`),i={putz:e,stein:n,steinBis:153.6,fascheF:n,rahmenF:r};{let r=f4.ark,a=Math.hypot(r[2]-r[0],r[3]-r[1]),o=[];for(let t=0;t<3;t++)o.push({u:(t+.5)*a/3,y:153.7,b:4.1,h:3.7,bogen:!0,tiefe:2.6,teil:[4,2],fasche:.35,rahmen:[40,34,28],laibung:e,bank:0});let s=c4(t,r,152.7,158.7,o,i);l4(t,r,158.2,.3,.4,n),l4(t,r,159.3,.25,.18,n);for(let e=0;e<=30;e++)t.quader(s.p(e/30*a,158.6,.12),s.t,s.n,e%10?.16:.6,.2,.75,n,Z.STEIN,!1)}{let e=f4.ob,r=Math.hypot(e[2]-e[0],e[3]-e[1]),a=[];for(let e=0;e<3;e++){let t=(e+.5)*r/3;a.push({u:t,y:162.3,b:2.7,h:3.2,teil:[3,2],fasche:.35,bank:0});for(let e of[-.8,.8])a.push({u:t+e,y:159.2,b:1.15,h:1.7,bogen:!0,teil:[2,1],fasche:.2})}let o=c4(t,e,152.5,166.9,a,{...i,steinBis:0});for(let e=0;e<3;e++)for(let i of[-.9,0,.9])t.quader(o.p((e+.5)*r/3+i,161.3,.04),o.t,o.n,.7,.08,.7,n,Z.STEIN);l4(t,e,166.5,.5,.35,n)}{let a=f4.gi,o=[];for(let e of[-2,2])o.push({u:4.3+e,y:154.7,b:2.4,h:3.1,bogen:!0,teil:[4,2],fasche:.4},{u:4.3+e,y:163,b:2.1,h:2.9,bogen:!0,teil:[4,2],fasche:.4});o.push({u:10,y:153.6,b:1.5,h:2.6,bogen:!0,tuer:!0,rahmen:$(`4a3526`),fasche:.35},{u:10,y:157.6,b:1.2,h:2.4,bogen:!0,fasche:.35},{u:10,y:161.3,b:1.2,h:2.4,bogen:!0,fasche:.35},{u:10,y:164.7,b:1.05,h:1.05,bogen:!0,fasche:.25,bank:0});let s=c4(t,a,152.5,167,o,i);for(let e of[-2,2]){t.quader(s.p(4.3+e,158.9,.35),s.t,s.n,2.7,.75,.35,n,Z.STEIN),t.quader(s.p(4.3+e,159.25,.35),s.t,s.n,2.5,.7,2,[12,13,13],Z.GLAS);for(let r of[-1.2,-.42,.42,1.2])t.quader(s.p(4.3+e+r,159.25,.38),s.t,s.n,.22,.74,2,n,Z.STEIN);t.quader(s.p(4.3+e,161.25,.35),s.t,s.n,2.8,.85,.2,n,Z.STEIN),t.quader(s.p(4.3+e,161.45,.28),s.t,s.n,2.3,.55,.35,$(`b9b8ae`),Z.METALL)}let c=[],l=[[4.3,168.8],[3.5,170.6],[2.6,172.4],[1.75,174.2],[.85,176.6]];c.push([-4.3,166.9]);for(let[e,[t,n]]of l.entries())c.push([-t,n]),l[e+1]&&c.push([-l[e+1][0],n]);let u=c.slice().reverse().map(e=>[-e[0],e[1]]),d=S4(t,a,[...c,...u].map(e=>[e[0]+4.3,e[1]]),-.4,.46,e,Z.PUTZ,n);for(let e of[-1.15,1.15])C4(t,d,4.3+e,168.7,1,1.5,.06,r,n);C4(t,d,4.3,172.3,.5,.55,.06,r,n);let f=d.p(4.3,176.6,-.17);t.dreh(f[0],f[2],[[.85,176.6],[.75,177.2],[.4,177.6],[0,177.7]],12,n,Z.STEIN)}}{let e=$(`d0c4a5`),n=$(`b8aa88`);t.dreh(-187.6,-481.75,[[5.2,161.7],[5.2,162.3],[4.6,162.3],[4.6,163.1],[4,163.1],[3.7,164.2],[2.6,165.1],[1.2,165.6],[0,165.7]],24,n,Z.STEIN);for(let n=0;n<4;n++){let r=[.72,2.45,3.86,5.58][n],i=[Math.cos(r),0,Math.sin(r)],a=[-i[2],0,i[0]],o=(e,t,n)=>[-187.6+i[0]*(5.95+n)+a[0]*e,t,-481.75+i[2]*(5.95+n)+a[2]*e];t.quader(o(0,153.8,.02),a,i,2.2,.12,4.6,[20,24,20],Z.LACK);for(let n of[-1.35,1.35])t.quader(o(n,153.4,.12),a,i,.5,.4,5.4,e,Z.STEIN);t.quader(o(0,158.5,.12),a,i,3.4,.45,.5,e,Z.STEIN)}}{let e=[294.1,-922.4,293.7,-937],n=$(`efe9da`);for(let r=0;r<7;r++){let i=u4(e,.6+r*2.23,.75);t.dreh(i[0],i[1],[[.5,148],[.5,148.4],[.4,148.5],[.36,153.4],[.52,153.6],[.52,153.9]],14,n,Z.PUTZ)}l4(t,e,153.7,1.3,.7,n),l4(t,e,154.4,1.5,.2,n)}{let e=$(`a89c86`),n=$(`8a7e69`),r=[335.42,-484.48,340.12,-513.48],i=[];for(let e=0;e<7;e++){let t=(e+.5)*4.197142857142857;i.push({u:t,y:e===3?148.1:149,b:2.1,h:e===3?4.6:3.6,bogen:!0,spitz:!0,tuer:e===3,tiefe:.55,teil:[3,2],fasche:.22,rahmen:$(`5a4632`)},{u:t,y:155,b:2.3,h:2.4,teil:[3,2],tiefe:.35,fasche:.2,rahmen:$(`5e4a3a`)})}c4(t,r,147.2,159.8,i,{putz:e,stein:e,steinBis:159.8,fascheF:n,rahmenF:n}),l4(t,r,154,.14,.2,n,{m:Z.STEIN}),l4(t,r,159.4,.5,.35,n,{m:Z.STEIN})}{let e=-532.6,n=Y(369.3,e),r=[.16,0,-.987],i=[.987,0,.16],a=$(`8f7a5c`),o=[44,46,40],s=(t,n)=>[369.3+r[0]*t+i[0]*n,e+r[2]*t+i[2]*n],c=(e,a,o,c,l,u,d,f)=>{let p=s(e,o);t.quader([p[0],n+a,p[1]],r,i,c,l,u,d,f)};c(0,-.2,0,6.2,6.2,.45,$(`7e7466`),Z.STEIN),c(0,.25,0,4.4,4.4,.22,a,Z.STEIN),c(0,.47,0,3.6,3.6,.22,a,Z.STEIN),c(0,.69,0,2.3,2.3,.5,a,Z.STEIN),c(0,1.19,0,1.75,1.75,1.75,a,Z.STEIN),c(0,2.94,0,2.1,2.1,.28,a,Z.STEIN),t.dreh(369.3,e,[[.72,n+3.2],[.66,n+3.5],[.6,n+4.3],[.62,n+5.1],[.6,n+5.5],[.38,n+5.75],[.17,n+5.85],[.16,n+5.98],[.24,n+6.1],[.25,n+6.3],[.2,n+6.42],[.4,n+6.44],[.38,n+6.54],[.22,n+6.6],[0,n+6.64]],24,o,Z.LACK,0);for(let e of[-1,1])c(e*.55,4.35,.28,.24,.7,.3,o,Z.LACK);c(.62,3.3,.62,.07,.07,3.6,o,Z.LACK),c(.62,5,.62,.4,.09,.08,o,Z.LACK),c(-.35,4.5,.6,.45,.3,.1,o,Z.LACK)}{let e=$(`e4dcc8`),n=$(`a89a80`),r=$(`f1ede2`),i=h4,a=[],o={putz:e,stein:$(`b3a78f`),steinBis:146.2,fascheF:n,rahmenF:r,mp:Z.STEIN};for(let e of[-1,1])for(let t=0;t<4;t++){let n=25.95+e*(10+t*4.5);for(let e of[-.85,.85])a.push({u:n+e,y:146.8,b:1.3,h:2.4,teil:[2,3],fasche:.14},{u:n+e,y:150.4,b:1.3,h:2.7,teil:[2,3],fasche:.14});a.push({u:n,y:154.3,b:2.7,h:3,bogen:!0,teil:[4,2],fasche:.3})}c4(t,i,142.7,158.2,a,o),l4(t,i,153.6,.22,.25,n,{m:Z.STEIN}),l4(t,i,157.8,.5,.35,n,{m:Z.STEIN});let s=u4(i,18.35,.7),c=u4(i,33.55,.7),l=[...s,...c],u=[];for(let e of[-4.6,0,4.6])for(let t of[-.85,.85])for(let n of[150.4,154.4])u.push({u:7.6+e+t,y:n,b:1.35,h:2.7,teil:[2,3],fasche:.14});u.push({u:7.6,y:144.8,b:3,h:4.2,bogen:!0,tuer:!0,tiefe:.6,rahmen:$(`5a4030`),teil:[4,3],fasche:.35});for(let e of[-5,5])u.push({u:7.6+e,y:146.4,b:1.6,h:2.6,teil:[2,3],fasche:.14});c4(t,l,142.7,158.4,u,o);for(let[e,n]of[[u4(i,18.35,0),s],[c,u4(i,33.55,0)]])c4(t,[...e,...n],142.7,158.4,[],o);let d=[[0,158.4],[.05,159.6]];for(let e=0;e<=6;e++){let t=e/6*Math.PI/2;d.push([.05+2.3*Math.sin(t),159.6+2.2*(1-Math.cos(t))])}let f=[];for(let e=0;e<=14;e++){let t=Math.PI*(1-e/14);f.push([7.6+Math.cos(t)*5,162.4+Math.sin(t)*3])}let p=S4(t,l,[...d,...f,...d.slice().reverse().map(e=>[15.2-e[0],e[1]])],-.45,.45,e,Z.STEIN,n);for(let e of[-1.7,0,1.7])C4(t,p,7.6+e,159.6,1.15,1.9,.02,r,n);let m=$(`5f8274`),h=149.2,g=(e,t,n)=>{let r=u4(l,7.6+e,n);return[r[0],t,r[1]]};t.quader(p.p(7.6,148.85,1.5),p.t,p.n,11,3.4,.35,$(`a57b4c`),Z.LACK),t.flaeche([g(-5.9,h,3.5),g(5.9,h,3.5),g(4.2,150.89999999999998,0),g(-4.2,150.89999999999998,0)],[0,1,2,0,2,3],[p.n[0]*.43,.9,p.n[2]*.43],m,Z.METALL,[[0,0],[11.8,0],[10,3.9],[1.7,3.9]]);for(let e of[-1,1]){let r=[g(e*5.9,h,0),g(e*5.9,h,3.5),g(e*4.2,150.89999999999998,0)];t.flaeche(e>0?[r[1],r[0],r[2]]:r,[0,1,2],[p.t[0]*e*.7,.7,p.t[2]*e*.7],m,Z.METALL,[[0,0],[3.5,0],[1.7,2.4]]);let i=g(e*4.8,0,2.7);t.dreh(i[0],i[2],[[.55,143.5],[.55,144.9],[.4,145],[.36,148.29999999999998],[.55,148.7],[.55,148.85]],14,n,Z.STEIN)}{let e=-690.6,n=$(`4b5358`);t.dreh(485.4,e,[[4.1,173.6],[4.1,174.2],[3.5,175.6],[2.4,177],[1.6,177.7],[1.5,178.2]],8,n,Z.LACK,.39),t.dreh(485.4,e,[[1.3,178.1],[1.3,180.3]],8,r,Z.PUTZ,.39),t.dreh(485.4,e,[[1.75,180.3],[1.5,181.2],[.7,182.3],[.2,183.4],[.06,187],[0,187]],8,n,Z.LACK,.39)}for(let[i,a]of[[[485.6,-646,508.3,-645],4],[[508.3,-645,524.5,-644.3],3]]){let o=Math.hypot(i[2]-i[0],i[3]-i[1])/a;for(let s=0;s<a;s++){let a=(s+.5)*o,c=[[a-1.9,155.7],[a-1.9,157.3]];for(let e=0;e<=10;e++){let t=Math.PI*(1-e/10);c.push([a+Math.cos(t)*1.5,157.5+Math.sin(t)*1.7])}c.push([a+1.9,157.3],[a+1.9,155.7]),C4(t,S4(t,i,c,-1.6,1.65,e,Z.STEIN,n),a,156.3,1,1.5,.06,r,n)}}{let n=-679.6,r=Y(503.2,n);t.dreh(503.2,n,[[3,r-.3],[3,r+2.9]],8,e,Z.STEIN),t.dreh(503.2,n,[[3.7,r+2.9],[3.3,r+3.5],[2.2,r+4.3],[1.4,r+5.3],[.8,r+6.6],[.15,r+7.6],[0,r+8]],8,$(`4b5358`),Z.LACK)}}{let e=-419.6,n=Y(516,e)-.4,r=$(`c3b497`),i=$(`e4e1d8`),a=$(`8c8069`),o=$(`4c5154`);t.dreh(516,e,[[6.02,n],[6.02,n+1.3]],48,a,Z.STEIN),t.dreh(516,e,[[5.92,n+1.3],[5.92,160.2]],48,r,Z.STEIN),t.dreh(516,e,[[5.92,160.1],[6.3,160.25],[6.3,161.25],[5.95,161.25],[5.95,160.7],[0,160.7]],48,i,Z.PUTZ),t.dreh(516,e,[[4.75,160.7],[4.75,163.6]],32,[20,26,28],Z.GLAS),t.dreh(516,e,[[4.7,163.55],[5.35,163.6],[5.35,163.85],[0,164.6]],32,$(`b9c0c2`),Z.METALL);for(let n=0;n<16;n++){let r=n/16*6.2832,i=[Math.cos(r),0,Math.sin(r)],a=[-i[2],0,i[0]];t.quader([516+i[0]*4.76,160.7,e+i[2]*4.76],a,i,.09,.12,2.9,o,Z.LACK,!1)}for(let r of[n+1.9,n+5.3,n+8.7,n+12])for(let n=0;n<12;n++){let i=(n+.3)/12*6.2832,a=[Math.cos(i),0,Math.sin(i)],o=[-a[2],0,a[0]],s=(t,n)=>[516+a[0]*t,r+n,e+a[2]*t];t.quader(s(5.88,-.12),o,a,1.24,.2,2.05,$(`d6cbb2`),Z.STEIN),t.quader(s(5.9,0),o,a,.98,.2,1.8,[16,20,22],Z.GLAS,!1);for(let[e,n,i,c]of[[0,.06,0,1.8],[-.46,.06,0,1.8],[.46,.06,0,1.8],[0,.98,1.15,.06],[0,.98,0,.07],[0,.98,1.74,.07]])t.quader([s(5.93,i)[0]+o[0]*e,r+i,s(5.93,i)[2]+o[2]*e],o,a,n,.18,c,$(`efeee9`),Z.LACK,!1)}}{let e=98.05,n=-719.35,r=$(`cdbfa0`),i=$(`c4b594`),a=$(`96523c`);t.dreh(e,n,[[2.95,158],[2.78,178.3]],32,r,Z.STEIN),t.dreh(e,n,[[2.76,177.10000000000002],[3.25,177.75],[3.25,179.05],[2.75,179.05],[2.75,178.4],[0,178.4]],32,i,Z.STEIN);for(let i=0;i<20;i++){let a=i/20*6.2832,o=[Math.cos(a),0,Math.sin(a)],s=[-o[2],0,o[0]];t.quader([e+o[0]*3.02,177.15,n+o[2]*3.02],s,o,.3,.5,.6,r,Z.STEIN)}for(let r=0;r<10;r++){let o=(r+.5)/10*6.2832,s=[Math.cos(o),0,Math.sin(o)],c=[-s[2],0,s[0]];t.quader([e+s[0]*3,179,n+s[2]*3],c,s,1.12,.5,.95,i,Z.STEIN),t.quader([e+s[0]*3,179.95000000000002,n+s[2]*3],c,s,1.2,.56,.12,a,Z.KLINKER),r%3==0&&t.quader([e+s[0]*2.8,174.3-r,n+s[2]*2.8],c,s,.18,.1,1.2,[12,12,12],Z.LACK)}}{let e=2740,n=-108.15,r=$(`c6bfae`),i=$(`4e4138`),a=$(`4d5256`);t.dreh(e,n,[[3.75,374],[3.45,380],[3.22,403.8]],40,r,Z.STEIN),t.dreh(e,n,[[3.2,403.65000000000003],[3.55,403.75],[3.55,404.55]],12,i,Z.LACK),t.dreh(e,n,[[3.4,404.5],[3.4,405.7]],12,[14,16,17],Z.GLAS),t.dreh(e,n,[[3.5,405.65000000000003],[3.85,405.65000000000003],[3.85,405.85],[2.6,406.7],[.3,408.2],[.07,409.6],[0,409.6]],12,a,Z.LACK);for(let r=0;r<24;r++){let a=r/24*6.2832,o=[Math.cos(a),0,Math.sin(a)],s=r%2?3.42*Math.cos(Math.PI/12):3.46;t.quader([e+o[0]*s,404.5,n+o[2]*s],[-o[2],0,o[0]],o,r%2?.1:.2,.14,1.2,i,Z.LACK,!1)}for(let[r,i,a,o]of[[-2,388,1,1.7],[1.2,393,.8,1.4],[2.6,377.2,1.4,2.6]]){let s=[Math.cos(r),0,Math.sin(r)];t.quader([e+s[0]*(i<380?3.5:3.3),i,n+s[2]*(i<380?3.5:3.3)],[-s[2],0,s[0]],s,a,.5,o,[14,13,12],Z.LACK)}}{let e=[[-12.2,-789.5],[-8,-789.2],[-5.1,-792.2],[-4.6,-797.3],[-7.1,-800],[-10.5,-800.6],[-13.1,-798.8],[-13.8,-792.6]],n=-9.2,r=-795,i=$(`c9bd9f`),a=$(`b5a789`),o=$(`5a6064`),s=(i,a,o,s,c,l)=>{for(let u=0;u<8;u++){let d=e[u],f=e[(u+1)%8],p=(e,t,i)=>[n+(e[0]-n)*t,i,r+(e[1]-r)*t],m=(d[0]+f[0])/2-n,h=(d[1]+f[1])/2-r,g=Math.hypot(m,h),_=(o-s)*g,v=Math.hypot(_,a-i)||1;t.viereck(p(f,o,i),p(d,o,i),p(d,s,a),p(f,s,a),[m/g*(a-i)/v,_/v,h/g*(a-i)/v],c,l)}};for(let e of[187.6,201.9])s(e,e+.5,1.02,1.07,a,Z.STEIN),s(e+.5,e+.75,1.07,1.01,a,Z.STEIN);s(202.9,203.35,1.02,1.13,a,Z.STEIN),s(203.35,203.5,1.13,1.13,o,Z.LACK),s(203.5,206.3,1.13,.36,o,Z.LACK),s(206.3,206.3,.36,0,o,Z.LACK),t.dreh(n,r,[[1.35,206.1],[1.35,208.6]],8,[16,17,18],Z.GLAS),t.dreh(n,r,[[1.75,208.5],[1.7,208.75],[1.35,209.4],[.7,209.9],[.3,210.6],[.06,213.2],[0,213.2]],8,o,Z.LACK);for(let e=0;e<8;e++){let i=e*Math.PI/4;t.dreh(n+Math.cos(i)*1.4,r+Math.sin(i)*1.4,[[.16,206.2],[.16,208.6]],6,$(`6d7378`),Z.LACK)}for(let o=0;o<8;o++){let s=e[o],c=e[(o+1)%8],l=[(s[0]+c[0])/2-n,(s[1]+c[1])/2-r],u=Math.hypot(...l),d=[l[0]/u,0,l[1]/u],f=Math.hypot(c[0]-s[0],c[1]-s[1]),p=[(c[0]-s[0])/f,0,(c[1]-s[1])/f],m=(e,t,n)=>[(s[0]+c[0])/2+p[0]*e+d[0]*n,t,(s[1]+c[1])/2+p[2]*e+d[2]*n];for(let e of[-1,1])t.quader(m(e*(f/2-.3),188.3,.06),p,d,.6,.16,13.6,i,Z.STEIN);for(let e of[190.5,197]){u4([...s,...c],0,0);let n=(t,n,r)=>m(Math.cos(t)*n*.5,e+1+Math.sin(t)*n*.95,r);for(let r=0;r<14;r++){let i=r/14*6.2832,o=(r+1)/14*6.2832;t.viereck(m(0,e+1,.05),n(i,1,.05),n(o,1,.05),m(0,e+1,.05),d,[14,14,14],Z.LACK),t.viereck(n(i,1,.07),n(i,1.35,.07),n(o,1.35,.07),n(o,1,.07),d,a,Z.STEIN)}}}}{let e=v4,n=$(`d2c5a4`),r=$(`dfd4b4`),i=$(`c2b491`),a=$(`4a3c30`),o=[];for(let e=0;e<5;e++){let t=1.5+e*2.18;o.push({u:t,y:144.4,b:1.15,h:2.3,teil:[2,1],rahmen:a,tiefe:.45,bank:0},{u:t,y:148.1,b:1.15,h:2.5,bogen:!0,teil:[2,2],rahmen:a,tiefe:.45,fasche:.22})}for(let e of[2.9,4.5,7.3,8.9])o.push({u:e,y:152.6,b:1.05,h:2.3,teil:[2,3],tiefe:.3,fasche:.16});c4(t,e,143.4,156,o,{putz:r,stein:n,steinBis:151.7,fascheF:i,rahmenF:a}),l4(t,e,151.6,.18,.28,i,{m:Z.STEIN}),l4(t,e,147.3,.12,.2,i,{m:Z.STEIN});let s=[[-5.855,155.9],[-5.855,157.3]];[4.95,4.05,3.15,2.25,1.35].forEach((e,t)=>{s.push([-e,157.3+t*1.35],[-e,157.3+(t+1)*1.35])});let c=S4(t,e,[...s,...s.slice().reverse().map(e=>[-e[0],e[1]])].map(e=>[e[0]+5.855,e[1]]),-.42,.47,r,Z.PUTZ,i);for(let e of[-.75,.75])C4(t,c,5.855+e,157.6,.95,2,.04,a,i);C4(t,c,5.855,161.3,.6,1,.04,a,i);let[l,u]=[293.7,-197];t.dreh(l,u,[[.1,149.8],[.6,150.4],[1.35,151.7],[1.35,156.1],[1.55,156.3],[1.55,156.6],[1.4,156.6],[1.4,157.4],[1.15,157.4],[1.15,156.6],[0,156.6]],20,n,Z.STEIN);for(let e of[-.5,.5,1.5]){let n=[Math.cos(e),0,Math.sin(e)];t.quader([l+n[0]*1.33,153,u+n[2]*1.33],[-n[2],0,n[0]],n,.6,.1,1.9,[12,13,13],Z.GLAS)}}{let e=[126.75,-649.05,140.3,-646.95],n=$(`f0ebe0`),r=$(`bb7c69`),i=$(`4c5046`),a=[];for(let e of[.9,2.35])a.push({u:e,y:155.2,b:.85,h:1.65,teil:[2,3],fasche:.2});a.push({u:5.2,y:153.9,b:2.6,h:3.2,bogen:!0,tuer:!0,teil:[4,2],tiefe:.5,fasche:.35},{u:9.3,y:155.2,b:2.6,h:1.7,teil:[4,3],fasche:.22},{u:12.7,y:153.9,b:1.05,h:2.3,bogen:!0,tuer:!0,teil:[2,1],fasche:.2,fuell:$(`55583f`)},{u:12.6,y:157.4,b:1,h:1.6,teil:[3,3],fasche:.18});for(let e of[.9,2.7])a.push({u:e,y:158.4,b:.95,h:1.55,teil:[2,2],fasche:.2});for(let e of[.9,2.6,6,8.6,9.7,12.5])a.push({u:e,y:161.7,b:.8,h:1.1,teil:[2,2],fasche:.15});let o=c4(t,e,152.9,163.7,a,{putz:n,stein:$(`a89c86`),steinBis:154,fascheF:r,rahmenF:i});l4(t,e,160.7,.1,.14,i),l4(t,e,163.3,.4,.3,$(`7a4a3a`));let s=[...u4(e,4.1,.45),...u4(e,11,.45)],c=[];for(let e of[1.3,2.7,4.3,5.7])c.push({u:e,y:158.35,b:.95,h:1.6,teil:[2,3],tiefe:.2,fasche:.18});c4(t,s,157.3,160.5,c,{putz:n,stein:n,fascheF:r,rahmenF:i});for(let e of[4.1,11])t.quader(o.p(e,157.3,.22),o.t,o.n,.06,.46,3.2,n,Z.PUTZ);t.quader(o.p(7.55,157,.3),o.t,o.n,7.2,.6,.35,r,Z.STEIN),t.quader(o.p(7.55,156.75,.2),o.t,o.n,6.9,.4,.27,r,Z.STEIN),t.quader(o.p(7.55,160.4,.32),o.t,o.n,7.3,.7,.22,r,Z.ZIEGEL)}for(let e of[[480.6,-444.3,481.1,-429.5],[481.1,-429.5,492.6,-429.9],[492.1,-444.7,480.6,-444.3]])l4(t,e,149,.05,.75,$(`ddd8cc`));{let e=$(`7f888e`),n=$(`eef0ee`),r=(r,i,a,o,s,c,l)=>{let u=Math.hypot(r[2]-r[0],r[3]-r[1]),d=[...u4(r,0,.34),...u4(r,u,.34)],f=[],p=$(i);for(let t=0,n=Math.max(1,Math.round(u/3.6));t<n;t++)f.push({u:(t+.5)*u/n,y:149.15,b:u/n-.7,h:2.7,teil:[3,1],tiefe:.3,bank:0,rahmen:e});for(let e of c)for(let t of s)f.push({u:t*u,y:e,b:1.25,h:1.75,teil:[2,2],tiefe:.2,bank:0});let m=c4(t,d,147.2,a,f,{putz:p,stein:p,fascheF:p.map(e=>e*1.1),rahmenF:n});for(let e of[0,u])t.quader([m.p(e,0,-.16)[0],147.2,m.p(e,0,-.16)[2]],m.t,m.n,.06,.34,a-147.2,p,Z.PUTZ);t.quader(m.p(u/2,152.3,.06),m.t,m.n,u,.14,.5,e,Z.METALL),t.quader(m.p(u/2,a,-.1),m.t,m.n,u+.3,.5,o-a,e,Z.METALL);for(let n=0;n<=u/.6;n++)t.quader(m.p(n*.6,a,.17),m.t,m.n,.04,.05,o-a,e,Z.METALL,!1);if(t.quader(m.p(u/2,a-.1,.1),m.t,m.n,u+.5,.5,.14,$(`8d959a`),Z.METALL),l){let[r,i,a,o]=l;t.quader(m.p(r*u,a,.35),m.t,m.n,i,1.1,o-a,[14,17,19],Z.GLAS);for(let e=0;e<=5;e++)t.quader(m.p(r*u+(e/5-.5)*i,a,.91),m.t,m.n,.08,.06,o-a,n,Z.LACK,!1);for(let e=0;e<=4;e++)t.quader(m.p(r*u,a+e/4*(o-a),.91),m.t,m.n,i,.06,.09,n,Z.LACK,!1);t.quader(m.p(r*u,o,.35),m.t,m.n,i+.3,1.3,.15,e,Z.METALL)}};r([340.7,-515.9,341.6,-521.8],`bd7566`,164.2,167.7,[.42,.78],[153.4,156.5,159.6],[.16,1.4,161,166.4]),r([341.9,-524.1,342.6,-536],`76a2bd`,166.6,170.8,[.12,.29,.71,.88],[153.2,156.3,159.4,162.5],[.5,3.6,162.3,169.6]),r([342.9,-545.2,343.8,-557.2],`dcc68c`,163.2,167.1,[.14,.34,.66,.86],[153.2,156.3,159.4],[.5,3.4,159.2,166])}{let e=[379.1,-562.7,390.8,-563.3],n=11.715,r=n/2,i=$(`cbc7bc`),a=$(`b56b5a`),o=$(`41332e`),s=$(`eeeae2`),c=$(`e6e2d8`),l=[{u:2.9,y:149.2,b:2.6,h:2.1,bogen:!0,teil:[4,2],fasche:.3},{u:6.7,y:148.4,b:1.8,h:3,bogen:!0,spitz:!0,tuer:!0,tiefe:.8,rahmen:o,teil:[2,1],fasche:.35},{u:9.9,y:149.3,b:1.5,h:1.6,bogen:!0,teil:[2,2],fasche:.28}];for(let e of[3.2,6.7,9.7])l.push({u:e,y:153.2,b:1.6,h:1.75,teil:[3,3],fasche:.3});let u=c4(t,e,147,156.7,l,{putz:i,stein:i,steinBis:156.7,fascheF:a,rahmenF:c});t.viereck(u.p(0,156.6),u.p(n,156.6),u.p(n,160.4),u.p(0,160.4),u.n,s,Z.PUTZ),t.viereck(u.p(0,160.4),u.p(n,160.4),u.p(r,168.8),u.p(r,168.8),u.n,s,Z.PUTZ);let d=e=>{let t=e<=160.4?r:Math.max(.05,r*(1-(e-160.4)/8.4));return[r-t,r+t]};t.quader(u.p(r,156.55,.1),u.t,u.n,11.915,.3,.2,o,Z.LACK),T4(t,u,156.7,160.2,d,[2.6,4.3,7.8,9.3],o,s,c,.16),t.quader(u.p(r,160.15,.14),u.t,u.n,11.915,.34,.22,o,Z.LACK),T4(t,u,160.35,163.1,d,[3.9,7.9],o,s,c,.16),T4(t,u,163.1,165.7,d,[5,6.6],o,s,c,.16),T4(t,u,165.7,168.3,d,[],o,s,c,.16),t.quader(u.p(6,160.7,.16),u.t,u.n,.95,.1,2.1,$(`9fa6a8`),Z.LACK);for(let e of[-1,1]){w4(t,u,r+e*6.1075,160.05,r,168.75,.3,.3,o);let n=u.p(r+e*6.1575,160.1,.34),i=u.p(r,168.95,.34),a=u.p(r,168.95,-.1),s=u.p(r+e*6.1575,160.1,-.1);t.viereck(n,i,a,s,[u.t[0]*e*.8,.6,u.t[2]*e*.8],$(`a5553c`),Z.ZIEGEL)}let f=[377.6,-577.2,379.1,-562.7];T4(t,{t:[.103,0,.995],n:[-.995,0,.103],p:(e,t,n)=>{let r=u4(f,e,n);return[r[0],t,r[1]]}},156.7,160.1,()=>[0,14.57],[2,5.2,8.4,11.6],o,s,c,.16);let p=[390.8,-563.3,391.2,-575.4];T4(t,{t:[.033,0,-.999],n:[.999,0,.033],p:(e,t,n)=>{let r=u4(p,e,n);return[r[0],t,r[1]]}},156.7,159.6,()=>[0,12.1],[2,5.2,8.4],o,s,c,.16)}{let e=[397.9,-511,397.2,-503.7],n=7.33,r=[-.0955,0,.9954],i=[-.9954,0,-.0955],a={t:r,n:i,p:(t,n,r)=>{let i=u4(e,t,r);return[i[0],n,i[1]]}},o=$(`9aa2a6`),s=$(`eceeec`);t.quader(a.p(n/2,146,.35),r,i,n,.7,12.6,[10,20,24],Z.BLAUGLAS),t.quader(a.p(3,158.6,.35),r,i,4.2,.7,4.1,[10,20,24],Z.BLAUGLAS),t.quader(a.p(3,162.7,.35),r,i,4.5,.9,.3,o,Z.METALL);for(let e of[.85,5.15])t.quader(a.p(e,158.6,.35),r,i,.14,.76,4.1,o,Z.METALL);for(let[e,s]of[[0,.8],[5.2,n]])t.quader(a.p((e+s)/2,158.6,.1),r,i,s-e,.24,4,o,Z.METALL);for(let e of[.05,7.28])t.quader(a.p(e,146,.35),r,i,.16,.78,12.7,o,Z.METALL);for(let[e,n,o,c,l]of[[.2,3,1.3,1.1],[1.6,3,1.4,1.2],[3.1,3,1,1.1],[4.2,3,1.6,1.1],[3.1,.9,1,1.3],[4.3,1,1.8,1.2],[.2,4.4,.8,2.6,`b7b06a`],[1.2,5.2,1.7,1],[3.1,5.5,1.1,.8],[4.2,4.6,1,1.9],[5.7,5.4,1.2,1.1,`b8705c`],[5.7,4.2,1.2,1.1,`a86a5c`],[.2,7.2,.9,.9],[1.8,6.8,1.1,1.7],[3.1,7.9,1.4,.7],[4,6.9,1,1],[5.9,6.7,1.1,.9],[5.9,7.8,1,1.3],[1.4,9.4,1.1,1.5],[3.1,8.9,.9,.8],[4.1,9.9,1.3,1.6],[5.9,10.2,1.1,1.2],[1.3,8.6,1.5,.6,`5f8f78`],[3.1,11.8,2,.9],[1.2,13.1,1.6,1.7],[3.3,13.4,1.6,2]]){let u=e+o/2,d=146.6+n;if(l)t.quader(a.p(u,d,.7),r,i,o,.04,c,$(l),Z.LACK);else{t.quader(a.p(u,d,.71),r,i,o,.04,c,[12,13,13],Z.GLAS);for(let n of[0,1])t.quader(a.p(u,d+n*(c-.09),.74),r,i,o,.14,.09,s,Z.LACK),t.quader(a.p(e+.045+n*(o-.09),d,.74),r,i,.09,.14,c,s,Z.LACK,!1)}}for(let e=1;e<5;e++)t.quader(a.p(n/2,146.6+e*2.95,.71),r,i,7.13,.05,.07,o,Z.METALL);for(let e=1;e<6;e++)t.quader(a.p(e*n/6,146.4,.71),r,i,.05,.05,12.2,o,Z.METALL,!1)}{let e=_4,n=$(`c9c7c8`),r=$(`dcdad6`),i=$(`f0efeb`),a=[],o=[155.4,159.3,163.6];for(let e of[2,4.9,7.8,32.8,35.7,38.6])for(let[t,n]of[2.7,2.7,2.1].entries())a.push({u:e,y:o[t],b:1.9,h:n,teil:[3,3],fasche:.1});for(let e=0;e<7;e++)a.push({u:11.3+e*3,y:e===3?153.8:154.9,b:2.2,h:e===3?12.1:11,bogen:!0,tiefe:.4,fuell:$(`b2b0b4`),laibung:r,fasche:.12,bank:e===3?0:1});let s=c4(t,e,151.6,167.8,a,{putz:n,stein:$(`b9b5b0`),fascheF:r,rahmenF:i});for(let[e,n]of[[0,19.1],[21.5,40.6]])t.quader(s.p((e+n)/2,151.6,.05),s.t,s.n,n-e,.16,2.9,$(`b0aca8`),Z.STEIN);for(let e=0;e<7;e++){let n=11.3+e*3;e===3?t.quader(s.p(n,153.8,-.36),s.t,s.n,1.5,.12,2.7,$(`4a3c32`),Z.LACK):C4(t,s,n,155.5,1.35,2.6,-.4,i,r),C4(t,s,n,159.4,1.35,2.6,-.4,i,r),C4(t,s,n,163.7,1.35,1.3,-.4,i,r)}l4(t,e,167.3,.6,.4,r,{konsolen:.8}),t.quader(s.p(20.3,167.7,.15),s.t,s.n,22,.5,.9,r,Z.PUTZ);for(let e=0;e<=44;e++)t.quader(s.p(9.3+e*.5,168.6,.2),s.t,s.n,.04,.04,.9,i,Z.LACK,!1);t.quader(s.p(20.3,169.5,.2),s.t,s.n,22,.06,.06,i,Z.LACK)}{let e={J:`00111 00010 00010 00010 00010 10010 01100`,E:`11111 10000 10000 11110 10000 10000 11111`,N:`10001 11001 10101 10101 10011 10001 10001`,T:`11111 00100 00100 00100 00100 00100 00100`,O:`01110 10001 10001 10001 10001 10001 01110`,W:`10001 10001 10001 10101 10101 11011 10001`,R:`11110 10001 10001 11110 10100 10010 10001`};for(let n of[2.45,5.6])[...`JENTOWER`].forEach((r,i)=>e[r].split(` `).forEach((e,r)=>{for(let a=0;a<5;a++)if(e[a]===`1`){let e=n-(i*6+a-23)*.44/17.5,o=[Math.cos(e),0,Math.sin(e)],s=[o[2],0,-o[0]];t.quader([128.2+o[0]*17.5,281.6-r*.44,-592.6+o[2]*17.5],s,o,.44*1.02,.22,.44*1.02,[196,26,32],Z.LACK,!1)}}))}}let d=new bs(e.geometrie(),O);d.castShadow=d.receiveShadow=!0,n.add(d)}let A=function(e,t,n){let r=new rb,i=.045,{westkante:a,strichW:o,gleisW:s,gleisO:c,ostkante:l}=v6,u=(e,t,n,r,a)=>((e,t,n)=>Array.from({length:n+1},(e,t)=>t/n))(0,1,n).map(n=>o=>{let s=e(o);return[s+(t(o)-s)*n,i,r+(a-r)*n]});r.band(0,u(e=>a(e),s,4,0,2),y6,b6),r.band(1,u(s,c,4,0,2),y6,b6),r.band(0,u(c,l,3,0,1.45),y6,b6),r.band(6,u(e=>l(e)-1.65,e=>l(e)-.3,1,0,1).map(e=>t=>{let n=e(t);return n[1]+=.006,n}),-526,-576),r.band(6,u(e=>l(e)-1.65,e=>l(e)-.3,1,0,1).map(e=>t=>{let n=e(t);return n[1]+=.006,n}),-604,-628);for(let[e,t,n,o]of[[a,-1,w6,x6],[l,1,T6,S6]]){let a=e=>i+C6*E6(n,e)*1,s=[],c=y6;for(let[e,t]of n)Math.abs(t-e)>12&&(s.push([c,e]),c=t);s.push([c,b6]);for(let[n,c]of s)r.band(4,[[-.3,0],[0,.3]].map(([n,r])=>i=>[e(i)+t*n,.053,r]),n,c),r.band(3,[t=>[e(t),i,1],n=>[e(n)+t*.012,a(n)-.015,.8]],n,c),r.band(3,[n=>[e(n)+t*.012,a(n)-.015,.3],n=>[e(n)+t*.035,a(n),.2],n=>[e(n)+t*.15,a(n),0]],n,c),r.band(2,[.15,1.6,3,o].map(n=>r=>[e(r)+t*n,a(r)-.004,n]),n,c),r.band(2,[[o,0],[o+.5,-.2]].map(([n,r])=>i=>[e(i)+t*n,r?-.05:a(i)-.004,n]),n,c)}let d=.059,f=(e,t,n,i,a,o)=>{for(let s=n;s>i;s-=a+o)r.band(5,[-t/2,t/2].map((t,n)=>r=>[e(r)+t,d,n]),s,Math.max(i,s-a),a>4?1.5:1)};f(o,.12,-419,b6,3,6),f(o,.12,y6,-396,3,6),f(e=>(c(e)+l(e))/2,.12,y6,-391,3,6),f(e=>c(e)+.1,.22,-424,-572,1e3,0),f(e=>l(e)-1.72,.12,-424,-575,1,1),f(e=>l(e)-1.72,.12,-606,-640,1,1),f(e=>s(e),.12,-428,b6,1e3,0),f(e=>c(e),.12,-606,b6,1e3,0),f(e=>s(e),.12,y6,-384,1e3,0),f(e=>c(e),.12,y6,-384,1e3,0);let p=(e,t,n)=>r.band(5,u(e,t,3,0,1).map(e=>t=>{let n=e(t);return n[1]=d,n}),n,n-.5);p(e=>a(e)+.35,e=>s(e)-.1,-419),p(e=>c(e)+.3,e=>l(e)-.35,-569),p(e=>c(e)+.2,e=>l(e)-.35,-394);for(let e of[-382.5,-387])for(let t=a(e)+.5;t<l(e)-.5;t+=.7)r.band(5,[0,.4].map((e,n)=>()=>[t+e,d,n]),e,e-.12);let m=(e,t,n)=>{r.band(5,[-.08,.08].map((t,n)=>()=>[e+t,d,n]),t,t+n*2.6),r.band(5,[-1,1].map((r,i)=>a=>[e+r*.42*Math.max(0,1-Math.abs(a-t-n*2.6)/1.6),d,i]),t+n*2.6,t+n*4.2,.2)};for(let e of[-432,-455])m((a(e)+o(e))/2+.1,e,1),m((o(e)+s(e))/2,e,1);for(let e of[-552,-530])m((c(e)+l(e)-1.5)/2,e,-1);let h=[];for(let e of t.tram.edges){let t=[];for(let n=0;n<e.p.length;n+=2)t.push([e.p[n],e.p[n+1]]);if(!t.some(e=>e[0]>505&&e[0]<600&&e[1]<y6&&e[1]>b6))continue;let n=new ml(t.map(e=>new W(e[0],0,e[1])),!1,`centripetal`),i=Math.ceil(n.getLength()/1.2),a=n.getSpacedPoints(i).map(e=>[e.x,e.z]).filter(e=>e[0]>470&&e[0]<620&&e[1]<y6&&e[1]>b6);if(!(a.length<2)){h.push(a);for(let e of[-1,1]){let t=a.map((e,t)=>{let n=a[Math.max(0,t-1)],r=a[Math.min(a.length-1,t+1)],i=Math.hypot(r[0]-n[0],r[1]-n[1])||1;return[e,-(r[1]-n[1])/i,(r[0]-n[0])/i]}),n=e=>t.map(([t,n,r])=>[t[0]+n*e,t[1]+r*e]);r.zug(8,n(e*.5),.2,.061),r.zug(7,n(e*.53),.06,.067),r.zug(7,n(e*.447),.025,.067)}}}let g=(e,t,n,a,o)=>{let s=r.p.length/3;for(let[s,c]of[[0,0],[1,0],[1,1],[0,1]]){let l=e+(s-.5)*n,u=t+(c-.5)*a;r.p.push(l,Y(l,u,!0)+i+.012,u),r.n.push(0,1,0),r.k.push(o,s,c)}r.i.push(s,s+2,s+1,s,s+3,s+2)};for(let e=-372,t=0;e>b6;e-=23.7,t++)g(c(e)+1.4+t%3*.3,e,.66,.66,9),g(a(e)+1.9+t%2*2.4,e-9,.66,.66,9),E6(T6,e-6)===1&&g(l(e-6)-.18,e-6,.32,.52,10),E6(w6,e-13)===1&&g(a(e-13)+.18,e-13,.32,.52,10);let _=r.mesh(nb());return e.add(_),{teile:[_,...function(e,t,n){let r=new o4,{westkante:i,ostkante:a,gleisW:o,gleisO:s}=v6;Q(`6b7f90`);let c=Q(`a9aaa6`),l=Q(`8b8f90`);Q(`2c3032`),Q(`d9d6c4`);let u=(e,t)=>ib(r,e,t,Y(e,t)),d=(e,t)=>{let n=Y(e,t);return r.dreh(e,t,[[.24,n-.1],[.24,n+.12],[.155,n+.16],[.115,n+7.9],[0,n+7.95]],14,c,Z.PUTZ),[e,n+7.2,t]};for(let e of[-400,-432,-462,-492,-522,-550,-612,-645])u(a(e)+.5,e);for(let e of[-446,-488,-512,-548,-582,-615,-648])u(i(e)-.55,e);let f=[],p=e=>{let t=[];for(let r of n)for(let n=1;n<r.length;n++){let i=r[n-1],a=r[n];(i[1]-e)*(a[1]-e)<=0&&i[1]!==a[1]&&a[0]>525&&a[0]<560&&t.push(i[0]+(a[0]-i[0])*(e-i[1])/(a[1]-i[1]))}return t};for(let e of[-384,-417.5,-447,-477,-507,-537,-567,-608,-634,-658]){let t=d(i(e)-.7,e),n=d(a(e)+.75,e);for(let r=0;r<10;r++){let i=r=>[t[0]+(n[0]-t[0])*r,t[1]+(n[1]-t[1])*r-4.4*r*(1-r),e];f.push(...i(r/10),...i((r+1)/10))}for(let r of p(e)){let i=(r-t[0])/(n[0]-t[0]);f.push(r,t[1]-4.4*i*(1-i),e,r,Y(r,e)+5.5,e)}}for(let e of n)for(let t=1;t<e.length;t++){let[n,r]=[e[t-1],e[t]];f.push(n[0],Y(n[0],n[1],!0)+5.5,n[1],r[0],Y(r[0],r[1],!0)+5.5,r[1])}let m=new _o;m.setAttribute(`position`,new q(f,3));let h=new Cc(m,new dc({color:1776927,transparent:!0,opacity:.55}));h.frustumCulled=!1,e.add(h);for(let e=-484;e>-564;e-=2.4){let t=i(e)-.35,n=Y(t,e);r.dreh(t,e,[[.065,n],[.065,n+.82],[.045,n+.88],[0,n+.89]],8,Q(`dcdcd6`),Z.LACK)}for(let e of[-437,-561]){let t=a(e)+.6,n=Y(t,e);r.dreh(t,e,[[.2,n],[.23,n+.85],[.24,n+.87],[.1,n+1],[0,n+1]],12,Q(`6d7377`),Z.LACK)}for(let[e,t]of[[-452,1],[-519,-1]]){let n=t>0?a(e)+2.95:i(e)-2.6,o=Y(n,e);r.quader([n,o,e],[0,0,1],[1,0,0],.95,.32,1.15,Q(`8d9390`),Z.LACK)}let g=[],_=[],v=[],y=(e,t,n,i,a,o)=>{let s=Y(e,t),c=g.length/3,l=i/4+.002,u=l+.246,d=i===3?.13:.5;for(let[r,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.push(e-r*o*a/2,s+n+i*a*d,t+o*.07),_.push(r<0?l:u,.5+i*d);v.push(c,c+1,c+2,c,c+2,c+3),r.quader([e,s+n-a*d*.9,t+o*.06],[1,0,0],[0,0,1],a*.3,.015,a*d*1.5,Q(`8c9091`),Z.METALL)},b=(e,t,n)=>{let i=Y(e,t);r.dreh(e,t,[[.03,i],[.03,i+n],[0,i+n]],8,l,Z.METALL)};{let e=-545,t=a(e)+.45;b(t,e,3),y(t,e,2.6,0,.62,1),e=-521,t=a(e)+.5,y(t+.02,e,2.9,1,.55,1.6),e=-427,t=a(e)+.45,b(t,e,3),y(t,e,2.6,0,.62,1),e=-556,t=i(e)-.5,b(t,e,2.9),y(t,e,2.5,2,.5,-1),e=-483,t=i(e)-.5,b(t,e,3),y(t,e,2.6,0,.62,-1),e=-609,t=a(e)+.6,b(t,e,3),y(t,e,2.8,3,.9,1)}let x=new _o;x.setAttribute(`position`,new q(g,3)),x.setAttribute(`uv`,new q(_,2)),x.setIndex(v),x.computeVertexNormals();let S=new bs(x,new _d({map:function(){let e=document.createElement(`canvas`);e.width=1024,e.height=256;let t=e.getContext(`2d`);t.lineJoin=`round`,t.translate(128,128),t.rotate(Math.PI/4);let n=(e,n)=>{t.fillStyle=n,t.beginPath(),t.roundRect(-e,-e,2*e,2*e,10),t.fill()};n(86,`#222`),n(83,`#f4f4f0`),n(56,`#e9b21a`),t.setTransform(1,0,0,1,384,128),t.fillStyle=`#f4f4f0`,t.beginPath(),t.arc(0,0,124,0,7),t.fill(),t.fillStyle=`#15549a`,t.beginPath(),t.arc(0,0,118,0,7),t.fill(),t.strokeStyle=`#f4f4f0`,t.lineWidth=9;for(let e of[-48,48])t.beginPath(),t.arc(e,24,32,0,7),t.stroke();t.beginPath(),t.moveTo(-48,24),t.lineTo(-22,-26),t.lineTo(30,-26),t.lineTo(-4,24),t.lineTo(-48,24),t.moveTo(-4,24),t.lineTo(-26,-40),t.moveTo(-40,-40),t.lineTo(-14,-40),t.moveTo(48,24),t.lineTo(26,-46),t.lineTo(46,-48),t.stroke(),t.setTransform(1,0,0,1,640,128),t.fillStyle=`#f4f4f0`,t.fillRect(-124,-124,248,248),t.fillStyle=`#15549a`,t.fillRect(-116,-116,232,232),t.fillStyle=`#f4f4f0`,t.font=`bold 190px "Atkinson Hyperlegible",sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`P`,0,10),t.setTransform(1,0,0,1,896,128),t.fillStyle=`#f4f4f0`,t.fillRect(-126,-34,252,68),t.fillStyle=`#1c4f8f`,t.fillRect(-122,-30,244,60),t.fillStyle=`#f4f4f0`,t.font=`bold 38px "Atkinson Hyperlegible",sans-serif`,t.fillText(`Löbdergraben`,0,3);let r=new Tc(e);return r.colorSpace=ft,r.anisotropy=8,r}(),alphaTest:.5,side:2}));e.add(S);let C=new bs(r.geometrie(),t);return C.castShadow=C.receiveShadow=!0,e.add(C),[h,S,C]}(e,n,h)],bahn:h}}(n,m,O);h5(92,`Verkehr rollt an`),await g5();let j=new d6(p,n,p5,e),M=new Tx(m,n,p5),N=new s8(b,n,p5,M.matF,O);w.start(n,O,M);let P=new c5({huelle:u5,vk:M,raum:N,geb:D,bm:j,strn:w,szene:n,netz:m,mobil:p5}),F=new Cv(r,l5(`szene`));Object.assign(F,{enableDamping:!0,dampingFactor:.08,minDistance:25,maxDistance:9e3,maxPolarAngle:1.5,zoomToCursor:!0,autoRotateSpeed:.35}),F.listenToKeyEvents(l5(`szene`)),F.keyPanSpeed=30;let ee=null,I=null,L=!1,te=e=>{I=e,M.sicht=e,e||(L=!1);let t=!!e;l5(`mitfahren`).setAttribute(`aria-pressed`,t),l5(`mitfahren`).textContent=t?`Aussteigen`:`Mitfahren`,l5(`fahrersicht`).hidden=!t,l5(`fahrersicht`).setAttribute(`aria-pressed`,L)},ne=e=>{let[,[t,n],r,i,a]=m5[e],o=i*Math.PI/180,s=a*Math.PI/180,c=new W(t,Y(t,n)+(r<1e3?25:0),n);return{t:c,c:new W(t+Math.sin(s)*Math.cos(o)*r,c.y+Math.sin(o)*r,n-Math.cos(s)*Math.cos(o)*r)}},re=(e,t)=>{P.ende(),te(null);let n=ne(e);t||f5?(r.position.copy(n.c),F.target.copy(n.t),ee=null):ee={c0:r.position.clone(),t0:F.target.clone(),...n,p:0,h:Math.min(900,r.position.distanceTo(n.c)*.22)};for(let t of l5(`ansichten`).children)t.setAttribute(`aria-pressed`,t.dataset.k===e)};for(let[e,[t]]of Object.entries(m5)){let n=document.createElement(`button`);n.type=`button`,n.textContent=t,n.dataset.k=e,n.onclick=()=>re(e),l5(`ansichten`).append(n)}re(m5[d5.get(`ansicht`)]?d5.get(`ansicht`):`innenstadt`,!0),F.addEventListener(`start`,()=>{ee=null;for(let e of l5(`ansichten`).children)e.setAttribute(`aria-pressed`,!1)});let ie=(e,t,n)=>new K(...e).lerp(new K(...t),Math.max(0,Math.min(1,n)));function ae(e){let t=50.93*Math.PI/180,r=9*Math.PI/180,s=(e-13.2)*Math.PI/12,c=Math.sin(t)*Math.sin(r)+Math.cos(t)*Math.cos(r)*Math.cos(s),l=Math.asin(c),u=Math.atan2(Math.sin(s),Math.cos(s)*Math.sin(t)-Math.tan(r)*Math.cos(t)),d=X.sonne.value.set(-Math.sin(u)*Math.cos(l),c,Math.cos(u)*Math.cos(l)),f=l*57.3,p=fn.smoothstep(f,-7,9),m=1-fn.smoothstep(f,-6,4);X.nacht.value=m;let h=1-fn.smoothstep(f,2,26),g=o.material.uniforms,_=ie([.008,.013,.035],[.085,.235,.6],p),v=ie([.022,.03,.055],[.52,.68,.84],p);v.lerp(new K(.8,.42,.22),h*p*.7).multiplyScalar(1-.22*h*p),g.oben.value.copy(_),g.unten.value.copy(v),g.glut.value.setRGB(1,.55+.3*(1-h),.25+.5*(1-h)).multiplyScalar(p*(.35+h)),n.fog.color.copy(v),n.fog.grund=45e-6+h*4e-5,X.himmel.value.copy(_).lerp(v,.35),X.horizont.value.copy(v);let y=m>.97;i.position.copy(y?new W(.4,.75,.5).normalize():d),i.color.copy(y?new K(.5,.62,.95):ie([1,.92,.79],[1,.55,.27],h)),i.intensity=y?.4:3.7*fn.smoothstep(f,-1,9)+0,a.color.copy(ie([.16,.22,.42],[.86,.91,1],p)),a.groundColor.copy(ie([.03,.035,.05],[.66,.56,.47],p)),a.intensity=.95+.62*p,i.userData.r=i.position.clone(),u5.dataset.zeit=e;let b=Math.round(e*60)%1440;l5(`zeitwert`).textContent=String(b/60|0).padStart(2,`0`)+`:`+String(b%60).padStart(2,`0`)}let oe=d5.has(`zeit`)?parseFloat(d5.get(`zeit`)):16;l5(`zeit`).value=Number.isFinite(oe)?oe:16,ae(+l5(`zeit`).value),l5(`zeit`).oninput=e=>ae(+e.target.value);let se=e=>{M.menge(e),l5(`verkehrwert`).textContent=e.toLocaleString(`de-DE`)+` Fahrzeuge`},ce=d5.has(`verkehr`)?Math.max(0,Math.min(4e3,+d5.get(`verkehr`)||0)):p5?1200:2400;l5(`verkehr`).value=ce,se(ce),l5(`verkehr`).oninput=e=>se(+e.target.value);let le=e=>{F.autoRotate=e,l5(`drehen`).setAttribute(`aria-pressed`,e)};le(d5.get(`drehen`)===`1`&&!f5),l5(`drehen`).onclick=()=>le(!F.autoRotate),l5(`mitfahren`).onclick=()=>{if(I){re(`innenstadt`);return}let e=M.cars.filter(e=>e.pos?.dx!==void 0&&e.k.c<=4&&e.typ!==`lkw`).sort((e,t)=>Math.hypot(e.pos.x-F.target.x,e.pos.z-F.target.z)-Math.hypot(t.pos.x-F.target.x,t.pos.z-F.target.z));e[0]&&(ee=null,te(e[0]))},l5(`fahrersicht`).onclick=()=>{L=!L,l5(`fahrersicht`).setAttribute(`aria-pressed`,L)},l5(`fahren`).onclick=()=>{let e=I?.pos||F.target;if(I){let e=I;te(null),P.start(e.pos.x,e.pos.z)}else P.start(e.x,e.z);P.an&&(ee=null,le(!1),F.enabled=!1,l5(`fahren`).blur(),l5(`szene`).focus({preventScroll:!0}))},P.beiEnde=()=>{I=null,M.sicht=null,F.enabled=!0;let e=new W().subVectors(r.position,F.target);e.y=0,e.setLength(70),F.target.y=Y(F.target.x,F.target.z),r.position.copy(F.target).add(e),r.position.y+=38};let ue=m.orte.map(([e,t,n])=>{let r=document.createElement(`span`);return r.textContent=e,l5(`orte`).append(r),{e:r,p:new W(t,Y(t,n)+({JenTower:152,"Stadtkirche St. Michael":72,Fuchsturm:34}[e]||26),n)}}),de=d5.get(`namen`)!==`0`,fe=l5(`namen`);fe.setAttribute(`aria-pressed`,de),fe.onclick=()=>{de=!de,fe.setAttribute(`aria-pressed`,de)};let pe=performance.now(),me=()=>{let t=u5.clientWidth,n=u5.clientHeight;e.setSize(t,n,!1),r.aspect=t/n,r.updateProjectionMatrix()};new ResizeObserver(me).observe(u5),me();let he=performance.now(),ge=!0,_e=0,ve=0,ye=t,be=0;new IntersectionObserver(e=>{ge=e[0].isIntersecting}).observe(u5);let xe=new W,Se=new W,Ce={bilder:0,t:he,fps:0},we={t:0,R:0,p:new W,s:new W};function Te(a){if(requestAnimationFrame(Te),!ge||document.hidden){he=a;return}let s=Math.min(.1,(a-he)/1e3);if(he=a,X.zeit.value+=s,ee){ee.p=Math.min(1,ee.p+s/3.2);let e=ee.p<.5?4*ee.p**3:1-(2-2*ee.p)**3/2;r.position.lerpVectors(ee.c0,ee.c,e),r.position.y+=Math.sin(e*Math.PI)*ee.h,F.target.lerpVectors(ee.t0,ee.t,e),ee.p>=1&&(ee=null)}if(Ce.bilder++,a-Ce.t>1e3&&(Ce.fps=Ce.bilder*1e3/(a-Ce.t),Ce.bilder=0,Ce.t=a,d5.get(`fest`)!==`1`&&a-pe>6e3)){let n=ye;Ce.fps<38?(be=0,n=Math.max(Math.min(.8,t),ye*.85)):Ce.fps>56&&ye<t&&++be>2&&(be=0,n=Math.min(t,ye*1.12)),n!==ye&&(ye=n,e.setPixelRatio(ye),Ce.pr=ye)}P.schritt(s),P.an&&(I=M.sicht=P.auto||P.fuss),M.update(s,r.position,r),N.schritt(X.zeit.value,r.position,X.nacht.value,M.bildk);let c=52;if(P.an)c=P.kamera(s,r,F.target).fov;else if(I?.pos?.dx!==void 0){let e=I.pos,t=Math.hypot(e.x-r.position.x,e.z-r.position.z)>300,n=Math.atan2(e.dz,e.dx);I.kw??=n;let i=n-I.kw;i=Math.atan2(Math.sin(i),Math.cos(i)),I.kw+=i*(1-Math.exp(-s*(L?7:2.6)));let a=Math.cos(I.kw),o=Math.sin(I.kw),c=I.typ===`bus`?1.7:I.typ===`transporter`?1.25:1;if(L){let t=I.typ===`bus`?5.9:I.typ===`transporter`?1.35:.72;xe.set(e.x+e.dx*t+e.dz*.1,e.y+(I.typ===`bus`?2.1:I.typ===`transporter`?1.72:I.typ===`suv`?1.52:1.36),e.z+e.dz*t-e.dx*.1),r.position.copy(xe),Se.set(xe.x+a*30,xe.y-1.5,xe.z+o*30),F.target.copy(Se)}else{let n=I.typ===`bus`?13:8.2;xe.set(e.x-a*n-o*.7,e.y+2.45*c,e.z-o*n+a*.7),t?r.position.copy(xe):r.position.lerp(xe,1-Math.exp(-s*7)),Se.set(e.x+a*9,e.y+1.25*c,e.z+o*9),t?F.target.copy(Se):F.target.lerp(Se,1-Math.exp(-s*9))}r.lookAt(F.target)}else F.update(s);F.target.x=Math.max(wv+200,Math.min(wv+Ev-200,F.target.x)),F.target.z=Math.max(ty+200,Math.min(Tv-200,F.target.z));let l=Y(r.position.x,r.position.z)+(P.an?.5:I?1.1:3);r.position.y<l&&(r.position.y=l);let u=r.position.distanceTo(F.target);r.near=I?L||P.nah?.3:P.an?.5:1.1:Math.max(.6,Math.min(12,(r.position.y-l)*.06)),r.fov+=((I?c:42)-r.fov)*Math.min(1,s*3),r.updateProjectionMatrix();let d=1-fn.smoothstep(r.position.y-l,25,160);n.fog.density=n.fog.grund+d*36e-5,o.position.copy(r.position);let f=I?85:Math.max(160,Math.min(p5?900:1700,u*1.15));Se.copy(F.target).lerp(r.position,.12),I?.pos&&Se.set(I.pos.x+I.pos.dx*45,I.pos.y,I.pos.z+I.pos.dz*45);let p=i.shadow.camera;Math.abs(p.right-f)>f*.12&&(p.left=p.bottom=-f,p.right=p.top=f,p.near=10,p.far=6e3,p.updateProjectionMatrix(),i.shadow.normalBias=f/1400,i.shadow.bias=-f*(p5?5e-7:25e-8));let m=p.right*2/i.shadow.mapSize.x*8;if(Se.set(Math.round(Se.x/m)*m,Math.round(Se.y/m)*m,Math.round(Se.z/m)*m),i.target.position.copy(Se),i.position.copy(i.userData.r).multiplyScalar(2800).add(Se),i.castShadow=i.intensity>.1,(_e+=s)>.15&&!(ve%=6))_e=0,ve=1;else if(ve){let e=r.position;[null,()=>j.update(e),()=>k.update(e),()=>N.update(e),()=>w.update(e),()=>T.update(e,X.zeit.value)][ve](),ve=(ve+1)%6}if(_e===0){{let e=Math.hypot(r.position.x-545,r.position.z+510);A.teile.forEach((t,n)=>{t.visible=e<(n?700:1300)})}D.wm.ordne(),D.dm.ordne()}T.sicht(r),function(e){for(py=performance.now()+e;fy.length&&performance.now()<py;){let e=fy[0];if(e.weg){fy.shift();continue}let t=e.gen.next();t.done&&(fy.shift(),e.fertig?.(t.value))}}(a-pe<5e3?14:3),e.shadowMap.autoUpdate=!1;{let t=we,n=t.p.distanceTo(i.target.position)>f*.06||t.R!==p.right||t.s.distanceToSquared(i.userData.r)>1e-7,r=a-t.t;(I||(n?r>45:r>(u<260?45:u<600?160:400)))&&(e.shadowMap.needsUpdate=!0,t.t=a,t.R=p.right,t.p.copy(i.target.position),t.s.copy(i.userData.r))}for(let e of[i,i.target,o,P.saeule])e&&(e.updateMatrix(),e.matrixWorld.copy(e.matrix));e.render(n,r);let h=u5.clientWidth,g=u5.clientHeight,_=[];for(let e of ue){xe.copy(e.p);let t=xe.distanceTo(r.position);xe.project(r);let n=de&&!I&&xe.z<1&&Math.abs(xe.x)<1.05&&Math.abs(xe.y)<1&&t<6e3&&t>60&&!_.some(e=>Math.abs(e[0]-xe.x)*h<300&&Math.abs(e[1]-xe.y)*g<44);n&&_.push([xe.x,xe.y]),e.e.style.display=n?``:`none`,n&&(e.e.style.transform=`translate(${((xe.x+1)/2*h).toFixed(1)}px,${((1-xe.y)/2*g).toFixed(1)}px) translate(-50%,-100%)`,e.e.style.opacity=Math.max(.25,Math.min(1,1.35-t/5e3)))}}(function(e){let t=new vd;t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
gl_Position.z += 5e-5;`)},t.customProgramCacheKey=()=>`fahrzeugschatten`,e.traverse(e=>{e.isMesh&&e.material.userData?.fahrzeug&&(e.customDepthMaterial=t)})})(n),T.update(r.position,0),h5(97,`Letzte Handgriffe`),await g5();{let t=[];n.traverse(e=>{if(!e.isMesh)return;let n=e.geometry;t.push([e,e.visible,e.frustumCulled,e.count,n.instanceCount]),e.visible=!0,e.frustumCulled=!1,e.isInstancedMesh&&!e.count&&(e.count=1),n.isInstancedBufferGeometry&&!n.instanceCount&&(n.instanceCount=1)}),await e.compileAsync(n,r),e.setSize(64,64,!1),e.render(n,r);for(let[e,n,r,i,a]of t)e.visible=n,e.frustumCulled=r,e.isInstancedMesh&&(e.count=i),e.geometry.isInstancedBufferGeometry&&(e.geometry.instanceCount=a);me()}let Ee=e=>e.renderOrder*10+(e.material.transparent?5:e.material.alphaTest?3:e.userData.rang??1);e.setOpaqueSort((e,t)=>Ee(e.object)-Ee(t.object)||e.z-t.z||e.id-t.id),n.updateMatrixWorld(!0),n.matrixWorldAutoUpdate=!1,requestAnimationFrame(Te),d5.get(`fahren`)===`1`&&setTimeout(()=>l5(`fahren`).click(),1200),window.jena={spiel:P,cam:r,ctl:F,vk:M,gel:T,geb:D,anb:k,raum:N,r:e,stat:Ce,zeit:ae,los:re,bm:j,ground:Y,szene:n,strn:w},h5(100),setTimeout(()=>l5(`laden`).classList.add(`weg`),900)})().catch(e=>{console.error(e),l5(`ladetext`).textContent=`Die 3D-Ansicht konnte nicht geladen werden. Dein Browser braucht WebGL 2; lade die Seite sonst bitte neu.`,l5(`laden`).querySelector(`i`).remove()});