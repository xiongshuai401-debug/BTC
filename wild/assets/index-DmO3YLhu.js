(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,te=1031,ne=1033,A=33776,re=33777,ie=33778,j=33779,ae=35840,oe=35841,se=35842,ce=35843,le=36196,ue=37492,de=37496,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,M=37815,ye=37816,be=37817,xe=37818,N=37819,Se=37820,P=37821,F=36492,Ce=36494,we=36495,Te=36283,Ee=36284,et=36285,tt=36286,nt=2300,rt=2301,it=2302,at=2400,ot=2401,st=2402,ct=3200,lt=3201,ut=`srgb`,dt=`srgb-linear`,ft=`linear`,pt=`srgb`,mt=7680,ht=35044,gt=35048,_t=2e3,vt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},yt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),bt=1234567,xt=Math.PI/180,St=180/Math.PI;function Ct(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(yt[e&255]+yt[e>>8&255]+yt[e>>16&255]+yt[e>>24&255]+`-`+yt[t&255]+yt[t>>8&255]+`-`+yt[t>>16&15|64]+yt[t>>24&255]+`-`+yt[n&63|128]+yt[n>>8&255]+`-`+yt[n>>16&255]+yt[n>>24&255]+yt[r&255]+yt[r>>8&255]+yt[r>>16&255]+yt[r>>24&255]).toLowerCase()}function I(e,t,n){return Math.max(t,Math.min(n,e))}function wt(e,t){return(e%t+t)%t}function Tt(e,t,n){return(1-n)*e+n*t}function Et(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function L(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var en={DEG2RAD:xt,RAD2DEG:St,generateUUID:Ct,clamp:I,euclideanModulo:wt,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Tt,damp:function(e,t,n,r){return Tt(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(wt(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(bt=e);let t=bt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*xt},radToDeg:function(e){return e*St},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:L,denormalize:Et},R=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(I(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nn.copy(this).projectOnVector(e),this.sub(nn)}reflect(e){return this.sub(nn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nn=new z,rn=new tn,B=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(an.makeScale(e,t)),this}rotate(e){return this.premultiply(an.makeRotation(-e)),this}translate(e,t){return this.premultiply(an.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},an=new B;function on(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function sn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function cn(){let e=sn(`canvas`);return e.style.display=`block`,e}var ln={};function un(e){e in ln||(ln[e]=!0,console.warn(e))}function dn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var fn=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pn=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mn=function(){let e={enabled:!0,workingColorSpace:dt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hn(e.r),e.g=hn(e.g),e.b=hn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ft:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return un(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return un(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[dt]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function hn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _n,vn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_n===void 0&&(_n=sn(`canvas`)),_n.width=e.width,_n.height=e.height;let t=_n.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_n}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=sn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hn(t[e]/255)*255):t[e]=hn(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yn=0,bn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=Ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xn(r[t].image)):e.push(xn(r[t]))}else e=xn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var Sn=0,Cn=new z,wn=class e extends vt{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=Ct(),this.name=``,this.source=new bn(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cn).x}get height(){return this.source.getSize(Cn).y}get depth(){return this.source.getSize(Cn).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null,wn.DEFAULT_MAPPING=300,wn.DEFAULT_ANISOTROPY=1;var Tn=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this.w=I(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this.w=I(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},En=class extends vt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tn(0,0,e,t),this.scissorTest=!1,this.viewport=new Tn(0,0,e,t);let r=new wn({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bn(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},er=class extends En{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends wn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nr=class extends wn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rr=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ar.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ar.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ar.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ar):ar.fromBufferAttribute(r,t),ar.applyMatrix4(e.matrixWorld),this.expandByPoint(ar);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),or.copy(e.boundingBox)),or.applyMatrix4(e.matrixWorld),this.union(or)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ar),ar.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),mr.subVectors(this.max,pr),sr.subVectors(e.a,pr),cr.subVectors(e.b,pr),lr.subVectors(e.c,pr),ur.subVectors(cr,sr),dr.subVectors(lr,cr),fr.subVectors(sr,lr);let t=[0,-ur.z,ur.y,0,-dr.z,dr.y,0,-fr.z,fr.y,ur.z,0,-ur.x,dr.z,0,-dr.x,fr.z,0,-fr.x,-ur.y,ur.x,0,-dr.y,dr.x,0,-fr.y,fr.x,0];return!_r(t,sr,cr,lr,mr)||(t=[1,0,0,0,1,0,0,0,1],!_r(t,sr,cr,lr,mr))?!1:(hr.crossVectors(ur,dr),t=[hr.x,hr.y,hr.z],_r(t,sr,cr,lr,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ar).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ar).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ir=[new z,new z,new z,new z,new z,new z,new z,new z],ar=new z,or=new rr,sr=new z,cr=new z,lr=new z,ur=new z,dr=new z,fr=new z,pr=new z,mr=new z,hr=new z,gr=new z;function _r(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){gr.fromArray(e,a);let o=i.x*Math.abs(gr.x)+i.y*Math.abs(gr.y)+i.z*Math.abs(gr.z),s=t.dot(gr),c=n.dot(gr),l=r.dot(gr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var vr=new rr,yr=new z,br=new z,xr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(br)),this.expandByPoint(yr.copy(e.center).sub(br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sr=new z,Cr=new z,wr=new z,Tr=new z,Er=new z,ei=new z,ti=new z,ni=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sr.copy(this.origin).addScaledVector(this.direction,t),Sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cr.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(Cr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=Tr.dot(this.direction),s=-Tr.dot(wr),c=Tr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cr).addScaledVector(wr,d),f}intersectSphere(e,t){Sr.subVectors(e.center,this.origin);let n=Sr.dot(this.direction),r=Sr.dot(Sr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Sr)!==null}intersectTriangle(e,t,n,r,i){Er.subVectors(t,e),ei.subVectors(n,e),ti.crossVectors(Er,ei);let a=this.direction.dot(ti),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Tr.subVectors(this.origin,e);let s=o*this.direction.dot(ei.crossVectors(Tr,ei));if(s<0)return null;let c=o*this.direction.dot(Er.cross(Tr));if(c<0||s+c>a)return null;let l=-o*Tr.dot(ti);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},V=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ri.setFromMatrixColumn(e,0).length(),i=1/ri.setFromMatrixColumn(e,1).length(),a=1/ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ai,e,oi)}lookAt(e,t,n){let r=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),si.crossVectors(n,li),si.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),si.crossVectors(n,li)),si.normalize(),ci.crossVectors(li,si),r[0]=si.x,r[4]=ci.x,r[8]=li.x,r[1]=si.y,r[5]=ci.y,r[9]=li.y,r[2]=si.z,r[6]=ci.z,r[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],re=r[7],ie=r[11],j=r[15];return i[0]=a*x+o*T+s*O+c*A,i[4]=a*S+o*E+s*k+c*re,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*ee+s*ne+c*j,i[1]=l*x+u*T+d*O+f*A,i[5]=l*S+u*E+d*k+f*re,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*ee+d*ne+f*j,i[2]=p*x+m*T+h*O+g*A,i[6]=p*S+m*E+h*k+g*re,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*ee+h*ne+g*j,i[3]=_*x+v*T+y*O+b*A,i[7]=_*S+v*E+y*k+b*re,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*ee+y*ne+b*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=ri.set(r[0],r[1],r[2]).length(),a=ri.set(r[4],r[5],r[6]).length(),o=ri.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],ii.copy(this);let s=1/i,c=1/a,l=1/o;return ii.elements[0]*=s,ii.elements[1]*=s,ii.elements[2]*=s,ii.elements[4]*=c,ii.elements[5]*=c,ii.elements[6]*=c,ii.elements[8]*=l,ii.elements[9]*=l,ii.elements[10]*=l,t.setFromRotationMatrix(ii),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ri=new z,ii=new V,ai=new z(0,0,0),oi=new z(1,1,1),si=new z,ci=new z,li=new z,ui=new V,di=new tn,fi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(I(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-I(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(I(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-I(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(I(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-I(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ui.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ui,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return di.setFromEuler(this),this.setFromQuaternion(di,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER=`XYZ`;var pi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mi=0,hi=new z,gi=new tn,_i=new V,vi=new z,yi=new z,bi=new z,xi=new tn,Si=new z(1,0,0),Ci=new z(0,1,0),wi=new z(0,0,1),Ti={type:`added`},Ei={type:`removed`},ea={type:`childadded`,child:null},ta={type:`childremoved`,child:null},na=class e extends vt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mi++}),this.uuid=Ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new fi,r=new tn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new B}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.multiply(gi),this}rotateOnWorldAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.premultiply(gi),this}rotateX(e){return this.rotateOnAxis(Si,e)}rotateY(e){return this.rotateOnAxis(Ci,e)}rotateZ(e){return this.rotateOnAxis(wi,e)}translateOnAxis(e,t){return hi.copy(e).applyQuaternion(this.quaternion),this.position.add(hi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Si,e)}translateY(e){return this.translateOnAxis(Ci,e)}translateZ(e){return this.translateOnAxis(wi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vi.copy(e):vi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(yi,vi,this.up):_i.lookAt(vi,yi,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),gi.setFromRotationMatrix(_i),this.quaternion.premultiply(gi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ti),ea.child=e,this.dispatchEvent(ea),ea.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ei),ta.child=e,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ti),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yi,e,bi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yi,xi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};na.DEFAULT_UP=new z(0,1,0),na.DEFAULT_MATRIX_AUTO_UPDATE=!0,na.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ra=new z,ia=new z,aa=new z,oa=new z,sa=new z,ca=new z,la=new z,ua=new z,da=new z,fa=new z,pa=new Tn,ma=new Tn,ha=new Tn,ga=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ra.subVectors(e,t),r.cross(ra);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ra.subVectors(r,t),ia.subVectors(n,t),aa.subVectors(e,t);let a=ra.dot(ra),o=ra.dot(ia),s=ra.dot(aa),c=ia.dot(ia),l=ia.dot(aa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oa)!==null&&oa.x>=0&&oa.y>=0&&oa.x+oa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,oa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,oa.x),s.addScaledVector(a,oa.y),s.addScaledVector(o,oa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return pa.setScalar(0),ma.setScalar(0),ha.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),ha.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pa,i.x),a.addScaledVector(ma,i.y),a.addScaledVector(ha,i.z),a}static isFrontFacing(e,t,n,r){return ra.subVectors(n,t),ia.subVectors(e,t),ra.cross(ia).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ra.subVectors(this.c,this.b),ia.subVectors(this.a,this.b),ra.cross(ia).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;sa.subVectors(r,n),ca.subVectors(i,n),ua.subVectors(e,n);let s=sa.dot(ua),c=ca.dot(ua);if(s<=0&&c<=0)return t.copy(n);da.subVectors(e,r);let l=sa.dot(da),u=ca.dot(da);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(sa,a);fa.subVectors(e,i);let f=sa.dot(fa),p=ca.dot(fa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ca,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return la.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(la,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(sa,a).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_a={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},va={h:0,s:0,l:0},ya={h:0,s:0,l:0};function ba(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mn.workingColorSpace){return this.r=e,this.g=t,this.b=n,mn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mn.workingColorSpace){if(e=wt(e,1),t=I(t,0,1),n=I(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ba(i,r,e+1/3),this.g=ba(i,r,e),this.b=ba(i,r,e-1/3)}return mn.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=_a[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}copyLinearToSRGB(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return mn.workingToColorSpace(xa.copy(this),e),Math.round(I(xa.r*255,0,255))*65536+Math.round(I(xa.g*255,0,255))*256+Math.round(I(xa.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mn.workingColorSpace){mn.workingToColorSpace(xa.copy(this),t);let n=xa.r,r=xa.g,i=xa.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mn.workingColorSpace){return mn.workingToColorSpace(xa.copy(this),t),e.r=xa.r,e.g=xa.g,e.b=xa.b,e}getStyle(e=ut){mn.workingToColorSpace(xa.copy(this),e);let t=xa.r,n=xa.g,r=xa.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(va),this.setHSL(va.h+e,va.s+t,va.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(va),e.getHSL(ya);let n=Tt(va.h,ya.h,t),r=Tt(va.s,ya.s,t),i=Tt(va.l,ya.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xa=new H;H.NAMES=_a;var Sa=0,Ca=class extends vt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sa++}),this.uuid=Ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mt,this.stencilZFail=mt,this.stencilZPass=mt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wa=class extends Ca{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ta=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function Ea(e){Math.abs(e)>65504&&console.warn(`THREE.DataUtils.toHalfFloat(): Value out of range.`),e=I(e,-65504,65504),Ta.floatView[0]=e;let t=Ta.uint32View[0],n=t>>23&511;return Ta.baseTable[n]+((t&8388607)>>Ta.shiftTable[n])}function eo(e){let t=e>>10;return Ta.uint32View[0]=Ta.mantissaTable[Ta.offsetTable[t]+(e&1023)]+Ta.exponentTable[t],Ta.floatView[0]}var to=class{static toHalfFloat(e){return Ea(e)}static fromHalfFloat(e){return eo(e)}},no=new z,ro=new R,io=0,ao=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ht,this.updateRanges=[],this.gpuType=g,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Et(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=L(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Et(t,this.array)),t}setX(e,t){return this.normalized&&(t=L(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Et(t,this.array)),t}setY(e,t){return this.normalized&&(t=L(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Et(t,this.array)),t}setZ(e,t){return this.normalized&&(t=L(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Et(t,this.array)),t}setW(e,t){return this.normalized&&(t=L(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=L(t,this.array),n=L(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=L(t,this.array),n=L(n,this.array),r=L(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=L(t,this.array),n=L(n,this.array),r=L(r,this.array),i=L(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},oo=class extends ao{constructor(e,t,n){super(new Uint8Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},co=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lo=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},uo=0,fo=new V,po=new na,mo=new z,ho=new rr,go=new rr,_o=new z,vo=class e extends vt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=Ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(on(e)?co:so)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fo.makeRotationFromQuaternion(e),this.applyMatrix4(fo),this}rotateX(e){return fo.makeRotationX(e),this.applyMatrix4(fo),this}rotateY(e){return fo.makeRotationY(e),this.applyMatrix4(fo),this}rotateZ(e){return fo.makeRotationZ(e),this.applyMatrix4(fo),this}translate(e,t,n){return fo.makeTranslation(e,t,n),this.applyMatrix4(fo),this}scale(e,t,n){return fo.makeScale(e,t,n),this.applyMatrix4(fo),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,ho.min),this.boundingBox.expandByPoint(_o),_o.addVectors(this.boundingBox.max,ho.max),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(ho.min),this.boundingBox.expandByPoint(ho.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(ho.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(ho.min,go.min),ho.expandByPoint(_o),_o.addVectors(ho.max,go.max),ho.expandByPoint(_o)):(ho.expandByPoint(go.min),ho.expandByPoint(go.max))}ho.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_o.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_o));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_o.fromBufferAttribute(a,t),o&&(mo.fromBufferAttribute(e,t),_o.add(mo)),r=Math.max(r,n.distanceToSquared(_o))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new ao(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let c=new z,l=new z,u=new z,d=new R,f=new R,p=new R,m=new z,h=new z;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new z,y=new z,b=new z,x=new z;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_o.fromBufferAttribute(e,t),_o.normalize(),e.setXYZ(t,_o.x,_o.y,_o.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},yo=new V,bo=new ni,xo=new xr,So=new z,Co=new z,wo=new z,To=new z,Eo=new z,es=new z,ts=new z,ns=new z,rs=class extends na{constructor(e=new vo,t=new wa){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){es.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Eo.fromBufferAttribute(s,e),a?es.addScaledVector(Eo,r):es.addScaledVector(Eo.sub(t),r))}t.add(es)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(i),bo.copy(e.ray).recast(e.near),xo.containsPoint(bo.origin)===!1&&(bo.intersectSphere(xo,So)===null||bo.origin.distanceToSquared(So)>(e.far-e.near)**2)||(yo.copy(i).invert(),bo.copy(e.ray).applyMatrix4(yo),(n.boundingBox===null||bo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=as(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=as(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=as(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=as(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function is(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ns.copy(s),ns.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ns);return c<n.near||c>n.far?null:{distance:c,point:ns.clone(),object:e}}function as(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Co),e.getVertexPosition(c,wo),e.getVertexPosition(l,To);let u=is(e,t,n,r,Co,wo,To,ts);if(u){let e=new z;ga.getBarycoord(ts,Co,wo,To,e),i&&(u.uv=ga.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=ga.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=ga.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};ga.getNormal(Co,wo,To,t.normal),u.face=t,u.barycoord=e}return u}var os=class e extends vo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lo(c,3)),this.setAttribute(`normal`,new lo(l,3)),this.setAttribute(`uv`,new lo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ss(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function cs(e){let t={};for(let n=0;n<e.length;n++){let r=ss(e[n]);for(let e in r)t[e]=r[e]}return t}function ls(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function us(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mn.workingColorSpace}var ds={clone:ss,merge:cs},fs=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ps=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ms=class extends Ca{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fs,this.fragmentShader=ps,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=ls(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},hs=class extends na{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new z,_s=new R,vs=new R,ys=class extends hs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=St*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return St*2*Math.atan(Math.tan(xt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,_s,vs),t.subVectors(vs,_s)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bs=-90,xs=1,Ss=class extends na{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ys(bs,xs,e,t);r.layers=this.layers,this.add(r);let i=new ys(bs,xs,e,t);i.layers=this.layers,this.add(i);let a=new ys(bs,xs,e,t);a.layers=this.layers,this.add(a);let o=new ys(bs,xs,e,t);o.layers=this.layers,this.add(o);let s=new ys(bs,xs,e,t);s.layers=this.layers,this.add(s);let c=new ys(bs,xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cs=class extends wn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ws=class extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new os(5,5,5),i=new ms({name:`CubemapFromEquirect`,uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new rs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Ss(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ts=class extends na{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Es={type:`move`},ec=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Es)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ts;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tc=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new H(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},nc=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rc=class extends na{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ic=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ht,this.updateRanges=[],this.version=0,this.uuid=Ct()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ct()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ct()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ac=new z,oc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix4(e),this.setXYZ(t,ac.x,ac.y,ac.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyNormalMatrix(e),this.setXYZ(t,ac.x,ac.y,ac.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.transformDirection(e),this.setXYZ(t,ac.x,ac.y,ac.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Et(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=L(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=L(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=L(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=L(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=L(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Et(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Et(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Et(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Et(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=L(t,this.array),n=L(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=L(t,this.array),n=L(n,this.array),r=L(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=L(t,this.array),n=L(n,this.array),r=L(r,this.array),i=L(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ao(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},sc=new z,cc=new Tn,lc=new Tn,uc=new z,dc=new V,fc=new z,pc=new xr,mc=new V,hc=new ni,gc=class extends rs{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new V,this.bindMatrixInverse=new V,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fc),this.boundingBox.expandByPoint(fc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fc),this.boundingSphere.expandByPoint(fc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pc.copy(this.boundingSphere),pc.applyMatrix4(r),e.ray.intersectsSphere(pc)!==!1&&(mc.copy(r).invert(),hc.copy(e.ray).applyMatrix4(mc),this.boundingBox===null||hc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,hc))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;cc.fromBufferAttribute(r.attributes.skinIndex,e),lc.fromBufferAttribute(r.attributes.skinWeight,e),sc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=lc.getComponent(e);if(r!==0){let i=cc.getComponent(e);dc.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(uc.copy(sc).applyMatrix4(dc),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},_c=class extends na{constructor(){super(),this.isBone=!0,this.type=`Bone`}},vc=class extends wn{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yc=new V,bc=new V,xc=class e{constructor(e=[],t=[]){this.uuid=Ct(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new V)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new V;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:bc;yc.multiplyMatrices(i,t[r]),yc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new _c),this.bones.push(i),this.boneInverses.push(new V().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Sc=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cc=new V,wc=new V,Tc=[],Ec=new rr,el=new V,tl=new rs,nl=new xr,rl=class extends rs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,el)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cc),Ec.copy(e.boundingBox).applyMatrix4(Cc),this.boundingBox.union(Ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cc),nl.copy(e.boundingSphere).applyMatrix4(Cc),this.boundingSphere.union(nl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(tl.geometry=this.geometry,tl.material=this.material,tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(n),e.ray.intersectsSphere(nl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Cc),wc.multiplyMatrices(n,Cc),tl.matrixWorld=wc,tl.raycast(e,Tc);for(let e=0,n=Tc.length;e<n;e++){let n=Tc[e];n.instanceId=i,n.object=this,t.push(n)}Tc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vc(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},il=new z,al=new z,ol=new B,sl=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=il.subVectors(n,t).cross(al.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(il),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ol.getNormalMatrix(e),r=this.coplanarPoint(il).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cl=new xr,ll=new R(.5,.5),ul=new z,dl=class{constructor(e=new sl,t=new sl,n=new sl,r=new sl,i=new sl,a=new sl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cl)}intersectsSprite(e){return cl.center.set(0,0,0),cl.radius=.7071067811865476+ll.distanceTo(e.center),cl.applyMatrix4(e.matrixWorld),this.intersectsSphere(cl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ul.x=r.normal.x>0?e.max.x:e.min.x,ul.y=r.normal.y>0?e.max.y:e.min.y,ul.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fl=class extends Ca{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new z,ml=new z,hl=new V,gl=new ni,_l=new xr,vl=new z,yl=new z,bl=class extends na{constructor(e=new vo,t=new fl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)pl.fromBufferAttribute(t,e-1),ml.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=pl.distanceTo(ml);e.setAttribute(`lineDistance`,new lo(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(r),_l.radius+=i,e.ray.intersectsSphere(_l)===!1)return;hl.copy(r).invert(),gl.copy(e.ray).applyMatrix4(hl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=xl(this,e,gl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=xl(this,e,gl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=xl(this,e,gl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=xl(this,e,gl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(pl.fromBufferAttribute(s,i),ml.fromBufferAttribute(s,a),n.distanceSqToSegment(pl,ml,vl,yl)>r)return;vl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(vl);if(!(c<t.near||c>t.far))return{distance:c,point:yl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Sl=new z,Cl=new z,wl=class extends bl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Sl.fromBufferAttribute(t,e),Cl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Sl.distanceTo(Cl);e.setAttribute(`lineDistance`,new lo(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Tl=class extends Ca{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},El=new V,eu=new ni,tu=new xr,nu=new z,ru=class extends na{constructor(e=new vo,t=new Tl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(r),tu.radius+=i,e.ray.intersectsSphere(tu)===!1)return;El.copy(r).invert(),eu.copy(e.ray).applyMatrix4(El);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);nu.fromBufferAttribute(l,n),iu(nu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)nu.fromBufferAttribute(l,a),iu(nu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function iu(e,t,n,r,i,a,o){let s=eu.distanceSqToPoint(e);if(s<n){let n=new z;eu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var au=class extends wn{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ou=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},su=class e extends vo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new lo(a,3)),this.setAttribute(`normal`,new lo(o,3)),this.setAttribute(`uv`,new lo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cu=class e extends vo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new lo(i,3)),this.setAttribute(`normal`,new lo(i.slice(),3)),this.setAttribute(`uv`,new lo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},lu=class e extends cu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uu=class e extends vo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lo(p,3)),this.setAttribute(`normal`,new lo(m,3)),this.setAttribute(`uv`,new lo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},du=class extends Ca{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fu=class extends Ca{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ct,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pu=class extends Ca{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var gu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},_u=class extends gu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:at,endingEnd:at}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ot:i=e,o=2*t-n;break;case st:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ot:a=e,s=2*n-t;break;case st:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mu(t,this.TimeBufferType),this.values=mu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mu(e.times,Array),values:mu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _u(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case nt:t=this.InterpolantFactoryMethodDiscrete;break;case rt:t=this.InterpolantFactoryMethodLinear;break;case it:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nt;case this.InterpolantFactoryMethodLinear:return rt;case this.InterpolantFactoryMethodSmooth:return it}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&hu(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===it,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};bu.prototype.ValueTypeName=``,bu.prototype.TimeBufferType=Float32Array,bu.prototype.ValueBufferType=Float32Array,bu.prototype.DefaultInterpolation=rt;var xu=class extends bu{constructor(e,t,n){super(e,t,n)}};xu.prototype.ValueTypeName=`bool`,xu.prototype.ValueBufferType=Array,xu.prototype.DefaultInterpolation=nt,xu.prototype.InterpolantFactoryMethodLinear=void 0,xu.prototype.InterpolantFactoryMethodSmooth=void 0;var Su=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}};Su.prototype.ValueTypeName=`color`;var Cu=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}};Cu.prototype.ValueTypeName=`number`;var wu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)tn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Tu=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}};Tu.prototype.ValueTypeName=`quaternion`,Tu.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends bu{constructor(e,t,n){super(e,t,n)}};Eu.prototype.ValueTypeName=`string`,Eu.prototype.ValueBufferType=Array,Eu.prototype.DefaultInterpolation=nt,Eu.prototype.InterpolantFactoryMethodLinear=void 0,Eu.prototype.InterpolantFactoryMethodSmooth=void 0;var ed=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}};ed.prototype.ValueTypeName=`vector`;var td={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},nd=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rd=class{constructor(e){this.manager=e===void 0?nd:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};rd.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var id=new WeakMap,ad=class extends rd{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=td.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=id.get(a);e===void 0&&(e=[],id.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=sn(`img`);function s(){l(),t&&t(this);let n=id.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}id.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),td.remove(`image:${e}`);let n=id.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}id.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),td.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},od=class extends rd{constructor(e){super(e)}load(e,t,n,r){let i=new wn,a=new ad(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},sd=class extends na{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},cd=class extends sd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(na.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ld=new V,ud=new z,dd=new z,fd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new V,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new Tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(ud),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),ld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ld,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pd=class extends hs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},md=class extends fd{constructor(){super(new pd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hd=class extends sd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(na.DEFAULT_UP),this.updateMatrix(),this.target=new na,this.shadow=new md}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},gd=class extends vo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},_d=class extends ys{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},vd=RegExp(`[\\[\\]\\.:\\/]`,`g`),yd=`[^\\[\\]\\.:\\/]`,bd=`((?:WC+[\\/:])*)`.replace(`WC`,yd),xd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yd),Sd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yd),Cd=RegExp(`^`+bd+`([^\\[\\]:\\/]+)?`+xd+Sd+`$`),wd=[`material`,`materials`,`bones`,`map`],Td=class{constructor(e,t,n){let r=n||Ed.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ed=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vd,``)}static parseTrackName(e){let t=Cd.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ed.Composite=Td,Ed.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ed.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ed.prototype.GetterByBindingType=[Ed.prototype._getValue_direct,Ed.prototype._getValue_array,Ed.prototype._getValue_arrayElement,Ed.prototype._getValue_toArray],Ed.prototype.SetterByBindingTypeAndVersioning=[[Ed.prototype._setValue_direct,Ed.prototype._setValue_direct_setNeedsUpdate,Ed.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ed.prototype._setValue_array,Ed.prototype._setValue_array_setNeedsUpdate,Ed.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ed.prototype._setValue_arrayElement,Ed.prototype._setValue_arrayElement_setNeedsUpdate,Ed.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ed.prototype._setValue_fromArray,Ed.prototype._setValue_fromArray_setNeedsUpdate,Ed.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function ef(e,t,n,r){let i=tf(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case te:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ne:return e*t*4/i.components*i.byteLength;case A:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case ae:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case M:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case N:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case P:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case F:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*8;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function tf(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function nf(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},W={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},af={basic:{uniforms:cs([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:cs([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:cs([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:cs([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:cs([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:cs([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:cs([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:cs([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:cs([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:cs([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:cs([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distanceRGBA:{uniforms:cs([W.common,W.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distanceRGBA_vert,fragmentShader:U.distanceRGBA_frag},shadow:{uniforms:cs([W.lights,W.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};af.physical={uniforms:cs([af.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var of={r:0,b:0,g:0},sf=new fi,cf=new V;function lf(e,t,n,r,i,a,o){let s=new H(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(of,us(e)),r.buffers.color.setClear(of.r,of.g,of.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new rs(new os(1,1,1),new ms({name:`BackgroundCubeMaterial`,uniforms:ss(af.backgroundCube.uniforms),vertexShader:af.backgroundCube.vertexShader,fragmentShader:af.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),sf.copy(n.backgroundRotation),sf.x*=-1,sf.y*=-1,sf.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(sf.y*=-1,sf.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cf.makeRotationFromEuler(sf)),u.material.toneMapped=mn.getTransfer(r.colorSpace)!==pt,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new rs(new uu(2,2),new ms({name:`BackgroundMaterial`,uniforms:ss(af.background.uniforms),vertexShader:af.background.vertexShader,fragmentShader:af.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=mn.getTransfer(r.colorSpace)!==pt,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function uf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=u(e.createVertexArray()),s[a]=c),c}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function df(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function ff(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function pf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new sl,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function mf(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new ws(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var hf=4,gf=[.125,.215,.35,.446,.526,.582],_f=20,vf=new pd,yf=new H,bf=null,xf=0,Sf=0,Cf=!1,wf=(1+Math.sqrt(5))/2,Tf=1/wf,Ef=[new z(-wf,Tf,0),new z(wf,Tf,0),new z(-Tf,0,wf),new z(Tf,0,wf),new z(0,wf,-Tf),new z(0,wf,Tf),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],ep=new z,tp=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ep}=i;bf=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),Cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bf,xf,Sf),this._renderer.xr.enabled=Cf,e.scissorTest=!1,ip(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bf=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),Cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:s,minFilter:s,generateMipmaps:!1,type:_,format:T,colorSpace:dt,depthBuffer:!1},r=rp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=np(r)),this._blurMaterial=ap(r,e,t)}return r}_compileMaterial(e){let t=new rs(this._lodPlanes[0],e);this._renderer.compile(t,vf)}_sceneToCubeUV(e,t,n,r,i){let a=new ys(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(yf),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new wa({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new rs(new os,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(yf),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;ip(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=op());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new rs(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;ip(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,vf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=Ef[(r-t-1)%Ef.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new rs(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):_f;m>_f&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_f}`);let h=[],g=0;for(let e=0;e<_f;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];ip(t,3*v*(r>_-hf?r-_+hf:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,vf)}};function np(e){let t=[],n=[],r=[],i=e,a=e-hf+1+gf.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-hf?s=gf[o-e+hf-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new vo;h.setAttribute(`position`,new ao(f,3)),h.setAttribute(`uv`,new ao(p,2)),h.setAttribute(`faceIndex`,new ao(m,1)),t.push(h),i>hf&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function rp(e,t,n){let r=new er(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function ip(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function ap(e,t,n){let r=new Float32Array(_f),i=new z(0,1,0);return new ms({name:`SphericalGaussianBlur`,defines:{n:_f,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cp(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function op(){return new ms({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:cp(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function sp(){return new ms({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function cp(){return`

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
	`}function lp(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new tp(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new tp(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function up(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&un(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function dp(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(on(n)?co:so)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function fp(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function pp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function mp(e,t,n){let r=new WeakMap,i=new Tn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new tr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new R(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hp(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var gp=new wn,_p=new au(1,1),vp=new tr,yp=new nr,bp=new Cs,xp=[],Sp=[],Cp=new Float32Array(16),wp=new Float32Array(9),Tp=new Float32Array(4);function Ep(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xp[i];if(a===void 0&&(a=new Float32Array(i),xp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function em(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function tm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nm(e,t){let n=Sp[t];n===void 0&&(n=new Int32Array(t),Sp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(em(n,t))return;e.uniform2fv(this.addr,t),tm(n,t)}}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(em(n,t))return;e.uniform3fv(this.addr,t),tm(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(em(n,t))return;e.uniform4fv(this.addr,t),tm(n,t)}}function sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(em(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tm(n,t)}else{if(em(n,r))return;Tp.set(r),e.uniformMatrix2fv(this.addr,!1,Tp),tm(n,r)}}function cm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(em(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tm(n,t)}else{if(em(n,r))return;wp.set(r),e.uniformMatrix3fv(this.addr,!1,wp),tm(n,r)}}function lm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(em(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tm(n,t)}else{if(em(n,r))return;Cp.set(r),e.uniformMatrix4fv(this.addr,!1,Cp),tm(n,r)}}function um(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(em(n,t))return;e.uniform2iv(this.addr,t),tm(n,t)}}function fm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(em(n,t))return;e.uniform3iv(this.addr,t),tm(n,t)}}function pm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(em(n,t))return;e.uniform4iv(this.addr,t),tm(n,t)}}function mm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(em(n,t))return;e.uniform2uiv(this.addr,t),tm(n,t)}}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(em(n,t))return;e.uniform3uiv(this.addr,t),tm(n,t)}}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(em(n,t))return;e.uniform4uiv(this.addr,t),tm(n,t)}}function vm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(_p.compareFunction=515,a=_p):a=gp,n.setTexture2D(t||a,i)}function ym(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yp,i)}function bm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||bp,i)}function xm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vp,i)}function Sm(e){switch(e){case 5126:return rm;case 35664:return im;case 35665:return am;case 35666:return om;case 35674:return sm;case 35675:return cm;case 35676:return lm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return hm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return xm}}function Cm(e,t){e.uniform1fv(this.addr,t)}function wm(e,t){let n=Ep(t,this.size,2);e.uniform2fv(this.addr,n)}function Tm(e,t){let n=Ep(t,this.size,3);e.uniform3fv(this.addr,n)}function Em(e,t){let n=Ep(t,this.size,4);e.uniform4fv(this.addr,n)}function eh(e,t){let n=Ep(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function th(e,t){let n=Ep(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function nh(e,t){let n=Ep(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rh(e,t){e.uniform1iv(this.addr,t)}function ih(e,t){e.uniform2iv(this.addr,t)}function ah(e,t){e.uniform3iv(this.addr,t)}function oh(e,t){e.uniform4iv(this.addr,t)}function sh(e,t){e.uniform1uiv(this.addr,t)}function ch(e,t){e.uniform2uiv(this.addr,t)}function lh(e,t){e.uniform3uiv(this.addr,t)}function uh(e,t){e.uniform4uiv(this.addr,t)}function dh(e,t,n){let r=this.cache,i=t.length,a=nm(n,i);em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||gp,a[e])}function fh(e,t,n){let r=this.cache,i=t.length,a=nm(n,i);em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yp,a[e])}function ph(e,t,n){let r=this.cache,i=t.length,a=nm(n,i);em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||bp,a[e])}function mh(e,t,n){let r=this.cache,i=t.length,a=nm(n,i);em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vp,a[e])}function hh(e){switch(e){case 5126:return Cm;case 35664:return wm;case 35665:return Tm;case 35666:return Em;case 35674:return eh;case 35675:return th;case 35676:return nh;case 5124:case 35670:return rh;case 35667:case 35671:return ih;case 35668:case 35672:return ah;case 35669:case 35673:return oh;case 5125:return sh;case 36294:return ch;case 36295:return lh;case 36296:return uh;case 35678:case 36198:case 36298:case 36306:case 35682:return dh;case 35679:case 36299:case 36307:return fh;case 35680:case 36300:case 36308:case 36293:return ph;case 36289:case 36303:case 36311:case 36292:return mh}}var gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sm(t.type)}},_h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hh(t.type)}},vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function bh(e,t){e.seq.push(t),e.map[t.id]=t}function xh(e,t,n){let r=e.name,i=r.length;for(yh.lastIndex=0;;){let a=yh.exec(r),o=yh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bh(n,l===void 0?new gh(s,e,t):new _h(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vh(s),bh(n,e)),n=e}}}var Sh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xh(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ch(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wh=37297,Th=0;function Eh(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var eg=new B;function tg(e){mn._getMatrix(eg,mn.workingColorSpace,e);let t=`mat3( ${eg.elements.map(e=>e.toFixed(4))} )`;switch(mn.getTransfer(e)){case ft:return[t,`LinearTransferOETF`];case pt:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ng(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Eh(e.getShaderSource(t),r)}return i}function rg(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ig=new z;function ag(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function og(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function sg(e){return e!==``}function cg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function dg(e){return e.replace(ug,pg)}var fg=new Map;function pg(e,t){let n=U[t];if(n===void 0){let e=fg.get(t);if(e!==void 0)n=U[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return dg(n)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(e){return e.replace(mg,gg)}function gg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _g(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function vg(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function yg(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function bg(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function xg(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Sg(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=vg(n),d=yg(n),f=bg(n),p=xg(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(sg).join(`
`),h=ag(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(sg).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(sg).join(`
`)).length>0&&(v+=`
`)):(_=[_g(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(sg).join(`
`),v=[_g(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:rg(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=tg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mn.getLuminanceCoefficients(ig),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ig.x.toFixed(4)}, ${ig.y.toFixed(4)}, ${ig.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(sg).join(`
`)),s=dg(s),s=cg(s,n),s=lg(s,n),c=dg(c),c=cg(c,n),c=lg(c,n),s=hg(s),c=hg(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=Ch(a,a.VERTEX_SHADER,b),C=Ch(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,i=a.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=ng(a,S,`vertex`),n=ng(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new Sh(a,g),E=og(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,wh)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Th++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var Cg=0,wg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tg(e),t.set(e,n)),n}},Tg=class{constructor(e){this.id=Cg++,this.code=e,this.usedTimes=0}};function Eg(e,t,n,r,i,a,o){let s=new pi,c=new wg,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=af[C];D=e.vertexShader,ee=e.fragmentShader}else D=a.vertexShader,ee=a.fragmentShader,c.update(a),O=c.getVertexShaderID(a),k=c.getFragmentShaderID(a);let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=_.isInstancedMesh===!0,re=_.isBatchedMesh===!0,ie=!!a.map,j=!!a.matcap,ae=!!x,oe=!!a.aoMap,se=!!a.lightMap,ce=!!a.bumpMap,le=!!a.normalMap,ue=!!a.displacementMap,de=!!a.emissiveMap,fe=!!a.metalnessMap,pe=!!a.roughnessMap,me=a.anisotropy>0,he=a.clearcoat>0,ge=a.dispersion>0,_e=a.iridescence>0,ve=a.sheen>0,M=a.transmission>0,ye=me&&!!a.anisotropyMap,be=he&&!!a.clearcoatMap,xe=he&&!!a.clearcoatNormalMap,N=he&&!!a.clearcoatRoughnessMap,Se=_e&&!!a.iridescenceMap,P=_e&&!!a.iridescenceThicknessMap,F=ve&&!!a.sheenColorMap,Ce=ve&&!!a.sheenRoughnessMap,we=!!a.specularMap,Te=!!a.specularColorMap,Ee=!!a.specularIntensityMap,et=M&&!!a.transmissionMap,tt=M&&!!a.thicknessMap,nt=!!a.gradientMap,rt=!!a.alphaMap,it=a.alphaTest>0,at=!!a.alphaHash,ot=!!a.extensions,st=0;a.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:ee,defines:a.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:re,batchingColor:re&&_._colorsTexture!==null,instancing:A,instancingColor:A&&_.instanceColor!==null,instancingMorph:A&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:dt,alphaToCoverage:!!a.alphaToCoverage,map:ie,matcap:j,envMap:ae,envMapMode:ae&&x.mapping,envMapCubeUVHeight:S,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:f&&ue,emissiveMap:de,normalMapObjectSpace:le&&a.normalMapType===1,normalMapTangentSpace:le&&a.normalMapType===0,metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:ye,clearcoat:he,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:N,dispersion:ge,iridescence:_e,iridescenceMap:Se,iridescenceThicknessMap:P,sheen:ve,sheenColorMap:F,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:M,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:a.combine,mapUv:ie&&h(a.map.channel),aoMapUv:oe&&h(a.aoMap.channel),lightMapUv:se&&h(a.lightMap.channel),bumpMapUv:ce&&h(a.bumpMap.channel),normalMapUv:le&&h(a.normalMap.channel),displacementMapUv:ue&&h(a.displacementMap.channel),emissiveMapUv:de&&h(a.emissiveMap.channel),metalnessMapUv:fe&&h(a.metalnessMap.channel),roughnessMapUv:pe&&h(a.roughnessMap.channel),anisotropyMapUv:ye&&h(a.anisotropyMap.channel),clearcoatMapUv:be&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:xe&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:P&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:F&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&h(a.sheenRoughnessMap.channel),specularMapUv:we&&h(a.specularMap.channel),specularColorMapUv:Te&&h(a.specularColorMap.channel),specularIntensityMapUv:Ee&&h(a.specularIntensityMap.channel),transmissionMapUv:et&&h(a.transmissionMap.channel),thicknessMapUv:tt&&h(a.thicknessMap.channel),alphaMapUv:rt&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(le||me),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(ie||rt),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:ie&&a.map.isVideoTexture===!0&&mn.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&a.emissiveMap.isVideoTexture===!0&&mn.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:ot&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&a.extensions.multiDraw===!0||re)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=af[t];n=ds.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Sg(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function e_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function t_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r_(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||t_),r.length>1&&r.sort(t||n_),i.length>1&&i.sort(t||n_)}}}function i_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new r_,e.set(t,[i])):n>=r.length?(i=new r_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function a_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new z,color:new H};break;case`SpotLight`:n={position:new z,direction:new z,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function o_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var s_=0;function c_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function l_(e){let t=new a_,n=o_(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new V,o=new V;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(c_);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=s_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function u_(e){let t=new l_(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function d_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new u_(e),t.set(n,[a])):r>=i.length?(a=new u_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`;function m_(e,t,n){let r=new dl,a=new R,o=new R,s=new Tn,c=new fu({depthPacking:lt}),l=new pu,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:f_,fragmentShader:p_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new vo;h.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new rs(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:i,magFilter:i};f.map!==null&&f.map.dispose(),f.map=new er(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new er(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var h_={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function g_(e,t){let n=new function(){let t=!1,n=new Tn,r=null,i=new Tn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=h_[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new H(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),O=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(te)[1]),O=k>=1);let ne=null,A={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),j=new Tn().fromArray(re),ae=new Tn().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(le(e.BLEND),f=!1);else if(f===!1&&(ce(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(ue[n],ue[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function pe(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function he(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==T&&(O&&e.lineWidth(t),T=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){j.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),j.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},ne=null,A={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new H(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,j.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function __(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):sn(`canvas`)}function w(e,t,n){let r=1,i=F(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(t,n,r,i,a=!1){if(t!==null){if(e[t]!==void 0)return e[t];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let o=n;if(n===e.RED&&(r===e.FLOAT&&(o=e.R32F),r===e.HALF_FLOAT&&(o=e.R16F),r===e.UNSIGNED_BYTE&&(o=e.R8)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.R8UI),r===e.UNSIGNED_SHORT&&(o=e.R16UI),r===e.UNSIGNED_INT&&(o=e.R32UI),r===e.BYTE&&(o=e.R8I),r===e.SHORT&&(o=e.R16I),r===e.INT&&(o=e.R32I)),n===e.RG&&(r===e.FLOAT&&(o=e.RG32F),r===e.HALF_FLOAT&&(o=e.RG16F),r===e.UNSIGNED_BYTE&&(o=e.RG8)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RG8UI),r===e.UNSIGNED_SHORT&&(o=e.RG16UI),r===e.UNSIGNED_INT&&(o=e.RG32UI),r===e.BYTE&&(o=e.RG8I),r===e.SHORT&&(o=e.RG16I),r===e.INT&&(o=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGB8UI),r===e.UNSIGNED_SHORT&&(o=e.RGB16UI),r===e.UNSIGNED_INT&&(o=e.RGB32UI),r===e.BYTE&&(o=e.RGB8I),r===e.SHORT&&(o=e.RGB16I),r===e.INT&&(o=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(o=e.RGBA16UI),r===e.UNSIGNED_INT&&(o=e.RGBA32UI),r===e.BYTE&&(o=e.RGBA8I),r===e.SHORT&&(o=e.RGBA16I),r===e.INT&&(o=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_INT_5_9_9_9_REV&&(o=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(o=e.R11F_G11F_B10F)),n===e.RGBA){let t=a?ft:mn.getTransfer(i);r===e.FLOAT&&(o=e.RGBA32F),r===e.HALF_FLOAT&&(o=e.RGBA16F),r===e.UNSIGNED_BYTE&&(o=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT_4_4_4_4&&(o=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(o=e.RGB5_A1)}return(o===e.R16F||o===e.R32F||o===e.RG16F||o===e.RG32F||o===e.RGBA16F||o===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),o}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function te(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=e.target;t.removeEventListener(`dispose`,ne),re(t),t.isVideoTexture&&y.delete(t)}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),j(t)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function ie(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=x.get(r);delete i[n.__cacheKey],h.memory.textures--}function j(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let ae=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{he(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}let ce={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,ce[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ce[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ce[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,le[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,le[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ue[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=oe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=pe(r.start,n.width,4),c=pe(t.start,n.width,4);r.start<=i+1&&s===c&&pe(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=e.getParameter(e.UNPACK_ROW_LENGTH),c=e.getParameter(e.UNPACK_SKIP_PIXELS),l=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,s),e.pixelStorei(e.UNPACK_SKIP_PIXELS,c),e.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function he(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=fe(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){d.activeTexture(e.TEXTURE0+r);let t=mn.getPrimaries(mn.workingColorSpace),c=n.colorSpace===``?null:mn.getPrimaries(n.colorSpace),l=n.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=w(n.image,!1,p.maxTextureSize);u=P(n,u);let f=m.convert(n.format,n.colorSpace),h=m.convert(n.type),g=O(n.internalFormat,f,h,n.colorSpace,n.isVideoTexture);de(i,n);let _,v=n.mipmaps,y=n.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=te(n,u);if(n.isDepthTexture)g=k(n.format===D,n.type),b&&(y?d.texStorage2D(e.TEXTURE_2D,1,g,u.width,u.height):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,null));else if(n.isDataTexture){if(v.length>0){y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data);n.generateMipmaps=!1}else y?(b&&d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height),x&&me(n,u,f,h)):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,u.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){y&&b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,u.depth);for(let t=0,r=v.length;t<r;t++)if(_=v[t],n.format!==1023){if(f!==null){if(y){if(x){if(n.layerUpdates.size>0){let r=ef(_.width,_.height,n.format,n.type);for(let i of n.layerUpdates){let n=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,f,n)}n.clearLayerUpdates()}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,_.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,_.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,h,_.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,f,h,_.data)}else{y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,_.data):d.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(n.isDataArrayTexture){if(y){if(b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,u.width,u.height,u.depth),x){if(n.layerUpdates.size>0){let t=ef(u.width,u.height,n.format,n.type);for(let r of n.layerUpdates){let n=u.data.subarray(r*t/u.data.BYTES_PER_ELEMENT,(r+1)*t/u.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,u.width,u.height,1,f,h,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,g,u.width,u.height,u.depth,0,f,h,u.data)}else if(n.isData3DTexture)y?(b&&d.texStorage3D(e.TEXTURE_3D,S,g,u.width,u.height,u.depth),x&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)):d.texImage3D(e.TEXTURE_3D,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(n.isFramebufferTexture){if(b){if(y)d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height);else{let t=u.width,n=u.height;for(let r=0;r<S;r++)d.texImage2D(e.TEXTURE_2D,r,g,t,n,0,f,h,null),t>>=1,n>>=1}}}else if(v.length>0){if(y&&b){let t=F(v[0]);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f,h,_):d.texImage2D(e.TEXTURE_2D,t,g,f,h,_);n.generateMipmaps=!1}else if(y){if(b){let t=F(u);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,f,h,u)}else d.texImage2D(e.TEXTURE_2D,0,g,f,h,u);T(n)&&E(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ge(t,n,r){if(n.image.length!==6)return;let i=fe(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=mn.getPrimaries(mn.workingColorSpace),s=n.colorSpace===``?null:mn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=w(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=P(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=O(n.internalFormat,g,_,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=te(n,h),C;if(de(e.TEXTURE_CUBE_MAP,n),l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=F(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}T(n)&&E(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function _e(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=O(r.internalFormat,s,c,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,N(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=N(n);Se(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=O(a.internalFormat,o,s,a.colorSpace),l=N(n);r&&Se(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):Se(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function M(t,n){if(n&&n.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let r=f.get(n.depthTexture);r.__renderTarget=n,r.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),se(n.depthTexture,0);let i=r.__webglTexture,a=N(n);if(n.depthTexture.format===1026)Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0);else if(n.depthTexture.format===1027)Se(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0);else throw Error(`Unknown depthTexture format`)}function ye(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?M(n.__webglFramebuffer[0],t):M(n.__webglFramebuffer,t)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ve(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[],xe=[];function N(e){return Math.min(p.maxSamples,e.samples)}function Se(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function P(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function F(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ae;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.setTexture2D=se,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=function(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ge(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)},this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&_e(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&ye(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,A);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Se(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=O(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),l=N(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),de(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)_e(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else _e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);T(n)&&E(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),de(s,i),_e(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),T(i)&&E(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),de(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)_e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else _e(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);T(n)&&E(a),d.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),E(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(be.length=0,xe.length=0,be.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.resolveDepthBuffer===!1&&(be.push(o),xe.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,xe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Se}function v_(e,t){return{convert:function(n,r=``){let i,a=mn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`,x_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ms({vertexShader:y_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rs(new uu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S_=class extends vt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new x_,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new R,O=null,k=new ys;k.viewport=new Tn;let te=new ys;te.viewport=new Tn;let ne=[k,te],A=new _d,re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ec,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ec,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ec,C[e]=t),t.getHandSpace()};function j(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new er(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new au(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new er(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let se=new z,ce=new z;function le(e,t,n){se.setFromMatrixPosition(t.matrixWorld),ce.setFromMatrixPosition(n.matrixWorld);let r=se.distanceTo(ce),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ue(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=te.near=k.near=t,A.far=te.far=k.far=n,(re!==A.near||ie!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),re=A.near,ie=A.far),A.layers.mask=e.layers.mask|6,k.layers.mask=A.layers.mask&3,te.layers.mask=A.layers.mask&5;let i=e.parent,a=A.cameras;ue(A,i);for(let e=0;e<a.length;e++)ue(a[e],i);a.length===2?le(A,k,te):A.projectionMatrix.copy(k.projectionMatrix),de(e,A,i)};function de(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=St*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let fe=null,pe=new nf;pe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new ys,o.layers.enable(n),o.viewport=new Tn,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ou,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}fe&&fe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){fe=e},this.dispose=function(){}}},C_=new fi,w_=new V;function T_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,C_.copy(o),C_.x*=-1,C_.y*=-1,C_.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(C_.y*=-1,C_.z*=-1),e.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(C_)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,us(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function E_(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var e1=class{constructor(e={}){let{canvas:t=cn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),g=new Int32Array(4),v=null,y=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=ut;let w=0,T=0,E=null,D=-1,ee=null,O=new Tn,k=new Tn,te=null,ne=new H(0),A=0,re=t.width,ie=t.height,j=1,ae=null,oe=null,se=new Tn(0,0,re,ie),ce=new Tn(0,0,re,ie),le=!1,ue=new dl,de=!1,fe=!1,pe=new V,me=new z,he=new Tn,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return E===null?j:1}let M=n;function ye(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),M===null){let t=`webgl2`;if((M=ye(t,e))===null)throw ye(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let be,xe,N,Se,P,F,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ft,pt,mt,ht;function gt(){be=new up(M),be.init(),pt=new v_(M,be),xe=new ff(M,be,e,pt),N=new g_(M,be),xe.reversedDepthBuffer&&p&&N.buffers.depth.setReversed(!0),Se=new pp(M),P=new e_,F=new __(M,be,N,P,xe,pt,Se),Ce=new mf(S),we=new lp(S),Te=new rf(M),mt=new uf(M,Te),Ee=new dp(M,Te,Se,mt),et=new hp(M,Ee,Te,Se),ct=new mp(M,xe,F),at=new pf(P),tt=new Eg(S,Ce,we,be,xe,mt,at),nt=new T_(S,P),rt=new i_,it=new d_(be),st=new lf(S,Ce,we,N,et,m,s),ot=new m_(S,et,xe),ht=new E_(M,Se,xe,N),lt=new df(M,be,Se),ft=new fp(M,be,Se),Se.programs=tt.programs,S.capabilities=xe,S.extensions=be,S.properties=P,S.renderLists=rt,S.shadowMap=ot,S.state=N,S.info=Se}gt();let vt=new S_(S,M);this.xr=vt,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(e){e!==void 0&&(j=e,this.setSize(re,ie,!1))},this.getSize=function(e){return e.set(re,ie)},this.setSize=function(e,n,r=!0){vt.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(re=e,ie=n,t.width=Math.floor(e*j),t.height=Math.floor(n*j),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(re*j,ie*j).floor()},this.setDrawingBufferSize=function(e,n,r){re=e,ie=n,j=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(O)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),N.viewport(O.copy(se).multiplyScalar(j).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),N.scissor(k.copy(ce).multiplyScalar(j).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){N.setScissorTest(le=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=st.getClearColor(),r=st.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,M.clearBufferuiv(M.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,M.clearBufferiv(M.COLOR,0,g))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),st.dispose(),rt.dispose(),it.dispose(),P.dispose(),Ce.dispose(),we.dispose(),et.dispose(),mt.dispose(),ht.dispose(),tt.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,wt),vt.removeEventListener(`sessionend`,Tt),Et.stop()};function yt(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function bt(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=Se.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;gt(),Se.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function xt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=P.get(e).programs;t!==void 0&&(t.forEach(function(e){tt.releaseProgram(e)}),e.isShaderMaterial&&tt.releaseShaderCache(e))})(e),P.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=on(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ee.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=lt;if(c!==null&&(h=Te.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ve()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)un(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=P.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ct(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rn(e,t,n),e.side=0,e.needsUpdate=!0,rn(e,t,n),e.side=2):rn(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=it.get(n),y.init(t),x.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ct(a,n,e),r.add(a)}else Ct(t,n,e),r.add(t)}}),y=x.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){P.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let I=null;function wt(){Et.stop()}function Tt(){Et.start()}let Et=new nf;Et.setAnimationLoop(function(e){I&&I(e)}),typeof self<`u`&&Et.setContext(self),this.setAnimationLoop=function(e){I=e,vt.setAnimationLoop(e),e===null?Et.stop():Et.start()},vt.addEventListener(`sessionstart`,wt),vt.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),y=it.get(e,x.length),y.init(t),x.push(y),pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ue.setFromProjectionMatrix(pe,_t,t.reversedDepth),fe=this.localClippingEnabled,de=at.init(this.clippingPlanes,fe),v=rt.get(e,b.length),v.init(),b.push(v),vt.enabled===!0&&vt.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&L(e,t,-1/0,S.sortObjects)}L(e,t,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(ae,oe),(_e=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&st.addToRenderList(v,e),this.info.render.frame++,de===!0&&at.beginShadows();let n=y.state.shadowsArray;ot.render(n,e,t),de===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=v.opaque,i=v.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)R(r,i,e,n[t]);_e&&st.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];en(v,e,r,r.viewport)}}else i.length>0&&R(r,i,e,t),_e&&st.render(e),en(v,e,t);E!==null&&T===0&&(F.updateMultisampleRenderTarget(E),F.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),mt.resetDefaultState(),D=-1,ee=null,x.pop(),x.length>0?(y=x[x.length-1],de===!0&&at.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,b.pop(),v=b.length>0?b[b.length-1]:null};function L(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ue.intersectsSprite(e)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pe);let t=et.update(e),i=e.material;i.visible&&v.push(e,t,i,n,he.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ue.intersectsObject(e))){let t=et.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),he.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(pe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&v.push(e,t,s,n,he.z,o)}}else i.visible&&v.push(e,t,i,n,he.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)L(i[e],t,n,r)}function en(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),de===!0&&at.setGlobalState(S.clippingPlanes,n),r&&N.viewport(O.copy(r)),i.length>0&&tn(i,t,n),a.length>0&&tn(a,t,n),o.length>0&&tn(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function R(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new er(1,1,{generateMipmaps:!0,type:be.has(`EXT_color_buffer_half_float`)||be.has(`EXT_color_buffer_float`)?_:u,minFilter:l,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mn.workingColorSpace}));let a=y.state.transmissionRenderTarget[r.id],o=r.viewport||O;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),c=S.getActiveCubeFace(),d=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(ne),(A=S.getClearAlpha())<1&&S.setClearColor(0xffffff,.5),S.clear(),_e&&st.render(n);let f=S.toneMapping;S.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),de===!0&&at.setGlobalState(S.clippingPlanes,r),tn(e,n,r),F.updateMultisampleRenderTarget(a),F.updateRenderTargetMipmap(a),be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,nn(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(F.updateMultisampleRenderTarget(a),F.updateRenderTargetMipmap(a))}S.setRenderTarget(s,c,d),S.setClearColor(ne,A),p!==void 0&&(r.viewport=p),S.toneMapping=f}function tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nn(o,t,n,s,l,c)}}function nn(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function rn(e,t,n){t.isScene!==!0&&(t=ge);let r=P.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=tt.getParameters(e,i.state,a,t,n),c=tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?we:Ce).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return an(e,s),u}else s.uniforms=tt.getUniforms(e),e.onBeforeCompile(s,S),u=tt.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=at.uniform),an(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function B(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Sh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function an(e,t){let n=P.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function on(e,t,n,r,i){t.isScene!==!0&&(t=ge),F.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:dt,c=(r.isMeshStandardMaterial?we:Ce).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=P.get(r),v=y.state.lights;if(de===!0&&(fe===!0||e!==ee)){let t=e===ee&&r.id===D;at.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==at.numPlanes||_.numIntersection!==at.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=rn(r,t,i));let C=!1,w=!1,T=!1,O=x.getUniforms(),k=_.uniforms;if(N.useProgram(x.program)&&(T=w=C=!0),r.id!==D&&(D=r.id,w=!0),C||ee!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(M,`projectionMatrix`,e.projectionMatrix),O.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(M,me.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&O.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,T=w=!0)}if(i.isSkinnedMesh){O.setOptional(M,i,`bindMatrix`),O.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(M,`boneTexture`,e.boneTexture,F))}i.isBatchedMesh&&(O.setOptional(M,i,`batchingTexture`),O.setValue(M,`batchingTexture`,i._matricesTexture,F),O.setOptional(M,i,`batchingIdTexture`),O.setValue(M,`batchingIdTexture`,i._indirectTexture,F),O.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(M,`batchingColorTexture`,i._colorsTexture,F));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&ct.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,O.setValue(M,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(k.envMap.value=c,k.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),w&&(O.setValue(M,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&sn(k,T),a&&r.fog===!0&&nt.refreshFogUniforms(k,a),nt.refreshMaterialUniforms(k,r,j,ie,y.state.transmissionRenderTarget[e.id]),Sh.upload(M,B(_),k,F)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Sh.upload(M,B(_),k,F),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(M,`center`,i.center),O.setValue(M,`modelViewMatrix`,i.modelViewMatrix),O.setValue(M,`normalMatrix`,i.normalMatrix),O.setValue(M,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ht.update(n,x),ht.bind(n,x)}}return x}function sn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=P.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),P.get(e.texture).__webglTexture=t,P.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=P.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let ln=M.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=P.get(e);if(s.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(M.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)F.setupRenderTarget(e);else if(s.__hasExternalTextures)F.rebindTextures(e,P.get(e.texture).__webglTexture,P.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&P.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);F.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=P.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&F.useMultisampledRTT(e)===!1?P.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,O.copy(e.viewport),k.copy(e.scissor),te=e.scissorTest}else O.copy(se).multiplyScalar(j).floor(),k.copy(ce).multiplyScalar(j).floor(),te=le;if(n!==0&&(i=ln),N.bindFramebuffer(M.FRAMEBUFFER,i)&&r&&N.drawBuffers(e,i),N.viewport(O),N.scissor(k),N.setScissorTest(te),a){let r=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=P.get(e.textures[t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){N.bindFramebuffer(M.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!xe.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!xe.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s),M.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a))}finally{let e=E===null?null:P.get(E).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){N.bindFramebuffer(M.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!xe.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!xe.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,d),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s),M.readPixels(t,n,r,i,pt.convert(l),pt.convert(u),0);let f=E===null?null:P.get(E).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,f);let p=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await dn(M,p,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,d),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.deleteBuffer(d),M.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;F.setTexture2D(e,0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()};let fn=M.createFramebuffer(),pn=M.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(un(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(F.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(F.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(F.setTexture2D(t,0),v=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=M.getParameter(M.UNPACK_ROW_LENGTH),b=M.getParameter(M.UNPACK_IMAGE_HEIGHT),x=M.getParameter(M.UNPACK_SKIP_PIXELS),S=M.getParameter(M.UNPACK_SKIP_ROWS),C=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,l),M.pixelStorei(M.UNPACK_SKIP_ROWS,u),M.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=P.get(e),r=P.get(t),h=P.get(n.__renderTarget),g=P.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,o,s,f,p,o,s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||P.has(e)){let n=P.get(e),r=P.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,fn),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,pn);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,o,s,f,p,o,s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);M.pixelStorei(M.UNPACK_ROW_LENGTH,y),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),M.pixelStorei(M.UNPACK_SKIP_PIXELS,x),M.pixelStorei(M.UNPACK_SKIP_ROWS,S),M.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){P.get(e).__webglFramebuffer===void 0&&F.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?F.setTextureCube(e,0):e.isData3DTexture?F.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?F.setTexture2DArray(e,0):F.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,N.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mn._getDrawingBufferColorSpace(e),t.unpackColorSpace=mn._getUnpackColorSpace()}},G=(e,t,n)=>e<t?t:e>n?n:e,t1=(e,t,n)=>e+(t-e)*n,K=(e,t,n)=>{let r=G((n-e)/(t-e),0,1);return r*r*(3-2*r)},n1=(e,t,n,r)=>t+(e-t)*Math.exp(-r/n),r1=e=>{let t=(e+Math.PI)%(Math.PI*2);return(t<0?t+Math.PI*2:t)-Math.PI},i1=(e,t,n,r)=>e+r1(t-e)*(1-Math.exp(-r/n));function a1(e){"@babel/helpers - typeof";return a1=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},a1(e)}function o1(e,t){if(a1(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(a1(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function q(e,t,n){return(t=function(e){var t=o1(e,`string`);return a1(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var s1=e=>440*2**((e-69)/12),c1=[{bass:38,pad:[57,62,66,69],mel:[74,76,78,81,85]},{bass:43,pad:[55,59,62,66],mel:[74,78,79,81,86]},{bass:47,pad:[54,59,62,66],mel:[73,74,78,81,83]},{bass:45,pad:[57,61,64,69],mel:[73,76,78,81,85]}],l1=class{constructor(){q(this,`ctx`,null),q(this,`master`,void 0),q(this,`music`,void 0),q(this,`amb`,void 0),q(this,`sfx`,void 0),q(this,`reverb`,void 0),q(this,`white`,void 0),q(this,`pink`,void 0),q(this,`layers`,null),q(this,`volumes`,{music:.6,ambience:.8,effects:.8}),q(this,`musicAt`,0),q(this,`chord`,0),q(this,`barsLeft`,0),q(this,`birdAt`,3),q(this,`t`,0)}get running(){return this.ctx?.state===`running`}async unlock(){try{if(!this.ctx){let e=globalThis.AudioContext??globalThis.webkitAudioContext;if(!e)return!1;this.ctx=new e({latencyHint:`interactive`}),this.build(this.ctx)}return await Promise.race([this.ctx.resume(),new Promise(e=>setTimeout(e,400))]),this.running}catch{return!1}}suspend(){this.ctx?.suspend().catch(()=>{})}duck(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.amb.gain.setTargetAtTime(this.volumes.ambience**2*(e?.16:1),t,.25),this.music.gain.setTargetAtTime(this.volumes.music**2*(e?.55:.9),t,.4)}ui(e){let t=this.ctx;t&&t.state===`running`&&({move:[1318.5],ok:[880,1318.5],open:[587.3,880],back:[880,587.3]}[e].forEach((n,r)=>{let i=t.currentTime+r*.055;for(let[r,a,o]of[[1,.05,.5],[2.76,.014,.16],[5.4,.006,.06]]){let s=t.createOscillator(),c=t.createGain();s.frequency.value=n*r,c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(a*(e===`move`?.5:1),i+.004),c.gain.exponentialRampToValueAtTime(1e-4,i+o),s.connect(c).connect(this.sfx),r===1&&c.connect(this.reverb),s.start(i),s.stop(i+o+.02),s.onended=()=>c.disconnect()}}),e===`open`||e===`back`)&&this.burst(this.pink,`bandpass`,e===`open`?500:1400,e===`open`?1500:500,.4,.07,.12)}setVolumes(e,t,n){if(this.volumes={music:e,ambience:t,effects:n},!this.ctx)return;let r=this.ctx.currentTime;this.music.gain.setTargetAtTime(e*e*.9,r,.08),this.amb.gain.setTargetAtTime(t*t,r,.08),this.sfx.gain.setTargetAtTime(n*n,r,.08)}build(e){let t=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r},n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.connect(e.destination),this.master=t(.85,n),this.music=t(0,this.master),this.amb=t(0,this.master),this.sfx=t(0,this.master);let r=e.sampleRate*3;this.white=e.createBuffer(1,r,e.sampleRate),this.pink=e.createBuffer(1,r,e.sampleRate);let i=this.white.getChannelData(0),a=this.pink.getChannelData(0),o=0,s=0,c=0;for(let e=0;e<r;e++){let t=Math.random()*2-1;i[e]=t,o=.997*o+t*.0555,s=.963*s+t*.2965,c=.57*c+t*1.0527,a[e]=(o+s+c+t*.1848)*.12}let l=Math.floor(e.sampleRate*.08);for(let e of[i,a])for(let t=0;t<l;t++){let n=t/l;e[t]=e[t]*n+e[r-l+t]*(1-n)}this.reverb=e.createConvolver();let u=e.createBuffer(2,e.sampleRate*2.6,e.sampleRate);for(let e=0;e<2;e++){let t=u.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}this.reverb.buffer=u,this.reverb.connect(t(.32,this.music));let d=(n,r,i,a,o,s=1)=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0,c.loopEnd=2.92,c.playbackRate.value=s;let l=e.createBiquadFilter();l.type=r,l.frequency.value=i,l.Q.value=a;let u=t(0,o);return c.connect(l).connect(u),c.start(0,Math.random()*2),{gain:u,filter:l,level:0}};this.layers={wind:d(this.pink,`lowpass`,300,.4,this.amb),howl:d(this.pink,`bandpass`,600,2.2,this.amb,.9),grass:d(this.white,`bandpass`,4200,.7,this.sfx),stems:d(this.pink,`bandpass`,900,.6,this.sfx,.8),sea:d(this.pink,`lowpass`,420,.3,this.amb,.7),surf:d(this.white,`bandpass`,1700,.4,this.amb,.8),skim:d(this.white,`bandpass`,2400,.5,this.sfx,1.1),rain:d(this.white,`highpass`,2600,.3,this.amb),stream:d(this.pink,`bandpass`,1100,.8,this.amb,1.3),insects:d(this.white,`bandpass`,5200,26,this.amb)},this.setVolumes(this.volumes.music,this.volumes.ambience,this.volumes.effects),this.musicAt=e.currentTime+4}to(e,t,n,r){e.level=n1(e.level,t,.12,n);let i=this.ctx.currentTime;e.gain.gain.setTargetAtTime(e.level,i,.03),r!==void 0&&e.filter.frequency.setTargetAtTime(r,i,.06)}update(e){let t=this.ctx,n=this.layers;if(!t||!n||t.state!==`running`)return;this.t+=e.dt;let r=G(e.speed/34,0,1),i=.75+.25*Math.sin(this.t*.7)*Math.sin(this.t*.23+1);this.to(n.wind,(.05+.75*r**1.4+.08*K(60,500,e.height))*(r>.2?1:i),e.dt,260+1500*r),this.to(n.howl,.32*r**2.2,e.dt,420+700*r+60*Math.sin(this.t*1.9));let a=.5+.5*Math.sin(this.t*7.3+1.7*Math.sin(this.t*2.9))*Math.sin(this.t*4.1);this.to(n.grass,.36*e.brush*(.55+.45*a),e.dt,3e3+1900*r+700*a),this.to(n.stems,.42*e.brush*(.35+.65*a**2),e.dt,700+500*a);let o=e.sea*(1-K(30,320,e.altitude+(e.overWater?0:e.height*.5))),s=.5+.5*Math.sin(this.t*.62)*Math.sin(this.t*.17+.6);this.to(n.sea,o*(.28+.2*s),e.dt),this.to(n.surf,o*.11*s**2,e.dt,1200+900*s),this.to(n.skim,.5*e.skim,e.dt,1500+2300*r),this.to(n.rain,.3*e.rain,e.dt),this.to(n.stream,.4*e.stream,e.dt);let c=(1-K(6,40,e.altitude))*(1-e.sea)*(1-.7*r);this.to(n.insects,c*(.1+.22*e.night)*(.5+.5*Math.sin(this.t*38))*K(-.2,.5,Math.sin(this.t*.31)),e.dt),this.birdAt-=e.dt,this.birdAt<=0&&(this.birdAt=2.5+Math.random()*8,e.altitude<90&&e.sea<.7&&e.night<.5&&e.rain<.4&&r<.6&&this.bird(.07*(1-r))),this.volumes.music>0&&t.currentTime>this.musicAt-.3&&this.bar(Math.max(this.musicAt,t.currentTime+.05))}bird(e){let t=this.ctx,n=t.createStereoPanner();n.pan.value=Math.random()*1.6-.8,n.connect(this.amb);let r=2300+Math.random()*2200,i=Math.random(),a=t.currentTime+.02,o=2+Math.floor(Math.random()*5);for(let s=0;s<o;s++){let c=t.createOscillator(),l=t.createGain(),u=i<.5?.07+Math.random()*.05:.13+Math.random()*.12,d=r*(1+(Math.random()-.5)*.18);c.frequency.setValueAtTime(d,a),c.frequency.exponentialRampToValueAtTime(d*(i<.5?1.35:.78),a+u*.5),c.frequency.exponentialRampToValueAtTime(d*(i<.5?.9:1.08),a+u),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(e,a+u*.25),l.gain.exponentialRampToValueAtTime(1e-4,a+u),c.connect(l).connect(n),c.start(a),c.stop(a+u+.02),a+=u+.04+Math.random()*.09,s===o-1&&(c.onended=()=>n.disconnect())}}bar(e){this.barsLeft===0&&(this.barsLeft=6+Math.floor(Math.random()*3),this.chord=Math.floor(Math.random()*2));let t=c1[this.chord%c1.length];for(let n of t.pad)this.string(s1(n),e,7,.022);this.piano(s1(t.bass),e,.13),Math.random()<.7&&this.piano(s1(t.bass+12),e+1.35,.06);let n=[0,.675,1.35,2.025,2.7,3.375,4.05],r=Math.floor(Math.random()*t.mel.length);for(let i of n)Math.random()>.42||(r=G(r+Math.floor(Math.random()*3)-1,0,t.mel.length-1),this.piano(s1(t.mel[r]),e+i+Math.random()*.03,.06+Math.random()*.05));this.chord++,this.barsLeft--,this.musicAt=e+5.4+(this.barsLeft===0?25+Math.random()*30:0)}piano(e,t,n){let r=this.ctx,i=r.createGain(),a=r.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(Math.min(e*9,7e3),t),a.frequency.exponentialRampToValueAtTime(e*2.2,t+1.4),a.connect(i),i.connect(this.music),i.connect(this.reverb);let o=G(5.5-e/400,1.8,5);[[1,1],[2.003,.42],[3.009,.2],[4.02,.1],[5.04,.05]].forEach(([s,c],l)=>{let u=r.createOscillator(),d=r.createGain();u.frequency.value=e*s,d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(n*c,t+.008),d.gain.exponentialRampToValueAtTime(1e-4,t+o/(1+l*.55)),u.connect(d).connect(a),u.start(t),u.stop(t+o+.05),l===0&&(u.onended=()=>i.disconnect())})}string(e,t,n,r){let i=this.ctx,a=i.createGain(),o=i.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(500,t),o.frequency.linearRampToValueAtTime(1500,t+n*.5),o.frequency.linearRampToValueAtTime(450,t+n),a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(r,t+n*.38),a.gain.linearRampToValueAtTime(0,t+n),o.connect(a),a.connect(this.music),a.connect(this.reverb);for(let r of[-7,6]){let s=i.createOscillator();s.type=`sawtooth`,s.frequency.value=e,s.detune.value=r,s.connect(o),s.start(t),s.stop(t+n),r>0&&(s.onended=()=>a.disconnect())}}burst(e,t,n,r,i,a,o=.004){let s=this.ctx;if(!s||s.state!==`running`)return;let c=s.currentTime,l=s.createBufferSource();l.buffer=e;let u=s.createBiquadFilter();u.type=t,u.frequency.setValueAtTime(n,c),u.frequency.exponentialRampToValueAtTime(r,c+i);let d=s.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(a,c+o),d.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(u).connect(d).connect(this.sfx),l.start(c,Math.random()*2,i+.05),l.onended=()=>d.disconnect()}footstep(e,t){let n=.1+.03*t;e===`grass`?(this.burst(this.white,`bandpass`,3600,1500,.13,n*.75,.02),this.burst(this.pink,`lowpass`,260,90,.09,n*1.5)):e===`sand`?this.burst(this.white,`bandpass`,2100,900,.17,n,.03):e===`rock`?(this.burst(this.white,`bandpass`,2300,1300,.045,n*1.5,.002),this.burst(this.pink,`lowpass`,500,160,.06,n*1.6)):this.burst(this.white,`bandpass`,1500,600,.22,n*1.5,.012)}takeoff(){this.burst(this.pink,`bandpass`,260,1600,.75,.55,.18)}land(e){this.burst(this.pink,`lowpass`,420,70,.22,.4+.4*e),this.burst(this.white,`bandpass`,2600,900,.2,.12,.02)}roll(){this.burst(this.pink,`bandpass`,500,1900,.8,.5,.3)}splash(){this.burst(this.white,`lowpass`,5200,700,.8,.45,.015)}flutter(){for(let e=0;e<16;e++){let t=60*e*(.7+.6*Math.random());setTimeout(()=>this.burst(this.pink,`bandpass`,900+900*Math.random(),420,.07,.3*(1-e/18),.012),t),e%5==1&&setTimeout(()=>this.bird(.09),t+80)}}bump(){this.burst(this.pink,`lowpass`,300,60,.25,.7)}},u1=1/60,d1=.22,f1=.12,p1=2200,m1=1.35,h1=[.12,.22,.35,.5,.7,.95,1.3,1.7],g1=15,_1=class{constructor(e){q(this,`pos`,new z),q(this,`vel`,new z),q(this,`yaw`,0),q(this,`pitch`,0),q(this,`facing`,0),q(this,`bank`,0),q(this,`mode`,`ground`),q(this,`assist`,!0),q(this,`landing`,!1),q(this,`launched`,!1),q(this,`boost`,0),q(this,`cruiseSpeed`,0),q(this,`rollT`,-1),q(this,`rollDir`,1),q(this,`altitude`,0),q(this,`overWater`,!1),q(this,`takeoffT`,0),q(this,`events`,[]),q(this,`launchT`,0),q(this,`floorPitch`,-Math.PI/2),q(this,`yawRate`,0),q(this,`lastVy`,0),q(this,`aim`,new z),q(this,`n`,new z),q(this,`origin`,new z),q(this,`probe`,void 0),q(this,`range`,7800),this.probe=e}get speed(){return this.vel.length()}place(e,t,n){let r=this.probe.at(e,t);this.origin.set(e,0,t),this.pos.set(e,r.y,t),this.vel.set(0,0,0),this.yaw=this.facing=n,this.pitch=0,this.bank=0,this.cruiseSpeed=0,this.boost=0,this.landing=this.launched=!1,this.rollT=-1,this.takeoffT=0,this.floorPitch=-Math.PI/2,this.mode=r.water===null?`ground`:`air`,this.mode===`air`&&(this.pos.y+=2),this.refreshAltitude()}setRangeOrigin(e,t){this.origin.set(e,0,t)}update(e,t){this.yaw=r1(this.yaw-t.lookX),this.pitch=G(this.pitch+t.lookY,-1.35,m1),this.yawRate=n1(this.yawRate,e>0?t.lookX/e:0,.12,e),t.toggleFly&&this.toggleFly(),t.cruise&&this.toggleCruise(),t.roll&&this.mode===`air`&&this.rollT<0&&(this.rollT=0,this.rollDir=t.moveX<-.15||Math.abs(t.moveX)<=.15&&this.bank<-.05?-1:1,this.events.push(`roll`));let n=Math.max(1,Math.ceil(e/u1-1e-6));for(let r=0;r<n;r++)this.step(e/n,t)}toggleFly(){this.mode===`ground`?(this.mode=`air`,this.landing=!1,this.launched=!1,this.takeoffT=.55,this.vel.y=Math.max(this.vel.y,5),this.events.push(`takeoff`)):this.landing?this.landing=!1:this.probe.at(this.pos.x,this.pos.z).water===null?(this.landing=!0,this.cruiseSpeed=0):this.events.push(`water-no-land`)}toggleCruise(){this.cruiseSpeed>0?this.cruiseSpeed=0:(this.mode===`ground`&&this.toggleFly(),this.landing=!1,this.cruiseSpeed=G(Math.max(this.speed,12),5,32))}refreshAltitude(){let e=this.probe.at(this.pos.x,this.pos.z);this.altitude=this.pos.y-e.y,this.overWater=e.water!==null}step(e,t){this.rollT>=0&&(this.rollT+=e/.95,this.rollT>=1&&(this.rollT=-1)),this.takeoffT=Math.max(0,this.takeoffT-e),this.mode===`ground`?this.stepGround(e,t):this.stepAir(e,t),this.refreshAltitude()}stepGround(e,t){let{pos:n,vel:r}=this,i=Math.min(1,Math.hypot(t.moveX,t.moveY)),a=i<.6?i/.6*1.9:1.9+4.3*((i-.6)/.4),o=t.boost&&i>.6?8.2:a,s=0,c=0;if(i>.02){let e=t.moveX/Math.max(i,1e-6),n=t.moveY/Math.max(i,1e-6),r=Math.sin(this.yaw),a=Math.cos(this.yaw);s=(a*e-r*n)*o,c=(-r*e-a*n)*o}if(r.x=n1(r.x,s,.13,e),r.z=n1(r.z,c,.13,e),this.probe.normal(n.x,n.z,this.n),this.n.y<.62){let e=Math.hypot(this.n.x,this.n.z),t=this.n.x/e,n=this.n.z/e,i=r.x*t+r.z*n;i<0&&(r.x-=t*i,r.z-=n*i)}n.x+=r.x*e,n.z+=r.z*e;let l=this.probe.at(n.x,n.z),u=n.y-l.ground,d=Math.hypot(r.x,r.z);l.water!==null&&l.water-l.ground>.75?(this.mode=`air`,this.takeoffT=.4,r.y=3,this.events.push(`takeoff`)):u>.35+d*e*1.6?(this.mode=`air`,this.launched=!0,this.launchT=0,this.events.push(`launch`)):(r.y=0,n.y=l.ground),d>.35&&(this.facing=i1(this.facing,Math.atan2(-r.x,-r.z),.11,e)),this.bank=n1(this.bank,0,.15,e),this.boost=0}lookAhead(e,t){let{pos:n,vel:r}=this,i=-1/0,a=-1/0,o=-1/0;for(let s of h1){let c=this.probe.at(n.x+r.x*s,n.z+r.z*s),l=c.water===null?e:.33999999999999997,u=(c.y+l-n.y)/s,d=u>0?Math.max(0,u-.5*g1*s):u;i=Math.max(i,d<0&&s<.5?s/.5*d:d),s>=.2&&s<=.75&&(o=Math.max(o,(c.y-t)/s)),(s<=.5||d>0)&&d>a&&(a=d)}return{path:i,floor:a,drop:o}}stepAir(e,t){let{pos:n,vel:r,aim:i}=this;this.lastVy=r.y,this.floorPitch=Math.max(-Math.PI/2,this.floorPitch-3*e);let a=Math.max(this.pitch,Math.min(this.floorPitch,.9)),o=Math.cos(a),s=Math.sin(this.yaw),c=Math.cos(this.yaw);i.set(-s*o,Math.sin(a),-c*o);let l=t.moveY,u=t.boost&&l>.5&&!this.landing,d;if(this.boost=n1(this.boost,+!!u,u?.8:.45,e),this.cruiseSpeed>0)Math.abs(l)>.12&&(this.cruiseSpeed=G(this.cruiseSpeed+l*9*e,5,32)),d=this.cruiseSpeed;else if(l>=0){let e=15*l**1.35;d=e+(32-e)*this.boost}else d=6*l;d>0&&(d=Math.min(32,d*(1-.28*i.y))),this.landing&&(d=G(d,-3,8));let f=r.dot(i),p=r.x-i.x*f,m=r.y-i.y*f,h=r.z-i.z*f,g=Math.abs(l)<.05&&this.cruiseSpeed===0,_=d>f?.9:g||this.landing?.5:.75,v=n1(f,d,_,e),y=.26+.24*(r.length()/32),b=t.moveX*(4+.24*Math.abs(v));p=n1(p,c*b,y,e),h=n1(h,-s*b,y,e),m=n1(m,t.rise*7,this.launched?1.1:y,e),r.set(i.x*v+p,0,i.z*v+h);let x=this.launched?n1(this.lastVy,i.y*v+t.rise*7-Math.min(11,this.launchT*4),.9,e):i.y*v+m,S=this.probe.at(n.x,n.z),C=n.y-S.y;this.landing?S.water===null?x=n1(this.lastVy,-G(C*1.15,1.1,38),.22,e):(this.landing=!1,this.events.push(`water-no-land`)):x=this.takeoffT>0?Math.max(x,5.2):this.applyAssist(x,C,S.water!==null,v,e,t),x>0&&(x*=1-K(1900,p1,n.y)),r.y=x,this.softRange(e);let w=G(r.y,-32,30.08),T=Math.hypot(r.x,r.z),E=Math.sqrt(Math.max(0,1024-w*w));T>E&&(r.x*=E/T,r.z*=E/T),r.y=w,this.move(e);let D=this.probe.at(n.x,n.z),ee=n.y-D.y,O=r.length()<14,k=this.pitch<-.45&&l>.05&&r.length()<9&&this.takeoffT===0;D.water===null&&O&&ee<.22&&(this.landing||k)&&(this.probe.normal(n.x,n.z,this.n),this.n.y>.62?(this.mode=`ground`,this.landing=this.launched=!1,this.cruiseSpeed=0,n.y=D.ground,r.y=0,this.facing=this.yaw,this.events.push(`land`)):this.landing=!1),this.facing=i1(this.facing,this.yaw,.09,e);let te=G(r.length()/15,.12,1),ne=G(this.yawRate*.62*te+t.moveX*.42*te,-1.05,1.05);this.bank=n1(this.bank,ne,.17,e)}applyAssist(e,t,n,r,i,a){let o=Math.hypot(this.vel.x,this.vel.z);if(this.launched&&(this.launchT+=i,t<7&&this.launchT>1||this.launchT>5||a.rise>.2||this.pitch>.22||o<4)&&(this.launched=!1),!this.assist)return e;let s=.75+o*.01,{path:c,floor:l,drop:u}=this.lookAhead(s,this.pos.y-t);if(!this.launched&&t<16&&o>7&&u<-.3*o&&this.pitch>-.2&&!n&&(this.launched=!0,this.launchT=0,this.events.push(`launch`),e=this.lastVy),!this.launched&&!n&&r>3){let n=(1-K(6,13,t))*(1-K(.1,.2,Math.abs(this.pitch)));if(n>0&&c<e){let t=Math.max(c,-.34*o),r=e+(t-e)*n;e=Math.max(n1(this.lastVy,r,.2,i),this.lastVy-14*i,r)}}return l>e&&(e=l>0||t<s?Math.max(e,n1(this.lastVy,l,.05,i)):l,o>3&&(this.floorPitch=Math.max(this.floorPitch,Math.atan2(e,o)))),e}softRange(e){let t=this.pos.x-this.origin.x,n=this.pos.z-this.origin.z,r=Math.hypot(t,n);if(r<this.range)return;let i=Math.min(1,(r-this.range)/400),a=(this.vel.x*t+this.vel.z*n)/r;if(a>0){let o=a*(1-Math.exp(-e*6*i));this.vel.x-=t/r*o,this.vel.z-=n/r*o}}move(e){let{pos:t,vel:n,n:r}=this,i=Math.max(1,Math.ceil(n.length()*e/.9)),a=e/i;for(let e=0;e<i;e++){let e=t.x,i=t.z;t.addScaledVector(n,a);let o=this.probe.at(t.x,t.z),s=o.y+(o.water===null?f1:d1);if(t.y>=s)continue;this.probe.normal(t.x,t.z,r);let c=n.dot(r);if(r.y<.42&&o.water===null){t.x=e,t.z=i,c<0&&n.addScaledVector(r,-c);let a=this.probe.at(e,i);t.y=Math.max(t.y,a.y+(a.water===null?f1:d1))}else{t.y=s,c<0&&n.addScaledVector(r,-c);let e=Math.hypot(n.x,n.z);e>3&&(this.floorPitch=Math.max(this.floorPitch,Math.atan2(n.y,e)))}c<-14&&this.events.push(`bump`)}}},v1=new z(0,1,0),y1=class{constructor(e,t){q(this,`freeYaw`,0),q(this,`freePitch`,0),q(this,`lag`,new z),q(this,`pivotY`,0),q(this,`dist`,5),q(this,`shift`,0),q(this,`fov`,58),q(this,`lift`,0),q(this,`roll`,0),q(this,`first`,!0),q(this,`pivot`,new z),q(this,`dir`,new z),q(this,`look`,new z),q(this,`camera`,void 0),q(this,`probe`,void 0),q(this,`recenter`,!1),q(this,`from`,{position:new z,quaternion:new tn,fov:50}),q(this,`blend`,1),this.camera=e,this.probe=t}reset(){this.recenter=!0}snap(){this.first=!0,this.blend=1,this.freeYaw=this.freePitch=0}depart(){this.snap(),this.from.position.copy(this.camera.position),this.from.quaternion.copy(this.camera.quaternion),this.from.fov=this.camera.fov,this.blend=0}title(e,t){let n=this.camera,r=.62+.3*Math.sin(e*.05),i=4.9-.35*Math.cos(e*.05),a=t.pos.x+Math.sin(t.yaw+r)*i,o=t.pos.z+Math.cos(t.yaw+r)*i;n.position.set(a,Math.max(t.pos.y+1.05,this.probe.height(a,o)+.9)+.05*Math.sin(e*.23),o),this.look.set(t.pos.x,t.pos.y+1.3,t.pos.z),n.up.copy(v1),n.lookAt(this.look),n.rotateY(.3),n.fov!==40&&(n.fov=40,n.updateProjectionMatrix()),n.updateMatrixWorld()}get distance(){return this.dist}addFreeLook(e,t){this.freeYaw=r1(this.freeYaw-e),this.freePitch=G(this.freePitch+t,-1.2,1.2),this.recenter=!1}update(e,t,n,r){let i=t.mode===`air`,a=t.speed,o=G(a/32,0,1),s=this.first,c=(t,n,r)=>s?n:n1(t,n,r,e);this.first=!1,(!n.freeLook||this.recenter)&&(this.freeYaw=n1(this.freeYaw,0,.16,e),this.freePitch=n1(this.freePitch,0,.16,e),Math.abs(this.freeYaw)+Math.abs(this.freePitch)<.002&&(this.recenter=!1));let l=t.yaw+this.freeYaw,u=G(t.pitch+this.freePitch,-1.4,1.4),d=Math.cos(u);this.dir.set(-Math.sin(l)*d,Math.sin(u),-Math.cos(l)*d);let f=K(.1,1,o);this.fov=c(this.fov,58+9*f,.35),this.roll=c(this.roll,-t.bank*.42*n.bank,.14);let p=this.camera;if(n.firstPerson)p.position.copy(r),this.look.copy(r).add(this.dir),this.pivotY=t.pos.y,this.lift=0;else{let r=i?t1(6,7.2,f):4.3+1.1*K(1.5,6,a);this.dist=c(this.dist,r*n.zoom,.3);let o=s?1:1-Math.exp(-e/.22);this.lag.x+=(t.vel.x-this.lag.x)*o,this.lag.y+=(t.vel.y-this.lag.y)*o,this.lag.z+=(t.vel.z-this.lag.z)*o,this.pivotY=s?t.pos.y:n1(this.pivotY+this.lag.y*e,t.pos.y,.14,e),this.pivotY=G(this.pivotY,t.pos.y-2.2,t.pos.y+2.2);let l=i?.95:1.32;this.pivot.set(t.pos.x-this.lag.x*.05,this.pivotY+l,t.pos.z-this.lag.z*.05),this.shift=c(this.shift,this.dist*(i?.13:.06),.3),p.position.copy(this.pivot).addScaledVector(this.dir,-this.dist),p.position.y+=this.shift;let u=0;for(let e of[1,.75,.5,.25]){let t=t1(this.pivot.x,p.position.x,e),n=t1(this.pivot.z,p.position.z,e),r=t1(this.pivot.y,p.position.y,e);u=Math.max(u,(this.probe.height(t,n)+t1(.35,.75,e)-r)/e)}this.lift=u>this.lift?c(this.lift,u,.05):c(this.lift,u,.45),p.position.y+=this.lift,p.position.y=Math.max(p.position.y,this.probe.height(p.position.x,p.position.z)+.45),this.look.copy(this.pivot).addScaledVector(this.dir,26),this.look.y+=this.shift}if(p.up.copy(v1),p.lookAt(this.look),p.rotateZ(this.roll),this.blend<1){this.blend=Math.min(1,this.blend+e/2.6);let t=this.blend,n=t*t*t*(t*(t*6-15)+10);p.position.lerpVectors(this.from.position,p.position,n),p.quaternion.slerpQuaternions(this.from.quaternion,p.quaternion,n),p.fov=t1(this.from.fov,this.fov,n),p.updateProjectionMatrix()}this.blend===1&&Math.abs(p.fov-this.fov)>.01&&(p.fov=this.fov,p.updateProjectionMatrix()),p.updateMatrixWorld()}screenFraction(e){return e/(2*this.dist*Math.tan(en.degToRad(this.camera.fov/2)))}};async function b1(e){let t=new od,[n,r,i]=await Promise.all([`c`,`n`,`m`].map(n=>t.loadAsync(`${e}traveler_${n}.webp`)));for(let e of[n,r,i])e.anisotropy=4;return n.colorSpace=ut,{color:n,normal:r,orm:i}}function x1(e,t,n){let r=t===`scarf`,i=new du({side:2,roughness:1,metalness:+!r,...r?{roughness:.93}:{map:e.color,normalMap:e.normal,roughnessMap:e.orm,metalnessMap:e.orm,aoMap:e.orm}}),a=i;return a.defines={...a.defines,...t===`body`?{BODY:1}:{},...r?{SCARF:1,USE_UV:1}:{}},i.customProgramCacheKey=()=>`traveler-${t}`,i.onBeforeCompile=e=>{n&&Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec2 vMap; varying vec2 vKind;
        #ifdef BODY
        attribute vec4 extra; attribute float loose; uniform float swayT, swayA, swayL;
        #endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vMap = uv;
        #ifdef BODY
        vKind = vec2( floor( extra.y * 8. + .5 ), extra.x );
        // 波从腰间传向下摆，越靠边幅度越大。
        float run = position.y * 15. + swayT;
        float ripple = sin( run + position.x * 11. ) + .55 * sin( run * 1.7 - position.x * 19. + position.z * 13. );
        transformed += objectNormal * loose * loose * ( swayA * ripple + swayL * .6 );
        transformed.y += loose * loose * swayL * .5;
        #else
        vKind = vec2( ${r?`0.`:`2.`}, 1. );
        #endif`);let t=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vMap; varying vec2 vKind;
        float weave( vec2 p ) {
          float w = max( fwidth( p.x ), fwidth( p.y ) );
          vec2 q = p * 3.14159;
          float k = sin( q.x ) * sin( q.y ) + .6 * sin( ( p.x + p.y ) * 3.14159 );
          return k * ( 1. - smoothstep( .35, 1.1, w ) );
        }`).replace(`#include <map_fragment>`,`#include <map_fragment>
        float cloth = 1. - step( .5, vKind.x );
        float skin = step( .5, vKind.x ) * ( 1. - step( 1.5, vKind.x ) );
        float hairy = step( 1.5, vKind.x ) * ( 1. - step( 2.5, vKind.x ) );
        #ifdef SCARF
        // 天蓝粗纺长巾：尾端两道浅色横纹、金线，末端为流苏。
        float t = vMap.x, a = abs( vMap.y - .5 );
        vec3 c = vec3( .095, .225, .395 );
        float edge = smoothstep( .44, .455, a );
        c = mix( c, vec3( .17, .32, .47 ), edge * .6 );
        c = mix( c, vec3( .60, .53, .42 ), smoothstep( .845, .85, t ) * ( 1. - smoothstep( .885, .89, t ) ) );
        c = mix( c, vec3( .62, .42, .16 ), smoothstep( .834, .837, t ) * ( 1. - smoothstep( .840, .843, t ) ) + smoothstep( .892, .895, t ) * ( 1. - smoothstep( .898, .901, t ) ) );
        float fringe = smoothstep( .955, .96, t );
        if ( fringe > .5 && sin( vMap.y * 150. ) < ( t - .96 ) * 26. - .55 ) discard;
        diffuseColor.rgb = c * mix( 1., 1.12, fringe );
        float knit = weave( vMap * vec2( 1000., 130. ) );
        #else
        float knit = weave( vMap * 1800. );
        #endif
        diffuseColor.rgb *= 1. + .055 * knit * cloth;`).replace(`#include <aomap_fragment>`,`
        float ao = vKind.y;
        #ifdef USE_AOMAP
        ao *= texture2D( aoMap, vAoMapUv ).r;
        #endif
        vec3 V0 = normalize( vViewPosition );
        float nv = saturate( dot( normal, V0 ) );
        reflectedLight.indirectDiffuse *= ao * ( 1. + cloth * .75 * pow( 1. - nv, 3. ) );
        reflectedLight.indirectSpecular *= mix( ao, 1., .25 ) * mix( 1., .35, hairy );
        reflectedLight.directDiffuse *= mix( 1., ao, .45 );
        #if NUM_DIR_LIGHTS > 0
        {
          vec3 L0 = directionalLights[ 0 ].direction, c0 = directionalLights[ 0 ].color;
          float d0 = dot( normal, L0 );
          // 光在皮下散开，明暗交界偏红；薄布逆光透亮。
          reflectedLight.directDiffuse += skin * diffuseColor.rgb * c0 * vec3( .070, .016, .010 ) * smoothstep( -.45, .05, d0 ) * ( 1. - smoothstep( .05, .6, d0 ) );
          reflectedLight.directDiffuse += cloth * diffuseColor.rgb * c0 * .10 * ( smoothstep( -.7, .2, d0 ) - saturate( d0 ) * .5 ) * ao;
          #ifndef SCARF
          if ( hairy > .5 ) {
            vec3 p1 = dFdx( vViewPosition ), p2 = dFdy( vViewPosition ); vec2 t1 = dFdx( vMap ), t2 = dFdy( vMap );
            vec3 T0 = p1 * t2.y - p2 * t1.y; T0 -= normal * dot( T0, normal ); T0 /= max( length( T0 ), 1e-9 );
            vec3 H0 = normalize( L0 + V0 ); float th = dot( normalize( T0 + normal * .12 ), H0 ), t3 = dot( normalize( T0 - normal * .10 ), H0 );
            float fade = smoothstep( -.1, .35, d0 ) * ao;
            reflectedLight.directSpecular *= .25;
            reflectedLight.directSpecular += c0 * fade * ( .050 * pow( max( 0., 1. - th * th ), 90. ) + diffuseColor.rgb * 1.6 * pow( max( 0., 1. - t3 * t3 ), 22. ) );
          }
          #endif
        }
        #endif`);r&&(t=t.replace(`#include <normal_fragment_begin>`,`vec3 skyV = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz );
      vec3 normal = normalize( vNormal );
      float up = dot( normal, skyV );
      // 薄布两面透光：用连续过渡代替直接翻面，竖直垂下时明暗不会跳变。
      normal = normalize( normal * ( up / sqrt( up * up + .05 ) ) + skyV * .28 );
      vec3 nonPerturbedNormal = normal;
      float faceDirection = 1.0;`)),e.fragmentShader=t},i}var S1=[{name:`root`,parent:-1,p:[0,0,0]},{name:`hips`,parent:0,p:[0,.95,0]},{name:`spine`,parent:1,p:[0,1.08,0]},{name:`chest`,parent:2,p:[0,1.24,0]},{name:`neck`,parent:3,p:[0,1.43,.008]},{name:`head`,parent:4,p:[0,1.51,0]},{name:`armL`,parent:3,p:[-.17,1.385,0]},{name:`foreL`,parent:6,p:[-.361,1.194,0]},{name:`handL`,parent:7,p:[-.534,1.021,0]},{name:`armR`,parent:3,p:[.17,1.385,0]},{name:`foreR`,parent:9,p:[.361,1.194,0]},{name:`handR`,parent:10,p:[.534,1.021,0]},{name:`thighL`,parent:1,p:[-.09,.91,0]},{name:`shinL`,parent:12,p:[-.095,.5,0]},{name:`footL`,parent:13,p:[-.095,.09,.012]},{name:`thighR`,parent:1,p:[.09,.91,0]},{name:`shinR`,parent:15,p:[.095,.5,0]},{name:`footR`,parent:16,p:[.095,.09,.012]}],C1=Object.fromEntries(S1.map((e,t)=>[e.name,t])),w1=S1.length,T1=844517972;function E1(e,t,n){let r=new Uint32Array(e,0,4);if(r[0]!==T1||r[3]!==S1.length)throw Error(`人物模型文件不完整或版本不匹配`);let i=r[1],a=r[2],o=16,s=new Uint16Array(e,o,i*4);o+=i*8;let c=new Int8Array(e,o,i*4);o+=i*4;let l=new Uint16Array(e,o,i*2);o+=i*4;let u=new Uint8Array(e,o,i*4);o+=i*4;let d=new Uint8Array(e,o,i*4);o+=i*4;let f=new Uint8Array(e,o,i*4);o+=i*4;let p=new Uint16Array(e,o,a),m=new Float32Array(i*3);for(let e=0;e<i;e++)m[e*3]=s[e*4]/65535*2-1,m[e*3+1]=s[e*4+1]/65535*2-.1,m[e*3+2]=s[e*4+2]/65535*2-1;let h=new vo;h.setAttribute(`position`,new ao(m,3));let g=new ic(c,4);h.setAttribute(`normal`,new oc(g,3,0,!0)),h.setAttribute(`loose`,new oc(g,1,3,!0)),h.setAttribute(`uv`,new ao(l,2,!0)),h.setAttribute(`extra`,new ao(u,4,!0)),h.setAttribute(`skinIndex`,new oo(d,4)),h.setAttribute(`skinWeight`,new ao(f,4,!0)),h.setIndex(new so(p,1));let _=x1(t,`body`,n),v=S1.map(e=>{let t=new _c;t.name=e.name;let n=S1[Math.max(e.parent,0)].p;return t.position.set(e.p[0]-n[0],e.p[1]-n[1],e.p[2]-n[2]),t});S1.forEach((e,t)=>{e.parent>=0&&v[e.parent].add(v[t])});let y=new gc(h,_);return y.add(v[0]),y.updateMatrixWorld(!0),y.bind(new xc(v)),y.frustumCulled=!1,y.castShadow=!0,y.receiveShadow=!0,{mesh:y,bones:v}}var e0=()=>new Float32Array(w1*3+1),t0=w1*3,J=(e,t,n,r=0,i=0)=>{let a=C1[t]*3;e[a]=n,e[a+1]=r,e[a+2]=i},n0=(e,t,n,r,i,a=0,o=i)=>{J(e,`armL`,t,a,r),J(e,`armR`,n,-a,-r),J(e,`foreL`,i,0,.06),J(e,`foreR`,o,0,-.06),J(e,`handL`,.12,0,.1),J(e,`handR`,.12,0,-.1)},r0=(e,t,n,r,i,a=.02)=>{J(e,`thigh${t}`,n,0,t===`L`?-a:a),J(e,`shin${t}`,r),J(e,`foot${t}`,i)},i0=(e,t,n)=>{let r=Math.sin(t.phase),i=Math.cos(t.phase),a=.42+.38*n,o=.72+.75*n,s=.06+.16*n,c=e=>Math.max(0,e)**1.3,l=-(.1+.18*n+o*c(i)),u=-(.1+.18*n+o*c(-i));r0(e,`L`,a*r+s,l,-(a*r+s+l)*.55-.1*n),r0(e,`R`,-a*r+s,u,-(-a*r+s+u)*.55-.1*n),n0(e,-r*(.34+.5*n),r*(.34+.5*n),.6,.25+1.05*n,0),J(e,`hips`,-.03-.12*n,r*.09,i*.025),J(e,`spine`,-.03-.08*n,-r*.07,0),J(e,`chest`,0,-r*.1,0),J(e,`neck`,.04+.08*n,r*.05,0),J(e,`head`,.03+.08*n,r*.03,0),e[t0]=-.012-.035*n+(.016+.03*n)*Math.cos(t.phase*2)},a0={idle:(e,t)=>{let n=Math.sin(t.time*1.5);J(e,`hips`,0,.05,.02),J(e,`spine`,.01+.008*n,0,-.015),J(e,`chest`,.02+.014*n,-.03,-.01),J(e,`neck`,.02,.06*Math.sin(t.time*.31),0),J(e,`head`,.03,.12*Math.sin(t.time*.31),.02),n0(e,.03,.05,.62-.012*n,.2,0),r0(e,`L`,.04,-.07,.03,.05),r0(e,`R`,-.02,-.04,.05,.03),e[t0]=-.004+.002*n},walk:(e,t)=>i0(e,t,0),run:(e,t)=>i0(e,t,1),hover:(e,t)=>{let n=Math.sin(t.time*1.25);J(e,`hips`,.04,0,0),J(e,`spine`,-.03,0,0),J(e,`chest`,.05+.02*n,0,0),J(e,`neck`,-.04,0,0),J(e,`head`,-.03,.05*Math.sin(t.time*.4),0),n0(e,.12+.06*n,.12+.06*Math.sin(t.time*1.25+.5),.12+.05*n,.42,0),r0(e,`L`,.46+.05*n,-.85,-.42,.06),r0(e,`R`,.02-.04*n,-.22,-.62,.05),e[t0]=0},glide:(e,t)=>{let n=Math.sin(t.time*2.1);J(e,`hips`,.06,0,0),J(e,`spine`,.09,0,0),J(e,`chest`,.13+.015*n,0,0),J(e,`neck`,.38,-t.bank*.25,0),J(e,`head`,.52,-t.bank*.35,0),n0(e,-.1+.05*n+t.bank*.22,-.1+.05*Math.sin(t.time*2.1+.6)-t.bank*.22,-.2,.14,0),r0(e,`L`,-.05+.05*n,-.2-.05*n,-.72,.05),r0(e,`R`,.05-.05*n,-.34+.05*n,-.74,.05),e[t0]=0},fast:(e,t)=>{let n=Math.sin(t.time*9)*.012;J(e,`hips`,.03,0,0),J(e,`spine`,.05,0,0),J(e,`chest`,.1,0,0),J(e,`neck`,.4,-t.bank*.2,0),J(e,`head`,.55,-t.bank*.3,0),n0(e,-.16+n+t.bank*.12,-.16-n-t.bank*.12,.5,.08,0),r0(e,`L`,-.02+n,-.08,-.82,.02),r0(e,`R`,.03-n,-.16,-.84,.02),e[t0]=0},crouch:e=>{J(e,`hips`,-.3,0,0),J(e,`spine`,-.18,0,0),J(e,`chest`,-.05,0,0),J(e,`neck`,.2,0,0),J(e,`head`,.2,0,0),n0(e,-.35,-.35,.28,.35,0),r0(e,`L`,.98,-1.18,.5,.06),r0(e,`R`,.86,-1.1,.52,.06),e[t0]=-.17},tuck:(e,t)=>{J(e,`hips`,-.05,0,0),J(e,`spine`,-.08,0,0),J(e,`chest`,0,0,0),J(e,`neck`,.3,0,0),J(e,`head`,.4,0,0),n0(e,.25,.25,.52,.9+.1*Math.sin(t.time*3),0),r0(e,`L`,.2,-.5,-.7,.02),r0(e,`R`,.1,-.4,-.7,.02),e[t0]=0}},o0=Object.keys(a0);function s0(e,t,n,r){e.fill(0);let i=0;for(let e of o0)i+=n[e];if(i<1e-5)return a0.idle(e,r);for(let a of o0){let o=G(n[a]/i,0,1);if(!(o<.002)){t.fill(0),a0[a](t,r);for(let n=0;n<e.length;n++)e[n]+=t[n]*o}}}var c0=e=>e[t0],l0=1/60,u0=11,d0=8,f0=new z,p0=new z,m0=new z,h0=new z,g0=new z,_0=class{constructor(e){q(this,`mesh`,void 0),q(this,`p`,[]),q(this,`q`,[]),q(this,`pos`,void 0),q(this,`nor`,void 0),q(this,`across`,void 0),q(this,`r`,[]),q(this,`sideRef`,new z(1,0,0)),q(this,`o`,void 0),q(this,`acc`,0),q(this,`started`,!1),this.o=e,this.across=e.shape===`ribbon`?u0:d0;for(let t=0;t<e.nodes;t++)this.p.push(new z),this.q.push(new z),this.r.push(new z);let t=e.nodes*this.across,n=new vo;this.pos=new ao(new Float32Array(t*3),3).setUsage(gt),this.nor=new ao(new Float32Array(t*3),3).setUsage(gt);let r=new Float32Array(t*2);for(let t=0;t<e.nodes;t++)for(let n=0;n<this.across;n++){let i=(t*this.across+n)*2,a=t/(e.nodes-1);r[i]=e.shape===`tube`?.12+.86*a:a,r[i+1]=e.shape===`tube`?.877+.03075*((e.tile??0)+.06+.88*(1-Math.abs(n/this.across*2-1))):n/(this.across-1)}let i=[],a=e.shape===`tube`;for(let t=0;t<e.nodes-1;t++)for(let e=0;e<(a?this.across:this.across-1);e++){let n=t*this.across+e,r=t*this.across+(e+1)%this.across,o=n+this.across,s=r+this.across;a?i.push(n,o,r,r,o,s):i.push(n,r,o,r,s,o)}n.setAttribute(`position`,this.pos),n.setAttribute(`normal`,this.nor),n.setAttribute(`uv`,new ao(r,2)),n.setIndex(i),this.mesh=new rs(n,e.material),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}update(e,t,n,r,i,a,o,s){let{p:c,q:l,o:u}=this;this.started||(this.started=!0,c.forEach((e,t)=>{e.copy(n).addScaledVector(r,t*u.segment*.3).y-=t*u.segment*.9,l[t].copy(e)})),this.acc=Math.min(this.acc+e,l0*4);let d=a.length();for(;this.acc>=l0;){this.acc-=l0,c[0].copy(n),c[1].copy(n).addScaledVector(r,u.segment);let e=1-Math.exp(-u.drag*l0*(1+d*.05));f0.crossVectors(a,i);let f=f0.length()||1;for(let n=2;n<u.nodes;n++){let r=c[n],o=l[n],s=n/u.nodes,p=(r.x-o.x)/l0,m=(r.y-o.y)/l0,h=(r.z-o.z)/l0;o.copy(r);let g=u.flutter*Math.min(d,26)*s,_=Math.sin(t*(7+d*.13)-n*.82+u.phase)*g,v=Math.sin(t*(4.3+d*.08)-n*.55+u.phase*2.1)*g*.7,y=a.x+f0.x/f*_+i.x*v,b=a.y+f0.y/f*_+i.y*v,x=a.z+f0.z/f*_+i.z*v;r.x+=(p+(y-p)*e)*l0*.985,r.y+=(m+(b-m)*e-u.gravity*l0)*l0*.985,r.z+=(h+(x-h)*e)*l0*.985}for(let e=0;e<9;e++){for(let e=1;e<u.nodes;e++){let t=c[e-1],n=c[e];f0.subVectors(n,t);let r=f0.length()||1e-5,i=(r-u.segment)/r;e<=2?n.addScaledVector(f0,e===1?0:-i):(t.addScaledVector(f0,i*.5),n.addScaledVector(f0,-i*.5))}if(e%3==2)for(let e=2;e<u.nodes;e++)for(let[t,n]of o){f0.subVectors(c[e],t);let r=f0.length();r<n&&r>1e-5&&c[e].addScaledVector(f0,(n-r)/r)}if(s&&e%3==2)for(let e=2;e<u.nodes;e++){let t=this.depth(c[e],s);t<s.gap&&c[e].addScaledVector(s.normal,s.gap-t)}}}this.wave(t,d,i),this.write(i,s)}wave(e,t,n){let{p:r,r:i,o:a}=this,o=(a.shape===`ribbon`?.13:.03)*K(5,24,t)*K(0,1,a.flutter*2),s=5+Math.min(t,60)*.16;for(let t=0;t<a.nodes;t++){if(i[t].copy(r[t]),o<1e-4||t<3)continue;p0.subVectors(r[Math.min(t+1,a.nodes-1)],r[t-1]).normalize(),h0.crossVectors(n,p0).normalize();let c=t*a.segment,l=o*((t-2)/(a.nodes-3))**.7;i[t].addScaledVector(h0,l*(Math.sin(c*6.2-e*s+a.phase)+.42*Math.sin(c*11.5-e*s*1.6+a.phase*2.3))).addScaledVector(n,l*.75*Math.sin(c*4.4-e*s*.72+a.phase*1.7))}}depth(e,t){g0.subVectors(t.hips,t.chest);let n=G(f0.subVectors(e,t.chest).dot(g0)/g0.lengthSq(),0,1);return f0.dot(t.normal)-n*g0.dot(t.normal)}write(e,t){let{r:n,o:r,across:i}=this;this.sideRef.copy(e);for(let e=0;e<r.nodes;e++){if(p0.subVectors(n[Math.min(e+1,r.nodes-1)],n[Math.max(e-1,0)]).normalize(),m0.copy(this.sideRef).addScaledVector(p0,-this.sideRef.dot(p0)),m0.lengthSq()<1e-4&&m0.set(p0.y,-p0.x,0),m0.normalize(),t&&e>0){let r=1-K(t.gap,t.gap+.16,this.depth(n[e],t));r>0&&(f0.crossVectors(t.normal,p0),f0.lengthSq()>.02&&m0.lerp(f0.normalize().multiplyScalar(f0.dot(m0)<0?-1:1),r).normalize())}this.sideRef.copy(m0),h0.crossVectors(m0,p0).normalize();let a=r.width(e/(r.nodes-1));for(let t=0;t<i;t++){let o=e*i+t;if(r.shape===`ribbon`){let s=t/(i-1)-.5,c=a*(.15-.09*(e/(r.nodes-1))),l=s*Math.PI*5.4+Math.sin(e*.42+r.phase)*.9,u=Math.sin(l)*c;this.pos.setXYZ(o,n[e].x+m0.x*s*a+h0.x*u,n[e].y+m0.y*s*a+h0.y*u,n[e].z+m0.z*s*a+h0.z*u);let d=-Math.cos(l)*c*Math.PI*5.4/a*.8;this.nor.setXYZ(o,h0.x+m0.x*d,h0.y+m0.y*d,h0.z+m0.z*d)}else{let r=t/i*Math.PI*2,s=Math.cos(r),c=Math.sin(r),l=m0.x*s+h0.x*c,u=m0.y*s+h0.y*c,d=m0.z*s+h0.z*c;this.pos.setXYZ(o,n[e].x+l*a,n[e].y+u*a,n[e].z+d*a),this.nor.setXYZ(o,l,u,d)}}}this.pos.needsUpdate=!0,this.nor.needsUpdate=!0}},v0=new z(1,0,0),y0=new z(0,1,0),b0=new z(0,0,1),x0=.95,S0=class{constructor(e,t){q(this,`group`,new Ts),q(this,`mesh`,void 0),q(this,`footstep`,0),q(this,`bones`,void 0),q(this,`body`,new Ts),q(this,`strands`,[]),q(this,`back`,{chest:new z,hips:new z,normal:new z,gap:0}),q(this,`w`,Object.fromEntries(o0.map(e=>[e,+(e===`idle`)]))),q(this,`out`,e0()),q(this,`scratch`,e0()),q(this,`phase`,0),q(this,`prone`,0),q(this,`path`,0),q(this,`crouch`,0),q(this,`wasAir`,!1),q(this,`q`,new tn),q(this,`q2`,new tn),q(this,`anchor`,new z),q(this,`dir`,new z),q(this,`right`,new z),q(this,`wind`,new z),q(this,`spheres`,[[new z,.155],[new z,.17],[new z,.115]]),q(this,`sway`,{swayT:{value:0},swayA:{value:0},swayL:{value:0}});let{mesh:n,bones:r}=E1(e,t,this.sway);this.mesh=n,this.bones=r,this.body.add(n),this.group.add(this.body);let i=x1(t,`scarf`),a=x1(t,`lock`),o=(e,t)=>new _0({nodes:t,segment:.075,shape:`ribbon`,drag:5.5,gravity:6.5,flutter:.62,phase:e,material:i,width:e=>.085+.095*K(0,.4,e)}),s=(e,t,n,r,i=.052)=>new _0({nodes:t,segment:i,shape:`tube`,drag:4.2,gravity:8,flutter:.22,phase:e,material:a,tile:r,width:e=>n*(.62+.62*Math.sin(Math.min(1,e*1.5)*Math.PI*.6))*(1-.93*K(.4,1,e))});this.attach(o(0,24),`neck`,[-.045,1.46,.07],[-.25,-.1,1],.18),this.attach(o(1.9,19),`neck`,[.05,1.454,.066],[.3,-.25,1],.215),this.attach(s(.4,10,.021,0),`head`,[0,1.622,.128],[0,.05,1]),this.attach(s(1.4,9,.017,1),`head`,[.01,1.626,.127],[.22,.1,1]),this.attach(s(2.6,9,.016,2),`head`,[-.011,1.618,.127],[-.24,-.05,1]),this.attach(s(3.3,8,.013,3),`head`,[.004,1.613,.128],[.12,-.3,1]),this.attach(s(4.4,8,.011,1),`head`,[-.005,1.631,.126],[-.1,.3,1])}attach(e,t,n,r,i=0){let a=S1[C1[t]].p;this.strands.push({s:e,bone:C1[t],at:new z(n[0]-a[0],n[1]-a[1],n[2]-a[2]),dir:new z(...r).normalize(),gap:i}),this.group.add(e.mesh)}update(e,t,n,r){let i=n.mode===`air`,a=n.speed,o=Math.hypot(n.vel.x,n.vel.z),s=G(a/32,0,1);i!==this.wasAir&&(this.crouch=i?.7:1),this.wasAir=i,this.crouch=n1(this.crouch,0,i?.12:.24,e);let c=K(3,10,a)*(n.landing?G((n.altitude-1)/6,0,1):1),l={idle:0,walk:0,run:0,hover:0,glide:0,fast:0,crouch:0,tuck:0};if(i){let e=n.rollT>=0?Math.sin(n.rollT*Math.PI):0,t=K(17,28,a);l.hover=1-c,l.glide=c*(1-t),l.fast=c*t,l.tuck=e*2.2}else{let e=K(2.1,4.6,o),t=K(.08,.9,o);l.idle=1-t,l.walk=t*(1-e),l.run=t*e}l.crouch=this.crouch*2;for(let t of o0)this.w[t]=n1(this.w[t],l[t],t===`crouch`?.05:.15,e);if(this.footstep=0,!i&&o>.15){let t=1.25+1.5*K(1.6,5.5,o),n=this.phase;this.phase+=o*e*Math.PI*2/t;let r=1.85;Math.floor((n-r)/Math.PI)!==Math.floor((this.phase-r)/Math.PI)&&(this.footstep=Math.floor((this.phase-r)/Math.PI)%2==0?1:2)}s0(this.out,this.scratch,this.w,{time:t,phase:this.phase,bank:n.bank,speed:s});for(let e=1;e<this.bones.length;e++)this.bones[e].rotation.set(this.out[e*3],this.out[e*3+1],this.out[e*3+2]);this.bones[1].position.y=S1[1].p[1]+c0(this.out),this.prone=n1(this.prone,i?c:0,.2,e),this.path=n1(this.path,i&&a>3?Math.atan2(n.vel.y,Math.max(o,.5)):0,.12,e);let u=n.rollT>=0?n.rollDir*Math.PI*2*K(0,1,n.rollT):0;this.q.setFromAxisAngle(y0,n.facing),this.q.multiply(this.q2.setFromAxisAngle(v0,this.path*this.prone)),this.q.multiply(this.q2.setFromAxisAngle(b0,-(n.bank+u))),this.q.multiply(this.q2.setFromAxisAngle(v0,-this.prone*1.42)),this.body.quaternion.copy(this.q);let d=i?Math.sin(t*1.25)*.05*(1-this.prone):0;this.body.position.copy(y0).multiplyScalar(-.95).applyQuaternion(this.q),this.body.position.y+=x0-.15*this.prone+d,this.group.position.copy(n.pos),this.sway.swayT.value=(this.sway.swayT.value+e*(2.2+.9*Math.min(a,19)))%(Math.PI*200),this.sway.swayA.value=.0025+.011*K(1,14,a),this.sway.swayL.value=.05*K(3,17,a)*(1-.6*this.prone),this.group.updateMatrixWorld(!0),this.right.copy(v0).applyQuaternion(this.q),this.wind.copy(r).sub(n.vel),this.local(`chest`,0,0,0,this.spheres[0][0]),this.local(`hips`,0,-.05,0,this.spheres[1][0]),this.local(`head`,0,.1,.01,this.spheres[2][0]),this.back.normal.set(0,0,1).applyQuaternion(this.q),this.local(`chest`,0,0,0,this.back.chest),this.local(`hips`,0,0,0,this.back.hips);for(let{s:r,bone:i,at:a,dir:o,gap:s}of this.strands){let c=this.bones[i].matrixWorld;this.anchor.copy(a).applyMatrix4(c).sub(n.pos),this.dir.copy(o).transformDirection(c),r.update(e,t,this.anchor,this.dir,this.right,this.wind,this.spheres,s?Object.assign(this.back,{gap:s}):void 0)}}local(e,t,n,r,i){i.set(t,n,r).applyMatrix4(this.bones[C1[e]].matrixWorld).sub(this.group.position)}headPosition(e){return e.set(0,.1,-.09).applyMatrix4(this.bones[C1.head].matrixWorld)}setEnvironment(e,t){for(let n of[this.mesh,...this.strands.map(e=>e.s.mesh)]){let r=n.material;r.envMap!==e&&(r.envMap=e,r.needsUpdate=!0),r.envMapIntensity=t}}set visible(e){this.group.visible=e}},C0={standin:{wake:!0,spray:!0,petals:!0,blobShadow:!0},world:{wake:!1,spray:!1,petals:!1,blobShadow:!0}},w0={standin:[],world:[{name:`花海`,note:`风一过，整片山坡都在动`,icon:`flower`,x:0,z:0,r:85},{name:`白沙湾`,note:`浪走得很轻，沙是温的`,icon:`shell`,x:0,z:-258,r:60},{name:`椰岛`,note:`树影落在浅水里`,icon:`palm`,x:121,z:-441,r:85},{name:`远屿`,note:`天和海在这里连成一线`,icon:`isle`,x:278,z:-688,r:130},{name:`飞瀑`,note:`水从山顶落下来，散成雾`,icon:`lake`,x:432,z:308,r:55},{name:`镜湖`,note:`山顶的云，也在水底`,icon:`lake`,x:302,z:306,r:120},{name:`雪峰`,note:`再往上，就只剩下风`,icon:`peak`,x:-220,z:590,r:170}]},T0={name:`云上`,note:`回头看看，走过的地方`},E0={x:40,z:-60,half:1e3},ev={standin:7800,world:2400},tv=(e,t)=>e===`world`?K(.08,-.3,Math.cos(t/1200*Math.PI*2)):0,nv=1200,rv=e=>((e/nv*1440+720)%1440+1440)%1440,iv=e=>(e-720)/1440*nv,av=[[`清晨`,385],[`正午`,740],[`黄昏`,1055],[`夜晚`,1290]];function ov(e){let t=e/60;return t<4.5||t>=22.5?`深夜`:t<7?`清晨`:t<10.5?`上午`:t<14?`正午`:t<16.8?`午后`:t<18.3?`黄昏`:t<19.5?`入夜`:`夜晚`}var sv=class{constructor(){q(this,`sec`,0),q(this,`held`,!1),q(this,`goal`,null),q(this,`speed`,0),q(this,`pull`,0)}get minute(){return rv(this.sec)}get moving(){return this.goal!==null}get goalSec(){return this.goal??this.sec}set(e){this.sec=iv(e),this.goal=null,this.speed=0}to(e,t=!1){let n=iv(e)-this.sec;this.goal=this.sec+n-Math.round(n/nv)*nv,this.pull=t?16:2.6}step(e,t=!0){if(this.goal===null){t&&!this.held&&(this.sec+=e);return}let n=Math.max(1,Math.ceil(e*60)),r=e/n;for(let e=0;e<n;e++)this.speed+=(this.pull*this.pull*(this.goal-this.sec)-2*this.pull*this.speed)*r,this.sec+=this.speed*r;Math.abs(this.goal-this.sec)<.2&&Math.abs(this.speed)<.5&&(this.sec=this.goal,this.goal=null,this.speed=0)}},cv={quality:`auto`,resolution:0,fps:60,sensitivity:1,invertY:!1,leftHanded:!1,touchOpacity:.95,bank:.6,blur:.25,assist:!0,zoom:1,music:.6,ambience:.8,effects:.8,stats:!1},lv=`wild-horizon:settings:2`,uv=`wild-horizon:settings:1`,dv=`wild-horizon:tier:1`,fv=`wild-horizon:spot:1`,pv=`wild-horizon:held:1`,mv=()=>{try{return globalThis.localStorage??null}catch{return null}},hv=(e,t)=>{try{let n=JSON.parse(e?.getItem(t)??`{}`);return n&&typeof n==`object`?n:{}}catch{return{}}},gv=(e,t,n)=>{try{return e?.setItem(t,JSON.stringify(n)),e!==null}catch{return!1}};function _v(e){let t={...cv},n=(n,r,i)=>{let a=e[n];typeof a==`number`&&Number.isFinite(a)&&(t[n]=G(a,r,i))};n(`sensitivity`,.3,2.5),n(`touchOpacity`,.1,1),n(`bank`,0,1),n(`blur`,0,1),n(`zoom`,.6,2),n(`music`,0,1),n(`ambience`,0,1),n(`effects`,0,1);for(let n of[`invertY`,`leftHanded`,`assist`,`stats`])typeof e[n]==`boolean`&&(t[n]=e[n]);let r=e.quality;(r===`auto`||r===`low`||r===`balanced`||r===`high`)&&(t.quality=r);let i=e.resolution;(i===0||i===720||i===900||i===1080)&&(t.resolution=i);let a=e.fps;return(a===60||a===30||a===0)&&(t.fps=a),t}var vv=(e,t=mv())=>gv(t,lv,{...e,picked:!0}),yv=(e,t,n=mv(),r=Date.now())=>gv(n,dv,{...t,build:e,at:r}),bv=(e,t=mv())=>gv(t,fv,e),xv=(e,t=mv())=>gv(t,pv,{minute:e});function Sv(e=mv()){let t=hv(e,pv).minute;return typeof t==`number`&&t>=0&&t<1440?t:null}function Cv(e,t,n=mv()){let r=hv(n,fv);return r.world===e&&r.seed===t&&[r.x,r.z,r.yaw].every(e=>typeof e==`number`&&Number.isFinite(e))?r:null}var wv=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Tv=420,Ev=56,ey=class{constructor(e,t){q(this,`points`,void 0),q(this,`pos`,new ao(new Float32Array(Tv*3),3).setUsage(gt)),q(this,`dat`,new ao(new Float32Array(Tv*4),4).setUsage(gt)),q(this,`pool`,Array.from({length:Tv},()=>({life:0,max:1,v:new z,kind:0,spin:0}))),q(this,`next`,0),q(this,`alive`,0),q(this,`wake`,void 0),q(this,`wPos`,new ao(new Float32Array(336),3).setUsage(gt)),q(this,`wDat`,new ao(new Float32Array(448),4).setUsage(gt)),q(this,`trail`,[]),q(this,`travelled`,0),q(this,`blob`,void 0),q(this,`n`,new z),q(this,`t`,new z),q(this,`sprayDebt`,0),q(this,`petalDebt`,0),q(this,`flags`,void 0),q(this,`scene`,void 0),q(this,`skim`,0),q(this,`brush`,0),this.scene=e,this.flags=t;let n=new vo;n.setAttribute(`position`,this.pos),n.setAttribute(`dat`,this.dat),this.points=new ru(n,new ms({transparent:!0,depthWrite:!1,blending:1,uniforms:{px:{value:720}},vertexShader:`attribute vec4 dat; varying vec4 vD; uniform float px;
        void main(){ vD = dat; vec4 m = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*m;
          gl_PointSize = dat.x > 0. ? clamp(dat.y*px*projectionMatrix[1][1]*.5/max(-m.z,.1), 1.5, 64.) : 0.; if (dat.x <= 0.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:`varying vec4 vD;
        void main(){ vec2 p = gl_PointCoord*2.-1.; vec3 c; float a;
          if (vD.z < .5) { float r = dot(p,p); a = (1.-smoothstep(.1,1.,r))*.75; c = vec3(.82,.92,.97); }
          else { float s = sin(vD.w), k = cos(vD.w); p = mat2(k,-s,s,k)*p; p.y *= 1.1 + .9*abs(sin(vD.w*1.7)); p.x += p.y*p.y*.3;
            float r = dot(p*vec2(1.15,1.7),p*vec2(1.15,1.7)); a = 1.-smoothstep(.7,.95,r); c = mix(vec3(.86,.50,.60), vec3(.93,.86,.84), step(1.5,vD.z)); c *= .8+.3*p.x; }
          a *= smoothstep(0.,.25,vD.x); if (a < .01) discard; gl_FragColor = vec4(c, a); ${wv} }`})),this.points.frustumCulled=!1,this.points.renderOrder=5;let r=new vo;r.setAttribute(`position`,this.wPos),r.setAttribute(`dat`,this.wDat);let i=[];for(let e=0;e<55;e++){let t=e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}r.setIndex(i),this.wake=new rs(r,new ms({transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 dat; varying vec4 vD; void main(){ vD = dat; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 vD;
        float h(vec2 p){ p=fract(p*vec2(.1031,.103)); p+=dot(p,p.yx+33.3); return fract((p.x+p.y)*p.x); }
        float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        void main(){ float u = vD.x, age = vD.y; float au = abs(u);
          float edge = smoothstep(.55,.86,au)*(1.-smoothstep(.9,1.,au));
          float core = (1.-smoothstep(.0,.42,au))*exp(-age*1.7);
          vec2 q = vec2(u*(1.+age*1.6)*2.2, vD.z*.55);
          float f = n(q*2.1)*.6 + n(q*5.3)*.4;
          float foam = smoothstep(.36+age*.13, .82, f + edge*.32 + core*.5);
          float a = (edge*.75 + core + .10*(1.-au)) * foam * vD.w * exp(-age*.62) * smoothstep(0.,.05,age);
          if (a < .004) discard; gl_FragColor = vec4(vec3(.86,.94,.97), min(a,.85)); ${wv} }`})),this.wake.frustumCulled=!1,this.wake.renderOrder=4;let a=new vo;a.setAttribute(`position`,new ao(new Float32Array([-1,0,-1,1,0,-1,-1,0,1,1,0,1]),3)),a.setIndex([0,2,1,1,2,3]),this.blob=new rs(a,new ms({transparent:!0,depthWrite:!1,uniforms:{k:{value:0}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`varying vec2 v; void main(){ v = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform float k; void main(){ float a = 1.-smoothstep(.0,1.,length(v)); gl_FragColor = vec4(0.,0.,0., a*a*k); }`})),this.blob.renderOrder=3,t.blobShadow&&e.add(this.blob),t.wake&&e.add(this.wake),(t.spray||t.petals)&&e.add(this.points)}emit(e,t,n,r,i,a,o,s,c){let l=this.next;this.next=(l+1)%Tv;let u=this.pool[l];u.life<=0&&this.alive++,u.life=u.max=o,u.v.set(r,i,a),u.kind=c,u.spin=Math.random()*6,this.pos.setXYZ(l,e,t,n),this.dat.setXYZW(l,1,s,c,u.spin)}update(e,t,n,r){let i=t.speed,a=Math.hypot(t.vel.x,t.vel.z);this.points.material.uniforms.px.value=r;let o=t.mode===`air`;this.skim=o&&t.overWater?(1-K(.9,4.2,t.altitude))*K(4,14,a):0,this.brush=o&&!t.overWater?(1-K(1.6,5.5,t.altitude))*K(3,12,a):0;let s=a>.1?t.vel.x/a:0,c=a>.1?t.vel.z/a:-1,l=t.pos.y-t.altitude,u=()=>Math.random()-.5;if(this.flags.spray&&this.skim>.02)for(this.sprayDebt+=e*210*this.skim*G(i/22,.3,1.3);this.sprayDebt>=1;this.sprayDebt--){let n=Math.random()<.5?-1:1,r=Math.random()*a*e,o=1.2+Math.random()*3.2;this.emit(t.pos.x-s*r-c*n*.35+u()*.3,l+.05,t.pos.z-c*r+s*n*.35+u()*.3,t.vel.x*.32-c*n*o,1.6+Math.random()*3.6*(.5+i/42),t.vel.z*.32+s*n*o,.45+Math.random()*.55,.05+Math.random()*.13,0)}if(this.flags.petals&&this.brush>.05)for(this.petalDebt+=e*13*this.brush;this.petalDebt>=1;this.petalDebt--){let e=Math.random()<.5?-1:1;this.emit(t.pos.x+s*1.5-c*e*(.4+Math.random()),l+.4,t.pos.z+c*1.5+s*e*(.4+Math.random()),t.vel.x*(.35+Math.random()*.3)-c*e*2,2+Math.random()*2.5,t.vel.z*(.35+Math.random()*.3)+s*e*2,1.4+Math.random()*1.5,.05+Math.random()*.045,Math.random()<.6?1:2)}if(this.alive>0){for(let t=0;t<Tv;t++){let n=this.pool[t];if(n.life<=0)continue;if(n.life-=e,n.life<=0){this.alive--,this.dat.setX(t,0);continue}let r=n.kind===0,i=Math.exp(-e*(r?1.1:2.2));n.v.x*=i,n.v.z*=i,n.v.y=n.v.y*i-(r?9.8:1.5)*e,r||(n.spin+=e*7,n.v.x+=Math.sin(n.spin*1.3)*e*3,n.v.z+=Math.cos(n.spin)*e*3),this.pos.setXYZ(t,this.pos.getX(t)+n.v.x*e,this.pos.getY(t)+n.v.y*e,this.pos.getZ(t)+n.v.z*e),this.dat.setX(t,n.life/n.max),this.dat.setW(t,n.spin)}this.pos.needsUpdate=this.dat.needsUpdate=!0}this.points.visible=this.alive>0,this.flags.wake&&this.updateWake(e,t,a,s,c,l);let d=this.flags.blobShadow?1-K(.5,9,t.altitude):0;this.blob.visible=d>.01&&!t.overWater,this.blob.visible&&(n.normal(t.pos.x,t.pos.z,this.n),this.blob.position.set(t.pos.x,l+.03,t.pos.z),this.blob.up.set(0,1,0),this.t.set(0,1,0),this.blob.quaternion.setFromUnitVectors(this.t,this.n),this.blob.scale.setScalar(.42+.5*K(0,5,t.altitude)+(o?.25:0)),this.blob.material.uniforms.k.value=.6*d)}updateWake(e,t,n,r,i,a){for(let t of this.trail)t.age+=e;for(;this.trail.length&&this.trail[this.trail.length-1].age>4.2;)this.trail.pop();let o=this.trail[0],s=this.skim>.03;if((s||o&&o.power>0)&&(this.travelled+=n*e,(o?Math.hypot(t.pos.x-o.x,t.pos.z-o.z):1/0)>Math.max(.55,n*.075)&&(this.trail.unshift({x:t.pos.x,z:t.pos.z,y:a+.05,nx:-i,nz:r,age:0,power:s?this.skim:0,s:this.travelled}),this.trail.length>Ev&&this.trail.pop())),this.wake.visible=this.trail.length>1,this.wake.visible){for(let e=0;e<Ev;e++){let t=this.trail[Math.min(e,this.trail.length-1)],n=.35+t.age*2.1;for(let r of[-1,1]){let i=e*2+ +(r>0);this.wPos.setXYZ(i,t.x+t.nx*n*r,t.y,t.z+t.nz*n*r),this.wDat.setXYZW(i,r,t.age,t.s,e<this.trail.length?t.power:0)}}this.wPos.needsUpdate=this.wDat.needsUpdate=!0}}dispose(){this.scene.remove(this.blob,this.wake,this.points);for(let e of[this.blob,this.wake,this.points])e.geometry.dispose(),e.material.dispose()}},ty=class{constructor(){q(this,`lookX`,0),q(this,`lookY`,0),q(this,`wheel`,0),q(this,`keys`,new Set),q(this,`drag`,!1),q(this,`onKey`,()=>{})}bind(e,t){addEventListener(`keydown`,e=>{!t()||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName===`INPUT`||([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`F3`].includes(e.code)&&e.preventDefault(),e.repeat||this.onKey(e.code),this.keys.add(e.code))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),e.addEventListener(`mousedown`,()=>{this.drag=!0}),addEventListener(`mouseup`,()=>{this.drag=!1}),addEventListener(`mousemove`,e=>{this.drag&&t()&&(this.lookX+=e.movementX,this.lookY+=e.movementY)}),e.addEventListener(`wheel`,e=>{t()&&(e.preventDefault(),this.wheel+=Math.sign(e.deltaY))},{passive:!1})}release(){this.keys.clear(),this.drag=!1,this.lookX=this.lookY=this.wheel=0}apply(e){let t=(e,t)=>this.keys.has(e)||t&&this.keys.has(t)?1:0,n=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),r=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`);n&&(e.moveX=n),r&&(e.moveY=r),t(`ShiftLeft`,`ShiftRight`)&&(e.boost=!0),e.rise=t(`KeyE`)-t(`KeyQ`)}},ny=()=>({moveX:0,moveY:0,boost:!1,rise:0,lookX:0,lookY:0,toggleFly:!1,roll:!1,cruise:!1}),ry=.1,iy=1,ay=.86,oy=160,sy=class{constructor(){q(this,`stick`,{active:!1,ox:0,oy:0,x:0,y:0,full:!1}),q(this,`radius`,58),q(this,`stickOnLeft`,!0),q(this,`width`,800),q(this,`lookX`,0),q(this,`lookY`,0),q(this,`pinch`,1),q(this,`stickId`,null),q(this,`looks`,new Map),q(this,`spread`,0)}get lookFingers(){return this.looks.size}down(e,t,n){let r=t<this.width/2===this.stickOnLeft;r&&this.stickId===null?(this.stickId=e,Object.assign(this.stick,{active:!0,ox:t,oy:n,x:0,y:0,full:!1})):!r&&this.looks.size<2&&(this.looks.set(e,{x:t,y:n}),this.spread=this.currentSpread())}move(e,t,n){if(e===this.stickId){let e=this.stick,r=(t-e.ox)/this.radius,i=(n-e.oy)/this.radius,a=Math.hypot(r,i);a>1.35&&(e.ox+=r/a*(a-1.35)*this.radius,e.oy+=i/a*(a-1.35)*this.radius),e.full=a>(e.full?ay:iy)&&i<-.5*a,a>1&&(r/=a,i/=a);let o=Math.min(a,1)<ry?0:(Math.min(a,1)-ry)/.9/Math.max(Math.min(a,1),1e-6);e.x=G(r*o,-1,1),e.y=G(-i*o,-1,1);return}let r=this.looks.get(e);if(!r)return;let i=t-r.x,a=n-r.y;if(r.x=t,r.y=n,this.looks.size===1)Math.hypot(i,a)<oy&&(this.lookX+=i,this.lookY+=a);else{let e=this.currentSpread();this.spread>24&&e>24&&(this.pinch*=this.spread/e),this.spread=e}}up(e){e===this.stickId&&this.releaseStick(),this.looks.delete(e)&&(this.spread=this.currentSpread())}cancelAll(){this.releaseStick(),this.looks.clear(),this.lookX=this.lookY=0,this.pinch=1}consumeLook(){let e={x:this.lookX,y:this.lookY,pinch:this.pinch};return this.lookX=this.lookY=0,this.pinch=1,e}releaseStick(){this.stickId=null,Object.assign(this.stick,{active:!1,x:0,y:0,full:!1})}currentSpread(){let[e,t]=[...this.looks.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0}},cy=[{segment:`贴地穿花`,x:0,z:-19,agl:1,v:8},{segment:`贴地穿花`,x:38,z:-58,agl:1,v:12},{segment:`急转越坡`,x:-26,z:-84,agl:1,v:13},{segment:`急转越坡`,x:0,z:-118,agl:1.5,v:15},{segment:`越坡见海`,x:2,z:-193,alt:41,v:14},{segment:`越坡见海`,x:0,z:-250,alt:5.5,v:14},{segment:`掠过浅海`,x:0,z:-300,alt:.22,v:13},{segment:`掠过浅海`,x:3,z:-349,alt:.22,v:13},{segment:`掠过浅海`,x:10,z:-480,alt:.22,v:31},{segment:`穿云回望`,x:0,z:-666,alt:232,v:25},{segment:`穿云回望`,x:80,z:-830,alt:350,v:22},{segment:`穿云回望`,x:2,z:-640,alt:350,v:17},{segment:`返航`,x:110,z:-160,alt:160,v:30},{segment:`返航`,x:80,z:130,alt:75,v:22},{segment:`返航`,x:0,z:66,agl:4,v:10}];function ly(e,t,n,r){if(e===`world`)return cy;let i=-1,a=0,o=-1/0;for(let e=0;e<=7e3;e+=20){let s=t.at(n,r-e);if(s.water!==null){i=e;break}s.ground>o&&(o=s.ground,a=e)}let s=(e,t,i,a,o)=>({segment:e,x:n+t,z:r-i,v:a,...o});if(i<0)return[s(`贴地穿花`,200,500,18,{agl:2}),s(`贴地穿花`,-200,1100,24,{agl:2}),s(`高空回望`,700,900,22,{alt:o+700}),s(`返航`,0,60,14,{agl:4})];let c=Math.min(190,i*.13),l=Math.max(a,i*.8);return[s(`贴地穿花`,0,l*.1,9,{agl:2}),s(`贴地穿花`,c,l*.3,18,{agl:2}),s(`贴地穿花`,-c,l*.52,25,{agl:2}),s(`急转越坡`,c,l*.74,30,{agl:2}),s(`急转越坡`,-c*.5,l*.92,30,{agl:2}),s(`急转越坡`,0,i+40,28,{agl:3}),s(`悬崖俯冲`,40,i+330,32,{alt:.7}),s(`贴海掠水`,200,i+900,33,{alt:.7}),s(`贴海掠水`,620,i+700,24,{alt:.7}),s(`穿云回望`,900,i+200,24,{alt:420}),s(`穿云回望`,500,l*.6,25,{alt:1e3}),s(`穿云回望`,-300,l*.2,22,{alt:820}),s(`返航`,-350,-350,24,{alt:o+90}),s(`返航`,0,-160,14,{agl:6})]}var uy=class{constructor(e){q(this,`lap`,0),q(this,`i`,0),q(this,`route`,void 0),this.route=e}get segment(){return this.route[this.i].segment}update(e,t,n){if(t.mode===`ground`){n.toggleFly=!0;return}t.cruiseSpeed>0&&(t.cruiseSpeed=0),t.landing&&=!1;let r=this.route[this.i],i=r.x-t.pos.x,a=r.z-t.pos.z,o=Math.hypot(i,a);o<Math.max(14,t.speed*.6)&&(this.i=(this.i+1)%this.route.length,this.i===0&&this.lap++,r=this.route[this.i],i=r.x-t.pos.x,a=r.z-t.pos.z,o=Math.hypot(i,a));let s=r1(Math.atan2(-i,-a)-t.yaw),c=G(s*2.4,-1.5,1.5),l;if(r.agl!==void 0){let e=t.altitude-r.agl;l=e>11?-G(e/Math.max(o*.7,60),.12,.6):0}else l=G(Math.atan2(r.alt-t.pos.y,Math.max(o*.85,20)),-.85,.85),r.alt<2&&t.altitude<2.2&&(l=0);let u=G((l-t.pitch)*2.6,-1.1,1.1);n.lookX=-c*e,n.lookY=u*e,n.moveX=0;let d=Math.min(r.v,32)*(Math.abs(s)>1.2?.55:1);d>15?(n.moveY=1,n.boost=t.speed<d):(n.moveY=(d/15)**(1/1.35),n.boost=!1)}};function dy(e,t=0,n=e.length){let r=n-t;if(r<=0)return null;let i=new Float32Array(r),a=0,o=0,s=0;for(let n=0;n<r;n++){let r=e[t+n];i[n]=r,a+=r,r>17.67&&o++,r>33.5&&s++}i.sort();let c=Math.max(1,Math.ceil(r*.01)),l=0;for(let e=r-c;e<r;e++)l+=i[e];let u=(e,t=2)=>Number(e.toFixed(t));return{frames:r,seconds:u(a/1e3),avgFps:u(r*1e3/a),low1Fps:u(c*1e3/l),p99Ms:u(i[Math.ceil(r*.99)-1]),maxMs:u(i[r-1]),over16:u(o/r,4),over33:u(s/r,4)}}var fy=144e3,py=class{constructor(){q(this,`ms`,new Float32Array(1024)),q(this,`seg`,new Uint8Array(1024)),q(this,`n`,0),q(this,`total`,0),q(this,`names`,[]),q(this,`hitches`,[]),q(this,`resMin`,1/0),q(this,`resMax`,0),q(this,`memPeak`,0),q(this,`recording`,!1)}start(){this.n=0,this.total=0,this.names.length=0,this.hitches.length=0,this.resMin=1/0,this.resMax=0,this.memPeak=0,this.recording=!0}stop(){this.recording=!1}get seconds(){return this.total/1e3}push(e,t,n,r,i){if(!this.recording||this.n>=fy)return;if(this.n===this.ms.length){let e=new Float32Array(this.n*2);e.set(this.ms),this.ms=e;let t=new Uint8Array(this.n*2);t.set(this.seg),this.seg=t}let a=this.names.indexOf(t);if(a<0&&(a=this.names.push(t)-1),this.ms[this.n]=e,this.seg[this.n++]=a,this.total+=e,this.resMin=Math.min(this.resMin,n),this.resMax=Math.max(this.resMax,n),e>34&&this.hitches.length<400&&this.hitches.push({t:Number(this.seconds.toFixed(1)),ms:Number(e.toFixed(1)),segment:t,x:Math.round(r.x),y:Math.round(r.y),z:Math.round(r.z),lap:i}),this.n%120==0){let e=performance.memory;e&&(this.memPeak=Math.max(this.memPeak,e.usedJSHeapSize))}}report(){let e=this.ms.subarray(0,this.n),t={};this.names.forEach((e,n)=>{let r=[];for(let e=0;e<this.n;e++)this.seg[e]===n&&r.push(this.ms[e]);t[e]=dy(r)});let n=18e4,r=0;for(let e=0;r<this.n&&e<n;r++)e+=this.ms[r];let i=this.n;for(let e=0;i>0&&e<n;i--)e+=this.ms[i-1];return{total:dy(e),first3min:dy(e,0,r),last3min:dy(e,i,this.n),bySegment:t,internalShortSide:{min:this.n?this.resMin:null,max:this.n?this.resMax:null},jsHeapPeakMB:this.memPeak?Math.round(this.memPeak/1048576):`此浏览器不提供`,hitches:this.hitches}}},my={low:{min:600,start:720,max:1080},balanced:{min:680,start:900,max:1080},high:{min:720,start:960,max:1080}},hy=class{constructor(e,t,n,r=0){q(this,`short`,void 0),q(this,`stuck`,!1),q(this,`easy`,!1),q(this,`strikes`,0),q(this,`late`,0),q(this,`count`,0),q(this,`span`,0),q(this,`long`,!1),q(this,`good`,0),q(this,`uneasy`,0),q(this,`rest`,0),q(this,`cool`,0),q(this,`ceiling`,1/0),q(this,`ceilingAge`,0),q(this,`hold`,4e4),q(this,`stable`,0),q(this,`min`,void 0),q(this,`max`,void 0),q(this,`budget`,void 0);let i=my[e];this.max=Math.min(i.max,t),this.min=Math.min(i.min,this.max),this.short=G(r||i.start,this.min,this.max),this.budget=1e3/n}push(e){let t=e>250&&!this.long;if(this.long=e>250,t)return!1;if(this.ceilingAge+=e,this.ceilingAge>this.hold&&(this.ceiling=1/0),this.cool>0)return this.cool-=e,!1;if(this.count++,this.span+=e,e>this.budget*1.3&&this.late++,this.count<60&&!(this.count>=10&&this.span>2e3))return!1;let n=this.late/this.count;if(this.count=this.late=this.span=0,n>.18){this.good=this.rest=0;let e=n>.35;if(this.short<=this.min)return this.strikes+=e?1:.34,this.stuck=this.strikes>=4,!1;if(!e&&++this.uneasy<3)return!1;this.uneasy=0,this.stable>0&&e&&(this.hold=Math.min(this.hold*2,3e5)),this.ceiling=this.short,this.ceilingAge=e?0:this.hold*.6;let t=this.stable>0&&this.stable<this.short?this.stable:this.short*(e?.84:.93);return this.stable=0,this.set(t)}if(n>.12)return!1;if(this.strikes=this.uneasy=0,this.good++,this.short>=this.max)return this.easy=++this.rest>=40,!1;if(this.good<4)return!1;this.good=0,this.stable=this.short;let r=this.snap(this.short*1.07);return r<this.ceiling&&this.set(r)}snap(e){return G(Math.round(e/8)*8,this.min,this.max)}set(e){let t=this.snap(e);return t!==this.short&&(this.short=t,this.cool=500,!0)}},gy=`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,_y=`
varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float first;
void main(){
  vec3 c = texture2D(tMap, vUv + px*vec2(-1.,-1.)).rgb + texture2D(tMap, vUv + px*vec2(1.,-1.)).rgb
         + texture2D(tMap, vUv + px*vec2(-1.,1.)).rgb + texture2D(tMap, vUv + px*vec2(1.,1.)).rgb;
  c *= .25;
  if (first > .5) {
    c = min(c, vec3(12.));
    float l = max(c.r, max(c.g, c.b));
    float k = clamp(l - .85, 0., 1.4); k = k*k/(4.*.7);
    c *= max(k, l - 1.55) / max(l, 1e-4);
  }
  gl_FragColor = vec4(c, 1.);
}`,vy=`
varying vec2 vUv; uniform sampler2D tMap; uniform sampler2D tBase; uniform vec2 px;
void main(){
  vec3 c = texture2D(tMap, vUv).rgb * .25;
  c += (texture2D(tMap, vUv+px*vec2(1.,0.)).rgb + texture2D(tMap, vUv-px*vec2(1.,0.)).rgb
      + texture2D(tMap, vUv+px*vec2(0.,1.)).rgb + texture2D(tMap, vUv-px*vec2(0.,1.)).rgb) * .125;
  c += (texture2D(tMap, vUv+px).rgb + texture2D(tMap, vUv-px).rgb
      + texture2D(tMap, vUv+px*vec2(1.,-1.)).rgb + texture2D(tMap, vUv+px*vec2(-1.,1.)).rgb) * .0625;
  gl_FragColor = vec4(c + texture2D(tBase, vUv).rgb, 1.);
}`,yy=`
varying vec2 vUv; uniform sampler2D tScene;
#ifdef BLOOM
uniform sampler2D tBloom;
#endif
#ifdef BLUR
uniform highp sampler2D tDepth; uniform mat4 toPrev; uniform float shutter; uniform float hero; uniform vec2 clip;
#endif
uniform float seed; uniform float exposure;
void main(){
  vec3 c = texture2D(tScene, vUv).rgb;
#ifdef BLUR
  float d = min(texture2D(tDepth, vUv).r, .9999999);
  float dist = clip.x*clip.y / (clip.y - d*(clip.y-clip.x));
  vec4 p = toPrev * vec4(vUv*2.-1., d*2.-1., 1.);
  vec2 v = (vUv - (p.xy/p.w*.5+.5)) * shutter;
  // 角色附近保持清晰，只有被掠过的环境产生拖影。
  v *= smoothstep(hero, hero + 5., dist);
  float len = length(v);
  if (len > .0008) {
    v *= min(1., .02/len);
    float j = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715)))) - .5;
    float w = 1.;
    for (int i = 0; i < 6; i++) {
      vec2 q = vUv + v*((float(i)+.5+j)/6. - .5);
      float dq = min(texture2D(tDepth, q).r, .9999999);
      float sq = clip.x*clip.y / (clip.y - dq*(clip.y-clip.x));
      float k = smoothstep(hero, hero + 3., sq);
      c += texture2D(tScene, q).rgb*k; w += k;
    }
    c /= w;
  }
#endif
#ifdef BLOOM
  c += texture2D(tBloom, vUv).rgb * .07;
#endif
  vec2 q = vUv - .5; c *= 1. - dot(q,q)*.22;
  // 统一调色：中灰处略提反差，暗部偏冷、亮部偏暖，幅度都很小。
  float l = dot(c, vec3(.2126,.7152,.0722));
  c *= pow(max(l, 1e-4)/.2, .07);
  c *= mix(vec3(.965,1.,1.045), vec3(1.018,1.,.975), smoothstep(.02,.7,l));
  // 与 three 内置的 ACES 曲线一致；写在这里，是因为画到离屏目标时内置的色调映射不会生效。
  c *= exposure / .6;
  c = mat3(.59719,.07600,.02840, .35458,.90834,.13383, .04823,.01566,.83777) * c;
  c = (c*(c+.0245786) - .000090537) / (c*(.983729*c+.4329510) + .238081);
  c = clamp(mat3(1.60475,-.10208,-.00327, -.53108,1.10813,-.07276, -.07367,-.00605,1.07602) * c, 0., 1.);
  gl_FragColor = vec4(mix(c*12.92, 1.055*pow(c, vec3(.41666)) - .055, step(.0031308, c)), 1.);
  // 抖动，消除天空渐变色带。
  float n = fract(52.9829189*fract(dot(gl_FragCoord.xy + seed, vec2(.06711056,.00583715)))) - .5;
  gl_FragColor.rgb += n/255.;
}`,by=`
varying vec2 vUv; uniform sampler2D tMap; uniform sampler2D tPast; uniform highp sampler2D tDepth;
uniform vec2 size; uniform vec2 full; uniform vec2 jitter; uniform float fresh; uniform float seed;
uniform mat4 toRel; uniform mat4 pastVP; uniform vec3 moved; uniform vec3 hero; uniform vec3 heroStep;
vec3 enc(vec3 c){ return vec3(dot(c, vec3(.25,.5,.25)), .5*(c.r-c.b), dot(c, vec3(-.25,.5,-.25))); }
vec3 dec(vec3 c){ float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }
void main(){
  vec2 pos = vUv*size, at = pos + jitter; ivec2 base = ivec2(floor(at)), hi = ivec2(size) - 1;
  float ratio = full.y/size.y, tight = 1.5*ratio*ratio;
  vec3 now = vec3(0.), soft = vec3(0.), m1 = vec3(0.), m2 = vec3(0.);
  float wn = 0., ws = 0., wm = 0., best = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 t = base + ivec2(x, y);
    vec3 c = enc(texelFetch(tMap, clamp(t, ivec2(0), hi), 0).rgb);
    vec2 o = vec2(t) + .5 - at; float r = dot(o, o);
    float w = exp(-tight*r), v = exp(-2.9*r), g = max(0., 1. - r*.34);
    now += c*w; wn += w; soft += c*v; ws += v; best = max(best, w);
    // 邻域范围按距离平滑加权。若按整格取，对不上的地方会露出内部像素的方块。
    m1 += c*g; m2 += c*c*g; wm += g;
  }
  soft /= ws; now = wn > .02 ? now/wn : soft; m1 /= wm; m2 = sqrt(max(m2/wm - m1*m1, 0.));
  // 取邻近最靠前的深度，物体边缘跟着物体走。
  float d = 1.; ivec2 b = clamp(base, ivec2(1), hi - 1);
  d = min(d, texelFetch(tDepth, b, 0).r);
  d = min(d, texelFetch(tDepth, b+ivec2(1,1), 0).r); d = min(d, texelFetch(tDepth, b+ivec2(-1,1), 0).r);
  d = min(d, texelFetch(tDepth, b+ivec2(1,-1), 0).r); d = min(d, texelFetch(tDepth, b+ivec2(-1,-1), 0).r);
  vec4 rel = toRel * vec4(vUv*2.-1., min(d, .9999999)*2.-1., 1.); rel.xyz /= rel.w;
  // 旅行者几乎停在画面上不动，按旅行者自己的位移找回旧位置。
  float own = 1. - smoothstep(1.5, 2., length(rel.xyz - hero));
  vec4 q = pastVP * vec4(rel.xyz + moved - heroStep*own, 1.);
  vec2 uv = q.xy/q.w*.5 + .5;
  float lost = max(fresh, step(.5, max(abs(uv.x-.5), abs(uv.y-.5))));
  // 双三次取旧画面，反复取样也不会越叠越糊。
  vec2 s = uv*full, c0 = floor(s - .5) + .5, f = s - c0;
  vec2 w0 = f*(-.5+f*(1.-.5*f)), w1 = 1.+f*f*(-2.5+1.5*f), w2 = f*(.5+f*(2.-1.5*f)), w3 = f*f*(-.5+.5*f), w12 = w1+w2;
  vec2 p0 = (c0-1.)/full, p12 = (c0+w2/w12)/full, p3 = (c0+2.)/full;
  vec3 past = texture2D(tPast, vec2(p12.x,p0.y)).rgb*w12.x*w0.y + texture2D(tPast, vec2(p0.x,p12.y)).rgb*w0.x*w12.y
    + texture2D(tPast, p12).rgb*w12.x*w12.y + texture2D(tPast, vec2(p3.x,p12.y)).rgb*w3.x*w12.y + texture2D(tPast, vec2(p12.x,p3.y)).rgb*w12.x*w3.y;
  past = enc(max(past/(w12.x*w0.y + w0.x*w12.y + w12.x*w12.y + w3.x*w12.y + w12.x*w3.y), 0.));
  // 只留下当前邻域说得通的部分。
  float speed = length((uv - vUv)*full);
  vec3 mid = m1, ext = m2*mix(1.4, 1.05, clamp(speed*.05, 0., 1.)) + .004;
  vec3 v = past - mid, u = abs(v/ext); float over = max(u.x, max(u.y, u.z));
  if (over > 1.) past = mid + v/over;
  float take = (.035 + .10*best) * mix(1., 1.5, clamp(speed*.04, 0., 1.));
  // 亮度跳动大的细碎处放慢更新，压住闪烁。
  take *= 1. - .45*clamp(abs(now.x - past.x)/max(max(now.x, past.x), .12), 0., 1.);
  // 旧画面几乎对不上时（飘动的披巾、刚露出的地方），改用柔和重建，免得露出内部像素的台阶。
  float torn = clamp((over - 1.15)*.45, 0., .85);
  vec3 c = dec(mix(mix(past, now, take), soft, max(lost, torn)));
  float n = fract(52.9829189*fract(dot(gl_FragCoord.xy + seed, vec2(.06711056,.00583715)))) - .5;
  gl_FragColor = vec4(c + n/255., 1.);
}`,xy=`
varying vec2 vUv; uniform sampler2D tMap; uniform float sharp;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), hi = textureSize(tMap, 0) - 1;
  #define T(x,y) texelFetch(tMap, clamp(p+ivec2(x,y), ivec2(0), hi), 0).rgb
  vec3 b=T(0,-1), d=T(-1,0), e=T(0,0), f=T(1,0), h=T(0,1);
  vec3 mn = min(min(b,d),min(f,h)), mx = max(max(b,d),max(f,h));
  vec3 a = mn/max(4.*mx, vec3(1e-4)), z = (1.-mx)/min(4.*mn-4., vec3(-1e-4)), l = max(-a, z);
  float k = max(-.1875, min(max(l.r, max(l.g, l.b)), 0.))*sharp;
  gl_FragColor = vec4(clamp((k*(b+d+f+h)+e)/(4.*k+1.), 0., 1.), 1.);
}`,Sy=Array.from({length:24},(e,t)=>{let n=e=>{let n=1,r=0;for(let i=t+1;i;i=Math.floor(i/e))n/=e,r+=i%e*n;return r-.5};return[n(2),n(3)]}),Cy=4,wy=class{constructor(e){q(this,`renderer`,void 0),q(this,`scene`,new rc),q(this,`camera`,new ys(58,16/9,.2,13500)),q(this,`size`,new R(1,1)),q(this,`blur`,.25),q(this,`heroDistance`,12),q(this,`quality`,`low`),q(this,`target`,null),q(this,`hdr`,void 0),q(this,`fsScene`,new rc),q(this,`fsCam`,new hs),q(this,`quad`,void 0),q(this,`composite`,null),q(this,`down`,void 0),q(this,`up`,void 0),q(this,`resolve`,void 0),q(this,`present`,void 0),q(this,`flat`,null),q(this,`past`,[]),q(this,`hero`,new z(0,-1e6,0)),q(this,`prevHero`,new z),q(this,`output`,new R(1,1)),q(this,`mips`,[]),q(this,`prevVP`,new V),q(this,`prevPos`,new z),q(this,`m2`,new V),q(this,`rel`,new V),q(this,`hasPrev`,!1),q(this,`frame`,0),this.renderer=new e1({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`});let t=this.renderer;t.setPixelRatio(1),t.outputColorSpace=ut,t.toneMapping=4,t.toneMappingExposure=1,t.shadowMap.type=1,t.info.autoReset=!1;let n=t.getContext();this.hdr=!!(n.getExtension(`EXT_color_buffer_float`)||n.getExtension(`EXT_color_buffer_half_float`));let r=(e,t)=>new ms({vertexShader:gy,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1});this.down=r(_y,{tMap:{value:null},px:{value:new R},first:{value:0}}),this.up=r(vy,{tMap:{value:null},tBase:{value:null},px:{value:new R}}),this.resolve=r(by,{tMap:{value:null},tPast:{value:null},tDepth:{value:null},size:{value:new R},full:{value:new R},jitter:{value:new R},fresh:{value:1},seed:{value:0},toRel:{value:new V},pastVP:{value:new V},moved:{value:new z},hero:{value:new z},heroStep:{value:new z}}),this.present=r(xy,{tMap:{value:null},sharp:{value:.7}});let i=new vo;i.setAttribute(`position`,new ao(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new rs(i,this.down),this.quad.frustumCulled=!1,this.fsScene.add(this.quad)}get maxSamples(){return 2}configure(e,t,n,r,a=0){let o=r>.01&&e!==`low`,c=this.target&&this.quality===e&&this.composite?.defines.BLUR===(o?1:void 0);this.blur=r,this.quality=e,this.renderer.shadowMap.enabled=!0;let l=Math.max(16,Math.round(t)),u=Math.max(16,Math.round(n));this.size.set(l,u);let d=this.hdr?Math.min(1.65,Math.max(1,a/Math.min(l,u))):1,f=d>1.06;if(this.output.set(f?Math.round(l*d):l,f?Math.round(u*d):u),this.renderer.setSize(this.output.x,this.output.y,!1),this.hdr){if(this.flat?this.flat.setSize(l,u):this.flat=new er(l,u,{depthBuffer:!1,minFilter:i,magFilter:i}),this.past.length)for(let e of this.past)e.setSize(this.output.x,this.output.y);else this.past=[0,1].map(()=>new er(this.output.x,this.output.y,{depthBuffer:!1,minFilter:s,magFilter:s}))}if(this.camera.aspect=l/u,this.camera.updateProjectionMatrix(),this.hasPrev=!1,!this.hdr)return;if(c){this.target.setSize(l,u),this.resizeMips();return}this.freeTargets(),this.target=new er(l,u,{type:_,samples:this.maxSamples,minFilter:s,magFilter:s,depthTexture:new au(l,u,h),resolveDepthBuffer:!0});let p={};if(e!==`low`&&(p.BLOOM=1),o&&(p.BLUR=1),this.composite?.dispose(),this.composite=new ms({vertexShader:gy,fragmentShader:yy,defines:p,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tScene:{value:null},tBloom:{value:null},tDepth:{value:null},toPrev:{value:new V},shutter:{value:0},hero:{value:12},clip:{value:new R},seed:{value:0},exposure:{value:1}}}),p.BLOOM){for(let e=0;e<Cy;e++)this.mips.push({d:this.mip(),u:this.mip()});this.resizeMips()}}mip(){return new er(4,4,{type:_,depthBuffer:!1,minFilter:s,magFilter:s})}resizeMips(){this.mips.forEach((e,t)=>{let n=2**(t+2),r=Math.max(2,Math.round(this.size.x/n)),i=Math.max(2,Math.round(this.size.y/n));e.d.setSize(r,i),e.u.setSize(r,i)})}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.fsScene,this.fsCam)}render(e){let t=this.renderer;if(t.info.reset(),!this.target||!this.composite){t.setRenderTarget(null),t.render(this.scene,this.camera);return}let n=this.camera,r=Sy[this.frame%Sy.length],i=n.projectionMatrix.elements,a=[i[8],i[9]];i[8]=a[0]-2*r[0]/this.size.x,i[9]=a[1]-2*r[1]/this.size.y,t.setRenderTarget(this.target),t.render(this.scene,n),i[8]=a[0],i[9]=a[1];let o=this.composite.uniforms;if(this.mips.length){let e=this.target.texture;this.mips.forEach((t,n)=>{let r=this.down.uniforms;r.tMap.value=e,r.first.value=+(n===0);let i=n===0?1:.5;r.px.value.set(i/(t.d.width*2),i/(t.d.height*2)),this.pass(this.down,t.d),e=t.d.texture});let t=this.mips[3].d;for(let e=2;e>=0;e--){let n=this.up.uniforms;n.tMap.value=t.texture,n.tBase.value=this.mips[e].d.texture,n.px.value.set(1/t.width,1/t.height),this.pass(this.up,this.mips[e].u),t=this.mips[e].u}o.tBloom.value=t.texture}this.rel.copy(n.matrixWorld).setPosition(0,0,0).multiply(n.projectionMatrixInverse);let s=this.resolve.uniforms;s.moved.value.subVectors(n.position,this.prevPos),this.composite.defines.BLUR&&(this.m2.makeTranslation(s.moved.value.x,s.moved.value.y,s.moved.value.z),o.toPrev.value.copy(this.prevVP).multiply(this.m2).multiply(this.rel),o.shutter.value=this.hasPrev&&e>0?this.blur*Math.min(1.5,1/60/e):0,o.hero.value=this.heroDistance+2.5,o.clip.value.set(n.near,n.far),o.tDepth.value=this.target.depthTexture),o.tScene.value=this.target.texture,o.seed.value=this.frame%64*5.588238,o.exposure.value=t.toneMappingExposure,this.pass(this.composite,this.flat);let[c,l]=this.past;s.tMap.value=this.flat.texture,s.tPast.value=l.texture,s.tDepth.value=this.target.depthTexture,s.size.value.copy(this.size),s.full.value.copy(this.output),s.jitter.value.set(r[0],r[1]),s.fresh.value=+!this.hasPrev,s.seed.value=this.frame*7%64*5.588238,s.toRel.value.copy(this.rel),s.pastVP.value.copy(this.prevVP),s.hero.value.subVectors(this.hero,n.position),s.heroStep.value.subVectors(this.hero,this.prevHero),this.pass(this.resolve,c),this.past.reverse(),this.present.uniforms.tMap.value=c.texture,this.pass(this.present,null),this.prevVP.copy(n.matrixWorldInverse).setPosition(0,0,0).premultiply(n.projectionMatrix),this.prevPos.copy(n.position),this.prevHero.copy(this.hero),this.hasPrev=!0,this.frame++}prime(){let e=[];this.scene.traverse(t=>{e.push([t,t.visible,t.frustumCulled]),t.visible=!0,t.frustumCulled=!1}),this.render(0);for(let[t,n,r]of e)t.visible=n,t.frustumCulled=r}settle(e=24){for(let t=0;t<e;t++)this.render(0)}freeTargets(){this.target?.depthTexture?.dispose(),this.target?.dispose(),this.target=null;for(let e of this.mips)e.d.dispose(),e.u.dispose();this.mips=[]}},Ty=class e{constructor(t,n){q(this,`h`,new Float32Array(e.GRID*e.GRID)),q(this,`row`,0),q(this,`out`,0),q(this,`img`,null),q(this,`canvas`,document.createElement(`canvas`)),q(this,`sample`,void 0),q(this,`ext`,void 0),this.sample=t,this.ext=n,this.canvas.width=this.canvas.height=e.SIZE}get done(){return this.out>=e.SIZE}work(t){let n=performance.now()+t,{GRID:r,SIZE:i}=e,{x:a,z:o,half:s}=this.ext;for(;!this.done&&performance.now()<n;)if(this.row<r){let e=o-s+this.row/(r-1)*2*s;for(let t=0;t<r;t++){let n=this.sample(a-s+t/(r-1)*2*s,e);this.h[this.row*r+t]=n.water===null?Math.max(.05,n.ground):Math.min(-.05,n.ground-n.water)}this.row++}else this.img??=new ImageData(i,i),this.paint(this.out++);return this.done&&this.img&&(this.canvas.getContext(`2d`).putImageData(this.img,0,0),this.img=null),this.done}at(t,n){let r=e.GRID,i=G(t,0,r-1.001),a=G(n,0,r-1.001),o=i|0,s=a|0,c=i-o,l=a-s,u=s*r+o,d=this.h,f=c*c*(3-2*c)*.5+c*.5,p=l*l*(3-2*l)*.5+l*.5;return(d[u]*(1-f)+d[u+1]*f)*(1-p)+(d[u+r]*(1-f)+d[u+r+1]*f)*p}paint(t){let{GRID:n,SIZE:r}=e,i=this.img.data,a=2*this.ext.half/n,o=.7;for(let e=0;e<r;e++){let s=e/r*n,c=t/r*n,l=this.at(s,c),u=(this.at(s+o,c)-this.at(s-o,c))/(2*o*a),d=(this.at(s,c+o)-this.at(s,c-o))/(2*o*a),f=Math.max(1e-4,Math.hypot(u,d)*(2*this.ext.half/r)),p=(e,t)=>{let n=Math.abs((l/e%1+1.5)%1-.5)*e;return 1-K(t*.4,t,n/f)},m,h,g,_=Math.sin(e*12.9898+t*78.233)*43758.5453%1*3;if(l>0){let e=G(.52+(u*.75+d*.75)*1.5,.06,1.25),t=K(0,150,l);m=(40+66*t)*e,h=(54+46*t)*e,g=(50+24*t)*e;let n=Math.max(p(10,1.15)*.2,p(50,1.5)*.55)*K(1,5,l);m+=(222-m)*n,h+=(188-h)*n,g+=(136-g)*n}else{let e=1-Math.exp(l/9);m=30-20*e,h=74-48*e,g=82-46*e;let t=p(6,1.1)*.13;m+=(150-m)*t,h+=(200-h)*t,g+=(205-g)*t}let v=1-K(.5,1.7,Math.abs(l)/f);m+=(240-m)*v*.85,h+=(214-h)*v*.85,g+=(166-g)*v*.85;let y=(t*r+e)*4;i[y]=m+_,i[y+1]=h+_,i[y+2]=g+_,i[y+3]=255}}};q(Ty,`GRID`,256),q(Ty,`SIZE`,768);var Ey={rise:`M25.01 36.28L24.85 36.35L24.67 36.32L24.52 36.21L24.45 36.05L24.81 33.93L25.31 32.15L25.9 30.52L26.55 29.03L27.26 27.67L28.03 26.45L28.84 25.35L29.69 24.37L30.58 23.52L31.49 22.78L32.42 22.16L33.37 21.65L34.32 21.25L35.26 20.95L36.2 20.74L37.12 20.63L38.01 20.6L39.72 20.76L40.52 20.93L42.03 21.41L42.72 21.7L44 22.4L44.65 22.87L44.7 22.96L44.63 23.15L44.54 23.2L42.37 23.04L40.99 23L39.61 23.07L38.93 23.16L37.59 23.46L36.27 23.94L34.95 24.62L34.28 25.06L32.89 26.14L32.17 26.81L30.64 28.44L29.84 29.41L28.12 31.71L25.12 36.13ZM25.04 37.86L24.88 37.94L24.7 37.93L24.54 37.84L24.46 37.68L24.67 35.6L25.03 33.89L25.46 32.34L25.95 30.94L26.51 29.7L27.11 28.59L27.75 27.62L28.43 26.78L29.14 26.06L29.89 25.47L30.65 25L31.43 24.64L32.21 24.4L32.99 24.27L33.75 24.23L34.48 24.28L35.18 24.4L36.48 24.82L37.09 25.09L38.2 25.72L39.66 26.77L40.17 27.21L40.18 27.41L40.01 27.52L36.54 26.71L34.9 26.53L33.89 26.61L33.41 26.72L32.48 27.08L32.01 27.35L31.03 28.13L30.5 28.66L29.38 30.06L28.78 30.96L27.48 33.19L25.13 37.7ZM25.06 39.43L24.91 39.53L24.73 39.54L24.57 39.46L24.47 39.31L24.46 39.13L24.52 37.28L24.71 35.62L24.97 34.14L25.28 32.83L25.64 31.68L26.04 30.68L26.48 29.83L26.95 29.1L27.46 28.49L28 28.01L28.59 27.64L29.2 27.41L29.81 27.3L30.41 27.32L30.97 27.43L31.49 27.63L32.42 28.18L33.22 28.87L33.93 29.61L35.12 31L35.2 31.18L35.16 31.28L34.98 31.36L34.48 31.16L32 29.74L30.88 29.29L30.57 29.24L30.05 29.26L29.59 29.46L29.34 29.66L28.73 30.37L28.39 30.92L27.63 32.46L26.78 34.64L25.14 39.27ZM23.55 36.05L23.48 36.21L23.33 36.32L23.15 36.35L22.99 36.28L19 30.5L18.16 29.41L16.58 27.57L15.11 26.14L14.41 25.56L13.05 24.62L12.39 24.25L11.07 23.68L10.41 23.46L9.07 23.16L8.39 23.07L7.01 23L5.63 23.04L3.46 23.2L3.31 23.07L3.35 22.87L4 22.4L5.28 21.7L5.97 21.41L7.48 20.93L9.12 20.65L9.99 20.6L10.88 20.63L11.8 20.74L12.74 20.95L13.68 21.25L14.63 21.65L15.58 22.16L16.51 22.78L17.42 23.52L18.31 24.37L19.16 25.35L19.97 26.45L20.74 27.67L21.45 29.03L22.1 30.52L22.69 32.15L23.19 33.93L23.52 35.87ZM23.54 37.68L23.46 37.84L23.3 37.93L23.12 37.94L22.96 37.86L20.52 33.19L19.22 30.96L18.62 30.06L17.5 28.66L16.97 28.13L15.99 27.35L15.52 27.08L14.59 26.72L14.11 26.61L13.1 26.53L11.46 26.71L7.99 27.52L7.89 27.49L7.8 27.31L7.83 27.21L8.8 26.41L10.34 25.4L11.52 24.82L12.82 24.4L13.52 24.28L14.25 24.23L15.01 24.27L15.79 24.4L16.57 24.64L17.35 25L18.11 25.47L18.86 26.06L19.57 26.78L20.25 27.62L20.89 28.59L21.49 29.7L22.05 30.94L22.54 32.34L22.97 33.89L23.33 35.6L23.53 37.5ZM23.53 39.31L23.43 39.46L23.27 39.54L23.09 39.53L22.94 39.43L21.22 34.64L20.37 32.46L19.98 31.61L19.27 30.37L18.95 29.96L18.41 29.46L18.18 29.34L17.71 29.23L17.12 29.29L16.77 29.4L15.6 29.96L13.52 31.16L13.02 31.36L12.92 31.34L12.8 31.18L12.82 31.08L13.44 30.33L14.78 28.87L15.58 28.18L16.51 27.63L17.03 27.43L17.59 27.32L18.19 27.3L18.8 27.41L19.41 27.64L20 28.01L20.54 28.49L21.05 29.1L21.52 29.83L21.96 30.68L22.36 31.68L22.72 32.83L23.03 34.14L23.29 35.62L23.48 37.28L23.54 39.13ZM15.56 14.29L15.4 14.28L15.28 14.2L15.21 14.06L15.22 13.9L15.85 12.97L16.45 12.22L17.72 10.81L19.09 9.5L20.54 8.29L22.05 7.14L23.64 6.09L23.89 5.96L24.18 5.98L24.41 6.14L24.54 6.39L24.52 6.68L23.76 7.65L22.46 9.04L20.41 11L18.94 12.19L17.38 13.28L16.56 13.78L15.7 14.22ZM23.48 6.68L23.46 6.39L23.59 6.14L23.82 5.98L24.11 5.96L25.17 6.6L27.46 8.29L28.91 9.5L30.28 10.81L31.55 12.22L32.15 12.97L32.78 13.9L32.79 14.06L32.72 14.2L32.6 14.28L32.44 14.29L31.44 13.78L30.62 13.28L29.06 12.19L27.59 11L26.2 9.71L24.88 8.36L23.64 6.91Z`,land:`M25.02 26.27L24.86 26.35L24.68 26.33L24.53 26.22L24.45 26.06L24.8 23.78L25.32 21.98L25.95 20.44L26.69 19.15L27.53 18.08L28.49 17.24L29.54 16.63L30.68 16.29L31.83 16.2L32.95 16.35L34.01 16.69L35.01 17.17L35.95 17.76L36.84 18.45L37.68 19.21L38.48 20.03L39.95 21.77L43.05 25.98L44.68 27.9L44.67 28.1L44.49 28.2L43.64 27.95L42.85 27.57L42.04 27.08L41.22 26.51L39.54 25.19L36.23 22.37L34.7 21.14L33.31 20.22L32.69 19.91L32.13 19.71L31.64 19.6L31.18 19.59L30.71 19.66L30.19 19.87L29.57 20.26L28.86 20.88L28.06 21.76L27.2 22.92L25.13 26.12ZM25.05 27.85L24.89 27.94L24.71 27.94L24.55 27.85L24.46 27.69L24.66 25.44L25.03 23.65L25.48 22.11L26.01 20.79L26.61 19.69L27.3 18.79L28.07 18.08L28.94 17.57L29.88 17.3L30.83 17.27L31.73 17.44L32.56 17.77L33.33 18.22L34.04 18.77L34.71 19.38L35.34 20.05L36.5 21.5L39.34 25.73L40.18 26.84L40.16 27.04L39.97 27.12L39.28 26.82L38.03 25.96L36.73 24.85L33.53 21.85L32.36 20.9L31.35 20.29L30.93 20.12L30.29 20.05L29.99 20.12L29.63 20.29L29.19 20.63L28.68 21.17L28.1 21.95L27.46 22.99L26.77 24.28L25.14 27.69ZM25.07 29.42L24.92 29.53L24.74 29.54L24.58 29.47L24.47 29.32L24.52 27.09L24.71 25.3L24.97 23.75L25.29 22.42L25.66 21.3L26.08 20.36L26.55 19.59L27.09 18.97L27.73 18.51L28.45 18.25L29.2 18.23L29.89 18.41L30.49 18.73L31.02 19.13L31.49 19.61L32.34 20.71L33.09 21.94L35.2 25.92L35.19 26.02L35.04 26.16L34.94 26.15L34.42 25.8L33.1 24.47L30.45 21.42L29.69 20.74L29.37 20.53L29.13 20.42L28.88 20.4L28.59 20.58L28.32 20.89L27.98 21.4L27.21 23.07L26.3 25.66L25.14 29.26ZM23.55 26.06L23.47 26.22L23.32 26.33L23.14 26.35L22.98 26.27L20.8 22.92L19.94 21.76L19.14 20.88L18.43 20.26L17.81 19.87L17.29 19.66L16.82 19.59L16.36 19.6L15.87 19.71L15.31 19.91L14.69 20.22L13.3 21.14L11.77 22.37L8.46 25.19L6.78 26.51L5.96 27.08L5.15 27.57L4.36 27.95L3.51 28.2L3.33 28.1L3.3 28.01L3.32 27.9L4.95 25.98L8.05 21.77L9.52 20.03L10.32 19.21L11.16 18.45L12.05 17.76L12.99 17.17L13.99 16.69L15.05 16.35L16.17 16.2L17.32 16.29L18.46 16.63L19.51 17.24L20.47 18.08L21.31 19.15L22.05 20.44L22.68 21.98L23.2 23.78L23.53 25.88ZM23.54 27.69L23.45 27.85L23.29 27.94L23.11 27.94L22.95 27.85L21.23 24.28L20.54 22.99L19.9 21.95L19.32 21.17L18.81 20.63L18.37 20.29L18.01 20.12L17.71 20.05L17.07 20.12L16.65 20.29L15.64 20.9L14.47 21.85L11.27 24.85L9.97 25.96L8.72 26.82L8.03 27.12L7.92 27.1L7.8 26.95L7.82 26.84L8.66 25.73L11.5 21.5L12.66 20.05L13.29 19.38L13.96 18.77L14.67 18.22L15.44 17.77L16.27 17.44L17.17 17.27L18.12 17.3L19.06 17.57L19.93 18.08L20.7 18.79L21.39 19.69L21.99 20.79L22.52 22.11L22.97 23.65L23.34 25.44L23.54 27.51ZM23.53 29.32L23.42 29.47L23.26 29.54L23.08 29.53L22.93 29.42L21.23 24.24L20.79 23.07L20.02 21.4L19.68 20.89L19.41 20.58L19.12 20.4L18.87 20.42L18.63 20.53L18.31 20.74L17.55 21.42L14.9 24.47L13.58 25.8L13.06 26.15L12.86 26.11L12.8 25.92L15.28 21.32L16.07 20.14L16.51 19.61L16.98 19.13L17.51 18.73L18.11 18.41L18.8 18.23L19.55 18.25L20.27 18.51L20.91 18.97L21.45 19.59L21.92 20.36L22.34 21.3L22.71 22.42L23.03 23.75L23.29 25.3L23.48 27.09L23.54 29.14ZM24 20L24.47 22.77L24.64 24.63L24.69 26.5L24.64 28.37L24.47 30.23L24 33L23.53 30.23L23.36 28.37L23.31 26.5L23.36 24.63L23.53 22.77L24 20ZM8.88 42.72L8.75 42.5L8.88 42.28L11.5 42.01L16.5 41.72L21.5 41.57L26.5 41.57L31.5 41.72L36.5 42.01L39.13 42.28L39.25 42.5L39.13 42.72L36.5 42.99L31.5 43.28L26.5 43.43L21.5 43.43L16.5 43.28L11.5 42.99L9 42.75Z`,undo:`M14.97 12.5L15.22 12.55L15.42 12.72L15.5 12.97L15.45 13.22L14.74 14.05L14.21 14.59L13.23 15.47L12.36 16.14L9.53 18.04L8.31 19.13L7.95 19.2L7.61 19.08L7.37 18.81L7.3 18.45L7.49 17.91L7.82 17.22L8.16 16.73L8.6 16.22L9.19 15.66L9.98 15.01L11.53 13.98L13.23 13.12L14.72 12.58ZM7.41 18.88L7.3 18.53L7.38 18.18L7.62 17.91L7.97 17.8L8.71 17.98L9.81 18.43L11.17 19.17L12.13 19.83L13.34 20.84L13.92 21.41L14.75 22.37L15.54 23.45L16.05 24.26L16.39 24.9L16.39 25.1L16.28 25.28L16.1 25.39L15.9 25.39L14.85 24.8L13.04 23.53L9.65 20.69L7.68 19.12ZM8.29 19.27L7.98 19.07L7.82 18.75L7.83 18.39L8.03 18.08L8.35 17.92L10.13 17.41L13.72 16.63L17.28 16.08L20.77 15.79L24.13 15.75L25.76 15.82L27.33 15.97L28.86 16.19L30.33 16.48L31.73 16.85L33.07 17.29L34.33 17.82L35.52 18.43L36.61 19.13L37.61 19.93L38.51 20.82L39.28 21.81L39.92 22.9L40.41 24.08L40.74 25.34L40.91 26.67L40.91 28.06L40.78 29.22L40.54 30.29L40.2 31.3L39.77 32.24L39.25 33.11L38.64 33.91L37.97 34.63L37.22 35.27L36.42 35.84L35.58 36.35L34.68 36.79L33.75 37.16L31.79 37.74L29.72 38.1L27.59 38.27L25.41 38.26L24.31 38.2L22.13 37.96L19.99 37.57L18.81 37.23L18.72 37.11L18.7 36.95L18.77 36.81L18.89 36.72L19.05 36.7L22.22 36.83L24.34 36.8L26.42 36.65L28.43 36.38L30.33 35.96L32.09 35.4L33.66 34.69L35.03 33.83L36.15 32.83L36.62 32.27L37.02 31.67L37.37 31.03L37.65 30.34L37.87 29.6L38.02 28.8L38.09 27.94L38.06 26.87L37.92 25.9L37.67 25.01L37.33 24.2L36.88 23.44L36.33 22.74L35.68 22.08L34.93 21.47L34.07 20.91L33.11 20.4L32.05 19.93L30.91 19.52L29.67 19.17L28.36 18.87L25.52 18.42L22.44 18.2L20.82 18.17L17.47 18.25L14 18.54L8.65 19.28Z`,wind:`M5.85 18.2L5.75 17.96L5.91 17.77L6.04 17.75L10.91 17.81L14.69 17.77L18.43 17.6L20.83 17.41L23.12 17.13L25.23 16.76L27.14 16.29L28.8 15.71L29.52 15.38L30.71 14.65L31.18 14.25L31.86 13.43L32.08 12.7L32.14 12.01L32.03 11.43L31.79 10.91L31.42 10.47L31.19 10.28L30.65 9.97L30.05 9.78L29.72 9.74L29.06 9.76L28.4 9.94L27.75 10.3L27.13 10.88L26.35 11.99L26.05 12.1L25.75 12.04L25.51 11.85L25.4 11.55L25.66 10.64L25.95 10.07L26.3 9.56L26.7 9.11L27.15 8.73L27.62 8.41L28.13 8.16L28.65 7.98L29.74 7.81L30.82 7.9L31.86 8.22L32.8 8.78L33.23 9.15L33.61 9.57L33.94 10.04L34.21 10.57L34.41 11.15L34.53 11.76L34.58 12.41L34.53 13.08L34.4 13.77L34.14 14.57L33.64 15.39L33.06 16.1L32.38 16.73L31.62 17.3L30.8 17.8L29.9 18.24L28.95 18.63L26.89 19.26L24.64 19.7L22.26 19.97L21.02 20.04L18.49 20.07L15.91 19.95L12.05 19.53L8.31 18.86L5.96 18.25ZM8.85 25.2L8.75 24.97L8.8 24.85L9.03 24.75L20.75 24.67L25.38 24.51L28.35 24.34L32.47 23.94L34.89 23.55L35.98 23.31L37.84 22.73L38.6 22.41L39.23 22.06L39.73 21.7L40.1 21.34L40.35 20.98L40.56 20.05L40.5 19.29L40.23 18.74L39.96 18.46L39.62 18.25L39.04 18.11L38.43 18.19L37.82 18.55L37.43 18.99L36.91 19.94L36.63 20.08L36.32 20.07L36.06 19.91L35.92 19.63L36.01 18.83L36.18 18.35L36.66 17.52L37.32 16.88L37.7 16.64L38.52 16.33L39.39 16.24L40.25 16.37L40.67 16.52L41.45 16.98L41.8 17.28L42.4 18.05L42.62 18.5L42.9 19.52L42.95 20.08L42.85 21.27L42.65 22.02L42.18 22.88L41.55 23.63L40.79 24.29L39.93 24.86L38.96 25.35L37.9 25.79L36.76 26.16L34.26 26.77L31.49 27.18L28.53 27.41L26.99 27.46L23.85 27.43L20.67 27.24L15.99 26.7L11.6 25.92L10.25 25.61L8.97 25.25ZM7.85 32.2L7.75 31.97L7.9 31.77L9.09 31.7L14.48 31.64L18.78 31.73L21.85 31.97L23.78 32.25L25.59 32.65L27.26 33.17L28.75 33.84L29.42 34.25L30.04 34.71L30.6 35.23L31.08 35.82L31.5 36.51L31.7 37.18L31.8 37.73L31.82 38.27L31.67 39.27L31.5 39.72L31.01 40.51L30.36 41.11L29.62 41.52L28.81 41.75L27.99 41.79L27.18 41.65L26.79 41.51L26.07 41.07L25.76 40.77L25.26 40.04L25.08 39.62L24.96 38.9L25.08 38.64L25.32 38.48L25.6 38.46L25.86 38.58L26.36 39.4L26.72 39.77L27.12 40L27.56 40.12L28 40.13L28.45 40.04L28.85 39.87L29.34 39.47L29.62 38.95L29.7 38.54L29.66 38.03L29.5 37.49L28.96 36.86L28.58 36.55L27.63 35.98L27.05 35.72L25.72 35.26L23.33 34.71L20.57 34.26L12.2 33.11L10.06 32.73L7.97 32.25Z`,roll:`M4.8 33.15L4.77 32.9L4.97 32.75L5.1 32.77L7.79 33.61L9.17 33.96L12 34.49L13.43 34.67L16.3 34.84L19.12 34.75L20.49 34.61L21.83 34.39L23.13 34.11L24.38 33.76L25.57 33.33L26.7 32.84L27.76 32.27L28.75 31.63L29.65 30.93L30.47 30.15L31.2 29.29L31.84 28.37L32.39 27.35L32.85 26.25L33.2 25.06L33.44 23.8L33.46 22.78L33.38 21.79L33.21 20.88L32.96 20.05L32.63 19.29L32.23 18.6L31.77 17.97L31.25 17.41L30.68 16.91L30.07 16.48L29.42 16.12L28.73 15.82L28.02 15.59L27.29 15.44L26.56 15.36L25.82 15.35L25.1 15.41L24.39 15.55L23.7 15.77L23.04 16.06L22.41 16.43L21.82 16.87L21.27 17.4L20.77 18.02L20.32 18.74L19.94 19.53L19.69 20.36L19.53 21.19L19.47 21.98L19.49 22.72L19.61 23.43L19.81 24.1L20.09 24.73L20.46 25.34L20.92 25.91L21.48 26.46L22.12 26.96L22.87 27.43L23.71 27.84L24.65 28.21L25.69 28.51L26.82 28.75L28.05 28.92L29.36 29.02L30.76 29.04L32.25 28.97L33.82 28.82L35.47 28.58L37.2 28.24L39.01 27.81L42.87 26.67L43.05 26.65L43.22 26.73L43.33 26.87L43.35 27.05L43.27 27.22L43.13 27.33L41.24 28.22L39.38 28.97L37.57 29.6L35.81 30.11L34.1 30.51L32.46 30.81L30.87 31.01L29.35 31.1L27.9 31.1L26.51 31L25.2 30.81L23.95 30.53L22.79 30.16L21.7 29.7L20.7 29.15L19.79 28.51L18.97 27.79L18.26 26.99L17.66 26.11L17.18 25.16L16.82 24.15L16.6 23.09L16.51 21.98L16.56 20.85L16.74 19.69L17.06 18.47L17.58 17.29L18.2 16.25L18.91 15.31L19.72 14.49L20.6 13.79L21.54 13.21L22.53 12.75L23.55 12.41L24.61 12.19L25.67 12.08L26.74 12.08L27.81 12.19L28.86 12.41L29.88 12.73L30.88 13.16L31.83 13.69L32.72 14.32L33.56 15.06L34.32 15.9L34.99 16.83L35.56 17.85L36.02 18.96L36.36 20.15L36.57 21.42L36.64 22.75L36.56 24.2L36.21 25.83L35.72 27.32L35.09 28.71L34.33 29.97L33.46 31.13L32.49 32.17L31.42 33.09L30.26 33.9L29.04 34.6L27.76 35.2L26.42 35.69L25.04 36.09L23.62 36.39L22.17 36.6L20.69 36.73L19.2 36.78L17.7 36.74L16.19 36.63L14.69 36.44L13.2 36.19L11.73 35.86L10.28 35.46L8.86 35L7.49 34.48L6.16 33.9L4.9 33.23ZM37.22 22.61L37.2 22.46L37.27 22.31L37.39 22.22L37.54 22.2L38.74 22.63L39.88 23.2L40.82 23.83L41.63 24.49L42.52 25.37L43.15 26.14L43.58 26.84L43.58 27.15L43.43 27.42L43.16 27.58L42.85 27.58L42.36 27.31L40.41 26.01L39.18 25.05L38.13 23.95L37.5 23.09L37.31 22.73ZM42.78 26.44L43.09 26.41L43.37 26.53L43.56 26.78L43.59 27.09L43.32 27.71L42.51 29.14L41.49 30.72L40.48 32.02L39.38 33.24L39.24 33.3L39.09 33.28L38.96 33.18L38.9 33.04L38.91 32.61L39.11 31.33L39.56 30.12L40.11 29.19L40.82 28.27L41.71 27.33L42.53 26.63Z`,aim:`M24 4L24.34 5.13L24.87 7.41L25.18 9.7L25.29 12L25.18 14.3L24.87 16.59L24.34 18.87L24 20L23.66 18.87L23.13 16.59L22.82 14.3L22.71 12L22.82 9.7L23.13 7.41L23.66 5.13L24 4ZM24 28L24.34 29.13L24.87 31.41L25.18 33.7L25.29 36L25.18 38.3L24.87 40.59L24.34 42.87L24 44L23.66 42.87L23.13 40.59L22.82 38.3L22.71 36L22.82 33.7L23.13 31.41L23.66 29.13L24 28ZM4 24L5.13 23.66L7.41 23.13L9.7 22.82L12 22.71L14.3 22.82L16.59 23.13L18.87 23.66L20 24L18.87 24.34L16.59 24.87L14.3 25.18L12 25.29L9.7 25.18L7.41 24.87L5.13 24.34L4 24ZM28 24L29.13 23.66L31.41 23.13L33.7 22.82L36 22.71L38.3 22.82L40.59 23.13L42.87 23.66L44 24L42.87 24.34L40.59 24.87L38.3 25.18L36 25.29L33.7 25.18L31.41 24.87L29.13 24.34L28 24ZM35.59 28.08L35.84 28.04L35.99 28.24L35.8 29.5L35.44 30.6L34.93 31.65L34.28 32.63L33.51 33.51L32.63 34.28L31.65 34.93L30.6 35.44L29.5 35.8L28.24 35.99L28.04 35.84L28.03 35.71L28.08 35.59L30.69 33.55L32.17 32.17L33.55 30.69L35.52 28.18ZM19.92 35.59L19.96 35.84L19.76 35.99L18.5 35.8L17.4 35.44L16.35 34.93L15.37 34.28L14.49 33.51L13.72 32.63L13.07 31.65L12.56 30.6L12.2 29.5L12.01 28.24L12.06 28.12L12.29 28.03L12.41 28.08L14.45 30.69L15.83 32.17L17.31 33.55L19.82 35.52ZM12.41 19.92L12.16 19.96L12.01 19.76L12.2 18.5L12.56 17.4L13.07 16.35L13.72 15.37L14.49 14.49L15.37 13.72L16.35 13.07L17.4 12.56L18.5 12.2L19.76 12.01L19.88 12.06L19.97 12.29L19.92 12.41L17.31 14.45L15.83 15.83L14.45 17.31L12.48 19.82ZM28.08 12.41L28.04 12.16L28.24 12.01L29.5 12.2L30.6 12.56L31.65 13.07L32.63 13.72L33.51 14.49L34.28 15.37L34.93 16.35L35.44 17.4L35.8 18.5L35.99 19.76L35.84 19.96L35.71 19.97L35.59 19.92L33.55 17.31L32.17 15.83L30.69 14.45L28.18 12.48Z`,photo:`M42.35 24L42.28 25.6L42.07 27.19L41.72 28.75L41.24 30.28L40.63 31.76L39.89 33.17L39.03 34.53L38.06 35.8L36.98 36.98L35.8 38.06L34.53 39.03L33.18 39.89L31.76 40.63L30.28 41.24L28.75 41.72L27.19 42.07L25.6 42.28L24 42.35L22.4 42.28L20.81 42.07L19.25 41.72L17.72 41.24L16.24 40.63L14.83 39.89L13.47 39.03L12.2 38.06L11.02 36.98L9.94 35.8L8.97 34.53L8.11 33.17L7.37 31.76L6.76 30.28L6.28 28.75L5.93 27.19L5.72 25.6L5.65 24L5.72 22.4L5.93 20.81L6.28 19.25L6.76 17.72L7.37 16.24L8.11 14.82L8.97 13.47L9.94 12.2L11.02 11.02L12.2 9.94L13.47 8.97L14.82 8.11L16.24 7.37L17.72 6.76L19.25 6.28L20.81 5.93L22.4 5.72L24 5.65L25.6 5.72L27.19 5.93L28.75 6.28L30.28 6.76L31.76 7.37L33.18 8.11L34.53 8.97L35.8 9.94L36.98 11.02L38.06 12.2L39.03 13.47L39.89 14.82L40.63 16.24L41.24 17.72L41.72 19.25L42.07 20.81L42.28 22.4L42.35 24ZM40.65 24L40.59 22.55L40.4 21.11L40.08 19.69L39.65 18.31L39.09 16.96L38.42 15.67L37.64 14.45L36.75 13.3L35.77 12.23L34.7 11.25L33.55 10.36L32.33 9.58L31.04 8.91L29.69 8.35L28.31 7.92L26.89 7.6L25.45 7.41L24 7.35L22.55 7.41L21.11 7.6L19.69 7.92L18.31 8.35L16.96 8.91L15.67 9.58L14.45 10.36L13.3 11.25L12.23 12.23L11.25 13.3L10.36 14.45L9.58 15.67L8.91 16.96L8.35 18.31L7.92 19.69L7.6 21.11L7.41 22.55L7.35 24L7.41 25.45L7.6 26.89L7.92 28.31L8.35 29.69L8.91 31.04L9.58 32.32L10.36 33.55L11.25 34.7L12.23 35.77L13.3 36.75L14.45 37.64L15.68 38.42L16.96 39.09L18.31 39.65L19.69 40.08L21.11 40.4L22.55 40.59L24 40.65L25.45 40.59L26.89 40.4L28.31 40.08L29.69 39.65L31.04 39.09L32.33 38.42L33.55 37.64L34.7 36.75L35.77 35.77L36.75 34.7L37.64 33.55L38.42 32.32L39.09 31.04L39.65 29.69L40.08 28.31L40.4 26.89L40.59 25.45L40.65 24ZM23.76 13.76L23.67 13.61L23.66 13.43L23.74 13.26L23.89 13.17L24.68 13.18L25.9 13.35L27.12 13.61L32.41 15.12L34.69 15.64L35.83 15.79L36.99 15.83L38.19 15.76L39.46 15.57L39.69 15.56L39.9 15.67L40.03 15.86L40.04 16.09L39.93 16.3L39.11 16.73L37.79 17.16L37.12 17.29L35.79 17.42L35.14 17.43L33.83 17.33L31.93 16.96L30.1 16.39L28.35 15.71L23.93 13.84ZM32.75 18.68L32.83 18.51L32.99 18.42L33.17 18.41L33.33 18.49L33.71 19.18L34.17 20.32L34.56 21.5L35.89 26.85L36.58 29.08L37.03 30.14L37.57 31.17L38.23 32.17L39.03 33.18L39.16 33.37L39.17 33.6L39.06 33.81L38.87 33.94L38.63 33.95L37.85 33.45L36.82 32.52L36.37 32.01L35.59 30.93L35.26 30.36L34.69 29.18L34.06 27.34L33.64 25.48L33.35 23.62L32.76 18.86ZM32.99 28.92L33.17 28.91L33.33 28.99L33.43 29.14L33.44 29.32L33.03 30L32.27 30.97L31.44 31.89L27.48 35.72L25.9 37.44L25.2 38.35L24.58 39.33L24.04 40.4L23.57 41.6L23.46 41.81L23.27 41.94L23.03 41.95L22.83 41.84L22.7 41.65L22.74 40.72L23.03 39.36L23.25 38.72L23.8 37.5L24.12 36.93L24.86 35.85L26.13 34.39L27.54 33.09L29.01 31.91L32.83 29.01ZM24.24 34.24L24.33 34.39L24.34 34.57L24.26 34.74L24.11 34.83L23.32 34.82L22.1 34.65L20.88 34.39L15.59 32.88L13.31 32.36L12.17 32.21L11.01 32.17L9.81 32.24L8.54 32.43L8.31 32.44L8.1 32.33L7.97 32.14L7.96 31.91L8.07 31.7L8.89 31.27L10.21 30.84L10.88 30.71L12.21 30.58L12.86 30.57L14.17 30.67L16.07 31.04L17.9 31.61L19.65 32.29L24.07 34.16ZM15.25 29.32L15.17 29.49L15.01 29.58L14.83 29.59L14.67 29.51L14.29 28.82L13.83 27.68L13.44 26.5L12.11 21.15L11.42 18.92L10.97 17.86L10.43 16.83L9.77 15.83L8.97 14.82L8.84 14.63L8.83 14.4L8.94 14.19L9.13 14.06L9.37 14.05L10.15 14.55L11.18 15.48L11.63 15.99L12.41 17.07L12.74 17.64L13.31 18.82L13.94 20.66L14.36 22.52L14.65 24.38L15.24 29.14ZM15.01 19.08L14.83 19.09L14.67 19.01L14.57 18.86L14.56 18.68L14.97 18L15.73 17.03L16.56 16.11L20.52 12.28L22.1 10.56L22.8 9.65L23.42 8.67L23.96 7.6L24.43 6.4L24.54 6.19L24.73 6.06L24.97 6.05L25.17 6.16L25.3 6.35L25.26 7.28L24.97 8.64L24.75 9.28L24.2 10.5L23.88 11.07L23.14 12.15L21.87 13.61L20.46 14.91L18.99 16.09L15.17 18.99Z`,menu:`M8.82 15.3L8.7 15.18L8.65 15L8.7 14.82L8.82 14.7L9 14.65L11.5 14.38L14 14.19L19 13.94L21.5 13.87L26.5 13.87L31.5 14.04L36.5 14.38L39 14.65L39.18 14.7L39.3 14.82L39.35 15L39.3 15.18L39.18 15.3L39 15.35L36.5 15.62L34 15.81L29 16.06L26.5 16.13L21.5 16.13L16.5 15.96L11.5 15.62L9 15.35ZM12.82 24.3L12.7 24.18L12.65 24L12.7 23.82L12.82 23.7L13 23.65L15.17 23.38L17.33 23.19L21.67 22.94L23.83 22.87L28.17 22.87L32.5 23.04L36.83 23.38L39.18 23.7L39.3 23.82L39.35 24L39.3 24.18L39.18 24.3L39 24.35L36.83 24.62L34.67 24.81L30.33 25.06L28.17 25.13L23.83 25.13L19.5 24.96L15.17 24.62L13 24.35ZM8.82 33.3L8.7 33.17L8.65 33L8.7 32.83L8.82 32.7L9 32.65L11.5 32.38L14 32.19L19 31.94L21.5 31.87L26.5 31.87L31.5 32.04L36.5 32.38L39 32.65L39.18 32.7L39.3 32.82L39.35 33L39.3 33.18L39.18 33.3L39 33.35L36.5 33.62L34 33.81L29 34.06L26.5 34.13L21.5 34.13L16.5 33.96L11.5 33.62L9 33.35Z`,look:`M4.1 25.23L3.97 25.25L3.77 25.1L3.8 24.85L4.63 23.37L5.64 21.99L6.79 20.69L8.07 19.5L9.46 18.4L10.94 17.41L12.52 16.53L14.17 15.77L15.89 15.12L17.66 14.6L19.48 14.2L21.33 13.94L23.2 13.8L25.09 13.8L26.97 13.94L28.85 14.22L30.7 14.64L32.51 15.21L34.28 15.91L35.98 16.76L37.62 17.76L39.17 18.89L40.62 20.17L41.95 21.58L43.17 23.14L44.2 24.85L44.25 24.97L44.15 25.2L43.91 25.23L43.8 25.15L42.42 23.77L41.03 22.52L39.58 21.4L38.09 20.41L36.55 19.56L34.98 18.82L33.36 18.2L31.73 17.69L30.06 17.29L28.38 16.99L26.69 16.79L24.99 16.7L23.3 16.7L21.61 16.79L19.93 16.98L18.27 17.27L16.64 17.64L15.04 18.11L13.48 18.67L11.97 19.31L10.51 20.06L9.11 20.89L7.78 21.81L6.53 22.83L5.34 23.95L4.2 25.15ZM3.76 25.05L3.83 24.81L3.95 24.76L4.19 24.83L5.37 25.95L6.61 26.99L7.91 27.94L9.29 28.79L10.72 29.56L12.21 30.25L13.75 30.84L15.33 31.35L16.94 31.77L18.59 32.1L20.26 32.35L21.95 32.51L23.64 32.58L25.34 32.56L27.04 32.45L28.73 32.25L30.4 31.96L32.05 31.57L33.67 31.09L35.26 30.51L36.81 29.83L38.32 29.04L39.77 28.15L41.17 27.15L42.51 26.05L43.81 24.83L44.05 24.76L44.24 24.92L44.19 25.17L43.09 26.61L41.84 27.93L40.49 29.13L39.05 30.21L37.53 31.18L35.94 32.03L34.29 32.76L32.58 33.37L30.83 33.87L29.05 34.25L27.25 34.51L25.43 34.65L23.61 34.67L21.79 34.59L19.99 34.38L18.21 34.07L16.47 33.64L14.76 33.1L13.11 32.46L11.52 31.72L10 30.87L8.56 29.92L7.21 28.87L5.95 27.73L4.81 26.5L3.81 25.17ZM31.3 24L31.19 25.27L31.05 25.89L30.62 27.09L29.98 28.19L29.16 29.16L28.69 29.59L27.65 30.32L26.5 30.86L25.27 31.19L24 31.3L22.73 31.19L21.5 30.86L20.35 30.32L19.31 29.59L18.84 29.16L18.02 28.19L17.38 27.09L17.14 26.5L16.81 25.27L16.7 24L16.81 22.73L17.14 21.5L17.68 20.35L18.02 19.81L18.84 18.84L19.31 18.41L20.35 17.68L21.5 17.14L22.73 16.81L24 16.7L25.27 16.81L26.5 17.14L27.65 17.68L28.69 18.41L29.16 18.84L29.98 19.81L30.62 20.91L30.86 21.5L31.19 22.73L31.3 24ZM29.5 24L29.48 23.52L29.31 22.58L28.98 21.68L28.51 20.85L27.89 20.11L27.15 19.49L26.32 19.02L25.88 18.83L24.96 18.58L24 18.5L23.52 18.52L22.58 18.69L21.68 19.02L20.85 19.49L20.11 20.11L19.49 20.85L19.02 21.68L18.69 22.58L18.52 23.52L18.5 24L18.52 24.48L18.69 25.42L19.02 26.32L19.49 27.15L20.11 27.89L20.85 28.51L21.68 28.98L22.58 29.31L23.52 29.48L24 29.5L24.48 29.48L25.42 29.31L26.32 28.98L27.15 28.51L27.89 27.89L28.51 27.15L28.98 26.32L29.31 25.42L29.48 24.48L29.5 24ZM26.3 24L26.24 24.51L26.07 25L25.8 25.43L25.43 25.8L25 26.07L24.51 26.24L24 26.3L23.49 26.24L23 26.07L22.57 25.8L22.2 25.43L21.93 25L21.76 24.51L21.7 24L21.76 23.49L21.93 23L22.2 22.57L22.57 22.2L23 21.93L23.49 21.76L24 21.7L24.51 21.76L25 21.93L25.43 22.2L25.8 22.57L26.07 23L26.24 23.49L26.3 24Z`,near:`M31.8 15L31.68 16.35L31.33 17.67L31.07 18.3L30.39 19.47L29.52 20.52L28.47 21.39L27.9 21.75L26.67 22.33L25.35 22.68L24 22.8L22.65 22.68L21.33 22.33L20.7 22.07L19.53 21.39L18.48 20.52L17.61 19.47L16.93 18.3L16.67 17.67L16.32 16.35L16.2 15L16.32 13.65L16.67 12.33L16.93 11.7L17.61 10.53L18.48 9.48L18.99 9.02L20.1 8.25L21.33 7.67L22.65 7.32L24 7.2L25.35 7.32L26.67 7.67L27.9 8.25L28.47 8.61L29.52 9.48L30.39 10.53L30.75 11.1L31.33 12.33L31.68 13.65L31.8 15ZM29.8 15L29.71 13.99L29.45 13.02L29.26 12.55L28.75 11.67L28.1 10.9L27.33 10.25L26.45 9.74L25.5 9.4L24.51 9.22L24 9.2L23.49 9.22L22.5 9.4L21.55 9.74L20.67 10.25L19.9 10.9L19.56 11.27L18.98 12.1L18.55 13.02L18.29 13.99L18.2 15L18.22 15.51L18.4 16.5L18.74 17.45L19.25 18.33L19.9 19.1L20.27 19.44L21.1 20.02L22.02 20.45L22.99 20.71L24 20.8L25.01 20.71L25.98 20.45L26.45 20.26L27.33 19.75L28.1 19.1L28.44 18.73L29.02 17.9L29.45 16.98L29.71 16.01L29.8 15ZM9.24 41.18L9.12 41.28L8.97 41.3L8.82 41.24L8.72 41.12L8.7 39.7L8.8 38.5L8.96 37.35L9.19 36.26L9.47 35.23L9.81 34.25L10.65 32.47L11.14 31.66L12.27 30.21L12.89 29.56L14.24 28.43L15.72 27.52L17.28 26.8L18.91 26.27L20.59 25.92L22.29 25.71L24 25.65L25.71 25.71L27.41 25.92L29.09 26.27L29.91 26.52L31.51 27.14L33.03 27.95L34.45 28.97L35.11 29.56L36.32 30.9L36.86 31.66L37.79 33.33L38.19 34.25L38.53 35.23L38.81 36.26L39.04 37.35L39.2 38.5L39.3 39.7L39.28 41.12L39.18 41.24L39.03 41.3L38.88 41.28L38.76 41.18L38.13 38.7L37.81 37.66L37.46 36.68L36.66 34.95L36.21 34.18L35.25 32.83L34.73 32.24L33.63 31.22L33.05 30.78L31.83 30.03L30.53 29.44L29.16 28.98L27.01 28.55L25.52 28.4L24 28.35L22.48 28.4L20.99 28.55L18.84 28.98L17.47 29.44L16.17 30.03L14.95 30.78L14.37 31.22L13.27 32.24L12.75 32.83L11.79 34.18L11.34 34.95L10.54 36.68L10.19 37.66L9.87 38.7L9.3 41.03Z`,hide:`M3.75 21.04L3.84 20.81L4.09 20.77L5.43 22.03L6.7 23.12L8.04 24.11L9.45 24.99L10.91 25.77L12.43 26.46L14 27.04L15.6 27.54L17.24 27.94L18.91 28.25L20.59 28.47L22.29 28.61L24 28.65L25.71 28.61L27.41 28.47L29.09 28.25L30.76 27.94L32.4 27.54L34 27.04L35.57 26.46L37.09 25.77L38.55 24.99L39.96 24.11L41.3 23.12L42.57 22.03L43.81 20.84L44.04 20.75L44.23 20.91L44.19 21.16L43.24 22.63L42.11 23.99L40.85 25.24L39.49 26.38L38.01 27.41L36.46 28.32L34.82 29.12L33.12 29.8L31.36 30.36L29.56 30.79L27.72 31.1L25.87 31.29L24 31.35L22.13 31.29L20.28 31.1L18.44 30.79L16.64 30.36L14.88 29.8L13.18 29.12L11.54 28.32L9.99 27.41L8.51 26.38L7.15 25.24L5.89 23.99L4.76 22.63L3.81 21.16ZM13.65 28.89L14 28.8L14.35 28.9L14.61 29.15L14.7 29.5L14.6 29.85L13.59 31.94L12.72 33.44L12.02 34.37L11.2 35.24L10.62 35.72L10.37 35.72L10.28 35.62L10.25 35.5L10.39 34.76L10.73 33.63L11.47 32.05L12.39 30.57L13.4 29.15ZM23.39 31.65L23.65 31.39L24 31.3L24.35 31.39L24.61 31.65L24.7 32L24.88 34.33L24.88 36.08L24.74 37.25L24.47 38.42L24.22 39.13L24 39.25L23.87 39.22L23.78 39.13L23.53 38.42L23.26 37.25L23.1 35.5L23.15 33.75L23.3 32ZM33.3 29.5L33.39 29.15L33.65 28.9L34 28.8L34.35 28.89L34.6 29.15L35.93 31.06L36.8 32.56L37.27 33.63L37.61 34.76L37.75 35.5L37.72 35.62L37.5 35.75L37.38 35.72L36.8 35.24L35.98 34.37L34.97 32.95L34.14 31.43L33.4 29.85Z`,map:`M6.02 13.5L5.77 13.44L5.58 13.27L5.5 13.02L5.56 12.77L5.73 12.58L7.09 11.62L7.78 11.2L9.19 10.47L10.62 9.9L11.34 9.67L12.79 9.32L14.26 9.13L15.74 9.09L17.22 9.21L17.97 9.33L19.45 9.68L20.93 10.19L21.66 10.5L23.13 11.24L25.85 12.86L26.47 13.15L27.71 13.56L28.33 13.7L29.57 13.84L30.19 13.85L31.45 13.74L32.09 13.63L33.39 13.29L34.72 12.8L36.06 12.18L38.13 11.02L39.53 10.12L41.68 8.61L41.92 8.51L42.18 8.53L42.39 8.68L42.49 8.92L42.47 9.18L42.32 9.39L41.66 10.01L39.63 11.72L37.56 13.19L36.15 14.03L34.72 14.73L33.26 15.27L31.78 15.65L30.27 15.84L28.75 15.82L27.21 15.57L25.68 15.08L24.92 14.74L24.17 14.34L22.76 13.45L21.45 12.7L19.5 11.82L17.57 11.24L15.64 10.95L14.35 10.91L13.05 11L11.07 11.38L9.06 12.06L7.68 12.68L6.27 13.42ZM6.02 39.5L5.77 39.44L5.58 39.27L5.5 39.02L5.56 38.77L5.73 38.58L7.09 37.62L7.78 37.2L9.19 36.47L10.62 35.9L11.34 35.67L12.79 35.32L14.26 35.13L15.74 35.09L17.22 35.21L17.97 35.33L19.45 35.68L20.93 36.19L21.66 36.5L23.13 37.24L25.85 38.86L26.47 39.15L27.71 39.56L28.33 39.7L29.57 39.84L30.19 39.85L31.45 39.74L32.09 39.63L33.39 39.29L34.72 38.8L36.06 38.18L38.13 37.02L39.53 36.12L41.68 34.61L41.92 34.51L42.18 34.53L42.39 34.68L42.49 34.92L42.47 35.18L42.32 35.39L41.66 36.01L39.63 37.72L37.56 39.19L36.15 40.03L34.72 40.73L33.26 41.27L31.78 41.65L30.27 41.84L28.75 41.82L27.21 41.57L25.68 41.08L24.92 40.74L24.17 40.34L22.76 39.45L21.45 38.7L19.5 37.82L17.57 37.24L15.64 36.95L14.35 36.91L13.05 37L11.07 37.38L9.06 38.06L7.68 38.68L6.27 39.42ZM5.57 12.75L5.75 12.57L6 12.5L6.25 12.57L6.43 12.75L6.5 13L6.73 17.33L6.89 23.83L6.89 28.17L6.73 34.67L6.5 39L6.43 39.25L6.25 39.43L6 39.5L5.75 39.43L5.57 39.25L5.5 39L5.27 34.67L5.11 28.17L5.11 23.83L5.27 17.33L5.5 13ZM41.57 8.75L41.75 8.57L42 8.5L42.25 8.57L42.43 8.75L42.5 9L42.8 15.5L42.9 22L42.86 26.33L42.64 32.83L42.5 35L42.43 35.25L42.25 35.43L42 35.5L41.75 35.43L41.57 35.25L41.5 35L41.27 30.67L41.11 24.17L41.11 19.83L41.27 13.33L41.5 9ZM13.11 30.23L12.86 30.21L12.75 29.98L13.27 28.92L13.83 28.13L14.42 27.47L15.06 26.93L15.73 26.5L16.43 26.17L17.15 25.92L17.88 25.76L19.35 25.57L23.11 25.32L24.69 25.02L26.36 24.46L27.25 24.05L28.19 23.54L29.18 22.9L30.22 22.12L31.33 21.19L33.91 18.77L34.16 18.81L34.25 19.04L33.21 20.7L32.19 22.03L31.17 23.17L30.14 24.13L29.12 24.94L28.11 25.61L27.11 26.14L26.13 26.55L25.17 26.85L24.24 27.06L22.49 27.27L18.1 27.31L16.88 27.5L16.3 27.69L15.72 27.95L15.13 28.31L14.52 28.78L13.21 30.14ZM36.8 19L36.74 19.51L36.57 20L36.3 20.43L35.93 20.8L35.5 21.07L35.01 21.24L34.5 21.3L33.99 21.24L33.5 21.07L33.07 20.8L32.7 20.43L32.43 20L32.26 19.51L32.2 19L32.26 18.49L32.43 18L32.7 17.57L33.07 17.2L33.5 16.93L33.99 16.76L34.5 16.7L35.01 16.76L35.5 16.93L35.93 17.2L36.3 17.57L36.57 18L36.74 18.49L36.8 19Z`,back:`M28.88 7.73L29.03 7.7L29.17 7.76L29.27 7.88L29.3 8.03L28.84 9.1L27.95 10.81L27.01 12.42L26.05 13.94L25.06 15.37L23.52 17.35L21.9 19.16L20.23 20.81L18.5 22.33L16.68 23.7L16.06 24.12L15.1 24.64L14.77 24.61L14.5 24.41L14.36 24.1L14.39 23.77L14.59 23.5L18.55 19.18L24.81 11.88L27.33 9.19L28.76 7.83ZM14.39 24.23L14.36 23.9L14.5 23.59L14.77 23.39L15.1 23.36L16.06 23.88L17.9 25.2L19.66 26.67L21.9 28.84L23.52 30.65L25.06 32.63L26.05 34.06L27.01 35.58L27.95 37.19L28.84 38.9L29.3 39.97L29.27 40.12L29.17 40.24L29.03 40.3L28.88 40.27L27.33 38.81L24.81 36.12L18.06 28.27L14.59 24.5Z`,gem:`M24 6L25.18 8.55L26.18 11.11L27 13.68L27.64 16.25L28.09 18.83L28.36 21.42L28.46 24L28.36 26.58L28.09 29.17L27.64 31.75L27 34.32L26.18 36.89L25.18 39.45L24 42L22.82 39.45L21.82 36.89L21 34.32L20.36 31.75L19.91 29.17L19.64 26.58L19.54 24L19.64 21.42L19.91 18.83L20.36 16.25L21 13.68L21.82 11.11L22.82 8.55L24 6Z`,flower:`M24.36 19.83L24.4 20.04L24.33 20.23L24.17 20.36L23.96 20.4L22.72 19.67L21.76 18.96L20.89 18.2L20.12 17.41L19.44 16.6L18.85 15.78L18.35 14.94L17.93 14.09L17.61 13.25L17.36 12.41L17.21 11.58L17.13 10.78L17.14 9.99L17.23 9.23L17.41 8.51L17.68 7.83L18.03 7.21L18.46 6.64L18.98 6.15L19.58 5.75L20.25 5.45L20.98 5.25L21.76 5.17L22.58 5.2L23.43 5.34L24 5.55L24.57 5.34L25.42 5.2L26.24 5.17L27.02 5.25L27.75 5.45L28.42 5.75L29.02 6.15L29.54 6.64L29.97 7.21L30.32 7.83L30.59 8.51L30.77 9.23L30.86 9.99L30.87 10.78L30.79 11.58L30.64 12.41L30.39 13.25L30.07 14.09L29.65 14.94L29.15 15.78L28.56 16.6L27.88 17.41L27.11 18.2L26.24 18.96L25.28 19.67L24.04 20.4L23.83 20.36L23.67 20.23L23.6 20.04L23.64 19.83L25.53 18.15L26.26 17.38L26.91 16.6L27.94 15.04L28.65 13.52L29.05 12.07L29.18 10.74L29.05 9.58L28.71 8.62L28.47 8.22L27.88 7.6L27.13 7.21L26.69 7.1L26.19 7.05L25.63 7.08L24 7.45L23 7.19L22.37 7.08L21.81 7.05L21.31 7.1L20.87 7.21L20.12 7.6L19.53 8.22L19.1 9.07L18.86 10.14L18.85 11.39L19.11 12.78L19.66 14.27L20.53 15.82L21.09 16.6L21.74 17.38L22.47 18.15L24.23 19.67ZM28.07 23.06L27.89 23.15L27.68 23.15L27.51 23.03L27.41 22.85L27.72 21.44L28.1 20.31L28.56 19.25L29.06 18.28L29.62 17.38L30.23 16.56L30.87 15.83L31.55 15.17L32.25 14.6L32.97 14.11L33.71 13.7L34.45 13.38L35.21 13.15L35.95 13L36.7 12.95L37.42 12.99L38.13 13.13L38.8 13.37L39.43 13.71L39.99 14.16L40.49 14.7L40.9 15.33L41.22 16.05L41.44 16.84L41.57 17.7L41.55 18.3L41.92 18.77L42.32 19.54L42.6 20.31L42.77 21.08L42.81 21.83L42.72 22.56L42.53 23.26L42.22 23.9L41.82 24.49L41.33 25.02L40.77 25.48L40.14 25.87L39.44 26.19L38.7 26.45L37.91 26.62L37.07 26.73L36.2 26.76L35.3 26.71L34.36 26.57L33.41 26.36L32.44 26.05L31.46 25.65L30.48 25.16L29.49 24.57L28.51 23.88L27.44 22.92L27.41 22.72L27.48 22.53L27.64 22.4L27.85 22.37L30.04 23.64L31 24.11L31.94 24.48L33.74 24.98L35.41 25.18L36.91 25.12L38.21 24.83L39.28 24.34L40.09 23.72L40.39 23.38L40.79 22.62L40.94 21.79L40.91 21.33L40.8 20.84L40.6 20.32L39.74 18.89L39.68 17.85L39.59 17.22L39.44 16.68L39.24 16.22L39 15.83L38.39 15.24L37.63 14.87L36.69 14.72L35.6 14.83L34.4 15.21L33.16 15.88L31.91 16.87L30.71 18.17L30.14 18.94L29.6 19.8L29.09 20.74L28.19 22.88ZM26.15 27.58L26.01 27.44L25.95 27.24L26 27.04L26.15 26.89L27.58 26.75L28.78 26.76L29.92 26.87L31.01 27.05L32.03 27.3L33 27.63L33.9 28.01L34.73 28.45L35.49 28.94L36.18 29.48L36.79 30.05L37.33 30.66L37.78 31.3L38.15 31.97L38.43 32.66L38.62 33.36L38.7 34.08L38.68 34.79L38.55 35.49L38.3 36.17L37.94 36.81L37.46 37.4L36.88 37.92L36.2 38.38L35.42 38.76L34.84 38.93L34.51 39.43L33.9 40.05L33.26 40.55L32.58 40.94L31.87 41.21L31.15 41.36L30.43 41.39L29.72 41.3L29.04 41.1L28.39 40.8L27.77 40.4L27.21 39.92L26.69 39.37L26.22 38.74L25.8 38.04L25.44 37.28L25.15 36.46L24.92 35.58L24.75 34.65L24.67 33.68L24.66 32.66L24.73 31.61L24.89 30.52L25.15 29.4L25.5 28.25L26.09 26.94L26.27 26.84L26.48 26.86L26.65 26.97L26.74 27.16L26.21 29.63L26.06 30.69L26 31.7L26.07 33.57L26.4 35.21L26.92 36.62L27.61 37.77L28.39 38.64L29.23 39.21L29.66 39.39L30.5 39.55L31.33 39.43L31.76 39.25L32.19 39L32.63 38.65L33.73 37.39L34.69 37.01L35.26 36.73L35.73 36.43L36.11 36.09L36.4 35.74L36.78 34.98L36.89 34.14L36.74 33.2L36.31 32.19L35.58 31.18L34.55 30.2L33.23 29.32L31.62 28.58L30.71 28.28L29.72 28.03L28.67 27.84L26.35 27.64ZM21.26 27.16L21.35 26.97L21.52 26.86L21.73 26.84L21.91 26.94L22.5 28.25L22.85 29.4L23.11 30.52L23.27 31.61L23.34 32.66L23.33 33.68L23.25 34.65L23.08 35.58L22.85 36.46L22.56 37.28L22.2 38.04L21.78 38.74L21.31 39.37L20.79 39.92L20.23 40.4L19.61 40.8L18.96 41.1L18.28 41.3L17.57 41.39L16.85 41.36L16.13 41.21L15.42 40.94L14.74 40.55L14.1 40.05L13.49 39.43L13.16 38.93L12.58 38.76L11.8 38.38L11.12 37.92L10.54 37.4L10.06 36.81L9.7 36.17L9.45 35.49L9.32 34.79L9.3 34.08L9.38 33.36L9.57 32.66L9.85 31.97L10.22 31.3L10.67 30.66L11.21 30.05L11.82 29.48L12.51 28.94L13.27 28.45L14.1 28.01L15 27.63L15.97 27.3L16.99 27.05L18.08 26.87L19.22 26.76L20.42 26.75L21.85 26.89L22 27.04L22.05 27.24L21.99 27.44L21.85 27.58L19.33 27.84L18.28 28.03L17.29 28.28L15.54 28.93L14.08 29.75L12.9 30.68L12.02 31.68L11.44 32.7L11.15 33.68L11.11 34.14L11.22 34.98L11.6 35.74L11.89 36.09L12.27 36.43L12.74 36.73L14.27 37.39L14.93 38.19L15.37 38.65L15.81 39L16.24 39.25L16.67 39.43L17.5 39.55L18.34 39.39L19.19 38.96L20.01 38.24L20.75 37.23L21.36 35.95L21.79 34.42L22 32.66L22 31.7L21.94 30.69L21.79 29.63L21.27 27.36ZM20.15 22.37L20.36 22.4L20.52 22.53L20.59 22.72L20.56 22.92L19.49 23.88L18.51 24.57L17.52 25.16L16.54 25.65L15.56 26.05L14.59 26.36L13.64 26.57L12.7 26.71L11.8 26.76L10.93 26.73L10.09 26.62L9.3 26.45L8.56 26.19L7.86 25.87L7.23 25.48L6.67 25.02L6.18 24.49L5.78 23.9L5.47 23.26L5.28 22.56L5.19 21.83L5.23 21.08L5.4 20.31L5.68 19.54L6.08 18.77L6.45 18.3L6.43 17.7L6.56 16.84L6.78 16.05L7.1 15.33L7.51 14.7L8.01 14.16L8.57 13.71L9.2 13.37L9.87 13.13L10.58 12.99L11.3 12.95L12.05 13L12.79 13.15L13.55 13.38L14.29 13.7L15.03 14.11L15.75 14.6L16.45 15.17L17.13 15.83L17.77 16.56L18.38 17.38L18.94 18.28L19.44 19.25L19.9 20.31L20.28 21.44L20.59 22.85L20.49 23.03L20.32 23.15L20.11 23.15L19.93 23.06L18.91 20.74L18.4 19.8L17.86 18.94L16.7 17.48L15.47 16.34L14.22 15.51L12.99 14.98L11.84 14.74L10.82 14.77L10.37 14.87L9.61 15.24L9 15.83L8.76 16.22L8.56 16.68L8.41 17.22L8.26 18.89L7.7 19.76L7.4 20.32L7.2 20.84L7.09 21.33L7.06 21.79L7.21 22.62L7.61 23.38L8.28 24.05L9.23 24.61L10.41 25L11.82 25.18L13.41 25.12L15.15 24.77L16.06 24.48L17 24.11L17.96 23.64L19.96 22.44ZM26.7 24L26.63 24.6L26.43 25.17L26.11 25.68L25.68 26.11L25.17 26.43L24.6 26.63L24 26.7L23.4 26.63L22.83 26.43L22.32 26.11L21.89 25.68L21.57 25.17L21.37 24.6L21.3 24L21.37 23.4L21.57 22.83L21.89 22.32L22.32 21.89L22.83 21.57L23.4 21.37L24 21.3L24.6 21.37L25.17 21.57L25.68 21.89L26.11 22.32L26.43 22.83L26.63 23.4L26.7 24Z`,shell:`M24.56 40.58L24.7 40.92L24.64 41.28L24.42 41.56L24.08 41.7L23.72 41.64L21.67 40.82L19.73 39.87L17.94 38.8L16.3 37.63L14.81 36.37L13.47 35.03L12.29 33.62L11.26 32.15L10.4 30.62L9.71 29.05L9.19 27.44L8.84 25.81L8.67 24.17L8.69 22.52L8.89 20.88L9.27 19.27L9.85 17.69L10.62 16.15L11.58 14.67L12.74 13.27L14.08 11.94L15.62 10.71L17.34 9.57L19.26 8.54L21.36 7.63L24 6.8L26.64 7.63L28.74 8.54L30.66 9.57L32.38 10.71L33.92 11.94L35.26 13.27L36.42 14.67L37.38 16.15L38.15 17.69L38.73 19.27L39.11 20.88L39.31 22.52L39.33 24.17L39.16 25.81L38.81 27.44L38.29 29.05L37.6 30.62L36.74 32.15L35.71 33.62L34.53 35.03L33.19 36.37L31.7 37.63L30.06 38.8L28.27 39.87L26.33 40.82L24.28 41.64L23.92 41.7L23.58 41.56L23.36 41.28L23.3 40.92L23.44 40.58L23.72 40.36L25.68 39.45L27.47 38.47L29.11 37.4L30.6 36.26L31.94 35.05L33.13 33.79L34.17 32.47L35.05 31.12L35.79 29.74L36.36 28.33L36.79 26.92L37.06 25.5L37.17 24.08L37.13 22.68L36.94 21.29L36.58 19.93L36.07 18.6L35.4 17.31L34.56 16.05L33.55 14.85L32.36 13.7L31 12.62L29.45 11.62L27.71 10.7L25.78 9.87L24 9.2L22.22 9.87L20.29 10.7L18.55 11.62L17 12.62L15.64 13.7L14.45 14.85L13.44 16.05L12.6 17.31L11.93 18.6L11.42 19.93L11.06 21.29L10.87 22.68L10.83 24.08L10.94 25.5L11.21 26.92L11.64 28.33L12.21 29.74L12.95 31.12L13.83 32.47L14.87 33.79L16.06 35.05L17.4 36.26L18.89 37.4L20.53 38.47L22.32 39.45L24.28 40.36ZM24.7 38.98L24.62 39.33L24.37 39.6L24.02 39.7L23.67 39.62L23.4 39.37L18.34 31.44L16.08 27.7L14.62 24.99L13.79 23.23L13.07 21.52L12.25 19.06L11.88 17.5L11.7 16.02L11.77 15.83L11.86 15.78L12.05 15.85L13.16 18.73L13.86 20.22L15.1 22.58L18.08 27.76L24.6 38.63ZM24.61 39.35L24.35 39.61L24 39.7L23.65 39.61L23.39 39.35L23.3 39L23.17 30.95L23.17 24.23L23.4 18.62L23.6 15.85L23.8 14L23.9 13.83L24.1 13.83L24.17 13.9L24.32 14.92L24.6 18.62L24.78 22.35L24.84 25.18L24.84 29L24.7 39ZM24.33 39.62L23.98 39.7L23.63 39.6L23.38 39.33L23.3 38.98L23.4 38.63L29.92 27.76L32.9 22.58L34.14 20.22L34.84 18.73L35.95 15.85L36.14 15.78L36.29 15.92L36.3 16.02L36.12 17.5L35.75 19.06L34.93 21.52L33.81 24.1L32.43 26.79L30.82 29.55L28.45 33.37L24.6 39.37Z`,palm:`M20.96 43.88L20.39 44.24L19.72 44.27L19.12 43.96L18.76 43.39L18.73 42.72L20.73 34.67L24.39 18.93L24.91 16.9L25.04 16.62L25.29 16.44L25.6 16.41L25.88 16.54L26.06 16.79L26.09 17.1L26.01 18.15L25.63 21.25L25.17 24.29L24.63 27.28L22.29 38.16L21.27 43.28ZM25.99 16.4L25.98 16.65L25.84 16.87L25.6 16.99L25.35 16.98L22.57 14.95L21.79 14.43L20.28 13.56L19.56 13.21L18.17 12.66L16.86 12.31L15.6 12.13L14.38 12.11L13.77 12.16L12.53 12.38L11.91 12.56L10.62 13.05L9.97 13.37L8.61 14.16L7.06 15.19L6.87 15.15L6.81 15.06L6.8 14.96L7.26 14.03L7.77 13.28L8.32 12.59L8.92 11.95L9.55 11.38L10.23 10.87L10.94 10.42L11.69 10.04L12.46 9.73L13.26 9.49L14.09 9.33L14.92 9.25L15.77 9.25L16.63 9.32L17.48 9.48L18.33 9.72L19.17 10.03L20.01 10.41L20.82 10.88L21.62 11.41L23.16 12.7L23.89 13.45L24.6 14.27L25.27 15.17L25.87 16.16ZM25.86 16.16L25.99 16.39L25.98 16.64L25.84 16.86L25.61 16.99L22.83 16.83L22.07 16.85L20.63 16.98L19.96 17.1L18.7 17.43L17.52 17.88L16.42 18.44L14.86 19.49L13.39 20.81L12 22.42L10.14 25.15L9.94 25.19L9.8 25.04L9.83 24.06L9.96 23.21L10.4 21.57L11.07 20.04L11.95 18.65L13.02 17.42L14.27 16.37L14.96 15.93L16.43 15.23L18.01 14.76L19.67 14.55L20.52 14.55L22.24 14.74L23.11 14.95L23.97 15.22L24.82 15.57L25.64 16.02ZM25.72 16.95L25.46 17L25.22 16.91L25.05 16.72L25 16.46L25.55 15.14L26.11 14.15L26.71 13.25L27.36 12.44L28.04 11.7L28.76 11.05L29.51 10.48L30.28 10L31.08 9.6L31.9 9.28L32.73 9.06L33.57 8.92L34.41 8.87L35.24 8.9L36.07 9.02L36.87 9.22L37.65 9.5L38.41 9.85L39.14 10.27L40.49 11.3L41.7 12.55L42.25 13.27L42.74 14.03L43.2 14.96L43.13 15.15L42.94 15.19L40.01 13.31L39.34 12.95L38.05 12.39L37.43 12.18L36.21 11.88L35.04 11.76L33.89 11.8L32.73 12.02L32.13 12.21L30.89 12.75L30.25 13.11L28.91 14.03L28.2 14.61L25.91 16.78ZM25.44 17L25.2 16.9L25.04 16.7L25 16.44L25.1 16.2L26.1 15.47L26.93 15.02L27.77 14.67L28.61 14.4L29.45 14.22L30.29 14.12L31.11 14.11L31.92 14.17L32.71 14.32L33.47 14.55L34.2 14.84L34.89 15.21L35.54 15.64L36.15 16.13L36.71 16.68L37.67 17.92L38.41 19.31L38.94 20.84L39.24 22.45L39.31 24.12L39.19 25.07L39.03 25.2L38.85 25.13L37.4 22.24L36.29 20.5L35.1 19.09L34.27 18.32L33.39 17.68L32.45 17.18L31.95 16.98L30.86 16.68L30.26 16.59L28.94 16.53L28.22 16.57L25.7 16.96ZM25.95 16.72L25.78 16.92L25.53 17L25.28 16.95L25.08 16.78L24.74 15.8L24.56 15.06L24.43 14.34L24.29 12.93L24.31 11.58L24.48 10.29L24.8 9.09L25.26 7.97L25.85 6.96L26.2 6.49L26.97 5.66L27.84 4.97L28.79 4.42L29.29 4.2L30.35 3.88L31.01 3.8L31.18 3.91L31.17 4.11L29.8 5.72L29.04 6.82L28.41 7.95L27.87 9.16L27.39 10.48L26.95 11.99L26 16.47ZM9.93 43.74L9.76 43.56L9.83 43.32L10.85 42.93L12.76 42.4L15.74 41.77L17.8 41.47L19.91 41.27L22.05 41.17L24.21 41.16L26.38 41.26L28.56 41.45L30.73 41.75L32.87 42.14L34.99 42.64L37.05 43.26L37.24 43.42L37.19 43.67L37.08 43.74L32.7 43.29L29.5 43.05L26.3 42.9L23.13 42.85L19.99 42.89L16.91 43.03L13.91 43.27L10.06 43.74Z`,isle:`M7.98 32.3L7.83 32.25L7.73 32.13L7.7 31.98L7.75 31.83L9.28 30.79L9.91 30.27L11.09 29.12L12.14 27.85L13.58 25.77L16.18 21.4L17.06 20.01L18 18.72L18.5 18.12L19.6 17.04L20.2 16.58L20.85 16.17L21.56 15.84L22.34 15.61L23.16 15.55L23.96 15.66L24.7 15.91L25.39 16.28L26.03 16.74L26.63 17.28L27.21 17.87L28.33 19.23L31.86 24.11L33.9 26.66L35.44 28.29L37.15 29.78L38.08 30.47L40.24 31.82L40.3 31.97L40.27 32.12L40.18 32.24L40.03 32.3L39.88 32.27L38.69 31.89L37.55 31.39L36.46 30.8L35.43 30.15L33.52 28.69L31.8 27.08L30.25 25.41L26.45 20.74L25.41 19.56L24.48 18.69L24.06 18.4L23.69 18.2L23.08 18.04L22.44 18.16L21.59 18.62L21.16 18.93L20.28 19.75L18.94 21.35L15.05 26.8L13.91 28.19L12.66 29.48L11.29 30.63L10.56 31.14L9.78 31.59L8.97 31.98L8.13 32.27ZM4.95 38.24L4.76 38.08L4.81 37.83L5.71 37.42L7.28 36.98L8.83 36.76L10.34 36.72L11.81 36.82L17.41 37.67L18.77 37.79L20.13 37.8L21.51 37.66L22.22 37.53L24.54 36.83L26.21 36.48L27.02 36.4L28.6 36.37L30.84 36.62L36.38 37.86L38.44 38.15L39.86 38.19L40.59 38.15L41.34 38.07L43.05 37.76L43.24 37.92L43.19 38.17L42.29 38.58L40.72 39.02L39.94 39.16L38.41 39.28L36.92 39.25L35.46 39.1L31.27 38.42L29.91 38.26L27.87 38.2L26.49 38.34L25.78 38.47L23.46 39.17L21.79 39.52L20.98 39.6L19.4 39.63L17.16 39.38L11.62 38.14L9.56 37.85L8.14 37.81L7.41 37.85L6.66 37.93L5.08 38.24Z`,lake:`M42.38 24.58L42.67 24.32L43.06 24.25L43.42 24.38L43.68 24.67L43.75 25.06L43.67 26.07L43.43 27.13L43.03 28.16L42.49 29.16L41.8 30.12L40.99 31.03L40.04 31.89L38.98 32.69L37.81 33.43L36.54 34.1L35.18 34.71L33.74 35.24L32.23 35.69L30.65 36.07L29.03 36.37L27.38 36.58L25.69 36.71L24 36.75L22.31 36.71L20.62 36.58L18.97 36.37L17.35 36.07L15.77 35.69L14.26 35.24L12.82 34.71L11.46 34.1L10.19 33.43L9.02 32.69L7.96 31.89L7.01 31.03L6.2 30.12L5.51 29.16L4.97 28.16L4.57 27.13L4.33 26.07L4.25 25L4.33 23.93L4.57 22.87L4.97 21.84L5.51 20.84L6.2 19.88L7.01 18.97L7.96 18.11L9.02 17.31L10.19 16.57L11.46 15.9L12.82 15.29L14.26 14.76L15.77 14.31L17.35 13.93L18.97 13.63L20.62 13.42L22.31 13.29L24 13.25L25.69 13.29L27.38 13.42L29.03 13.63L30.65 13.93L32.23 14.31L33.74 14.76L35.18 15.29L36.54 15.9L37.81 16.57L38.98 17.31L40.04 18.11L40.99 18.97L41.8 19.88L42.49 20.84L43.03 21.84L43.43 22.87L43.67 23.93L43.75 24.94L43.68 25.33L43.42 25.62L43.06 25.75L42.67 25.68L42.38 25.42L42.25 25.06L42.19 24.15L41.99 23.31L41.67 22.47L41.22 21.64L40.64 20.82L39.92 20.03L39.09 19.27L38.13 18.55L37.06 17.87L35.89 17.25L34.62 16.68L33.26 16.19L31.83 15.75L30.34 15.4L28.8 15.12L27.22 14.91L25.62 14.79L24 14.75L22.38 14.79L20.78 14.91L19.2 15.12L17.66 15.4L16.17 15.75L14.74 16.19L13.38 16.68L12.11 17.25L10.94 17.87L9.87 18.55L8.91 19.27L8.08 20.03L7.36 20.82L6.78 21.64L6.33 22.47L6.01 23.31L5.81 24.15L5.75 25L5.81 25.85L6.01 26.69L6.33 27.53L6.78 28.36L7.36 29.18L8.08 29.97L8.91 30.73L9.87 31.45L10.94 32.13L12.11 32.75L13.38 33.32L14.74 33.81L16.17 34.25L17.66 34.6L19.2 34.88L20.78 35.09L22.38 35.21L24 35.25L25.62 35.21L27.22 35.09L28.8 34.88L30.34 34.6L31.83 34.25L33.26 33.81L34.62 33.32L35.89 32.75L37.06 32.13L38.13 31.45L39.09 30.73L39.92 29.97L40.64 29.18L41.22 28.36L41.67 27.53L41.99 26.69L42.19 25.85L42.25 24.94ZM13.96 25.2L13.81 25.07L13.85 24.87L14.48 24.48L15.06 24.23L16.26 23.89L17.49 23.73L18.72 23.72L19.95 23.8L24.16 24.43L25.97 24.61L27.85 24.6L30.03 24.3L30.19 24.43L30.15 24.63L29.42 25.09L28.75 25.4L27.38 25.84L26.02 26.08L24.67 26.15L22.72 26.01L18.57 25.27L16.91 25.05L15.81 25.02L14.07 25.19ZM19.96 30.7L19.81 30.56L19.85 30.37L20.38 30.05L21.32 29.7L22.79 29.45L23.78 29.43L24.77 29.48L28.18 29.91L29.66 30.04L31.21 30.02L33.03 29.8L33.19 29.93L33.15 30.13L32.53 30.52L31.97 30.78L30.84 31.16L30.28 31.28L29.16 31.42L28.07 31.44L27.02 31.36L22.33 30.63L21.45 30.59L20.06 30.69ZM24 4L24.53 5.6L24.73 6.67L24.79 7.75L24.73 8.83L24.53 9.9L24 11.5L23.47 9.9L23.27 8.83L23.21 7.75L23.27 6.67L23.47 5.6L24 4Z`,peak:`M4.1 39.28L3.94 39.29L3.8 39.23L3.72 39.1L3.71 38.94L3.77 38.8L6.73 34.31L8.1 32.13L11.24 26.69L14.2 21.1L19.7 10.07L20.4 8.75L20.61 8.48L20.92 8.36L21.25 8.4L21.52 8.61L21.64 8.92L21.6 9.25L21.16 10.68L19.71 14.75L18.2 18.61L16.58 22.27L14.81 25.76L13.53 28.01L12.14 30.19L9.83 33.34L8.12 35.36L7.22 36.35L5.28 38.29L4.23 39.2ZM20.35 8.97L20.45 8.65L20.7 8.42L21.03 8.35L21.35 8.45L21.58 8.7L24.43 13.09L27.63 17.52L30.24 20.89L39.58 32.57L42.41 36.26L43.34 37.51L44.29 38.94L44.29 39.09L44.2 39.22L44.06 39.29L43.91 39.29L43.78 39.2L41.44 37.13L39.19 34.98L35.93 31.69L33.85 29.44L31.85 27.16L29.95 24.84L28.14 22.5L26.44 20.13L24.11 16.55L22.08 12.93L20.92 10.51L20.42 9.3ZM15.3 21.99L15.41 21.82L15.61 21.83L16.73 23.24L17.63 24.12L18.36 24.56L18.9 24.65L19.33 24.52L19.8 24.15L20.14 23.73L20.49 23.17L20.99 22.1L22.25 21.14L23.03 22.26L23.36 23.12L23.84 24.01L24.25 24.44L24.46 24.55L24.68 24.58L24.99 24.51L25.39 24.3L26.11 23.68L26.92 22.7L27.88 21.34L28.08 21.32L28.2 21.48L28.04 22.13L27.66 23.13L27.23 23.99L26.76 24.73L26.23 25.32L25.63 25.77L24.94 26.05L24.57 26.09L23.82 25.99L23.12 25.63L22.52 25.06L22 24.31L21.33 22.84L21.75 22.86L22.65 22.79L22.23 23.67L21.75 24.44L21.21 25.09L20.61 25.6L19.94 25.96L19.21 26.12L18.83 26.12L18.1 25.93L17.42 25.54L17.11 25.27L16.53 24.6L15.99 23.75L15.75 23.25L15.32 22.09Z`,cloud:`M8.3 33.96L8.28 34.11L8.19 34.24L8.04 34.3L7.89 34.28L7.05 33.42L6.47 32.63L6 31.83L5.64 31.03L5.39 30.24L5.25 29.45L5.2 28.68L5.24 27.92L5.37 27.19L5.58 26.49L5.86 25.82L6.21 25.19L6.62 24.6L7.58 23.56L8.69 22.72L9.92 22.09L11.21 21.7L11.87 21.61L12.54 21.59L13.2 21.65L13.85 21.8L13.07 22.47L13.08 21.46L13.37 20.1L13.78 18.82L14.3 17.63L14.93 16.53L15.65 15.54L16.46 14.65L17.33 13.86L18.27 13.18L19.26 12.62L20.29 12.16L21.35 11.82L22.43 11.59L23.52 11.48L24.61 11.49L25.69 11.63L26.75 11.89L27.77 12.27L28.75 12.78L29.66 13.42L30.5 14.19L31.26 15.07L31.91 16.08L32.45 17.21L32.88 18.45L32.71 19.04L33 18.67L34.17 18.62L35.28 18.68L36.32 18.86L37.3 19.13L38.2 19.5L39.02 19.96L39.77 20.5L40.43 21.11L41 21.79L41.48 22.51L41.88 23.28L42.19 24.08L42.41 24.91L42.54 25.76L42.58 26.62L42.54 27.49L42.4 28.35L42.18 29.2L41.87 30.04L41.48 30.85L40.99 31.62L40.42 32.36L39.76 33.05L39.02 33.69L38.19 34.24L38.04 34.3L37.89 34.28L37.76 34.19L37.7 34.04L37.72 33.89L39.12 32.44L39.63 31.75L40.07 31.05L40.42 30.32L40.7 29.59L40.89 28.85L41.01 28.12L41.06 27.39L41.04 26.68L40.94 25.98L40.78 25.31L40.56 24.67L40.27 24.06L39.93 23.5L39.52 22.97L39.06 22.5L38.54 22.08L37.97 21.72L37.34 21.41L36.65 21.17L35.89 21.01L35.08 20.91L34.2 20.9L33.25 20.99L31.29 20.96L30.19 18.17L29.75 17.33L29.25 16.6L28.69 15.96L28.08 15.43L27.42 14.99L26.73 14.63L25.99 14.37L25.23 14.18L24.44 14.09L23.63 14.08L22.82 14.16L22 14.32L21.19 14.57L20.4 14.91L19.63 15.33L18.89 15.84L18.19 16.43L17.54 17.11L16.95 17.88L16.41 18.74L15.95 19.68L15.56 20.72L15.27 21.86L14.93 23.53L13.19 23.81L12.43 23.64L11.54 23.66L10.58 23.88L9.62 24.3L8.7 24.89L7.88 25.65L7.53 26.08L6.95 27.04L6.59 28.13L6.5 28.72L6.48 29.35L6.53 30.01L6.68 30.7L6.91 31.42L7.24 32.18L8.24 33.81ZM12.9 38.17L12.8 38L12.9 37.83L14.75 37.6L18.25 37.35L21.75 37.22L25.25 37.22L28.75 37.35L32.25 37.6L34.1 37.83L34.2 38L34.1 38.17L32.25 38.4L28.75 38.65L25.25 38.78L21.75 38.78L18.25 38.65L14.75 38.4L13 38.2Z`,sun:`M33.2 24L33.16 24.8L33.06 25.6L32.89 26.38L32.65 27.15L32.34 27.89L31.97 28.6L31.54 29.28L31.05 29.91L30.51 30.51L29.91 31.05L29.28 31.54L28.6 31.97L27.89 32.34L27.15 32.65L26.38 32.89L25.6 33.06L24.8 33.16L24 33.2L23.2 33.16L22.4 33.06L21.62 32.89L20.85 32.65L20.11 32.34L19.4 31.97L18.72 31.54L18.09 31.05L17.49 30.51L16.95 29.91L16.46 29.28L16.03 28.6L15.66 27.89L15.35 27.15L15.11 26.38L14.94 25.6L14.84 24.8L14.8 24L14.84 23.2L14.94 22.4L15.11 21.62L15.35 20.85L15.66 20.11L16.03 19.4L16.46 18.72L16.95 18.09L17.49 17.49L18.09 16.95L18.72 16.46L19.4 16.03L20.11 15.66L20.85 15.35L21.62 15.11L22.4 14.94L23.2 14.84L24 14.8L24.8 14.84L25.6 14.94L26.38 15.11L27.15 15.35L27.89 15.66L28.6 16.03L29.28 16.46L29.91 16.95L30.51 17.49L31.05 18.09L31.54 18.72L31.97 19.4L32.34 20.11L32.65 20.85L32.89 21.62L33.06 22.4L33.16 23.2L33.2 24ZM30.8 24L30.7 22.82L30.39 21.67L30.16 21.13L29.57 20.1L28.81 19.19L27.9 18.43L27.4 18.11L26.33 17.61L25.18 17.3L24 17.2L22.82 17.3L21.67 17.61L21.13 17.84L20.1 18.43L19.19 19.19L18.43 20.1L18.11 20.6L17.61 21.67L17.3 22.82L17.2 24L17.3 25.18L17.61 26.33L17.84 26.87L18.43 27.9L19.19 28.81L20.1 29.57L21.13 30.16L22.24 30.57L23.41 30.77L24 30.8L25.18 30.7L26.33 30.39L26.87 30.16L27.9 29.57L28.81 28.81L29.57 27.9L30.16 26.87L30.57 25.76L30.7 25.18L30.8 24ZM24 3L24.43 5.24L24.59 6.74L24.64 8.25L24.59 9.76L24.43 11.26L24 13.5L23.57 11.26L23.41 9.76L23.36 8.25L23.41 6.74L23.57 5.24L24 3ZM38.85 9.15L37.89 10.91L37.13 11.97L36.26 12.93L35.3 13.79L34.24 14.56L32.49 15.51L33.44 13.76L34.21 12.7L35.07 11.74L36.03 10.87L37.09 10.11L38.85 9.15ZM45 24L42.76 24.43L41.26 24.59L39.75 24.64L38.24 24.59L36.74 24.43L34.5 24L36.74 23.57L38.24 23.41L39.75 23.36L41.26 23.41L42.76 23.57L45 24ZM38.85 38.85L37.09 37.89L36.03 37.13L35.07 36.26L34.21 35.3L33.44 34.24L32.49 32.49L34.24 33.44L35.3 34.21L36.26 35.07L37.13 36.03L37.89 37.09L38.85 38.85ZM24 45L23.57 42.76L23.41 41.26L23.36 39.75L23.41 38.24L23.57 36.74L24 34.5L24.43 36.74L24.59 38.24L24.64 39.75L24.59 41.26L24.43 42.76L24 45ZM9.15 38.85L10.11 37.09L10.87 36.03L11.74 35.07L12.7 34.21L13.76 33.44L15.51 32.49L14.56 34.24L13.79 35.3L12.93 36.26L11.97 37.13L10.91 37.89L9.15 38.85ZM3 24L5.24 23.57L6.74 23.41L8.25 23.36L9.76 23.41L11.26 23.57L13.5 24L11.26 24.43L9.76 24.59L8.25 24.64L6.74 24.59L5.24 24.43L3 24ZM9.15 9.15L10.91 10.11L11.97 10.87L12.93 11.74L13.79 12.7L14.56 13.76L15.51 15.51L13.76 14.56L12.7 13.79L11.74 12.93L10.87 11.97L10.11 10.91L9.15 9.15Z`,moon:`M29.1 6.17L27.92 6.35L26.76 6.63L25.63 7.02L24.54 7.5L23.5 8.07L22.51 8.74L21.59 9.5L20.73 10.33L19.96 11.23L19.26 12.2L18.66 13.23L18.15 14.31L17.73 15.43L17.42 16.58L17.21 17.75L17.11 18.94L17.11 20.13L17.22 21.32L17.44 22.49L17.76 23.64L18.17 24.76L18.69 25.83L19.3 26.86L20 27.82L20.78 28.72L21.64 29.55L22.57 30.3L23.56 30.96L24.6 31.53L25.7 32.01L28.64 40.5L27.25 40.94L25.83 41.26L24.38 41.44L22.92 41.5L21.47 41.43L20.02 41.23L18.6 40.9L17.21 40.45L15.87 39.88L14.58 39.19L13.36 38.39L12.22 37.49L11.16 36.49L10.19 35.4L9.32 34.23L8.56 32.98L7.91 31.68L7.38 30.32L6.97 28.92L6.69 27.49L6.53 26.04L6.51 24.58L6.61 23.12L6.84 21.68L7.19 20.27L7.67 18.89L8.27 17.56L8.99 16.29L9.81 15.09L10.74 13.96L11.76 12.92L12.87 11.97L14.06 11.13L15.32 10.4L16.64 9.77L18.01 9.27L19.42 8.89L20.86 8.64L22.31 8.51L23.77 8.52L25.22 8.65L26.66 8.91L28.06 9.3L29.43 9.8L30.75 10.43ZM36.5 17L36.46 17.33L36.35 17.65L36.17 17.94L35.94 18.17L35.65 18.35L35.33 18.46L35 18.5L34.67 18.46L34.35 18.35L34.06 18.17L33.83 17.94L33.65 17.65L33.54 17.33L33.5 17L33.54 16.67L33.65 16.35L33.83 16.06L34.06 15.83L34.35 15.65L34.67 15.54L35 15.5L35.33 15.54L35.65 15.65L35.94 15.83L36.17 16.06L36.35 16.35L36.46 16.67L36.5 17ZM41.1 25L40.99 25.48L40.69 25.86L40.48 25.99L40 26.1L39.52 25.99L39.14 25.69L39.01 25.48L38.9 25L39.01 24.52L39.31 24.14L39.52 24.01L40 23.9L40.48 24.01L40.69 24.14L40.99 24.52L41.1 25Z`,pin:`M24.6 42.99L24.52 43.29L24.31 43.52L24.01 43.6L23.71 43.52L23.48 43.31L20.22 38.34L14.07 29.51L12.51 26.94L11.63 25.24L10.92 23.52L10.38 21.76L10.03 19.92L9.94 18.97L9.91 17.97L10.01 15.88L10.34 13.9L10.89 12.08L11.64 10.42L12.57 8.93L13.66 7.61L14.89 6.46L16.24 5.49L17.68 4.7L19.2 4.09L20.77 3.65L22.37 3.39L24 3.3L25.63 3.39L27.23 3.65L28.8 4.09L30.32 4.7L31.76 5.49L33.11 6.46L34.34 7.61L35.43 8.93L36.36 10.42L37.11 12.08L37.66 13.9L37.99 15.88L38.09 17.97L37.97 19.92L37.82 20.85L37.37 22.65L37.08 23.52L36.37 25.24L35 27.79L33.34 30.38L27.78 38.34L24.52 43.31L24.29 43.52L23.99 43.6L23.69 43.52L23.48 43.29L23.4 42.99L23.48 42.69L25.01 39.98L26.51 37.51L31.21 30.26L32.83 27.64L34.15 25.2L34.84 23.62L35.12 22.84L35.56 21.27L35.72 20.48L35.83 19.67L35.91 18.03L35.78 16.13L35.46 14.43L34.97 12.9L34.33 11.52L33.54 10.3L32.63 9.22L31.62 8.29L30.5 7.5L29.3 6.86L28.04 6.35L26.72 5.99L25.37 5.77L24 5.7L22.63 5.77L21.28 5.99L19.96 6.35L18.7 6.86L17.5 7.5L16.38 8.29L15.37 9.22L14.46 10.3L13.67 11.52L13.03 12.9L12.54 14.43L12.22 16.13L12.09 18.03L12.17 19.67L12.28 20.48L12.63 22.06L13.16 23.62L13.85 25.2L15.17 27.64L16.79 30.26L21.49 37.51L22.99 39.98L24.52 42.69ZM29.3 17.5L29.22 18.42L28.98 19.31L28.59 20.15L28.06 20.91L27.75 21.25L27.41 21.56L26.65 22.09L25.81 22.48L24.92 22.72L24 22.8L23.08 22.72L22.19 22.48L21.35 22.09L20.59 21.56L20.25 21.25L19.94 20.91L19.41 20.15L19.02 19.31L18.78 18.42L18.7 17.5L18.78 16.58L19.02 15.69L19.41 14.85L19.94 14.09L20.25 13.75L20.96 13.16L21.76 12.7L22.63 12.38L23.54 12.22L24 12.2L24.46 12.22L25.37 12.38L26.24 12.7L27.04 13.16L27.75 13.75L28.34 14.46L28.59 14.85L28.98 15.69L29.22 16.58L29.3 17.5ZM27.5 17.5L27.45 16.89L27.17 16.02L26.87 15.49L26.47 15.03L26.01 14.63L25.48 14.33L24.61 14.05L24 14L23.09 14.12L22.52 14.33L21.99 14.63L21.53 15.03L21.13 15.49L20.83 16.02L20.55 16.89L20.5 17.5L20.55 18.11L20.71 18.7L20.97 19.25L21.53 19.97L21.99 20.37L22.52 20.67L23.39 20.95L24 21L24.61 20.95L25.2 20.79L25.75 20.53L26.47 19.97L26.87 19.51L27.17 18.98L27.45 18.11L27.5 17.5Z`},e2=e=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${Ey[e]}"/></svg>`,Y=e=>document.getElementById(e),t2=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r},n2=[`rise`,`land`,`undo`,`wind`,`roll`,`aim`,`photo`,`menu`,`look`,`sun`,`moon`],r2=e=>`<i class="g" style="--n:${n2.indexOf(e)}"></i>`,i2=180/Math.PI*2.3,a2={起飞:`rise`,降落:`land`,取消降落:`undo`},o2=(()=>{try{return self!==top}catch{return!0}})(),s2=e=>e<1e3?`${Math.round(e/10)*10} 米`:`${(e/1e3).toFixed(1)} 公里`,c2=class e{constructor(){q(this,`pad`,Y(`pad`)),q(this,`onAction`,()=>{}),q(this,`onSettings`,()=>{}),q(this,`onPanel`,()=>{}),q(this,`onSound`,()=>{}),q(this,`buttons`,{}),q(this,`stick`,Y(`stick`)),q(this,`speedArc`,void 0),q(this,`toastTimer`,0),q(this,`bare`,!1),q(this,`s`,void 0),q(this,`calmTimer`,0),q(this,`stickOn`,!1),q(this,`half`,100),q(this,`marks`,[]),q(this,`goal`,``),q(this,`shown`,{v:-1,h:-1,belt:NaN,arc:-1,air:!1,aim:``}),q(this,`placeTimer`,0),q(this,`flyLabel`,``),q(this,`minute`,-1),q(this,`dragging`,!1),q(this,`presets`,[]);let e=(e,t,n,r,i=``)=>{let a=t2(`button`,`k ${e}`);a.type=`button`,a.setAttribute(`aria-label`,t),a.title=t,a.innerHTML=n+(i?`<span>${i}</span>`:``);let o=!1;e!==`photo`&&e!==`menu`&&e!==`time`&&a.addEventListener(`pointerdown`,t=>{t.preventDefault(),o=!0,this.onAction(e)}),a.addEventListener(`click`,()=>{o||this.onAction(e),o=!1}),r.append(a),this.buttons[e]=a};e(`time`,`调节时间`,r2(`sun`),Y(`corner`),`时间`),e(`freelook`,`环视`,r2(`look`),Y(`tools`),`环视`),e(`photo`,`摄影`,r2(`photo`),Y(`tools`),`摄影`),e(`menu`,`菜单`,r2(`menu`),Y(`tools`),`菜单`),e(`cruise`,`巡航`,r2(`wind`),Y(`acts`),`巡航`),e(`roll`,`翻滚`,r2(`roll`),Y(`acts`),`翻滚`),e(`recenter`,`镜头复位`,r2(`aim`),Y(`acts`),`复位`),e(`fly`,`起飞`,`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48.6" pathLength="100"/></svg>${r2(`rise`)}`,Y(`acts`),`起飞`),this.speedArc=this.buttons.fly.querySelector(`circle`),Y(`arc`).querySelector(`i`).innerHTML=r2(`sun`)+r2(`moon`);for(let e of[`pointerdown`,`keydown`])document.addEventListener(e,e=>{e.target instanceof Element&&e.target.id===`pad`||this.wake()},{passive:!0,capture:!0});document.addEventListener(`click`,e=>{e.target instanceof Element&&e.target.closest(`.list button,.btn,[role=tab],#panel input,#pins button`)&&this.onSound(e.target.closest(`.list button,.btn`)?`ok`:`move`)},!0)}wake(e=6e3){Y(`hud`).classList.remove(`calm`),clearTimeout(this.calmTimer),this.calmTimer=window.setTimeout(()=>Y(`hud`).classList.add(`calm`),e)}progress(e,t){let n=Math.round(e*100);Y(`bar`).firstElementChild.style.transform=`scaleX(${e})`,Y(`bar`).setAttribute(`aria-valuenow`,String(n)),Y(`msg`).textContent=t}ready(e){Y(`load`).hidden=!0,Y(`err`).hidden=!0,Y(`go`).hidden=!1,Y(`resume`).hidden=!e}loading(){Y(`load`).hidden=!1,Y(`err`).hidden=Y(`go`).hidden=!0}error(e,t){Y(`load`).hidden=Y(`go`).hidden=!0,Y(`err`).hidden=!1,Y(`err`).firstElementChild.textContent=e;let n=(e,t)=>{Y(e).hidden=!t,Y(e).onclick=t??null};n(`retry`,t.retry),n(`simple`,t.simple),n(`copy`,t.copy?()=>void this.copy(location.href,`链接已复制，请粘贴到系统浏览器打开`):void 0)}onStart(e,t){Y(`start`).onclick=()=>e(!1),Y(`resume`).onclick=()=>e(!0),Y(`setup`).onclick=t}live(){Y(`cover`).classList.add(`live`)}closeCover(){Y(`cover`).classList.add(`gone`),Y(`hud`).hidden=!1,this.wake(16e3)}hint(e){Y(`lead`).textContent=e}apply(e){this.s=e,document.body.classList.toggle(`left`,e.leftHanded),document.documentElement.style.setProperty(`--touch`,String(e.touchOpacity)),Y(`stats`).hidden=!e.stats,this.restStick()}restStick(){let e=this.pad.clientWidth||innerWidth,t=this.pad.clientHeight||innerHeight,n=getComputedStyle(document.documentElement),r=e=>parseFloat(n.getPropertyValue(e))||0,i=this.s.leftHanded?e-116-r(`--r`):116+r(`--l`);this.stick.style.transform=`translate(${i}px,${t-108}px)`,this.stick.lastElementChild.style.transform=``,this.stick.classList.remove(`on`,`full`)}drawStick(e){e.y>.3&&this.tipDone(`move`),e.active?(this.stickOn=!0,this.stick.style.transform=`translate(${e.ox}px,${e.oy}px)`,this.stick.lastElementChild.style.transform=`translate(${e.x*44}px,${-e.y*44}px)`,this.stick.classList.add(`on`),this.stick.classList.toggle(`full`,e.full)):this.stickOn&&(this.stickOn=!1,this.restStick())}relayout(){this.s&&this.restStick(),this.half=Y(`compass`).clientWidth/2||this.half}tips(e){for(let t of[`move`,`look`])Y(`tip-${t}`).hidden=!e;this.buttons.fly.classList.toggle(`hey`,e),Y(`hud`).classList.toggle(`learn`,e),e&&setTimeout(()=>Y(`hud`).classList.remove(`learn`),24e3)}tipDone(e){let t=Y(`tip-${e}`);t.hidden||=!0}setGoal(e){this.goal=e;for(let t of this.marks)t.el.classList.toggle(`goal`,t.at?.name===e)}landmarks(e){for(let e of this.marks)e.el.remove();let t=Y(`compass`);this.marks=[[`北`,0],[`西`,90],[`南`,180],[`东`,-90]].map(([e,n])=>{let r=t2(`em`,``,e);return t.append(r),{at:null,bearing:n*Math.PI/180,el:r,x:NaN,d:0}});for(let n of e){let e=t2(`i`);e.innerHTML=e2(n.icon),t.append(e),this.marks.push({at:n,bearing:0,el:e,x:NaN,d:0})}}flight(e){let t=this.shown,n=Math.round(e.speed*3.6),r=Math.round(e.altitude);n!==t.v&&(t.v=n,Y(`speed`).firstElementChild.textContent=String(n)),r!==t.h&&(t.h=r,Y(`alt`).firstElementChild.textContent=String(r));let i=Math.round(G(e.speed/e.max,0,1)*200)/2;i!==t.arc&&(t.arc=i,this.speedArc.style.strokeDasharray=`${i} 200`,this.speedArc.style.opacity=i?`1`:`0`),e.air!==t.air&&(t.air=e.air,Y(`dial`).classList.toggle(`air`,e.air),e.air&&this.buttons.fly.classList.remove(`hey`));let a=Math.round(e.heading*i2*2)/2;a!==t.belt&&(t.belt=a,Y(`belt`).style.transform=`translateX(${(a%34.5+34.5)%34.5-34.5}px)`);let o=this.half,s=``,c=26;for(let t of this.marks){t.at&&(t.bearing=Math.atan2(e.x-t.at.x,e.z-t.at.z),t.d=Math.hypot(e.x-t.at.x,e.z-t.at.z));let n=t.at!==null&&t.at.name===this.goal,r=t.bearing-e.heading,i=Math.round(-Math.atan2(Math.sin(r),Math.cos(r))*i2*2)/2;n&&(i=G(i,-o+14,o-14));let a=t.at!==null&&t.d<t.at.r*.4||!n&&t.at!==null&&this.marks.some(e=>e!==t&&e.at&&Math.abs(e.x-i)<21&&(e.at.name===this.goal||e.d<t.d));t.at&&!a&&Math.abs(i)<c&&(c=Math.abs(i),s=`${t.at.name}  ${s2(t.d)}`),i!==t.x&&(t.x=i,t.el.style.transform=`translateX(${G(i,-o-20,o+20)}px)`);let l=a||Math.abs(i)>o+14?`0`:`1`;t.el.style.opacity!==l&&(t.el.style.opacity=l)}s!==t.aim&&(t.aim=s,s&&(Y(`aim`).textContent=s),Y(`aim`).classList.toggle(`on`,s!==``))}place(e,t){let n=Y(`place`);n.firstElementChild.textContent=e,n.lastElementChild.textContent=t,n.classList.remove(`on`),n.offsetWidth,n.classList.add(`on`),clearTimeout(this.placeTimer),this.placeTimer=window.setTimeout(()=>n.classList.remove(`on`),5200)}state(e){if(e.fly!==this.flyLabel){this.flyLabel=e.fly;let t=this.buttons.fly;t.querySelector(`.g`).style.setProperty(`--n`,String(n2.indexOf(a2[e.fly]))),t.lastElementChild.textContent=e.fly===`取消降落`?`取消`:e.fly,t.setAttribute(`aria-label`,e.fly)}let t=(e,t)=>{this.buttons[e].classList.contains(`on`)!==t&&(this.buttons[e].classList.toggle(`on`,t),this.buttons[e].setAttribute(`aria-pressed`,String(t)))};t(`cruise`,e.cruise),t(`freelook`,e.freelook),this.buttons.roll.classList.toggle(`off`,!e.air)}toggleBare(){this.bare=!this.bare,Y(`hud`).classList.toggle(`bare`,this.bare),Y(`place`).hidden=this.bare,this.bare&&this.toast(`界面已隐藏，双击画面可恢复`)}get isBare(){return this.bare}toast(e,t=2600){Y(`toast`).textContent=e,Y(`toast`).classList.add(`on`),clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>Y(`toast`).classList.remove(`on`),t)}stats(e){Y(`stats`).textContent=e}auto(e,t){Y(`auto`).hidden=e===null,e!==null&&(Y(`auto`).firstElementChild.textContent=e),t&&(Y(`auto`).lastElementChild.onclick=t)}cover(){Y(`hud`).classList.toggle(`off`,!Y(`menu`).hidden||!Y(`photo`).hidden||!Y(`rotate`).hidden)}sky(e){let t=!Y(`sky`).hidden;Y(`sky`).hidden=!e;for(let t of[`hud`,`photo`])Y(t).classList.toggle(`sky`,e!==null);if(Y(`place`).classList.remove(`on`),!e){t&&this.onSound(`back`);return}this.onSound(`open`);let n=Y(`arc`).querySelector(`input`),r=Y(`times`),i=r.querySelector(`input`);if(!this.presets.length)for(let[e,t]of av){let n=t2(`button`,``,e);n.type=`button`,r.insertBefore(n,i.parentElement),this.presets.push([n,t])}for(let[t,n]of this.presets)t.onclick=()=>{this.onSound(`move`);for(let[e]of this.presets)e.classList.toggle(`on`,e===t);e.go(n,!1)};let a=()=>{for(let[e]of this.presets)e.classList.remove(`on`)};a(),n.onpointerdown=()=>{this.dragging=!0},n.onpointerup=n.onpointercancel=()=>{this.dragging=!1},n.oninput=()=>{a(),e.go(Number(n.value),!0)},i.checked=e.held,i.onchange=()=>{this.onSound(`move`),e.hold(i.checked)},r.querySelector(`.btn`).onclick=e.done,this.minute=-1}get skyOpen(){return!Y(`sky`).hidden}hour(e){let t=Math.floor(e),n=t<360||t>=1080;if(t===this.minute||(this.minute=t,this.buttons.time.querySelector(`.g`).style.setProperty(`--n`,String(n2.indexOf(n?`moon`:`sun`))),!this.skyOpen))return;let r=Y(`arc`),i=r.querySelector(`input`),a=r.querySelector(`i`),o=`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`;Y(`hour`).firstElementChild.textContent=ov(t),Y(`hour`).lastElementChild.textContent=o,this.dragging||(i.value=String(t)),i.setAttribute(`aria-valuetext`,`${ov(t)} ${o}`),a.style.transform=`translate(${(t/1440*r.clientWidth).toFixed(1)}px,${(46+34*Math.cos(t/720*Math.PI)).toFixed(1)}px)`,a.classList.toggle(`night`,n)}rotate(e){Y(`rotate`).hidden=!e,this.cover()}snapshot(e){let t=document.querySelector(`#menu .veil`);t.width=96,t.height=Math.max(1,Math.round(96*e.height/Math.max(1,e.width)));let n=t.getContext(`2d`);n.filter=`blur(1.5px)`,n.drawImage(e,0,0,t.width,t.height),document.documentElement.style.setProperty(`--veil`,`url(${t.toDataURL(`image/jpeg`,.8)})`)}menu(e){let t=!Y(`menu`).hidden;if(Y(`menu`).hidden=!e,this.cover(),!e)return;t||this.onSound(`open`),Y(`trip`).textContent=e.trip,Y(`items`).replaceChildren(...e.items.map(([e,t])=>{let n=t2(`button`,``,e);return n.type=`button`,n.onclick=t,n})),Y(`items`).firstElementChild.focus({preventScroll:!0});let{ext:n}=e.chart,r=(e,t)=>`${50+(e-t)/n.half*50}%`,i=()=>{if(Y(`menu`).hidden)return;let t=Y(`chart`).querySelector(`canvas`);t.width=t.height=e.chart.canvas.width,e.chart.work(14)?t.getContext(`2d`).drawImage(e.chart.canvas,0,0):requestAnimationFrame(i),Y(`chart`).classList.toggle(`done`,e.chart.done)};i();let a=Y(`pins`),o=t=>{let n=e.marks.find(e=>e.name===t);Y(`legend`).textContent=n?`罗盘已指向${n.name}，${s2(Math.hypot(n.x-e.me.x,n.z-e.me.z))}`:`轻点地图上的地名，罗盘会为你指路`};a.replaceChildren(...e.marks.map(t=>{let i=t2(`button`,e.seen.has(t.name)?`seen`:``);i.type=`button`,i.style.left=r(t.x,n.x),i.style.top=r(t.z,n.z),i.innerHTML=`${e2(t.icon)}<span>${t.name}</span>`;let s=()=>i.classList.toggle(`goal`,this.goal===t.name);return i.onclick=()=>{e.setGoal(this.goal===t.name?``:t.name);for(let e of a.children)e.dispatchEvent(new Event(`goal`));o(this.goal)},i.addEventListener(`goal`,s),s(),i}));let s=t2(`i`,`me`);s.style.left=r(G(e.me.x,n.x-n.half*.96,n.x+n.half*.96),n.x),s.style.top=r(G(e.me.z,n.z-n.half*.96,n.z+n.half*.96),n.z),s.style.rotate=`${-e.me.heading}rad`,a.append(s),o(this.goal)}photo(e,t){if(Y(`photo`).hidden=!e,this.cover(),Y(`photo`).classList.remove(`bare`,`flash`),Y(`place`).hidden=e||this.bare,t)for(let e of Y(`photo`).querySelectorAll(`button`))e.onclick=()=>{let n=e.dataset.a;n===`bare`?(Y(`photo`).classList.add(`bare`),this.toast(`轻点画面恢复按钮`,1500)):(n===`shot`&&(Y(`photo`).classList.remove(`flash`),Y(`photo`).offsetWidth,Y(`photo`).classList.add(`flash`)),t(n))}}get photoBare(){return Y(`photo`).classList.contains(`bare`)}photoShow(){Y(`photo`).classList.remove(`bare`)}open(e,t,n){let r=Y(e),i=t2(`header`),a=t2(`button`,`btn`,`完成`);a.type=`button`,a.onclick=()=>r.close(),i.append(t2(`h2`,``,t),a);let o=t2(`div`,`body`);o.append(...n),r.replaceChildren(i,o),r.onclose=()=>{r.replaceChildren(),this.onSound(`back`),this.onPanel(!1)},r.open||(this.onPanel(!0),r.showModal()),r.scrollTop=0}close(){for(let e of[`panel`,`result`]){let t=Y(e);t.open&&t.close()}}buttonsRow(e){let t=document.createElement(`div`);t.className=`row-end`;for(let[n,r,i]of e){let e=t2(`button`,i?`btn quiet`:`btn`,n);e.type=`button`,e.onclick=r,t.append(e)}return t}showPhoto(e,t){let n=URL.createObjectURL(e),r=new Image;r.src=n,r.alt=`刚拍下的照片`;let i=`旷野之境-${new Date().toISOString().slice(0,19).replace(/[:T]/g,`-`)}.png`,a=t2(`figure`);a.append(r,t2(`figcaption`,``,t));let o=t2(`div`,`aside`);o.append(t2(`p`,``,`长按照片可以保存到相册。`));let s=[],c=new File([e],i,{type:`image/png`});navigator.canShare?.({files:[c]})&&s.push([`分享或保存`,()=>void navigator.share({files:[c]}).catch(()=>{})]),o2||s.push([`下载`,()=>this.download(n,i),s.length>0]),o.append(this.buttonsRow(s)),this.open(`result`,`照片`,[a,o]),Y(`result`).addEventListener(`close`,()=>URL.revokeObjectURL(n),{once:!0})}download(e,t){let n=document.createElement(`a`);n.href=e,n.download=t,n.click()}async copy(e,t){try{await navigator.clipboard.writeText(e),this.toast(t)}catch{let n=document.createElement(`textarea`);n.value=e,(document.querySelector(`dialog[open]`)??document.body).append(n),n.select();let r=!1;try{r=document.execCommand(`copy`)}catch{}n.remove(),this.toast(r?t:`此浏览器不允许复制，请手动选择`)}}showReport(e){let t=[[`全程`,e.total],[`前 3 分钟`,e.first3min],[`后 3 分钟`,e.last3min],...Object.entries(e.bySegment)],n=document.createElement(`table`),r=(e,t)=>{let r=document.createElement(`tr`);for(let n of e){let e=document.createElement(t);e.textContent=n,r.append(e)}n.append(r)};r([`路段`,`时长`,`平均帧率`,`1% Low`,`P99 毫秒`,`最长毫秒`],`th`);for(let[e,n]of t)n&&r([e,`${Math.round(n.seconds)} 秒`,n.avgFps.toFixed(1),n.low1Fps.toFixed(1),n.p99Ms.toFixed(1),n.maxMs.toFixed(0)],`td`);let i=document.createElement(`div`);i.className=`scroll`,i.append(n);let a=document.createElement(`p`);a.textContent=`内部短边 ${JSON.stringify(e.internalShortSide)}，超过 34 毫秒的帧 ${e.hitches.length} 次。完整日志含设备、画质和卡顿坐标。`;let o=JSON.stringify(e,null,1);this.open(`result`,`帧率结果`,[i,a,this.buttonsRow([[`复制日志`,()=>void this.copy(o,`日志已复制`)],...o2?[]:[[`下载日志`,()=>{let e=URL.createObjectURL(new Blob([o],{type:`application/json`}));this.download(e,`wild-horizon-perf.json`),setTimeout(()=>URL.revokeObjectURL(e),5e3)},!0]]])])}settings(t,n){let r={...t},i=()=>this.onSettings({...r}),a=(e,t,n)=>{let r=document.createElement(`label`);r.className=`opt`;let i=document.createElement(`span`);if(i.textContent=e,n){let e=document.createElement(`small`);e.textContent=n,i.append(e)}return r.append(i,t),r},o=(e,t,n)=>{let a=document.createElement(`input`);a.type=`range`,a.min=String(t),a.max=String(n),a.step=`0.05`,a.value=String(r[e]);let o=()=>a.style.setProperty(`--v`,String((Number(a.value)-t)/(n-t)));return a.oninput=()=>{r[e]=Number(a.value),o(),i()},o(),a},s=e=>{let t=document.createElement(`input`);return t.type=`checkbox`,t.checked=r[e],t.onchange=()=>{r[e]=t.checked,i()},t},c=(e,t,n,a)=>{let o=document.createElement(`fieldset`);o.className=`opt pick`;let s=document.createElement(`legend`);if(s.textContent=t,a){let e=document.createElement(`small`);e.textContent=a,s.append(e)}let c=document.createElement(`div`);for(let[t,a]of n){let n=document.createElement(`label`),o=document.createElement(`input`);o.type=`radio`,o.name=e,o.checked=r[e]===t,o.onchange=()=>{r[e]=t,i()};let s=document.createElement(`span`);s.textContent=a,n.append(o,s),c.append(n)}return o.append(s,c),o},l=(e,t,n,r)=>{let i=document.createElement(`button`);return i.type=`button`,i.className=`btn`,i.textContent=n,i.onclick=r,a(e,i,t)},u=t2(`input`);u.type=`checkbox`,u.checked=n.first,u.onchange=()=>n.setFirst(u.checked);let d=document.createElement(`small`);d.textContent=n.info;let f=document.createElement(`a`);f.href=`./licenses.txt`,f.target=`_blank`,f.rel=`noopener`,f.textContent=`素材与开源许可`;let p=document.createElement(`p`);p.className=`foot`,p.append(d,f);let m=[[`hand`,`操控`,`aim`,[a(`转向灵敏度`,o(`sensitivity`,.3,2.5)),a(`左手转向布局`,s(`leftHanded`),`摇杆换到右侧`),a(`上下反转`,s(`invertY`)),a(`贴地辅助`,s(`assist`),`低飞时自动顺着坡面抬升`),a(`按键透明度`,o(`touchOpacity`,.1,1))]],[`lens`,`镜头`,`photo`,[a(`镜头距离`,o(`zoom`,.6,2),`也可以在转向区双指捏合`),a(`转弯侧倾`,o(`bank`,0,1)),a(`第一人称`,u),a(`运动模糊`,o(`blur`,0,1),`流畅档不启用`)]],[`sound`,`声音`,`wind`,[a(`音乐`,o(`music`,0,1)),a(`环境`,o(`ambience`,0,1),`风声、浪声和雨声`),a(`动作`,o(`effects`,0,1),`起落、脚步和水花`)]],[`pic`,`画面`,`peak`,[c(`quality`,`画质`,[[`auto`,`自动`],[`low`,`流畅`],[`balanced`,`均衡`],[`high`,`高清`]],`自动会按这台手机的流畅度选择`),c(`resolution`,`清晰度`,[[0,`自动`],[720,`720p`],[900,`900p`],[1080,`1080p`]]),c(`fps`,`帧率`,[[60,`60 帧`],[30,`30 帧`],[0,`不限`]],`30 帧更省电，不限仅供测试`),a(`显示帧率`,s(`stats`))]],[`misc`,`其他`,`flower`,[...n.full?[l(`全屏`,`隐藏浏览器边栏`,`打开`,n.full)]:[],...n.auto?[l(`自动路线测帧`,`沿固定路线自动飞行并记录帧率`,`开始`,n.auto)]:[],p]]],h=document.createElement(`div`);h.className=`tabs`,h.setAttribute(`role`,`tablist`);let g=m.map(([t,n,r,i],a)=>{let o=document.createElement(`button`);o.type=`button`,o.id=`tab-${t}`,o.className=t,o.setAttribute(`role`,`tab`),o.setAttribute(`aria-controls`,`page-${t}`),o.innerHTML=`${e2(r)}<span>${n}</span>`;let s=document.createElement(`section`);return s.id=`page-${t}`,s.setAttribute(`role`,`tabpanel`),s.setAttribute(`aria-labelledby`,o.id),s.append(...i),o.onclick=()=>_(a),o.onkeydown=t=>{let n={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[t.key];n&&(t.preventDefault(),_((a+n+m.length)%m.length),h.children[e.page].focus())},h.append(o),s}),_=t=>{e.page=t,g.forEach((e,n)=>{e.hidden=n!==t;let r=h.children[n];r.setAttribute(`aria-selected`,String(n===t)),r.tabIndex=n===t?0:-1})};_(e.page),this.open(`panel`,`设置`,[h,...g])}};q(c2,`page`,0);var l2=`modulepreload`,u2=function(e,t){return new URL(e,t).href},d2={},f2={},p2=function(e){return e.pathname.endsWith(`.css`)},m2=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},h2=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=u2(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=p2(i);return m2(d2,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?f2[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:l2,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete f2[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(f2[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},g2=Object.values(Object.assign({"../../world/index.ts":()=>h2(()=>import(`./world-CWyiyjem.js`),[],import.meta.url)}))[0];async function _2(e){return g2&&e!==`standin`?{kind:`world`,create:(await g2()).createWorld}:{kind:`standin`,create:(await h2(async()=>{let{createWorld:e}=await import(`./world-C3o8Lz0z.js`);return{createWorld:e}},[],import.meta.url)).createWorld}}var v2=class{constructor(e){q(this,`last`,0),q(this,`world`,void 0),this.world=e}at(e,t){let n=this.world.sample(e,t),r=Number.isFinite(n.groundY)?n.groundY:this.last;this.last=r;let i=n.waterY!==null&&Number.isFinite(n.waterY)&&n.waterY>r?n.waterY:null;return{y:i??r,ground:r,water:i}}height(e,t){return this.at(e,t).y}normal(e,t,n,r=.8){let i=(this.height(e+r,t)-this.height(e-r,t))/(2*r),a=(this.height(e,t+r)-this.height(e,t-r))/(2*r),o=1/Math.hypot(i,1,a);n.x=-i*o,n.y=o,n.z=-a*o}},y2=new URLSearchParams(location.search),b2=new URL(`./`,document.baseURI).href,x2=0,S2=new sv,C2=/MicroMessenger|QQ\/|Weibo|DingTalk|AlipayClient|aweme|BytedanceWebview|NewsArticle/i.test(navigator.userAgent),w2=.0052,X=new c2,T2=document.getElementById(`view`),Z=function(e=mv()){let t=hv(e,lv);if(t.quality===`low`&&t.picked!==!0&&delete t.quality,Object.keys(t).length)return _v(t);let{touchOpacity:n,...r}=hv(e,uv);return r.quality===`low`&&delete r.quality,_v(r)}();X.apply(Z);var E2=new Set,e4=new l1;X.onSound=e=>e4.ui(e);var t4=new sy,n4=new ty,r4=new py,i4=ny(),a4=new z,o4=new z,s4={controllableMs:0},Q,$=null,c4=!1,l4=60,u4=null,d4=null;async function f4(e,t){let n=await fetch(e);if(!n.ok)throw Error(`资源加载失败（${n.status}）`);let r=Number(n.headers.get(`content-length`))||18e5,i=e=>Uint8Array.from(atob(JSON.parse(e).base64),e=>e.charCodeAt(0)).buffer;if(!n.body)return i(await n.text());let a=n.body.getReader(),o=[],s=0;for(;;){let{done:e,value:n}=await a.read();if(e)break;o.push(n),s+=n.length,t(Math.min(1,s/r))}let c=new Uint8Array(s),l=0;for(let e of o)c.set(e,l),l+=e.length;return i(new TextDecoder().decode(c))}async function p4(e){X.loading(),y6=!1;let t=+!!u4,n=0,r=`正在加载旅行者`,i=performance.now(),a=()=>{i=performance.now(),X.progress(.25*t+.65*n,`${r}…`)};a();let o=(Number(y2.get(`stall`))||45)*1e3,s=setInterval(()=>{document.hidden?i=performance.now():performance.now()-i>o&&(clearInterval(s),X.error(`网络很慢，加载停住了。可以换个网络，或重新加载试试。`,{retry:()=>location.reload()}))},1e3);try{let i=d4?null:b1(`${b2}app/`);i?.catch(()=>{}),u4??=await f4(`${b2}app/traveler.json`,e=>{t=e,a()}),d4??=await i,t=1,r=`正在铺开草原与海湾`,a();let{kind:o,create:c}=await _2(e??(y2.get(`world`)===`standin`?`standin`:void 0));$?.fx.dispose(),$?.world.dispose(),$&&Q.scene.remove($.traveler.group),$=null;let l=await c({scene:Q.scene,quality:b4(),seed:42,assetBase:`${b2}world/`,onProgress:(e,t)=>{n=t>0?G(e/t,0,1):n,a()}});clearInterval(s),x2=0;let u=Sv();S2.held=u!==null,S2.set(u??720);let d=new v2(l),f=new _1(d);f.place(l.spawn.x,l.spawn.z,0),f.range=ev[o];let p=new S0(u4,d4);Q.scene.add(p.group),$={kind:o,world:l,probe:d,flyer:f,traveler:p,rig:new y1(Q.camera,d),fx:new ey(Q.scene,C0[o]),chart:new Ty((e,t)=>d.at(e,t),E0)},X.landmarks(w0[o]),X.progress(.94,`正在预热画面…`),w4(),u6(1/60),await Q.renderer.compileAsync(Q.scene,Q.camera).catch(()=>{}),Q.prime(),Q.render(1/60),X.progress(1,`准备好了`),s4.controllableMs=Math.round(performance.now()),X.ready(Cv(o,42)!==null),X.live(),y6=!0,C2?X.hint(`当前是应用内浏览器。若有卡顿或没有声音，请用系统浏览器打开。`):o===`standin`&&X.hint(`简易场景试飞版，正式的花海与海湾稍后接入。`)}catch(t){clearInterval(s),console.error(t);let n=!navigator.onLine;X.error(n?`网络好像断开了，恢复后会自动重试。`:`有内容没能加载成功，可以再试一次。`,{retry:()=>void p4(e),simple:u4&&e!==`standin`?()=>void p4(`standin`):void 0}),n&&addEventListener(`online`,()=>void p4(e),{once:!0})}}var m4=null,h4=function(e,t=mv(),n=Date.now()){let r=hv(t,dv),i=r.at,a=r.short;return r.build!==e||typeof i!=`number`||n-i>864e5?{tier:`balanced`,short:0}:{tier:r.tier===`low`?`low`:`balanced`,short:typeof a==`number`&&a>0?a:0}}(`c917a6f`),g4=h4.tier,_4=h4.short,v4=!1;function y4(e){g4=e,_4=0,yv(`c917a6f`,{tier:e,short:0})}var b4=()=>Z.quality===`auto`?g4:Z.quality,x4=()=>Z.fps===30||l4<45?30:60;function S4(){let e=Math.min(innerWidth,innerHeight)*devicePixelRatio;m4=Z.resolution===0&&Z.fps!==0?new hy(b4(),e,x4(),Z.quality===`auto`?_4:0):null}function C4(){let e=Math.min(innerWidth,innerHeight)*devicePixelRatio;return Math.min(m4?m4.short:Z.resolution||(b4()===`high`?1080:720),Math.max(e,320))}function w4(){let e=T2.clientWidth||innerWidth,t=T2.clientHeight||innerHeight,n=C4()/Math.min(e,t),r=Math.sqrt(Math.min(1,C4()**2*2.25/(e*t*n*n))),i=Math.min(e,t)*devicePixelRatio;Q.configure(b4(),e*n*r,t*n*r,Z.blur,Math.min(1080,i)*r)}function T4(e,t){if(t!==E2.has(e)&&(t?E2.add(e):E2.delete(e),t4.cancelAll(),n4.release(),X.drawStick(t4.stick),e===`menu`&&t&&h3(),c4)){let n=E2.has(`hidden`)||E2.has(`portrait`)||E2.has(`context`);n?e4.suspend():e4.unlock(),e4.duck(E2.size>0),e===`menu`&&t&&C3(),X.menu(E2.has(`menu`)&&!n?T3():null)}}var E4=()=>matchMedia(`(orientation: portrait)`).matches&&matchMedia(`(pointer: coarse)`).matches;function e3(){X.rotate(E4()),T4(`portrait`,E4()),t4.cancelAll(),X.relayout(),$&&w4()}function t3(){T4(`hidden`,!0),c4&&!d3&&T4(`menu`,!0),s3()}document.addEventListener(`visibilitychange`,()=>{document.hidden?t3():(T4(`hidden`,!1),c4&&a3())}),addEventListener(`pagehide`,t3),addEventListener(`pageshow`,()=>T4(`hidden`,!1)),addEventListener(`blur`,()=>{t4.cancelAll(),n4.release()}),addEventListener(`resize`,()=>{clearTimeout(n3),n3=window.setTimeout(e3,60)}),addEventListener(`orientationchange`,()=>setTimeout(e3,250));var n3=0;for(let e of[`gesturestart`,`gesturechange`,`dblclick`])document.addEventListener(e,e=>e.preventDefault(),{passive:!1});var r3=0;T2.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),s3(),T4(`context`,!0),X.toast(`画面被系统回收，正在恢复…`,8e3),r3=window.setTimeout(()=>{document.getElementById(`cover`).classList.remove(`gone`),X.error(`画面没能自动恢复。重新加载后，可以从上次落点继续。`,{retry:()=>location.reload()})},6e3)}),T2.addEventListener(`webglcontextrestored`,()=>{clearTimeout(r3),w4(),T4(`context`,!1),c4&&T4(`menu`,!0)});var i3=null;async function a3(){try{i3=i3&&!i3.released?i3:await navigator.wakeLock?.request(`screen`)??null}catch{}}var o3=null;function s3(){o3&&$&&c4&&bv({world:$.kind,seed:42,...o3})}var c3=!1,l3=!1,u3=null,d3=null,f3=()=>document.fullscreenEnabled===!0&&!document.fullscreenElement;async function p3(){try{await document.documentElement.requestFullscreen({navigationUI:`hide`}),await screen.orientation.lock?.(`landscape`)}catch{}}function m3(){t4.cancelAll(),X.sky({go:(e,t)=>S2.to(e,t),hold:e=>{S2.held=e,g3()},held:S2.held,done:h3})}function h3(){X.skyOpen&&(X.sky(null),g3())}function g3(){xv(S2.held?rv(S2.goalSec):null)}function _3(e){!$||!c4||E2.size||d3&&e!==`menu`&&e!==`hide`&&e!==`view`||(e===`fly`?i4.toggleFly=!0:e===`cruise`?(i4.cruise=!0,X.toast($.flyer.cruiseSpeed>0?`巡航关闭`:`巡航开启：单指转向，左手可调速度`)):e===`roll`?i4.roll=!0:e===`freelook`?((c3=!c3)||$.rig.reset(),X.toast(c3?`环视：只转镜头，飞行方向不变`:`环视关闭`,1600)):e===`recenter`?($.rig.reset(),$.flyer.pitch*=.15):e===`view`?l3=!l3:e===`hide`?X.toggleBare():e===`photo`?v3():e===`time`?X.skyOpen?h3():m3():T4(`menu`,!0))}X.onAction=_3;function v3(){h3(),t4.cancelAll(),u3={zoom:Z.zoom,shoot:!1},e4.duck(!0),X.photo(!0,e=>{e===`shot`?u3&&(u3.shoot=!0):e===`time`?m3():y3()}),X.toast(`时间已停住，滑动取景，双指缩放`)}function y3(){h3(),u3=null,t4.cancelAll(),$?.rig.reset(),X.photo(!1),e4.duck(!1)}var b3=new Set,x3=``,S3=0;function C3(){$&&!Q.renderer.getContext().isContextLost()&&(Q.render(0),X.snapshot(T2))}var w3=()=>ov(S2.minute);function T3(){let e=$,t=()=>T4(`menu`,!1);return{trip:`${w3()}，已经飞过 ${(S3/1e3).toFixed(1)} 公里`,chart:e.chart,marks:w0[e.kind],seen:b3,goal:x3,me:{x:e.flyer.pos.x,z:e.flyer.pos.z,heading:e.flyer.yaw},setGoal:e=>{x3=e,X.setGoal(e)},items:[[`继续旅程`,t],...d3?[]:[[`摄影`,()=>{t(),v3()}],[`隐藏界面`,()=>{t(),X.toggleBare()}]],[`设置`,E3],...d3?[]:[[`回到花海`,()=>{let n=e.world.spawn;e.flyer.place(n.x,n.z,0),e.rig.snap(),t()}]]]}}function E3(){let e=performance.getEntriesByType(`resource`).reduce((e,t)=>e+(t.transferSize||0),0);X.settings(Z,{auto:c4?()=>{X.close(),T4(`menu`,!1),t6()}:null,full:f3()?()=>{X.close(),p3()}:null,first:l3,setFirst:e=>{l3=e},info:`版本 c917a6f，${$?.kind===`world`?`正式场景`:`简易场景`}，内部 ${Q.size.x}×${Q.size.y}，本次下载 ${(e/1048576).toFixed(2)} MB，加载到可操控 ${(s4.controllableMs/1e3).toFixed(1)} 秒`})}X.onPanel=e=>{e&&!E2.has(`menu`)&&C3(),T4(`panel`,e)},X.onSettings=e=>{e.quality===`auto`&&Z.quality!==`auto`&&(v4=!1,y4(`balanced`));let t=e.quality!==Z.quality||e.resolution!==Z.resolution||e.fps!==Z.fps||e.blur>.01!=Z.blur>.01;Z=e,vv(e),X.apply(e),t4.stickOnLeft=!e.leftHanded,e4.setVolumes(e.music,e.ambience,e.effects),Q.blur=e.blur,$&&($.flyer.assist=e.assist),t&&(S4(),w4())},t4.stickOnLeft=!Z.leftHanded;var e6=``;function t6(){if(!$)return;let{flyer:e,world:t,rig:n,probe:r}=$;e.place(t.spawn.x,t.spawn.z,0),e.assist=!0,n.snap(),c3=l3=!1,d3=new uy(ly($.kind,r,t.spawn.x,t.spawn.z)),r4.start(),e6=``,a3(),X.auto(`自动路线`,n6)}function n6(){if(!$||!d3)return;r4.stop();let e=d3.lap;d3=null,$.flyer.assist=Z.assist,X.auto(null),X.showReport({...r6(),laps:e,...r4.report()})}function r6(){let e=Q.renderer.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`);return{build:`c917a6f`,date:new Date().toISOString(),world:$?.kind,userAgent:navigator.userAgent,gpu:t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),screen:`${screen.width}×${screen.height}@${devicePixelRatio}`,viewport:`${innerWidth}×${innerHeight}`,estimatedRefreshHz:l4,quality:b4(),qualitySetting:Z.quality,resolutionSetting:Z.resolution||`自动`,fpsSetting:Z.fps||`不限制`,motionBlur:b4()===`low`?0:Z.blur,controllableMs:s4.controllableMs,frameGeneration:!1}}n4.onKey=e=>{let t={Space:`fly`,KeyC:`cruise`,KeyX:`roll`,KeyF:`freelook`,KeyR:`recenter`,KeyV:`view`,KeyP:`photo`,KeyH:`hide`,KeyM:`menu`,KeyT:`time`,Escape:`menu`};if(X.skyOpen&&!E2.size&&(e===`Escape`||e===`KeyT`)){h3();return}if(u3){e===`KeyT`?m3():e===`KeyP`||e===`Escape`?y3():e===`Enter`&&(u3.shoot=!0);return}if(e===`F3`){X.onSettings({...Z,stats:!Z.stats});return}if(E2.has(`menu`)&&!E2.has(`panel`)&&(e===`Escape`||e===`KeyM`)){T4(`menu`,!1);return}let n=t[e];n&&_3(n)};var i6=0,a6=0,o6=0,s6=0;function c6(){let e=t4.consumeLook(),t=w2*Z.sensitivity,n=e.x*t+n4.lookX*.0028*Z.sensitivity,r=(e.y*t+n4.lookY*.0028*Z.sensitivity)*(Z.invertY?1:-1),i=e.pinch*1.08**n4.wheel;n4.lookX=n4.lookY=n4.wheel=0,Math.abs(e.x)+Math.abs(e.y)>6&&X.tipDone(`look`),u3?(u3.zoom=G(u3.zoom*i,.35,3),$.rig.addFreeLook(n,r)):(i!==1&&(Z={...Z,zoom:G(Z.zoom*i,.6,2)},clearTimeout(s6),s6=window.setTimeout(()=>vv(Z),600)),d3||(i4.moveX=t4.stick.x,i4.moveY=t4.stick.y,i4.boost=t4.stick.full,n4.apply(i4),c3?$.rig.addFreeLook(n,r):(i4.lookX=n,i4.lookY=r)))}function l6(e){let t=$.probe.at(e.x,e.z);if(t.water!==null)return`water`;let n={x:0,y:1,z:0};return $.probe.normal(e.x,e.z,n),n.y<.8?`rock`:t.ground<3?`sand`:`grass`}function u6(e){let t=$,{flyer:n,rig:r,traveler:i,fx:a,world:o,probe:s}=t;x2+=e,S2.step(e),d3&&d3.update(e,n,i4);let c=n.vel.y,l=n.mode===`air`;_6=i4.boost,n.update(e,i4),S3+=n.speed*e,Object.assign(i4,ny()),a4.set(1.6+.9*Math.sin(x2*.43),.15*Math.sin(x2*.9),1.1+.8*Math.sin(x2*.31+1)),i.update(e,x2,n,a4),a.update(e,n,s,Q.size.y),i.headPosition(o4),r.update(e,n,{zoom:Z.zoom,bank:Z.bank,firstPerson:l3,freeLook:c3},o4),i.visible=!l3,Q.heroDistance=l3?0:r.distance,Q.hero.set(n.pos.x,n.pos.y+.95,n.pos.z);for(let e of n.events)e===`takeoff`?e4.takeoff():e===`land`?e4.land(G(-c/8,0,1)):e===`roll`?e4.roll():e===`bump`?e4.bump():e===`water-no-land`&&X.toast(`水面上不能降落，先飞回岸边`);if(n.events.length=0,i.footstep&&e4.footstep(l6(n.pos),n.speed),a.skim>.35&&h6<=.35&&l&&e4.splash(),h6=a.skim,(i6-=e)<=0){i6=.4;let e=0;for(let t=0;t<8;t++){let r=t%2?90:230;s.at(n.pos.x+Math.cos(t*.785)*r,n.pos.z+Math.sin(t*.785)*r).water!==null&&e++}o6=Math.min(1,e/4),!n.overWater&&!d3&&(s.normal(n.pos.x,n.pos.z,m6),m6.y>.85&&(o3={x:n.pos.x,z:n.pos.z,yaw:n.yaw}))}a6=n1(a6,o6,.8,e),i6===.4&&c4&&p6(n.pos);let u=o.ambience?.()??{};(u.flutter??0)>.9&&!g6&&e4.flutter(),g6=(u.flutter??0)>.2;let d=u.night??tv(t.kind,S2.sec);i.setEnvironment(Q.scene.environment,1-.8*d),e4.update({dt:e,speed:n.speed,altitude:n.altitude,air:n.mode===`air`,overWater:n.overWater,sea:a6,brush:a.brush,skim:a.skim,height:n.pos.y,rain:u.rain??0,stream:u.stream??0,night:d});let f=o.exposure?.();f!==void 0&&Number.isFinite(f)&&(Q.renderer.toneMappingExposure=G(f,.1,8)),o.update({dt:e,time:x2,clock:S2.sec,feet:n.pos,velocity:n.vel,camera:Q.camera,quality:b4()}),X.state({fly:n.mode===`ground`?`起飞`:n.landing?`取消降落`:`降落`,cruise:n.cruiseSpeed>0,air:n.mode===`air`,freelook:c3})}var d6=new Map,f6=``;function p6(e){let t=e.y>235?T0:w0[$.kind].find(t=>Math.hypot(e.x-t.x,e.z-t.z)<t.r),n=t?.name??``;n!==f6&&(f6=n,n&&b3.add(n),n===x3&&x3&&(x3=``,X.setGoal(``)),!t||x2-(d6.get(n)??-99)<60||(d6.set(n,x2),X.place(t.name,t.note)))}var m6={x:0,y:1,z:0},h6=0,g6=!1,_6=!1;function v6(e){let t=$;S2.step(e,!1),t.traveler.setEnvironment(Q.scene.environment,1-.8*tv(t.kind,S2.sec)),t.rig.update(e,t.flyer,{zoom:u3.zoom,bank:0,firstPerson:!1,freeLook:!0},o4),t.traveler.visible=!0,t.world.update({dt:0,time:x2,clock:S2.sec,feet:t.flyer.pos,velocity:t.flyer.vel,camera:Q.camera,quality:b4()})}var y6=!1,b6=0;function x6(e){let t=$;b6+=e,x2+=e,S2.step(e),a4.set(2.4+.9*Math.sin(b6*.43),.1,.6),Object.assign(i4,ny()),t.flyer.update(e,i4),t.traveler.update(e,x2,t.flyer,a4),t.fx.update(e,t.flyer,t.probe,Q.size.y),t.rig.title(b6,t.flyer),Q.heroDistance=5,Q.hero.set(t.flyer.pos.x,t.flyer.pos.y+.95,t.flyer.pos.z);let n=t.world.exposure?.();n!==void 0&&Number.isFinite(n)&&(Q.renderer.toneMappingExposure=G(n,.1,8)),t.world.update({dt:e,time:x2,clock:S2.sec,feet:t.flyer.pos,velocity:t.flyer.vel,camera:Q.camera,quality:b4()}),Q.render(e)}var S6=0,C6=0,w6=0,T6=0,E6=[],eb=[],tb=0,nb=y2.has(`debug`)&&y2.has(`still`);function rb(e){if(requestAnimationFrame(rb),nb)return;let t=e-tb;if(tb=e,t>2&&t<100&&(eb.push(t),eb.length>=90)){eb.sort((e,t)=>e-t);let e=1e3/eb[18],t=x4();l4=[30,60,90,120,144].reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t),c4&&x4()!==t&&S4(),eb.length=0}if(!$||E2.size||!c4&&!y6){S6=0;return}let n=Z.fps===0?1:Math.max(1,Math.floor(l4/Z.fps+.1));if(C6++%n!==0)return;if(S6===0){S6=e;return}let r=e-S6;S6=e;let i=G(r/1e3,.001,.1);c4?(c6(),u3?v6(i):u6(i),!$.chart.done&&C6%6==0&&r<26&&$.chart.work(1.5),u3?.shoot&&Q.settle(),Q.render(u3?0:i),u3?.shoot&&(u3.shoot=!1,T2.toBlob(e=>{e?X.showPhoto(e,`${f6||`旷野之境`}　${w3()}`):X.toast(`这次没有拍成，请再试一次`)},`image/png`)),X.drawStick(t4.stick),X.hour(S2.minute),u3||ib(),u3||(m4?.push(r)?w4():m4?.stuck&&Z.quality===`auto`&&g4!==`low`?(y4(`low`),S4(),w4()):m4?.easy&&Z.quality===`auto`&&g4===`low`&&!v4&&(v4=!0,y4(`balanced`),S4(),w4()),d3&&r4.push(r,d3.segment,C4(),$.flyer.pos,d3.lap)),E6.push(r),E6.length>120&&E6.shift(),e-w6>500&&(w6=e,ab()),e-T6>5e3&&(T6=e,s3(),m4&&Z.quality===`auto`&&m4.short!==_4&&yv(`c917a6f`,{tier:g4,short:_4=m4.short}))):x6(i)}function ib(){let{flyer:e}=$;Q.camera.getWorldDirection(o4),X.flight({speed:e.speed,max:32,altitude:e.altitude,air:e.mode===`air`,boost:_6,heading:Math.atan2(-o4.x,-o4.z),x:e.pos.x,z:e.pos.z})}function ab(){if(d3){let e=Math.floor(r4.seconds),t=`${d3.segment}  ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}  第 ${d3.lap+1} 圈`;t!==e6&&(e6=t,X.auto(t,n6))}if(!Z.stats||!E6.length)return;let e=$.flyer,t=E6.reduce((e,t)=>e+t,0),n=Math.max(...E6),r=Q.renderer.info.render;X.stats(`${(E6.length*1e3/t).toFixed(0)} 帧/秒  最长 ${n.toFixed(1)} 毫秒
${Q.size.x}×${Q.size.y}  绘制 ${r.calls}  三角 ${(r.triangles/1e3).toFixed(0)}k
${(e.speed*3.6).toFixed(0)} km/h  离地 ${e.altitude.toFixed(0)} 米
${e.pos.x.toFixed(0)}, ${e.pos.y.toFixed(0)}, ${e.pos.z.toFixed(0)}`)}X.onStart(e=>{if(!$)return;e4.unlock(),e4.setVolumes(Z.music,Z.ambience,Z.effects);let t=e?Cv($.kind,42):null;t&&$.flyer.place(t.x,t.z,t.yaw),$.flyer.setRangeOrigin($.world.spawn.x,$.world.spawn.z),$.flyer.assist=Z.assist,e?$.rig.snap():$.rig.depart(),S4(),w4(),X.closeCover(),c4=!0,e3(),a3(),y2.has(`auto`)?t6():matchMedia(`(pointer: coarse)`).matches?X.tips(!0):X.toast(`空格起飞，WASD 移动，按住鼠标拖动转向，Shift 加速`,4200)},E3);var ob=0;X.pad.addEventListener(`pointerdown`,e=>{u3?X.photoBare&&X.photoShow():X.isBare&&(e.timeStamp-ob<320&&X.toggleBare(),ob=e.timeStamp)}),function(e,t){let n=n=>{let r=e.getBoundingClientRect();return t.width=r.width,[n.clientX-r.left,n.clientY-r.top]};e.addEventListener(`pointerdown`,r=>{if(r.pointerType!==`mouse`){r.preventDefault();try{e.setPointerCapture(r.pointerId)}catch{}t.down(r.pointerId,...n(r))}}),e.addEventListener(`pointermove`,e=>{e.pointerType!==`mouse`&&t.move(e.pointerId,...n(e))});for(let n of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(n,e=>t.up(e.pointerId));for(let t of[`touchstart`,`touchmove`])e.addEventListener(t,e=>{e.cancelable&&e.preventDefault()},{passive:!1});e.addEventListener(`contextmenu`,e=>e.preventDefault())}(X.pad,t4),n4.bind(X.pad,()=>c4&&E2.size===0);function sb(){let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)X.error(C2?`这个应用内的浏览器打不开 3D 画面。请复制链接，用 Safari 或 Chrome 打开。`:`当前浏览器没有开启 WebGL 2，无法显示 3D 画面。请更新系统或换用 Safari、Chrome 再试。`,{retry:sb,copy:!0});else{e.getExtension(`WEBGL_lose_context`)?.loseContext();try{Q=new wy(T2)}catch{X.error(`创建 3D 画面失败。请关闭其他网页或重启浏览器后再试。`,{retry:()=>location.reload(),copy:!0});return}X.rotate(E4()),requestAnimationFrame(rb),p4()}}`serviceWorker`in navigator&&location.protocol===`https:`&&addEventListener(`load`,()=>void navigator.serviceWorker.register(`${b2}sw.js`).catch(()=>{})),y2.has(`debug`)&&Object.assign(globalThis,{__wild:{get game(){return $},get stage(){return Q},get touch(){return t4},get settings(){return Z},get paused(){return[...E2]},get pilot(){return d3},set:e=>X.onSettings({...Z,...e}),startAuto:t6,stopAuto:n6,step(e,t=1/60,n,r=!0){let i=r===!0?2:Number(r);for(let r=0;r<e;r++)n?.(r,i4),u6(t),r>=e-i&&Q.render(t);ib(),X.hour(S2.minute)},titleShot(e){b6=e;for(let e=0;e<90;e++)$.traveler.update(1/60,e/60,$.flyer,a4);x6(1/60),x6(1/60)},photoShot(){v6(0),Q.settle(),u3?.shoot&&(u3.shoot=!1,T2.toBlob(e=>e&&X.showPhoto(e,`${f6||`旷野之境`}　${w3()}`)))},freeze(e){T4(`panel`,e)},set first(e){l3=e},set time(e){x2=e,S2.set(rv(e))},get day(){return S2}}}),sb();export{l as A,t as B,lu as C,fl as D,rl as E,na as F,u as G,ms as H,uu as I,Tn as J,R as K,T as L,rs as M,wa as N,wl as O,du as P,k as R,cd as S,gd as T,xr as U,ut as V,od as W,nc as _,rr as a,Ts as b,vo as c,vc as d,to as f,g,lo as h,K as i,V as j,s as k,su as l,gt as m,G as n,os as o,hd as p,z as q,t1 as r,ao as s,q as t,H as u,tc as v,Sc as w,_ as x,dl as y,ee as z};