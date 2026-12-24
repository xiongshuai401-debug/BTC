(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,ee=1027,te=1028,D=1029,O=1030,ne=1031,re=1033,k=33776,ie=33777,ae=33778,oe=33779,se=35840,ce=35841,le=35842,ue=35843,de=36196,fe=37492,pe=37496,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,A=37815,xe=37816,Se=37817,Ce=37818,j=37819,we=37820,M=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2300,ot=2301,st=2302,ct=2400,lt=2401,ut=2402,dt=3200,ft=3201,pt=`srgb`,mt=`srgb-linear`,ht=`linear`,gt=`srgb`,_t=7680,vt=35044,yt=35048,bt=2e3,xt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},St=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ct=1234567,wt=Math.PI/180,Tt=180/Math.PI;function Et(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(St[e&255]+St[e>>8&255]+St[e>>16&255]+St[e>>24&255]+`-`+St[t&255]+St[t>>8&255]+`-`+St[t>>16&15|64]+St[t>>24&255]+`-`+St[n&63|128]+St[n>>8&255]+`-`+St[n>>16&255]+St[n>>24&255]+St[r&255]+St[r>>8&255]+St[r>>16&255]+St[r>>24&255]).toLowerCase()}function N(e,t,n){return Math.max(t,Math.min(n,e))}function en(e,t){return(e%t+t)%t}function tn(e,t,n){return(1-n)*e+n*t}function nn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function rn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var an={DEG2RAD:wt,RAD2DEG:Tt,generateUUID:Et,clamp:N,euclideanModulo:en,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:tn,damp:function(e,t,n,r){return tn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(en(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Ct=e);let t=Ct+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*wt},radToDeg:function(e){return e*Tt},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:rn,denormalize:nn},P=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(N(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sn.copy(this).projectOnVector(e),this.sub(sn)}reflect(e){return this.sub(sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sn=new F,cn=new on,I=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ln.makeScale(e,t)),this}rotate(e){return this.premultiply(ln.makeRotation(-e)),this}translate(e,t){return this.premultiply(ln.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ln=new I;function un(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function dn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function fn(){let e=dn(`canvas`);return e.style.display=`block`,e}var pn={};function mn(e){e in pn||(pn[e]=!0,console.warn(e))}function hn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var gn=new I().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new I().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vn=function(){let e={enabled:!0,workingColorSpace:mt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ht:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return mn(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return mn(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=dn(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=dn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=Et(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var En=0,er=new F,tr=class e extends xt{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=Et(),this.name=``,this.source=new wn(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new I,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this.w=N(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this.w=N(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends xt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t);let r=new tr({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},or=class extends tr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sr=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,lr):lr.fromBufferAttribute(r,t),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),vr.subVectors(this.max,_r),dr.subVectors(e.a,_r),fr.subVectors(e.b,_r),pr.subVectors(e.c,_r),mr.subVectors(fr,dr),hr.subVectors(pr,fr),gr.subVectors(dr,pr);let t=[0,-mr.z,mr.y,0,-hr.z,hr.y,0,-gr.z,gr.y,mr.z,0,-mr.x,hr.z,0,-hr.x,gr.z,0,-gr.x,-mr.y,mr.x,0,-hr.y,hr.x,0,-gr.y,gr.x,0];return!xr(t,dr,fr,pr,vr)||(t=[1,0,0,0,1,0,0,0,1],!xr(t,dr,fr,pr,vr))?!1:(yr.crossVectors(mr,hr),t=[yr.x,yr.y,yr.z],xr(t,dr,fr,pr,vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new F,new F,new F,new F,new F,new F,new F,new F],lr=new F,ur=new sr,dr=new F,fr=new F,pr=new F,mr=new F,hr=new F,gr=new F,_r=new F,vr=new F,yr=new F,br=new F;function xr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){br.fromArray(e,a);let o=i.x*Math.abs(br.x)+i.y*Math.abs(br.y)+i.z*Math.abs(br.z),s=t.dot(br),c=n.dot(br),l=r.dot(br);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sr=new sr,Cr=new F,wr=new F,Tr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Sr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(wr)),this.expandByPoint(Cr.copy(e.center).sub(wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Er=new F,ei=new F,ti=new F,ni=new F,ri=new F,ii=new F,ai=new F,oi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Er.copy(this.origin).addScaledVector(this.direction,t),Er.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ei.copy(e).add(t).multiplyScalar(.5),ti.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(ei);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ti),o=ni.dot(this.direction),s=-ni.dot(ti),c=ni.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ei).addScaledVector(ti,d),f}intersectSphere(e,t){Er.subVectors(e.center,this.origin);let n=Er.dot(this.direction),r=Er.dot(Er)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Er)!==null}intersectTriangle(e,t,n,r,i){ri.subVectors(t,e),ii.subVectors(n,e),ai.crossVectors(ri,ii);let a=this.direction.dot(ai),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);let s=o*this.direction.dot(ii.crossVectors(ni,ii));if(s<0)return null;let c=o*this.direction.dot(ri.cross(ni));if(c<0||s+c>a)return null;let l=-o*ni.dot(ai);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},L=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/si.setFromMatrixColumn(e,0).length(),i=1/si.setFromMatrixColumn(e,1).length(),a=1/si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(li,e,ui)}lookAt(e,t,n){let r=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),di.crossVectors(n,pi),di.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),di.crossVectors(n,pi)),di.normalize(),fi.crossVectors(pi,di),r[0]=di.x,r[4]=fi.x,r[8]=pi.x,r[1]=di.y,r[5]=fi.y,r[9]=pi.y,r[2]=di.z,r[6]=fi.z,r[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],ee=r[9],te=r[13],D=r[2],O=r[6],ne=r[10],re=r[14],k=r[3],ie=r[7],ae=r[11],oe=r[15];return i[0]=a*x+o*T+s*D+c*k,i[4]=a*S+o*E+s*O+c*ie,i[8]=a*C+o*ee+s*ne+c*ae,i[12]=a*w+o*te+s*re+c*oe,i[1]=l*x+u*T+d*D+f*k,i[5]=l*S+u*E+d*O+f*ie,i[9]=l*C+u*ee+d*ne+f*ae,i[13]=l*w+u*te+d*re+f*oe,i[2]=p*x+m*T+h*D+g*k,i[6]=p*S+m*E+h*O+g*ie,i[10]=p*C+m*ee+h*ne+g*ae,i[14]=p*w+m*te+h*re+g*oe,i[3]=_*x+v*T+y*D+b*k,i[7]=_*S+v*E+y*O+b*ie,i[11]=_*C+v*ee+y*ne+b*ae,i[15]=_*w+v*te+y*re+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=si.set(r[0],r[1],r[2]).length(),a=si.set(r[4],r[5],r[6]).length(),o=si.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],ci.copy(this);let s=1/i,c=1/a,l=1/o;return ci.elements[0]*=s,ci.elements[1]*=s,ci.elements[2]*=s,ci.elements[4]*=c,ci.elements[5]*=c,ci.elements[6]*=c,ci.elements[8]*=l,ci.elements[9]*=l,ci.elements[10]*=l,t.setFromRotationMatrix(ci),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},si=new F,ci=new L,li=new F(0,0,0),ui=new F(1,1,1),di=new F,fi=new F,pi=new F,mi=new L,hi=new on,gi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(N(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-N(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(N(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-N(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(N(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-N(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hi.setFromEuler(this),this.setFromQuaternion(hi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER=`XYZ`;var _i=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vi=0,yi=new F,bi=new on,xi=new L,Si=new F,Ci=new F,wi=new F,Ti=new on,Ei=new F(1,0,0),ea=new F(0,1,0),ta=new F(0,0,1),na={type:`added`},ra={type:`removed`},ia={type:`childadded`,child:null},aa={type:`childremoved`,child:null},oa=class e extends xt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vi++}),this.uuid=Et(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new gi,r=new on,i=new F(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new L},normalMatrix:{value:new I}}),this.matrix=new L,this.matrixWorld=new L,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _i,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(Ei,e)}rotateY(e){return this.rotateOnAxis(ea,e)}rotateZ(e){return this.rotateOnAxis(ta,e)}translateOnAxis(e,t){return yi.copy(e).applyQuaternion(this.quaternion),this.position.add(yi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ei,e)}translateY(e){return this.translateOnAxis(ea,e)}translateZ(e){return this.translateOnAxis(ta,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Si.copy(e):Si.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ci,Si,this.up):xi.lookAt(Si,Ci,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),bi.setFromRotationMatrix(xi),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(na),ia.child=e,this.dispatchEvent(ia),ia.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ra),aa.child=e,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(na),ia.child=e,this.dispatchEvent(ia),ia.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,e,wi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,Ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};oa.DEFAULT_UP=new F(0,1,0),oa.DEFAULT_MATRIX_AUTO_UPDATE=!0,oa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sa=new F,ca=new F,la=new F,ua=new F,da=new F,fa=new F,pa=new F,ma=new F,ha=new F,ga=new F,_a=new nr,va=new nr,ya=new nr,ba=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sa.subVectors(e,t),r.cross(sa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){sa.subVectors(r,t),ca.subVectors(n,t),la.subVectors(e,t);let a=sa.dot(sa),o=sa.dot(ca),s=sa.dot(la),c=ca.dot(ca),l=ca.dot(la),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ua)!==null&&ua.x>=0&&ua.y>=0&&ua.x+ua.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ua)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ua.x),s.addScaledVector(a,ua.y),s.addScaledVector(o,ua.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return _a.setScalar(0),va.setScalar(0),ya.setScalar(0),_a.fromBufferAttribute(e,t),va.fromBufferAttribute(e,n),ya.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_a,i.x),a.addScaledVector(va,i.y),a.addScaledVector(ya,i.z),a}static isFrontFacing(e,t,n,r){return sa.subVectors(n,t),ca.subVectors(e,t),sa.cross(ca).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sa.subVectors(this.c,this.b),ca.subVectors(this.a,this.b),sa.cross(ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;da.subVectors(r,n),fa.subVectors(i,n),ma.subVectors(e,n);let s=da.dot(ma),c=fa.dot(ma);if(s<=0&&c<=0)return t.copy(n);ha.subVectors(e,r);let l=da.dot(ha),u=fa.dot(ha);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(da,a);ga.subVectors(e,i);let f=da.dot(ga),p=fa.dot(ga);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return pa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(pa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(da,a).addScaledVector(fa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sa={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function wa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var R=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vn.workingColorSpace){if(e=en(e,1),t=N(t,0,1),n=N(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wa(i,r,e+1/3),this.g=wa(i,r,e),this.b=wa(i,r,e-1/3)}return vn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=xa[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return vn.workingToColorSpace(Ta.copy(this),e),Math.round(N(Ta.r*255,0,255))*65536+Math.round(N(Ta.g*255,0,255))*256+Math.round(N(Ta.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(Ta.copy(this),t);let n=Ta.r,r=Ta.g,i=Ta.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(Ta.copy(this),t),e.r=Ta.r,e.g=Ta.g,e.b=Ta.b,e}getStyle(e=pt){vn.workingToColorSpace(Ta.copy(this),e);let t=Ta.r,n=Ta.g,r=Ta.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sa),this.setHSL(Sa.h+e,Sa.s+t,Sa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sa),e.getHSL(Ca);let n=tn(Sa.h,Ca.h,t),r=tn(Sa.s,Ca.s,t),i=tn(Sa.l,Ca.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ta=new R;R.NAMES=xa;var Ea=0,eo=class extends xt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=Et(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new R(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},to=class extends eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new R(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},no=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function ro(e){Math.abs(e)>65504&&console.warn(`THREE.DataUtils.toHalfFloat(): Value out of range.`),e=N(e,-65504,65504),no.floatView[0]=e;let t=no.uint32View[0],n=t>>23&511;return no.baseTable[n]+((t&8388607)>>no.shiftTable[n])}function io(e){let t=e>>10;return no.uint32View[0]=no.mantissaTable[no.offsetTable[t]+(e&1023)]+no.exponentTable[t],no.floatView[0]}var ao=class{static toHalfFloat(e){return ro(e)}static fromHalfFloat(e){return io(e)}},oo=new F,so=new P,co=0,z=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:co++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vt,this.updateRanges=[],this.gpuType=g,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix4(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyNormalMatrix(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.transformDirection(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array),i=rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},lo=class extends z{constructor(e,t,n){super(new Uint8Array(e),t,n)}},uo=class extends z{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fo=class extends z{constructor(e,t,n){super(new Uint32Array(e),t,n)}},po=class extends z{constructor(e,t,n){super(new Float32Array(e),t,n)}},mo=0,ho=new L,go=new oa,_o=new F,vo=new sr,yo=new sr,bo=new F,xo=class e extends xt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mo++}),this.uuid=Et(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(un(e)?fo:uo)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new I().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ho.makeRotationFromQuaternion(e),this.applyMatrix4(ho),this}rotateX(e){return ho.makeRotationX(e),this.applyMatrix4(ho),this}rotateY(e){return ho.makeRotationY(e),this.applyMatrix4(ho),this}rotateZ(e){return ho.makeRotationZ(e),this.applyMatrix4(ho),this}translate(e,t,n){return ho.makeTranslation(e,t,n),this.applyMatrix4(ho),this}scale(e,t,n){return ho.makeScale(e,t,n),this.applyMatrix4(ho),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new po(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,vo.min),this.boundingBox.expandByPoint(bo),bo.addVectors(this.boundingBox.max,vo.max),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(vo.min),this.boundingBox.expandByPoint(vo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);else if(e){let n=this.boundingSphere.center;if(vo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(vo.min,yo.min),vo.expandByPoint(bo),bo.addVectors(vo.max,yo.max),vo.expandByPoint(bo)):(vo.expandByPoint(yo.min),vo.expandByPoint(yo.max))}vo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bo.fromBufferAttribute(a,t),o&&(_o.fromBufferAttribute(e,t),bo.add(_o)),r=Math.max(r,n.distanceToSquared(bo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new z(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let c=new F,l=new F,u=new F,d=new P,f=new P,p=new P,m=new F,h=new F;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new F,y=new F,b=new F,x=new F;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new z(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bo.fromBufferAttribute(e,t),bo.normalize(),e.setXYZ(t,bo.x,bo.y,bo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new z(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},So=new L,Co=new oi,wo=new Tr,To=new F,Eo=new F,es=new F,ts=new F,ns=new F,rs=new F,is=new F,as=new F,os=class extends oa{constructor(e=new xo,t=new to){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){rs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ns.fromBufferAttribute(s,e),a?rs.addScaledVector(ns,r):rs.addScaledVector(ns.sub(t),r))}t.add(rs)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),Co.copy(e.ray).recast(e.near),wo.containsPoint(Co.origin)===!1&&(Co.intersectSphere(wo,To)===null||Co.origin.distanceToSquared(To)>(e.far-e.near)**2)||(So.copy(i).invert(),Co.copy(e.ray).applyMatrix4(So),(n.boundingBox===null||Co.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Co)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=cs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=cs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=cs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=cs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ss(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;as.copy(s),as.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(as);return c<n.near||c>n.far?null:{distance:c,point:as.clone(),object:e}}function cs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Eo),e.getVertexPosition(c,es),e.getVertexPosition(l,ts);let u=ss(e,t,n,r,Eo,es,ts,is);if(u){let e=new F;ba.getBarycoord(is,Eo,es,ts,e),i&&(u.uv=ba.getInterpolatedAttribute(i,s,c,l,e,new P)),a&&(u.uv1=ba.getInterpolatedAttribute(a,s,c,l,e,new P)),o&&(u.normal=ba.getInterpolatedAttribute(o,s,c,l,e,new F),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new F,materialIndex:0};ba.getNormal(Eo,es,ts,t.normal),u.face=t,u.barycoord=e}return u}var ls=class e extends xo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,ee=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)ee[e]=(s*v-b)*r,ee[t]=o*i,ee[n]=S,c.push(ee.x,ee.y,ee.z),ee[e]=0,ee[t]=0,ee[n]=m>0?1:-1,l.push(ee.x,ee.y,ee.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function us(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function ds(e){let t={};for(let n=0;n<e.length;n++){let r=us(e[n]);for(let e in r)t[e]=r[e]}return t}function fs(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ps(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var ms={clone:us,merge:ds},hs=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gs=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_s=class extends eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hs,this.fragmentShader=gs,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=fs(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vs=class extends oa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new L,this.projectionMatrix=new L,this.projectionMatrixInverse=new L,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new F,bs=new P,xs=new P,Ss=class extends vs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tt*2*Math.atan(Math.tan(wt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,bs,xs),t.subVectors(xs,bs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cs=-90,ws=1,Ts=class extends oa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ss(Cs,ws,e,t);r.layers=this.layers,this.add(r);let i=new Ss(Cs,ws,e,t);i.layers=this.layers,this.add(i);let a=new Ss(Cs,ws,e,t);a.layers=this.layers,this.add(a);let o=new Ss(Cs,ws,e,t);o.layers=this.layers,this.add(o);let s=new Ss(Cs,ws,e,t);s.layers=this.layers,this.add(s);let c=new Ss(Cs,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Es=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ec=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Es(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ls(5,5,5),i=new _s({name:`CubemapFromEquirect`,uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new os(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Ts(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tc=class extends oa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},nc={type:`move`},rc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ic=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new R(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ac=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new R(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oc=class extends oa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},sc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=vt,this.updateRanges=[],this.version=0,this.uuid=Et()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Et()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Et()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cc=new F,lc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix4(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyNormalMatrix(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.transformDirection(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array),i=rn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new z(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},uc=new F,dc=new nr,fc=new nr,pc=new F,mc=new L,hc=new F,gc=new Tr,_c=new L,vc=new oi,yc=class extends os{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new L,this.bindMatrixInverse=new L,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,hc),this.boundingBox.expandByPoint(hc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,hc),this.boundingSphere.expandByPoint(hc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(r),e.ray.intersectsSphere(gc)!==!1&&(_c.copy(r).invert(),vc.copy(e.ray).applyMatrix4(_c),this.boundingBox===null||vc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,vc))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;dc.fromBufferAttribute(r.attributes.skinIndex,e),fc.fromBufferAttribute(r.attributes.skinWeight,e),uc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=fc.getComponent(e);if(r!==0){let i=dc.getComponent(e);mc.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(pc.copy(uc).applyMatrix4(mc),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},bc=class extends oa{constructor(){super(),this.isBone=!0,this.type=`Bone`}},xc=class extends tr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sc=new L,Cc=new L,wc=class e{constructor(e=[],t=[]){this.uuid=Et(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new L)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new L;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Cc;Sc.multiplyMatrices(i,t[r]),Sc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new bc),this.bones.push(i),this.boneInverses.push(new L().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Tc=class extends z{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ec=new L,el=new L,tl=[],nl=new sr,rl=new L,il=new os,al=new Tr,ol=class extends os{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,rl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ec),nl.copy(e.boundingBox).applyMatrix4(Ec),this.boundingBox.union(nl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ec),al.copy(e.boundingSphere).applyMatrix4(Ec),this.boundingSphere.union(al)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(il.geometry=this.geometry,il.material=this.material,il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(n),e.ray.intersectsSphere(al)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ec),el.multiplyMatrices(n,Ec),il.matrixWorld=el,il.raycast(e,tl);for(let e=0,n=tl.length;e<n;e++){let n=tl[e];n.instanceId=i,n.object=this,t.push(n)}tl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xc(new Float32Array(r*this.count),r,this.count,te,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sl=new F,cl=new F,ll=new I,ul=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=sl.subVectors(n,t).cross(cl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ll.getNormalMatrix(e),r=this.coplanarPoint(sl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},dl=new Tr,fl=new P(.5,.5),pl=new F,ml=class{constructor(e=new ul,t=new ul,n=new ul,r=new ul,i=new ul,a=new ul){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dl)}intersectsSprite(e){return dl.center.set(0,0,0),dl.radius=.7071067811865476+fl.distanceTo(e.center),dl.applyMatrix4(e.matrixWorld),this.intersectsSphere(dl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pl.x=r.normal.x>0?e.max.x:e.min.x,pl.y=r.normal.y>0?e.max.y:e.min.y,pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hl=class extends eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new R(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new F,_l=new F,vl=new L,yl=new oi,bl=new Tr,xl=new F,Sl=new F,Cl=class extends oa{constructor(e=new xo,t=new hl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gl.fromBufferAttribute(t,e-1),_l.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gl.distanceTo(_l);e.setAttribute(`lineDistance`,new po(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),bl.radius+=i,e.ray.intersectsSphere(bl)===!1)return;vl.copy(r).invert(),yl.copy(e.ray).applyMatrix4(vl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wl(this,e,yl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wl(this,e,yl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wl(this,e,yl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wl(this,e,yl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gl.fromBufferAttribute(s,i),_l.fromBufferAttribute(s,a),n.distanceSqToSegment(gl,_l,xl,Sl)>r)return;xl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xl);if(!(c<t.near||c>t.far))return{distance:c,point:Sl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Tl=new F,El=new F,eu=class extends Cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Tl.fromBufferAttribute(t,e),El.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Tl.distanceTo(El);e.setAttribute(`lineDistance`,new po(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},tu=class extends eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new R(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nu=new L,ru=new oi,iu=new Tr,au=new F,ou=class extends oa{constructor(e=new xo,t=new tu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),iu.copy(n.boundingSphere),iu.applyMatrix4(r),iu.radius+=i,e.ray.intersectsSphere(iu)===!1)return;nu.copy(r).invert(),ru.copy(e.ray).applyMatrix4(nu);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);au.fromBufferAttribute(l,n),su(au,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)au.fromBufferAttribute(l,a),su(au,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function su(e,t,n,r,i,a,o){let s=ru.distanceSqToPoint(e);if(s<n){let n=new F;ru.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var cu=class extends tr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lu=class extends tr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},uu=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},du=class e extends xo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new F,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new po(a,3)),this.setAttribute(`normal`,new po(o,3)),this.setAttribute(`uv`,new po(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fu=class e extends xo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new po(u,3)),this.setAttribute(`normal`,new po(d,3)),this.setAttribute(`uv`,new po(f,2));function _(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pu=class e extends xo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new F,r=new F,i=new F;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new F;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new F;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new po(i,3)),this.setAttribute(`normal`,new po(i.slice(),3)),this.setAttribute(`uv`,new po(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new F,t=new F,n=new F,r=new F,o=new P,s=new P,c=new P;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},mu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn(`THREE.Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new P:new F);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],i=[],a=[],o=new F,s=new L;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new F)}i[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(N(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(N(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hu=class extends mu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new P){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gu=class extends hu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function _u(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var vu=new F,yu=new _u,bu=new _u,xu=new _u,Su=class extends mu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(vu.subVectors(r[0],r[1]).add(r[0]),c=vu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(vu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=vu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),bu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),xu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(yu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),bu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),xu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(yu.calc(s),bu.calc(s),xu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Tu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Eu=class extends mu{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tu(e,r.x,i.x,a.x,o.x),Tu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ed=class extends mu{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tu(e,r.x,i.x,a.x,o.x),Tu(e,r.y,i.y,a.y,o.y),Tu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},td=class extends mu{constructor(e=new P,t=new P){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends mu{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends mu{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wu(e,r.x,i.x,a.x),wu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends mu{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wu(e,r.x,i.x,a.x),wu(e,r.y,i.y,a.y),wu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:Su,CubicBezierCurve:Eu,CubicBezierCurve3:ed,EllipseCurve:hu,LineCurve:td,LineCurve3:nd,QuadraticBezierCurve:rd,QuadraticBezierCurve3:id,SplineCurve:class extends mu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new P){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Cu(o,s.x,c.x,l.x,u.x),Cu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this}}}),od=class e extends pu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},sd=class e extends xo{constructor(e=[new P(0,-.5),new P(.5,0),new P(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=N(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new F,d=new P,f=new F,p=new F,m=new F,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new po(a,3)),this.setAttribute(`uv`,new po(o,2)),this.setAttribute(`normal`,new po(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},cd=class e extends xo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ld=class e extends xo{constructor(e=new id(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,s=new F,c=new P,l=new F,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new po(u,3)),this.setAttribute(`normal`,new po(d,3)),this.setAttribute(`uv`,new po(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ad[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ud=class extends eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new R(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dd=class extends eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fd=class extends eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function md(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var hd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},gd=class extends hd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ct,endingEnd:ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_d=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pd(t,this.TimeBufferType),this.values=pd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pd(e.times,Array),values:pd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case st:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return st}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&md(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===st,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};yd.prototype.ValueTypeName=``,yd.prototype.TimeBufferType=Float32Array,yd.prototype.ValueBufferType=Float32Array,yd.prototype.DefaultInterpolation=ot;var bd=class extends yd{constructor(e,t,n){super(e,t,n)}};bd.prototype.ValueTypeName=`bool`,bd.prototype.ValueBufferType=Array,bd.prototype.DefaultInterpolation=at,bd.prototype.InterpolantFactoryMethodLinear=void 0,bd.prototype.InterpolantFactoryMethodSmooth=void 0;var xd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}};xd.prototype.ValueTypeName=`color`;var Sd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}};Sd.prototype.ValueTypeName=`number`;var Cd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)on.slerpFlat(i,0,a,c-o,a,c,s);return i}},wd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Cd(this.times,this.values,this.getValueSize(),e)}};wd.prototype.ValueTypeName=`quaternion`,wd.prototype.InterpolantFactoryMethodSmooth=void 0;var Td=class extends yd{constructor(e,t,n){super(e,t,n)}};Td.prototype.ValueTypeName=`string`,Td.prototype.ValueBufferType=Array,Td.prototype.DefaultInterpolation=at,Td.prototype.InterpolantFactoryMethodLinear=void 0,Td.prototype.InterpolantFactoryMethodSmooth=void 0;var Ed=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}};Ed.prototype.ValueTypeName=`vector`;var ef={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},tf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nf=class{constructor(e){this.manager=e===void 0?tf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};nf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var rf=new WeakMap,af=class extends nf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ef.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=rf.get(a);e===void 0&&(e=[],rf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=dn(`img`);function s(){l(),t&&t(this);let n=rf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}rf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ef.remove(`image:${e}`);let n=rf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}rf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ef.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},of=class extends nf{constructor(e){super(e)}load(e,t,n,r){let i=new tr,a=new af(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},sf=class extends oa{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new R(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},cf=class extends sf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(oa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new R(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},lf=new L,uf=new F,df=new F,ff=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new L,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new nr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),lf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pf=class extends vs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mf=class extends ff{constructor(){super(new pf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hf=class extends sf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oa.DEFAULT_UP),this.updateMatrix(),this.target=new oa,this.shadow=new mf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},gf=class extends xo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},_f=class extends Ss{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},vf=RegExp(`[\\[\\]\\.:\\/]`,`g`),yf=`[^\\[\\]\\.:\\/]`,bf=`((?:WC+[\\/:])*)`.replace(`WC`,yf),xf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yf),Sf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yf),Cf=RegExp(`^`+bf+`([^\\[\\]:\\/]+)?`+xf+Sf+`$`),wf=[`material`,`materials`,`bones`,`map`],Tf=class{constructor(e,t,n){let r=n||Ef.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ef=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vf,``)}static parseTrackName(e){let t=Cf.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ef.Composite=Tf,Ef.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ef.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ef.prototype.GetterByBindingType=[Ef.prototype._getValue_direct,Ef.prototype._getValue_array,Ef.prototype._getValue_arrayElement,Ef.prototype._getValue_toArray],Ef.prototype.SetterByBindingTypeAndVersioning=[[Ef.prototype._setValue_direct,Ef.prototype._setValue_direct_setNeedsUpdate,Ef.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ef.prototype._setValue_array,Ef.prototype._setValue_array_setNeedsUpdate,Ef.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ef.prototype._setValue_arrayElement,Ef.prototype._setValue_arrayElement_setNeedsUpdate,Ef.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ef.prototype._setValue_fromArray,Ef.prototype._setValue_fromArray_setNeedsUpdate,Ef.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ep=class extends sc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function tp(e,t,n,r){let i=np(r);switch(n){case C:return e*t;case te:case D:return e*t/i.components*i.byteLength;case O:case ne:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case re:return e*t*4/i.components*i.byteLength;case k:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:case ue:return Math.max(e,16)*Math.max(t,8)/4;case se:case le:return Math.max(e,8)*Math.max(t,8)/2;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case A:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case j:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case M:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function np(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function rp(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ip(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var B={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},V={common:{diffuse:{value:new R(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new R(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new R(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new R(0xffffff)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},ap={basic:{uniforms:ds([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:B.meshbasic_vert,fragmentShader:B.meshbasic_frag},lambert:{uniforms:ds([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new R(0)}}]),vertexShader:B.meshlambert_vert,fragmentShader:B.meshlambert_frag},phong:{uniforms:ds([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new R(0)},specular:{value:new R(1118481)},shininess:{value:30}}]),vertexShader:B.meshphong_vert,fragmentShader:B.meshphong_frag},standard:{uniforms:ds([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new R(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:B.meshphysical_vert,fragmentShader:B.meshphysical_frag},toon:{uniforms:ds([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new R(0)}}]),vertexShader:B.meshtoon_vert,fragmentShader:B.meshtoon_frag},matcap:{uniforms:ds([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:B.meshmatcap_vert,fragmentShader:B.meshmatcap_frag},points:{uniforms:ds([V.points,V.fog]),vertexShader:B.points_vert,fragmentShader:B.points_frag},dashed:{uniforms:ds([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:B.linedashed_vert,fragmentShader:B.linedashed_frag},depth:{uniforms:ds([V.common,V.displacementmap]),vertexShader:B.depth_vert,fragmentShader:B.depth_frag},normal:{uniforms:ds([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:B.meshnormal_vert,fragmentShader:B.meshnormal_frag},sprite:{uniforms:ds([V.sprite,V.fog]),vertexShader:B.sprite_vert,fragmentShader:B.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:B.background_vert,fragmentShader:B.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:B.backgroundCube_vert,fragmentShader:B.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:B.cube_vert,fragmentShader:B.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:B.equirect_vert,fragmentShader:B.equirect_frag},distanceRGBA:{uniforms:ds([V.common,V.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:B.distanceRGBA_vert,fragmentShader:B.distanceRGBA_frag},shadow:{uniforms:ds([V.lights,V.fog,{color:{value:new R(0)},opacity:{value:1}}]),vertexShader:B.shadow_vert,fragmentShader:B.shadow_frag}};ap.physical={uniforms:ds([ap.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new R(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new R(0)},specularColor:{value:new R(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:B.meshphysical_vert,fragmentShader:B.meshphysical_frag};var op={r:0,b:0,g:0},sp=new gi,cp=new L;function lp(e,t,n,r,i,a,o){let s=new R(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(op,ps(e)),r.buffers.color.setClear(op.r,op.g,op.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new os(new ls(1,1,1),new _s({name:`BackgroundCubeMaterial`,uniforms:us(ap.backgroundCube.uniforms),vertexShader:ap.backgroundCube.vertexShader,fragmentShader:ap.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),sp.copy(n.backgroundRotation),sp.x*=-1,sp.y*=-1,sp.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(sp.y*=-1,sp.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cp.makeRotationFromEuler(sp)),u.material.toneMapped=vn.getTransfer(r.colorSpace)!==gt,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new os(new cd(2,2),new _s({name:`BackgroundMaterial`,uniforms:us(ap.background.uniforms),vertexShader:ap.background.vertexShader,fragmentShader:ap.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=vn.getTransfer(r.colorSpace)!==gt,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function up(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=u(e.createVertexArray()),s[a]=c),c}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function dp(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function fp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function pp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ul,s=new I,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function mp(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new ec(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var hp=4,gp=[.125,.215,.35,.446,.526,.582],_p=20,vp=new pf,yp=new R,bp=null,xp=0,Sp=0,Cp=!1,wp=(1+Math.sqrt(5))/2,Tp=1/wp,Ep=[new F(-wp,Tp,0),new F(wp,Tp,0),new F(-Tp,0,wp),new F(Tp,0,wp),new F(0,wp,-Tp),new F(0,wp,Tp),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],em=new F,tm=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=em}=i;bp=this._renderer.getRenderTarget(),xp=this._renderer.getActiveCubeFace(),Sp=this._renderer.getActiveMipmapLevel(),Cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bp,xp,Sp),this._renderer.xr.enabled=Cp,e.scissorTest=!1,im(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bp=this._renderer.getRenderTarget(),xp=this._renderer.getActiveCubeFace(),Sp=this._renderer.getActiveMipmapLevel(),Cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:s,minFilter:s,generateMipmaps:!1,type:_,format:T,colorSpace:mt,depthBuffer:!1},r=rm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nm(r)),this._blurMaterial=am(r,e,t)}return r}_compileMaterial(e){let t=new os(this._lodPlanes[0],e);this._renderer.compile(t,vp)}_sceneToCubeUV(e,t,n,r,i){let a=new Ss(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(yp),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new to({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new os(new ls,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(yp),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;im(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=om());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new os(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;im(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,vp)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=Ep[(r-t-1)%Ep.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new os(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):_p;m>_p&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_p}`);let h=[],g=0;for(let e=0;e<_p;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];im(t,3*v*(r>_-hp?r-_+hp:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,vp)}};function nm(e){let t=[],n=[],r=[],i=e,a=e-hp+1+gp.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-hp?s=gp[o-e+hp-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new xo;h.setAttribute(`position`,new z(f,3)),h.setAttribute(`uv`,new z(p,2)),h.setAttribute(`faceIndex`,new z(m,1)),t.push(h),i>hp&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function rm(e,t,n){let r=new ir(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function im(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function am(e,t,n){let r=new Float32Array(_p),i=new F(0,1,0);return new _s({name:`SphericalGaussianBlur`,defines:{n:_p,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cm(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function om(){return new _s({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:cm(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function sm(){return new _s({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function cm(){return`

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
	`}function lm(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new tm(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new tm(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function um(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function dm(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(un(n)?fo:uo)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function fm(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function pm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function mm(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ar(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new P(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hm(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var gm=new tr,_m=new lu(1,1),vm=new ar,ym=new or,bm=new Es,xm=[],Sm=[],Cm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function Em(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xm[i];if(a===void 0&&(a=new Float32Array(i),xm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function eh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function th(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nh(e,t){let n=Sm[t];n===void 0&&(n=new Int32Array(t),Sm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2fv(this.addr,t),th(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(eh(n,t))return;e.uniform3fv(this.addr,t),th(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4fv(this.addr,t),th(n,t)}}function sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;Tm.set(r),e.uniformMatrix2fv(this.addr,!1,Tm),th(n,r)}}function ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;wm.set(r),e.uniformMatrix3fv(this.addr,!1,wm),th(n,r)}}function lh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;Cm.set(r),e.uniformMatrix4fv(this.addr,!1,Cm),th(n,r)}}function uh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2iv(this.addr,t),th(n,t)}}function fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eh(n,t))return;e.uniform3iv(this.addr,t),th(n,t)}}function ph(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4iv(this.addr,t),th(n,t)}}function mh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2uiv(this.addr,t),th(n,t)}}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eh(n,t))return;e.uniform3uiv(this.addr,t),th(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4uiv(this.addr,t),th(n,t)}}function vh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(_m.compareFunction=515,a=_m):a=gm,n.setTexture2D(t||a,i)}function yh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ym,i)}function bh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||bm,i)}function xh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vm,i)}function Sh(e){switch(e){case 5126:return rh;case 35664:return ih;case 35665:return ah;case 35666:return oh;case 35674:return sh;case 35675:return ch;case 35676:return lh;case 5124:case 35670:return uh;case 35667:case 35671:return dh;case 35668:case 35672:return fh;case 35669:case 35673:return ph;case 5125:return mh;case 36294:return hh;case 36295:return gh;case 36296:return _h;case 35678:case 36198:case 36298:case 36306:case 35682:return vh;case 35679:case 36299:case 36307:return yh;case 35680:case 36300:case 36308:case 36293:return bh;case 36289:case 36303:case 36311:case 36292:return xh}}function Ch(e,t){e.uniform1fv(this.addr,t)}function wh(e,t){let n=Em(t,this.size,2);e.uniform2fv(this.addr,n)}function Th(e,t){let n=Em(t,this.size,3);e.uniform3fv(this.addr,n)}function Eh(e,t){let n=Em(t,this.size,4);e.uniform4fv(this.addr,n)}function eg(e,t){let n=Em(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function tg(e,t){let n=Em(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ng(e,t){let n=Em(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rg(e,t){e.uniform1iv(this.addr,t)}function ig(e,t){e.uniform2iv(this.addr,t)}function ag(e,t){e.uniform3iv(this.addr,t)}function og(e,t){e.uniform4iv(this.addr,t)}function sg(e,t){e.uniform1uiv(this.addr,t)}function cg(e,t){e.uniform2uiv(this.addr,t)}function lg(e,t){e.uniform3uiv(this.addr,t)}function ug(e,t){e.uniform4uiv(this.addr,t)}function dg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||gm,a[e])}function fg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ym,a[e])}function pg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||bm,a[e])}function mg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vm,a[e])}function hg(e){switch(e){case 5126:return Ch;case 35664:return wh;case 35665:return Th;case 35666:return Eh;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return rg;case 35667:case 35671:return ig;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return sg;case 36294:return cg;case 36295:return lg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}var gg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sh(t.type)}},_g=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}},vg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},yg=/(\w+)(\])?(\[|\.)?/g;function bg(e,t){e.seq.push(t),e.map[t.id]=t}function xg(e,t,n){let r=e.name,i=r.length;for(yg.lastIndex=0;;){let a=yg.exec(r),o=yg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bg(n,l===void 0?new gg(s,e,t):new _g(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vg(s),bg(n,e)),n=e}}}var Sg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xg(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Cg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wg=37297,Tg=0;function Eg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var e_=new I;function t_(e){vn._getMatrix(e_,vn.workingColorSpace,e);let t=`mat3( ${e_.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(e)){case ht:return[t,`LinearTransferOETF`];case gt:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function n_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Eg(e.getShaderSource(t),r)}return i}function r_(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var i_=new F;function a_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function o_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function s_(e){return e!==``}function c_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function l_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function d_(e){return e.replace(u_,p_)}var f_=new Map;function p_(e,t){let n=B[t];if(n===void 0){let e=f_.get(t);if(e!==void 0)n=B[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return d_(n)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h_(e){return e.replace(m_,g_)}function g_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function __(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function v_(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function y_(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function b_(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function x_(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function S_(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=v_(n),d=y_(n),f=b_(n),p=x_(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(s_).join(`
`),h=a_(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(s_).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(s_).join(`
`)).length>0&&(v+=`
`)):(_=[__(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(s_).join(`
`),v=[__(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:B.tonemapping_pars_fragment,n.toneMapping===0?``:r_(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,B.colorspace_pars_fragment,function(e,t){let n=t_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vn.getLuminanceCoefficients(i_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i_.x.toFixed(4)}, ${i_.y.toFixed(4)}, ${i_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(s_).join(`
`)),s=d_(s),s=c_(s,n),s=l_(s,n),c=d_(c),c=c_(c,n),c=l_(c,n),s=h_(s),c=h_(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=Cg(a,a.VERTEX_SHADER,b),C=Cg(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,i=a.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=n_(a,S,`vertex`),n=n_(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new Sg(a,g),E=o_(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let ee=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=a.getProgramParameter(g,wg)),ee},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var C_=0,w_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new T_(e),t.set(e,n)),n}},T_=class{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}};function E_(e,t,n,r,i,a,o){let s=new _i,c=new w_,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,ee,te,D,O;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=ap[C];ee=e.vertexShader,te=e.fragmentShader}else ee=a.vertexShader,te=a.fragmentShader,c.update(a),D=c.getVertexShaderID(a),O=c.getFragmentShaderID(a);let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),k=_.isInstancedMesh===!0,ie=_.isBatchedMesh===!0,ae=!!a.map,oe=!!a.matcap,se=!!x,ce=!!a.aoMap,le=!!a.lightMap,ue=!!a.bumpMap,de=!!a.normalMap,fe=!!a.displacementMap,pe=!!a.emissiveMap,me=!!a.metalnessMap,he=!!a.roughnessMap,ge=a.anisotropy>0,_e=a.clearcoat>0,ve=a.dispersion>0,ye=a.iridescence>0,be=a.sheen>0,A=a.transmission>0,xe=ge&&!!a.anisotropyMap,Se=_e&&!!a.clearcoatMap,Ce=_e&&!!a.clearcoatNormalMap,j=_e&&!!a.clearcoatRoughnessMap,we=ye&&!!a.iridescenceMap,M=ye&&!!a.iridescenceThicknessMap,Te=be&&!!a.sheenColorMap,Ee=be&&!!a.sheenRoughnessMap,et=!!a.specularMap,tt=!!a.specularColorMap,nt=!!a.specularIntensityMap,rt=A&&!!a.transmissionMap,it=A&&!!a.thicknessMap,at=!!a.gradientMap,ot=!!a.alphaMap,st=a.alphaTest>0,ct=!!a.alphaHash,lt=!!a.extensions,ut=0;a.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:ee,fragmentShader:te,defines:a.defines,customVertexShaderID:D,customFragmentShaderID:O,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ie,batchingColor:ie&&_._colorsTexture!==null,instancing:k,instancingColor:k&&_.instanceColor!==null,instancingMorph:k&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:mt,alphaToCoverage:!!a.alphaToCoverage,map:ae,matcap:oe,envMap:se,envMapMode:se&&x.mapping,envMapCubeUVHeight:S,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:f&&fe,emissiveMap:pe,normalMapObjectSpace:de&&a.normalMapType===1,normalMapTangentSpace:de&&a.normalMapType===0,metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:xe,clearcoat:_e,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:j,dispersion:ve,iridescence:ye,iridescenceMap:we,iridescenceThicknessMap:M,sheen:be,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:A,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:a.combine,mapUv:ae&&h(a.map.channel),aoMapUv:ce&&h(a.aoMap.channel),lightMapUv:le&&h(a.lightMap.channel),bumpMapUv:ue&&h(a.bumpMap.channel),normalMapUv:de&&h(a.normalMap.channel),displacementMapUv:fe&&h(a.displacementMap.channel),emissiveMapUv:pe&&h(a.emissiveMap.channel),metalnessMapUv:me&&h(a.metalnessMap.channel),roughnessMapUv:he&&h(a.roughnessMap.channel),anisotropyMapUv:xe&&h(a.anisotropyMap.channel),clearcoatMapUv:Se&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:M&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&h(a.sheenRoughnessMap.channel),specularMapUv:et&&h(a.specularMap.channel),specularColorMapUv:tt&&h(a.specularColorMap.channel),specularIntensityMapUv:nt&&h(a.specularIntensityMap.channel),transmissionMapUv:rt&&h(a.transmissionMap.channel),thicknessMapUv:it&&h(a.thicknessMap.channel),alphaMapUv:ot&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(de||ge),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(ae||ot),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ae&&a.map.isVideoTexture===!0&&vn.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&a.emissiveMap.isVideoTexture===!0&&vn.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:lt&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&a.extensions.multiDraw===!0||ie)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=ap[t];n=ms.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new S_(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function e1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function t1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r1(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||t1),r.length>1&&r.sort(t||n1),i.length>1&&i.sort(t||n1)}}}function i1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new r1,e.set(t,[i])):n>=r.length?(i=new r1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function a1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new F,color:new R};break;case`SpotLight`:n={position:new F,direction:new F,color:new R,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new R,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new R,groundColor:new R};break;case`RectAreaLight`:n={color:new R,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function o1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var s1=0;function c1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function l1(e){let t=new a1,n=o1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new F);let i=new F,a=new L,o=new L;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(c1);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=s1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function u1(e){let t=new l1(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function d1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new u1(e),t.set(n,[a])):r>=i.length?(a=new u1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p1=`uniform sampler2D shadow_pass;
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
}`;function m1(e,t,n){let r=new ml,a=new P,o=new P,s=new nr,c=new dd({depthPacking:ft}),l=new fd,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new _s({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:f1,fragmentShader:p1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new xo;h.setAttribute(`position`,new z(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new os(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:i,magFilter:i};f.map!==null&&f.map.dispose(),f.map=new ir(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new ir(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var h1={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function g1(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=h1[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new R(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),D=O>=2):(O=parseFloat(/^WebGL (\d)/.exec(ne)[1]),D=O>=1);let re=null,k={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new nr().fromArray(ie),se=new nr().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ue(e.DEPTH_TEST),r.setFunc(3),he(!1),ge(1),ue(e.CULL_FACE),me(0);function ue(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(de(e.BLEND),f=!1);else if(f===!1&&(ue(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(fe[n],fe[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function he(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function ge(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function _e(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(E!==n||ee!==r)&&(e.polygonOffset(n,r),E=n,ee=r)):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ue,disable:de,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:me,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let o=t.side===1;a&&(o=!o),he(o),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:he,setCullFace:ge,setLineWidth:function(t){t!==T&&(D&&e.lineWidth(t),T=t)},setPolygonOffset:_e,setScissorTest:function(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+te-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+te-1:re);let i=k[r];i===void 0&&(i={type:void 0,texture:void 0},k[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=k[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},re=null,k={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new R(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _1(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new P,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):dn(`canvas`)}function w(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function te(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(t,n,r,i,a=!1){if(t!==null){if(e[t]!==void 0)return e[t];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let o=n;if(n===e.RED&&(r===e.FLOAT&&(o=e.R32F),r===e.HALF_FLOAT&&(o=e.R16F),r===e.UNSIGNED_BYTE&&(o=e.R8)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.R8UI),r===e.UNSIGNED_SHORT&&(o=e.R16UI),r===e.UNSIGNED_INT&&(o=e.R32UI),r===e.BYTE&&(o=e.R8I),r===e.SHORT&&(o=e.R16I),r===e.INT&&(o=e.R32I)),n===e.RG&&(r===e.FLOAT&&(o=e.RG32F),r===e.HALF_FLOAT&&(o=e.RG16F),r===e.UNSIGNED_BYTE&&(o=e.RG8)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RG8UI),r===e.UNSIGNED_SHORT&&(o=e.RG16UI),r===e.UNSIGNED_INT&&(o=e.RG32UI),r===e.BYTE&&(o=e.RG8I),r===e.SHORT&&(o=e.RG16I),r===e.INT&&(o=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGB8UI),r===e.UNSIGNED_SHORT&&(o=e.RGB16UI),r===e.UNSIGNED_INT&&(o=e.RGB32UI),r===e.BYTE&&(o=e.RGB8I),r===e.SHORT&&(o=e.RGB16I),r===e.INT&&(o=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(o=e.RGBA16UI),r===e.UNSIGNED_INT&&(o=e.RGBA32UI),r===e.BYTE&&(o=e.RGBA8I),r===e.SHORT&&(o=e.RGBA16I),r===e.INT&&(o=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_INT_5_9_9_9_REV&&(o=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(o=e.R11F_G11F_B10F)),n===e.RGBA){let t=a?ht:vn.getTransfer(i);r===e.FLOAT&&(o=e.RGBA32F),r===e.HALF_FLOAT&&(o=e.RGBA16F),r===e.UNSIGNED_BYTE&&(o=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT_4_4_4_4&&(o=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(o=e.RGB5_A1)}return(o===e.R16F||o===e.R32F||o===e.RG16F||o===e.RG32F||o===e.RGBA16F||o===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),o}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ne(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=e.target;t.removeEventListener(`dispose`,re),ie(t),t.isVideoTexture&&y.delete(t)}function k(e){let t=e.target;t.removeEventListener(`dispose`,k),oe(t)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function ae(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=x.get(r);delete i[n.__cacheKey],h.memory.textures--}function oe(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let se=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}let ue={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},de={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,ue[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ue[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ue[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,de[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,de[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,fe[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=ce(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=he(r.start,n.width,4),c=he(t.start,n.width,4);r.start<=i+1&&s===c&&he(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=e.getParameter(e.UNPACK_ROW_LENGTH),c=e.getParameter(e.UNPACK_SKIP_PIXELS),l=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,s),e.pixelStorei(e.UNPACK_SKIP_PIXELS,c),e.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function _e(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=me(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){d.activeTexture(e.TEXTURE0+r);let t=vn.getPrimaries(vn.workingColorSpace),c=n.colorSpace===``?null:vn.getPrimaries(n.colorSpace),l=n.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=w(n.image,!1,p.maxTextureSize);u=M(n,u);let f=m.convert(n.format,n.colorSpace),h=m.convert(n.type),g=D(n.internalFormat,f,h,n.colorSpace,n.isVideoTexture);pe(i,n);let _,v=n.mipmaps,y=n.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=ne(n,u);if(n.isDepthTexture)g=O(n.format===ee,n.type),b&&(y?d.texStorage2D(e.TEXTURE_2D,1,g,u.width,u.height):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,null));else if(n.isDataTexture){if(v.length>0){y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data);n.generateMipmaps=!1}else y?(b&&d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height),x&&ge(n,u,f,h)):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,u.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){y&&b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,u.depth);for(let t=0,r=v.length;t<r;t++)if(_=v[t],n.format!==1023){if(f!==null){if(y){if(x){if(n.layerUpdates.size>0){let r=tp(_.width,_.height,n.format,n.type);for(let i of n.layerUpdates){let n=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,f,n)}n.clearLayerUpdates()}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,_.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,_.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,h,_.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,f,h,_.data)}else{y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,_.data):d.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(n.isDataArrayTexture){if(y){if(b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,u.width,u.height,u.depth),x){if(n.layerUpdates.size>0){let t=tp(u.width,u.height,n.format,n.type);for(let r of n.layerUpdates){let n=u.data.subarray(r*t/u.data.BYTES_PER_ELEMENT,(r+1)*t/u.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,u.width,u.height,1,f,h,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,g,u.width,u.height,u.depth,0,f,h,u.data)}else if(n.isData3DTexture)y?(b&&d.texStorage3D(e.TEXTURE_3D,S,g,u.width,u.height,u.depth),x&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)):d.texImage3D(e.TEXTURE_3D,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(n.isFramebufferTexture){if(b){if(y)d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height);else{let t=u.width,n=u.height;for(let r=0;r<S;r++)d.texImage2D(e.TEXTURE_2D,r,g,t,n,0,f,h,null),t>>=1,n>>=1}}}else if(v.length>0){if(y&&b){let t=Te(v[0]);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f,h,_):d.texImage2D(e.TEXTURE_2D,t,g,f,h,_);n.generateMipmaps=!1}else if(y){if(b){let t=Te(u);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,f,h,u)}else d.texImage2D(e.TEXTURE_2D,0,g,f,h,u);T(n)&&E(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ve(t,n,r){if(n.image.length!==6)return;let i=me(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=vn.getPrimaries(vn.workingColorSpace),s=n.colorSpace===``?null:vn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=w(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=M(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=D(n.internalFormat,g,_,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=ne(n,h),C;if(pe(e.TEXTURE_CUBE_MAP,n),l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Te(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}T(n)&&E(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ye(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=D(r.internalFormat,s,c,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),we(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,j(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=j(n);we(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=D(a.internalFormat,o,s,a.colorSpace),l=j(n);r&&we(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):we(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function A(t,n){if(n&&n.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let r=f.get(n.depthTexture);r.__renderTarget=n,r.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),le(n.depthTexture,0);let i=r.__webglTexture,a=j(n);if(n.depthTexture.format===1026)we(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0);else if(n.depthTexture.format===1027)we(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0);else throw Error(`Unknown depthTexture format`)}function xe(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?A(n.__webglFramebuffer[0],t):A(n.__webglFramebuffer,t)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),be(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),be(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[],Ce=[];function j(e){return Math.min(p.maxSamples,e.samples)}function we(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function M(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=se;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.setTexture2D=le,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?_e(r,t,n):d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?_e(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=function(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ve(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)},this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&ye(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&xe(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,k);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&we(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=D(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),l=j(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),be(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),pe(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)ye(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else ye(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);T(n)&&E(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),pe(s,i),ye(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),T(i)&&E(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),pe(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)ye(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else ye(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);T(n)&&E(a),d.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),E(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Se.length=0,Ce.length=0,Se.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.resolveDepthBuffer===!1&&(Se.push(o),Ce.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=we}function v1(e,t){return{convert:function(n,r=``){let i,a=vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`,x1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _s({vertexShader:y1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new os(new cd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S1=class extends xt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new x1,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],te=new P,D=null,O=new Ss;O.viewport=new nr;let ne=new Ss;ne.viewport=new nr;let re=[O,ne],k=new _f,ie=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new rc,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new rc,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new rc,C[e]=t),t.getHandSpace()};function oe(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ie=null,ae=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(te.width,te.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(te),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ee:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ir(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new lu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ir(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let le=new F,ue=new F;function de(e,t,n){le.setFromMatrixPosition(t.matrixWorld),ue.setFromMatrixPosition(n.matrixWorld);let r=le.distanceTo(ue),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function fe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),k.near=ne.near=O.near=t,k.far=ne.far=O.far=n,(ie!==k.near||ae!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ie=k.near,ae=k.far),k.layers.mask=e.layers.mask|6,O.layers.mask=k.layers.mask&3,ne.layers.mask=k.layers.mask&5;let i=e.parent,a=k.cameras;fe(k,i);for(let e=0;e<a.length;e++)fe(a[e],i);a.length===2?de(k,O,ne):k.projectionMatrix.copy(O.projectionMatrix),pe(e,k,i)};function pe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(e){return v[e]};let me=null,he=new rp;he.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new Ss,o.layers.enable(n),o.viewport=new nr,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new uu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}me&&me(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){me=e},this.dispose=function(){}}},C1=new gi,w1=new L;function T1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,C1.copy(o),C1.x*=-1,C1.y*=-1,C1.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(C1.y*=-1,C1.z*=-1),e.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(C1)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ps(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function E1(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var e0=class{constructor(e={}){let{canvas:t=fn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),g=new Int32Array(4),v=null,y=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=pt;let w=0,T=0,E=null,ee=-1,te=null,D=new nr,O=new nr,ne=null,re=new R(0),k=0,ie=t.width,ae=t.height,oe=1,se=null,ce=null,le=new nr(0,0,ie,ae),ue=new nr(0,0,ie,ae),de=!1,fe=new ml,pe=!1,me=!1,he=new L,ge=new F,_e=new nr,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return E===null?oe:1}let A=n;function xe(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,St,!1),t.addEventListener(`webglcontextrestored`,Ct,!1),t.addEventListener(`webglcontextcreationerror`,wt,!1),A===null){let t=`webgl2`;if((A=xe(t,e))===null)throw xe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let Se,Ce,j,we,M,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,ht,gt,_t,vt;function yt(){Se=new um(A),Se.init(),gt=new v1(A,Se),Ce=new fp(A,Se,e,gt),j=new g1(A,Se),Ce.reversedDepthBuffer&&p&&j.buffers.depth.setReversed(!0),we=new pm(A),M=new e1,Te=new _1(A,Se,j,M,Ce,gt,we),Ee=new mp(S),et=new lm(S),tt=new ip(A),_t=new up(A,tt),nt=new dm(A,tt,we,_t),rt=new hm(A,nt,tt,we),dt=new mm(A,Ce,Te),ct=new pp(M),it=new E_(S,Ee,et,Se,Ce,_t,ct),at=new T1(S,M),ot=new i1,st=new d1(Se),ut=new lp(S,Ee,et,j,rt,m,s),lt=new m1(S,rt,Ce),vt=new E1(A,we,Ce,j),ft=new dp(A,Se,we),ht=new fm(A,Se,we),we.programs=it.programs,S.capabilities=Ce,S.extensions=Se,S.properties=M,S.renderLists=ot,S.shadowMap=lt,S.state=j,S.info=we}yt();let xt=new S1(S,A);this.xr=xt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(ie,ae,!1))},this.getSize=function(e){return e.set(ie,ae)},this.setSize=function(e,n,r=!0){xt.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ie=e,ae=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ie*oe,ae*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,ae=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(D)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),j.viewport(D.copy(le).multiplyScalar(oe).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),j.scissor(O.copy(ue).multiplyScalar(oe).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){j.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,A.clearBufferuiv(A.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,A.clearBufferiv(A.COLOR,0,g))}else r|=A.COLOR_BUFFER_BIT}t&&(r|=A.DEPTH_BUFFER_BIT),n&&(r|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),A.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),ut.dispose(),ot.dispose(),st.dispose(),M.dispose(),Ee.dispose(),et.dispose(),rt.dispose(),_t.dispose(),vt.dispose(),it.dispose(),xt.dispose(),xt.removeEventListener(`sessionstart`,en),xt.removeEventListener(`sessionend`,tn),nn.stop()};function St(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function Ct(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=we.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;yt(),we.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function wt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Tt(e){let t=e.target;t.removeEventListener(`dispose`,Tt),function(e){(function(e){let t=M.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial&&it.releaseShaderCache(e))})(e),M.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=un(e,t,n,r,i);j.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=tt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(j.setLineWidth(r.wireframeLinewidth*be()),g.setMode(A.LINES)):g.setMode(A.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),j.setLineWidth(e*be()),i.isLineSegments?g.setMode(A.LINES):i.isLineLoop?g.setMode(A.LINE_LOOP):g.setMode(A.LINE_STRIP)}else i.isPoints?g.setMode(A.POINTS):i.isSprite&&g.setMode(A.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)mn(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=M.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(A,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Et(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,n),e.side=0,e.needsUpdate=!0,cn(e,t,n),e.side=2):cn(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=st.get(n),y.init(t),x.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Et(a,n,e),r.add(a)}else Et(t,n,e),r.add(t)}}),y=x.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){M.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let N=null;function en(){nn.stop()}function tn(){nn.start()}let nn=new rp;nn.setAnimationLoop(function(e){N&&N(e)}),typeof self<`u`&&nn.setContext(self),this.setAnimationLoop=function(e){N=e,xt.setAnimationLoop(e),e===null?nn.stop():nn.start()},xt.addEventListener(`sessionstart`,en),xt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(t),t=xt.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),y=st.get(e,x.length),y.init(t),x.push(y),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),fe.setFromProjectionMatrix(he,bt,t.reversedDepth),me=this.localClippingEnabled,pe=ct.init(this.clippingPlanes,me),v=ot.get(e,b.length),v.init(),b.push(v),xt.enabled===!0&&xt.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&rn(e,t,-1/0,S.sortObjects)}rn(e,t,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(se,ce),(ye=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1)&&ut.addToRenderList(v,e),this.info.render.frame++,pe===!0&&ct.beginShadows();let n=y.state.shadowsArray;lt.render(n,e,t),pe===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=v.opaque,i=v.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)P(r,i,e,n[t]);ye&&ut.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];an(v,e,r,r.viewport)}}else i.length>0&&P(r,i,e,t),ye&&ut.render(e),an(v,e,t);E!==null&&T===0&&(Te.updateMultisampleRenderTarget(E),Te.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),_t.resetDefaultState(),ee=-1,te=null,x.pop(),x.length>0?(y=x[x.length-1],pe===!0&&ct.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,b.pop(),v=b.length>0?b[b.length-1]:null};function rn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||fe.intersectsSprite(e)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let t=rt.update(e),i=e.material;i.visible&&v.push(e,t,i,n,_e.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||fe.intersectsObject(e))){let t=rt.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),_e.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&v.push(e,t,s,n,_e.z,o)}}else i.visible&&v.push(e,t,i,n,_e.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rn(i[e],t,n,r)}function an(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),pe===!0&&ct.setGlobalState(S.clippingPlanes,n),r&&j.viewport(D.copy(r)),i.length>0&&on(i,t,n),a.length>0&&on(a,t,n),o.length>0&&on(o,t,n),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function P(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`)?_:u,minFilter:l,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vn.workingColorSpace}));let a=y.state.transmissionRenderTarget[r.id],o=r.viewport||D;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),c=S.getActiveCubeFace(),d=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(re),(k=S.getClearAlpha())<1&&S.setClearColor(0xffffff,.5),S.clear(),ye&&ut.render(n);let f=S.toneMapping;S.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),pe===!0&&ct.setGlobalState(S.clippingPlanes,r),on(e,n,r),Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,sn(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a))}S.setRenderTarget(s,c,d),S.setClearColor(re,k),p!==void 0&&(r.viewport=p),S.toneMapping=f}function on(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&sn(o,t,n,s,l,c)}}function sn(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function cn(e,t,n){t.isScene!==!0&&(t=ve);let r=M.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?et:Ee).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Tt),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ln(e,s),u}else s.uniforms=it.getUniforms(e),e.onBeforeCompile(s,S),u=it.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=ct.uniform),ln(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function I(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Sg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ln(e,t){let n=M.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function un(e,t,n,r,i){t.isScene!==!0&&(t=ve),Te.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:mt,c=(r.isMeshStandardMaterial?et:Ee).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=M.get(r),v=y.state.lights;if(pe===!0&&(me===!0||e!==te)){let t=e===te&&r.id===ee;ct.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==ct.numPlanes||_.numIntersection!==ct.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=cn(r,t,i));let C=!1,w=!1,T=!1,D=x.getUniforms(),O=_.uniforms;if(j.useProgram(x.program)&&(T=w=C=!0),r.id!==ee&&(ee=r.id,w=!0),C||te!==e){j.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(A,`projectionMatrix`,e.projectionMatrix),D.setValue(A,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(A,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&D.setValue(A,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(A,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,T=w=!0)}if(i.isSkinnedMesh){D.setOptional(A,i,`bindMatrix`),D.setOptional(A,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(A,`boneTexture`,e.boneTexture,Te))}i.isBatchedMesh&&(D.setOptional(A,i,`batchingTexture`),D.setValue(A,`batchingTexture`,i._matricesTexture,Te),D.setOptional(A,i,`batchingIdTexture`),D.setValue(A,`batchingIdTexture`,i._indirectTexture,Te),D.setOptional(A,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(A,`batchingColorTexture`,i._colorsTexture,Te));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&dt.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,D.setValue(A,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(O.envMap.value=c,O.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),w&&(D.setValue(A,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&dn(O,T),a&&r.fog===!0&&at.refreshFogUniforms(O,a),at.refreshMaterialUniforms(O,r,oe,ae,y.state.transmissionRenderTarget[e.id]),Sg.upload(A,I(_),O,Te)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Sg.upload(A,I(_),O,Te),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(A,`center`,i.center),D.setValue(A,`modelViewMatrix`,i.modelViewMatrix),D.setValue(A,`normalMatrix`,i.normalMatrix),D.setValue(A,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,x),vt.bind(n,x)}}return x}function dn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=M.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),M.get(e.texture).__webglTexture=t,M.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=M.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let pn=A.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=M.get(e);if(s.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(A.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)Te.setupRenderTarget(e);else if(s.__hasExternalTextures)Te.rebindTextures(e,M.get(e.texture).__webglTexture,M.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&M.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Te.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=M.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&Te.useMultisampledRTT(e)===!1?M.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,D.copy(e.viewport),O.copy(e.scissor),ne=e.scissorTest}else D.copy(le).multiplyScalar(oe).floor(),O.copy(ue).multiplyScalar(oe).floor(),ne=de;if(n!==0&&(i=pn),j.bindFramebuffer(A.FRAMEBUFFER,i)&&r&&j.drawBuffers(e,i),j.viewport(D),j.scissor(O),j.setScissorTest(ne),a){let r=M.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=M.get(e.textures[t]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=M.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=M.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){j.bindFramebuffer(A.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!Ce.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Ce.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),A.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a))}finally{let e=E===null?null:M.get(E).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=M.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){j.bindFramebuffer(A.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!Ce.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Ce.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.bufferData(A.PIXEL_PACK_BUFFER,a.byteLength,A.STREAM_READ),e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),A.readPixels(t,n,r,i,gt.convert(l),gt.convert(u),0);let f=E===null?null:M.get(E).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,f);let p=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await hn(A,p,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,a),A.deleteBuffer(d),A.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Te.setTexture2D(e,0),A.copyTexSubImage2D(A.TEXTURE_2D,n,0,0,o,s,i,a),j.unbindTexture()};let gn=A.createFramebuffer(),_n=A.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(mn(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(Te.setTexture3D(t,0),v=A.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Te.setTexture2DArray(t,0),v=A.TEXTURE_2D_ARRAY):(Te.setTexture2D(t,0),v=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,t.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,t.unpackAlignment);let y=A.getParameter(A.UNPACK_ROW_LENGTH),b=A.getParameter(A.UNPACK_IMAGE_HEIGHT),x=A.getParameter(A.UNPACK_SKIP_PIXELS),S=A.getParameter(A.UNPACK_SKIP_ROWS),C=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,h.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,h.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,l),A.pixelStorei(A.UNPACK_SKIP_ROWS,u),A.pixelStorei(A.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=M.get(e),r=M.get(t),h=M.get(n.__renderTarget),g=M.get(r.__renderTarget);j.bindFramebuffer(A.READ_FRAMEBUFFER,h.__webglFramebuffer),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,M.get(e).__webglTexture,i,d+n),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,M.get(t).__webglTexture,a,m+n)),A.blitFramebuffer(l,u,o,s,f,p,o,s,A.DEPTH_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||M.has(e)){let n=M.get(e),r=M.get(t);j.bindFramebuffer(A.READ_FRAMEBUFFER,gn),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,_n);for(let e=0;e<c;e++)w?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,n.__webglTexture,i),T?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,r.__webglTexture,a),i===0?T?A.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):A.copyTexSubImage2D(v,a,f,p,l,u,o,s):A.blitFramebuffer(l,u,o,s,f,p,o,s,A.COLOR_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?A.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h);A.pixelStorei(A.UNPACK_ROW_LENGTH,y),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,b),A.pixelStorei(A.UNPACK_SKIP_PIXELS,x),A.pixelStorei(A.UNPACK_SKIP_ROWS,S),A.pixelStorei(A.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&A.generateMipmap(v),j.unbindTexture()},this.initRenderTarget=function(e){M.get(e).__webglFramebuffer===void 0&&Te.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Te.setTextureCube(e,0):e.isData3DTexture?Te.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Te.setTexture2DArray(e,0):Te.setTexture2D(e,0),j.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,j.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=vn._getUnpackColorSpace()}},H=(e,t,n)=>e<t?t:e>n?n:e,t0=(e,t,n)=>e+(t-e)*n,U=(e,t,n)=>{let r=H((n-e)/(t-e),0,1);return r*r*(3-2*r)},W=(e,t,n,r)=>t+(e-t)*Math.exp(-r/n),n0=e=>{let t=(e+Math.PI)%(Math.PI*2);return(t<0?t+Math.PI*2:t)-Math.PI},r0=(e,t,n,r)=>e+n0(t-e)*(1-Math.exp(-r/n));function i0(e){"@babel/helpers - typeof";return i0=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},i0(e)}function a0(e,t){if(i0(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(i0(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function G(e,t,n){return(t=function(e){var t=a0(e,`string`);return i0(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var o0=e=>440*2**((e-69)/12),s0=[{bass:38,pad:[57,62,66,69],mel:[74,76,78,81,85]},{bass:43,pad:[55,59,62,66],mel:[74,78,79,81,86]},{bass:47,pad:[54,59,62,66],mel:[73,74,78,81,83]},{bass:45,pad:[57,61,64,69],mel:[73,76,78,81,85]}],c0=class{constructor(){G(this,`ctx`,null),G(this,`master`,void 0),G(this,`music`,void 0),G(this,`amb`,void 0),G(this,`veil`,void 0),G(this,`room`,void 0),G(this,`roomIn`,void 0),G(this,`crackAt`,0),G(this,`boomAt`,9),G(this,`bubbleAt`,0),G(this,`sfx`,void 0),G(this,`reverb`,void 0),G(this,`white`,void 0),G(this,`pink`,void 0),G(this,`layers`,null),G(this,`volumes`,{music:.6,ambience:.8,effects:.8}),G(this,`musicAt`,0),G(this,`chord`,0),G(this,`barsLeft`,0),G(this,`birdAt`,3),G(this,`pulse`,!1),G(this,`pulseAt`,0),G(this,`pulseN`,0),G(this,`t`,0)}get running(){return this.ctx?.state===`running`}async unlock(){try{if(!this.ctx){let e=globalThis.AudioContext??globalThis.webkitAudioContext;if(!e)return!1;this.ctx=new e({latencyHint:`interactive`}),this.build(this.ctx)}return await Promise.race([this.ctx.resume(),new Promise(e=>setTimeout(e,400))]),this.running}catch{return!1}}suspend(){this.ctx?.suspend().catch(()=>{})}duck(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.amb.gain.setTargetAtTime(this.volumes.ambience**2*(e?.16:1),t,.25),this.music.gain.setTargetAtTime(this.volumes.music**2*(e?.55:.9),t,.4)}ui(e){let t=this.ctx;t&&t.state===`running`&&({move:[1318.5],ok:[880,1318.5],open:[587.3,880],back:[880,587.3]}[e].forEach((n,r)=>{let i=t.currentTime+r*.055;for(let[r,a,o]of[[1,.05,.5],[2.76,.014,.16],[5.4,.006,.06]]){let s=t.createOscillator(),c=t.createGain();s.frequency.value=n*r,c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(a*(e===`move`?.5:1),i+.004),c.gain.exponentialRampToValueAtTime(1e-4,i+o),s.connect(c).connect(this.sfx),r===1&&c.connect(this.reverb),s.start(i),s.stop(i+o+.02),s.onended=()=>c.disconnect()}}),e===`open`||e===`back`)&&this.burst(this.pink,`bandpass`,e===`open`?500:1400,e===`open`?1500:500,.4,.07,.12)}setVolumes(e,t,n){if(this.volumes={music:e,ambience:t,effects:n},!this.ctx)return;let r=this.ctx.currentTime;this.music.gain.setTargetAtTime(e*e*.9,r,.08),this.amb.gain.setTargetAtTime(t*t,r,.08),this.sfx.gain.setTargetAtTime(n*n,r,.08)}build(e){let t=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r},n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.connect(e.destination),this.master=t(.85,n),this.veil=e.createBiquadFilter(),this.veil.type=`lowpass`,this.veil.frequency.value=2e4,this.veil.Q.value=.3,this.veil.connect(this.master),this.music=t(0,this.master),this.amb=t(0,this.veil),this.sfx=t(0,this.veil);let r=e.sampleRate*3;this.white=e.createBuffer(1,r,e.sampleRate),this.pink=e.createBuffer(1,r,e.sampleRate);let i=this.white.getChannelData(0),a=this.pink.getChannelData(0),o=0,s=0,c=0;for(let e=0;e<r;e++){let t=Math.random()*2-1;i[e]=t,o=.997*o+t*.0555,s=.963*s+t*.2965,c=.57*c+t*1.0527,a[e]=(o+s+c+t*.1848)*.12}let l=Math.floor(e.sampleRate*.08);for(let e of[i,a])for(let t=0;t<l;t++){let n=t/l;e[t]=e[t]*n+e[r-l+t]*(1-n)}this.reverb=e.createConvolver();let u=e.createBuffer(2,e.sampleRate*2.6,e.sampleRate);for(let e=0;e<2;e++){let t=u.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}this.reverb.buffer=u,this.reverb.connect(t(.32,this.music)),this.room=e.createConvolver(),this.room.buffer=u,this.roomIn=t(0,this.room),this.sfx.connect(this.roomIn),this.amb.connect(this.roomIn),this.room.connect(t(.5,this.master));let d=(t,n,r,i,a,o=1)=>{let s=e.createBufferSource();s.buffer=t,s.loop=!0,s.loopEnd=2.92,s.playbackRate.value=o;let c=e.createBiquadFilter();c.type=n,c.frequency.value=r,c.Q.value=i;let l=`createStereoPanner`in e?e.createStereoPanner():null,u=e.createGain();return u.gain.value=0,l?u.connect(l).connect(a):u.connect(a),s.connect(c).connect(u),s.start(0,Math.random()*2),{gain:u,filter:c,pan:l,level:0}};this.layers={wind:d(this.pink,`lowpass`,300,.4,this.amb),howl:d(this.pink,`bandpass`,600,2.2,this.amb,.9),grass:d(this.white,`bandpass`,4200,.7,this.sfx),stems:d(this.pink,`bandpass`,900,.6,this.sfx,.8),sea:d(this.pink,`lowpass`,420,.3,this.amb,.7),surf:d(this.white,`bandpass`,1700,.4,this.amb,.8),skim:d(this.white,`bandpass`,2400,.5,this.sfx,1.1),rain:d(this.white,`highpass`,2600,.3,this.amb),stream:d(this.pink,`bandpass`,1100,.8,this.amb,1.3),insects:d(this.white,`bandpass`,5200,26,this.amb),fire:d(this.pink,`lowpass`,520,.5,this.amb,.8),deep:d(this.pink,`lowpass`,160,.8,this.music,.5)},this.setVolumes(this.volumes.music,this.volumes.ambience,this.volumes.effects),this.musicAt=e.currentTime+4}to(e,t,n,r){e.level=W(e.level,t,.12,n);let i=this.ctx.currentTime;e.gain.gain.setTargetAtTime(e.level,i,.03),r!==void 0&&e.filter.frequency.setTargetAtTime(r,i,.06)}update(e){let t=this.ctx,n=this.layers;if(!t||!n||t.state!==`running`)return;this.t+=e.dt;let r=H(e.speed/34,0,1),i=.75+.25*Math.sin(this.t*.7)*Math.sin(this.t*.23+1),a=e.gale??0,o=e.cave??0,s=e.under??0;this.veil.frequency.setTargetAtTime(s>.5?420:2e4,t.currentTime,s>.5?.05:.12),this.roomIn.gain.setTargetAtTime(o,t.currentTime,.3),this.side(n.stream,e.streamSide??0),this.side(n.fire,e.fireSide??0),this.to(n.fire,.34*(e.fire??0)*(.8+.2*Math.sin(this.t*5.3)*Math.sin(this.t*3.1)),e.dt),this.to(n.deep,.5*s,e.dt,140+40*Math.sin(this.t*.6)),this.sparks(e,a,s),this.to(n.wind,(.05+.32*a*(.7+.3*Math.sin(this.t*.9))*(1-o)+.75*r**1.4+.08*U(60,500,e.height))*(r>.2?1:i),e.dt,260+1500*r),this.to(n.howl,.32*r**2.2+.07*a*(.5+.5*Math.sin(this.t*.53))*(1-o),e.dt,420+700*r+60*Math.sin(this.t*1.9));let c=.5+.5*Math.sin(this.t*7.3+1.7*Math.sin(this.t*2.9))*Math.sin(this.t*4.1);this.to(n.grass,.36*e.brush*(.55+.45*c),e.dt,3e3+1900*r+700*c),this.to(n.stems,.42*e.brush*(.35+.65*c**2),e.dt,700+500*c);let l=e.sea*(1-U(30,320,e.altitude+(e.overWater?0:e.height*.5))),u=.5+.5*Math.sin(this.t*.62)*Math.sin(this.t*.17+.6);this.to(n.sea,l*(.28+.2*u),e.dt),this.to(n.surf,l*.11*u**2,e.dt,1200+900*u),this.to(n.skim,.5*e.skim,e.dt,1500+2300*r),this.to(n.rain,.3*e.rain,e.dt),this.to(n.stream,.4*e.stream,e.dt);let d=(1-o)*(1-.8*e.rain)*(1-U(6,40,e.altitude))*(1-e.sea)*(1-.7*r);this.to(n.insects,d*(.1+.22*e.night)*(.5+.5*Math.sin(this.t*38))*U(-.2,.5,Math.sin(this.t*.31)),e.dt),this.birdAt-=e.dt,this.birdAt<=0&&(this.birdAt=2.5+Math.random()*8,e.altitude<90&&e.sea<.7&&e.night<.5&&e.rain<.4&&r<.6&&o<.5&&s<.5&&this.bird(.07*(1-r))),this.beat(),this.volumes.music>0&&t.currentTime>this.musicAt-.3&&this.bar(Math.max(this.musicAt,t.currentTime+.05))}side(e,t){e.pan?.pan.setTargetAtTime(H(t,-1,1)*.8,this.ctx.currentTime,.1)}sparks(e,t,n){let r=e.fire??0;if(this.crackAt-=e.dt,r>.04&&this.crackAt<=0){this.crackAt=Math.random()<.3?.03+.07*Math.random():.12+.7*Math.random()**2;let e=r*(.05+.3*Math.random()**3);this.burst(this.white,`bandpass`,1500+3200*Math.random(),900+600*Math.random(),.018+.03*Math.random(),e,.001)}if(this.boomAt-=e.dt*+(t>.55&&e.rain>.5),this.boomAt<=0&&(this.boomAt=14+22*Math.random(),this.burst(this.pink,`lowpass`,150,45,4.5,.55,.5),setTimeout(()=>this.burst(this.pink,`lowpass`,110,38,3.5,.35,.7),900+700*Math.random())),this.bubbleAt-=e.dt*+(n>.5),this.bubbleAt<=0){this.bubbleAt=.9+1.8*Math.random();let e=this.ctx;for(let t=0;t<4;t++){let n=e.createOscillator(),r=e.createGain(),i=e.currentTime+t*(.05+.05*Math.random()),a=210+260*Math.random();n.frequency.setValueAtTime(a,i),n.frequency.exponentialRampToValueAtTime(a*1.9,i+.07),r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.05,i+.012),r.gain.exponentialRampToValueAtTime(1e-4,i+.09),n.connect(r).connect(this.sfx),n.start(i),n.stop(i+.11),n.onended=()=>r.disconnect()}}}kindle(){this.burst(this.pink,`bandpass`,300,1300,.9,.5,.35)}beat(){let e=this.ctx;if(!this.pulse){this.pulseAt=0;return}this.pulseAt===0&&(this.pulseAt=e.currentTime+.1,this.pulseN=0);let t=[62,69,74,69,66,69,78,69],n=[0,-7,-3,-5];for(;this.pulseAt<e.currentTime+.25;){let e=this.pulseN++,r=Math.floor(e/16)%4,i=this.pulseAt;this.pluck(o0(t[e%8]+(r===1?5:r===3?2:0)),i,e%4==0?.05:.028,this.music,.5),e%8==0&&this.piano(o0(50+n[r]),i,.11),this.pulseAt+=.235}}pluck(e,t,n,r,i=1.1){let a=this.ctx,o=a.createGain();o.connect(r),o.connect(this.reverb),[[1,1],[2.76,.26],[5.4,.09]].forEach(([r,s],c)=>{let l=a.createOscillator(),u=a.createGain(),d=i/(1+c*1.4);l.frequency.value=e*r,u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(n*s,t+.005),u.gain.exponentialRampToValueAtTime(1e-4,t+d),l.connect(u).connect(o),l.start(t),l.stop(t+d+.03),c===0&&(l.onended=()=>o.disconnect())})}get live(){return this.ctx?.state===`running`?this.ctx:null}seed(e){let t=this.live,n=[74,76,78,81,83,86,88,90,93,95,98];t&&this.pluck(o0(n[Math.min(e,n.length-1-(e>10&&e%2?1:0))]),t.currentTime,.11,this.sfx)}gate(e){let t=this.live,n=[62,66,69,74,78,81,86];if(!t)return;let r=n[(e+6)%7];this.pluck(o0(r),t.currentTime,.12,this.sfx,1.6),this.pluck(o0(r+12),t.currentTime+.07,.08,this.sfx,1.4),this.burst(this.pink,`bandpass`,700,2600,.5,.42,.05)}tick(e){let t=this.live;t&&(this.pluck(o0(e?86:74),t.currentTime,.13,this.sfx,e?1.8:.6),e&&this.burst(this.pink,`bandpass`,300,2200,.8,.5,.1))}bell(e,t=0){let n=this.live;if(!n)return;let r=n.currentTime,i=o0([50,54,57,59,62,57,45,38][t%8]),a=n.createGain();a.gain.value=e,a.connect(this.sfx),a.connect(this.reverb),[[1,.2,9],[2,.16,7],[2.4,.13,5.5],[3,.08,4.6],[4,.1,3.8],[5.33,.05,2.4],[6.7,.04,1.7],[8.9,.03,.9]].forEach(([e,t,o],s)=>{for(let c of[-1,1]){let l=n.createOscillator(),u=n.createGain();l.frequency.value=i*e+c*(.35+s*.12),u.gain.setValueAtTime(1e-4,r),u.gain.exponentialRampToValueAtTime(t*.62,r+.006),u.gain.exponentialRampToValueAtTime(1e-4,r+o),l.connect(u).connect(a),l.start(r),l.stop(r+o+.05),s===0&&c===1&&(l.onended=()=>a.disconnect())}}),this.burst(this.white,`bandpass`,3800,1400,.09,.22*e,.002)}medal(e){let t=this.live;if(!t)return;let n=t.currentTime+.05;if([[74,78],[74,78,81],[69,74,78,81],[69,74,78,81,86,90]][H(e,0,3)].forEach((e,t)=>{this.piano(o0(e),n+t*.12,.15),this.pluck(o0(e+12),n+t*.12,.05,this.sfx,1.6)}),e===3)for(let e of[50,57,62,66])this.string(o0(e),n,4.2,.035)}fail(){let e=this.live;e&&[69,66,62].forEach((t,n)=>this.piano(o0(t),e.currentTime+n*.24,.11))}updraft(){this.burst(this.pink,`bandpass`,220,1500,1.7,.5,.6)}burstWind(){this.burst(this.pink,`bandpass`,400,3e3,.7,.75,.04),this.burst(this.white,`highpass`,2500,5200,.4,.1,.03)}swell(e){let t=this.live;if(!t)return;let n=t.currentTime+.4,r=Math.max(1,Math.floor(e/4.2));this.musicAt=n+e+14;for(let e=0;e<r;e++){let t=s0[e%4],i=n+e*4.2,a=.4+.6*Math.min(1,e/(r*.7));this.piano(o0(t.bass),i,.17*a),this.piano(o0(t.bass+12),i+2.1,.09*a);for(let e of t.pad)this.string(o0(e),i,5.6,.026*(.6+a));if(e>1)for(let e of t.pad.slice(1,3))this.string(o0(e+12),i,5.4,.015*a);t.mel.slice(0,4).forEach((t,n)=>{e>0&&this.piano(o0(t+(e>r-3&&n>1?12:0)),i+n*1.05,.1*a)})}}bird(e){let t=this.ctx,n=t.createStereoPanner();n.pan.value=Math.random()*1.6-.8,n.connect(this.amb);let r=2300+Math.random()*2200,i=Math.random(),a=t.currentTime+.02,o=2+Math.floor(Math.random()*5);for(let s=0;s<o;s++){let c=t.createOscillator(),l=t.createGain(),u=i<.5?.07+Math.random()*.05:.13+Math.random()*.12,d=r*(1+(Math.random()-.5)*.18);c.frequency.setValueAtTime(d,a),c.frequency.exponentialRampToValueAtTime(d*(i<.5?1.35:.78),a+u*.5),c.frequency.exponentialRampToValueAtTime(d*(i<.5?.9:1.08),a+u),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(e,a+u*.25),l.gain.exponentialRampToValueAtTime(1e-4,a+u),c.connect(l).connect(n),c.start(a),c.stop(a+u+.02),a+=u+.04+Math.random()*.09,s===o-1&&(c.onended=()=>n.disconnect())}}bar(e){this.barsLeft===0&&(this.barsLeft=6+Math.floor(Math.random()*3),this.chord=Math.floor(Math.random()*2));let t=s0[this.chord%s0.length];for(let n of t.pad)this.string(o0(n),e,7,.022);this.piano(o0(t.bass),e,.13),Math.random()<.7&&this.piano(o0(t.bass+12),e+1.35,.06);let n=[0,.675,1.35,2.025,2.7,3.375,4.05],r=Math.floor(Math.random()*t.mel.length);for(let i of n)Math.random()>.42||(r=H(r+Math.floor(Math.random()*3)-1,0,t.mel.length-1),this.piano(o0(t.mel[r]),e+i+Math.random()*.03,.06+Math.random()*.05));this.chord++,this.barsLeft--,this.musicAt=e+5.4+(this.barsLeft===0?25+Math.random()*30:0)}piano(e,t,n){let r=this.ctx,i=r.createGain(),a=r.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(Math.min(e*9,7e3),t),a.frequency.exponentialRampToValueAtTime(e*2.2,t+1.4),a.connect(i),i.connect(this.music),i.connect(this.reverb);let o=H(5.5-e/400,1.8,5);[[1,1],[2.003,.42],[3.009,.2],[4.02,.1],[5.04,.05]].forEach(([s,c],l)=>{let u=r.createOscillator(),d=r.createGain();u.frequency.value=e*s,d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(n*c,t+.008),d.gain.exponentialRampToValueAtTime(1e-4,t+o/(1+l*.55)),u.connect(d).connect(a),u.start(t),u.stop(t+o+.05),l===0&&(u.onended=()=>i.disconnect())})}string(e,t,n,r){let i=this.ctx,a=i.createGain(),o=i.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(500,t),o.frequency.linearRampToValueAtTime(1500,t+n*.5),o.frequency.linearRampToValueAtTime(450,t+n),a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(r,t+n*.38),a.gain.linearRampToValueAtTime(0,t+n),o.connect(a),a.connect(this.music),a.connect(this.reverb);for(let r of[-7,6]){let s=i.createOscillator();s.type=`sawtooth`,s.frequency.value=e,s.detune.value=r,s.connect(o),s.start(t),s.stop(t+n),r>0&&(s.onended=()=>a.disconnect())}}burst(e,t,n,r,i,a,o=.004){let s=this.ctx;if(!s||s.state!==`running`)return;let c=s.currentTime,l=s.createBufferSource();l.buffer=e;let u=s.createBiquadFilter();u.type=t,u.frequency.setValueAtTime(n,c),u.frequency.exponentialRampToValueAtTime(r,c+i);let d=s.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(a,c+o),d.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(u).connect(d).connect(this.sfx),l.start(c,Math.random()*2,i+.05),l.onended=()=>d.disconnect()}footstep(e,t){let n=.1+.03*t;e===`grass`?(this.burst(this.white,`bandpass`,3600,1500,.13,n*.75,.02),this.burst(this.pink,`lowpass`,260,90,.09,n*1.5)):e===`sand`?this.burst(this.white,`bandpass`,2100,900,.17,n,.03):e===`rock`?(this.burst(this.white,`bandpass`,2300,1300,.045,n*1.5,.002),this.burst(this.pink,`lowpass`,500,160,.06,n*1.6)):this.burst(this.white,`bandpass`,1500,600,.22,n*1.5,.012)}takeoff(){this.burst(this.pink,`bandpass`,260,1600,.75,.55,.18)}land(e){this.burst(this.pink,`lowpass`,420,70,.22,.4+.4*e),this.burst(this.white,`bandpass`,2600,900,.2,.12,.02)}roll(){this.burst(this.pink,`bandpass`,500,1900,.8,.5,.3)}splash(){this.burst(this.white,`lowpass`,5200,700,.8,.45,.015)}flutter(){for(let e=0;e<16;e++){let t=60*e*(.7+.6*Math.random());setTimeout(()=>this.burst(this.pink,`bandpass`,900+900*Math.random(),420,.07,.3*(1-e/18),.012),t),e%5==1&&setTimeout(()=>this.bird(.09),t+80)}}bump(){this.burst(this.pink,`lowpass`,300,60,.25,.7)}},l0=1/60,u0=.22,d0=.12,f0=2200,p0=1.35,m0=[.12,.22,.35,.5,.7,.95,1.3,1.7],h0=15,g0=7,_0=17,v0=class{constructor(){G(this,`on`,!1),G(this,`level`,1),G(this,`seconds`,8),G(this,`skimSeconds`,3.2),G(this,`restSeconds`,13),G(this,`free`,!1),G(this,`burst`,!1),G(this,`spent`,!1),G(this,`skim`,0)}add(e){this.level=H(this.level+e,0,1),this.level>.15&&(this.spent=!1)}get ready(){return!this.on||this.level>0&&!this.spent}step(e,t,n){this.on&&(this.skim=n,this.free?(this.level=1,this.spent=!1):(this.level=H(this.level+e*(n/this.skimSeconds+(1-t)*(1-n)/this.restSeconds-t/this.seconds),0,1),this.level===0?this.spent=!0:this.level>.15&&(this.spent=!1)))}},y0=1.04,b0=class{get top(){return 32+g0*U(0,.6,this.burstT)}constructor(e){G(this,`pos`,new F),G(this,`vel`,new F),G(this,`yaw`,0),G(this,`pitch`,0),G(this,`facing`,0),G(this,`bank`,0),G(this,`mode`,`ground`),G(this,`assist`,!0),G(this,`landing`,!1),G(this,`launched`,!1),G(this,`boost`,0),G(this,`cruiseSpeed`,0),G(this,`rollT`,-1),G(this,`rollDir`,1),G(this,`altitude`,0),G(this,`overWater`,!1),G(this,`depth`,-1),G(this,`emerge`,!1),G(this,`takeoffT`,0),G(this,`windup`,0),G(this,`restGoal`,1),G(this,`restU`,1),G(this,`events`,[]),G(this,`breath`,new v0),G(this,`lift`,0),G(this,`burstT`,0),G(this,`launchT`,0),G(this,`floorPitch`,-Math.PI/2),G(this,`yawRate`,0),G(this,`lastVy`,0),G(this,`aim`,new F),G(this,`n`,new F),G(this,`origin`,new F),G(this,`probe`,void 0),G(this,`range`,7800),G(this,`was`,new F),this.probe=e}get speed(){return this.vel.length()}place(e,t,n){let r=this.probe.at(e,t);this.origin.set(e,0,t),this.pos.set(e,r.y,t),this.vel.set(0,0,0),this.yaw=this.facing=n,this.pitch=0,this.bank=0,this.cruiseSpeed=0,this.boost=0,this.landing=this.launched=!1,this.rollT=-1,this.burstT=this.lift=0,this.takeoffT=this.windup=0,this.restGoal=this.restU=1,this.emerge=!1,this.floorPitch=-Math.PI/2,this.mode=r.water===null?`ground`:`air`,this.mode===`air`&&(this.pos.y+=2),this.refreshAltitude()}hover(){this.mode=`air`,this.vel.set(0,0,0),this.takeoffT=this.windup=0,this.restGoal=this.restU=1,this.landing=this.launched=!1}setRangeOrigin(e,t){this.origin.set(e,0,t)}update(e,t){if(this.yaw=n0(this.yaw-t.lookX),this.pitch=H(this.pitch+t.lookY,-1.35,p0),this.yawRate=W(this.yawRate,e>0?t.lookX/e:0,.12,e),t.toggleFly&&this.toggleFly(),t.cruise&&this.toggleCruise(),t.roll&&this.mode===`air`&&this.rollT<0&&(this.rollT=0,this.rollDir=t.moveX<-.15||Math.abs(t.moveX)<=.15&&this.bank<-.05?-1:1,this.events.push(`roll`),this.breath.on&&this.breath.burst&&this.breath.level>=.18&&!this.landing)){this.breath.add(-.18),this.burstT=1;let e=Math.cos(this.pitch)*9;this.vel.x-=Math.sin(this.yaw)*e,this.vel.y+=Math.sin(this.pitch)*9,this.vel.z-=Math.cos(this.yaw)*e,this.events.push(`burst`)}let n=Math.max(1,Math.ceil(e/l0-1e-6));for(let r=0;r<n;r++)this.step(e/n,t)}rest(){this.mode!==`ground`||Math.hypot(this.vel.x,this.vel.z)>3||(this.restGoal=this.restGoal===1?.53:this.restGoal>.3?.02:1)}toggleFly(){if(this.mode===`ground`){if(this.restU<.9){this.restGoal=1;return}this.restGoal=this.restU=1,this.windup=.17,this.mode=`air`,this.landing=!1,this.launched=!1,this.takeoffT=.55,this.events.push(`takeoff`)}else this.mode===`swim`?(this.mode=`air`,this.landing=this.launched=!1,this.emerge=!0,this.takeoffT=.6,this.events.push(`splash`,`takeoff`)):this.landing?this.landing=!1:(this.landing=!0,this.cruiseSpeed=0)}toggleCruise(){this.cruiseSpeed>0?this.cruiseSpeed=0:(this.mode!==`air`&&this.toggleFly(),this.landing=!1,this.cruiseSpeed=H(Math.max(this.speed,12),5,32))}refreshAltitude(){let e=this.probe.at(this.pos.x,this.pos.z,this.pos.y+.6);this.altitude=this.mode===`swim`?0:this.pos.y-e.y,this.depth=this.mode===`swim`&&e.water!==null?e.water-this.pos.y-1.6:-1,this.overWater=e.water!==null}step(e,t){if(this.rollT>=0&&(this.rollT+=e/.95,this.rollT>=1&&(this.rollT=-1)),this.windup>0){if(this.windup=Math.max(0,this.windup-e),this.vel.y=0,this.vel.x=W(this.vel.x,0,.5,e),this.vel.z=W(this.vel.z,0,.5,e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.pos.y=Math.max(this.pos.y,this.probe.at(this.pos.x,this.pos.z,this.pos.y+.6).y),this.windup>0){this.refreshAltitude();return}this.vel.y=5.4}this.takeoffT=Math.max(0,this.takeoffT-e),this.burstT=Math.max(0,this.burstT-e/1.3),this.mode===`ground`?this.stepGround(e,t):this.mode===`swim`?this.stepSwim(e,t):this.stepAir(e,t),this.refreshAltitude()}stepGround(e,t){let{pos:n,vel:r}=this,i=Math.min(1,Math.hypot(t.moveX,t.moveY));i>.3&&(this.restGoal=1),this.restU!==this.restGoal&&(this.restU=this.restU<this.restGoal?Math.min(this.restGoal,this.restU+e*.36):Math.max(this.restGoal,this.restU-e*.27));let a=i<.6?i/.6*1.6:1.6+3.2*((i-.6)/.4),o=this.probe.at(this.pos.x,this.pos.z,this.pos.y+.6),s=o.water===null?0:U(.15,1,o.water-o.ground),c=(t.boost&&i>.6?6.6:a)*U(.93,1,this.restU)*(1-.55*s),l=0,u=0;if(i>.02){let e=t.moveX/Math.max(i,1e-6),n=t.moveY/Math.max(i,1e-6),r=Math.sin(this.yaw),a=Math.cos(this.yaw);l=(a*e-r*n)*c,u=(-r*e-a*n)*c}this.breath.step(e,0,0);let d=i>.02?.2:.16;if(r.x=W(r.x,l,d,e),r.z=W(r.z,u,d,e),this.probe.normal(n.x,n.z,this.n,.8,n.y+.6),this.n.y<.62){let e=Math.hypot(this.n.x,this.n.z),t=this.n.x/e,n=this.n.z/e,i=r.x*t+r.z*n;i<0&&(r.x-=t*i,r.z-=n*i)}n.x+=r.x*e,n.z+=r.z*e,this.solid();let f=this.probe.at(n.x,n.z,n.y+.6),p=n.y-f.ground,m=Math.hypot(r.x,r.z);f.water!==null&&f.water-Math.max(f.ground,n.y-.4)>1.1?this.dip():p>.35+m*e*1.6?(this.mode=`air`,this.launched=!0,this.launchT=0,this.events.push(`launch`)):(r.y=0,n.y=f.ground),m>.3&&(this.facing=r0(this.facing,Math.atan2(-r.x,-r.z),.15,e)),this.bank=W(this.bank,0,.15,e),this.boost=0}lookAhead(e,t){let{pos:n,vel:r}=this,i=-1/0,a=-1/0,o=-1/0;for(let s of m0){let c=this.probe.at(n.x+r.x*s,n.z+r.z*s,n.y+.6),l=c.water===null?e:.33999999999999997,u=(c.y+l-n.y)/s,d=u>0?Math.max(0,u-.5*h0*s):u;i=Math.max(i,d<0&&s<.5?s/.5*d:d),s>=.2&&s<=.75&&(o=Math.max(o,(c.y-t)/s)),(s<=.5||d>0)&&d>a&&(a=d)}return{path:i,floor:a,drop:o}}stepAir(e,t){let{pos:n,vel:r,aim:i}=this;this.lastVy=r.y,this.floorPitch=Math.max(-Math.PI/2,this.floorPitch-3*e);let a=Math.max(this.pitch,Math.min(this.floorPitch,.9)),o=Math.cos(a),s=Math.sin(this.yaw),c=Math.cos(this.yaw);i.set(-s*o,Math.sin(a),-c*o);let l=t.moveY,u=t.boost&&l>.5&&!this.landing&&this.breath.ready,d;if(this.boost=W(this.boost,+!!u,u?.8:.45,e),this.cruiseSpeed>0)Math.abs(l)>.12&&(this.cruiseSpeed=H(this.cruiseSpeed+l*9*e,5,32)),d=this.breath.ready?this.cruiseSpeed:Math.min(this.cruiseSpeed,_0);else if(l>=0){let e=15*l**1.35;d=e+(32-e)*this.boost}else d=6*l;let f=this.cruiseSpeed>0?U(_0,32,d):+!!u,p=(1-U(2.2,4.2,this.altitude))*U(7,14,r.length());this.breath.step(e,f,p),d>0&&(d=Math.min(32,d*(1-.28*i.y)+(this.breath.on&&l>.05?16*Math.max(0,-i.y-.12):0))),this.burstT>0&&d>0&&(d=Math.max(d,this.top*this.burstT)),this.landing&&(d=H(d,-3,8));let m=r.dot(i),h=r.x-i.x*m,g=r.y-i.y*m,_=r.z-i.z*m,v=Math.abs(l)<.05&&this.cruiseSpeed===0,y=d>m?.9:v||this.landing?.5:.75,b=W(m,d,y,e),x=.26+.24*(r.length()/32),S=t.moveX*(4+.24*Math.abs(b));h=W(h,c*S,x,e),_=W(_,-s*S,x,e),g=W(g,t.rise*7,this.launched?1.1:x,e),r.set(i.x*b+h,0,i.z*b+_);let C=this.launched?W(this.lastVy,i.y*b+t.rise*7-Math.min(11,this.launchT*4),.9,e):i.y*b+g,w=this.probe.at(n.x,n.z,n.y+.6),T=n.y-w.y;C=this.landing?W(this.lastVy,-H(T*1.15,1.1,38),.22,e):this.takeoffT>0?Math.max(C,5.2):this.applyAssist(C,T,w.water!==null,b,e,t),this.lift>0&&!this.landing&&(C=Math.max(C,W(this.lastVy,this.lift,.4,e))),C>0&&(C*=1-U(1900,f0,n.y)),r.y=C,this.softRange(e);let E=this.top,ee=H(r.y,-E,E*.94),te=Math.hypot(r.x,r.z),D=Math.sqrt(Math.max(0,E*E-ee*ee));te>D&&(r.x*=D/te,r.z*=D/te),r.y=ee,this.move(e);let O=this.probe.at(n.x,n.z,n.y+.6),ne=n.y-O.y,re=r.length()<14;if(O.water!==null&&ne>=u0&&(this.emerge=!1),O.water!==null&&this.landing&&re&&ne<.36){if(O.water-O.ground>1.1){this.dip();return}this.mode=`ground`,this.landing=this.launched=!1,n.y=O.ground,r.y=0,this.events.push(`splash`);return}let k=this.pitch<-.45&&l>.05&&r.length()<9&&this.takeoffT===0;O.water===null&&re&&ne<.22&&(this.landing||k)&&(this.probe.normal(n.x,n.z,this.n,.8,n.y+.6),this.n.y>.62?(this.mode=`ground`,this.landing=this.launched=!1,this.cruiseSpeed=0,n.y=O.ground,r.y=0,this.facing=this.yaw,this.events.push(`land`)):this.landing=!1),this.facing=r0(this.facing,this.yaw,.09,e);let ie=H(r.length()/15,.12,1),ae=H(this.yawRate*.62*ie+t.moveX*.42*ie,-1.05,1.05);this.bank=W(this.bank,ae,.17,e)}applyAssist(e,t,n,r,i,a){let o=Math.hypot(this.vel.x,this.vel.z);if(this.launched&&(this.launchT+=i,t<7&&this.launchT>1||this.launchT>5||a.rise>.2||this.pitch>.22||o<4)&&(this.launched=!1),!this.assist)return e;let s=.75+o*.01,{path:c,floor:l,drop:u}=this.lookAhead(s,this.pos.y-t);if(!this.launched&&t<16&&o>7&&u<-.3*o&&this.pitch>-.2&&!n&&(this.launched=!0,this.launchT=0,this.events.push(`launch`),e=this.lastVy),!this.launched&&!n&&r>3){let n=(1-U(6,13,t))*(1-U(.1,.2,Math.abs(this.pitch)));if(n>0&&c<e){let t=Math.max(c,-.34*o),r=e+(t-e)*n;e=Math.max(W(this.lastVy,r,.2,i),this.lastVy-14*i,r)}}return l>e&&(e=l>0||t<s?Math.max(e,W(this.lastVy,l,.05,i)):l,o>3&&(this.floorPitch=Math.max(this.floorPitch,Math.atan2(e,o)))),e}dip(){this.mode=`swim`,this.landing=this.launched=!1,this.cruiseSpeed=0,this.boost=0,this.restGoal=this.restU=1,this.rollT=-1,this.events.push(`splash`)}stepSwim(e,t){let{pos:n,vel:r}=this,i=this.probe.at(n.x,n.z,n.y+.6);if(this.breath.step(e,0,.4),i.water===null){this.mode=`air`,this.takeoffT=.2;return}let a=Math.min(1,Math.hypot(t.moveX,t.moveY)),o=(t.boost?4.2:2.3)*a,s=i.water-y0,c=n.y<s-.3,l=t.moveY>.2&&(c||this.pitch<-.32),u=l?Math.sin(this.pitch):0,d=Math.sqrt(1-u*u),f=Math.sin(this.yaw),p=Math.cos(this.yaw),m=a>.02?t.moveX/a:0,h=a>.02?t.moveY/a:0;r.x=W(r.x,(p*m-f*h*d)*o,.42,e),r.z=W(r.z,(-f*m-p*h*d)*o,.42,e);let g=t.rise*2;r.y=W(r.y,l||g!==0?u*h*o+g:c?.55:H((s-n.y)*3,-2.4,1.6),.36,e);let _=n.x,v=n.z;n.x+=r.x*e,n.z+=r.z*e,n.y+=r.y*e,this.solid();let y=this.probe.at(n.x,n.z,n.y+.6);y.water===null&&y.ground>n.y+1.2&&(n.x=_,n.z=v,r.x*=.2,r.z*=.2,y=i),y.ceil!==null&&(n.y=Math.min(n.y,y.ceil-1.7)),y.water===null||y.water-y.ground<1?(this.mode=`ground`,n.y=y.ground,r.y=0):(n.y=H(n.y,y.ground+.12,Math.max(y.ground+.12,y.water-y0)),Math.hypot(r.x,r.z)>.35&&(this.facing=r0(this.facing,Math.atan2(-r.x,-r.z),.28,e)),this.bank=W(this.bank,H(this.yawRate*.2,-.4,.4),.3,e))}softRange(e){let t=this.pos.x-this.origin.x,n=this.pos.z-this.origin.z,r=Math.hypot(t,n);if(r<this.range)return;let i=Math.min(1,(r-this.range)/400),a=(this.vel.x*t+this.vel.z*n)/r;if(a>0){let o=a*(1-Math.exp(-e*6*i));this.vel.x-=t/r*o,this.vel.z-=n/r*o}}solid(){let{pos:e,vel:t,was:n}=this;if(n.copy(e),!this.probe.push(e,.3,1.7))return;let r=e.x-n.x,i=e.z-n.z,a=Math.hypot(r,i);if(a<1e-5)return;let o=(t.x*r+t.z*i)/a;o>=0||(t.x-=r/a*o,t.z-=i/a*o,o<-9&&this.events.push(`bump`))}move(e){let{pos:t,vel:n,n:r}=this,i=Math.max(1,Math.ceil(n.length()*e/.9)),a=e/i;for(let e=0;e<i;e++){let e=t.x,i=t.z;t.addScaledVector(n,a),this.solid();let o=this.probe.at(t.x,t.z,t.y+.6);o.ceil!==null&&t.y+1.8>o.ceil&&(t.y=Math.max(o.y+.05,o.ceil-1.8),n.y=Math.min(0,n.y));let s=this.emerge&&o.water!==null?o.ground+d0:o.y+(o.water===null?d0:u0);if(t.y>=s)continue;this.probe.normal(t.x,t.z,r,.8,t.y+.6);let c=n.dot(r);if(r.y<.42&&o.water===null){t.x=e,t.z=i,c<0&&n.addScaledVector(r,-c);let a=this.probe.at(e,i,t.y+.6);t.y=Math.max(t.y,a.y+(a.water===null?d0:u0))}else{t.y=s,c<0&&n.addScaledVector(r,-c);let e=Math.hypot(n.x,n.z);e>3&&(this.floorPitch=Math.max(this.floorPitch,Math.atan2(n.y,e)))}c<-14&&this.events.push(`bump`)}}},x0=new F(0,1,0),S0=class{constructor(e,t){G(this,`freeYaw`,0),G(this,`freePitch`,0),G(this,`lag`,new F),G(this,`pivotY`,0),G(this,`dist`,5),G(this,`shift`,0),G(this,`fov`,58),G(this,`lift`,0),G(this,`roll`,0),G(this,`first`,!0),G(this,`pivot`,new F),G(this,`dir`,new F),G(this,`look`,new F),G(this,`camera`,void 0),G(this,`probe`,void 0),G(this,`recenter`,!1),G(this,`from`,{position:new F,quaternion:new on,fov:50}),G(this,`blend`,1),G(this,`tight`,1),G(this,`sunk`,!1),this.camera=e,this.probe=t}reset(){this.recenter=!0}snap(){this.first=!0,this.blend=1,this.freeYaw=this.freePitch=0}depart(){this.snap(),this.from.position.copy(this.camera.position),this.from.quaternion.copy(this.camera.quaternion),this.from.fov=this.camera.fov,this.blend=0}title(e,t){let n=this.camera,r=.62+.3*Math.sin(e*.05),i=4.9-.35*Math.cos(e*.05),a=t.pos.x+Math.sin(t.yaw+r)*i,o=t.pos.z+Math.cos(t.yaw+r)*i;n.position.set(a,Math.max(t.pos.y+1.05,this.probe.height(a,o,t.pos.y+1)+.9)+.05*Math.sin(e*.23),o),this.look.set(t.pos.x,t.pos.y+1.3,t.pos.z),n.up.copy(x0),n.lookAt(this.look),n.rotateY(.3),n.fov!==40&&(n.fov=40,n.updateProjectionMatrix()),n.updateMatrixWorld()}scene(e,t,n){let r=this.camera;r.position.copy(e),r.up.copy(x0),r.lookAt(t),r.fov!==n&&(r.fov=n,r.updateProjectionMatrix()),r.updateMatrixWorld()}get distance(){return this.dist}addFreeLook(e,t){this.freeYaw=n0(this.freeYaw-e),this.freePitch=H(this.freePitch+t,-1.2,1.2),this.recenter=!1}update(e,t,n,r){let i=t.mode===`air`,a=t.speed,o=H(a/32,0,1),s=this.first,c=(t,n,r)=>s?n:W(t,n,r,e);this.first=!1,(!n.freeLook||this.recenter)&&(this.freeYaw=W(this.freeYaw,0,.16,e),this.freePitch=W(this.freePitch,0,.16,e),Math.abs(this.freeYaw)+Math.abs(this.freePitch)<.002&&(this.recenter=!1));let l=t.yaw+this.freeYaw,u=1-U(.5,.95,t.restU),d=1-U(.1,.42,t.restU),f=H(t.pitch+this.freePitch+.78*d,-1.4,1.4),p=Math.cos(f);this.dir.set(-Math.sin(l)*p,Math.sin(f),-Math.cos(l)*p);let m=U(.1,1,o);this.fov=c(this.fov,58+9*m,.35),this.roll=c(this.roll,-t.bank*.42*n.bank,.14);let h=this.camera;if(n.firstPerson)h.position.copy(r),this.look.copy(r).add(this.dir),this.pivotY=t.pos.y,this.lift=0;else{let r=t.mode===`swim`;this.sunk=t.depth>(this.sunk?.15:.5);let o=this.sunk?this.probe.at(t.pos.x,t.pos.z,t.pos.y+.6).water:null,l=(e,t)=>o===null?this.probe.height(e,t):this.probe.at(e,t).ground,p=r?4.4:i?t0(6,7.2,m):4.3+1.1*U(1.5,6,a)-.7*u-1.7*d;this.dist=c(this.dist,p*n.zoom,.3);let g=s?1:1-Math.exp(-e/.22);this.lag.x+=(t.vel.x-this.lag.x)*g,this.lag.y+=(t.vel.y-this.lag.y)*g,this.lag.z+=(t.vel.z-this.lag.z)*g,this.pivotY=s?t.pos.y:W(this.pivotY+this.lag.y*e,t.pos.y,.14,e),this.pivotY=H(this.pivotY,t.pos.y-2.2,t.pos.y+2.2);let _=r?1.12:i?.95:1.32-.45*u-.35*d;this.pivot.set(t.pos.x-this.lag.x*.05,this.pivotY+_,t.pos.z-this.lag.z*.05),this.shift=c(this.shift,this.dist*(i?.13:.06),.3),h.position.copy(this.pivot).addScaledVector(this.dir,-this.dist),h.position.y+=this.shift;let v=0,y=this.probe.at(t.pos.x,t.pos.z,t.pos.y+.6).ceil!==null;if(y){let e=h.position,n=e.x-this.pivot.x,r=e.y-this.pivot.y,i=e.z-this.pivot.z,a=.12;for(;a<1;a+=.05){let e=this.pivot.x+n*(a+.07),o=this.pivot.y+r*(a+.07),s=this.pivot.z+i*(a+.07),c=this.probe.at(e,s,t.pos.y+.6);if(c.y>o-.25||c.ceil!==null&&c.ceil<o+.35)break}this.tight=c(this.tight,Math.min(1,a),.12),e.set(this.pivot.x+n*this.tight,this.pivot.y+r*this.tight,this.pivot.z+i*this.tight),this.lift=0}else this.tight=1;if(!y)for(let e of[1,.75,.5,.25]){let t=t0(this.pivot.x,h.position.x,e),n=t0(this.pivot.z,h.position.z,e),r=t0(this.pivot.y,h.position.y,e);v=Math.max(v,(l(t,n)+t0(.35,.75,e)-r)/e)}this.lift=v>this.lift?c(this.lift,v,.05):c(this.lift,v,.45),h.position.y+=this.lift,y||(h.position.y=Math.max(h.position.y,l(h.position.x,h.position.z)+.45)),o!==null&&(h.position.y=Math.min(h.position.y,o-.3)),this.look.copy(this.pivot).addScaledVector(this.dir,26),this.look.y+=this.shift;let b=h.position,x=Math.hypot(this.look.x-b.x,this.look.z-b.z),S=Math.atan2(this.look.y-b.y,x),C=Math.atan2(this.pivot.y-b.y,Math.hypot(this.pivot.x-b.x,this.pivot.z-b.z)),w=Math.max(0,S-C-.2)*(1-U(.05,.45,f))*U(.2,1.2,this.lift);w>0&&(this.look.y=b.y+Math.tan(S-w)*x)}if(h.up.copy(x0),h.lookAt(this.look),h.rotateZ(this.roll),this.blend<1){this.blend=Math.min(1,this.blend+e/2.6);let t=this.blend,n=t*t*t*(t*(t*6-15)+10);h.position.lerpVectors(this.from.position,h.position,n),h.quaternion.slerpQuaternions(this.from.quaternion,h.quaternion,n),h.fov=t0(this.from.fov,this.fov,n),h.updateProjectionMatrix()}this.blend===1&&Math.abs(h.fov-this.fov)>.01&&(h.fov=this.fov,h.updateProjectionMatrix()),h.updateMatrixWorld()}screenFraction(e){return e/(2*this.dist*Math.tan(an.degToRad(this.camera.fov/2)))}};async function C0(e){let t=new of,[n,r,i]=await Promise.all([`c`,`n`,`m`].map(n=>t.loadAsync(`${e}traveler_${n}.webp`)));for(let e of[n,r,i])e.anisotropy=4;return n.colorSpace=pt,{color:n,normal:r,orm:i}}var w0={scarfA:{value:new R(.095,.225,.395)},scarfB:{value:new R(.17,.32,.47)},scarfC:{value:new R(.6,.53,.42)}},T0={dyeA:{value:new nr},dyeB:{value:new nr},dyeH:{value:new nr}},E0={legs:{value:[new F,new F,new F,new F]}},ev={glsl:`float veil(vec3 p){return 1.;}`,uniforms:{}};function tv(e,t,n){let r=t===`scarf`,i=new ud({side:2,roughness:1,metalness:+!r,...r?{roughness:.93}:{map:e.color,normalMap:e.normal,roughnessMap:e.orm,metalnessMap:e.orm,aoMap:e.orm}}),a=i;return a.defines={...a.defines,...t===`body`?{BODY:1}:{},...r?{SCARF:1,USE_UV:1}:{}},i.customProgramCacheKey=()=>`traveler-${t}`,i.onBeforeCompile=e=>{n&&Object.assign(e.uniforms,n),Object.assign(e.uniforms,r?w0:T0);for(let t of[`castMap`,`castM`,`castK`,`ridge`])ev.uniforms[t]&&(e.uniforms[t]=ev.uniforms[t]);t===`body`&&Object.assign(e.uniforms,E0),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec2 vMap; varying vec2 vKind;
        #ifdef BODY
        attribute vec4 extra; attribute float loose; uniform float swayT, swayA, swayL; uniform vec3 legs[ 4 ];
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
        #endif`),e.vertexShader=e.vertexShader.replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
        #ifdef BODY
        if ( loose > .001 ) for ( int i = 0; i < 2; i ++ ) {
          vec3 a = legs[ i * 2 ], b = legs[ i * 2 + 1 ] - a; float k = clamp( dot( transformed - a, b ) / dot( b, b ), 0., 1.15 );
          vec3 off = transformed - a - b * k; float R = mix( .124, .098, min( k, 1. ) ), l = length( off );
          // 越靠里推得越多但不越过外层，多层布料的里外次序不乱。
          if ( l < R ) transformed += off / max( l, 1e-4 ) * ( R - l ) * .74 * smoothstep( .02, .3, loose );
        }
        #endif`);let i=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vMap; varying vec2 vKind;
        #ifdef SCARF
        uniform vec3 scarfA, scarfB, scarfC;
        #else
        uniform vec4 dyeA, dyeB, dyeH;
        #endif
        ${ev.glsl}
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
        // 粗纺长巾：尾端两道浅色横纹、金线，末端为流苏。
        float t = vMap.x, a = abs( vMap.y - .5 );
        vec3 c = scarfA;
        float edge = smoothstep( .44, .455, a );
        c = mix( c, scarfB, edge * .6 );
        c = mix( c, scarfC, smoothstep( .845, .85, t ) * ( 1. - smoothstep( .885, .89, t ) ) );
        c = mix( c, vec3( .62, .42, .16 ), smoothstep( .834, .837, t ) * ( 1. - smoothstep( .840, .843, t ) ) + smoothstep( .892, .895, t ) * ( 1. - smoothstep( .898, .901, t ) ) );
        float fringe = smoothstep( .955, .96, t );
        if ( fringe > .5 && sin( vMap.y * 150. ) < ( t - .96 ) * 26. - .55 ) discard;
        diffuseColor.rgb = c * mix( 1., 1.12, fringe );
        float knit = weave( vMap * vec2( 1000., 130. ) );
        #else
        float knit = weave( vMap * 1800. );
        {
          vec3 raw = diffuseColor.rgb; float v = dot( raw, vec3( .2126, .7152, .0722 ) );
          float blue = cloth * smoothstep( .03, .11, raw.b - raw.r ), cream = cloth * smoothstep( .24, .38, raw.b ) * ( 1. - blue );
          diffuseColor.rgb = mix( raw, dyeA.rgb * v / .27, blue * dyeA.w );
          diffuseColor.rgb = mix( diffuseColor.rgb, dyeB.rgb * v / .60, cream * dyeB.w );
          diffuseColor.rgb = mix( diffuseColor.rgb, dyeH.rgb * v / .024, hairy * dyeH.w );
        }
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
        float sunny = 1.;
        #if NUM_DIR_LIGHTS > 0
        {
          vec3 L0 = directionalLights[ 0 ].direction;
          // 沿法线和朝光方向各让开一点，衣褶不会被自己的影子弄脏。
          sunny = veil( ( inverse( viewMatrix ) * vec4( - vViewPosition + normal * .022 + L0 * .03, 1. ) ).xyz );
          vec3 c0 = directionalLights[ 0 ].color * sunny;
          reflectedLight.directDiffuse *= sunny; reflectedLight.directSpecular *= sunny;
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
        #endif`);r&&(i=i.replace(`#include <normal_fragment_begin>`,`vec3 skyV = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz );
      vec3 normal = normalize( vNormal );
      float up = dot( normal, skyV );
      // 薄布两面透光：用连续过渡代替直接翻面，竖直垂下时明暗不会跳变。
      normal = normalize( normal * ( up / sqrt( up * up + .05 ) ) + skyV * .28 );
      vec3 nonPerturbedNormal = normal;
      float faceDirection = 1.0;`)),e.fragmentShader=i},i}var nv=[{name:`root`,parent:-1,p:[0,0,0]},{name:`hips`,parent:0,p:[0,.95,0]},{name:`spine`,parent:1,p:[0,1.08,0]},{name:`chest`,parent:2,p:[0,1.24,0]},{name:`neck`,parent:3,p:[0,1.43,.008]},{name:`head`,parent:4,p:[0,1.51,0]},{name:`armL`,parent:3,p:[-.17,1.385,0]},{name:`foreL`,parent:6,p:[-.361,1.194,0]},{name:`handL`,parent:7,p:[-.534,1.021,0]},{name:`armR`,parent:3,p:[.17,1.385,0]},{name:`foreR`,parent:9,p:[.361,1.194,0]},{name:`handR`,parent:10,p:[.534,1.021,0]},{name:`thighL`,parent:1,p:[-.09,.91,0]},{name:`shinL`,parent:12,p:[-.095,.5,0]},{name:`footL`,parent:13,p:[-.095,.09,.012]},{name:`thighR`,parent:1,p:[.09,.91,0]},{name:`shinR`,parent:15,p:[.095,.5,0]},{name:`footR`,parent:16,p:[.095,.09,.012]}],rv=Object.fromEntries(nv.map((e,t)=>[e.name,t])),iv=nv.length,av=iv*4,ov=av,sv=()=>{let e=new Float32Array(av+3);for(let t=3;t<av;t+=4)e[t]=1;return e[ov+1]=.91,e};function cv(e){let t=new Uint32Array(e,0,2);if(t[0]!==827280727)throw Error(`动作文件不完整`);let n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,t[1]))),r=8+t[1],i={};for(let t of Object.keys(n)){let a=n[t],o=r+a.at,s=iv-1;i[t]={...a,q:new Int16Array(e,o,a.keys*s*4),h:new Int16Array(e,o+a.keys*s*8,a.keys*3)}}return i}function lv(e,t,n){let r=e.loop?(t-Math.floor(t))*e.keys:H(t,0,1)*(e.keys-1),i=Math.min(Math.floor(r),e.keys-1),a=e.loop?(i+1)%e.keys:Math.min(i+1,e.keys-1),o=r-i,s=iv-1;for(let t=0;t<s;t++){let r=(i*s+t)*4,c=(a*s+t)*4,l=(t+1)*4,u=e.q[r]*e.q[c]+e.q[r+1]*e.q[c+1]+e.q[r+2]*e.q[c+2]+e.q[r+3]*e.q[c+3]<0?-o:o,d=0;for(let t=0;t<4;t++){let i=e.q[r+t]*(1-o)+e.q[c+t]*u;n[l+t]=i,d+=i*i}d=1/Math.sqrt(d||1);for(let e=0;e<4;e++)n[l+e]*=d}for(let t=0;t<3;t++)n[ov+t]=(e.h[i*3+t]*(1-o)+e.h[a*3+t]*o)/8192}function uv(e,t,n){if(!(n<=0)){if(n>=1)e.set(t);else{for(let r=0;r<av;r+=4){let i=e[r]*t[r]+e[r+1]*t[r+1]+e[r+2]*t[r+2]+e[r+3]*t[r+3]<0?-n:n,a=0;for(let o=0;o<4;o++){let s=e[r+o]*(1-n)+t[r+o]*i;e[r+o]=s,a+=s*s}a=1/Math.sqrt(a||1);for(let t=0;t<4;t++)e[r+t]*=a}for(let r=0;r<3;r++)e[ov+r]=e[ov+r]*(1-n)+t[ov+r]*n}}}var dv=[[`stroll`,1.04],[`walk`,1.42],[`jog`,2.75],[`run`,4.6]],fv=class{constructor(e){G(this,`phase`,0),G(this,`tmp`,sv()),G(this,`m`,void 0),this.m=e}stride(e){let t=0;for(;t<dv.length-2&&e>dv[t+1][1];)t++;let[n,r]=dv[t],[i,a]=dv[t+1],o=H((e-r)/(a-r),0,1),s=this.m[n].dist*(1-o)+this.m[i].dist*o;return e<r?this.m[n].dist*(.62+.38*U(.1,1.04,e)):s*(1+.2*U(4.6,7,e))}write(e,t){let n=0;for(;n<dv.length-2&&e>dv[n+1][1];)n++;let[r,i]=dv[n],[a,o]=dv[n+1];lv(this.m[r],this.phase,t);let s=U(i,o,e);s>0&&(lv(this.m[a],this.phase,this.tmp),uv(t,this.tmp,s))}},pv=844517972;function mv(e,t,n){let r=new Uint32Array(e,0,4);if(r[0]!==pv||r[3]!==nv.length)throw Error(`人物模型文件不完整或版本不匹配`);let i=r[1],a=r[2],o=16,s=new Uint16Array(e,o,i*4);o+=i*8;let c=new Int8Array(e,o,i*4);o+=i*4;let l=new Uint16Array(e,o,i*2);o+=i*4;let u=new Uint8Array(e,o,i*4);o+=i*4;let d=new Uint8Array(e,o,i*4);o+=i*4;let f=new Uint8Array(e,o,i*4);o+=i*4;let p=new Uint16Array(e,o,a),m=new Float32Array(i*3);for(let e=0;e<i;e++)m[e*3]=s[e*4]/65535*2-1,m[e*3+1]=s[e*4+1]/65535*2-.1,m[e*3+2]=s[e*4+2]/65535*2-1;let h=new xo;h.setAttribute(`position`,new z(m,3));let g=new sc(c,4);h.setAttribute(`normal`,new lc(g,3,0,!0)),h.setAttribute(`loose`,new lc(g,1,3,!0)),h.setAttribute(`uv`,new z(l,2,!0)),h.setAttribute(`extra`,new z(u,4,!0)),h.setAttribute(`skinIndex`,new lo(d,4)),h.setAttribute(`skinWeight`,new z(f,4,!0)),h.setIndex(new uo(p,1));let _=tv(t,`body`,n),v=nv.map(e=>{let t=new bc;t.name=e.name;let n=nv[Math.max(e.parent,0)].p;return t.position.set(e.p[0]-n[0],e.p[1]-n[1],e.p[2]-n[2]),t});nv.forEach((e,t)=>{e.parent>=0&&v[e.parent].add(v[t])});let y=new yc(h,_);return y.add(v[0]),y.updateMatrixWorld(!0),y.bind(new wc(v)),y.frustumCulled=!1,y.castShadow=!0,y.receiveShadow=!0,{mesh:y,bones:v}}var hv=()=>new Float32Array(iv*3+1),gv=iv*3,K=(e,t,n,r=0,i=0)=>{let a=rv[t]*3;e[a]=n,e[a+1]=r,e[a+2]=i},_v=(e,t,n,r,i,a=0,o=i)=>{K(e,`armL`,t,a,r),K(e,`armR`,n,-a,-r),K(e,`foreL`,i,0,.06),K(e,`foreR`,o,0,-.06),K(e,`handL`,.12,0,.1),K(e,`handR`,.12,0,-.1)},vv=(e,t,n,r,i,a=.02)=>{K(e,`thigh${t}`,n,0,t===`L`?-a:a),K(e,`shin${t}`,r),K(e,`foot${t}`,i)},yv={hover:(e,t)=>{let n=Math.sin(t.time*1.25);K(e,`hips`,.04,0,0),K(e,`spine`,-.03,0,0),K(e,`chest`,.05+.02*n,0,0),K(e,`neck`,-.04,0,0),K(e,`head`,-.03,.05*Math.sin(t.time*.4),0),_v(e,.12+.06*n,.12+.06*Math.sin(t.time*1.25+.5),.12+.05*n,.42,0),vv(e,`L`,.46+.05*n,-.85,-.42,.06),vv(e,`R`,.02-.04*n,-.22,-.62,.05),e[gv]=0},glide:(e,t)=>{let n=Math.sin(t.time*2.1);K(e,`hips`,.06,0,0),K(e,`spine`,.09,0,0),K(e,`chest`,.13+.015*n,0,0),K(e,`neck`,.38,-t.bank*.25,0),K(e,`head`,.52,-t.bank*.35,0),_v(e,-.1+.05*n+t.bank*.22,-.1+.05*Math.sin(t.time*2.1+.6)-t.bank*.22,-.2,.14,0),vv(e,`L`,-.05+.05*n,-.2-.05*n,-.72,.05),vv(e,`R`,.05-.05*n,-.34+.05*n,-.74,.05),e[gv]=0},fast:(e,t)=>{let n=Math.sin(t.time*9)*.012;K(e,`hips`,.03,0,0),K(e,`spine`,.05,0,0),K(e,`chest`,.1,0,0),K(e,`neck`,.4,-t.bank*.2,0),K(e,`head`,.55,-t.bank*.3,0),_v(e,-.16+n+t.bank*.12,-.16-n-t.bank*.12,.5,.08,0),vv(e,`L`,-.02+n,-.08,-.82,.02),vv(e,`R`,.03-n,-.16,-.84,.02),e[gv]=0},swim:(e,t)=>{let n=t.stroke-Math.floor(t.stroke),r=(e,t)=>{let r=Math.abs(n-e);return(r=Math.min(r,1-r)/t)<1?(1-r*r)**2:0},i=r(.3,.24),a=r(.48,.17),o=r(.58,.18),s=r(.7,.13);K(e,`hips`,.05-.05*o,0,0),K(e,`spine`,.05+.1*a,0,0),K(e,`chest`,.08+.16*a,0,0),K(e,`neck`,.22+.16*a,-t.bank*.3,0),K(e,`head`,.28+.16*a,-t.bank*.4,0),_v(e,2.75-.95*i-1.45*a,2.75-.95*i-1.45*a,.42-.95*i+.12*a,.1+.35*i+1.75*a,0),vv(e,`L`,.02+.85*o,-.1-1.75*o,-.75+.9*s,.03+.3*o+.38*s),vv(e,`R`,.02+.85*o,-.1-1.75*o,-.75+.9*s,.03+.3*o+.38*s),e[gv]=0},tread:(e,t)=>{let n=t.time*2.6,r=Math.sin(n),i=Math.cos(n);K(e,`hips`,.06,.04*i,0),K(e,`spine`,.02,0,0),K(e,`chest`,.05,0,0),K(e,`neck`,.02,0,0),K(e,`head`,.06,.08*Math.sin(t.time*.5),0),_v(e,.62+.12*i,.62-.12*i,-.16+.26*r,.62+.12*i,0),vv(e,`L`,.55+.22*r,-.95+.38*i,-.35,.16),vv(e,`R`,.55-.22*r,-.95-.38*i,-.35,.16),e[gv]=0},tuck:(e,t)=>{K(e,`hips`,-.05,0,0),K(e,`spine`,-.08,0,0),K(e,`chest`,0,0,0),K(e,`neck`,.3,0,0),K(e,`head`,.4,0,0),_v(e,.25,.25,.52,.9+.1*Math.sin(t.time*3),0),vv(e,`L`,.2,-.5,-.7,.02),vv(e,`R`,.1,-.4,-.7,.02),e[gv]=0}},bv=Object.keys(yv);function xv(e,t,n,r){e.fill(0);let i=0;for(let e of bv)i+=n[e];if(i<1e-5)return yv.hover(e,r);for(let a of bv){let o=H(n[a]/i,0,1);if(!(o<.002)){t.fill(0),yv[a](t,r);for(let n=0;n<e.length;n++)e[n]+=t[n]*o}}}var Sv=e=>e[gv],Cv=1/60,wv=11,Tv=8,Ev=new F,ey=new F,ty=new F,ny=new F,ry=new F,iy=class{constructor(e){G(this,`mesh`,void 0),G(this,`p`,[]),G(this,`q`,[]),G(this,`pos`,void 0),G(this,`nor`,void 0),G(this,`across`,void 0),G(this,`r`,[]),G(this,`sideRef`,new F(1,0,0)),G(this,`o`,void 0),G(this,`acc`,0),G(this,`started`,!1),this.o=e,this.across=e.shape===`ribbon`?wv:Tv;for(let t=0;t<e.nodes;t++)this.p.push(new F),this.q.push(new F),this.r.push(new F);let t=e.nodes*this.across,n=new xo;this.pos=new z(new Float32Array(t*3),3).setUsage(yt),this.nor=new z(new Float32Array(t*3),3).setUsage(yt);let r=new Float32Array(t*2);for(let t=0;t<e.nodes;t++)for(let n=0;n<this.across;n++){let i=(t*this.across+n)*2,a=t/(e.nodes-1);r[i]=e.shape===`tube`?.12+.86*a:a,r[i+1]=e.shape===`tube`?.877+.03075*((e.tile??0)+.06+.88*(1-Math.abs(n/this.across*2-1))):n/(this.across-1)}let i=[],a=e.shape===`tube`;for(let t=0;t<e.nodes-1;t++)for(let e=0;e<(a?this.across:this.across-1);e++){let n=t*this.across+e,r=t*this.across+(e+1)%this.across,o=n+this.across,s=r+this.across;a?i.push(n,o,r,r,o,s):i.push(n,r,o,r,s,o)}n.setAttribute(`position`,this.pos),n.setAttribute(`normal`,this.nor),n.setAttribute(`uv`,new z(r,2)),n.setIndex(i),this.mesh=new os(n,e.material),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}update(e,t,n,r,i,a,o,s){let{p:c,q:l,o:u}=this;this.started||(this.started=!0,c.forEach((e,t)=>{e.copy(n).addScaledVector(r,t*u.segment*.3).y-=t*u.segment*.9,l[t].copy(e)})),this.acc=Math.min(this.acc+e,Cv*4);let d=a.length();for(;this.acc>=Cv;){this.acc-=Cv,c[0].copy(n),c[1].copy(n).addScaledVector(r,u.segment);let e=1-Math.exp(-u.drag*Cv*(.4+.6*U(1.5,9,d)+d*.05));Ev.crossVectors(a,i);let f=Ev.length()||1;for(let n=2;n<u.nodes;n++){let r=c[n],o=l[n],s=n/u.nodes,p=(r.x-o.x)/Cv,m=(r.y-o.y)/Cv,h=(r.z-o.z)/Cv;o.copy(r);let g=u.flutter*Math.min(d,26)*s,_=Math.sin(t*(7+d*.13)-n*.82+u.phase)*g,v=Math.sin(t*(4.3+d*.08)-n*.55+u.phase*2.1)*g*.7,y=a.x+Ev.x/f*_+i.x*v,b=a.y+Ev.y/f*_+i.y*v,x=a.z+Ev.z/f*_+i.z*v;r.x+=(p+(y-p)*e)*Cv*.985,r.y+=(m+(b-m)*e-u.gravity*Cv)*Cv*.985,r.z+=(h+(x-h)*e)*Cv*.985}for(let e=0;e<9;e++){for(let e=1;e<u.nodes;e++){let t=c[e-1],n=c[e];Ev.subVectors(n,t);let r=Ev.length()||1e-5,i=(r-u.segment)/r;e<=2?n.addScaledVector(Ev,e===1?0:-i):(t.addScaledVector(Ev,i*.5),n.addScaledVector(Ev,-i*.5))}let t=u.segment*1.78;for(let e=2;e<u.nodes;e++){let n=c[e-2],r=c[e],i=Ev.subVectors(r,n).length()||1e-5;if(i>=t)continue;let a=(t-i)/i*.45;r.addScaledVector(Ev,a*(e<4?2:1)),e>=4&&n.addScaledVector(Ev,-a)}if(e%3==2)for(let e=2;e<u.nodes;e++)for(let[t,n]of o){Ev.subVectors(c[e],t);let r=Ev.length();r<n&&r>1e-5&&c[e].addScaledVector(Ev,(n-r)/r)}if(s&&e%3==2)for(let e=2;e<u.nodes;e++){let t=this.depth(c[e],s);t<s.gap&&c[e].addScaledVector(s.normal,s.gap-t)}}}this.wave(t,d,i),this.write(i,s)}hang(){this.started=!1}wave(e,t,n){let{p:r,r:i,o:a}=this,o=(a.shape===`ribbon`?.13:.03)*U(5,24,t)*U(0,1,a.flutter*2),s=5+Math.min(t,60)*.16;for(let t=0;t<a.nodes;t++){if(i[t].copy(r[t]),o<1e-4||t<3)continue;ey.subVectors(r[Math.min(t+1,a.nodes-1)],r[t-1]).normalize(),ny.crossVectors(n,ey).normalize();let c=t*a.segment,l=o*((t-2)/(a.nodes-3))**.7;i[t].addScaledVector(ny,l*(Math.sin(c*6.2-e*s+a.phase)+.42*Math.sin(c*11.5-e*s*1.6+a.phase*2.3))).addScaledVector(n,l*.75*Math.sin(c*4.4-e*s*.72+a.phase*1.7))}}depth(e,t){ry.subVectors(t.hips,t.chest);let n=H(Ev.subVectors(e,t.chest).dot(ry)/ry.lengthSq(),0,1);return Ev.dot(t.normal)-n*ry.dot(t.normal)}write(e,t){let{r:n,o:r,across:i}=this;this.sideRef.copy(e);for(let e=0;e<r.nodes;e++){if(ey.subVectors(n[Math.min(e+1,r.nodes-1)],n[Math.max(e-1,0)]).normalize(),ty.copy(this.sideRef).addScaledVector(ey,-this.sideRef.dot(ey)),ty.lengthSq()<1e-4&&ty.set(ey.y,-ey.x,0),ty.normalize(),t&&e>0){let r=1-U(t.gap,t.gap+.16,this.depth(n[e],t));r>0&&(Ev.crossVectors(t.normal,ey),Ev.lengthSq()>.02&&ty.lerp(Ev.normalize().multiplyScalar(Ev.dot(ty)<0?-1:1),r).normalize())}this.sideRef.copy(ty),ny.crossVectors(ty,ey).normalize();let a=r.width(e/(r.nodes-1));for(let t=0;t<i;t++){let o=e*i+t;if(r.shape===`ribbon`){let s=t/(i-1)-.5,c=a*(.15-.09*(e/(r.nodes-1))),l=s*Math.PI*5.4+Math.sin(e*.42+r.phase)*.9,u=Math.sin(l)*c;this.pos.setXYZ(o,n[e].x+ty.x*s*a+ny.x*u,n[e].y+ty.y*s*a+ny.y*u,n[e].z+ty.z*s*a+ny.z*u);let d=-Math.cos(l)*c*Math.PI*5.4/a*.8;this.nor.setXYZ(o,ny.x+ty.x*d,ny.y+ty.y*d,ny.z+ty.z*d)}else{let r=t/i*Math.PI*2,s=Math.cos(r),c=Math.sin(r),l=ty.x*s+ny.x*c,u=ty.y*s+ny.y*c,d=ty.z*s+ny.z*c;this.pos.setXYZ(o,n[e].x+l*a,n[e].y+u*a,n[e].z+d*a),this.nor.setXYZ(o,l,u,d)}}}this.pos.needsUpdate=!0,this.nor.needsUpdate=!0}},ay=new F(1,0,0),oy=new F(0,1,0),sy=new F(0,0,1),cy=.95,ly=class{constructor(e,t,n,r){G(this,`group`,new tc),G(this,`mesh`,void 0),G(this,`footstep`,0),G(this,`bones`,void 0),G(this,`body`,new tc),G(this,`strands`,[]),G(this,`back`,{chest:new F,hips:new F,normal:new F,gap:0}),G(this,`w`,Object.fromEntries(bv.map(e=>[e,+(e===`hover`)]))),G(this,`out`,hv()),G(this,`scratch`,hv()),G(this,`prone`,0),G(this,`path`,0),G(this,`wasAir`,!1),G(this,`wasSwim`,!1),G(this,`stroke`,0),G(this,`motion`,void 0),G(this,`gait`,void 0),G(this,`footing`,void 0),G(this,`feet`,void 0),G(this,`pose`,sv()),G(this,`layer`,sv()),G(this,`euler`,new gi),G(this,`air`,0),G(this,`move`,0),G(this,`leap`,1),G(this,`land`,1),G(this,`drop`,0),G(this,`look`,0),G(this,`lastVel`,new F),G(this,`push`,new F),G(this,`tilt`,new F(0,1,0)),G(this,`t1`,new F),G(this,`t2`,new F),G(this,`t3`,new F),G(this,`t4`,new F),G(this,`q3`,new on),G(this,`q4`,new on),G(this,`inv`,new L),G(this,`q`,new on),G(this,`q2`,new on),G(this,`anchor`,new F),G(this,`dir`,new F),G(this,`right`,new F),G(this,`wind`,new F),G(this,`spheres`,[[new F,.155],[new F,.17],[new F,.115]]),G(this,`sway`,{swayT:{value:0},swayA:{value:0},swayL:{value:0}}),G(this,`lastFacing`,0),G(this,`lastPos`,new F),this.motion=n,this.gait=new fv(n),this.footing=r;let{mesh:i,bones:a}=mv(e,t,this.sway);this.mesh=i,this.bones=a,this.feet=[`L`,`R`].map(e=>({thigh:a[rv[`thigh${e}`]],shin:a[rv[`shin${e}`]],foot:a[rv[`foot${e}`]],lift:0,lock:new F,held:0,planted:!1})),this.body.add(i),this.group.add(this.body);let o=tv(t,`scarf`),s=tv(t,`lock`),c=(e,t)=>new iy({nodes:t,segment:.075,shape:`ribbon`,drag:5.5,gravity:6.5,flutter:.62,phase:e,material:o,width:e=>.085+.095*U(0,.4,e)}),l=(e,t,n,r,i=.052)=>new iy({nodes:t,segment:i,shape:`tube`,drag:4.2,gravity:8,flutter:.22,phase:e,material:s,tile:r,width:e=>n*(.62+.62*Math.sin(Math.min(1,e*1.5)*Math.PI*.6))*(1-.93*U(.4,1,e))});this.attach(c(0,24),`neck`,[-.045,1.46,.07],[-.25,-.1,1],.18),this.attach(c(1.9,19),`neck`,[.05,1.454,.066],[.3,-.25,1],.215),this.attach(l(.4,10,.021,0),`head`,[0,1.622,.128],[0,.05,1]),this.attach(l(1.4,9,.017,1),`head`,[.01,1.626,.127],[.22,.1,1]),this.attach(l(2.6,9,.016,2),`head`,[-.011,1.618,.127],[-.24,-.05,1]),this.attach(l(3.3,8,.013,3),`head`,[.004,1.613,.128],[.12,-.3,1]),this.attach(l(4.4,8,.011,1),`head`,[-.005,1.631,.126],[-.1,.3,1])}attach(e,t,n,r,i=0){let a=nv[rv[t]].p;this.strands.push({s:e,bone:rv[t],at:new F(n[0]-a[0],n[1]-a[1],n[2]-a[2]),dir:new F(...r).normalize(),gap:i}),this.group.add(e.mesh)}update(e,t,n,r){let i=n.mode===`swim`,a=n.mode!==`ground`,o=n.speed,s=Math.hypot(n.vel.x,n.vel.z),c=H(o/32,0,1);this.footstep=0;let{motion:l,gait:u,pose:d,layer:f}=this;if(a!==this.wasAir&&(a?this.leap=n.launched||i?1:0:this.land=+!!this.wasSwim),this.wasSwim=i,this.wasAir=a,this.leap=Math.min(1,this.leap+e/.36),this.land=Math.min(1,this.land+e/.72),this.air=W(this.air,a&&this.leap>.55?1:0,a?.16:.1,e),this.move=W(this.move,a?0:U(.12,.75,s),.13,e),this.air<.995){let r=u.phase;a||(u.phase+=s*e/u.stride(s)),!a&&s>.3&&Math.floor(r*2)!==Math.floor(u.phase*2)&&(this.footstep=Math.floor(u.phase*2)%2==0?1:2),lv(l.idle,t/l.idle.sec,d),this.move>.002&&(u.write(s,f),uv(d,f,this.move)),this.land<1&&(lv(l.land,this.land,f),uv(d,f,(1-U(.55,1,this.land))*(1-.8*U(1.5,4.5,s)))),n.restU<.999&&(lv(l.rise,n.restU,f),uv(d,f,1-U(.9,1,n.restU))),a&&(lv(l.leap,.42+.58*this.leap,f),uv(d,f,.9))}let p=i?Math.max(U(.35,1.2,s),U(.2,1,n.depth)):U(3,10,o)*(n.landing?H((n.altitude-1)/6,0,1):1);if(this.air>.004){let r=n.rollT>=0?Math.sin(n.rollT*Math.PI):0,a=U(17,28,o);this.stroke+=e*(.34+.16*Math.min(4.5,o));let s=i?{hover:0,glide:0,fast:0,tuck:0,swim:p,tread:1-p}:{hover:1-p,glide:p*(1-a),fast:p*a,tuck:r*2.2,swim:0,tread:0};for(let t of bv)this.w[t]=W(this.w[t],s[t],.15,e);xv(this.out,this.scratch,this.w,{time:t,bank:n.bank,speed:c,stroke:this.stroke});for(let e=1;e<this.bones.length;e++)this.q.setFromEuler(this.euler.set(this.out[e*3],this.out[e*3+1],this.out[e*3+2])).toArray(f,e*4);f[ov]=f[ov+2]=0,f[ov+1]=.91+Sv(this.out),this.air>.995?d.set(f):uv(d,f,this.air)}for(let e=1;e<this.bones.length;e++)this.bones[e].quaternion.fromArray(d,e*4);if(this.look=W(this.look,a||n.restU<.9?0:H(n0(n.yaw-n.facing),-1.1,1.1)*(1-.6*U(1.5,5,s)),.25,e),Math.abs(this.look)>.004)for(let[e,t]of[[`chest`,.14],[`neck`,.3],[`head`,.42]])this.bones[rv[e]].quaternion.premultiply(this.q2.setFromAxisAngle(oy,this.look*t));let m=this.bones[1];m.position.set(d[ov],d[ov+1],d[ov+2]).add(this.t1.set(0,.04,0).applyQuaternion(m.quaternion)),this.prone=W(this.prone,a?p:0,.2,e),this.path=W(this.path,a&&o>(i?.6:3)?Math.atan2(n.vel.y,Math.max(s,.5))*(i&&n.depth<-.3?0:1):0,.12,e);let h=n.rollT>=0?n.rollDir*Math.PI*2*U(0,1,n.rollT):0;e>0&&this.push.lerp(this.t1.subVectors(n.vel,this.lastVel).multiplyScalar(1/e).setY(0),1-Math.exp(-e/.13)),this.lastVel.copy(n.vel);let g=1-this.air,_=1-U(.5,.98,n.restU);g>.01?this.footing.normal(n.pos.x,n.pos.z,this.t2,.8,n.pos.y+.6):this.t2.set(0,1,0),this.tilt.lerp(this.t2,1-Math.exp(-e/.12)).normalize(),this.t1.copy(this.push).multiplyScalar(.02).clampLength(0,.17),this.t2.set(this.t1.x+this.tilt.x*(_-.22*(1-_)),1,this.t1.z+this.tilt.z*(_-.22*(1-_))).multiplyScalar(g).setY(1).normalize(),this.q.setFromUnitVectors(oy,this.t2).multiply(this.q2.setFromAxisAngle(oy,n.facing)),this.q.multiply(this.q2.setFromAxisAngle(ay,this.path*this.prone)),this.q.multiply(this.q2.setFromAxisAngle(sy,-(n.bank*this.air+h))),this.q.multiply(this.q2.setFromAxisAngle(ay,-this.prone*1.42)),this.body.quaternion.copy(this.q);let v=a?Math.sin(t*1.25)*.05*(1-this.prone):0,y=cy*this.air;this.body.position.copy(oy).multiplyScalar(-y).applyQuaternion(this.q),this.body.position.y+=y-.15*this.prone+v,this.group.position.copy(n.pos),this.plant(e,a,s,n.restU),this.legs(),this.sway.swayT.value=(this.sway.swayT.value+e*(2.2+.9*Math.min(o,19)))%(Math.PI*200),this.sway.swayA.value=.0025+.011*U(1,14,o),this.sway.swayL.value=.05*U(3,17,o)*(1-.6*this.prone),this.group.updateMatrixWorld(!0),this.right.copy(ay).applyQuaternion(this.q);let b=-Math.sin(n.facing),x=-Math.cos(n.facing),S=Math.max(0,r.x*b+r.z*x)*.85;this.wind.copy(r).sub(n.vel),this.wind.x-=b*S,this.wind.z-=x*S,this.local(`chest`,0,0,0,this.spheres[0][0]),this.local(`hips`,0,-.05,0,this.spheres[1][0]),this.local(`head`,0,.1,.01,this.spheres[2][0]),this.back.normal.set(0,0,1).applyQuaternion(this.q),this.local(`chest`,0,0,0,this.back.chest),this.local(`hips`,0,0,0,this.back.hips);let C=Math.abs(Math.atan2(Math.sin(n.facing-this.lastFacing),Math.cos(n.facing-this.lastFacing)))>.9||this.lastPos.distanceTo(n.pos)>3+o*e*3;this.lastFacing=n.facing,this.lastPos.copy(n.pos);for(let{s:r,bone:i,at:a,dir:o,gap:s}of this.strands){C&&r.hang();let c=this.bones[i].matrixWorld;this.anchor.copy(a).applyMatrix4(c).sub(n.pos),this.dir.copy(o).transformDirection(c),r.update(e,t,this.anchor,this.dir,this.right,this.wind,this.spheres,s?Object.assign(this.back,{gap:s}):void 0)}}plant(e,t,n,r){let i=(1-this.air)*U(.86,1,r);if(i<.01){for(let e of this.feet)e.planted=!1,e.held=0;this.drop=0;return}let a=this.group.position;this.group.updateMatrixWorld(!0);let o=0;for(let t of this.feet){let n=t.foot.getWorldPosition(this.t1),r=this.footing.height(n.x,n.z,a.y+.6)-a.y;t.lift=W(t.lift,H(r,-.55,.55),.05,e),o=Math.min(o,t.lift)}this.drop=W(this.drop,o*.62,.09,e),this.body.position.y+=this.drop*i,this.group.updateMatrixWorld(!0);for(let r of this.feet){let o=r.thigh.getWorldPosition(this.t1),s=r.shin.getWorldPosition(this.t2),c=r.foot.getWorldPosition(this.t3),l=c.y-a.y-this.drop*i,u=1-U(.1,.17,l);!t&&u>.6?r.planted||(r.planted=!0,r.lock.copy(c)):r.planted=!1;let d=this.t4.copy(c);if(r.planted){let t=Math.hypot(r.lock.x-c.x,r.lock.z-c.z);t>.2&&r.lock.set(c.x+(r.lock.x-c.x)*.2/t,0,c.z+(r.lock.z-c.z)*.2/t),r.held=W(r.held,1-.5*U(3,6,n),.04,e)}else r.held=W(r.held,0,.07,e);d.x+=(r.lock.x-c.x)*r.held*i*+(Math.hypot(r.lock.x-c.x,r.lock.z-c.z)<.4),d.z+=(r.lock.z-c.z)*r.held*i*+(Math.hypot(r.lock.x-c.x,r.lock.z-c.z)<.4),d.y=c.y+(Math.max(l,.088)+r.lift-(c.y-a.y))*i;let f=o.distanceTo(s),p=s.distanceTo(c),m=H(o.distanceTo(d),Math.abs(f-p)+.01,(f+p)*.998),h=r.foot.getWorldQuaternion(this.q3).clone(),g=d.clone().sub(o).normalize(),_=(f*f+m*m-p*p)/(2*m),v=Math.sqrt(Math.max(0,f*f-_*_)),y=s.clone().sub(o).addScaledVector(g,-s.clone().sub(o).dot(g));y.lengthSq()<1e-6&&y.set(0,0,-1).applyQuaternion(this.body.quaternion);let b=o.clone().addScaledVector(g,_).addScaledVector(y.normalize(),v);this.aim(r.thigh,s.clone().sub(o),b.clone().sub(o)),r.thigh.updateWorldMatrix(!1,!0),r.shin.getWorldPosition(s),r.foot.getWorldPosition(c),this.aim(r.shin,c.clone().sub(s),d.clone().sub(s)),r.shin.updateWorldMatrix(!1,!0),this.footing.normal(d.x,d.z,this.t2,.8,a.y+.6),h.premultiply(this.q4.setFromUnitVectors(oy,this.t2.normalize()).slerp(this.q2.identity(),1-u*i)),r.foot.quaternion.copy(r.shin.getWorldQuaternion(this.q3).invert().multiply(h))}}aim(e,t,n){let r=new on().setFromUnitVectors(t.normalize(),n.normalize()),i=e.getWorldQuaternion(new on);e.quaternion.copy(e.parent.getWorldQuaternion(this.q3).invert().multiply(r).multiply(i))}legs(){this.group.updateMatrixWorld(!0);let e=this.inv.copy(this.mesh.matrixWorld).invert();this.feet.forEach((t,n)=>{t.thigh.getWorldPosition(E0.legs.value[n*2]).applyMatrix4(e),t.shin.getWorldPosition(E0.legs.value[n*2+1]).applyMatrix4(e)})}local(e,t,n,r,i){i.set(t,n,r).applyMatrix4(this.bones[rv[e]].matrixWorld).sub(this.group.position)}dress(e,t,n){w0.scarfA.value.setRGB(...e),w0.scarfB.value.setRGB(...t),w0.scarfC.value.setRGB(...n)}dye(e,t,n){let r=(e,t)=>{t?e.set(t[0],t[1],t[2],1):e.setW(0)};r(T0.dyeA.value,e),r(T0.dyeB.value,t),r(T0.dyeH.value,n)}hand(e,t){return t.set(0,-.14,0).applyMatrix4(this.bones[rv[e===`L`?`handL`:`handR`]].matrixWorld)}headPosition(e){return e.set(0,.1,-.09).applyMatrix4(this.bones[rv.head].matrixWorld)}setEnvironment(e,t){for(let n of[this.mesh,...this.strands.map(e=>e.s.mesh)]){let r=n.material;r.envMap!==e&&(r.envMap=e,r.needsUpdate=!0),r.envMapIntensity=t}}set visible(e){this.group.visible=e}},uy={standin:{wake:!0,spray:!0,petals:!0,blobShadow:!0},world:{wake:!1,spray:!1,petals:!1,blobShadow:!0}},dy={standin:[],world:[{name:`花海`,note:`风一过，整片山坡都在动`,icon:`flower`,x:0,z:0,r:85,spot:[0,30,2,0]},{name:`白沙湾`,note:`浪走得很轻，沙是温的`,icon:`shell`,x:0,z:-258,r:60},{name:`椰岛`,note:`树影落在浅水里`,icon:`palm`,x:121,z:-441,r:85},{name:`远屿`,note:`天和海在这里连成一线`,icon:`isle`,x:278,z:-688,r:130},{name:`飞瀑`,note:`水从山顶落下来，散成雾`,icon:`lake`,x:432,z:308,r:55},{name:`镜湖`,note:`山顶的云，也在水底`,icon:`lake`,x:302,z:306,r:120},{name:`雪峰`,note:`再往上，就只剩下风`,icon:`peak`,x:-281,z:592,r:170,spot:[-279,588,0,3.3]},{name:`三叠瀑`,note:`水声把山谷填满了`,icon:`lake`,x:-222,z:214,r:62,spot:[-232,206,22,3.36]},{name:`回声洞`,note:`每一滴水，都要响两遍`,icon:`cave`,x:-300,z:288,r:46,spot:[-238,283,0,1.3]},{name:`热泉`,note:`雪水在地下走了一圈，回来就暖了`,icon:`spring`,x:-42,z:190,r:46,spot:[-42,200,9,2.72]},{name:`林中小屋`,note:`炉火还温着，人不知去了哪里`,icon:`home`,x:-396,z:-14,r:40,spot:[-390,-1,0,.42]},{name:`旧营地`,note:`有人在这里看过一整夜的星`,icon:`fire`,x:-192,z:34,r:26,spot:[-187,40,0,.75]},{name:`望日丘`,note:`第一缕光，总是先落在这儿`,icon:`sun`,x:-336,z:-172,r:46,spot:[-344,-158,0,-.3]},{name:`灯塔崖`,note:`夜里的光，绕着海转`,icon:`star`,x:590,z:-300,r:130,spot:[560,-420,26,3.3]},{name:`珊瑚湾`,note:`潜下去看看，水里也有一座花园`,icon:`fish`,x:60,z:-528,r:42,spot:[64,-508,6,0]},{name:`天涯屿`,note:`再远，就没有名字了`,icon:`isle`,x:-900,z:-1040,r:190,spot:[-800,-880,34,.6]},{name:`云背后`,note:`山的另一边，是一片白色的海`,icon:`cloud`,x:-40,z:800,r:190,spot:[-40,700,0,3.14]}]},fy={name:`云上`,note:`回头看看，走过的地方`,icon:`cloud`,x:70,z:96,r:40},py={name:`云上`,note:`回头看看，走过的地方`},my={x:-60,z:-120,half:1060},hy={standin:7800,world:2400},gy=(e,t)=>e===`world`?U(.08,-.3,Math.cos(t/1200*Math.PI*2)):0,_y=1200,vy=e=>((e/_y*1440+720)%1440+1440)%1440,yy=e=>(e-720)/1440*_y,by=[[`清晨`,385],[`正午`,740],[`黄昏`,1055],[`夜晚`,1290]],xy=[[`自然`,`natural`],[`晴`,`clear`],[`多云`,`cloudy`],[`阴`,`overcast`],[`小雨`,`drizzle`],[`暴雨`,`storm`],[`飘雪`,`snow`]];function Sy(e){let t=e/60;return t<4.5||t>=22.5?`深夜`:t<7?`清晨`:t<10.5?`上午`:t<14?`正午`:t<16.8?`午后`:t<18.3?`黄昏`:t<19.5?`入夜`:`夜晚`}var Cy=class{constructor(){G(this,`sec`,0),G(this,`held`,!1),G(this,`goal`,null),G(this,`speed`,0),G(this,`pull`,0)}get minute(){return vy(this.sec)}get moving(){return this.goal!==null}get goalSec(){return this.goal??this.sec}set(e){this.sec=yy(e),this.goal=null,this.speed=0}to(e,t=!1){let n=yy(e)-this.sec;this.goal=this.sec+n-Math.round(n/_y)*_y,this.pull=t?16:2.6}step(e,t=!0){if(this.goal===null){t&&!this.held&&(this.sec+=e);return}let n=Math.max(1,Math.ceil(e*60)),r=e/n;for(let e=0;e<n;e++)this.speed+=(this.pull*this.pull*(this.goal-this.sec)-2*this.pull*this.speed)*r,this.sec+=this.speed*r;Math.abs(this.goal-this.sec)<.2&&Math.abs(this.speed)<.5&&(this.sec=this.goal,this.goal=null,this.speed=0)}},wy={quality:`auto`,resolution:0,fps:60,sensitivity:1,invertY:!1,leftHanded:!1,touchOpacity:.95,bank:.6,blur:.25,assist:!0,guide:!0,zoom:1,music:.6,ambience:.8,effects:.8,stats:!1},Ty=`wild-horizon:settings:2`,Ey=`wild-horizon:settings:1`,e2=`wild-horizon:tier:1`,t2=`wild-horizon:spot:1`,n2=`wild-horizon:sky:1`,r2=`wild-horizon:held:1`,i2=()=>{try{return globalThis.localStorage??null}catch{return null}},a2=(e,t)=>{try{let n=JSON.parse(e?.getItem(t)??`{}`);return n&&typeof n==`object`?n:{}}catch{return{}}},o2=(e,t,n)=>{try{return e?.setItem(t,JSON.stringify(n)),e!==null}catch{return!1}};function s2(e){let t={...wy},n=(n,r,i)=>{let a=e[n];typeof a==`number`&&Number.isFinite(a)&&(t[n]=H(a,r,i))};n(`sensitivity`,.3,2.5),n(`touchOpacity`,.1,1),n(`bank`,0,1),n(`blur`,0,1),n(`zoom`,.6,2),n(`music`,0,1),n(`ambience`,0,1),n(`effects`,0,1);for(let n of[`invertY`,`leftHanded`,`assist`,`guide`,`stats`])typeof e[n]==`boolean`&&(t[n]=e[n]);let r=e.quality;(r===`auto`||r===`low`||r===`balanced`||r===`high`)&&(t.quality=r);let i=e.resolution;(i===0||i===720||i===900||i===1080)&&(t.resolution=i);let a=e.fps;return(a===60||a===30||a===0)&&(t.fps=a),t}var c2=(e,t=i2())=>o2(t,Ty,{...e,picked:!0,calm:!0}),l2=(e,t,n=i2(),r=Date.now())=>o2(n,e2,{...t,build:e,at:r}),u2=(e,t=i2())=>o2(t,t2,e),d2=(e,t=i2())=>o2(t,r2,{minute:e});function f2(e=i2()){let t=a2(e,r2).minute;return typeof t==`number`&&t>=0&&t<1440?t:null}var p2=(e,t=i2())=>o2(t,n2,{sky:e});function m2(e=i2()){let t=a2(e,n2).sky;return xy.find(([,e])=>e===t)?.[1]??`natural`}function h2(e,t,n=i2()){let r=a2(n,t2);return r.world===e&&r.seed===t&&[r.x,r.z,r.yaw].every(e=>typeof e==`number`&&Number.isFinite(e))?r:null}var g2=document,_2=document.documentElement,v2=`wild-horizon:peel`,y2=()=>matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches||navigator.standalone===!0,b2=()=>!!(document.fullscreenElement??g2.webkitFullscreenElement),x2=()=>document.fullscreenEnabled===!0||g2.webkitFullscreenEnabled===!0,S2=/iPhone|iPod/.test(navigator.userAgent)&&!x2()&&top===self,C2=(e,t,n)=>e>=Math.min(t,n)-12,w2=class{constructor(){G(this,`onChange`,()=>{}),G(this,`onGuide`,()=>{}),G(this,`sheet`,document.getElementById(`peel`)),G(this,`from`,0),G(this,`tries`,0),S2&&!y2()&&(_2.classList.add(`tall`),addEventListener(`scroll`,()=>this.check(),{passive:!0}),this.sheet.addEventListener(`touchend`,()=>{this.tries++,setTimeout(()=>{this.check(),this.sheet.classList.toggle(`more`,this.tries>1)},420)},{passive:!0}));for(let e of[`fullscreenchange`,`webkitfullscreenchange`])document.addEventListener(e,()=>this.check());addEventListener(`resize`,()=>this.check()),visualViewport?.addEventListener(`resize`,()=>this.fit()),visualViewport?.addEventListener(`scroll`,()=>this.fit()),this.sheet.querySelector(`button`).addEventListener(`click`,()=>{try{localStorage.setItem(v2,`no`)}catch{}this.guide(!1)}),this.fit()}get full(){return y2()||b2()||S2&&innerWidth>innerHeight&&C2(innerHeight,screen.width,screen.height)}get offered(){return!this.full&&(x2()||S2)}get canLock(){return x2()&&!y2()}begin(){if(this.full)return;if(x2()){matchMedia(`(pointer: coarse)`).matches&&this.enter();return}let e=!1;try{e=localStorage.getItem(v2)===`no`}catch{}S2&&!e&&this.guide(!0)}async enter(){if(!x2())S2&&this.guide(!0);else{try{_2.requestFullscreen?await _2.requestFullscreen({navigationUI:`hide`}):_2.webkitRequestFullscreen?.(),await screen.orientation?.lock?.(`landscape`)}catch{}this.check()}}async toggle(){if(!b2())return this.enter();try{document.exitFullscreen?await document.exitFullscreen():g2.webkitExitFullscreen?.()}catch{}}check(){this.fit(),!this.sheet.hidden&&(this.full||innerWidth>innerHeight&&innerHeight-this.from>22)&&this.guide(!1),this.onChange(this.offered)}guide(e){this.sheet.hidden!==!e&&(this.from=innerHeight,this.tries=0,this.sheet.classList.remove(`more`),this.sheet.hidden=!e,_2.classList.toggle(`peeling`,e),this.onGuide(e),this.onChange(this.offered))}fit(){let e=visualViewport;!e||e.scale>1.01||(_2.style.setProperty(`--vt`,`${Math.max(0,e.offsetTop).toFixed(1)}px`),_2.style.setProperty(`--vb`,`${Math.max(0,innerHeight-e.height-e.offsetTop).toFixed(1)}px`))}},T2=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,E2=420,e4=56,t4=class{constructor(e,t){G(this,`points`,void 0),G(this,`pos`,new z(new Float32Array(E2*3),3).setUsage(yt)),G(this,`dat`,new z(new Float32Array(E2*4),4).setUsage(yt)),G(this,`pool`,Array.from({length:E2},()=>({life:0,max:1,v:new F,kind:0,spin:0}))),G(this,`next`,0),G(this,`alive`,0),G(this,`wake`,void 0),G(this,`wPos`,new z(new Float32Array(336),3).setUsage(yt)),G(this,`wDat`,new z(new Float32Array(448),4).setUsage(yt)),G(this,`trail`,[]),G(this,`travelled`,0),G(this,`blob`,void 0),G(this,`n`,new F),G(this,`t`,new F),G(this,`sprayDebt`,0),G(this,`petalDebt`,0),G(this,`flags`,void 0),G(this,`scene`,void 0),G(this,`skim`,0),G(this,`brush`,0),this.scene=e,this.flags=t;let n=new xo;n.setAttribute(`position`,this.pos),n.setAttribute(`dat`,this.dat),this.points=new ou(n,new _s({transparent:!0,depthWrite:!1,blending:1,uniforms:{px:{value:720}},vertexShader:`attribute vec4 dat; varying vec4 vD; uniform float px;
        void main(){ vD = dat; vec4 m = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*m;
          gl_PointSize = dat.x > 0. ? clamp(dat.y*px*projectionMatrix[1][1]*.5/max(-m.z,.1), 1.5, 64.) : 0.; if (dat.x <= 0.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:`varying vec4 vD;
        void main(){ vec2 p = gl_PointCoord*2.-1.; vec3 c; float a;
          if (vD.z < .5) { float r = dot(p,p); a = (1.-smoothstep(.1,1.,r))*.75; c = vec3(.82,.92,.97); }
          else { float s = sin(vD.w), k = cos(vD.w); p = mat2(k,-s,s,k)*p; p.y *= 1.1 + .9*abs(sin(vD.w*1.7)); p.x += p.y*p.y*.3;
            float r = dot(p*vec2(1.15,1.7),p*vec2(1.15,1.7)); a = 1.-smoothstep(.7,.95,r); c = mix(vec3(.86,.50,.60), vec3(.93,.86,.84), step(1.5,vD.z)); c *= .8+.3*p.x; }
          a *= smoothstep(0.,.25,vD.x); if (a < .01) discard; gl_FragColor = vec4(c, a); ${T2} }`})),this.points.frustumCulled=!1,this.points.renderOrder=5;let r=new xo;r.setAttribute(`position`,this.wPos),r.setAttribute(`dat`,this.wDat);let i=[];for(let e=0;e<55;e++){let t=e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}r.setIndex(i),this.wake=new os(r,new _s({transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 dat; varying vec4 vD; void main(){ vD = dat; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 vD;
        float h(vec2 p){ p=fract(p*vec2(.1031,.103)); p+=dot(p,p.yx+33.3); return fract((p.x+p.y)*p.x); }
        float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        void main(){ float u = vD.x, age = vD.y; float au = abs(u);
          float edge = smoothstep(.55,.86,au)*(1.-smoothstep(.9,1.,au));
          float core = (1.-smoothstep(.0,.42,au))*exp(-age*1.7);
          vec2 q = vec2(u*(1.+age*1.6)*2.2, vD.z*.55);
          float f = n(q*2.1)*.6 + n(q*5.3)*.4;
          float foam = smoothstep(.36+age*.13, .82, f + edge*.32 + core*.5);
          float a = (edge*.75 + core + .10*(1.-au)) * foam * vD.w * exp(-age*.62) * smoothstep(0.,.05,age);
          if (a < .004) discard; gl_FragColor = vec4(vec3(.86,.94,.97), min(a,.85)); ${T2} }`})),this.wake.frustumCulled=!1,this.wake.renderOrder=4;let a=new xo;a.setAttribute(`position`,new z(new Float32Array([-1,0,-1,1,0,-1,-1,0,1,1,0,1]),3)),a.setIndex([0,2,1,1,2,3]),this.blob=new os(a,new _s({transparent:!0,depthWrite:!1,uniforms:{k:{value:0}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`varying vec2 v; void main(){ v = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform float k; void main(){ float a = 1.-smoothstep(.0,1.,length(v)); gl_FragColor = vec4(0.,0.,0., a*a*k); }`})),this.blob.renderOrder=3,t.blobShadow&&e.add(this.blob),t.wake&&e.add(this.wake),(t.spray||t.petals)&&e.add(this.points)}emit(e,t,n,r,i,a,o,s,c){let l=this.next;this.next=(l+1)%E2;let u=this.pool[l];u.life<=0&&this.alive++,u.life=u.max=o,u.v.set(r,i,a),u.kind=c,u.spin=Math.random()*6,this.pos.setXYZ(l,e,t,n),this.dat.setXYZW(l,1,s,c,u.spin)}update(e,t,n,r){let i=t.speed,a=Math.hypot(t.vel.x,t.vel.z);this.points.material.uniforms.px.value=r;let o=t.mode===`air`;this.skim=o&&t.overWater?(1-U(.9,4.2,t.altitude))*U(4,14,a):0,this.brush=o&&!t.overWater?(1-U(1.6,5.5,t.altitude))*U(3,12,a):0;let s=a>.1?t.vel.x/a:0,c=a>.1?t.vel.z/a:-1,l=t.pos.y-t.altitude,u=()=>Math.random()-.5;if(this.flags.spray&&this.skim>.02)for(this.sprayDebt+=e*210*this.skim*H(i/22,.3,1.3);this.sprayDebt>=1;this.sprayDebt--){let n=Math.random()<.5?-1:1,r=Math.random()*a*e,o=1.2+Math.random()*3.2;this.emit(t.pos.x-s*r-c*n*.35+u()*.3,l+.05,t.pos.z-c*r+s*n*.35+u()*.3,t.vel.x*.32-c*n*o,1.6+Math.random()*3.6*(.5+i/42),t.vel.z*.32+s*n*o,.45+Math.random()*.55,.05+Math.random()*.13,0)}if(this.flags.petals&&this.brush>.05)for(this.petalDebt+=e*13*this.brush;this.petalDebt>=1;this.petalDebt--){let e=Math.random()<.5?-1:1;this.emit(t.pos.x+s*1.5-c*e*(.4+Math.random()),l+.4,t.pos.z+c*1.5+s*e*(.4+Math.random()),t.vel.x*(.35+Math.random()*.3)-c*e*2,2+Math.random()*2.5,t.vel.z*(.35+Math.random()*.3)+s*e*2,1.4+Math.random()*1.5,.05+Math.random()*.045,Math.random()<.6?1:2)}if(this.alive>0){for(let t=0;t<E2;t++){let n=this.pool[t];if(n.life<=0)continue;if(n.life-=e,n.life<=0){this.alive--,this.dat.setX(t,0);continue}let r=n.kind===0,i=Math.exp(-e*(r?1.1:2.2));n.v.x*=i,n.v.z*=i,n.v.y=n.v.y*i-(r?9.8:1.5)*e,r||(n.spin+=e*7,n.v.x+=Math.sin(n.spin*1.3)*e*3,n.v.z+=Math.cos(n.spin)*e*3),this.pos.setXYZ(t,this.pos.getX(t)+n.v.x*e,this.pos.getY(t)+n.v.y*e,this.pos.getZ(t)+n.v.z*e),this.dat.setX(t,n.life/n.max),this.dat.setW(t,n.spin)}this.pos.needsUpdate=this.dat.needsUpdate=!0}this.points.visible=this.alive>0,this.flags.wake&&this.updateWake(e,t,a,s,c,l);let d=this.flags.blobShadow?1-U(.5,9,t.altitude):0;this.blob.visible=d>.01&&!t.overWater,this.blob.visible&&(n.normal(t.pos.x,t.pos.z,this.n),this.blob.position.set(t.pos.x,l+.03,t.pos.z),this.blob.up.set(0,1,0),this.t.set(0,1,0),this.blob.quaternion.setFromUnitVectors(this.t,this.n),this.blob.scale.setScalar(.42+.5*U(0,5,t.altitude)+(o?.25:0)),this.blob.material.uniforms.k.value=.6*d)}updateWake(e,t,n,r,i,a){for(let t of this.trail)t.age+=e;for(;this.trail.length&&this.trail[this.trail.length-1].age>4.2;)this.trail.pop();let o=this.trail[0],s=this.skim>.03;if((s||o&&o.power>0)&&(this.travelled+=n*e,(o?Math.hypot(t.pos.x-o.x,t.pos.z-o.z):1/0)>Math.max(.55,n*.075)&&(this.trail.unshift({x:t.pos.x,z:t.pos.z,y:a+.05,nx:-i,nz:r,age:0,power:s?this.skim:0,s:this.travelled}),this.trail.length>e4&&this.trail.pop())),this.wake.visible=this.trail.length>1,this.wake.visible){for(let e=0;e<e4;e++){let t=this.trail[Math.min(e,this.trail.length-1)],n=.35+t.age*2.1;for(let r of[-1,1]){let i=e*2+ +(r>0);this.wPos.setXYZ(i,t.x+t.nx*n*r,t.y,t.z+t.nz*n*r),this.wDat.setXYZW(i,r,t.age,t.s,e<this.trail.length?t.power:0)}}this.wPos.needsUpdate=this.wDat.needsUpdate=!0}}dispose(){this.scene.remove(this.blob,this.wake,this.points);for(let e of[this.blob,this.wake,this.points])e.geometry.dispose(),e.material.dispose()}},n4=class{constructor(){G(this,`lookX`,0),G(this,`lookY`,0),G(this,`wheel`,0),G(this,`keys`,new Set),G(this,`drag`,!1),G(this,`onKey`,()=>{})}bind(e,t){addEventListener(`keydown`,e=>{!t()||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName===`INPUT`||([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`F3`].includes(e.code)&&e.preventDefault(),e.repeat||this.onKey(e.code),this.keys.add(e.code))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),e.addEventListener(`mousedown`,()=>{this.drag=!0}),addEventListener(`mouseup`,()=>{this.drag=!1}),addEventListener(`mousemove`,e=>{this.drag&&t()&&(this.lookX+=e.movementX,this.lookY+=e.movementY)}),e.addEventListener(`wheel`,e=>{t()&&(e.preventDefault(),this.wheel+=Math.sign(e.deltaY))},{passive:!1})}release(){this.keys.clear(),this.drag=!1,this.lookX=this.lookY=this.wheel=0}apply(e){let t=(e,t)=>this.keys.has(e)||t&&this.keys.has(t)?1:0,n=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),r=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`);n&&(e.moveX=n),r&&(e.moveY=r),t(`ShiftLeft`,`ShiftRight`)&&(e.boost=!0),e.rise=t(`KeyE`)-t(`KeyQ`)}},r4=()=>({moveX:0,moveY:0,boost:!1,rise:0,lookX:0,lookY:0,toggleFly:!1,roll:!1,cruise:!1}),i4=.1,a4=1,o4=.86,s4=160,c4=class{constructor(){G(this,`stick`,{active:!1,ox:0,oy:0,x:0,y:0,full:!1}),G(this,`radius`,58),G(this,`stickOnLeft`,!0),G(this,`width`,800),G(this,`lookX`,0),G(this,`lookY`,0),G(this,`pinch`,1),G(this,`stickId`,null),G(this,`looks`,new Map),G(this,`spread`,0)}get lookFingers(){return this.looks.size}down(e,t,n){let r=t<this.width/2===this.stickOnLeft;r&&this.stickId===null?(this.stickId=e,Object.assign(this.stick,{active:!0,ox:t,oy:n,x:0,y:0,full:!1})):!r&&this.looks.size<2&&(this.looks.set(e,{x:t,y:n}),this.spread=this.currentSpread())}move(e,t,n){if(e===this.stickId){let e=this.stick,r=(t-e.ox)/this.radius,i=(n-e.oy)/this.radius,a=Math.hypot(r,i);a>1.35&&(e.ox+=r/a*(a-1.35)*this.radius,e.oy+=i/a*(a-1.35)*this.radius),e.full=a>(e.full?o4:a4)&&i<-.5*a,a>1&&(r/=a,i/=a);let o=Math.min(a,1)<i4?0:(Math.min(a,1)-i4)/.9/Math.max(Math.min(a,1),1e-6);e.x=H(r*o,-1,1),e.y=H(-i*o,-1,1);return}let r=this.looks.get(e);if(!r)return;let i=t-r.x,a=n-r.y;if(r.x=t,r.y=n,this.looks.size===1)Math.hypot(i,a)<s4&&(this.lookX+=i,this.lookY+=a);else{let e=this.currentSpread();this.spread>24&&e>24&&(this.pinch*=this.spread/e),this.spread=e}}up(e){e===this.stickId&&this.releaseStick(),this.looks.delete(e)&&(this.spread=this.currentSpread())}cancelAll(){this.releaseStick(),this.looks.clear(),this.lookX=this.lookY=0,this.pinch=1}consumeLook(){let e={x:this.lookX,y:this.lookY,pinch:this.pinch};return this.lookX=this.lookY=0,this.pinch=1,e}releaseStick(){this.stickId=null,Object.assign(this.stick,{active:!1,x:0,y:0,full:!1})}currentSpread(){let[e,t]=[...this.looks.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0}},l4=[{segment:`贴地穿花`,x:0,z:-19,agl:1,v:8},{segment:`贴地穿花`,x:38,z:-58,agl:1,v:12},{segment:`急转越坡`,x:-26,z:-84,agl:1,v:13},{segment:`急转越坡`,x:0,z:-118,agl:1.5,v:15},{segment:`越坡见海`,x:2,z:-193,alt:41,v:14},{segment:`越坡见海`,x:0,z:-250,alt:5.5,v:14},{segment:`掠过浅海`,x:0,z:-300,alt:.22,v:13},{segment:`掠过浅海`,x:3,z:-349,alt:.22,v:13},{segment:`掠过浅海`,x:10,z:-480,alt:.22,v:31},{segment:`穿云回望`,x:0,z:-666,alt:232,v:25},{segment:`穿云回望`,x:80,z:-830,alt:350,v:22},{segment:`穿云回望`,x:2,z:-640,alt:350,v:17},{segment:`返航`,x:110,z:-160,alt:160,v:30},{segment:`返航`,x:80,z:130,alt:75,v:22},{segment:`返航`,x:0,z:66,agl:4,v:10}];function u4(e,t,n,r){if(e===`world`)return l4;let i=-1,a=0,o=-1/0;for(let e=0;e<=7e3;e+=20){let s=t.at(n,r-e);if(s.water!==null){i=e;break}s.ground>o&&(o=s.ground,a=e)}let s=(e,t,i,a,o)=>({segment:e,x:n+t,z:r-i,v:a,...o});if(i<0)return[s(`贴地穿花`,200,500,18,{agl:2}),s(`贴地穿花`,-200,1100,24,{agl:2}),s(`高空回望`,700,900,22,{alt:o+700}),s(`返航`,0,60,14,{agl:4})];let c=Math.min(190,i*.13),l=Math.max(a,i*.8);return[s(`贴地穿花`,0,l*.1,9,{agl:2}),s(`贴地穿花`,c,l*.3,18,{agl:2}),s(`贴地穿花`,-c,l*.52,25,{agl:2}),s(`急转越坡`,c,l*.74,30,{agl:2}),s(`急转越坡`,-c*.5,l*.92,30,{agl:2}),s(`急转越坡`,0,i+40,28,{agl:3}),s(`悬崖俯冲`,40,i+330,32,{alt:.7}),s(`贴海掠水`,200,i+900,33,{alt:.7}),s(`贴海掠水`,620,i+700,24,{alt:.7}),s(`穿云回望`,900,i+200,24,{alt:420}),s(`穿云回望`,500,l*.6,25,{alt:1e3}),s(`穿云回望`,-300,l*.2,22,{alt:820}),s(`返航`,-350,-350,24,{alt:o+90}),s(`返航`,0,-160,14,{agl:6})]}var d4=class{constructor(e){G(this,`lap`,0),G(this,`i`,0),G(this,`route`,void 0),this.route=e}get segment(){return this.route[this.i].segment}update(e,t,n){if(t.mode===`ground`){n.toggleFly=!0;return}t.cruiseSpeed>0&&(t.cruiseSpeed=0),t.landing&&=!1;let r=this.route[this.i],i=r.x-t.pos.x,a=r.z-t.pos.z,o=Math.hypot(i,a);o<Math.max(14,t.speed*.6)&&(this.i=(this.i+1)%this.route.length,this.i===0&&this.lap++,r=this.route[this.i],i=r.x-t.pos.x,a=r.z-t.pos.z,o=Math.hypot(i,a));let s=n0(Math.atan2(-i,-a)-t.yaw),c=H(s*2.4,-1.5,1.5),l;if(r.agl!==void 0){let e=t.altitude-r.agl;l=e>11?-H(e/Math.max(o*.7,60),.12,.6):0}else l=H(Math.atan2(r.alt-t.pos.y,Math.max(o*.85,20)),-.85,.85),r.alt<2&&t.altitude<2.2&&(l=0);let u=H((l-t.pitch)*2.6,-1.1,1.1);n.lookX=-c*e,n.lookY=u*e,n.moveX=0;let d=Math.min(r.v,32)*(Math.abs(s)>1.2?.55:1);d>15?(n.moveY=1,n.boost=t.speed<d):(n.moveY=(d/15)**(1/1.35),n.boost=!1)}};function f4(e,t=0,n=e.length){let r=n-t;if(r<=0)return null;let i=new Float32Array(r),a=0,o=0,s=0;for(let n=0;n<r;n++){let r=e[t+n];i[n]=r,a+=r,r>17.67&&o++,r>33.5&&s++}i.sort();let c=Math.max(1,Math.ceil(r*.01)),l=0;for(let e=r-c;e<r;e++)l+=i[e];let u=(e,t=2)=>Number(e.toFixed(t));return{frames:r,seconds:u(a/1e3),avgFps:u(r*1e3/a),low1Fps:u(c*1e3/l),p99Ms:u(i[Math.ceil(r*.99)-1]),maxMs:u(i[r-1]),over16:u(o/r,4),over33:u(s/r,4)}}var p4=144e3,m4=class{constructor(){G(this,`ms`,new Float32Array(1024)),G(this,`seg`,new Uint8Array(1024)),G(this,`n`,0),G(this,`total`,0),G(this,`names`,[]),G(this,`hitches`,[]),G(this,`resMin`,1/0),G(this,`resMax`,0),G(this,`memPeak`,0),G(this,`recording`,!1)}start(){this.n=0,this.total=0,this.names.length=0,this.hitches.length=0,this.resMin=1/0,this.resMax=0,this.memPeak=0,this.recording=!0}stop(){this.recording=!1}get seconds(){return this.total/1e3}push(e,t,n,r,i){if(!this.recording||this.n>=p4)return;if(this.n===this.ms.length){let e=new Float32Array(this.n*2);e.set(this.ms),this.ms=e;let t=new Uint8Array(this.n*2);t.set(this.seg),this.seg=t}let a=this.names.indexOf(t);if(a<0&&(a=this.names.push(t)-1),this.ms[this.n]=e,this.seg[this.n++]=a,this.total+=e,this.resMin=Math.min(this.resMin,n),this.resMax=Math.max(this.resMax,n),e>34&&this.hitches.length<400&&this.hitches.push({t:Number(this.seconds.toFixed(1)),ms:Number(e.toFixed(1)),segment:t,x:Math.round(r.x),y:Math.round(r.y),z:Math.round(r.z),lap:i}),this.n%120==0){let e=performance.memory;e&&(this.memPeak=Math.max(this.memPeak,e.usedJSHeapSize))}}report(){let e=this.ms.subarray(0,this.n),t={};this.names.forEach((e,n)=>{let r=[];for(let e=0;e<this.n;e++)this.seg[e]===n&&r.push(this.ms[e]);t[e]=f4(r)});let n=18e4,r=0;for(let e=0;r<this.n&&e<n;r++)e+=this.ms[r];let i=this.n;for(let e=0;i>0&&e<n;i--)e+=this.ms[i-1];return{total:f4(e),first3min:f4(e,0,r),last3min:f4(e,i,this.n),bySegment:t,internalShortSide:{min:this.n?this.resMin:null,max:this.n?this.resMax:null},jsHeapPeakMB:this.memPeak?Math.round(this.memPeak/1048576):`此浏览器不提供`,hitches:this.hitches}}},h4={low:{min:400,start:560,max:760},balanced:{min:600,start:720,max:960},high:{min:720,start:960,max:1080}},g4=class{constructor(e,t,n,r=0){G(this,`short`,void 0),G(this,`stuck`,!1),G(this,`easy`,!1),G(this,`strikes`,0),G(this,`late`,0),G(this,`count`,0),G(this,`span`,0),G(this,`long`,!1),G(this,`good`,0),G(this,`uneasy`,0),G(this,`rest`,0),G(this,`cool`,0),G(this,`ceiling`,1/0),G(this,`ceilingAge`,0),G(this,`hold`,4e4),G(this,`stable`,0),G(this,`min`,void 0),G(this,`max`,void 0),G(this,`budget`,void 0);let i=h4[e];this.max=Math.min(i.max,t),this.min=Math.min(i.min,this.max),this.short=H(r||i.start,this.min,this.max),this.budget=1e3/n}push(e){let t=e>250&&!this.long;if(this.long=e>250,t)return!1;if(this.ceilingAge+=e,this.ceilingAge>this.hold&&(this.ceiling=1/0),this.cool>0)return this.cool-=e,!1;if(this.count++,this.span+=e,e>this.budget*1.3&&this.late++,this.count<60&&!(this.count>=10&&this.span>2e3))return!1;let n=this.late/this.count;if(this.count=this.late=this.span=0,n>.18){this.good=this.rest=0;let e=n>.35;if(this.short<=this.min)return this.strikes+=e?1:.34,this.stuck=this.strikes>=4,!1;if(!e&&++this.uneasy<3)return!1;this.uneasy=0,this.stable>0&&e&&(this.hold=Math.min(this.hold*2,3e5)),this.ceiling=this.short,this.ceilingAge=e?0:this.hold*.6;let t=this.stable>0&&this.stable<this.short?this.stable:this.short*(e?.84:.93);return this.stable=0,this.set(t)}if(n>.12)return!1;if(this.strikes=this.uneasy=0,this.good++,this.short>=this.max)return this.easy=++this.rest>=40,!1;if(this.good<8)return!1;this.good=0,this.stable=this.short;let r=this.snap(this.short*1.07);return r<this.ceiling&&this.set(r)}snap(e){return H(Math.round(e/8)*8,this.min,this.max)}set(e){let t=this.snap(e);return t!==this.short&&(this.short=t,this.cool=500,!0)}},_4=`
uniform highp sampler2D tDepth; uniform vec2 clip;
float zAt(vec2 p){ float d = min(texture2D(tDepth, p).r, .9999999); return clip.x*clip.y / (clip.y - d*(clip.y-clip.x)); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056,.00583715)))); }
`,v4=`
varying vec2 vUv; ${_4}
uniform vec2 tanHalf; uniform vec3 sunView; uniform vec2 px; uniform float seed; uniform float reach;
void main(){
  float z = zAt(vUv);
  if (z > 1800.) { gl_FragColor = vec4(1., 1., 1., 1.); return; }
  // 每个像素换一个角度，后面的 4×4 平均把噪声抹平。
  vec2 cell = mod(gl_FragCoord.xy, 4.);
  float turn = (cell.x*4. + cell.y + .5)/16.*3.14159 + seed, step0 = fract((cell.x + cell.y*2.7)*.37 + seed);
  float shut = 0., total = 0.;
  // 两个尺度：贴身的缝隙，与树冠、山坳这样的大块。
  for (int k = 0; k < RINGS; k++) {
    float fk = (float(k) + .35 + .65*step0)/float(RINGS);
    float world = mix(.10 + .006*z, .75 + .045*z, fk*fk);
    vec2 r = world/(z*tanHalf*2.);
    r = max(r, px*1.5);
    for (int i = 0; i < 3; i++) {
      float a = turn + float(i)*1.0472 + float(k)*.7;
      vec2 o = vec2(cos(a), sin(a))*r;
      float p = z - zAt(vUv + o), q = z - zAt(vUv - o);
      // 成对取样：平坦斜面两侧正负相抵，只有凹处才算被围住；离得太远的前景不算。
      float lim = world*1.4;
      p = p > lim*2.2 ? 0. : p; q = q > lim*2.2 ? 0. : q;
      float s = clamp((p + q)/world, 0., 1.5);
      shut += s; total += 1.;
    }
  }
  float ao = 1. - clamp(shut/total*1.1 - .03, 0., .74);
  // 沿太阳方向走几步，看有没有东西挡在前面。
  float lit = 1.;
  if (reach > 0.) {
    vec3 p = vec3((vUv*2.-1.)*tanHalf*z, -z);
    float len = min(.35 + .045*z, 5.)*reach, thick = len*.55;
    float j = ign(gl_FragCoord.xy + seed*61.);
    for (int i = 0; i < STEPS; i++) {
      float t = (float(i) + .3 + j)/float(STEPS); t *= t;
      vec3 s = p + sunView*(len*t + .004*z);
      vec2 uv = s.xy/(-s.z*tanHalf)*.5 + .5;
      if (abs(uv.x-.5) > .5 || abs(uv.y-.5) > .5) break;
      float over = -s.z - zAt(uv);
      if (over > .002*z + .01 && over < thick) { lit = t*t*.6; break; }
    }
  }
  gl_FragColor = vec4(ao, lit, log2(1. + z)/12., 1.);
}`,y4=`
varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px;
void main(){
  vec3 m = texture2D(tMap, vUv).rgb; vec2 s = vec2(0.); float w = 0.;
  for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) {
    vec3 c = texture2D(tMap, vUv + (vec2(x, y) - 1.5)*px).rgb;
    float k = exp(-abs(c.b - m.b)*160.); s += c.rg*k; w += k;
  }
  gl_FragColor = vec4(s/max(w, .001), m.b, 1.);
}`,b4=`
varying vec2 vUv; uniform sampler2D tMap; ${_4}
uniform vec2 at; uniform float aspect;
void main(){
  float open = 0.; vec3 c = vec3(0.);
  float z = zAt(vUv);
  open = smoothstep(2600., 6000., z);
  c = min(texture2D(tMap, vUv).rgb, vec3(6.));
  vec2 d = (vUv - at)*vec2(aspect, 1.);
  gl_FragColor = vec4(c*open*(1. - smoothstep(.0, .95, length(d))), 1.);
}`,x4=`
varying vec2 vUv; uniform sampler2D tMap; uniform vec2 at; uniform float span; uniform float seed;
void main(){
  vec2 d = (at - vUv)*span/8.; vec3 c = vec3(0.); float w = 0., k = 1.;
  float j = fract(52.9829189*fract(dot(gl_FragCoord.xy + seed, vec2(.06711056,.00583715))));
  for (int i = 0; i < 8; i++) { c += texture2D(tMap, vUv + d*(float(i) + j)).rgb*k; w += k; k *= .93; }
  gl_FragColor = vec4(c/w, 1.);
}`,S4=`
uniform sampler2D tMap; uniform sampler2D tPast; uniform float take;
void main(){
  float s = 0., w = 0.;
  for (int y = 0; y < 8; y++) for (int x = 0; x < 8; x++) {
    vec2 p = (vec2(x, y) + .5)/8.; vec2 q = p - vec2(.5, .42);
    float k = exp(-dot(q, q)*3.); vec3 c = texture2D(tMap, p).rgb;
    s += log2(clamp(dot(c, vec3(.2126,.7152,.0722)), .004, 6.))*k; w += k;
  }
  gl_FragColor = vec4(mix(texture2D(tPast, vec2(.5)).r, s/w, take), 0., 0., 1.);
}`,C4=`
varying vec2 vUv; uniform sampler2D tMap; ${_4}
uniform float focus; uniform float open; uniform float aspect; uniform float seed;
float coc(float z){ float c = (z - focus)/max(z, .1); return clamp(abs(c)*open - .0006, 0., .016)*(z < focus ? .8 : 1.); }
void main(){
  float z0 = zAt(vUv), r0 = coc(z0); vec3 c = texture2D(tMap, vUv).rgb; float w = 1.;
  float a = ign(gl_FragCoord.xy + seed)*6.283;
  for (int i = 1; i < 30; i++) {
    float r = sqrt(float(i)/30.)*.016; a += 2.39996;
    vec2 p = vUv + vec2(cos(a)/aspect, sin(a))*r;
    float z = zAt(p), k = coc(z);
    // 后面的东西不许盖到前面清晰的东西上。
    if (z > z0) k = min(k, r0*1.6);
    vec3 s = min(texture2D(tMap, p).rgb, vec3(9.));
    float m = smoothstep(r - .0022, r + .0005, k)*(1. + 1.4*smoothstep(.9, 3., max(s.r, max(s.g, s.b))));
    c += s*m; w += m;
  }
  gl_FragColor = vec4(c/w, 1.);
}`,w4=`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,T4=`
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
}`,E4=`
varying vec2 vUv; uniform sampler2D tMap; uniform sampler2D tBase; uniform vec2 px;
void main(){
  vec3 c = texture2D(tMap, vUv).rgb * .25;
  c += (texture2D(tMap, vUv+px*vec2(1.,0.)).rgb + texture2D(tMap, vUv-px*vec2(1.,0.)).rgb
      + texture2D(tMap, vUv+px*vec2(0.,1.)).rgb + texture2D(tMap, vUv-px*vec2(0.,1.)).rgb) * .125;
  c += (texture2D(tMap, vUv+px).rgb + texture2D(tMap, vUv-px).rgb
      + texture2D(tMap, vUv+px*vec2(1.,-1.)).rgb + texture2D(tMap, vUv+px*vec2(-1.,1.)).rgb) * .0625;
  gl_FragColor = vec4(c + texture2D(tBase, vUv).rgb, 1.);
}`,e3=`
varying vec2 vUv; uniform sampler2D tScene;
#ifdef BLOOM
uniform sampler2D tBloom;
#endif
#if defined(BLUR) || defined(LIGHT)
uniform highp sampler2D tDepth; uniform vec2 clip;
#endif
#ifdef BLUR
uniform mat4 toPrev; uniform float shutter; uniform float hero;
#endif
uniform float seed; uniform float exposure;
#ifdef LIGHT
uniform sampler2D tShade; uniform sampler2D tRays; uniform sampler2D tMeter; uniform vec3 rays; uniform vec2 low; uniform vec3 cool; uniform float direct; uniform float water;
#endif
void main(){
  vec3 c = texture2D(tScene, vUv).rgb;
#ifdef LIGHT
  {
    // 半分辨率的遮蔽按距离挑相近的四点放大，边缘不渗。
    vec2 g = vUv*low - .5, f = fract(g); vec2 b0 = (floor(g) + .5)/low, t = 1./low;
    vec4 s0 = texture2D(tShade, b0), s1 = texture2D(tShade, b0 + vec2(t.x, 0.)), s2 = texture2D(tShade, b0 + vec2(0., t.y)), s3 = texture2D(tShade, b0 + t);
    float zd = min(texture2D(tDepth, vUv).r, .9999999), z = clip.x*clip.y/(clip.y - zd*(clip.y-clip.x)), lz = log2(1. + z)/12.;
    vec4 k = vec4((1.-f.x)*(1.-f.y), f.x*(1.-f.y), (1.-f.x)*f.y, f.x*f.y)*exp(-abs(vec4(s0.b, s1.b, s2.b, s3.b) - lz)*220.) + 1e-4;
    vec2 s = (s0.rg*k.x + s1.rg*k.y + s2.rg*k.z + s3.rg*k.w)/dot(k, vec4(1.));
    // 远处隔着空气，暗部不能比空气还暗。
    float near = exp(-z*(.0016 + .11*water))*(1. - .55*water);
    float bright = dot(c, vec3(.2126,.7152,.0722));
    // 遮蔽只该压住天光，受着直射的亮处少压一些；接触阴影反过来只挡直射。
    float amb = mix(s.r, 1., .45*smoothstep(.25, 1.1, bright));
    c *= mix(vec3(1.), mix(cool, vec3(1.), amb), near);
    c *= mix(1., mix(1., s.g, direct), near*(1. - smoothstep(120., 320., z)));
  }
#endif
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
#ifdef LIGHT
  c += texture2D(tRays, vUv).rgb * rays;
  c *= clamp(exp2((-2.05 - texture2D(tMeter, vec2(.5)).r)*.30), .80, 1.42);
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
}`,t3=`
varying vec2 vUv; uniform sampler2D tMap; uniform sampler2D tPast; uniform highp sampler2D tDepth;
uniform vec2 size; uniform vec2 full; uniform vec2 jitter; uniform float fresh; uniform float seed;
uniform mat4 toRel; uniform mat4 pastVP; uniform vec3 moved; uniform vec3 hero; uniform vec3 heroStep; uniform vec3 trail;
vec2 was(float d){
  vec4 rel = toRel * vec4(vUv*2.-1., min(d, .9999999)*2.-1., 1.); rel.xyz /= rel.w;
  // 旅行者和身后拖着的披巾几乎停在画面上不动，按旅行者自己的位移找回旧位置。
  vec3 o = rel.xyz - hero; float t = clamp(dot(o, trail)/max(dot(trail, trail), 1e-4), 0., 1.);
  float own = 1. - smoothstep(1.5, 1.9, length(o - trail*t));
  vec4 q = pastVP * vec4(rel.xyz + moved - heroStep*own, 1.);
  return q.xy/q.w*.5 + .5;
}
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
  vec2 uv = was(d);
  // 前后两层各动各的那一圈边缘，旧画面混着两边，多信当前这一帧。
  float rim = smoothstep(1., 4., length((was(texelFetch(tDepth, b, 0).r) - uv)*full));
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
  float take = (.035 + .10*best) * mix(1., 1.5, clamp(speed*.04, 0., 1.)) + .22*rim;
  // 亮度跳动大的细碎处放慢更新，压住闪烁。
  take *= 1. - .45*clamp(abs(now.x - past.x)/max(max(now.x, past.x), .12), 0., 1.);
  // 旧画面几乎对不上时（飘动的披巾、刚露出的地方），改用柔和重建，免得露出内部像素的台阶。
  float torn = max(clamp((over - 1.15)*.45, 0., .85), .8*rim);
  vec3 c = dec(mix(mix(past, now, take), soft, max(lost, torn)));
  float n = fract(52.9829189*fract(dot(gl_FragCoord.xy + seed, vec2(.06711056,.00583715)))) - .5;
  gl_FragColor = vec4(c + n/255., 1.);
}`,n3=`
varying vec2 vUv; uniform sampler2D tMap; uniform float sharp;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), hi = textureSize(tMap, 0) - 1;
  #define T(x,y) texelFetch(tMap, clamp(p+ivec2(x,y), ivec2(0), hi), 0).rgb
  vec3 b=T(0,-1), d=T(-1,0), e=T(0,0), f=T(1,0), h=T(0,1);
  vec3 mn = min(min(b,d),min(f,h)), mx = max(max(b,d),max(f,h));
  vec3 a = mn/max(4.*mx, vec3(1e-4)), z = (1.-mx)/min(4.*mn-4., vec3(-1e-4)), l = max(-a, z);
  float k = max(-.1875, min(max(l.r, max(l.g, l.b)), 0.))*sharp;
  gl_FragColor = vec4(clamp((k*(b+d+f+h)+e)/(4.*k+1.), 0., 1.), 1.);
}`,r3=Array.from({length:24},(e,t)=>{let n=e=>{let n=1,r=0;for(let i=t+1;i;i=Math.floor(i/e))n/=e,r+=i%e*n;return r-.5};return[n(2),n(3)]}),i3=4,a3=class{constructor(e){G(this,`renderer`,void 0),G(this,`scene`,new oc),G(this,`camera`,new Ss(58,16/9,.2,13500)),G(this,`size`,new P(1,1)),G(this,`blur`,.25),G(this,`heroDistance`,12),G(this,`quality`,`low`),G(this,`target`,null),G(this,`hdr`,void 0),G(this,`fsScene`,new oc),G(this,`fsCam`,new vs),G(this,`quad`,void 0),G(this,`composite`,null),G(this,`down`,void 0),G(this,`up`,void 0),G(this,`resolve`,void 0),G(this,`present`,void 0),G(this,`flat`,null),G(this,`past`,[]),G(this,`hero`,new F(0,-1e6,0)),G(this,`prevHero`,new F),G(this,`output`,new P(1,1)),G(this,`sun`,{dir:new F(0,1,0),color:new F(1,1,1),low:0,day:1}),G(this,`aperture`,0),G(this,`water`,0),G(this,`focus`,6),G(this,`fx`,void 0),G(this,`shadeMaps`,[]),G(this,`rayMaps`,[]),G(this,`meters`,[]),G(this,`soft`,null),G(this,`v`,new F),G(this,`mips`,[]),G(this,`prevVP`,new L),G(this,`prevPos`,new F),G(this,`m2`,new L),G(this,`rel`,new L),G(this,`hasPrev`,!1),G(this,`frame`,0),G(this,`metered`,!1),G(this,`moveDir`,new F),this.renderer=new e0({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`});let t=this.renderer;t.setPixelRatio(1),t.outputColorSpace=pt,t.toneMapping=4,t.toneMappingExposure=1,t.shadowMap.type=1,t.info.autoReset=!1;let n=t.getContext();this.hdr=!!(n.getExtension(`EXT_color_buffer_float`)||n.getExtension(`EXT_color_buffer_half_float`));let r=(e,t)=>new _s({vertexShader:w4,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1});this.down=r(T4,{tMap:{value:null},px:{value:new P},first:{value:0}}),this.up=r(E4,{tMap:{value:null},tBase:{value:null},px:{value:new P}}),this.resolve=r(t3,{tMap:{value:null},tPast:{value:null},tDepth:{value:null},size:{value:new P},full:{value:new P},jitter:{value:new P},fresh:{value:1},seed:{value:0},toRel:{value:new L},pastVP:{value:new L},moved:{value:new F},hero:{value:new F},heroStep:{value:new F},trail:{value:new F}});let i=()=>({tDepth:{value:null},clip:{value:new P},seed:{value:0},px:{value:new P},tMap:{value:null},at:{value:new P},aspect:{value:1}});this.fx={shade:r(v4,{...i(),tanHalf:{value:new P},sunView:{value:new F},reach:{value:1}}),smooth:r(y4,i()),source:r(b4,i()),shafts:r(x4,{...i(),span:{value:1}}),meter:r(S4,{...i(),tPast:{value:null},take:{value:1}}),focus:r(C4,{...i(),focus:{value:6},open:{value:0}})},this.present=r(n3,{tMap:{value:null},sharp:{value:.7}});let a=new xo;a.setAttribute(`position`,new z(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new os(a,this.down),this.quad.frustumCulled=!1,this.fsScene.add(this.quad)}get maxSamples(){return this.quality===`low`?0:2}configure(e,t,n,r,a=0){let o=r>.01&&e!==`low`,c=this.target&&this.quality===e&&this.composite?.defines.BLUR===(o?1:void 0);this.blur=r,this.quality=e,this.renderer.shadowMap.enabled=!0;let l=Math.max(16,Math.round(t)),u=Math.max(16,Math.round(n));this.size.set(l,u);let d=this.hdr?Math.min(1.65,Math.max(1,a/Math.min(l,u))):1,f=d>1.06;if(this.output.set(f?Math.round(l*d):l,f?Math.round(u*d):u),this.renderer.setSize(this.output.x,this.output.y,!1),this.hdr){if(this.flat?this.flat.setSize(l,u):this.flat=new ir(l,u,{depthBuffer:!1,minFilter:i,magFilter:i}),this.past.length)for(let e of this.past)e.setSize(this.output.x,this.output.y);else this.past=[0,1].map(()=>new ir(this.output.x,this.output.y,{depthBuffer:!1,minFilter:s,magFilter:s}))}if(this.camera.aspect=l/u,this.camera.updateProjectionMatrix(),this.hasPrev=!1,!this.hdr)return;if(this.sizeLight(e),c){this.target.setSize(l,u),this.resizeMips();return}this.freeTargets(),this.target=new ir(l,u,{type:_,samples:this.maxSamples,minFilter:s,magFilter:s,depthTexture:new lu(l,u,h),resolveDepthBuffer:!0});let p={};if(e!==`low`&&(p.BLOOM=p.LIGHT=1),o&&(p.BLUR=1),this.composite?.dispose(),this.composite=new _s({vertexShader:w4,fragmentShader:e3,defines:p,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tScene:{value:null},tBloom:{value:null},tDepth:{value:null},toPrev:{value:new L},shutter:{value:0},hero:{value:12},clip:{value:new P},seed:{value:0},exposure:{value:1},tShade:{value:null},tRays:{value:null},tMeter:{value:null},rays:{value:new F},low:{value:new P(1,1)},cool:{value:new F(.16,.2,.28)},direct:{value:.5},water:{value:0}}}),p.BLOOM){for(let e=0;e<i3;e++)this.mips.push({d:this.mip(),u:this.mip()});this.resizeMips()}}sizeLight(e){if(e===`low`)return;if(!this.shadeMaps.length){let e={depthBuffer:!1,minFilter:i,magFilter:i};this.shadeMaps=[0,1].map(()=>new ir(4,4,e)),this.rayMaps=[0,1].map(()=>this.mip()),this.meters=[0,1].map(()=>new ir(1,1,{...e,type:_})),this.soft=new ir(4,4,{type:_,depthBuffer:!1,minFilter:s,magFilter:s})}let{x:t,y:n}=this.size,r=this.fx.shade.defines,a=e===`high`;for(let e of this.shadeMaps)e.setSize(Math.ceil(t/2),Math.ceil(n/2));for(let e of this.rayMaps)e.setSize(Math.ceil(t/4),Math.ceil(n/4));r.RINGS!==(a?4:2)&&(r.RINGS=a?4:2,r.STEPS=a?12:7,this.fx.shade.needsUpdate=!0),this.metered=!1}light(e){let t=this.camera,n=this.composite.uniforms,{fx:r,sun:i,size:a}=this,o=this.target,[s,c]=this.shadeMaps,[l,u]=this.rayMaps,d=Math.tan(t.fov*Math.PI/360)/t.zoom;for(let e of[r.shade,r.source])e.uniforms.tDepth.value=o.depthTexture,e.uniforms.clip.value.set(t.near,t.far);let f=r.shade.uniforms;f.tanHalf.value.set(d*t.aspect,d),f.px.value.set(1/s.width,1/s.height),f.sunView.value.copy(i.dir).transformDirection(t.matrixWorldInverse),f.seed.value=this.frame%8*.618%1,this.pass(r.shade,s),f=r.smooth.uniforms,f.tMap.value=s.texture,f.px.value.set(1/s.width,1/s.height),this.pass(r.smooth,c),n.tShade.value=c.texture,n.low.value.set(c.width,c.height),n.water.value=this.water,n.direct.value=.48*Math.min(1,i.color.y*1.4)+.08;let p=this.v.copy(i.dir).multiplyScalar(1e3).add(t.position).project(t),m=i.dir.dot(t.getWorldDirection(this.moveDir)),h=Math.max(0,Math.min(1,(1.75-Math.max(Math.abs(p.x),Math.abs(p.y)))/.75)),g=m>.05?h*(.16+.3*i.low)*Math.min(1,i.day*1.5):0;if(n.tRays.value=l.texture,n.rays.value.copy(i.color).multiplyScalar(g),g>.002){let e=p.x*.5+.5,t=p.y*.5+.5;f=r.source.uniforms,f.tMap.value=o.texture,f.at.value.set(e,t),f.aspect.value=a.x/a.y,this.pass(r.source,l),(f=r.shafts.uniforms).at.value.set(e,t),f.seed.value=this.frame%16;for(let e of[.82,.12])f.span.value=e,f.tMap.value=(e>.5?l:u).texture,this.pass(r.shafts,e>.5?u:l)}f=r.meter.uniforms;let[_,v]=this.meters;f.tMap.value=o.texture,f.tPast.value=v.texture,f.take.value=this.metered?1-Math.exp(-e/.9):1,this.metered=!0,this.pass(r.meter,_),this.meters.reverse(),n.tMeter.value=_.texture}mip(){return new ir(4,4,{type:_,depthBuffer:!1,minFilter:s,magFilter:s})}resizeMips(){this.mips.forEach((e,t)=>{let n=2**(t+2),r=Math.max(2,Math.round(this.size.x/n)),i=Math.max(2,Math.round(this.size.y/n));e.d.setSize(r,i),e.u.setSize(r,i)})}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.fsScene,this.fsCam)}render(e){let t=this.renderer;if(t.info.reset(),!this.target||!this.composite){t.setRenderTarget(null),t.render(this.scene,this.camera);return}let n=this.camera,r=r3[this.frame%r3.length],i=n.projectionMatrix.elements,a=[i[8],i[9]];i[8]=a[0]-2*r[0]/this.size.x,i[9]=a[1]-2*r[1]/this.size.y,t.setRenderTarget(this.target),t.render(this.scene,n),i[8]=a[0],i[9]=a[1];let o=this.composite.uniforms,s=this.target.texture;if(this.composite.defines.LIGHT&&(this.light(e),this.aperture>.01)){let e=this.fx.focus.uniforms;this.soft.setSize(this.size.x,this.size.y),e.tMap.value=s,e.tDepth.value=this.target.depthTexture,e.clip.value.set(n.near,n.far),e.focus.value=this.focus,e.open.value=.022*this.aperture,e.aspect.value=this.size.x/this.size.y,e.seed.value=this.frame%64*5.588238,this.pass(this.fx.focus,this.soft),s=this.soft.texture}if(this.mips.length){let e=s;this.mips.forEach((t,n)=>{let r=this.down.uniforms;r.tMap.value=e,r.first.value=+(n===0);let i=n===0?1:.5;r.px.value.set(i/(t.d.width*2),i/(t.d.height*2)),this.pass(this.down,t.d),e=t.d.texture});let t=this.mips[3].d;for(let e=2;e>=0;e--){let n=this.up.uniforms;n.tMap.value=t.texture,n.tBase.value=this.mips[e].d.texture,n.px.value.set(1/t.width,1/t.height),this.pass(this.up,this.mips[e].u),t=this.mips[e].u}o.tBloom.value=t.texture}this.rel.copy(n.matrixWorld).setPosition(0,0,0).multiply(n.projectionMatrixInverse);let c=this.resolve.uniforms;c.moved.value.subVectors(n.position,this.prevPos),this.composite.defines.BLUR&&(this.m2.makeTranslation(c.moved.value.x,c.moved.value.y,c.moved.value.z),o.toPrev.value.copy(this.prevVP).multiply(this.m2).multiply(this.rel),o.shutter.value=this.hasPrev&&e>0?this.blur*Math.min(1.5,1/60/e):0,o.hero.value=this.heroDistance+2.5),o.clip.value.set(n.near,n.far),o.tDepth.value=this.target.depthTexture,o.tScene.value=s,o.seed.value=this.frame%64*5.588238,o.exposure.value=t.toneMappingExposure,this.pass(this.composite,this.flat);let[l,u]=this.past;c.tMap.value=this.flat.texture,c.tPast.value=u.texture,c.tDepth.value=this.target.depthTexture,c.size.value.copy(this.size),c.full.value.copy(this.output),c.jitter.value.set(r[0],r[1]),c.fresh.value=+!this.hasPrev,c.seed.value=this.frame*7%64*5.588238,c.toRel.value.copy(this.rel),c.pastVP.value.copy(this.prevVP),c.hero.value.subVectors(this.hero,n.position);let d=c.heroStep.value.subVectors(this.hero,this.prevHero),f=d.length();c.trail.value.copy(d).multiplyScalar(-Math.min(1.9,f*12)/Math.max(f,1e-4)),this.pass(this.resolve,l),this.past.reverse(),this.present.uniforms.tMap.value=l.texture,this.pass(this.present,null),this.prevVP.copy(n.matrixWorldInverse).setPosition(0,0,0).premultiply(n.projectionMatrix),this.prevPos.copy(n.position),this.prevHero.copy(this.hero),this.hasPrev=!0,this.frame++}prime(){let e=[];this.scene.traverse(t=>{e.push([t,t.visible,t.frustumCulled]),t.visible=!0,t.frustumCulled=!1}),this.render(0);for(let[t,n,r]of e)t.visible=n,t.frustumCulled=r}settle(e=24){for(let t=0;t<e;t++)this.render(0)}freeTargets(){this.target?.depthTexture?.dispose(),this.target?.dispose(),this.target=null;for(let e of this.mips)e.d.dispose(),e.u.dispose();this.mips=[]}},o3=4,s3=.25,c3=400,l3=class e{constructor(){G(this,`pts`,[]),G(this,`due`,0)}record(e,t){e+1e-6<this.due||this.pts.length>=c3||(this.due=this.pts.length?this.due+1/o3:e+1/o3,this.pts.push(t.clone()))}get seconds(){return Math.max(0,this.pts.length-1)/o3}at(e,t){let n=this.pts.length;if(n<2)return null;let r=H(e*o3,0,n-1.0001),i=Math.floor(r),a=r-i,o=this.pts[Math.max(0,i-1)],s=this.pts[i],c=this.pts[i+1],l=this.pts[Math.min(n-1,i+2)],u=(e,t,n,r)=>.5*(2*t+(n-e)*a+(2*e-5*t+4*n-r)*a*a+(3*t-e-3*n+r)*a*a*a);return t.set(u(o.x,s.x,c.x,l.x),u(o.y,s.y,c.y,l.y),u(o.z,s.z,c.z,l.z))}encode(){let e=this.pts.length;if(e<2)return``;let t=new Uint8Array(6+(e-1)*3),n=new DataView(t.buffer),r=this.pts[0].toArray().map(e=>H(Math.round(e/s3),-32768,32767));r.forEach((e,t)=>n.setInt16(t*2,e));for(let t=1;t<e;t++)this.pts[t].toArray().forEach((e,i)=>{let a=H(Math.round(e/s3)-r[i],-127,127);r[i]+=a,n.setInt8(6+(t-1)*3+i,a)});let i=``;for(let e of t)i+=String.fromCharCode(e);return btoa(i).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}static decode(t){if(typeof t!=`string`||t.length<12||t.length>2200||!/^[\w-]+$/.test(t))return null;try{let n=atob(t.replace(/-/g,`+`).replace(/_/g,`/`));if((n.length-6)%3!=0)return null;let r=new DataView(Uint8Array.from(n,e=>e.charCodeAt(0)).buffer),i=new e,a=[r.getInt16(0),r.getInt16(2),r.getInt16(4)];i.pts.push(new F(...a).multiplyScalar(s3));for(let e=6;e<n.length;e+=3){for(let t=0;t<3;t++)a[t]+=r.getInt8(e+t);i.pts.push(new F(...a).multiplyScalar(s3))}return i}catch{return null}}},u3=e=>`duel=${e.id}.${Math.round(e.time*100)}.${e.ghost.encode()}`;function d3(e){let t=/(?:^#?|&)duel=([a-z]+\d*)\.(\d{3,5})\.([\w-]+)/.exec(e),n=t&&l3.decode(t[3]);if(!t||!n)return null;let r=Number(t[2])/100;return Math.abs(n.seconds-r)<1.5?{id:t[1],time:r,ghost:n}:null}var q=(e,t,n)=>({x:e,z:t,h:n}),f3=(e,t,n)=>({x:e,z:t,y:n});function p3(e,t,n=new F){let r=t.height(e.x,e.z);return n.set(e.x,e.y===void 0?r+(e.h??2):Math.max(e.y,r+1.2),e.z)}var m3=class{constructor(e,t=!1,n=12){G(this,`length`,void 0),G(this,`pts`,[]),G(this,`run`,[0]),G(this,`loop`,void 0),this.loop=t;let r=e.length,i=n=>t?e[(n%r+r)%r]:e[Math.min(r-1,Math.max(0,n))],a=t?r:r-1;for(let e=0;e<a;e++)for(let t=0;t<n;t++)this.pts.push(h3(i(e-1),i(e),i(e+1),i(e+2),t/n));this.pts.push((t?e[0]:e[r-1]).clone());for(let e=1;e<this.pts.length;e++)this.run.push(this.run[e-1]+this.pts[e].distanceTo(this.pts[e-1]));this.length=this.run[this.run.length-1]}at(e,t){let n=this.loop?(e%this.length+this.length)%this.length:Math.min(this.length,Math.max(0,e)),r=0,i=this.run.length-1;for(;i-r>1;){let e=r+i>>1;this.run[e]<=n?r=e:i=e}let a=this.run[i]-this.run[r];return t.lerpVectors(this.pts[r],this.pts[i],a>0?(n-this.run[r])/a:0)}};function h3(e,t,n,r,i){let a=(e,t,n,r)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i);return new F(a(e.x,t.x,n.x,r.x),a(e.y,t.y,n.y,r.y),a(e.z,t.z,n.z,r.z))}var g3=[{id:`meadow`,place:`花海`,icon:`flower`,title:`初风`,kind:`race`,how:`依次穿过风门，越过山坡，一直飞到海边`,bell:q(9,-15,0),start:q(2,-30,2.2),r:6,knots:[q(2,-62,3.2),q(24,-88,3.2),q(20,-118,3.4),q(-8,-142,4),q(-20,-172,5),q(-4,-206,5),q(14,-238,3.4),q(6,-278,2.6),q(-16,-312,2.2)],pace:[25,31,55],wake:[`第一阵风，从花里醒了过来。`,`风柱会一直留在这里，走进去，就能被它托上高空。`]},{id:`shore`,place:`白沙湾`,icon:`shell`,title:`踏浪`,kind:`race`,how:`风门半浸在水里，贴着海面绕过去`,bell:q(12,-248,0),start:q(12,-296,1),r:5.2,knots:[q(-6,-326,.9),q(-34,-344,.9),q(-60,-330,.9),q(-88,-346,.9),q(-112,-378,.9),q(-96,-412,.9),q(-62,-424,.9),q(-34,-402,.9),q(-8,-376,.9),q(18,-352,.9),q(14,-316,.9)],pace:[22,27,50],wake:[`潮水记起了自己的节拍。`,`从前，出海的人听着这串铃声，就知道该回家了。`]},{id:`palms`,place:`椰岛`,icon:`palm`,title:`落羽`,kind:`land`,how:`按顺序落在每一圈光里，落稳了再起飞`,bell:q(121,-441,0),start:q(121,-424,5),r:5.5,knots:[q(182,-466,0),q(299,-359,0),q(330,-362,0),q(121,-432,0)],pace:[42,52,95],wake:[`椰叶一片接一片，响成了一场小雨。`,`落得轻，风才肯在你肩上停一停。`]},{id:`isle`,place:`远屿`,icon:`isle`,title:`归帆`,kind:`race`,how:`从海面冲上云边，再俯冲回来`,bell:q(278,-689,0),start:q(262,-672,4),r:6.5,knots:[q(232,-640,3),q(190,-606,2),q(140,-590,1.6),f3(88,-600,22),f3(44,-626,48),f3(6,-664,66),f3(-14,-712,60),f3(6,-756,34),q(54,-776,3),q(112,-766,1.6),q(172,-742,1.6),q(226,-712,3)],pace:[27,34,64],wake:[`最远的那座岛，也听见了。`,`天和海中间那条线，原来是风走过的路。`]},{id:`falls`,place:`飞瀑`,icon:`lake`,title:`逐光`,kind:`chase`,how:`跟紧那只白鸟，靠得越近，光聚得越快`,bell:q(427,303,0),start:q(414,296,4),r:15,knots:[q(396,286,4),q(360,270,2.4),q(316,262,1.6),q(268,272,1.6),q(232,300,2),q(246,334,1.8),q(292,344,1.6),q(344,338,1.6),q(388,344,5),q(424,330,8)],pace:[23.5,30,62],wake:[`水雾里亮起一道很细的光。`,`白鸟绕着你飞了三圈，像是认出了谁。`]},{id:`lake`,place:`镜湖`,icon:`lake`,title:`拾星`,kind:`gather`,how:`收齐湖上的光点，先去哪一颗由你决定`,bell:q(194,289,0),start:q(212,292,3),r:4.4,knots:[q(236,280,1.6),q(258,262,1.6),q(284,252,5),q(312,250,1.6),q(340,264,1.6),q(362,288,5),q(356,316,1.6),q(330,336,1.6),q(302,346,5),q(272,338,1.6),q(248,318,1.6),q(282,300,9),q(318,304,9),q(300,278,14)],pace:[30,38,75],wake:[`湖面起了一圈涟漪，又慢慢合上。`,`山顶的云低下头，看见了自己。`]},{id:`peak`,place:`雪峰`,icon:`peak`,title:`下山风`,kind:`race`,how:`从峰顶一路俯冲到湖边，俯冲不费风息`,bell:q(-272,586,0),start:q(-262,574,4),r:7,knots:[q(-226,550,8),q(-186,526,8),q(-146,498,8),q(-100,478,9),q(-50,456,9),q(0,432,9),q(48,404,9),q(92,372,8),q(134,344,7),q(178,322,6),q(222,308,3),q(270,300,2)],pace:[38,47,90],wake:[`雪线上的风，终于往下走了。`,`再往上，还有最后一座风铃，挂在云的上面。`]},{id:`sky`,place:`云上`,icon:`cloud`,title:`大风`,kind:`race`,how:`最后一座风铃。穿过云海，把风还给这片原野`,bell:f3(70,96,292),start:f3(70,70,296),r:7.5,knots:[f3(66,20,300),f3(30,-34,304),f3(-30,-56,292),f3(-90,-36,274),f3(-124,18,258),f3(-112,78,262),f3(-64,118,284),f3(-4,124,306),f3(52,92,318),f3(110,50,306),f3(150,-8,280),f3(130,-70,262),f3(74,-96,274),f3(24,-60,296),f3(40,10,306),f3(66,60,300)],pace:[46,57,110],wake:[`八座风铃，响成了同一阵风。`,`草伏下去，又站起来。这一次，它们记得你。`]}],_3=g3.length-1,v3=e=>g3.find(t=>t.id===e),y3=[{n:8,knots:[q(1,22,1.5),q(3,8,1.5),q(6,-4,1.5)]},{n:10,knots:[q(-24,6,1.6),q(-52,-8,1.6),q(-74,-36,1.6),q(-70,-70,1.6)]},{n:10,knots:[q(40,-20,1.6),q(66,-44,1.6),q(78,-80,1.8),q(62,-112,2)]},{n:9,knots:[q(0,-150,2.4),q(6,-184,2.4),q(0,-222,2.4),q(-6,-262,1.4)]},{n:12,knots:[q(24,-292,1),q(48,-322,1),q(66,-360,1),q(92,-398,1),q(108,-420,1.6)]},{n:10,knots:[q(-40,-300,1),q(-84,-318,1),q(-132,-330,1),q(-176,-320,1)]},{n:14,knots:[q(138,-462,1.6),q(166,-510,1),q(196,-560,1),q(226,-610,1),q(258,-662,1.6)]},{n:8,knots:[q(300,-350,1.6),q(330,-336,1.6),q(362,-346,1.6)]},{n:10,knots:[q(-200,-536,1.6),q(-160,-560,1),q(-112,-574,1),q(-64,-560,1)]},{n:10,knots:[q(96,40,1.6),q(130,76,1.6),q(150,122,1.8),q(160,170,2)]},{n:9,knots:[q(200,240,3),q(226,262,1),q(262,286,1),q(300,306,1)]},{n:9,knots:[q(330,318,1),q(372,316,1.4),q(404,312,3),q(438,310,9)]},{n:10,knots:[q(-150,60,1.8),q(-186,110,2),q(-190,168,2.2),q(-160,220,2.4)]},{n:13,knots:[q(-96,320,3),q(-122,384,3),q(-150,450,3),q(-186,520,3)]},{n:9,knots:[f3(40,160,200),f3(70,130,236),f3(100,90,262),f3(80,50,282)]},{n:10,knots:[q(-250,0,1.8),q(-290,-50,1.8),q(-300,-110,1.8),q(-262,-160,2)]},{n:10,knots:[q(230,-60,1.8),q(280,-90,1.8),q(330,-80,1.8),q(380,-110,1.8)]}],b3=y3.reduce((e,t)=>e+t.n,0),x3=[{need:10,name:`疾风`,note:`翻滚时向前冲出一段`},{need:30,name:`深息`,note:`风息多出三成`},{need:55,name:`草语`,note:`贴着草和水面，风息回得更快`},{need:85,name:`引风`,note:`风种会从更远的地方飞来`},{need:120,name:`长风`,note:`风息再多三成`}],S3=[{id:`finch`,name:`草雀`,note:`低低地飞过草丛，它们会一下子全部惊起`,hint:`白天，低飞穿过草丛`,icon:`bird`},{id:`guide`,name:`白鸟`,note:`它们喜欢和飞得平稳的人同行`,hint:`白天，平稳地飞上一会儿`,icon:`bird`},{id:`gull`,name:`海鸥`,note:`总在海湾上空兜着圈子`,hint:`海湾上空`,icon:`bird`},{id:`hare`,name:`野兔`,note:`先看见的永远是耳朵`,hint:`草地上慢慢走`,icon:`hare`},{id:`squirrel`,name:`松鼠`,note:`抱着一颗果子，想了很久藏在哪里`,hint:`老林子里，慢慢走近大树`,icon:`squirrel`},{id:`butterfly`,name:`蝴蝶`,note:`它停下来的时候，也像一朵花`,hint:`白天的花海里`,icon:`butterfly`},{id:`bee`,name:`蜜蜂`,note:`满腿都是金色的花粉`,hint:`蹲进花丛里仔细看`,icon:`bee`},{id:`dragonfly`,name:`蜻蜓`,note:`停在半空，又忽然换了个方向`,hint:`镜湖和溪边的草尖上`,icon:`dragonfly`},{id:`fish`,name:`小鱼群`,note:`影子落下来，它们就散开`,hint:`浅海，低低地看水里`,icon:`fish`},{id:`glow`,name:`萤火虫`,note:`只在天黑以后点灯`,hint:`夜里的草地`,icon:`gem`},{id:`falls`,name:`镜湖飞瀑`,note:`水从山顶落下来，散成雾`,hint:`镜湖东岸`,icon:`lake`},{id:`snow`,name:`雪峰`,note:`云从它的腰间走过`,hint:`北面的高山`,icon:`peak`},{id:`palms`,name:`椰影`,note:`一排弯着腰的老朋友`,hint:`椰岛`,icon:`palm`},{id:`rain`,name:`过山雨`,note:`一阵雨独自走过湖面`,hint:`在镜湖边等一阵雨`,icon:`cloud`},{id:`rainbow`,name:`虹`,note:`雨刚刚离开的地方`,hint:`镜湖的雨停之后`,icon:`cloud`},{id:`dawn`,name:`晨雾`,note:`天亮之前，山谷是满的`,hint:`清晨的低处`,icon:`sun`},{id:`dusk`,name:`落日`,note:`每天一次，从不重样`,hint:`黄昏，朝太阳看`,icon:`sun`},{id:`stars`,name:`星河`,note:`风停下来的夜里，看得最清楚`,hint:`深夜，抬头`,icon:`moon`},{id:`clouds`,name:`云海`,note:`在上面看，它是一片雪原`,hint:`飞到云的上面`,icon:`cloud`},{id:`coral`,name:`珊瑚园`,note:`海底也有春天`,hint:`到珊瑚湾潜下去`,icon:`fish`},{id:`cave`,name:`地下的光`,note:`一束光从洞顶落下来，正好落在水边`,hint:`走进回声洞深处`,icon:`cave`},{id:`springs`,name:`热泉`,note:`一层一层的水，颜色都不一样`,hint:`花海北面的山坳`,icon:`spring`},{id:`cabin`,name:`林中小屋`,note:`烟囱里总有一缕烟`,hint:`西边的老林子`,icon:`home`},{id:`beacon`,name:`灯塔`,note:`夜里它替星星看着海`,hint:`东边的海崖`,icon:`star`},{id:`hearth`,name:`自己的火`,note:`坐下来，火就懂得陪人`,hint:`在草地上坐下，生一堆火`,icon:`fire`},{id:`storm`,name:`骤雨`,note:`整片原野都在响`,hint:`把天气调到暴雨`,icon:`cloud`},{id:`flakes`,name:`初雪`,note:`草尖上也落了一点`,hint:`把天气调到飘雪`,icon:`snow`},{id:`behind`,name:`山后云海`,note:`翻过雪峰，云在脚下铺开`,hint:`雪山的背面`,icon:`cloud`},{id:`column`,name:`风柱`,note:`风铃醒来以后，风就有了形状`,hint:`任意一座醒来的风铃`,icon:`wind`}],C3=[{id:`sky`,name:`天青`,how:`最初的一条`,main:[.095,.225,.395],edge:[.17,.32,.47],band:[.6,.53,.42],css:`#5a86ad`,open:()=>!0},{id:`rose`,name:`花信`,how:`唤醒 2 座风铃`,main:[.42,.11,.17],edge:[.55,.24,.28],band:[.72,.58,.5],css:`#b9637a`,open:e=>e.bells>=2},{id:`sand`,name:`白沙`,how:`唤醒 4 座风铃`,main:[.5,.4,.25],edge:[.62,.53,.38],band:[.12,.3,.36],css:`#c9b48d`,open:e=>e.bells>=4},{id:`moss`,name:`苔原`,how:`记下 8 种见闻`,main:[.07,.17,.075],edge:[.15,.27,.12],band:[.6,.52,.3],css:`#4f7651`,open:e=>e.sights>=8},{id:`moon`,name:`月白`,how:`得到 5 枚银牌或金牌`,main:[.5,.56,.62],edge:[.66,.7,.74],band:[.16,.22,.4],css:`#bcc7d2`,open:e=>e.silver>=5},{id:`ember`,name:`晚霞`,how:`把风还给原野`,main:[.55,.13,.045],edge:[.66,.27,.08],band:[.76,.56,.22],css:`#cc6a3c`,open:e=>e.ended},{id:`night`,name:`星夜`,how:`得到 8 枚金牌`,main:[.018,.024,.085],edge:[.06,.08,.2],band:[.78,.68,.36],css:`#2a2f5c`,open:e=>e.gold>=8},{id:`gold`,name:`流金`,how:`集齐全部风种`,main:[.56,.34,.07],edge:[.7,.48,.15],band:[.72,.66,.56],css:`#d3a545`,open:e=>e.seeds>=b3}],w3=[{id:`sky`,name:`晴空`,css:`#6b9cc0`,css2:`#dccfb4`,coat:null,shirt:null},{id:`peach`,name:`桃李`,css:`#b0626b`,css2:`#e2cfc4`,coat:[.4,.125,.15],shirt:[.7,.58,.52]},{id:`wheat`,name:`麦野`,css:`#a97f3c`,css2:`#e0d2ad`,coat:[.36,.205,.05],shirt:[.68,.59,.4]},{id:`pine`,name:`松影`,css:`#4a6b4e`,css2:`#cfceb2`,coat:[.065,.15,.08],shirt:[.56,.56,.42]},{id:`apricot`,name:`山杏`,css:`#b8683c`,css2:`#d8bd95`,coat:[.42,.14,.05],shirt:[.62,.48,.3]},{id:`voyage`,name:`夜航`,css:`#31385f`,css2:`#8f97ab`,coat:[.035,.045,.125],shirt:[.27,.31,.41]},{id:`ridge`,name:`雪岭`,css:`#a9b9c4`,css2:`#eceef0`,coat:[.38,.47,.54],shirt:[.78,.8,.82]}],T3=[{id:`ebony`,name:`乌木`,css:`#3a2620`,coat:null},{id:`chestnut`,name:`栗色`,css:`#6f3f26`,coat:[.105,.04,.017]},{id:`flax`,name:`亚麻`,css:`#b08f5d`,coat:[.3,.185,.085]},{id:`wine`,name:`绛红`,css:`#6b2329`,coat:[.115,.018,.02]},{id:`silver`,name:`银霜`,css:`#b9bcc4`,coat:[.34,.35,.385]}],E3=[`风停了很久了。`,`草记得风的样子，只是等不到它。`,`去把沉睡的风铃唤醒吧。`],e6=[`风从云上下来，走过雪峰和镜湖，`,`走过花海，走到海的尽头。`,`你听，它们都在响。`,`旷野之境`],t6={rise:`M25.01 36.28L24.85 36.35L24.67 36.32L24.52 36.21L24.45 36.05L24.81 33.93L25.31 32.15L25.9 30.52L26.55 29.03L27.26 27.67L28.03 26.45L28.84 25.35L29.69 24.37L30.58 23.52L31.49 22.78L32.42 22.16L33.37 21.65L34.32 21.25L35.26 20.95L36.2 20.74L37.12 20.63L38.01 20.6L39.72 20.76L40.52 20.93L42.03 21.41L42.72 21.7L44 22.4L44.65 22.87L44.7 22.96L44.63 23.15L44.54 23.2L42.37 23.04L40.99 23L39.61 23.07L38.93 23.16L37.59 23.46L36.27 23.94L34.95 24.62L34.28 25.06L32.89 26.14L32.17 26.81L30.64 28.44L29.84 29.41L28.12 31.71L25.12 36.13ZM25.04 37.86L24.88 37.94L24.7 37.93L24.54 37.84L24.46 37.68L24.67 35.6L25.03 33.89L25.46 32.34L25.95 30.94L26.51 29.7L27.11 28.59L27.75 27.62L28.43 26.78L29.14 26.06L29.89 25.47L30.65 25L31.43 24.64L32.21 24.4L32.99 24.27L33.75 24.23L34.48 24.28L35.18 24.4L36.48 24.82L37.09 25.09L38.2 25.72L39.66 26.77L40.17 27.21L40.18 27.41L40.01 27.52L36.54 26.71L34.9 26.53L33.89 26.61L33.41 26.72L32.48 27.08L32.01 27.35L31.03 28.13L30.5 28.66L29.38 30.06L28.78 30.96L27.48 33.19L25.13 37.7ZM25.06 39.43L24.91 39.53L24.73 39.54L24.57 39.46L24.47 39.31L24.46 39.13L24.52 37.28L24.71 35.62L24.97 34.14L25.28 32.83L25.64 31.68L26.04 30.68L26.48 29.83L26.95 29.1L27.46 28.49L28 28.01L28.59 27.64L29.2 27.41L29.81 27.3L30.41 27.32L30.97 27.43L31.49 27.63L32.42 28.18L33.22 28.87L33.93 29.61L35.12 31L35.2 31.18L35.16 31.28L34.98 31.36L34.48 31.16L32 29.74L30.88 29.29L30.57 29.24L30.05 29.26L29.59 29.46L29.34 29.66L28.73 30.37L28.39 30.92L27.63 32.46L26.78 34.64L25.14 39.27ZM23.55 36.05L23.48 36.21L23.33 36.32L23.15 36.35L22.99 36.28L19 30.5L18.16 29.41L16.58 27.57L15.11 26.14L14.41 25.56L13.05 24.62L12.39 24.25L11.07 23.68L10.41 23.46L9.07 23.16L8.39 23.07L7.01 23L5.63 23.04L3.46 23.2L3.31 23.07L3.35 22.87L4 22.4L5.28 21.7L5.97 21.41L7.48 20.93L9.12 20.65L9.99 20.6L10.88 20.63L11.8 20.74L12.74 20.95L13.68 21.25L14.63 21.65L15.58 22.16L16.51 22.78L17.42 23.52L18.31 24.37L19.16 25.35L19.97 26.45L20.74 27.67L21.45 29.03L22.1 30.52L22.69 32.15L23.19 33.93L23.52 35.87ZM23.54 37.68L23.46 37.84L23.3 37.93L23.12 37.94L22.96 37.86L20.52 33.19L19.22 30.96L18.62 30.06L17.5 28.66L16.97 28.13L15.99 27.35L15.52 27.08L14.59 26.72L14.11 26.61L13.1 26.53L11.46 26.71L7.99 27.52L7.89 27.49L7.8 27.31L7.83 27.21L8.8 26.41L10.34 25.4L11.52 24.82L12.82 24.4L13.52 24.28L14.25 24.23L15.01 24.27L15.79 24.4L16.57 24.64L17.35 25L18.11 25.47L18.86 26.06L19.57 26.78L20.25 27.62L20.89 28.59L21.49 29.7L22.05 30.94L22.54 32.34L22.97 33.89L23.33 35.6L23.53 37.5ZM23.53 39.31L23.43 39.46L23.27 39.54L23.09 39.53L22.94 39.43L21.22 34.64L20.37 32.46L19.98 31.61L19.27 30.37L18.95 29.96L18.41 29.46L18.18 29.34L17.71 29.23L17.12 29.29L16.77 29.4L15.6 29.96L13.52 31.16L13.02 31.36L12.92 31.34L12.8 31.18L12.82 31.08L13.44 30.33L14.78 28.87L15.58 28.18L16.51 27.63L17.03 27.43L17.59 27.32L18.19 27.3L18.8 27.41L19.41 27.64L20 28.01L20.54 28.49L21.05 29.1L21.52 29.83L21.96 30.68L22.36 31.68L22.72 32.83L23.03 34.14L23.29 35.62L23.48 37.28L23.54 39.13ZM15.56 14.29L15.4 14.28L15.28 14.2L15.21 14.06L15.22 13.9L15.85 12.97L16.45 12.22L17.72 10.81L19.09 9.5L20.54 8.29L22.05 7.14L23.64 6.09L23.89 5.96L24.18 5.98L24.41 6.14L24.54 6.39L24.52 6.68L23.76 7.65L22.46 9.04L20.41 11L18.94 12.19L17.38 13.28L16.56 13.78L15.7 14.22ZM23.48 6.68L23.46 6.39L23.59 6.14L23.82 5.98L24.11 5.96L25.17 6.6L27.46 8.29L28.91 9.5L30.28 10.81L31.55 12.22L32.15 12.97L32.78 13.9L32.79 14.06L32.72 14.2L32.6 14.28L32.44 14.29L31.44 13.78L30.62 13.28L29.06 12.19L27.59 11L26.2 9.71L24.88 8.36L23.64 6.91Z`,land:`M25.02 26.27L24.86 26.35L24.68 26.33L24.53 26.22L24.45 26.06L24.8 23.78L25.32 21.98L25.95 20.44L26.69 19.15L27.53 18.08L28.49 17.24L29.54 16.63L30.68 16.29L31.83 16.2L32.95 16.35L34.01 16.69L35.01 17.17L35.95 17.76L36.84 18.45L37.68 19.21L38.48 20.03L39.95 21.77L43.05 25.98L44.68 27.9L44.67 28.1L44.49 28.2L43.64 27.95L42.85 27.57L42.04 27.08L41.22 26.51L39.54 25.19L36.23 22.37L34.7 21.14L33.31 20.22L32.69 19.91L32.13 19.71L31.64 19.6L31.18 19.59L30.71 19.66L30.19 19.87L29.57 20.26L28.86 20.88L28.06 21.76L27.2 22.92L25.13 26.12ZM25.05 27.85L24.89 27.94L24.71 27.94L24.55 27.85L24.46 27.69L24.66 25.44L25.03 23.65L25.48 22.11L26.01 20.79L26.61 19.69L27.3 18.79L28.07 18.08L28.94 17.57L29.88 17.3L30.83 17.27L31.73 17.44L32.56 17.77L33.33 18.22L34.04 18.77L34.71 19.38L35.34 20.05L36.5 21.5L39.34 25.73L40.18 26.84L40.16 27.04L39.97 27.12L39.28 26.82L38.03 25.96L36.73 24.85L33.53 21.85L32.36 20.9L31.35 20.29L30.93 20.12L30.29 20.05L29.99 20.12L29.63 20.29L29.19 20.63L28.68 21.17L28.1 21.95L27.46 22.99L26.77 24.28L25.14 27.69ZM25.07 29.42L24.92 29.53L24.74 29.54L24.58 29.47L24.47 29.32L24.52 27.09L24.71 25.3L24.97 23.75L25.29 22.42L25.66 21.3L26.08 20.36L26.55 19.59L27.09 18.97L27.73 18.51L28.45 18.25L29.2 18.23L29.89 18.41L30.49 18.73L31.02 19.13L31.49 19.61L32.34 20.71L33.09 21.94L35.2 25.92L35.19 26.02L35.04 26.16L34.94 26.15L34.42 25.8L33.1 24.47L30.45 21.42L29.69 20.74L29.37 20.53L29.13 20.42L28.88 20.4L28.59 20.58L28.32 20.89L27.98 21.4L27.21 23.07L26.3 25.66L25.14 29.26ZM23.55 26.06L23.47 26.22L23.32 26.33L23.14 26.35L22.98 26.27L20.8 22.92L19.94 21.76L19.14 20.88L18.43 20.26L17.81 19.87L17.29 19.66L16.82 19.59L16.36 19.6L15.87 19.71L15.31 19.91L14.69 20.22L13.3 21.14L11.77 22.37L8.46 25.19L6.78 26.51L5.96 27.08L5.15 27.57L4.36 27.95L3.51 28.2L3.33 28.1L3.3 28.01L3.32 27.9L4.95 25.98L8.05 21.77L9.52 20.03L10.32 19.21L11.16 18.45L12.05 17.76L12.99 17.17L13.99 16.69L15.05 16.35L16.17 16.2L17.32 16.29L18.46 16.63L19.51 17.24L20.47 18.08L21.31 19.15L22.05 20.44L22.68 21.98L23.2 23.78L23.53 25.88ZM23.54 27.69L23.45 27.85L23.29 27.94L23.11 27.94L22.95 27.85L21.23 24.28L20.54 22.99L19.9 21.95L19.32 21.17L18.81 20.63L18.37 20.29L18.01 20.12L17.71 20.05L17.07 20.12L16.65 20.29L15.64 20.9L14.47 21.85L11.27 24.85L9.97 25.96L8.72 26.82L8.03 27.12L7.92 27.1L7.8 26.95L7.82 26.84L8.66 25.73L11.5 21.5L12.66 20.05L13.29 19.38L13.96 18.77L14.67 18.22L15.44 17.77L16.27 17.44L17.17 17.27L18.12 17.3L19.06 17.57L19.93 18.08L20.7 18.79L21.39 19.69L21.99 20.79L22.52 22.11L22.97 23.65L23.34 25.44L23.54 27.51ZM23.53 29.32L23.42 29.47L23.26 29.54L23.08 29.53L22.93 29.42L21.23 24.24L20.79 23.07L20.02 21.4L19.68 20.89L19.41 20.58L19.12 20.4L18.87 20.42L18.63 20.53L18.31 20.74L17.55 21.42L14.9 24.47L13.58 25.8L13.06 26.15L12.86 26.11L12.8 25.92L15.28 21.32L16.07 20.14L16.51 19.61L16.98 19.13L17.51 18.73L18.11 18.41L18.8 18.23L19.55 18.25L20.27 18.51L20.91 18.97L21.45 19.59L21.92 20.36L22.34 21.3L22.71 22.42L23.03 23.75L23.29 25.3L23.48 27.09L23.54 29.14ZM24 20L24.47 22.77L24.64 24.63L24.69 26.5L24.64 28.37L24.47 30.23L24 33L23.53 30.23L23.36 28.37L23.31 26.5L23.36 24.63L23.53 22.77L24 20ZM8.88 42.72L8.75 42.5L8.88 42.28L11.5 42.01L16.5 41.72L21.5 41.57L26.5 41.57L31.5 41.72L36.5 42.01L39.13 42.28L39.25 42.5L39.13 42.72L36.5 42.99L31.5 43.28L26.5 43.43L21.5 43.43L16.5 43.28L11.5 42.99L9 42.75Z`,undo:`M14.97 12.5L15.22 12.55L15.42 12.72L15.5 12.97L15.45 13.22L14.74 14.05L14.21 14.59L13.23 15.47L12.36 16.14L9.53 18.04L8.31 19.13L7.95 19.2L7.61 19.08L7.37 18.81L7.3 18.45L7.49 17.91L7.82 17.22L8.16 16.73L8.6 16.22L9.19 15.66L9.98 15.01L11.53 13.98L13.23 13.12L14.72 12.58ZM7.41 18.88L7.3 18.53L7.38 18.18L7.62 17.91L7.97 17.8L8.71 17.98L9.81 18.43L11.17 19.17L12.13 19.83L13.34 20.84L13.92 21.41L14.75 22.37L15.54 23.45L16.05 24.26L16.39 24.9L16.39 25.1L16.28 25.28L16.1 25.39L15.9 25.39L14.85 24.8L13.04 23.53L9.65 20.69L7.68 19.12ZM8.29 19.27L7.98 19.07L7.82 18.75L7.83 18.39L8.03 18.08L8.35 17.92L10.13 17.41L13.72 16.63L17.28 16.08L20.77 15.79L24.13 15.75L25.76 15.82L27.33 15.97L28.86 16.19L30.33 16.48L31.73 16.85L33.07 17.29L34.33 17.82L35.52 18.43L36.61 19.13L37.61 19.93L38.51 20.82L39.28 21.81L39.92 22.9L40.41 24.08L40.74 25.34L40.91 26.67L40.91 28.06L40.78 29.22L40.54 30.29L40.2 31.3L39.77 32.24L39.25 33.11L38.64 33.91L37.97 34.63L37.22 35.27L36.42 35.84L35.58 36.35L34.68 36.79L33.75 37.16L31.79 37.74L29.72 38.1L27.59 38.27L25.41 38.26L24.31 38.2L22.13 37.96L19.99 37.57L18.81 37.23L18.72 37.11L18.7 36.95L18.77 36.81L18.89 36.72L19.05 36.7L22.22 36.83L24.34 36.8L26.42 36.65L28.43 36.38L30.33 35.96L32.09 35.4L33.66 34.69L35.03 33.83L36.15 32.83L36.62 32.27L37.02 31.67L37.37 31.03L37.65 30.34L37.87 29.6L38.02 28.8L38.09 27.94L38.06 26.87L37.92 25.9L37.67 25.01L37.33 24.2L36.88 23.44L36.33 22.74L35.68 22.08L34.93 21.47L34.07 20.91L33.11 20.4L32.05 19.93L30.91 19.52L29.67 19.17L28.36 18.87L25.52 18.42L22.44 18.2L20.82 18.17L17.47 18.25L14 18.54L8.65 19.28Z`,wind:`M5.85 18.2L5.75 17.96L5.91 17.77L6.04 17.75L10.91 17.81L14.69 17.77L18.43 17.6L20.83 17.41L23.12 17.13L25.23 16.76L27.14 16.29L28.8 15.71L29.52 15.38L30.71 14.65L31.18 14.25L31.86 13.43L32.08 12.7L32.14 12.01L32.03 11.43L31.79 10.91L31.42 10.47L31.19 10.28L30.65 9.97L30.05 9.78L29.72 9.74L29.06 9.76L28.4 9.94L27.75 10.3L27.13 10.88L26.35 11.99L26.05 12.1L25.75 12.04L25.51 11.85L25.4 11.55L25.66 10.64L25.95 10.07L26.3 9.56L26.7 9.11L27.15 8.73L27.62 8.41L28.13 8.16L28.65 7.98L29.74 7.81L30.82 7.9L31.86 8.22L32.8 8.78L33.23 9.15L33.61 9.57L33.94 10.04L34.21 10.57L34.41 11.15L34.53 11.76L34.58 12.41L34.53 13.08L34.4 13.77L34.14 14.57L33.64 15.39L33.06 16.1L32.38 16.73L31.62 17.3L30.8 17.8L29.9 18.24L28.95 18.63L26.89 19.26L24.64 19.7L22.26 19.97L21.02 20.04L18.49 20.07L15.91 19.95L12.05 19.53L8.31 18.86L5.96 18.25ZM8.85 25.2L8.75 24.97L8.8 24.85L9.03 24.75L20.75 24.67L25.38 24.51L28.35 24.34L32.47 23.94L34.89 23.55L35.98 23.31L37.84 22.73L38.6 22.41L39.23 22.06L39.73 21.7L40.1 21.34L40.35 20.98L40.56 20.05L40.5 19.29L40.23 18.74L39.96 18.46L39.62 18.25L39.04 18.11L38.43 18.19L37.82 18.55L37.43 18.99L36.91 19.94L36.63 20.08L36.32 20.07L36.06 19.91L35.92 19.63L36.01 18.83L36.18 18.35L36.66 17.52L37.32 16.88L37.7 16.64L38.52 16.33L39.39 16.24L40.25 16.37L40.67 16.52L41.45 16.98L41.8 17.28L42.4 18.05L42.62 18.5L42.9 19.52L42.95 20.08L42.85 21.27L42.65 22.02L42.18 22.88L41.55 23.63L40.79 24.29L39.93 24.86L38.96 25.35L37.9 25.79L36.76 26.16L34.26 26.77L31.49 27.18L28.53 27.41L26.99 27.46L23.85 27.43L20.67 27.24L15.99 26.7L11.6 25.92L10.25 25.61L8.97 25.25ZM7.85 32.2L7.75 31.97L7.9 31.77L9.09 31.7L14.48 31.64L18.78 31.73L21.85 31.97L23.78 32.25L25.59 32.65L27.26 33.17L28.75 33.84L29.42 34.25L30.04 34.71L30.6 35.23L31.08 35.82L31.5 36.51L31.7 37.18L31.8 37.73L31.82 38.27L31.67 39.27L31.5 39.72L31.01 40.51L30.36 41.11L29.62 41.52L28.81 41.75L27.99 41.79L27.18 41.65L26.79 41.51L26.07 41.07L25.76 40.77L25.26 40.04L25.08 39.62L24.96 38.9L25.08 38.64L25.32 38.48L25.6 38.46L25.86 38.58L26.36 39.4L26.72 39.77L27.12 40L27.56 40.12L28 40.13L28.45 40.04L28.85 39.87L29.34 39.47L29.62 38.95L29.7 38.54L29.66 38.03L29.5 37.49L28.96 36.86L28.58 36.55L27.63 35.98L27.05 35.72L25.72 35.26L23.33 34.71L20.57 34.26L12.2 33.11L10.06 32.73L7.97 32.25Z`,roll:`M4.8 33.15L4.77 32.9L4.97 32.75L5.1 32.77L7.79 33.61L9.17 33.96L12 34.49L13.43 34.67L16.3 34.84L19.12 34.75L20.49 34.61L21.83 34.39L23.13 34.11L24.38 33.76L25.57 33.33L26.7 32.84L27.76 32.27L28.75 31.63L29.65 30.93L30.47 30.15L31.2 29.29L31.84 28.37L32.39 27.35L32.85 26.25L33.2 25.06L33.44 23.8L33.46 22.78L33.38 21.79L33.21 20.88L32.96 20.05L32.63 19.29L32.23 18.6L31.77 17.97L31.25 17.41L30.68 16.91L30.07 16.48L29.42 16.12L28.73 15.82L28.02 15.59L27.29 15.44L26.56 15.36L25.82 15.35L25.1 15.41L24.39 15.55L23.7 15.77L23.04 16.06L22.41 16.43L21.82 16.87L21.27 17.4L20.77 18.02L20.32 18.74L19.94 19.53L19.69 20.36L19.53 21.19L19.47 21.98L19.49 22.72L19.61 23.43L19.81 24.1L20.09 24.73L20.46 25.34L20.92 25.91L21.48 26.46L22.12 26.96L22.87 27.43L23.71 27.84L24.65 28.21L25.69 28.51L26.82 28.75L28.05 28.92L29.36 29.02L30.76 29.04L32.25 28.97L33.82 28.82L35.47 28.58L37.2 28.24L39.01 27.81L42.87 26.67L43.05 26.65L43.22 26.73L43.33 26.87L43.35 27.05L43.27 27.22L43.13 27.33L41.24 28.22L39.38 28.97L37.57 29.6L35.81 30.11L34.1 30.51L32.46 30.81L30.87 31.01L29.35 31.1L27.9 31.1L26.51 31L25.2 30.81L23.95 30.53L22.79 30.16L21.7 29.7L20.7 29.15L19.79 28.51L18.97 27.79L18.26 26.99L17.66 26.11L17.18 25.16L16.82 24.15L16.6 23.09L16.51 21.98L16.56 20.85L16.74 19.69L17.06 18.47L17.58 17.29L18.2 16.25L18.91 15.31L19.72 14.49L20.6 13.79L21.54 13.21L22.53 12.75L23.55 12.41L24.61 12.19L25.67 12.08L26.74 12.08L27.81 12.19L28.86 12.41L29.88 12.73L30.88 13.16L31.83 13.69L32.72 14.32L33.56 15.06L34.32 15.9L34.99 16.83L35.56 17.85L36.02 18.96L36.36 20.15L36.57 21.42L36.64 22.75L36.56 24.2L36.21 25.83L35.72 27.32L35.09 28.71L34.33 29.97L33.46 31.13L32.49 32.17L31.42 33.09L30.26 33.9L29.04 34.6L27.76 35.2L26.42 35.69L25.04 36.09L23.62 36.39L22.17 36.6L20.69 36.73L19.2 36.78L17.7 36.74L16.19 36.63L14.69 36.44L13.2 36.19L11.73 35.86L10.28 35.46L8.86 35L7.49 34.48L6.16 33.9L4.9 33.23ZM37.22 22.61L37.2 22.46L37.27 22.31L37.39 22.22L37.54 22.2L38.74 22.63L39.88 23.2L40.82 23.83L41.63 24.49L42.52 25.37L43.15 26.14L43.58 26.84L43.58 27.15L43.43 27.42L43.16 27.58L42.85 27.58L42.36 27.31L40.41 26.01L39.18 25.05L38.13 23.95L37.5 23.09L37.31 22.73ZM42.78 26.44L43.09 26.41L43.37 26.53L43.56 26.78L43.59 27.09L43.32 27.71L42.51 29.14L41.49 30.72L40.48 32.02L39.38 33.24L39.24 33.3L39.09 33.28L38.96 33.18L38.9 33.04L38.91 32.61L39.11 31.33L39.56 30.12L40.11 29.19L40.82 28.27L41.71 27.33L42.53 26.63Z`,aim:`M24 4L24.34 5.13L24.87 7.41L25.18 9.7L25.29 12L25.18 14.3L24.87 16.59L24.34 18.87L24 20L23.66 18.87L23.13 16.59L22.82 14.3L22.71 12L22.82 9.7L23.13 7.41L23.66 5.13L24 4ZM24 28L24.34 29.13L24.87 31.41L25.18 33.7L25.29 36L25.18 38.3L24.87 40.59L24.34 42.87L24 44L23.66 42.87L23.13 40.59L22.82 38.3L22.71 36L22.82 33.7L23.13 31.41L23.66 29.13L24 28ZM4 24L5.13 23.66L7.41 23.13L9.7 22.82L12 22.71L14.3 22.82L16.59 23.13L18.87 23.66L20 24L18.87 24.34L16.59 24.87L14.3 25.18L12 25.29L9.7 25.18L7.41 24.87L5.13 24.34L4 24ZM28 24L29.13 23.66L31.41 23.13L33.7 22.82L36 22.71L38.3 22.82L40.59 23.13L42.87 23.66L44 24L42.87 24.34L40.59 24.87L38.3 25.18L36 25.29L33.7 25.18L31.41 24.87L29.13 24.34L28 24ZM35.59 28.08L35.84 28.04L35.99 28.24L35.8 29.5L35.44 30.6L34.93 31.65L34.28 32.63L33.51 33.51L32.63 34.28L31.65 34.93L30.6 35.44L29.5 35.8L28.24 35.99L28.04 35.84L28.03 35.71L28.08 35.59L30.69 33.55L32.17 32.17L33.55 30.69L35.52 28.18ZM19.92 35.59L19.96 35.84L19.76 35.99L18.5 35.8L17.4 35.44L16.35 34.93L15.37 34.28L14.49 33.51L13.72 32.63L13.07 31.65L12.56 30.6L12.2 29.5L12.01 28.24L12.06 28.12L12.29 28.03L12.41 28.08L14.45 30.69L15.83 32.17L17.31 33.55L19.82 35.52ZM12.41 19.92L12.16 19.96L12.01 19.76L12.2 18.5L12.56 17.4L13.07 16.35L13.72 15.37L14.49 14.49L15.37 13.72L16.35 13.07L17.4 12.56L18.5 12.2L19.76 12.01L19.88 12.06L19.97 12.29L19.92 12.41L17.31 14.45L15.83 15.83L14.45 17.31L12.48 19.82ZM28.08 12.41L28.04 12.16L28.24 12.01L29.5 12.2L30.6 12.56L31.65 13.07L32.63 13.72L33.51 14.49L34.28 15.37L34.93 16.35L35.44 17.4L35.8 18.5L35.99 19.76L35.84 19.96L35.71 19.97L35.59 19.92L33.55 17.31L32.17 15.83L30.69 14.45L28.18 12.48Z`,photo:`M42.35 24L42.28 25.6L42.07 27.19L41.72 28.75L41.24 30.28L40.63 31.76L39.89 33.17L39.03 34.53L38.06 35.8L36.98 36.98L35.8 38.06L34.53 39.03L33.18 39.89L31.76 40.63L30.28 41.24L28.75 41.72L27.19 42.07L25.6 42.28L24 42.35L22.4 42.28L20.81 42.07L19.25 41.72L17.72 41.24L16.24 40.63L14.83 39.89L13.47 39.03L12.2 38.06L11.02 36.98L9.94 35.8L8.97 34.53L8.11 33.17L7.37 31.76L6.76 30.28L6.28 28.75L5.93 27.19L5.72 25.6L5.65 24L5.72 22.4L5.93 20.81L6.28 19.25L6.76 17.72L7.37 16.24L8.11 14.82L8.97 13.47L9.94 12.2L11.02 11.02L12.2 9.94L13.47 8.97L14.82 8.11L16.24 7.37L17.72 6.76L19.25 6.28L20.81 5.93L22.4 5.72L24 5.65L25.6 5.72L27.19 5.93L28.75 6.28L30.28 6.76L31.76 7.37L33.18 8.11L34.53 8.97L35.8 9.94L36.98 11.02L38.06 12.2L39.03 13.47L39.89 14.82L40.63 16.24L41.24 17.72L41.72 19.25L42.07 20.81L42.28 22.4L42.35 24ZM40.65 24L40.59 22.55L40.4 21.11L40.08 19.69L39.65 18.31L39.09 16.96L38.42 15.67L37.64 14.45L36.75 13.3L35.77 12.23L34.7 11.25L33.55 10.36L32.33 9.58L31.04 8.91L29.69 8.35L28.31 7.92L26.89 7.6L25.45 7.41L24 7.35L22.55 7.41L21.11 7.6L19.69 7.92L18.31 8.35L16.96 8.91L15.67 9.58L14.45 10.36L13.3 11.25L12.23 12.23L11.25 13.3L10.36 14.45L9.58 15.67L8.91 16.96L8.35 18.31L7.92 19.69L7.6 21.11L7.41 22.55L7.35 24L7.41 25.45L7.6 26.89L7.92 28.31L8.35 29.69L8.91 31.04L9.58 32.32L10.36 33.55L11.25 34.7L12.23 35.77L13.3 36.75L14.45 37.64L15.68 38.42L16.96 39.09L18.31 39.65L19.69 40.08L21.11 40.4L22.55 40.59L24 40.65L25.45 40.59L26.89 40.4L28.31 40.08L29.69 39.65L31.04 39.09L32.33 38.42L33.55 37.64L34.7 36.75L35.77 35.77L36.75 34.7L37.64 33.55L38.42 32.32L39.09 31.04L39.65 29.69L40.08 28.31L40.4 26.89L40.59 25.45L40.65 24ZM23.76 13.76L23.67 13.61L23.66 13.43L23.74 13.26L23.89 13.17L24.68 13.18L25.9 13.35L27.12 13.61L32.41 15.12L34.69 15.64L35.83 15.79L36.99 15.83L38.19 15.76L39.46 15.57L39.69 15.56L39.9 15.67L40.03 15.86L40.04 16.09L39.93 16.3L39.11 16.73L37.79 17.16L37.12 17.29L35.79 17.42L35.14 17.43L33.83 17.33L31.93 16.96L30.1 16.39L28.35 15.71L23.93 13.84ZM32.75 18.68L32.83 18.51L32.99 18.42L33.17 18.41L33.33 18.49L33.71 19.18L34.17 20.32L34.56 21.5L35.89 26.85L36.58 29.08L37.03 30.14L37.57 31.17L38.23 32.17L39.03 33.18L39.16 33.37L39.17 33.6L39.06 33.81L38.87 33.94L38.63 33.95L37.85 33.45L36.82 32.52L36.37 32.01L35.59 30.93L35.26 30.36L34.69 29.18L34.06 27.34L33.64 25.48L33.35 23.62L32.76 18.86ZM32.99 28.92L33.17 28.91L33.33 28.99L33.43 29.14L33.44 29.32L33.03 30L32.27 30.97L31.44 31.89L27.48 35.72L25.9 37.44L25.2 38.35L24.58 39.33L24.04 40.4L23.57 41.6L23.46 41.81L23.27 41.94L23.03 41.95L22.83 41.84L22.7 41.65L22.74 40.72L23.03 39.36L23.25 38.72L23.8 37.5L24.12 36.93L24.86 35.85L26.13 34.39L27.54 33.09L29.01 31.91L32.83 29.01ZM24.24 34.24L24.33 34.39L24.34 34.57L24.26 34.74L24.11 34.83L23.32 34.82L22.1 34.65L20.88 34.39L15.59 32.88L13.31 32.36L12.17 32.21L11.01 32.17L9.81 32.24L8.54 32.43L8.31 32.44L8.1 32.33L7.97 32.14L7.96 31.91L8.07 31.7L8.89 31.27L10.21 30.84L10.88 30.71L12.21 30.58L12.86 30.57L14.17 30.67L16.07 31.04L17.9 31.61L19.65 32.29L24.07 34.16ZM15.25 29.32L15.17 29.49L15.01 29.58L14.83 29.59L14.67 29.51L14.29 28.82L13.83 27.68L13.44 26.5L12.11 21.15L11.42 18.92L10.97 17.86L10.43 16.83L9.77 15.83L8.97 14.82L8.84 14.63L8.83 14.4L8.94 14.19L9.13 14.06L9.37 14.05L10.15 14.55L11.18 15.48L11.63 15.99L12.41 17.07L12.74 17.64L13.31 18.82L13.94 20.66L14.36 22.52L14.65 24.38L15.24 29.14ZM15.01 19.08L14.83 19.09L14.67 19.01L14.57 18.86L14.56 18.68L14.97 18L15.73 17.03L16.56 16.11L20.52 12.28L22.1 10.56L22.8 9.65L23.42 8.67L23.96 7.6L24.43 6.4L24.54 6.19L24.73 6.06L24.97 6.05L25.17 6.16L25.3 6.35L25.26 7.28L24.97 8.64L24.75 9.28L24.2 10.5L23.88 11.07L23.14 12.15L21.87 13.61L20.46 14.91L18.99 16.09L15.17 18.99Z`,menu:`M8.82 15.3L8.7 15.18L8.65 15L8.7 14.82L8.82 14.7L9 14.65L11.5 14.38L14 14.19L19 13.94L21.5 13.87L26.5 13.87L31.5 14.04L36.5 14.38L39 14.65L39.18 14.7L39.3 14.82L39.35 15L39.3 15.18L39.18 15.3L39 15.35L36.5 15.62L34 15.81L29 16.06L26.5 16.13L21.5 16.13L16.5 15.96L11.5 15.62L9 15.35ZM12.82 24.3L12.7 24.18L12.65 24L12.7 23.82L12.82 23.7L13 23.65L15.17 23.38L17.33 23.19L21.67 22.94L23.83 22.87L28.17 22.87L32.5 23.04L36.83 23.38L39.18 23.7L39.3 23.82L39.35 24L39.3 24.18L39.18 24.3L39 24.35L36.83 24.62L34.67 24.81L30.33 25.06L28.17 25.13L23.83 25.13L19.5 24.96L15.17 24.62L13 24.35ZM8.82 33.3L8.7 33.17L8.65 33L8.7 32.83L8.82 32.7L9 32.65L11.5 32.38L14 32.19L19 31.94L21.5 31.87L26.5 31.87L31.5 32.04L36.5 32.38L39 32.65L39.18 32.7L39.3 32.82L39.35 33L39.3 33.18L39.18 33.3L39 33.35L36.5 33.62L34 33.81L29 34.06L26.5 34.13L21.5 34.13L16.5 33.96L11.5 33.62L9 33.35Z`,look:`M4.1 25.23L3.97 25.25L3.77 25.1L3.8 24.85L4.63 23.37L5.64 21.99L6.79 20.69L8.07 19.5L9.46 18.4L10.94 17.41L12.52 16.53L14.17 15.77L15.89 15.12L17.66 14.6L19.48 14.2L21.33 13.94L23.2 13.8L25.09 13.8L26.97 13.94L28.85 14.22L30.7 14.64L32.51 15.21L34.28 15.91L35.98 16.76L37.62 17.76L39.17 18.89L40.62 20.17L41.95 21.58L43.17 23.14L44.2 24.85L44.25 24.97L44.15 25.2L43.91 25.23L43.8 25.15L42.42 23.77L41.03 22.52L39.58 21.4L38.09 20.41L36.55 19.56L34.98 18.82L33.36 18.2L31.73 17.69L30.06 17.29L28.38 16.99L26.69 16.79L24.99 16.7L23.3 16.7L21.61 16.79L19.93 16.98L18.27 17.27L16.64 17.64L15.04 18.11L13.48 18.67L11.97 19.31L10.51 20.06L9.11 20.89L7.78 21.81L6.53 22.83L5.34 23.95L4.2 25.15ZM3.76 25.05L3.83 24.81L3.95 24.76L4.19 24.83L5.37 25.95L6.61 26.99L7.91 27.94L9.29 28.79L10.72 29.56L12.21 30.25L13.75 30.84L15.33 31.35L16.94 31.77L18.59 32.1L20.26 32.35L21.95 32.51L23.64 32.58L25.34 32.56L27.04 32.45L28.73 32.25L30.4 31.96L32.05 31.57L33.67 31.09L35.26 30.51L36.81 29.83L38.32 29.04L39.77 28.15L41.17 27.15L42.51 26.05L43.81 24.83L44.05 24.76L44.24 24.92L44.19 25.17L43.09 26.61L41.84 27.93L40.49 29.13L39.05 30.21L37.53 31.18L35.94 32.03L34.29 32.76L32.58 33.37L30.83 33.87L29.05 34.25L27.25 34.51L25.43 34.65L23.61 34.67L21.79 34.59L19.99 34.38L18.21 34.07L16.47 33.64L14.76 33.1L13.11 32.46L11.52 31.72L10 30.87L8.56 29.92L7.21 28.87L5.95 27.73L4.81 26.5L3.81 25.17ZM31.3 24L31.19 25.27L31.05 25.89L30.62 27.09L29.98 28.19L29.16 29.16L28.69 29.59L27.65 30.32L26.5 30.86L25.27 31.19L24 31.3L22.73 31.19L21.5 30.86L20.35 30.32L19.31 29.59L18.84 29.16L18.02 28.19L17.38 27.09L17.14 26.5L16.81 25.27L16.7 24L16.81 22.73L17.14 21.5L17.68 20.35L18.02 19.81L18.84 18.84L19.31 18.41L20.35 17.68L21.5 17.14L22.73 16.81L24 16.7L25.27 16.81L26.5 17.14L27.65 17.68L28.69 18.41L29.16 18.84L29.98 19.81L30.62 20.91L30.86 21.5L31.19 22.73L31.3 24ZM29.5 24L29.48 23.52L29.31 22.58L28.98 21.68L28.51 20.85L27.89 20.11L27.15 19.49L26.32 19.02L25.88 18.83L24.96 18.58L24 18.5L23.52 18.52L22.58 18.69L21.68 19.02L20.85 19.49L20.11 20.11L19.49 20.85L19.02 21.68L18.69 22.58L18.52 23.52L18.5 24L18.52 24.48L18.69 25.42L19.02 26.32L19.49 27.15L20.11 27.89L20.85 28.51L21.68 28.98L22.58 29.31L23.52 29.48L24 29.5L24.48 29.48L25.42 29.31L26.32 28.98L27.15 28.51L27.89 27.89L28.51 27.15L28.98 26.32L29.31 25.42L29.48 24.48L29.5 24ZM26.3 24L26.24 24.51L26.07 25L25.8 25.43L25.43 25.8L25 26.07L24.51 26.24L24 26.3L23.49 26.24L23 26.07L22.57 25.8L22.2 25.43L21.93 25L21.76 24.51L21.7 24L21.76 23.49L21.93 23L22.2 22.57L22.57 22.2L23 21.93L23.49 21.76L24 21.7L24.51 21.76L25 21.93L25.43 22.2L25.8 22.57L26.07 23L26.24 23.49L26.3 24Z`,near:`M31.8 15L31.68 16.35L31.33 17.67L31.07 18.3L30.39 19.47L29.52 20.52L28.47 21.39L27.9 21.75L26.67 22.33L25.35 22.68L24 22.8L22.65 22.68L21.33 22.33L20.7 22.07L19.53 21.39L18.48 20.52L17.61 19.47L16.93 18.3L16.67 17.67L16.32 16.35L16.2 15L16.32 13.65L16.67 12.33L16.93 11.7L17.61 10.53L18.48 9.48L18.99 9.02L20.1 8.25L21.33 7.67L22.65 7.32L24 7.2L25.35 7.32L26.67 7.67L27.9 8.25L28.47 8.61L29.52 9.48L30.39 10.53L30.75 11.1L31.33 12.33L31.68 13.65L31.8 15ZM29.8 15L29.71 13.99L29.45 13.02L29.26 12.55L28.75 11.67L28.1 10.9L27.33 10.25L26.45 9.74L25.5 9.4L24.51 9.22L24 9.2L23.49 9.22L22.5 9.4L21.55 9.74L20.67 10.25L19.9 10.9L19.56 11.27L18.98 12.1L18.55 13.02L18.29 13.99L18.2 15L18.22 15.51L18.4 16.5L18.74 17.45L19.25 18.33L19.9 19.1L20.27 19.44L21.1 20.02L22.02 20.45L22.99 20.71L24 20.8L25.01 20.71L25.98 20.45L26.45 20.26L27.33 19.75L28.1 19.1L28.44 18.73L29.02 17.9L29.45 16.98L29.71 16.01L29.8 15ZM9.24 41.18L9.12 41.28L8.97 41.3L8.82 41.24L8.72 41.12L8.7 39.7L8.8 38.5L8.96 37.35L9.19 36.26L9.47 35.23L9.81 34.25L10.65 32.47L11.14 31.66L12.27 30.21L12.89 29.56L14.24 28.43L15.72 27.52L17.28 26.8L18.91 26.27L20.59 25.92L22.29 25.71L24 25.65L25.71 25.71L27.41 25.92L29.09 26.27L29.91 26.52L31.51 27.14L33.03 27.95L34.45 28.97L35.11 29.56L36.32 30.9L36.86 31.66L37.79 33.33L38.19 34.25L38.53 35.23L38.81 36.26L39.04 37.35L39.2 38.5L39.3 39.7L39.28 41.12L39.18 41.24L39.03 41.3L38.88 41.28L38.76 41.18L38.13 38.7L37.81 37.66L37.46 36.68L36.66 34.95L36.21 34.18L35.25 32.83L34.73 32.24L33.63 31.22L33.05 30.78L31.83 30.03L30.53 29.44L29.16 28.98L27.01 28.55L25.52 28.4L24 28.35L22.48 28.4L20.99 28.55L18.84 28.98L17.47 29.44L16.17 30.03L14.95 30.78L14.37 31.22L13.27 32.24L12.75 32.83L11.79 34.18L11.34 34.95L10.54 36.68L10.19 37.66L9.87 38.7L9.3 41.03Z`,hide:`M3.75 21.04L3.84 20.81L4.09 20.77L5.43 22.03L6.7 23.12L8.04 24.11L9.45 24.99L10.91 25.77L12.43 26.46L14 27.04L15.6 27.54L17.24 27.94L18.91 28.25L20.59 28.47L22.29 28.61L24 28.65L25.71 28.61L27.41 28.47L29.09 28.25L30.76 27.94L32.4 27.54L34 27.04L35.57 26.46L37.09 25.77L38.55 24.99L39.96 24.11L41.3 23.12L42.57 22.03L43.81 20.84L44.04 20.75L44.23 20.91L44.19 21.16L43.24 22.63L42.11 23.99L40.85 25.24L39.49 26.38L38.01 27.41L36.46 28.32L34.82 29.12L33.12 29.8L31.36 30.36L29.56 30.79L27.72 31.1L25.87 31.29L24 31.35L22.13 31.29L20.28 31.1L18.44 30.79L16.64 30.36L14.88 29.8L13.18 29.12L11.54 28.32L9.99 27.41L8.51 26.38L7.15 25.24L5.89 23.99L4.76 22.63L3.81 21.16ZM13.65 28.89L14 28.8L14.35 28.9L14.61 29.15L14.7 29.5L14.6 29.85L13.59 31.94L12.72 33.44L12.02 34.37L11.2 35.24L10.62 35.72L10.37 35.72L10.28 35.62L10.25 35.5L10.39 34.76L10.73 33.63L11.47 32.05L12.39 30.57L13.4 29.15ZM23.39 31.65L23.65 31.39L24 31.3L24.35 31.39L24.61 31.65L24.7 32L24.88 34.33L24.88 36.08L24.74 37.25L24.47 38.42L24.22 39.13L24 39.25L23.87 39.22L23.78 39.13L23.53 38.42L23.26 37.25L23.1 35.5L23.15 33.75L23.3 32ZM33.3 29.5L33.39 29.15L33.65 28.9L34 28.8L34.35 28.89L34.6 29.15L35.93 31.06L36.8 32.56L37.27 33.63L37.61 34.76L37.75 35.5L37.72 35.62L37.5 35.75L37.38 35.72L36.8 35.24L35.98 34.37L34.97 32.95L34.14 31.43L33.4 29.85Z`,map:`M6.02 13.5L5.77 13.44L5.58 13.27L5.5 13.02L5.56 12.77L5.73 12.58L7.09 11.62L7.78 11.2L9.19 10.47L10.62 9.9L11.34 9.67L12.79 9.32L14.26 9.13L15.74 9.09L17.22 9.21L17.97 9.33L19.45 9.68L20.93 10.19L21.66 10.5L23.13 11.24L25.85 12.86L26.47 13.15L27.71 13.56L28.33 13.7L29.57 13.84L30.19 13.85L31.45 13.74L32.09 13.63L33.39 13.29L34.72 12.8L36.06 12.18L38.13 11.02L39.53 10.12L41.68 8.61L41.92 8.51L42.18 8.53L42.39 8.68L42.49 8.92L42.47 9.18L42.32 9.39L41.66 10.01L39.63 11.72L37.56 13.19L36.15 14.03L34.72 14.73L33.26 15.27L31.78 15.65L30.27 15.84L28.75 15.82L27.21 15.57L25.68 15.08L24.92 14.74L24.17 14.34L22.76 13.45L21.45 12.7L19.5 11.82L17.57 11.24L15.64 10.95L14.35 10.91L13.05 11L11.07 11.38L9.06 12.06L7.68 12.68L6.27 13.42ZM6.02 39.5L5.77 39.44L5.58 39.27L5.5 39.02L5.56 38.77L5.73 38.58L7.09 37.62L7.78 37.2L9.19 36.47L10.62 35.9L11.34 35.67L12.79 35.32L14.26 35.13L15.74 35.09L17.22 35.21L17.97 35.33L19.45 35.68L20.93 36.19L21.66 36.5L23.13 37.24L25.85 38.86L26.47 39.15L27.71 39.56L28.33 39.7L29.57 39.84L30.19 39.85L31.45 39.74L32.09 39.63L33.39 39.29L34.72 38.8L36.06 38.18L38.13 37.02L39.53 36.12L41.68 34.61L41.92 34.51L42.18 34.53L42.39 34.68L42.49 34.92L42.47 35.18L42.32 35.39L41.66 36.01L39.63 37.72L37.56 39.19L36.15 40.03L34.72 40.73L33.26 41.27L31.78 41.65L30.27 41.84L28.75 41.82L27.21 41.57L25.68 41.08L24.92 40.74L24.17 40.34L22.76 39.45L21.45 38.7L19.5 37.82L17.57 37.24L15.64 36.95L14.35 36.91L13.05 37L11.07 37.38L9.06 38.06L7.68 38.68L6.27 39.42ZM5.57 12.75L5.75 12.57L6 12.5L6.25 12.57L6.43 12.75L6.5 13L6.73 17.33L6.89 23.83L6.89 28.17L6.73 34.67L6.5 39L6.43 39.25L6.25 39.43L6 39.5L5.75 39.43L5.57 39.25L5.5 39L5.27 34.67L5.11 28.17L5.11 23.83L5.27 17.33L5.5 13ZM41.57 8.75L41.75 8.57L42 8.5L42.25 8.57L42.43 8.75L42.5 9L42.8 15.5L42.9 22L42.86 26.33L42.64 32.83L42.5 35L42.43 35.25L42.25 35.43L42 35.5L41.75 35.43L41.57 35.25L41.5 35L41.27 30.67L41.11 24.17L41.11 19.83L41.27 13.33L41.5 9ZM13.11 30.23L12.86 30.21L12.75 29.98L13.27 28.92L13.83 28.13L14.42 27.47L15.06 26.93L15.73 26.5L16.43 26.17L17.15 25.92L17.88 25.76L19.35 25.57L23.11 25.32L24.69 25.02L26.36 24.46L27.25 24.05L28.19 23.54L29.18 22.9L30.22 22.12L31.33 21.19L33.91 18.77L34.16 18.81L34.25 19.04L33.21 20.7L32.19 22.03L31.17 23.17L30.14 24.13L29.12 24.94L28.11 25.61L27.11 26.14L26.13 26.55L25.17 26.85L24.24 27.06L22.49 27.27L18.1 27.31L16.88 27.5L16.3 27.69L15.72 27.95L15.13 28.31L14.52 28.78L13.21 30.14ZM36.8 19L36.74 19.51L36.57 20L36.3 20.43L35.93 20.8L35.5 21.07L35.01 21.24L34.5 21.3L33.99 21.24L33.5 21.07L33.07 20.8L32.7 20.43L32.43 20L32.26 19.51L32.2 19L32.26 18.49L32.43 18L32.7 17.57L33.07 17.2L33.5 16.93L33.99 16.76L34.5 16.7L35.01 16.76L35.5 16.93L35.93 17.2L36.3 17.57L36.57 18L36.74 18.49L36.8 19Z`,back:`M28.88 7.73L29.03 7.7L29.17 7.76L29.27 7.88L29.3 8.03L28.84 9.1L27.95 10.81L27.01 12.42L26.05 13.94L25.06 15.37L23.52 17.35L21.9 19.16L20.23 20.81L18.5 22.33L16.68 23.7L16.06 24.12L15.1 24.64L14.77 24.61L14.5 24.41L14.36 24.1L14.39 23.77L14.59 23.5L18.55 19.18L24.81 11.88L27.33 9.19L28.76 7.83ZM14.39 24.23L14.36 23.9L14.5 23.59L14.77 23.39L15.1 23.36L16.06 23.88L17.9 25.2L19.66 26.67L21.9 28.84L23.52 30.65L25.06 32.63L26.05 34.06L27.01 35.58L27.95 37.19L28.84 38.9L29.3 39.97L29.27 40.12L29.17 40.24L29.03 40.3L28.88 40.27L27.33 38.81L24.81 36.12L18.06 28.27L14.59 24.5Z`,full:`M7.22 18.13L7.12 18.22L6.87 18.22L6.78 18.12L6.5 17.43L6.19 16.35L5.9 14.83L5.82 13.89L5.83 12.59L5.95 11.39L6.25 9.97L6.57 9.01L6.83 8.43L7.14 7.9L7.57 7.38L7.94 7.25L8.32 7.32L8.62 7.57L8.75 7.94L8.46 9.79L8.28 13.53L8.12 14.86L7.67 16.88L7.25 18ZM7.94 8.75L7.57 8.62L7.32 8.32L7.25 7.94L7.38 7.57L7.9 7.14L8.72 6.69L9.64 6.34L11.02 6.01L12.18 5.86L13.45 5.8L14.36 5.85L15.32 5.97L16.88 6.33L18.12 6.78L18.25 7L18.13 7.22L16.88 7.67L14.86 8.12L13.53 8.28L9.79 8.46L8.32 8.68ZM8.32 9.18L8.32 8.82L8.51 8.51L8.82 8.32L9.18 8.32L9.49 8.51L12.32 11.01L14.32 13.01L15.54 14.46L16.65 16.01L17.19 16.95L17.14 17.14L16.95 17.19L16.01 16.65L14.46 15.54L13.01 14.32L11.67 13L9.74 10.93L8.51 9.49ZM29.87 7.22L29.78 7.12L29.78 6.87L29.88 6.78L30.57 6.5L31.65 6.19L33.17 5.9L34.11 5.82L35.41 5.83L36.61 5.95L38.03 6.25L38.99 6.57L39.57 6.83L40.1 7.14L40.62 7.57L40.75 7.94L40.68 8.32L40.43 8.62L40.06 8.75L38.21 8.46L34.47 8.28L33.14 8.12L31.12 7.67L30 7.25ZM39.25 7.94L39.38 7.57L39.68 7.32L40.06 7.25L40.43 7.38L40.86 7.9L41.31 8.72L41.66 9.64L41.99 11.02L42.14 12.18L42.2 13.45L42.15 14.36L42.03 15.32L41.67 16.88L41.22 18.12L41 18.25L40.78 18.13L40.33 16.88L39.88 14.86L39.72 13.53L39.54 9.79L39.32 8.32ZM38.82 8.32L39.18 8.32L39.49 8.51L39.68 8.82L39.68 9.18L39.49 9.49L36.99 12.32L34.99 14.32L33.54 15.54L31.99 16.65L31.05 17.19L30.86 17.14L30.81 16.95L31.35 16.01L32.46 14.46L33.68 13.01L35 11.67L37.07 9.74L38.51 8.51ZM40.78 29.87L40.88 29.78L41.13 29.78L41.22 29.88L41.5 30.57L41.81 31.65L42.1 33.17L42.18 34.11L42.17 35.41L42.05 36.61L41.75 38.03L41.43 38.99L41.17 39.57L40.86 40.1L40.43 40.62L40.06 40.75L39.68 40.68L39.38 40.43L39.25 40.06L39.54 38.21L39.72 34.47L39.88 33.14L40.33 31.12L40.75 30ZM40.06 39.25L40.43 39.38L40.68 39.68L40.75 40.06L40.62 40.43L40.1 40.86L39.28 41.31L38.36 41.66L36.98 41.99L35.82 42.14L34.55 42.2L33.64 42.15L32.68 42.03L31.12 41.67L29.88 41.22L29.75 41L29.87 40.78L31.12 40.33L33.14 39.88L34.47 39.72L38.21 39.54L39.68 39.32ZM39.68 38.82L39.68 39.18L39.49 39.49L39.18 39.68L38.82 39.68L38.51 39.49L35.68 36.99L33.68 34.99L32.46 33.54L31.35 31.99L30.81 31.05L30.86 30.86L31.05 30.81L31.99 31.35L33.54 32.46L34.99 33.68L36.33 35L38.26 37.07L39.49 38.51ZM18.13 40.78L18.22 40.88L18.22 41.13L18.12 41.22L17.43 41.5L16.35 41.81L14.83 42.1L13.89 42.18L12.59 42.17L11.39 42.05L9.97 41.75L9.01 41.43L8.43 41.17L7.9 40.86L7.38 40.43L7.25 40.06L7.32 39.68L7.57 39.38L7.94 39.25L9.79 39.54L13.53 39.72L14.86 39.88L16.88 40.33L18 40.75ZM8.75 40.06L8.62 40.43L8.32 40.68L7.94 40.75L7.57 40.62L7.14 40.1L6.69 39.28L6.34 38.36L6.01 36.98L5.86 35.82L5.8 34.55L5.85 33.64L5.97 32.68L6.33 31.12L6.78 29.88L7 29.75L7.22 29.87L7.67 31.12L8.12 33.14L8.28 34.47L8.46 38.21L8.68 39.68ZM9.18 39.68L8.82 39.68L8.51 39.49L8.32 39.18L8.32 38.82L8.51 38.51L11.01 35.68L13.01 33.68L14.46 32.46L16.01 31.35L16.95 30.81L17.14 30.86L17.19 31.05L16.65 31.99L15.54 33.54L14.32 34.99L13 36.33L10.93 38.26L9.49 39.49Z`,gem:`M24 6L25.18 8.55L26.18 11.11L27 13.68L27.64 16.25L28.09 18.83L28.36 21.42L28.46 24L28.36 26.58L28.09 29.17L27.64 31.75L27 34.32L26.18 36.89L25.18 39.45L24 42L22.82 39.45L21.82 36.89L21 34.32L20.36 31.75L19.91 29.17L19.64 26.58L19.54 24L19.64 21.42L19.91 18.83L20.36 16.25L21 13.68L21.82 11.11L22.82 8.55L24 6Z`,flower:`M24.36 19.83L24.4 20.04L24.33 20.23L24.17 20.36L23.96 20.4L22.72 19.67L21.76 18.96L20.89 18.2L20.12 17.41L19.44 16.6L18.85 15.78L18.35 14.94L17.93 14.09L17.61 13.25L17.36 12.41L17.21 11.58L17.13 10.78L17.14 9.99L17.23 9.23L17.41 8.51L17.68 7.83L18.03 7.21L18.46 6.64L18.98 6.15L19.58 5.75L20.25 5.45L20.98 5.25L21.76 5.17L22.58 5.2L23.43 5.34L24 5.55L24.57 5.34L25.42 5.2L26.24 5.17L27.02 5.25L27.75 5.45L28.42 5.75L29.02 6.15L29.54 6.64L29.97 7.21L30.32 7.83L30.59 8.51L30.77 9.23L30.86 9.99L30.87 10.78L30.79 11.58L30.64 12.41L30.39 13.25L30.07 14.09L29.65 14.94L29.15 15.78L28.56 16.6L27.88 17.41L27.11 18.2L26.24 18.96L25.28 19.67L24.04 20.4L23.83 20.36L23.67 20.23L23.6 20.04L23.64 19.83L25.53 18.15L26.26 17.38L26.91 16.6L27.94 15.04L28.65 13.52L29.05 12.07L29.18 10.74L29.05 9.58L28.71 8.62L28.47 8.22L27.88 7.6L27.13 7.21L26.69 7.1L26.19 7.05L25.63 7.08L24 7.45L23 7.19L22.37 7.08L21.81 7.05L21.31 7.1L20.87 7.21L20.12 7.6L19.53 8.22L19.1 9.07L18.86 10.14L18.85 11.39L19.11 12.78L19.66 14.27L20.53 15.82L21.09 16.6L21.74 17.38L22.47 18.15L24.23 19.67ZM28.07 23.06L27.89 23.15L27.68 23.15L27.51 23.03L27.41 22.85L27.72 21.44L28.1 20.31L28.56 19.25L29.06 18.28L29.62 17.38L30.23 16.56L30.87 15.83L31.55 15.17L32.25 14.6L32.97 14.11L33.71 13.7L34.45 13.38L35.21 13.15L35.95 13L36.7 12.95L37.42 12.99L38.13 13.13L38.8 13.37L39.43 13.71L39.99 14.16L40.49 14.7L40.9 15.33L41.22 16.05L41.44 16.84L41.57 17.7L41.55 18.3L41.92 18.77L42.32 19.54L42.6 20.31L42.77 21.08L42.81 21.83L42.72 22.56L42.53 23.26L42.22 23.9L41.82 24.49L41.33 25.02L40.77 25.48L40.14 25.87L39.44 26.19L38.7 26.45L37.91 26.62L37.07 26.73L36.2 26.76L35.3 26.71L34.36 26.57L33.41 26.36L32.44 26.05L31.46 25.65L30.48 25.16L29.49 24.57L28.51 23.88L27.44 22.92L27.41 22.72L27.48 22.53L27.64 22.4L27.85 22.37L30.04 23.64L31 24.11L31.94 24.48L33.74 24.98L35.41 25.18L36.91 25.12L38.21 24.83L39.28 24.34L40.09 23.72L40.39 23.38L40.79 22.62L40.94 21.79L40.91 21.33L40.8 20.84L40.6 20.32L39.74 18.89L39.68 17.85L39.59 17.22L39.44 16.68L39.24 16.22L39 15.83L38.39 15.24L37.63 14.87L36.69 14.72L35.6 14.83L34.4 15.21L33.16 15.88L31.91 16.87L30.71 18.17L30.14 18.94L29.6 19.8L29.09 20.74L28.19 22.88ZM26.15 27.58L26.01 27.44L25.95 27.24L26 27.04L26.15 26.89L27.58 26.75L28.78 26.76L29.92 26.87L31.01 27.05L32.03 27.3L33 27.63L33.9 28.01L34.73 28.45L35.49 28.94L36.18 29.48L36.79 30.05L37.33 30.66L37.78 31.3L38.15 31.97L38.43 32.66L38.62 33.36L38.7 34.08L38.68 34.79L38.55 35.49L38.3 36.17L37.94 36.81L37.46 37.4L36.88 37.92L36.2 38.38L35.42 38.76L34.84 38.93L34.51 39.43L33.9 40.05L33.26 40.55L32.58 40.94L31.87 41.21L31.15 41.36L30.43 41.39L29.72 41.3L29.04 41.1L28.39 40.8L27.77 40.4L27.21 39.92L26.69 39.37L26.22 38.74L25.8 38.04L25.44 37.28L25.15 36.46L24.92 35.58L24.75 34.65L24.67 33.68L24.66 32.66L24.73 31.61L24.89 30.52L25.15 29.4L25.5 28.25L26.09 26.94L26.27 26.84L26.48 26.86L26.65 26.97L26.74 27.16L26.21 29.63L26.06 30.69L26 31.7L26.07 33.57L26.4 35.21L26.92 36.62L27.61 37.77L28.39 38.64L29.23 39.21L29.66 39.39L30.5 39.55L31.33 39.43L31.76 39.25L32.19 39L32.63 38.65L33.73 37.39L34.69 37.01L35.26 36.73L35.73 36.43L36.11 36.09L36.4 35.74L36.78 34.98L36.89 34.14L36.74 33.2L36.31 32.19L35.58 31.18L34.55 30.2L33.23 29.32L31.62 28.58L30.71 28.28L29.72 28.03L28.67 27.84L26.35 27.64ZM21.26 27.16L21.35 26.97L21.52 26.86L21.73 26.84L21.91 26.94L22.5 28.25L22.85 29.4L23.11 30.52L23.27 31.61L23.34 32.66L23.33 33.68L23.25 34.65L23.08 35.58L22.85 36.46L22.56 37.28L22.2 38.04L21.78 38.74L21.31 39.37L20.79 39.92L20.23 40.4L19.61 40.8L18.96 41.1L18.28 41.3L17.57 41.39L16.85 41.36L16.13 41.21L15.42 40.94L14.74 40.55L14.1 40.05L13.49 39.43L13.16 38.93L12.58 38.76L11.8 38.38L11.12 37.92L10.54 37.4L10.06 36.81L9.7 36.17L9.45 35.49L9.32 34.79L9.3 34.08L9.38 33.36L9.57 32.66L9.85 31.97L10.22 31.3L10.67 30.66L11.21 30.05L11.82 29.48L12.51 28.94L13.27 28.45L14.1 28.01L15 27.63L15.97 27.3L16.99 27.05L18.08 26.87L19.22 26.76L20.42 26.75L21.85 26.89L22 27.04L22.05 27.24L21.99 27.44L21.85 27.58L19.33 27.84L18.28 28.03L17.29 28.28L15.54 28.93L14.08 29.75L12.9 30.68L12.02 31.68L11.44 32.7L11.15 33.68L11.11 34.14L11.22 34.98L11.6 35.74L11.89 36.09L12.27 36.43L12.74 36.73L14.27 37.39L14.93 38.19L15.37 38.65L15.81 39L16.24 39.25L16.67 39.43L17.5 39.55L18.34 39.39L19.19 38.96L20.01 38.24L20.75 37.23L21.36 35.95L21.79 34.42L22 32.66L22 31.7L21.94 30.69L21.79 29.63L21.27 27.36ZM20.15 22.37L20.36 22.4L20.52 22.53L20.59 22.72L20.56 22.92L19.49 23.88L18.51 24.57L17.52 25.16L16.54 25.65L15.56 26.05L14.59 26.36L13.64 26.57L12.7 26.71L11.8 26.76L10.93 26.73L10.09 26.62L9.3 26.45L8.56 26.19L7.86 25.87L7.23 25.48L6.67 25.02L6.18 24.49L5.78 23.9L5.47 23.26L5.28 22.56L5.19 21.83L5.23 21.08L5.4 20.31L5.68 19.54L6.08 18.77L6.45 18.3L6.43 17.7L6.56 16.84L6.78 16.05L7.1 15.33L7.51 14.7L8.01 14.16L8.57 13.71L9.2 13.37L9.87 13.13L10.58 12.99L11.3 12.95L12.05 13L12.79 13.15L13.55 13.38L14.29 13.7L15.03 14.11L15.75 14.6L16.45 15.17L17.13 15.83L17.77 16.56L18.38 17.38L18.94 18.28L19.44 19.25L19.9 20.31L20.28 21.44L20.59 22.85L20.49 23.03L20.32 23.15L20.11 23.15L19.93 23.06L18.91 20.74L18.4 19.8L17.86 18.94L16.7 17.48L15.47 16.34L14.22 15.51L12.99 14.98L11.84 14.74L10.82 14.77L10.37 14.87L9.61 15.24L9 15.83L8.76 16.22L8.56 16.68L8.41 17.22L8.26 18.89L7.7 19.76L7.4 20.32L7.2 20.84L7.09 21.33L7.06 21.79L7.21 22.62L7.61 23.38L8.28 24.05L9.23 24.61L10.41 25L11.82 25.18L13.41 25.12L15.15 24.77L16.06 24.48L17 24.11L17.96 23.64L19.96 22.44ZM26.7 24L26.63 24.6L26.43 25.17L26.11 25.68L25.68 26.11L25.17 26.43L24.6 26.63L24 26.7L23.4 26.63L22.83 26.43L22.32 26.11L21.89 25.68L21.57 25.17L21.37 24.6L21.3 24L21.37 23.4L21.57 22.83L21.89 22.32L22.32 21.89L22.83 21.57L23.4 21.37L24 21.3L24.6 21.37L25.17 21.57L25.68 21.89L26.11 22.32L26.43 22.83L26.63 23.4L26.7 24Z`,shell:`M24.56 40.58L24.7 40.92L24.64 41.28L24.42 41.56L24.08 41.7L23.72 41.64L21.67 40.82L19.73 39.87L17.94 38.8L16.3 37.63L14.81 36.37L13.47 35.03L12.29 33.62L11.26 32.15L10.4 30.62L9.71 29.05L9.19 27.44L8.84 25.81L8.67 24.17L8.69 22.52L8.89 20.88L9.27 19.27L9.85 17.69L10.62 16.15L11.58 14.67L12.74 13.27L14.08 11.94L15.62 10.71L17.34 9.57L19.26 8.54L21.36 7.63L24 6.8L26.64 7.63L28.74 8.54L30.66 9.57L32.38 10.71L33.92 11.94L35.26 13.27L36.42 14.67L37.38 16.15L38.15 17.69L38.73 19.27L39.11 20.88L39.31 22.52L39.33 24.17L39.16 25.81L38.81 27.44L38.29 29.05L37.6 30.62L36.74 32.15L35.71 33.62L34.53 35.03L33.19 36.37L31.7 37.63L30.06 38.8L28.27 39.87L26.33 40.82L24.28 41.64L23.92 41.7L23.58 41.56L23.36 41.28L23.3 40.92L23.44 40.58L23.72 40.36L25.68 39.45L27.47 38.47L29.11 37.4L30.6 36.26L31.94 35.05L33.13 33.79L34.17 32.47L35.05 31.12L35.79 29.74L36.36 28.33L36.79 26.92L37.06 25.5L37.17 24.08L37.13 22.68L36.94 21.29L36.58 19.93L36.07 18.6L35.4 17.31L34.56 16.05L33.55 14.85L32.36 13.7L31 12.62L29.45 11.62L27.71 10.7L25.78 9.87L24 9.2L22.22 9.87L20.29 10.7L18.55 11.62L17 12.62L15.64 13.7L14.45 14.85L13.44 16.05L12.6 17.31L11.93 18.6L11.42 19.93L11.06 21.29L10.87 22.68L10.83 24.08L10.94 25.5L11.21 26.92L11.64 28.33L12.21 29.74L12.95 31.12L13.83 32.47L14.87 33.79L16.06 35.05L17.4 36.26L18.89 37.4L20.53 38.47L22.32 39.45L24.28 40.36ZM24.7 38.98L24.62 39.33L24.37 39.6L24.02 39.7L23.67 39.62L23.4 39.37L18.34 31.44L16.08 27.7L14.62 24.99L13.79 23.23L13.07 21.52L12.25 19.06L11.88 17.5L11.7 16.02L11.77 15.83L11.86 15.78L12.05 15.85L13.16 18.73L13.86 20.22L15.1 22.58L18.08 27.76L24.6 38.63ZM24.61 39.35L24.35 39.61L24 39.7L23.65 39.61L23.39 39.35L23.3 39L23.17 30.95L23.17 24.23L23.4 18.62L23.6 15.85L23.8 14L23.9 13.83L24.1 13.83L24.17 13.9L24.32 14.92L24.6 18.62L24.78 22.35L24.84 25.18L24.84 29L24.7 39ZM24.33 39.62L23.98 39.7L23.63 39.6L23.38 39.33L23.3 38.98L23.4 38.63L29.92 27.76L32.9 22.58L34.14 20.22L34.84 18.73L35.95 15.85L36.14 15.78L36.29 15.92L36.3 16.02L36.12 17.5L35.75 19.06L34.93 21.52L33.81 24.1L32.43 26.79L30.82 29.55L28.45 33.37L24.6 39.37Z`,palm:`M20.96 43.88L20.39 44.24L19.72 44.27L19.12 43.96L18.76 43.39L18.73 42.72L20.73 34.67L24.39 18.93L24.91 16.9L25.04 16.62L25.29 16.44L25.6 16.41L25.88 16.54L26.06 16.79L26.09 17.1L26.01 18.15L25.63 21.25L25.17 24.29L24.63 27.28L22.29 38.16L21.27 43.28ZM25.99 16.4L25.98 16.65L25.84 16.87L25.6 16.99L25.35 16.98L22.57 14.95L21.79 14.43L20.28 13.56L19.56 13.21L18.17 12.66L16.86 12.31L15.6 12.13L14.38 12.11L13.77 12.16L12.53 12.38L11.91 12.56L10.62 13.05L9.97 13.37L8.61 14.16L7.06 15.19L6.87 15.15L6.81 15.06L6.8 14.96L7.26 14.03L7.77 13.28L8.32 12.59L8.92 11.95L9.55 11.38L10.23 10.87L10.94 10.42L11.69 10.04L12.46 9.73L13.26 9.49L14.09 9.33L14.92 9.25L15.77 9.25L16.63 9.32L17.48 9.48L18.33 9.72L19.17 10.03L20.01 10.41L20.82 10.88L21.62 11.41L23.16 12.7L23.89 13.45L24.6 14.27L25.27 15.17L25.87 16.16ZM25.86 16.16L25.99 16.39L25.98 16.64L25.84 16.86L25.61 16.99L22.83 16.83L22.07 16.85L20.63 16.98L19.96 17.1L18.7 17.43L17.52 17.88L16.42 18.44L14.86 19.49L13.39 20.81L12 22.42L10.14 25.15L9.94 25.19L9.8 25.04L9.83 24.06L9.96 23.21L10.4 21.57L11.07 20.04L11.95 18.65L13.02 17.42L14.27 16.37L14.96 15.93L16.43 15.23L18.01 14.76L19.67 14.55L20.52 14.55L22.24 14.74L23.11 14.95L23.97 15.22L24.82 15.57L25.64 16.02ZM25.72 16.95L25.46 17L25.22 16.91L25.05 16.72L25 16.46L25.55 15.14L26.11 14.15L26.71 13.25L27.36 12.44L28.04 11.7L28.76 11.05L29.51 10.48L30.28 10L31.08 9.6L31.9 9.28L32.73 9.06L33.57 8.92L34.41 8.87L35.24 8.9L36.07 9.02L36.87 9.22L37.65 9.5L38.41 9.85L39.14 10.27L40.49 11.3L41.7 12.55L42.25 13.27L42.74 14.03L43.2 14.96L43.13 15.15L42.94 15.19L40.01 13.31L39.34 12.95L38.05 12.39L37.43 12.18L36.21 11.88L35.04 11.76L33.89 11.8L32.73 12.02L32.13 12.21L30.89 12.75L30.25 13.11L28.91 14.03L28.2 14.61L25.91 16.78ZM25.44 17L25.2 16.9L25.04 16.7L25 16.44L25.1 16.2L26.1 15.47L26.93 15.02L27.77 14.67L28.61 14.4L29.45 14.22L30.29 14.12L31.11 14.11L31.92 14.17L32.71 14.32L33.47 14.55L34.2 14.84L34.89 15.21L35.54 15.64L36.15 16.13L36.71 16.68L37.67 17.92L38.41 19.31L38.94 20.84L39.24 22.45L39.31 24.12L39.19 25.07L39.03 25.2L38.85 25.13L37.4 22.24L36.29 20.5L35.1 19.09L34.27 18.32L33.39 17.68L32.45 17.18L31.95 16.98L30.86 16.68L30.26 16.59L28.94 16.53L28.22 16.57L25.7 16.96ZM25.95 16.72L25.78 16.92L25.53 17L25.28 16.95L25.08 16.78L24.74 15.8L24.56 15.06L24.43 14.34L24.29 12.93L24.31 11.58L24.48 10.29L24.8 9.09L25.26 7.97L25.85 6.96L26.2 6.49L26.97 5.66L27.84 4.97L28.79 4.42L29.29 4.2L30.35 3.88L31.01 3.8L31.18 3.91L31.17 4.11L29.8 5.72L29.04 6.82L28.41 7.95L27.87 9.16L27.39 10.48L26.95 11.99L26 16.47ZM9.93 43.74L9.76 43.56L9.83 43.32L10.85 42.93L12.76 42.4L15.74 41.77L17.8 41.47L19.91 41.27L22.05 41.17L24.21 41.16L26.38 41.26L28.56 41.45L30.73 41.75L32.87 42.14L34.99 42.64L37.05 43.26L37.24 43.42L37.19 43.67L37.08 43.74L32.7 43.29L29.5 43.05L26.3 42.9L23.13 42.85L19.99 42.89L16.91 43.03L13.91 43.27L10.06 43.74Z`,isle:`M7.98 32.3L7.83 32.25L7.73 32.13L7.7 31.98L7.75 31.83L9.28 30.79L9.91 30.27L11.09 29.12L12.14 27.85L13.58 25.77L16.18 21.4L17.06 20.01L18 18.72L18.5 18.12L19.6 17.04L20.2 16.58L20.85 16.17L21.56 15.84L22.34 15.61L23.16 15.55L23.96 15.66L24.7 15.91L25.39 16.28L26.03 16.74L26.63 17.28L27.21 17.87L28.33 19.23L31.86 24.11L33.9 26.66L35.44 28.29L37.15 29.78L38.08 30.47L40.24 31.82L40.3 31.97L40.27 32.12L40.18 32.24L40.03 32.3L39.88 32.27L38.69 31.89L37.55 31.39L36.46 30.8L35.43 30.15L33.52 28.69L31.8 27.08L30.25 25.41L26.45 20.74L25.41 19.56L24.48 18.69L24.06 18.4L23.69 18.2L23.08 18.04L22.44 18.16L21.59 18.62L21.16 18.93L20.28 19.75L18.94 21.35L15.05 26.8L13.91 28.19L12.66 29.48L11.29 30.63L10.56 31.14L9.78 31.59L8.97 31.98L8.13 32.27ZM4.95 38.24L4.76 38.08L4.81 37.83L5.71 37.42L7.28 36.98L8.83 36.76L10.34 36.72L11.81 36.82L17.41 37.67L18.77 37.79L20.13 37.8L21.51 37.66L22.22 37.53L24.54 36.83L26.21 36.48L27.02 36.4L28.6 36.37L30.84 36.62L36.38 37.86L38.44 38.15L39.86 38.19L40.59 38.15L41.34 38.07L43.05 37.76L43.24 37.92L43.19 38.17L42.29 38.58L40.72 39.02L39.94 39.16L38.41 39.28L36.92 39.25L35.46 39.1L31.27 38.42L29.91 38.26L27.87 38.2L26.49 38.34L25.78 38.47L23.46 39.17L21.79 39.52L20.98 39.6L19.4 39.63L17.16 39.38L11.62 38.14L9.56 37.85L8.14 37.81L7.41 37.85L6.66 37.93L5.08 38.24Z`,lake:`M42.38 24.58L42.67 24.32L43.06 24.25L43.42 24.38L43.68 24.67L43.75 25.06L43.67 26.07L43.43 27.13L43.03 28.16L42.49 29.16L41.8 30.12L40.99 31.03L40.04 31.89L38.98 32.69L37.81 33.43L36.54 34.1L35.18 34.71L33.74 35.24L32.23 35.69L30.65 36.07L29.03 36.37L27.38 36.58L25.69 36.71L24 36.75L22.31 36.71L20.62 36.58L18.97 36.37L17.35 36.07L15.77 35.69L14.26 35.24L12.82 34.71L11.46 34.1L10.19 33.43L9.02 32.69L7.96 31.89L7.01 31.03L6.2 30.12L5.51 29.16L4.97 28.16L4.57 27.13L4.33 26.07L4.25 25L4.33 23.93L4.57 22.87L4.97 21.84L5.51 20.84L6.2 19.88L7.01 18.97L7.96 18.11L9.02 17.31L10.19 16.57L11.46 15.9L12.82 15.29L14.26 14.76L15.77 14.31L17.35 13.93L18.97 13.63L20.62 13.42L22.31 13.29L24 13.25L25.69 13.29L27.38 13.42L29.03 13.63L30.65 13.93L32.23 14.31L33.74 14.76L35.18 15.29L36.54 15.9L37.81 16.57L38.98 17.31L40.04 18.11L40.99 18.97L41.8 19.88L42.49 20.84L43.03 21.84L43.43 22.87L43.67 23.93L43.75 24.94L43.68 25.33L43.42 25.62L43.06 25.75L42.67 25.68L42.38 25.42L42.25 25.06L42.19 24.15L41.99 23.31L41.67 22.47L41.22 21.64L40.64 20.82L39.92 20.03L39.09 19.27L38.13 18.55L37.06 17.87L35.89 17.25L34.62 16.68L33.26 16.19L31.83 15.75L30.34 15.4L28.8 15.12L27.22 14.91L25.62 14.79L24 14.75L22.38 14.79L20.78 14.91L19.2 15.12L17.66 15.4L16.17 15.75L14.74 16.19L13.38 16.68L12.11 17.25L10.94 17.87L9.87 18.55L8.91 19.27L8.08 20.03L7.36 20.82L6.78 21.64L6.33 22.47L6.01 23.31L5.81 24.15L5.75 25L5.81 25.85L6.01 26.69L6.33 27.53L6.78 28.36L7.36 29.18L8.08 29.97L8.91 30.73L9.87 31.45L10.94 32.13L12.11 32.75L13.38 33.32L14.74 33.81L16.17 34.25L17.66 34.6L19.2 34.88L20.78 35.09L22.38 35.21L24 35.25L25.62 35.21L27.22 35.09L28.8 34.88L30.34 34.6L31.83 34.25L33.26 33.81L34.62 33.32L35.89 32.75L37.06 32.13L38.13 31.45L39.09 30.73L39.92 29.97L40.64 29.18L41.22 28.36L41.67 27.53L41.99 26.69L42.19 25.85L42.25 24.94ZM13.96 25.2L13.81 25.07L13.85 24.87L14.48 24.48L15.06 24.23L16.26 23.89L17.49 23.73L18.72 23.72L19.95 23.8L24.16 24.43L25.97 24.61L27.85 24.6L30.03 24.3L30.19 24.43L30.15 24.63L29.42 25.09L28.75 25.4L27.38 25.84L26.02 26.08L24.67 26.15L22.72 26.01L18.57 25.27L16.91 25.05L15.81 25.02L14.07 25.19ZM19.96 30.7L19.81 30.56L19.85 30.37L20.38 30.05L21.32 29.7L22.79 29.45L23.78 29.43L24.77 29.48L28.18 29.91L29.66 30.04L31.21 30.02L33.03 29.8L33.19 29.93L33.15 30.13L32.53 30.52L31.97 30.78L30.84 31.16L30.28 31.28L29.16 31.42L28.07 31.44L27.02 31.36L22.33 30.63L21.45 30.59L20.06 30.69ZM24 4L24.53 5.6L24.73 6.67L24.79 7.75L24.73 8.83L24.53 9.9L24 11.5L23.47 9.9L23.27 8.83L23.21 7.75L23.27 6.67L23.47 5.6L24 4Z`,peak:`M4.1 39.28L3.94 39.29L3.8 39.23L3.72 39.1L3.71 38.94L3.77 38.8L6.73 34.31L8.1 32.13L11.24 26.69L14.2 21.1L19.7 10.07L20.4 8.75L20.61 8.48L20.92 8.36L21.25 8.4L21.52 8.61L21.64 8.92L21.6 9.25L21.16 10.68L19.71 14.75L18.2 18.61L16.58 22.27L14.81 25.76L13.53 28.01L12.14 30.19L9.83 33.34L8.12 35.36L7.22 36.35L5.28 38.29L4.23 39.2ZM20.35 8.97L20.45 8.65L20.7 8.42L21.03 8.35L21.35 8.45L21.58 8.7L24.43 13.09L27.63 17.52L30.24 20.89L39.58 32.57L42.41 36.26L43.34 37.51L44.29 38.94L44.29 39.09L44.2 39.22L44.06 39.29L43.91 39.29L43.78 39.2L41.44 37.13L39.19 34.98L35.93 31.69L33.85 29.44L31.85 27.16L29.95 24.84L28.14 22.5L26.44 20.13L24.11 16.55L22.08 12.93L20.92 10.51L20.42 9.3ZM15.3 21.99L15.41 21.82L15.61 21.83L16.73 23.24L17.63 24.12L18.36 24.56L18.9 24.65L19.33 24.52L19.8 24.15L20.14 23.73L20.49 23.17L20.99 22.1L22.25 21.14L23.03 22.26L23.36 23.12L23.84 24.01L24.25 24.44L24.46 24.55L24.68 24.58L24.99 24.51L25.39 24.3L26.11 23.68L26.92 22.7L27.88 21.34L28.08 21.32L28.2 21.48L28.04 22.13L27.66 23.13L27.23 23.99L26.76 24.73L26.23 25.32L25.63 25.77L24.94 26.05L24.57 26.09L23.82 25.99L23.12 25.63L22.52 25.06L22 24.31L21.33 22.84L21.75 22.86L22.65 22.79L22.23 23.67L21.75 24.44L21.21 25.09L20.61 25.6L19.94 25.96L19.21 26.12L18.83 26.12L18.1 25.93L17.42 25.54L17.11 25.27L16.53 24.6L15.99 23.75L15.75 23.25L15.32 22.09Z`,cloud:`M8.3 33.96L8.28 34.11L8.19 34.24L8.04 34.3L7.89 34.28L7.05 33.42L6.47 32.63L6 31.83L5.64 31.03L5.39 30.24L5.25 29.45L5.2 28.68L5.24 27.92L5.37 27.19L5.58 26.49L5.86 25.82L6.21 25.19L6.62 24.6L7.58 23.56L8.69 22.72L9.92 22.09L11.21 21.7L11.87 21.61L12.54 21.59L13.2 21.65L13.85 21.8L13.07 22.47L13.08 21.46L13.37 20.1L13.78 18.82L14.3 17.63L14.93 16.53L15.65 15.54L16.46 14.65L17.33 13.86L18.27 13.18L19.26 12.62L20.29 12.16L21.35 11.82L22.43 11.59L23.52 11.48L24.61 11.49L25.69 11.63L26.75 11.89L27.77 12.27L28.75 12.78L29.66 13.42L30.5 14.19L31.26 15.07L31.91 16.08L32.45 17.21L32.88 18.45L32.71 19.04L33 18.67L34.17 18.62L35.28 18.68L36.32 18.86L37.3 19.13L38.2 19.5L39.02 19.96L39.77 20.5L40.43 21.11L41 21.79L41.48 22.51L41.88 23.28L42.19 24.08L42.41 24.91L42.54 25.76L42.58 26.62L42.54 27.49L42.4 28.35L42.18 29.2L41.87 30.04L41.48 30.85L40.99 31.62L40.42 32.36L39.76 33.05L39.02 33.69L38.19 34.24L38.04 34.3L37.89 34.28L37.76 34.19L37.7 34.04L37.72 33.89L39.12 32.44L39.63 31.75L40.07 31.05L40.42 30.32L40.7 29.59L40.89 28.85L41.01 28.12L41.06 27.39L41.04 26.68L40.94 25.98L40.78 25.31L40.56 24.67L40.27 24.06L39.93 23.5L39.52 22.97L39.06 22.5L38.54 22.08L37.97 21.72L37.34 21.41L36.65 21.17L35.89 21.01L35.08 20.91L34.2 20.9L33.25 20.99L31.29 20.96L30.19 18.17L29.75 17.33L29.25 16.6L28.69 15.96L28.08 15.43L27.42 14.99L26.73 14.63L25.99 14.37L25.23 14.18L24.44 14.09L23.63 14.08L22.82 14.16L22 14.32L21.19 14.57L20.4 14.91L19.63 15.33L18.89 15.84L18.19 16.43L17.54 17.11L16.95 17.88L16.41 18.74L15.95 19.68L15.56 20.72L15.27 21.86L14.93 23.53L13.19 23.81L12.43 23.64L11.54 23.66L10.58 23.88L9.62 24.3L8.7 24.89L7.88 25.65L7.53 26.08L6.95 27.04L6.59 28.13L6.5 28.72L6.48 29.35L6.53 30.01L6.68 30.7L6.91 31.42L7.24 32.18L8.24 33.81ZM12.9 38.17L12.8 38L12.9 37.83L14.75 37.6L18.25 37.35L21.75 37.22L25.25 37.22L28.75 37.35L32.25 37.6L34.1 37.83L34.2 38L34.1 38.17L32.25 38.4L28.75 38.65L25.25 38.78L21.75 38.78L18.25 38.65L14.75 38.4L13 38.2Z`,sun:`M33.2 24L33.16 24.8L33.06 25.6L32.89 26.38L32.65 27.15L32.34 27.89L31.97 28.6L31.54 29.28L31.05 29.91L30.51 30.51L29.91 31.05L29.28 31.54L28.6 31.97L27.89 32.34L27.15 32.65L26.38 32.89L25.6 33.06L24.8 33.16L24 33.2L23.2 33.16L22.4 33.06L21.62 32.89L20.85 32.65L20.11 32.34L19.4 31.97L18.72 31.54L18.09 31.05L17.49 30.51L16.95 29.91L16.46 29.28L16.03 28.6L15.66 27.89L15.35 27.15L15.11 26.38L14.94 25.6L14.84 24.8L14.8 24L14.84 23.2L14.94 22.4L15.11 21.62L15.35 20.85L15.66 20.11L16.03 19.4L16.46 18.72L16.95 18.09L17.49 17.49L18.09 16.95L18.72 16.46L19.4 16.03L20.11 15.66L20.85 15.35L21.62 15.11L22.4 14.94L23.2 14.84L24 14.8L24.8 14.84L25.6 14.94L26.38 15.11L27.15 15.35L27.89 15.66L28.6 16.03L29.28 16.46L29.91 16.95L30.51 17.49L31.05 18.09L31.54 18.72L31.97 19.4L32.34 20.11L32.65 20.85L32.89 21.62L33.06 22.4L33.16 23.2L33.2 24ZM30.8 24L30.7 22.82L30.39 21.67L30.16 21.13L29.57 20.1L28.81 19.19L27.9 18.43L27.4 18.11L26.33 17.61L25.18 17.3L24 17.2L22.82 17.3L21.67 17.61L21.13 17.84L20.1 18.43L19.19 19.19L18.43 20.1L18.11 20.6L17.61 21.67L17.3 22.82L17.2 24L17.3 25.18L17.61 26.33L17.84 26.87L18.43 27.9L19.19 28.81L20.1 29.57L21.13 30.16L22.24 30.57L23.41 30.77L24 30.8L25.18 30.7L26.33 30.39L26.87 30.16L27.9 29.57L28.81 28.81L29.57 27.9L30.16 26.87L30.57 25.76L30.7 25.18L30.8 24ZM24 3L24.43 5.24L24.59 6.74L24.64 8.25L24.59 9.76L24.43 11.26L24 13.5L23.57 11.26L23.41 9.76L23.36 8.25L23.41 6.74L23.57 5.24L24 3ZM38.85 9.15L37.89 10.91L37.13 11.97L36.26 12.93L35.3 13.79L34.24 14.56L32.49 15.51L33.44 13.76L34.21 12.7L35.07 11.74L36.03 10.87L37.09 10.11L38.85 9.15ZM45 24L42.76 24.43L41.26 24.59L39.75 24.64L38.24 24.59L36.74 24.43L34.5 24L36.74 23.57L38.24 23.41L39.75 23.36L41.26 23.41L42.76 23.57L45 24ZM38.85 38.85L37.09 37.89L36.03 37.13L35.07 36.26L34.21 35.3L33.44 34.24L32.49 32.49L34.24 33.44L35.3 34.21L36.26 35.07L37.13 36.03L37.89 37.09L38.85 38.85ZM24 45L23.57 42.76L23.41 41.26L23.36 39.75L23.41 38.24L23.57 36.74L24 34.5L24.43 36.74L24.59 38.24L24.64 39.75L24.59 41.26L24.43 42.76L24 45ZM9.15 38.85L10.11 37.09L10.87 36.03L11.74 35.07L12.7 34.21L13.76 33.44L15.51 32.49L14.56 34.24L13.79 35.3L12.93 36.26L11.97 37.13L10.91 37.89L9.15 38.85ZM3 24L5.24 23.57L6.74 23.41L8.25 23.36L9.76 23.41L11.26 23.57L13.5 24L11.26 24.43L9.76 24.59L8.25 24.64L6.74 24.59L5.24 24.43L3 24ZM9.15 9.15L10.91 10.11L11.97 10.87L12.93 11.74L13.79 12.7L14.56 13.76L15.51 15.51L13.76 14.56L12.7 13.79L11.74 12.93L10.87 11.97L10.11 10.91L9.15 9.15Z`,moon:`M29.1 6.17L27.92 6.35L26.76 6.63L25.63 7.02L24.54 7.5L23.5 8.07L22.51 8.74L21.59 9.5L20.73 10.33L19.96 11.23L19.26 12.2L18.66 13.23L18.15 14.31L17.73 15.43L17.42 16.58L17.21 17.75L17.11 18.94L17.11 20.13L17.22 21.32L17.44 22.49L17.76 23.64L18.17 24.76L18.69 25.83L19.3 26.86L20 27.82L20.78 28.72L21.64 29.55L22.57 30.3L23.56 30.96L24.6 31.53L25.7 32.01L28.64 40.5L27.25 40.94L25.83 41.26L24.38 41.44L22.92 41.5L21.47 41.43L20.02 41.23L18.6 40.9L17.21 40.45L15.87 39.88L14.58 39.19L13.36 38.39L12.22 37.49L11.16 36.49L10.19 35.4L9.32 34.23L8.56 32.98L7.91 31.68L7.38 30.32L6.97 28.92L6.69 27.49L6.53 26.04L6.51 24.58L6.61 23.12L6.84 21.68L7.19 20.27L7.67 18.89L8.27 17.56L8.99 16.29L9.81 15.09L10.74 13.96L11.76 12.92L12.87 11.97L14.06 11.13L15.32 10.4L16.64 9.77L18.01 9.27L19.42 8.89L20.86 8.64L22.31 8.51L23.77 8.52L25.22 8.65L26.66 8.91L28.06 9.3L29.43 9.8L30.75 10.43ZM36.5 17L36.46 17.33L36.35 17.65L36.17 17.94L35.94 18.17L35.65 18.35L35.33 18.46L35 18.5L34.67 18.46L34.35 18.35L34.06 18.17L33.83 17.94L33.65 17.65L33.54 17.33L33.5 17L33.54 16.67L33.65 16.35L33.83 16.06L34.06 15.83L34.35 15.65L34.67 15.54L35 15.5L35.33 15.54L35.65 15.65L35.94 15.83L36.17 16.06L36.35 16.35L36.46 16.67L36.5 17ZM41.1 25L40.99 25.48L40.69 25.86L40.48 25.99L40 26.1L39.52 25.99L39.14 25.69L39.01 25.48L38.9 25L39.01 24.52L39.31 24.14L39.52 24.01L40 23.9L40.48 24.01L40.69 24.14L40.99 24.52L41.1 25Z`,bell:`M12.17 34.47L11.91 34.49L11.68 34.38L11.53 34.17L11.51 33.91L12.31 32.54L12.61 31.83L13.14 30.13L13.61 28.13L15.06 21.21L15.71 18.87L16.09 17.74L16.52 16.64L17.01 15.6L17.56 14.61L18.19 13.7L18.91 12.87L19.73 12.14L20.65 11.53L21.68 11.08L22.8 10.8L24 10.7L25.2 10.8L26.32 11.08L27.35 11.53L28.27 12.14L29.09 12.87L29.81 13.7L30.44 14.61L30.99 15.6L31.48 16.64L32.29 18.87L32.63 20.03L33.22 22.4L34.39 28.13L34.86 30.13L35.39 31.83L35.69 32.54L36.49 33.91L36.47 34.17L36.32 34.38L36.09 34.49L35.83 34.47L35.62 34.32L35.11 33.81L34.63 33.14L34.19 32.38L33.79 31.52L33.42 30.6L32.74 28.56L31.15 22.93L30.46 20.69L29.69 18.6L28.81 16.76L28.33 15.96L27.82 15.27L27.29 14.67L26.72 14.19L26.13 13.81L25.49 13.53L24.79 13.36L24 13.3L23.21 13.36L22.51 13.53L21.87 13.81L21.28 14.19L20.71 14.67L20.18 15.27L19.67 15.96L19.19 16.76L18.31 18.6L17.54 20.69L16.85 22.93L15.26 28.56L14.58 30.6L13.81 32.38L13.37 33.14L12.89 33.81L12.38 34.32ZM8.75 34.74L8.66 34.58L8.66 34.4L8.76 34.25L8.92 34.16L9.1 34.16L13.21 34.71L16.64 34.98L21.51 35.15L26.49 35.15L30.16 35.04L32.53 34.91L35.87 34.59L38.9 34.16L39.08 34.16L39.24 34.25L39.34 34.4L39.34 34.58L39.25 34.74L38.18 35.25L36.15 35.94L33.94 36.51L31.58 36.97L29.11 37.3L25.29 37.56L21.43 37.51L18.89 37.3L16.42 36.97L14.06 36.51L11.85 35.94L9.82 35.25L8.9 34.84ZM23.65 4.8L23.8 4.65L24 4.6L24.2 4.65L24.35 4.8L24.74 6.08L24.93 7.17L25 8.25L24.96 9.33L24.83 10.42L24.6 11.5L24.52 11.8L24.3 12.02L24 12.1L23.7 12.02L23.48 11.8L23.17 10.42L23.01 8.79L23.02 7.71L23.26 6.08L23.6 5ZM23.57 36.25L23.75 36.07L24 36L24.25 36.07L24.43 36.25L24.73 37.42L24.86 38.33L24.9 39.25L24.86 40.17L24.64 41.54L24.43 42.25L24.25 42.43L24 42.5L23.75 42.43L23.57 42.25L23.36 41.54L23.14 40.17L23.11 38.79L23.27 37.42L23.5 36.5ZM26 43L25.95 43.45L25.8 43.87L25.56 44.25L25.25 44.56L24.87 44.8L24.45 44.95L24 45L23.55 44.95L23.13 44.8L22.75 44.56L22.44 44.25L22.2 43.87L22.05 43.45L22 43L22.05 42.55L22.2 42.13L22.44 41.75L22.75 41.44L23.13 41.2L23.55 41.05L24 41L24.45 41.05L24.87 41.2L25.25 41.44L25.56 41.75L25.8 42.13L25.95 42.55L26 43Z`,book:`M24.46 12.79L24.5 13.05L24.41 13.29L24.21 13.46L23.95 13.5L21.49 12.32L19.35 11.5L17.22 10.93L15.82 10.68L14.41 10.52L12.3 10.45L10.18 10.56L8.05 10.85L5.18 11.46L4.93 11.49L4.69 11.39L4.54 11.18L4.51 10.93L4.61 10.69L4.82 10.54L6.17 9.8L8.35 8.97L9.87 8.57L11.42 8.31L13 8.19L14.59 8.23L16.18 8.43L17.76 8.79L19.31 9.33L20.08 9.66L21.56 10.46L22.28 10.92L23.66 11.98L24.29 12.59ZM24.05 13.5L23.79 13.46L23.59 13.29L23.5 13.05L23.54 12.79L24.34 11.98L25.02 11.43L26.44 10.46L27.92 9.66L29.46 9.04L31.03 8.59L32.61 8.31L34.21 8.19L35.79 8.23L37.36 8.42L38.13 8.57L39.65 8.97L41.83 9.8L43.18 10.54L43.39 10.69L43.49 10.93L43.46 11.18L43.31 11.39L43.07 11.49L39.95 10.85L37.82 10.56L36.4 10.46L34.99 10.45L32.89 10.59L30.78 10.93L28.65 11.5L26.51 12.32L24.29 13.41ZM4.57 10.75L4.75 10.57L5 10.5L5.25 10.57L5.43 10.75L5.5 11L5.73 15.33L5.89 21.83L5.89 26.17L5.73 32.67L5.5 37L5.43 37.25L5.25 37.43L5 37.5L4.75 37.43L4.57 37.25L4.5 37L4.27 32.67L4.11 26.17L4.11 21.83L4.27 15.33L4.5 11ZM42.57 10.75L42.75 10.57L43 10.5L43.25 10.57L43.43 10.75L43.5 11L43.8 17.5L43.9 24L43.86 28.33L43.64 34.83L43.5 37L43.43 37.25L43.25 37.43L43 37.5L42.75 37.43L42.57 37.25L42.5 37L42.27 32.67L42.11 26.17L42.11 21.83L42.27 15.33L42.5 11ZM4.93 37.49L4.69 37.39L4.54 37.18L4.51 36.93L4.61 36.69L5.47 36.12L6.16 35.76L6.87 35.43L8.33 34.88L9.85 34.45L10.62 34.3L12.2 34.09L13.8 34.04L15.4 34.16L17 34.45L18.58 34.91L20.12 35.56L21.6 36.38L23.01 37.38L23.68 37.96L24.46 38.79L24.5 39.05L24.41 39.29L24.21 39.46L23.95 39.5L21.46 38.38L19.3 37.6L17.19 37.07L15.1 36.74L13.01 36.6L11.61 36.6L10.2 36.67L8.07 36.92L5.18 37.46ZM43.39 36.69L43.49 36.93L43.46 37.18L43.31 37.39L43.07 37.49L39.93 36.92L38.51 36.74L37.1 36.63L35.69 36.59L34.3 36.62L32.21 36.83L30.11 37.22L28.7 37.6L26.54 38.38L24.29 39.41L24.05 39.5L23.79 39.46L23.59 39.29L23.5 39.05L23.54 38.79L23.71 38.59L24.32 37.96L24.99 37.38L26.4 36.38L27.88 35.56L29.42 34.91L31 34.45L32.6 34.16L33.4 34.08L35 34.05L36.59 34.17L38.15 34.45L39.67 34.88L41.13 35.43L42.53 36.12L43.18 36.54ZM23.65 12.8L23.8 12.65L24 12.6L24.2 12.65L24.35 12.8L24.4 13L24.55 15.17L24.74 19.5L24.85 26L24.8 30.33L24.66 34.67L24.4 39L24.35 39.2L24.2 39.35L24 39.4L23.8 39.35L23.65 39.2L23.6 39L23.45 36.83L23.26 32.5L23.15 26L23.2 21.67L23.34 17.33L23.6 13ZM9.94 18.19L9.81 18.05L9.86 17.85L10.83 17.4L11.72 17.13L12.6 16.96L13.47 16.88L14.32 16.9L15.15 17.01L15.95 17.2L16.73 17.47L17.47 17.81L18.19 18.22L19.19 18.95L19.82 19.51L20.18 19.91L20.17 20.11L19.99 20.2L16.93 19.12L14.85 18.58L12.65 18.27L10.05 18.19ZM9.94 25.19L9.81 25.05L9.86 24.85L10.83 24.4L11.72 24.13L12.6 23.96L13.47 23.88L14.32 23.9L15.15 24.01L15.95 24.2L16.73 24.47L17.47 24.81L18.19 25.22L19.19 25.95L19.82 26.51L20.18 26.91L20.17 27.11L19.99 27.2L16.93 26.12L14.85 25.58L12.65 25.27L10.05 25.19Z`,rest:`M21 11L20.9 11.89L20.6 12.74L20.13 13.49L19.49 14.13L18.74 14.6L17.89 14.9L17 15L16.11 14.9L15.26 14.6L14.51 14.13L13.87 13.49L13.4 12.74L13.1 11.89L13 11L13.1 10.11L13.4 9.26L13.87 8.51L14.51 7.87L15.26 7.4L16.11 7.1L17 7L17.89 7.1L18.74 7.4L19.49 7.87L20.13 8.51L20.6 9.26L20.9 10.11L21 11ZM15.14 16.4L15.49 16.3L15.84 16.39L16.1 16.64L16.2 16.99L15.52 19.59L15.07 21.72L14.78 23.8L14.61 26.53L14.64 28.58L14.8 30.65L15.11 32.75L15.8 36.06L15.66 36.45L15.34 36.72L14.94 36.8L14.55 36.66L13.77 35.71L12.92 34.32L12.22 32.84L11.68 31.3L11.47 30.52L11.16 28.91L11.02 27.28L11.05 25.65L11.25 24.02L11.64 22.41L11.89 21.63L12.53 20.1L13.33 18.64L14.31 17.27L14.89 16.66ZM14.88 36.69L14.55 36.53L14.34 36.24L14.31 35.88L14.47 35.55L16.99 33.81L18.43 32.6L20.23 30.79L24.07 26.45L25.8 24.62L27.76 22.74L28.77 21.95L29.08 21.91L29.36 22.02L29.55 22.27L29.59 22.58L29.1 23.75L28.26 25.38L26.97 27.63L26.07 29.02L24.64 30.93L23.62 32.08L22.54 33.14L21.38 34.09L20.15 34.93L19.51 35.3L18.16 35.93L17.46 36.19L15.99 36.57L15.24 36.66ZM28.41 22.4L28.54 22.11L28.79 21.94L29.1 21.91L29.39 22.04L29.96 22.87L30.97 24.61L32.17 26.89L33.49 29.68L34.87 32.95L36.45 36.95L36.41 37.18L36.27 37.36L36.05 37.45L35.82 37.41L34.69 36.49L33.84 35.61L33.06 34.67L32.32 33.67L31.34 32.07L30.76 30.94L30.25 29.77L29.39 27.32L28.74 24.74L28.5 23.4L28.44 22.71ZM14.6 20.02L14.65 19.81L14.79 19.66L14.98 19.6L15.19 19.65L16.68 21.13L17.99 22.22L19.33 23.07L20.24 23.53L21.18 23.9L22.65 24.32L24.22 24.59L25.92 24.71L28.6 24.66L28.75 24.76L28.84 24.91L28.84 25.1L28.74 25.25L27.98 25.64L27.35 25.89L26.08 26.25L24.81 26.46L23.53 26.52L22.27 26.42L21.04 26.16L20.45 25.98L19.3 25.48L18.22 24.84L17.23 24.04L16.77 23.6L15.93 22.6L15.56 22.05L14.91 20.86L14.66 20.21ZM4.92 41.18L4.8 41.02L4.82 40.92L4.98 40.8L7.76 40.26L10.62 39.84L15.01 39.37L17.99 39.17L20.99 39.06L25.51 39.06L30.02 39.24L34.46 39.59L37.38 39.92L40.23 40.31L43.02 40.8L43.12 40.84L43.2 41.02L43.16 41.12L42.98 41.2L29.95 40.99L19.52 40.93L12.16 41L5.02 41.2Z`,fire:`M23.66 4.94L23.73 4.78L23.88 4.67L24.06 4.66L24.22 4.73L25.34 6.74L25.89 7.61L27.07 9.25L28.35 10.81L32.38 15.35L33.63 16.94L34.21 17.78L35.23 19.55L35.67 20.49L36.03 21.47L36.32 22.5L36.52 23.57L36.63 24.68L36.64 25.84L36.53 27.03L36.16 29.05L35.67 30.65L35.36 31.38L34.62 32.71L34.2 33.3L33.28 34.36L32.25 35.24L31.17 35.96L30.04 36.53L28.89 36.95L27.74 37.26L26.06 37.49L24.49 37.51L23.78 37.39L23.61 37.23L23.55 37.01L23.61 36.78L23.77 36.61L26.35 36.07L27.8 35.57L28.75 35.13L30.08 34.29L31.28 33.24L31.97 32.41L32.28 31.95L32.83 30.94L33.06 30.39L33.43 29.18L33.57 28.52L33.83 26.71L33.88 25.75L33.85 24.84L33.76 23.97L33.59 23.14L33.37 22.33L32.75 20.76L32.36 19.99L31.44 18.45L30.37 16.9L27.39 12.85L25.67 10.18L24.69 8.26L24.27 7.25L23.92 6.2L23.67 5.12ZM23.79 4.72L23.95 4.65L24.13 4.68L24.28 4.79L24.35 4.95L24.32 5.13L24.07 6.11L23.73 7.07L22.89 8.95L21.37 11.67L17.01 18.51L16.1 20.17L15.34 21.82L14.77 23.48L14.56 24.32L14.32 26.04L14.29 26.93L14.33 27.85L14.43 28.52L14.57 29.18L14.95 30.39L15.18 30.94L15.72 31.95L16.03 32.4L16.73 33.23L17.92 34.29L19.26 35.12L20.2 35.57L21.65 36.07L24.23 36.61L24.39 36.78L24.45 37.01L24.39 37.23L24.22 37.39L23.99 37.45L23 37.53L21.39 37.44L20.26 37.26L19.11 36.96L17.96 36.53L16.83 35.96L15.74 35.24L14.72 34.36L13.79 33.3L12.99 32.07L12.64 31.38L12.06 29.87L11.84 29.05L11.67 28.15L11.57 27.02L11.56 25.9L11.65 24.82L11.82 23.76L12.07 22.73L12.77 20.75L13.68 18.88L14.76 17.11L15.96 15.41L20.42 9.78L21.61 8.19L22.69 6.56L23.68 4.87ZM23.75 20.03L23.85 19.8L24.1 19.77L24.76 20.35L25.76 21.46L26.61 22.65L26.98 23.27L27.6 24.57L28.05 25.92L28.31 27.31L28.38 28.73L28.24 30.16L27.89 31.57L27.31 32.96L26.94 33.63L26.03 34.93L24.9 36.15L24.1 36.78L23.94 36.79L23.8 36.73L23.72 36.6L23.71 36.44L23.77 36.3L24.96 34.23L25.77 32.3L26.23 30.47L26.39 28.69L26.27 26.93L26.06 25.74L25.73 24.54L25.05 22.7L23.8 20.15ZM23.9 19.77L24.15 19.8L24.25 20.03L22.95 22.7L22.47 23.93L22.09 25.14L21.73 26.93L21.61 28.69L21.77 30.47L22.23 32.3L23.04 34.23L24.29 36.44L24.28 36.6L24.2 36.73L24.06 36.79L23.9 36.78L23.1 36.15L21.97 34.93L21.06 33.63L20.69 32.96L20.11 31.57L19.76 30.16L19.62 28.73L19.63 28.02L19.8 26.61L20.16 25.24L20.69 23.91L21.39 22.65L22.24 21.46L23.24 20.35L23.8 19.85ZM8.85 43.87L8.68 43.74L8.6 43.55L8.63 43.35L8.76 43.18L8.95 43.1L11.41 42.47L13.88 41.92L18.84 40.98L21.33 40.57L26.33 39.9L31.36 39.43L36.41 39.13L38.95 39.1L39.15 39.13L39.32 39.26L39.4 39.45L39.37 39.65L39.24 39.82L39.05 39.9L36.59 40.53L34.12 41.08L29.16 42.02L26.67 42.43L21.67 43.1L16.64 43.57L11.59 43.87L9.05 43.9ZM8.95 39.9L11.41 40.53L16.36 41.57L21.33 42.43L26.33 43.1L28.84 43.36L33.88 43.74L36.41 43.87L38.95 43.9L39.15 43.87L39.32 43.74L39.4 43.55L39.37 43.35L39.24 43.18L39.05 43.1L36.59 42.47L31.64 41.43L26.67 40.57L21.67 39.9L19.16 39.64L14.12 39.26L11.59 39.13L9.05 39.1L8.85 39.13L8.68 39.26L8.6 39.45L8.63 39.65L8.76 39.82Z`,seed:`M24.84 42.33L24.56 42.7L24.14 42.89L23.67 42.84L23.3 42.56L23.11 42.14L22.92 40L22.83 37.19L22.93 33.09L23.1 30.47L23.6 25L23.66 24.8L23.8 24.65L24 24.6L24.2 24.66L24.35 24.8L24.45 25.59L24.48 28.64L24.28 34.48L24.28 36.48L24.45 39.17L24.63 40.52L24.89 41.86ZM24.18 24.82L24.24 24.94L24.18 25.18L23.94 25.24L20.8 24.7L16.16 23.66L13.1 22.84L10.08 21.91L7.08 20.87L5.6 20.28L5.45 20.13L5.45 20.03L5.6 19.89L5.7 19.89L8.84 20.4L13.48 21.42L16.54 22.24L19.57 23.16L22.58 24.18L24.06 24.76ZM24.23 24.91L24.25 25.04L24.09 25.23L23.84 25.19L21.61 23.7L18.42 21.28L16.38 19.56L14.41 17.76L12.52 15.87L11.61 14.87L11.55 14.68L11.59 14.59L11.78 14.52L11.87 14.56L14.12 16.03L17.32 18.44L19.37 20.15L21.34 21.95L23.25 23.82L24.16 24.81ZM24.25 25.02L24.11 25.23L23.86 25.2L23.77 25.11L22.17 22.36L19.99 18.14L18.65 15.27L17.42 12.35L16.29 9.38L15.77 7.76L15.89 7.6L16.08 7.62L16.99 9.05L18.54 11.82L19.98 14.64L21.32 17.51L22.56 20.43L23.71 23.39L24.23 24.89ZM24.22 25.12L24 25.25L23.88 25.22L23.75 25L23.46 22.33L23.26 18.33L23.27 15.67L23.38 13L23.61 10.33L23.8 9L23.9 8.83L24 8.8L24.17 8.9L24.2 9L24.52 11.67L24.73 15.67L24.74 18.33L24.63 21L24.42 23.67L24.25 25ZM24.14 25.2L23.89 25.23L23.8 25.14L23.77 24.89L24.85 21.9L26.68 17.51L28.02 14.64L29.46 11.82L31.01 9.05L31.85 7.7L31.92 7.62L32.11 7.6L32.19 7.67L32.21 7.86L31.16 10.87L29.35 15.27L28.01 18.14L26.58 20.96L25.05 23.74L24.23 25.11ZM24.04 25.25L23.91 25.23L23.75 25.04L23.84 24.81L25.7 22.87L28.63 20.15L30.68 18.44L32.8 16.81L34.99 15.28L36.13 14.56L36.22 14.52L36.41 14.59L36.45 14.68L36.39 14.87L34.55 16.82L31.62 19.56L29.58 21.28L27.47 22.91L25.29 24.46L24.16 25.19ZM23.94 25.24L23.76 25.06L23.82 24.82L23.94 24.76L26.92 23.66L31.46 22.24L34.52 21.42L37.6 20.72L40.72 20.12L42.3 19.89L42.4 19.89L42.55 20.03L42.55 20.13L42.4 20.28L39.43 21.4L34.9 22.84L31.84 23.66L28.75 24.38L25.64 25L24.06 25.24ZM7.25 20.08L7.21 20.44L7.09 20.78L6.9 21.08L6.64 21.33L6.34 21.52L6 21.64L5.65 21.68L5.29 21.64L4.95 21.52L4.65 21.33L4.4 21.08L4.21 20.78L4.09 20.44L4.05 20.08L4.09 19.73L4.21 19.39L4.4 19.08L4.65 18.83L4.95 18.64L5.29 18.52L5.65 18.48L6 18.52L6.34 18.64L6.64 18.83L6.9 19.08L7.09 19.39L7.21 19.73L7.25 20.08ZM13.34 14.72L13.3 15.07L13.18 15.41L12.99 15.71L12.74 15.97L12.44 16.16L12.1 16.28L11.74 16.32L11.39 16.28L11.05 16.16L10.75 15.97L10.49 15.71L10.3 15.41L10.18 15.07L10.14 14.72L10.18 14.36L10.3 14.02L10.49 13.72L10.75 13.46L11.05 13.27L11.39 13.16L11.74 13.12L12.1 13.16L12.44 13.27L12.74 13.46L12.99 13.72L13.18 14.02L13.3 14.36L13.34 14.72ZM17.57 7.78L17.53 8.14L17.41 8.47L17.22 8.78L16.97 9.03L16.66 9.22L16.33 9.34L15.97 9.38L15.61 9.34L15.28 9.22L14.97 9.03L14.72 8.78L14.53 8.47L14.41 8.14L14.37 7.78L14.41 7.42L14.53 7.09L14.72 6.78L14.97 6.53L15.28 6.34L15.61 6.22L15.97 6.18L16.33 6.22L16.66 6.34L16.97 6.53L17.22 6.78L17.41 7.09L17.53 7.42L17.57 7.78ZM25.6 9L25.56 9.36L25.44 9.69L25.25 10L25 10.25L24.69 10.44L24.36 10.56L24 10.6L23.64 10.56L23.31 10.44L23 10.25L22.75 10L22.56 9.69L22.44 9.36L22.4 9L22.44 8.64L22.56 8.31L22.75 8L23 7.75L23.31 7.56L23.64 7.44L24 7.4L24.36 7.44L24.69 7.56L25 7.75L25.25 8L25.44 8.31L25.56 8.64L25.6 9ZM33.63 7.78L33.59 8.14L33.47 8.47L33.28 8.78L33.03 9.03L32.72 9.22L32.39 9.34L32.03 9.38L31.67 9.34L31.34 9.22L31.03 9.03L30.78 8.78L30.59 8.47L30.47 8.14L30.43 7.78L30.47 7.42L30.59 7.09L30.78 6.78L31.03 6.53L31.34 6.34L31.67 6.22L32.03 6.18L32.39 6.22L32.72 6.34L33.03 6.53L33.28 6.78L33.47 7.09L33.59 7.42L33.63 7.78ZM37.86 14.72L37.82 15.07L37.7 15.41L37.51 15.71L37.25 15.97L36.95 16.16L36.61 16.28L36.26 16.32L35.9 16.28L35.56 16.16L35.26 15.97L35.01 15.71L34.82 15.41L34.7 15.07L34.66 14.72L34.7 14.36L34.82 14.02L35.01 13.72L35.26 13.46L35.56 13.27L35.9 13.16L36.26 13.12L36.61 13.16L36.95 13.27L37.25 13.46L37.51 13.72L37.7 14.02L37.82 14.36L37.86 14.72ZM43.95 20.08L43.91 20.44L43.79 20.78L43.6 21.08L43.35 21.33L43.05 21.52L42.71 21.64L42.35 21.68L42 21.64L41.66 21.52L41.36 21.33L41.1 21.08L40.91 20.78L40.79 20.44L40.75 20.08L40.79 19.73L40.91 19.39L41.1 19.08L41.36 18.83L41.66 18.64L42 18.52L42.35 18.48L42.71 18.52L43.05 18.64L43.35 18.83L43.6 19.08L43.79 19.39L43.91 19.73L43.95 20.08Z`,scarf:`M8.61 13.1L8.62 12.89L8.72 12.71L8.9 12.61L9.11 12.62L11.04 13.9L11.99 14.41L13 14.85L14.07 15.24L16.37 15.87L17.58 16.12L20.09 16.46L21.38 16.57L24 16.65L26.62 16.57L27.91 16.46L30.42 16.12L31.63 15.87L33.93 15.24L35 14.85L36.01 14.41L36.96 13.9L38.89 12.62L39.1 12.61L39.28 12.71L39.38 12.89L39.39 13.1L38.66 14.21L37.87 15.08L36.95 15.88L35.93 16.61L34.83 17.28L33.64 17.87L32.39 18.39L31.08 18.83L29.72 19.2L28.33 19.48L26.9 19.69L25.45 19.81L24 19.85L22.55 19.81L21.1 19.69L19.67 19.48L18.28 19.2L16.92 18.83L15.61 18.39L14.36 17.87L13.17 17.28L12.07 16.61L11.05 15.88L10.13 15.08L9.34 14.21L8.71 13.28ZM26.5 18.07L26.54 17.81L26.69 17.61L26.93 17.5L27.19 17.54L28.2 18.41L28.86 19.21L29.41 20.04L29.86 20.91L30.2 21.8L30.45 22.7L30.72 24.52L30.77 25.43L30.74 27.23L30.37 32.55L30.38 34.36L30.44 35.29L30.73 37.25L30.98 38.3L31.31 39.4L32.25 41.99L32.14 42.21L31.89 42.22L30.79 41.14L29.97 40.09L29.28 39.01L28.73 37.93L28.28 36.84L27.95 35.75L27.71 34.68L27.55 33.62L27.47 32.59L27.45 31.58L27.55 29.65L28.09 24.58L28.1 23.06L28.03 22.32L27.71 20.81L27.43 20.03L26.61 18.31ZM20.51 18.4L20.62 18.17L20.84 18.03L21.1 18.01L21.33 18.12L21.9 19.18L22.21 20.06L22.4 20.94L22.49 21.82L22.5 22.69L22.29 24.4L22.09 25.23L21.57 26.85L19.28 32.19L18.74 33.71L18.51 34.49L18.2 36.12L18.12 36.99L18.1 37.9L18.24 40.06L18.07 40.24L17.83 40.18L17.26 39.09L16.92 38.08L16.69 37.08L16.56 36.09L16.53 35.12L16.58 34.17L16.7 33.24L17.13 31.45L17.41 30.6L18.06 28.97L19.44 25.98L20.03 24.57L20.48 23.19L20.64 22.5L20.79 21.07L20.77 20.32L20.53 18.66Z`,hare:`M17.4 24.99L17.35 25.19L17.21 25.34L17.01 25.4L16.81 25.35L15.79 24L15.03 22.77L14.36 21.56L13.78 20.37L12.86 18.04L12.24 15.81L11.9 13.72L11.82 11.79L11.88 10.89L12.15 9.24L12.63 7.8L12.95 7.16L13.32 6.59L13.74 6.08L14.22 5.65L14.76 5.3L15.34 5.04L15.97 4.9L16.61 4.88L17.36 5.02L18.03 5.4L18.54 5.79L19.44 6.74L19.83 7.29L20.51 8.5L20.8 9.15L21.3 10.54L21.7 12.03L22.01 13.59L22.24 15.19L22.45 17.63L22.52 20.02L22.46 22.29L22.35 23.2L22.2 23.35L22 23.4L21.8 23.35L21.65 23.2L21.6 23L21.32 20.09L21.03 17.77L20.64 15.44L20.32 13.93L19.93 12.49L19.5 11.15L19 9.94L18.44 8.89L17.84 8.02L17.2 7.37L16.64 6.98L16.23 6.98L15.76 7.14L15.51 7.3L15 7.83L14.53 8.65L14.14 9.75L13.87 11.11L13.77 12.7L13.87 14.5L14.18 16.5L14.74 18.68L15.56 21.01L16.09 22.23L17.34 24.79ZM26.32 23.24L26.15 23.37L25.95 23.4L25.76 23.32L25.63 23.15L25.65 21.89L25.77 20.84L26.14 18.77L26.38 17.77L26.99 15.84L27.34 14.92L28.12 13.19L28.54 12.39L29.46 10.92L30.44 9.66L30.95 9.12L32.02 8.21L32.58 7.86L33.16 7.58L33.77 7.4L34.39 7.31L35.03 7.35L35.65 7.52L36.23 7.83L36.85 8.39L37.19 9.14L37.36 9.77L37.46 10.42L37.46 11.76L37.38 12.45L37.08 13.84L36.34 15.96L35.69 17.37L34.55 19.45L33.71 20.78L32.42 22.65L31.14 24.3L30.32 25.24L30.16 25.37L29.95 25.4L29.76 25.32L29.63 25.16L29.6 24.95L29.68 24.76L31.72 21.33L33.45 17.99L34.06 16.63L34.58 15.28L35.16 13.35L35.37 12.17L35.43 11.11L35.32 10.21L35.15 9.61L34.68 9.42L34.22 9.44L33.58 9.69L33.2 9.92L32.37 10.58L31.93 11.02L31.04 12.08L30.15 13.35L29.29 14.82L28.12 17.31L27.44 19.13L26.87 21.05L26.4 23.05ZM16.91 24.61L17.12 24.62L17.29 24.73L17.39 24.91L17.38 25.12L16.02 26.82L15.54 27.6L15.14 28.38L14.83 29.18L14.6 29.98L14.45 30.78L14.38 31.57L14.38 32.36L14.46 33.14L14.6 33.91L14.81 34.65L15.43 36.06L15.83 36.73L16.3 37.35L16.82 37.94L17.4 38.48L18.03 38.97L18.72 39.41L19.46 39.8L20.26 40.13L21.11 40.39L22.02 40.59L22.98 40.71L24 40.75L25.02 40.71L25.96 40.59L26.85 40.4L27.67 40.14L28.43 39.81L29.12 39.43L29.77 39L30.35 38.51L30.87 37.98L31.34 37.4L31.75 36.78L32.1 36.12L32.61 34.71L32.87 33.2L32.85 31.62L32.73 30.82L32.54 30.01L32.28 29.2L31.93 28.4L31.51 27.61L31 26.83L29.73 25.29L29.62 25.12L29.61 24.91L29.71 24.73L29.88 24.62L30.09 24.61L30.27 24.71L31.12 25.36L31.88 26.1L32.55 26.9L33.13 27.73L33.62 28.6L34.03 29.5L34.34 30.43L34.57 31.36L34.71 32.31L34.75 33.26L34.71 34.21L34.58 35.15L34.36 36.07L34.06 36.97L33.66 37.83L33.18 38.66L32.62 39.44L31.96 40.17L31.23 40.84L30.41 41.45L29.52 41.97L28.55 42.42L27.51 42.77L26.4 43.03L25.23 43.2L24 43.25L22.77 43.2L21.59 43.04L20.46 42.78L19.4 42.43L18.4 41.99L17.48 41.46L16.62 40.87L15.84 40.21L15.14 39.48L14.52 38.71L13.98 37.88L13.53 37.02L13.16 36.13L12.88 35.21L12.69 34.27L12.58 33.32L12.57 32.37L12.66 31.41L12.83 30.47L13.1 29.54L13.47 28.63L13.93 27.75L14.48 26.91L15.13 26.11L15.88 25.37L16.73 24.71ZM20.9 32L20.86 32.31L20.76 32.61L20.59 32.87L20.37 33.09L20.11 33.26L19.81 33.36L19.5 33.4L19.19 33.36L18.89 33.26L18.63 33.09L18.41 32.87L18.24 32.61L18.14 32.31L18.1 32L18.14 31.69L18.24 31.39L18.41 31.13L18.63 30.91L18.89 30.74L19.19 30.64L19.5 30.6L19.81 30.64L20.11 30.74L20.37 30.91L20.59 31.13L20.76 31.39L20.86 31.69L20.9 32ZM29.9 32L29.86 32.31L29.76 32.61L29.59 32.87L29.37 33.09L29.11 33.26L28.81 33.36L28.5 33.4L28.19 33.36L27.89 33.26L27.63 33.09L27.41 32.87L27.24 32.61L27.14 32.31L27.1 32L27.14 31.69L27.24 31.39L27.41 31.13L27.63 30.91L27.89 30.74L28.19 30.64L28.5 30.6L28.81 30.64L29.11 30.74L29.37 30.91L29.59 31.13L29.76 31.39L29.86 31.69L29.9 32ZM22.45 36.66L22.34 36.55L22.3 36.4L22.34 36.25L22.45 36.14L23.07 35.84L23.53 35.7L24 35.65L24.7 35.76L25.55 36.14L25.66 36.25L25.7 36.4L25.66 36.55L25.55 36.66L24.93 36.96L24.23 37.14L23.77 37.14L23.07 36.96L22.6 36.7Z`,fish:`M7.15 24.32L6.97 24.35L6.8 24.29L6.68 24.15L6.65 23.97L7.41 22.46L8.23 21.22L9.13 20.08L10.11 19.04L11.16 18.1L12.27 17.26L13.44 16.52L14.65 15.9L15.91 15.38L17.21 14.98L18.54 14.69L19.89 14.51L21.25 14.45L22.62 14.5L24 14.67L25.36 14.95L26.72 15.34L28.06 15.85L29.37 16.46L30.65 17.19L31.89 18.02L33.09 18.95L34.24 19.99L35.34 21.14L36.37 22.38L37.3 23.74L37.39 23.92L37.38 24.13L37.26 24.3L37.08 24.39L36.87 24.38L36.7 24.26L34.34 22.18L33.16 21.27L31.98 20.45L30.79 19.73L29.59 19.1L28.39 18.55L27.19 18.09L25.99 17.72L24.8 17.43L23.61 17.22L22.42 17.09L21.25 17.05L20.09 17.08L18.93 17.2L17.79 17.4L16.66 17.68L15.55 18.04L14.45 18.49L13.36 19.03L12.3 19.65L11.26 20.37L10.24 21.18L9.24 22.09L7.29 24.2ZM6.65 24.03L6.68 23.85L6.8 23.71L6.97 23.65L7.15 23.68L9.24 25.91L10.24 26.82L11.26 27.63L12.3 28.35L13.36 28.97L14.45 29.51L15.55 29.96L16.66 30.32L17.79 30.6L18.93 30.8L20.09 30.92L21.25 30.95L22.42 30.91L23.61 30.78L24.8 30.57L25.99 30.28L27.19 29.91L28.39 29.45L29.59 28.9L30.79 28.27L31.98 27.55L33.16 26.73L34.34 25.82L36.87 23.62L37.08 23.61L37.26 23.7L37.38 23.87L37.39 24.08L37.3 24.26L36.37 25.62L35.34 26.86L34.24 28.01L33.09 29.05L31.89 29.98L30.65 30.81L29.37 31.54L28.06 32.15L26.72 32.66L25.36 33.05L24 33.33L22.62 33.5L21.25 33.55L19.89 33.49L18.54 33.31L17.21 33.02L15.91 32.62L14.65 32.1L13.44 31.48L12.27 30.74L11.16 29.9L10.11 28.96L9.13 27.92L8.23 26.78L7.41 25.54L6.71 24.2ZM36.11 23.39L35.9 23.39L35.72 23.28L35.61 23.11L35.61 22.9L36.49 21.49L38.05 19.3L39.11 18L40.2 16.83L41.33 15.82L42.51 14.98L42.93 14.76L43.06 14.76L43.24 14.93L43.24 15.06L42.16 17.01L40.89 18.93L39.83 20.23L38.58 21.51L37.51 22.44L36.28 23.28ZM35.61 25.1L35.61 24.89L35.72 24.72L35.9 24.61L36.11 24.61L36.72 24.98L37.51 25.56L38.92 26.81L39.83 27.77L40.89 29.07L41.77 30.36L42.7 31.91L43.24 32.94L43.18 33.18L42.93 33.24L41.91 32.63L40.48 31.44L39.38 30.31L38.32 29.04L36.75 26.9L35.72 25.28ZM16.1 22L16.06 22.36L15.94 22.69L15.75 23L15.5 23.25L15.19 23.44L14.86 23.56L14.5 23.6L14.14 23.56L13.81 23.44L13.5 23.25L13.25 23L13.06 22.69L12.94 22.36L12.9 22L12.94 21.64L13.06 21.31L13.25 21L13.5 20.75L13.81 20.56L14.14 20.44L14.5 20.4L14.86 20.44L15.19 20.56L15.5 20.75L15.75 21L15.94 21.31L16.06 21.64L16.1 22ZM20.8 18.02L20.88 17.84L21.08 17.82L21.6 18.28L22.34 19.14L23.2 20.53L23.61 21.49L23.89 22.48L24.03 23.49L24.05 24L24.03 24.51L23.89 25.52L23.61 26.51L23.2 27.47L22.34 28.86L21.6 29.72L21.08 30.18L20.98 30.2L20.82 30.08L20.84 29.88L21.69 27.9L22.12 26.54L22.37 25.25L22.45 24L22.37 22.75L22.12 21.46L21.69 20.1L20.84 18.12Z`,bird:`M24.99 31.29L24.82 31.35L24.65 31.31L24.51 31.19L24.45 31.02L24.88 29.21L25.41 27.69L26 26.25L26.64 24.9L27.34 23.64L28.07 22.45L28.84 21.35L29.65 20.34L30.48 19.4L31.34 18.55L32.22 17.78L33.11 17.09L34.91 15.94L36.71 15.09L38.47 14.53L40.16 14.23L40.98 14.18L42.51 14.24L43.9 14.54L44.62 14.84L44.68 14.92L44.66 15.12L44.58 15.18L43.22 15.44L41.95 15.77L40 16.54L38 17.67L35.93 19.18L33.74 21.09L31.41 23.47L28.9 26.37L25.11 31.15ZM25.02 32.87L24.86 32.95L24.68 32.93L24.53 32.82L24.45 32.66L24.72 30.89L25.09 29.44L25.53 28.09L26.03 26.86L26.57 25.73L27.15 24.7L27.76 23.77L28.41 22.94L29.09 22.2L29.78 21.55L30.5 20.99L31.22 20.51L31.95 20.12L33.4 19.56L34.81 19.28L36.15 19.22L36.78 19.27L37.98 19.47L39.57 19.97L40.13 20.25L40.19 20.33L40.15 20.53L40.07 20.59L37.37 20.84L36.31 21.04L35.27 21.35L33.73 22.07L32.69 22.75L32.17 23.16L31.08 24.16L30.52 24.76L29.34 26.19L27.41 29L25.13 32.72ZM25.06 34.44L24.9 34.54L24.72 34.54L24.56 34.46L24.46 34.3L24.46 34.12L24.54 32.58L24.74 31.18L25 29.92L25.32 28.79L25.67 27.79L26.07 26.89L26.5 26.11L26.96 25.43L27.44 24.85L27.96 24.36L28.49 23.97L29.03 23.67L29.59 23.46L30.14 23.33L31.19 23.3L32.15 23.49L33 23.82L33.76 24.21L35.15 25.06L35.19 25.26L35.04 25.39L34.57 25.38L32.62 25.07L31.52 24.99L30.56 25.17L29.98 25.46L29.69 25.67L29.06 26.3L28.73 26.73L27.99 27.9L27.6 28.64L26.74 30.5L25.14 34.28ZM23.55 31.02L23.49 31.19L23.35 31.31L23.18 31.35L23.01 31.29L19.1 26.37L16.59 23.47L14.26 21.09L12.07 19.18L10 17.67L8 16.54L6.05 15.77L4.78 15.44L3.42 15.18L3.3 15.02L3.38 14.84L4.1 14.54L4.77 14.36L6.24 14.18L7.84 14.23L9.53 14.53L11.29 15.09L13.09 15.94L14.89 17.09L15.78 17.78L16.66 18.55L17.52 19.4L18.35 20.34L19.16 21.35L19.93 22.45L20.66 23.64L21.36 24.9L22 26.25L22.59 27.69L23.12 29.21L23.51 30.85ZM23.55 32.66L23.47 32.82L23.32 32.93L23.14 32.95L22.98 32.87L20.59 29L18.66 26.19L18.06 25.44L16.92 24.16L16.37 23.63L15.31 22.75L14.79 22.38L13.76 21.79L12.21 21.18L10.63 20.84L7.93 20.59L7.8 20.44L7.87 20.25L8.43 19.97L10.02 19.47L11.22 19.27L12.51 19.23L13.89 19.39L15.32 19.8L16.05 20.12L16.78 20.51L17.5 20.99L18.22 21.55L18.91 22.2L19.59 22.94L20.24 23.77L20.85 24.7L21.43 25.73L21.97 26.86L22.47 28.09L22.91 29.44L23.28 30.89L23.53 32.48ZM23.54 34.3L23.44 34.46L23.28 34.54L23.1 34.54L22.94 34.44L21.26 30.5L20.4 28.64L20.01 27.9L19.27 26.73L18.94 26.3L18.31 25.67L17.73 25.29L17.44 25.17L16.82 25.02L15.76 25.02L13.43 25.38L12.96 25.39L12.86 25.35L12.81 25.16L12.85 25.06L13.56 24.62L15 23.82L15.85 23.49L16.81 23.3L17.86 23.33L18.41 23.46L18.97 23.67L19.51 23.97L20.04 24.36L20.56 24.85L21.04 25.43L21.5 26.11L21.93 26.89L22.33 27.79L22.68 28.79L23 29.92L23.26 31.18L23.46 32.58L23.54 34.12ZM24 25L24.47 27.77L24.64 29.63L24.69 31.5L24.64 33.37L24.47 35.23L24 38L23.53 35.23L23.36 33.37L23.31 31.5L23.36 29.63L23.53 27.77L24 25Z`,home:`M4.03 25.25L3.8 25.15L3.77 24.9L5.25 23.33L13.4 15.24L21.93 7.03L23.51 5.58L23.79 5.39L24.12 5.36L24.42 5.51L24.61 5.79L24.64 6.12L23.9 7.32L21.95 9.93L19.87 12.47L17.66 14.92L16.13 16.49L14.55 18.01L12.91 19.44L10.38 21.43L8.64 22.65L6.87 23.77L5.08 24.78L4.15 25.2ZM23.36 6.12L23.39 5.79L23.58 5.51L23.88 5.36L24.21 5.39L25.29 6.29L36.12 16.73L43.46 24.05L44.23 24.9L44.2 25.15L43.97 25.25L43.85 25.2L42.02 24.29L40.24 23.22L38.49 22.05L36.77 20.79L34.26 18.73L31.87 16.49L30.34 14.92L28.86 13.3L26.05 9.93L24.73 8.2L23.51 6.42ZM10.15 21.8L10.3 21.65L10.5 21.6L10.7 21.65L10.85 21.8L10.9 22L11.27 25.17L11.48 28.33L11.55 31.5L11.49 34.67L11.32 37.83L11 41L10.93 41.25L10.75 41.43L10.5 41.5L10.25 41.43L10.07 41.25L9.81 39.42L9.58 36.25L9.45 31.5L9.52 28.33L9.73 25.17L10.1 22ZM37.15 21.8L37.3 21.65L37.5 21.6L37.7 21.65L37.85 21.8L37.9 22L38.27 25.17L38.48 28.33L38.55 31.5L38.49 34.67L38.19 39.42L37.93 41.25L37.75 41.43L37.5 41.5L37.25 41.43L37.07 41.25L37 41L36.68 37.83L36.51 34.67L36.45 31.5L36.52 28.33L36.73 25.17L37.1 22ZM4.9 41.73L4.8 41.65L4.77 41.4L4.97 41.25L6.25 40.98L8.95 40.54L11.78 40.18L14.74 39.89L17.78 39.67L20.87 39.54L25.56 39.51L30.22 39.67L34.75 40.02L37.65 40.35L40.42 40.75L41.75 40.98L43.15 41.3L43.25 41.53L43.2 41.65L42.97 41.75L31.68 41.7L5.03 41.75ZM20.35 40.2L20.2 40.34L20 40.4L19.8 40.35L19.66 40.2L19.44 38.33L19.41 36.76L19.48 35.32L19.63 34L19.86 32.81L20.15 31.73L20.51 30.78L20.94 29.96L21.42 29.25L21.97 28.68L22.59 28.23L23.27 27.95L24 27.85L24.73 27.95L25.41 28.23L26.03 28.68L26.58 29.25L27.06 29.96L27.49 30.78L27.85 31.73L28.14 32.81L28.37 34L28.52 35.32L28.59 36.76L28.56 38.33L28.4 40L28.34 40.2L28.2 40.35L28 40.4L27.8 40.34L27.65 40.2L27.33 36.85L27.13 35.49L26.88 34.28L26.6 33.22L26.28 32.29L25.93 31.51L25.57 30.87L25.21 30.38L24.86 30.02L24.53 29.8L24.25 29.68L24 29.65L23.75 29.68L23.47 29.8L23.14 30.02L22.79 30.38L22.43 30.87L22.07 31.51L21.72 32.29L21.4 33.22L21.12 34.28L20.87 35.49L20.67 36.85L20.4 40ZM33.51 12.32L33.28 12.53L32.98 12.6L32.68 12.51L32.47 12.28L32.37 11.5L32.38 11.02L32.44 10.56L32.65 9.71L33.13 8.59L34.46 6.3L34.78 5.57L34.91 5.03L34.95 4.39L34.8 2.98L34.84 2.88L35.02 2.8L35.12 2.84L35.53 3.32L35.99 4.16L36.12 4.58L36.24 5.42L36.23 5.82L36.09 6.59L35.66 7.62L34.56 9.38L34.09 10.26L33.75 11.23L33.6 12.02Z`,star:`M24 3L24.47 5.98L24.87 8.96L25.2 11.96L25.45 14.96L25.64 17.97L25.75 20.99L25.78 24L25.75 27.01L25.64 30.03L25.45 33.04L25.2 36.04L24.87 39.04L24.47 42.02L24 45L23.53 42.02L23.13 39.04L22.8 36.04L22.55 33.04L22.36 30.03L22.25 27.01L22.22 24L22.25 20.99L22.36 17.97L22.55 14.96L22.8 11.96L23.13 8.96L23.53 5.98L24 3ZM3 24L5.98 24.47L8.96 24.87L11.96 25.2L14.96 25.45L17.97 25.64L20.99 25.75L24 25.78L27.01 25.75L30.03 25.64L33.04 25.45L36.04 25.2L39.04 24.87L42.02 24.47L45 24L42.02 23.53L39.04 23.13L36.04 22.8L33.04 22.55L30.03 22.36L27.01 22.25L24 22.22L20.99 22.25L17.97 22.36L14.96 22.55L11.96 22.8L8.96 23.13L5.98 23.53L3 24ZM31.78 16.22L28.08 19.16L25.72 21.25L23.44 23.44L21.25 25.72L19.16 28.08L16.22 31.78L19.92 28.84L22.28 26.75L24.56 24.56L26.75 22.28L28.84 19.92L31.78 16.22ZM16.22 16.22L19.16 19.92L21.25 22.28L23.44 24.56L25.72 26.75L28.08 28.84L31.78 31.78L28.84 28.08L26.75 25.72L24.56 23.44L22.28 21.25L19.92 19.16L16.22 16.22Z`,snow:`M24.69 24.4L24.4 24.69L24 24.8L23.6 24.69L23.31 24.4L23.2 24L23.11 17.67L23.12 12.92L23.33 8.17L23.65 5L23.7 4.82L23.82 4.7L24 4.65L24.18 4.7L24.3 4.82L24.35 5L24.54 6.58L24.77 9.75L24.9 14.5L24.8 24ZM24.61 13.78L24.64 14.12L24.5 14.42L24.22 14.61L23.88 14.64L23.58 14.5L20.52 11.96L19.73 11.14L18.99 10.25L18.61 9.67L18.65 9.47L18.73 9.41L18.84 9.4L19.98 9.96L21.41 10.91L24.42 13.5ZM24.12 14.64L23.78 14.61L23.5 14.42L23.36 14.12L23.39 13.78L23.58 13.5L26.59 10.91L27.53 10.26L28.53 9.68L29.16 9.4L29.35 9.47L29.4 9.56L29.39 9.67L28.65 10.71L27.48 11.96L24.42 14.5ZM24 24.8L23.6 24.69L23.31 24.4L23.2 24L23.31 23.6L23.6 23.31L29.04 20.06L33.16 17.69L37.38 15.51L40.28 14.2L40.45 14.15L40.63 14.2L40.76 14.32L40.8 14.5L40.76 14.68L40.63 14.8L39.35 15.76L36.72 17.54L32.68 20.03L24.4 24.69ZM33.16 19.42L32.88 19.61L32.54 19.64L32.24 19.5L32.05 19.22L32.02 18.88L32.69 14.97L33 13.87L33.41 12.79L33.72 12.17L33.91 12.1L34 12.14L34.06 12.23L34.15 13.5L34.04 15.21L33.3 19.12ZM32.16 19.42L32.02 19.12L32.05 18.78L32.24 18.5L32.54 18.36L32.88 18.39L36.63 19.7L37.66 20.18L38.66 20.76L39.22 21.17L39.27 21.27L39.2 21.46L39.11 21.5L37.84 21.38L36.17 20.99L32.44 19.61ZM23.31 24.4L23.2 24L23.31 23.6L23.6 23.31L24 23.2L24.4 23.31L29.93 26.4L34.04 28.78L38.05 31.34L39.35 32.24L40.76 33.32L40.8 33.5L40.76 33.68L40.63 33.8L40.45 33.85L40.28 33.8L38.82 33.17L35.96 31.79L31.78 29.53L23.6 24.69ZM32.54 29.64L32.24 29.5L32.05 29.22L32.02 28.88L32.16 28.58L32.44 28.39L36.17 27.01L37.27 26.73L38.41 26.54L39.11 26.5L39.2 26.54L39.27 26.73L39.22 26.83L38.17 27.54L36.63 28.3L32.88 29.61ZM32.05 28.78L32.24 28.5L32.54 28.36L32.88 28.39L33.16 28.58L33.3 28.88L34.04 32.79L34.14 33.92L34.13 35.08L34.06 35.77L33.91 35.9L33.8 35.89L33.72 35.83L33.19 34.67L32.69 33.03L32.02 29.12ZM23.31 23.6L23.6 23.31L24 23.2L24.4 23.31L24.69 23.6L24.8 24L24.89 30.33L24.88 35.08L24.67 39.83L24.54 41.42L24.3 43.18L24.18 43.3L24 43.35L23.82 43.3L23.7 43.18L23.65 43L23.46 41.42L23.23 38.25L23.1 33.5L23.2 24ZM23.39 34.22L23.36 33.88L23.5 33.58L23.78 33.39L24.12 33.36L24.42 33.5L27.48 36.04L28.27 36.86L29.01 37.75L29.39 38.33L29.4 38.44L29.27 38.59L29.16 38.6L28.02 38.04L26.59 37.09L23.58 34.5ZM23.88 33.36L24.22 33.39L24.5 33.58L24.64 33.88L24.61 34.22L24.42 34.5L21.41 37.09L20.47 37.74L19.47 38.32L18.84 38.6L18.65 38.53L18.6 38.44L18.61 38.33L19.35 37.29L20.52 36.04L23.58 33.5ZM24 23.2L24.4 23.31L24.69 23.6L24.8 24L24.69 24.4L24.4 24.69L18.96 27.94L14.84 30.31L10.62 32.49L9.18 33.17L7.55 33.85L7.37 33.8L7.24 33.68L7.2 33.5L7.24 33.32L7.37 33.2L8.65 32.24L11.28 30.46L15.32 27.97L23.6 23.31ZM14.84 28.58L15.12 28.39L15.46 28.36L15.76 28.5L15.95 28.78L15.98 29.12L15.31 33.03L15 34.13L14.59 35.21L14.28 35.83L14.09 35.9L14 35.86L13.94 35.77L13.85 34.5L13.96 32.79L14.7 28.88ZM15.84 28.58L15.98 28.88L15.95 29.22L15.76 29.5L15.46 29.64L15.12 29.61L11.37 28.3L10.34 27.82L9.34 27.24L8.78 26.83L8.74 26.63L8.8 26.54L8.89 26.5L10.16 26.62L11.83 27.01L15.56 28.39ZM24.69 23.6L24.8 24L24.69 24.4L24.4 24.69L24 24.8L23.6 24.69L18.07 21.6L13.96 19.22L9.95 16.66L7.37 14.8L7.24 14.68L7.2 14.5L7.24 14.32L7.37 14.2L7.55 14.15L7.72 14.2L9.18 14.83L12.04 16.21L16.22 18.47L24.4 23.31ZM15.46 18.36L15.76 18.5L15.95 18.78L15.98 19.12L15.84 19.42L15.56 19.61L11.83 20.99L10.73 21.27L9.59 21.46L8.89 21.5L8.8 21.46L8.73 21.27L8.78 21.17L9.83 20.46L11.37 19.7L15.12 18.39ZM15.95 19.22L15.76 19.5L15.46 19.64L15.12 19.61L14.84 19.42L14.7 19.12L13.96 15.21L13.86 14.08L13.87 12.92L13.94 12.23L14.09 12.1L14.2 12.11L14.28 12.17L14.81 13.33L15.31 14.97L15.98 18.88Z`,cave:`M4.29 41.19L4.16 41.31L3.98 41.35L3.81 41.29L3.69 41.16L3.64 38.57L3.73 36.23L3.9 33.96L4.14 31.76L4.45 29.63L4.83 27.57L5.27 25.6L5.78 23.7L6.35 21.88L6.98 20.14L7.68 18.48L8.43 16.91L9.25 15.43L10.13 14.04L11.07 12.74L12.07 11.54L13.12 10.43L14.24 9.43L15.41 8.53L16.64 7.74L17.92 7.07L19.25 6.51L20.63 6.07L22.05 5.75L23.51 5.56L25 5.5L26.4 5.57L27.76 5.78L29.09 6.13L30.36 6.6L31.59 7.2L32.76 7.92L33.88 8.76L34.94 9.7L35.94 10.75L36.89 11.89L37.78 13.13L38.62 14.46L39.4 15.88L40.13 17.38L40.8 18.96L41.41 20.62L41.97 22.36L42.47 24.17L42.92 26.06L43.31 28.01L43.92 32.1L44.13 34.24L44.28 36.43L44.36 38.68L44.31 41.16L44.19 41.29L44.02 41.35L43.84 41.31L43.71 41.19L43.65 41.02L43.05 36.56L42.32 32.35L41.44 28.41L40.93 26.56L39.81 23.08L39.18 21.46L37.83 18.48L37.1 17.12L36.34 15.86L35.54 14.69L34.71 13.62L33.86 12.65L32.98 11.79L32.07 11.02L31.14 10.35L30.19 9.79L29.21 9.33L28.2 8.97L27.17 8.71L26.1 8.55L25 8.5L23.76 8.55L22.56 8.7L21.39 8.95L20.26 9.3L19.17 9.75L18.1 10.29L17.06 10.93L16.06 11.66L15.08 12.5L14.13 13.43L13.22 14.46L12.34 15.59L11.5 16.82L10.69 18.14L9.93 19.56L9.2 21.07L8.51 22.68L7.87 24.37L7.27 26.15L6.22 29.99L5.76 32.03L4.98 36.36L4.35 41.02ZM14.27 41.13L14.17 41.25L14.02 41.3L13.87 41.27L13.75 41.17L13.5 39.54L13.33 36.69L13.4 34.01L13.51 32.73L13.89 30.32L14.47 28.11L15.23 26.1L16.17 24.3L17.29 22.74L17.9 22.05L18.56 21.42L19.26 20.85L19.99 20.36L20.76 19.93L21.56 19.58L22.38 19.31L23.23 19.11L24.11 18.99L25 18.95L25.9 19L26.76 19.13L27.59 19.36L28.38 19.67L29.12 20.07L29.82 20.54L30.47 21.09L31.07 21.7L31.62 22.38L32.12 23.12L32.99 24.76L33.36 25.66L33.96 27.59L34.4 29.71L34.67 31.99L34.78 34.42L34.73 36.98L34.5 39.65L34.3 41.02L34.25 41.17L34.13 41.27L33.98 41.3L33.83 41.25L33.73 41.13L33.7 40.98L33.68 38.27L33.58 35.71L33.36 33.3L33.02 31.07L32.55 29.02L32.28 28.07L31.64 26.34L31.28 25.56L30.89 24.84L30.04 23.59L29.58 23.06L28.6 22.18L27.52 21.56L26.94 21.34L25.68 21.08L25 21.05L24.29 21.08L22.94 21.32L21.67 21.8L20.46 22.51L19.33 23.46L18.28 24.65L17.32 26.08L16.88 26.88L16.1 28.67L15.75 29.65L15.16 31.79L14.92 32.94L14.56 35.41L14.44 36.72L14.3 40.98ZM21 21L21.47 23.13L21.64 24.56L21.69 26L21.64 27.44L21.47 28.87L21 31L20.53 28.87L20.36 27.44L20.31 26L20.36 24.56L20.53 23.13L21 21ZM28 21L28.43 22.49L28.59 23.5L28.64 24.5L28.59 25.5L28.43 26.51L28 28L27.57 26.51L27.41 25.5L27.36 24.5L27.41 23.5L27.57 22.49L28 21ZM18.9 41.67L18.8 41.5L18.9 41.33L19.83 41.1L21.5 40.85L23.17 40.72L24.83 40.72L26.5 40.85L28.17 41.1L29.1 41.33L29.2 41.5L29.1 41.67L28.17 41.9L26.5 42.15L24.83 42.28L23.17 42.28L21.5 42.15L19.83 41.9L19 41.7Z`,spring:`M41.09 31.91L41.14 31.76L41.25 31.66L41.4 31.63L41.55 31.68L42.1 32.46L42.39 33.21L42.53 34L42.5 34.81L42.32 35.62L41.98 36.43L41.49 37.21L40.87 37.96L40.11 38.68L39.24 39.36L38.25 40.01L37.15 40.6L35.95 41.15L34.66 41.65L33.3 42.09L31.86 42.46L30.36 42.78L28.81 43.03L27.23 43.21L25.62 43.31L24 43.35L22.38 43.31L20.77 43.21L19.19 43.03L17.64 42.78L16.14 42.46L14.7 42.09L13.34 41.65L12.05 41.15L10.85 40.6L9.75 40.01L8.76 39.36L7.89 38.68L7.13 37.96L6.51 37.21L6.02 36.43L5.68 35.62L5.5 34.81L5.47 34L5.61 33.21L5.9 32.46L6.45 31.68L6.6 31.63L6.75 31.66L6.86 31.76L6.91 31.91L6.64 32.76L6.53 33.39L6.53 34L6.64 34.58L6.86 35.15L7.2 35.71L7.66 36.26L8.24 36.8L8.94 37.32L9.75 37.81L10.67 38.28L11.69 38.71L14.02 39.46L15.3 39.77L18.05 40.26L19.5 40.43L22.48 40.63L25.52 40.63L27.02 40.55L29.95 40.26L31.36 40.04L33.98 39.46L36.31 38.71L37.33 38.28L38.25 37.81L39.06 37.32L39.76 36.8L40.34 36.26L40.8 35.71L41.14 35.15L41.36 34.58L41.47 34L41.47 33.39L41.36 32.76L41.12 32.06ZM33.2 31.81L33.27 31.62L33.46 31.58L33.87 31.91L34.12 32.24L34.28 32.61L34.36 33L34.34 33.41L34.22 33.81L34.02 34.2L33.37 34.92L32.46 35.58L31.9 35.88L30.63 36.41L29.15 36.85L28.36 37.03L26.67 37.3L24.9 37.43L23.1 37.43L21.33 37.3L20.48 37.18L18.85 36.85L17.37 36.41L16.1 35.88L15.54 35.58L14.63 34.92L14.27 34.57L13.98 34.2L13.78 33.81L13.66 33.41L13.64 33L13.72 32.61L13.88 32.24L14.13 31.91L14.45 31.64L14.64 31.57L14.79 31.7L14.8 31.81L14.55 32.22L14.36 32.76L14.36 33L14.53 33.44L14.94 33.89L15.63 34.34L17.15 34.93L19.15 35.38L21.49 35.66L23.16 35.74L24.84 35.74L27.32 35.59L29.56 35.25L30.85 34.93L31.93 34.55L32.75 34.12L33.3 33.67L33.47 33.44L33.64 33L33.58 32.51L33.25 31.9ZM15.25 27.97L15.15 28.2L14.9 28.23L14.8 28.15L14.13 27.54L13.61 26.85L13.22 26.12L12.94 25.37L12.78 24.59L12.72 23.81L12.74 23.04L12.84 22.27L13.22 20.79L13.75 19.38L15.14 16.22L15.52 15.1L15.64 14.56L15.71 13.51L15.64 12.97L15.48 12.41L14.8 11.04L14.81 10.94L14.87 10.85L15.06 10.81L15.8 11.36L16.32 11.94L16.72 12.57L16.99 13.24L17.16 13.94L17.23 14.65L17.2 15.37L16.95 16.8L16.51 18.19L14.9 22.1L14.53 23.31L14.42 23.9L14.35 25.1L14.43 25.73L14.59 26.38L15.2 27.85ZM24.25 27.97L24.15 28.2L24.03 28.25L23.8 28.15L23.16 27.52L22.65 26.83L22.28 26.09L22.01 25.33L21.86 24.55L21.8 23.76L21.82 22.96L21.92 22.16L22.27 20.56L24.05 14.88L24.42 13.18L24.54 12.3L24.6 10.44L24.53 9.45L24.38 8.4L23.8 5.98L23.92 5.82L24.02 5.8L24.18 5.92L24.89 6.98L25.42 8.08L25.82 9.17L26.1 10.25L26.27 11.32L26.33 12.37L26.31 13.39L26.21 14.38L25.82 16.27L25.28 18.02L23.84 21.85L23.45 23.19L23.33 23.84L23.28 25.1L23.37 25.74L23.54 26.4L24.2 27.85ZM33.25 27.97L33.23 28.1L33.03 28.25L32.8 28.15L32.13 27.54L31.61 26.85L31.22 26.12L30.94 25.37L30.78 24.59L30.72 23.81L30.74 23.04L30.84 22.27L31.22 20.79L31.75 19.38L33.14 16.22L33.52 15.1L33.64 14.56L33.71 13.51L33.64 12.97L33.48 12.41L32.8 11.04L32.81 10.94L32.96 10.8L33.06 10.81L33.8 11.36L34.32 11.94L34.72 12.57L34.99 13.24L35.16 13.94L35.23 14.65L35.2 15.37L34.95 16.8L34.51 18.19L32.9 22.1L32.53 23.31L32.42 23.9L32.35 25.1L32.43 25.73L32.59 26.38L33.2 27.85Z`,bee:`M14.45 29.39L14.2 29.57L13.89 29.59L13.61 29.45L13.43 29.2L13.41 28.89L13.56 27.83L13.9 26.79L14.41 25.84L15.05 24.97L15.82 24.2L16.69 23.52L17.65 22.93L18.69 22.43L19.8 22.02L20.95 21.69L22.15 21.45L23.38 21.3L24.62 21.24L25.88 21.26L27.13 21.37L28.36 21.56L29.57 21.84L30.74 22.22L31.86 22.69L32.91 23.25L33.9 23.91L34.79 24.67L35.58 25.54L36.25 26.51L36.77 27.58L37.15 29L36.77 30.42L36.25 31.49L35.58 32.46L34.79 33.33L33.9 34.09L32.91 34.75L31.86 35.31L30.74 35.78L29.57 36.16L28.36 36.44L27.13 36.63L25.88 36.74L24.62 36.76L23.38 36.7L22.15 36.55L20.95 36.31L19.8 35.98L18.69 35.57L17.65 35.07L16.69 34.48L15.82 33.8L15.05 33.03L14.41 32.16L13.9 31.21L13.56 30.17L13.41 29.11L13.43 28.8L13.61 28.55L13.89 28.41L14.2 28.43L14.45 28.61L14.59 28.89L14.82 29.82L15.16 30.62L15.62 31.35L16.18 32L16.84 32.59L17.59 33.1L18.43 33.55L19.34 33.93L20.32 34.24L21.35 34.47L22.42 34.64L23.51 34.72L24.63 34.74L25.74 34.68L26.84 34.55L27.92 34.34L28.96 34.07L29.95 33.72L30.89 33.31L31.75 32.83L32.52 32.3L33.2 31.7L33.78 31.05L34.26 30.34L34.85 29L34.26 27.66L33.78 26.95L33.2 26.3L32.52 25.7L31.75 25.17L30.89 24.69L29.95 24.28L28.96 23.93L27.92 23.66L26.84 23.45L25.74 23.32L24.62 23.26L23.51 23.28L22.42 23.36L21.35 23.53L20.32 23.76L19.34 24.07L18.43 24.45L17.59 24.9L16.84 25.41L16.18 26L15.62 26.65L15.16 27.38L14.82 28.18L14.59 29.11ZM20.57 22.25L20.75 22.07L21 22L21.25 22.07L21.43 22.25L21.67 23.58L21.88 25.75L22 29L21.95 31.17L21.79 33.33L21.5 35.5L21.43 35.75L21.25 35.93L21 36L20.75 35.93L20.57 35.75L20.33 34.42L20.12 32.25L20 29L20.05 26.83L20.21 24.67L20.5 22.5ZM27.57 21.75L27.75 21.57L28 21.5L28.25 21.57L28.43 21.75L28.67 23.17L28.88 25.5L29 29L28.95 31.33L28.79 33.67L28.5 36L28.43 36.25L28.25 36.43L28 36.5L27.75 36.43L27.57 36.25L27.33 34.83L27.12 32.5L27 29L27.05 26.67L27.21 24.33L27.5 22ZM23.24 20.74L23.33 20.89L23.34 21.08L23.26 21.24L23.11 21.33L21.66 21.16L20.47 20.87L19.36 20.5L18.33 20.05L17.38 19.54L16.51 18.96L15.73 18.34L15.03 17.66L14.41 16.95L13.88 16.21L13.43 15.44L13.06 14.66L12.78 13.86L12.58 13.06L12.47 12.27L12.44 11.48L12.49 10.72L12.64 9.97L12.86 9.26L13.18 8.59L13.59 7.97L14.08 7.42L14.66 6.94L15.32 6.55L16.05 6.25L16.91 6.06L17.76 6.09L18.49 6.2L19.18 6.38L19.84 6.62L20.45 6.92L21.55 7.7L22.04 8.17L22.86 9.23L23.5 10.44L23.75 11.09L24.14 12.47L24.26 13.19L24.4 14.69L24.41 15.47L24.3 17.05L24.04 18.67L23.85 19.48L23.62 20.29L23.25 21.25L23.09 21.34L22.91 21.34L22.75 21.25L22.66 21.09L23.02 18.51L23.12 16.97L23.09 15.5L22.8 13.45L22.46 12.23L22 11.13L21.44 10.19L20.77 9.4L20 8.78L19.58 8.53L18.65 8.16L18.14 8.04L17.09 7.94L16.16 8.25L15.75 8.49L15.4 8.79L14.82 9.52L14.61 9.96L14.33 10.97L14.27 11.54L14.34 12.75L14.67 14.04L15.27 15.35L16.17 16.64L16.73 17.26L17.38 17.86L18.1 18.43L18.92 18.96L19.82 19.46L20.8 19.9L23.08 20.66ZM25.28 21.21L25.13 21.32L24.95 21.35L24.79 21.28L24.68 21.13L24.71 19.91L24.84 18.88L25.24 16.91L25.5 15.97L26.15 14.2L26.94 12.59L27.86 11.15L28.37 10.5L29.46 9.36L30.05 8.87L31.29 8.07L31.94 7.76L32.62 7.53L33.3 7.37L34 7.29L34.71 7.3L35.42 7.39L36.12 7.56L36.81 7.83L37.59 8.25L38.17 8.9L38.57 9.52L38.85 10.18L39.03 10.86L39.09 11.56L39.05 12.25L38.91 12.94L38.69 13.61L38.39 14.27L38.01 14.91L37.05 16.15L35.85 17.3L34.44 18.35L33.66 18.83L31.97 19.7L31.07 20.07L29.16 20.7L27.14 21.14L26.1 21.28L24.87 21.32L24.72 21.21L24.65 21.05L24.68 20.87L24.79 20.72L26.93 20.19L28.8 19.59L30.54 18.85L32.12 17.99L33.53 17.04L34.74 16.04L35.73 15L36.48 13.95L36.97 12.95L37.12 12.48L37.21 11.6L37.07 10.8L36.9 10.42L36.41 9.75L35.54 9.37L35.06 9.24L34.09 9.16L33.11 9.3L32.61 9.46L31.6 9.95L30.59 10.66L29.61 11.59L28.68 12.73L27.81 14.06L27.03 15.57L26.35 17.25L25.8 19.08L25.35 21.05ZM14.81 25.68L14.93 25.88L14.94 26.11L14.82 26.31L14.62 26.43L14.39 26.44L13.35 26.2L11.98 25.62L11.19 25.14L10.49 24.61L9.59 23.76L7.55 21.48L6.92 20.99L6.32 20.68L6.26 20.44L6.43 20.26L7.19 20.36L8.07 20.78L8.89 21.4L10.98 23.44L11.87 24.19L12.54 24.65L13.28 25.06L14.61 25.56Z`,butterfly:`M24.25 23.32L24.05 23.4L23.85 23.37L23.68 23.25L23.6 23.05L24.11 21.33L24.68 19.87L25.3 18.49L25.96 17.18L26.66 15.95L28.16 13.7L29.76 11.75L30.59 10.89L32.28 9.41L33.14 8.8L34 8.26L34.85 7.81L35.71 7.44L36.56 7.16L37.41 6.97L38.24 6.88L39.06 6.89L39.86 7.01L40.63 7.25L41.35 7.61L42.01 8.08L42.58 8.67L43.12 9.44L43.49 10.45L43.73 11.4L43.85 12.35L43.87 13.31L43.78 14.26L43.58 15.19L43.3 16.11L42.91 17L42.44 17.86L41.88 18.69L41.25 19.49L40.53 20.25L39.74 20.96L38.88 21.64L37.95 22.27L36.96 22.85L35.9 23.39L34.79 23.87L33.61 24.29L32.38 24.66L31.1 24.96L29.77 25.2L28.39 25.37L26.97 25.47L25.5 25.48L24.01 25.4L23.81 25.35L23.66 25.21L23.6 25.01L23.65 24.81L23.79 24.66L26.85 24.26L29.48 23.73L31.87 23.01L34.02 22.11L35 21.61L36.77 20.5L38.26 19.29L39.46 17.99L40.38 16.65L40.73 15.97L41.2 14.6L41.33 13.91L41.38 13.23L41.37 12.54L41.27 11.86L41.1 11.18L40.88 10.56L40.66 10.26L40.37 9.96L39.7 9.54L38.84 9.33L38.34 9.32L37.17 9.48L35.83 9.94L35.11 10.28L33.6 11.2L32.02 12.44L30.42 13.98L28.83 15.82L27.28 17.97L25.79 20.41L24.37 23.15ZM23.76 26.32L23.63 26.16L23.6 25.96L23.68 25.76L23.84 25.63L25.3 25.63L26.52 25.73L28.8 26.06L29.85 26.29L31.8 26.85L33.52 27.57L34.29 27.99L35.63 28.93L36.2 29.46L36.71 30.03L37.13 30.64L37.48 31.29L37.74 31.97L37.9 32.68L37.97 33.41L37.94 34.16L37.82 34.91L37.6 35.67L37.28 36.42L36.88 37.17L36.39 37.92L35.73 38.74L34.97 39.29L34.27 39.66L33.56 39.91L32.84 40.06L32.12 40.09L31.43 40.01L30.75 39.84L30.1 39.59L29.49 39.26L28.35 38.4L27.33 37.34L26.87 36.75L26.01 35.45L25.27 34.05L24.39 31.81L23.8 29.54L23.68 28.8L23.62 27.87L23.74 27.7L23.93 27.61L24.13 27.62L24.3 27.74L25.04 29.97L25.91 32.03L26.99 33.98L27.8 35.14L28.67 36.16L29.56 36.98L30.46 37.59L31.33 37.95L32.16 38.07L32.57 38.03L33.42 37.77L34.27 37.26L35.08 36.1L35.63 34.96L35.88 33.93L35.88 32.99L35.64 32.1L35.42 31.66L34.8 30.79L33.88 29.94L32.68 29.13L31.2 28.38L29.45 27.71L28.48 27.41L26.34 26.87L23.96 26.4ZM24.3 16.27L24.12 16.38L23.91 16.39L23.73 16.3L23.62 16.12L23.61 15.91L23.82 14.77L24.12 13.72L24.49 12.76L24.9 11.87L25.81 10.3L27.89 7.45L28.87 5.85L28.97 5.8L29.15 5.87L29.19 6.07L28.88 7.15L28.4 8.19L26.29 11.61L25.44 13.18L24.88 14.53L24.39 16.09ZM24.4 23.05L24.32 23.25L24.15 23.37L23.95 23.4L23.75 23.32L23.63 23.15L22.21 20.41L20.72 17.97L19.17 15.82L17.58 13.98L16.78 13.17L15.19 11.78L13.64 10.7L12.17 9.94L10.83 9.48L10.22 9.36L9.16 9.33L8.7 9.41L7.95 9.73L7.63 9.96L7.12 10.56L6.73 11.86L6.63 12.54L6.62 13.23L6.67 13.91L6.8 14.6L7.27 15.97L7.62 16.65L8.54 17.99L9.74 19.29L11.23 20.5L13 21.61L13.98 22.11L16.13 23.01L18.52 23.73L21.15 24.26L24.21 24.66L24.35 24.81L24.4 25.01L24.34 25.21L24.19 25.35L22.5 25.48L21.03 25.47L19.61 25.37L18.23 25.2L16.9 24.96L15.62 24.66L14.39 24.29L13.21 23.87L12.1 23.39L11.04 22.85L10.05 22.27L9.12 21.64L8.26 20.96L7.47 20.25L6.75 19.49L6.12 18.69L5.56 17.86L5.09 17L4.7 16.11L4.42 15.19L4.22 14.26L4.13 13.31L4.15 12.35L4.27 11.4L4.51 10.45L4.88 9.44L5.42 8.67L5.99 8.08L6.65 7.61L7.37 7.25L8.14 7.01L8.94 6.89L9.76 6.88L10.59 6.97L11.44 7.16L12.29 7.44L13.15 7.81L14 8.26L15.72 9.41L17.41 10.89L19.05 12.69L20.6 14.79L22.04 17.18L22.7 18.49L23.32 19.87L23.89 21.33L24.37 22.85ZM24.16 25.63L24.32 25.76L24.4 25.96L24.37 26.16L24.24 26.32L24.04 26.4L21.66 26.87L19.52 27.41L17.64 28.04L16.02 28.75L15.32 29.13L14.12 29.94L13.2 30.79L12.58 31.66L12.36 32.1L12.12 32.99L12.12 33.93L12.37 34.96L12.92 36.1L13.73 37.26L14.58 37.77L15.43 38.03L15.84 38.07L16.67 37.95L17.54 37.59L18.44 36.98L19.33 36.16L20.2 35.14L21.01 33.98L22.09 32.03L22.96 29.97L23.7 27.74L23.87 27.62L24.07 27.61L24.26 27.7L24.38 27.87L24.32 28.8L24.04 30.3L23.35 32.57L22.37 34.76L21.57 36.12L21.13 36.75L20.17 37.9L19.65 38.4L18.51 39.26L17.9 39.59L17.25 39.84L16.57 40.01L15.88 40.09L15.16 40.06L14.44 39.91L13.73 39.66L13.03 39.29L12.27 38.74L11.61 37.92L11.12 37.17L10.72 36.42L10.4 35.67L10.18 34.91L10.06 34.16L10.03 33.41L10.1 32.68L10.26 31.97L10.52 31.29L10.87 30.64L11.29 30.03L11.8 29.46L12.37 28.93L13.71 27.99L15.31 27.19L17.14 26.55L19.2 26.06L21.48 25.73L23.96 25.6ZM24.38 16.12L24.27 16.3L24.09 16.39L23.88 16.38L23.7 16.27L23.12 14.53L22.56 13.18L21.71 11.61L19.6 8.19L18.99 6.8L18.8 5.97L18.93 5.81L19.13 5.85L19.91 7.15L21.95 9.95L22.88 11.45L23.51 12.76L23.88 13.72L24.18 14.77L24.39 15.91ZM24 14L24.5 18.91L24.68 22.2L24.74 25.5L24.68 28.8L24.5 32.09L24 37L23.5 32.09L23.32 28.8L23.26 25.5L23.32 22.2L23.5 18.91L24 14Z`,dragonfly:`M24 8L24.57 15.89L24.77 21.19L24.84 26.5L24.77 31.81L24.57 37.11L24 45L23.43 37.11L23.23 31.81L23.16 26.5L23.23 21.19L23.43 15.89L24 8ZM26.6 9L26.53 9.58L26.34 10.13L26.03 10.62L25.62 11.03L25.13 11.34L24.58 11.53L24 11.6L23.42 11.53L22.87 11.34L22.38 11.03L21.97 10.62L21.66 10.13L21.47 9.58L21.4 9L21.47 8.42L21.66 7.87L21.97 7.38L22.38 6.97L22.87 6.66L23.42 6.47L24 6.4L24.58 6.47L25.13 6.66L25.62 6.97L26.03 7.38L26.34 7.87L26.53 8.42L26.6 9ZM24.06 16.35L23.88 16.33L23.73 16.22L23.65 16.06L23.67 15.88L24.67 14.88L25.63 14.1L26.61 13.38L27.63 12.73L29.71 11.61L31.81 10.72L33.91 10.06L35.94 9.63L36.92 9.5L38.78 9.39L40.48 9.49L41.25 9.62L41.98 9.8L42.65 10.04L43.26 10.34L43.81 10.71L44.27 11.17L44.64 11.71L44.87 12.33L44.94 13.11L44.7 13.85L44.37 14.41L43.94 14.9L43.45 15.33L42.28 16.02L40.9 16.56L39.35 16.97L37.65 17.28L34.87 17.59L31.91 17.76L27.89 17.85L24.02 17.85L23.84 17.81L23.71 17.69L23.65 17.52L23.69 17.34L23.81 17.21L23.98 17.15L32.79 16.23L36.5 15.73L38.17 15.41L39.66 15.03L40.93 14.59L41.46 14.35L42.3 13.83L42.61 13.57L42.98 13.04L43.06 12.89L42.95 12.59L42.61 12.18L41.91 11.78L40.86 11.45L39.52 11.25L37.94 11.21L36.18 11.34L34.28 11.65L32.29 12.16L31.28 12.49L29.23 13.3L27.2 14.32L26.19 14.92L24.22 16.27ZM23.82 20.3L23.69 20.17L23.65 19.99L23.7 19.82L23.83 19.69L24.95 19.6L25.91 19.6L27.86 19.71L30.79 20.11L33.6 20.76L36.19 21.61L38.43 22.62L39.68 23.37L40.71 24.18L41.13 24.61L41.48 25.07L41.75 25.57L41.92 26.12L41.97 26.7L41.75 27.49L41.15 28.04L40.62 28.36L40.04 28.59L39.44 28.73L38.18 28.8L37.52 28.74L36.17 28.47L34.77 28.02L33.31 27.43L31.83 26.71L29.58 25.48L26.61 23.66L23.82 21.8L23.7 21.67L23.65 21.5L23.7 21.32L23.83 21.2L24 21.15L24.18 21.2L29.46 23.9L32.49 25.34L34.63 26.21L36.58 26.8L37.73 27L38.71 27.02L39.5 26.88L40.25 26.51L40.17 26.6L40.1 26.28L39.77 25.78L39.11 25.15L38.67 24.82L37.59 24.14L36.29 23.47L33.99 22.52L32.29 21.94L29.58 21.21L27.71 20.82L25.84 20.54L23.99 20.35ZM24.33 15.88L24.35 16.06L24.27 16.22L24.12 16.33L23.94 16.35L21.81 14.92L20.8 14.32L18.77 13.3L16.72 12.49L15.71 12.16L13.72 11.65L12.75 11.47L10.92 11.25L9.24 11.21L7.78 11.33L6.57 11.6L6.09 11.78L5.39 12.18L5.05 12.59L4.94 12.89L5.02 13.04L5.39 13.57L5.7 13.83L6.54 14.35L7.07 14.59L8.34 15.03L9.83 15.41L11.5 15.73L15.21 16.23L24.02 17.15L24.19 17.21L24.31 17.34L24.35 17.52L24.29 17.69L24.16 17.81L23.04 17.86L20.11 17.85L15.09 17.72L12.18 17.5L9.48 17.13L7.85 16.78L7.1 16.56L5.72 16.02L4.55 15.33L4.06 14.9L3.63 14.41L3.3 13.85L3.06 13.11L3.13 12.33L3.36 11.71L3.73 11.17L4.19 10.71L4.74 10.34L5.35 10.04L6.02 9.8L6.75 9.62L8.35 9.41L10.13 9.42L12.06 9.63L14.09 10.06L16.19 10.72L17.24 11.13L19.34 12.14L21.39 13.38L22.37 14.1L23.33 14.88L24.22 15.73ZM24.17 19.69L24.3 19.82L24.35 19.99L24.31 20.17L24.18 20.3L20.29 20.82L18.42 21.21L16.6 21.68L14.85 22.22L13.21 22.82L11.71 23.47L10.41 24.14L9.33 24.82L8.52 25.47L8.03 26.05L7.9 26.28L7.83 26.6L7.75 26.51L8.17 26.75L8.87 26.97L9.76 27.03L10.82 26.92L12.69 26.44L14.06 25.95L15.51 25.34L18.54 23.9L23.82 21.2L24 21.15L24.17 21.2L24.3 21.32L24.35 21.5L24.3 21.67L23.51 22.27L22.11 23.19L18.42 25.48L16.17 26.71L13.96 27.74L11.83 28.47L10.48 28.74L9.18 28.8L8.56 28.73L7.96 28.59L7.38 28.36L6.85 28.04L6.25 27.49L6.03 26.7L6.08 26.12L6.25 25.57L6.52 25.07L6.87 24.61L7.29 24.18L8.32 23.37L9.57 22.62L11.02 21.93L12.64 21.3L14.4 20.76L16.26 20.3L18.18 19.95L20.14 19.71L22.09 19.6L23.99 19.65Z`,squirrel:`M30.97 41.4L30.77 41.33L30.64 41.17L30.6 40.97L30.67 40.77L33.2 39.04L34.24 38.18L35.19 37.26L36.04 36.3L36.81 35.29L37.48 34.24L38.08 33.16L38.58 32.05L39.01 30.91L39.36 29.75L39.62 28.57L39.81 27.38L39.91 26.19L39.94 24.99L39.89 23.8L39.76 22.62L39.55 21.45L39.26 20.3L38.9 19.17L38.45 18.08L37.93 17.01L37.32 15.98L36.63 14.98L35.86 14.03L35 13.13L33.88 12.26L32.79 11.65L32.26 11.44L31.27 11.2L30.8 11.16L29.95 11.22L29.56 11.31L28.86 11.61L28.29 12.04L27.86 12.6L27.58 13.28L27.5 13.68L27.51 14.56L27.6 15.06L27.77 15.59L28.4 16.96L28.37 17.16L28.23 17.32L28.04 17.4L27.84 17.37L27.16 16.7L26.73 16.12L26.4 15.51L26.15 14.9L25.99 14.27L25.91 13.65L25.92 13.03L26.02 12.43L26.19 11.84L26.45 11.29L26.78 10.78L27.17 10.31L27.64 9.89L28.16 9.52L28.73 9.22L29.35 8.98L30.01 8.81L30.7 8.71L31.43 8.68L32.19 8.73L32.96 8.87L33.75 9.08L34.55 9.39L35.36 9.78L36.16 10.26L37 10.87L38.12 11.88L39.13 12.98L40.03 14.14L40.82 15.37L41.5 16.66L42.07 17.99L42.53 19.36L42.87 20.76L43.11 22.17L43.23 23.6L43.24 25.03L43.15 26.46L42.94 27.87L42.63 29.26L42.21 30.63L41.69 31.95L41.07 33.24L40.34 34.47L39.51 35.64L38.59 36.74L37.57 37.76L36.46 38.7L35.26 39.54L33.98 40.28L32.61 40.9L31.17 41.36ZM31.24 41.18L31.11 41.28L30.96 41.3L30.82 41.24L30.72 41.11L30.66 40.02L30.68 39.08L30.89 36.35L31.66 29.79L31.76 27.65L31.7 26.31L31.5 25.02L31.14 23.76L30.57 22.51L29.71 21.07L29.71 20.91L29.8 20.78L29.93 20.71L30.09 20.71L30.88 21.3L31.46 21.87L31.97 22.48L32.42 23.13L32.8 23.81L33.37 25.25L33.57 26L33.82 27.55L33.87 28.34L33.84 29.96L33.54 32.43L33.21 34.11L32.8 35.8L31.3 41.04ZM9.42 21.26L9.24 21.44L8.98 21.5L8.74 21.42L8.56 21.24L8.43 20.28L8.5 18.9L8.61 18.25L8.96 17L9.47 15.87L10.13 14.85L10.51 14.38L11.36 13.56L12.3 12.87L13.31 12.34L14.38 11.95L15.49 11.73L16.61 11.66L17.17 11.69L18.28 11.89L18.82 12.05L19.33 12.26L20.27 12.8L20.68 13.12L21.41 13.86L21.73 14.27L22.25 15.14L22.8 16.56L23.03 17.56L23.15 18.59L23.16 19.62L23.09 20.65L22.92 21.67L22.66 22.65L22.37 23.34L22.15 23.48L21.89 23.49L21.66 23.37L21.52 23.15L21.62 21.04L21.48 19.24L21.32 18.38L21.09 17.57L20.79 16.82L20.43 16.15L19.78 15.3L19.01 14.65L18.08 14.21L16.95 13.98L16.16 13.96L15.36 14.05L14.16 14.38L13.01 14.95L11.95 15.76L11.02 16.82L10.26 18.14L9.88 19.18L9.5 21.02ZM8.51 21.07L8.54 20.81L8.69 20.61L8.93 20.51L9.19 20.54L10.5 21.74L11.19 22.28L13.38 23.71L14.26 24.37L15.04 25.23L15.47 25.97L15.78 26.83L15.89 27.32L16.02 28.4L16.04 29.71L15.91 31.78L15.54 34.32L14.35 39.96L14.3 40.76L14.45 41.51L14.38 41.74L14.21 41.9L13.99 41.95L13.76 41.88L13.45 41.51L13.23 40.93L13.12 40.27L13.09 39.52L13.19 37.78L13.68 33.45L13.88 30.96L13.95 28.5L13.81 27.32L13.54 26.52L13.14 25.91L12.57 25.34L10.89 23.98L10.23 23.38L9.23 22.25L8.61 21.31ZM21.53 23.16L21.51 22.9L21.62 22.67L21.84 22.53L22.1 22.51L23.1 23.11L23.83 23.66L25.17 24.85L26.36 26.15L27.39 27.53L28.26 28.99L28.96 30.51L29.51 32.08L29.89 33.67L30.11 35.28L30.16 36.08L30.15 37.69L29.99 39.27L29.85 40.05L29.45 41.56L29.36 41.78L29.17 41.92L28.94 41.95L28.72 41.86L28.58 41.67L28.4 38.47L28.11 36.3L27.82 34.87L27.45 33.47L26.74 31.4L25.83 29.36L24.69 27.36L23.31 25.37L21.67 23.38ZM10.88 42.02L10.75 41.8L10.88 41.58L12.83 41.28L16.5 40.94L20.17 40.77L23.83 40.77L27.5 40.94L31.17 41.28L33 41.55L33.13 41.58L33.25 41.8L33.13 42.02L31.17 42.32L27.5 42.66L23.83 42.83L20.17 42.83L16.5 42.66L12.83 42.32L11 42.05ZM17.43 13.26L17.24 13.44L16.99 13.5L16.74 13.43L16.56 13.24L16.45 12.52L16.44 12.05L16.53 11.18L16.72 10.39L17 9.67L17.53 8.72L18.11 7.9L19.62 6.04L20.31 4.83L20.55 4.75L20.74 4.92L20.77 5.42L20.69 6.14L20.37 7.14L19.91 8.03L18.69 9.85L18.24 10.63L17.76 11.85L17.5 13.01ZM15.6 17.7L15.47 18.26L15.32 18.51L14.86 18.87L14.3 19L13.74 18.87L13.28 18.51L13.13 18.26L13 17.7L13.13 17.14L13.28 16.89L13.74 16.53L14.3 16.4L14.86 16.53L15.11 16.68L15.47 17.14L15.6 17.7ZM17.03 28.6L17.23 28.67L17.36 28.83L17.4 29.03L17.33 29.23L16.74 29.66L15.87 30.11L15.03 30.4L14.21 30.54L13.43 30.54L12.7 30.42L12.02 30.18L11.42 29.85L10.9 29.45L10.44 28.99L9.86 28.24L9.41 27.43L9.25 27.03L9.35 26.8L9.47 26.75L9.6 26.77L11.04 27.92L11.7 28.37L12.37 28.72L13.07 28.97L13.85 29.1L14.78 29.08L15.51 28.97L16.83 28.64Z`,pin:`M24.6 42.99L24.52 43.29L24.31 43.52L24.01 43.6L23.71 43.52L23.48 43.31L20.22 38.34L14.07 29.51L12.51 26.94L11.63 25.24L10.92 23.52L10.38 21.76L10.03 19.92L9.94 18.97L9.91 17.97L10.01 15.88L10.34 13.9L10.89 12.08L11.64 10.42L12.57 8.93L13.66 7.61L14.89 6.46L16.24 5.49L17.68 4.7L19.2 4.09L20.77 3.65L22.37 3.39L24 3.3L25.63 3.39L27.23 3.65L28.8 4.09L30.32 4.7L31.76 5.49L33.11 6.46L34.34 7.61L35.43 8.93L36.36 10.42L37.11 12.08L37.66 13.9L37.99 15.88L38.09 17.97L37.97 19.92L37.82 20.85L37.37 22.65L37.08 23.52L36.37 25.24L35 27.79L33.34 30.38L27.78 38.34L24.52 43.31L24.29 43.52L23.99 43.6L23.69 43.52L23.48 43.29L23.4 42.99L23.48 42.69L25.01 39.98L26.51 37.51L31.21 30.26L32.83 27.64L34.15 25.2L34.84 23.62L35.12 22.84L35.56 21.27L35.72 20.48L35.83 19.67L35.91 18.03L35.78 16.13L35.46 14.43L34.97 12.9L34.33 11.52L33.54 10.3L32.63 9.22L31.62 8.29L30.5 7.5L29.3 6.86L28.04 6.35L26.72 5.99L25.37 5.77L24 5.7L22.63 5.77L21.28 5.99L19.96 6.35L18.7 6.86L17.5 7.5L16.38 8.29L15.37 9.22L14.46 10.3L13.67 11.52L13.03 12.9L12.54 14.43L12.22 16.13L12.09 18.03L12.17 19.67L12.28 20.48L12.63 22.06L13.16 23.62L13.85 25.2L15.17 27.64L16.79 30.26L21.49 37.51L22.99 39.98L24.52 42.69ZM29.3 17.5L29.22 18.42L28.98 19.31L28.59 20.15L28.06 20.91L27.75 21.25L27.41 21.56L26.65 22.09L25.81 22.48L24.92 22.72L24 22.8L23.08 22.72L22.19 22.48L21.35 22.09L20.59 21.56L20.25 21.25L19.94 20.91L19.41 20.15L19.02 19.31L18.78 18.42L18.7 17.5L18.78 16.58L19.02 15.69L19.41 14.85L19.94 14.09L20.25 13.75L20.96 13.16L21.76 12.7L22.63 12.38L23.54 12.22L24 12.2L24.46 12.22L25.37 12.38L26.24 12.7L27.04 13.16L27.75 13.75L28.34 14.46L28.59 14.85L28.98 15.69L29.22 16.58L29.3 17.5ZM27.5 17.5L27.45 16.89L27.17 16.02L26.87 15.49L26.47 15.03L26.01 14.63L25.48 14.33L24.61 14.05L24 14L23.09 14.12L22.52 14.33L21.99 14.63L21.53 15.03L21.13 15.49L20.83 16.02L20.55 16.89L20.5 17.5L20.55 18.11L20.71 18.7L20.97 19.25L21.53 19.97L21.99 20.37L22.52 20.67L23.39 20.95L24 21L24.61 20.95L25.2 20.79L25.75 20.53L26.47 19.97L26.87 19.51L27.17 18.98L27.45 18.11L27.5 17.5Z`},n6=e=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${t6[e]}"/></svg>`,r6=e=>document.getElementById(e),J=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r},i6=(e,t,n=`btn`)=>{let r=J(`button`,n,e);return r.type=`button`,r.onclick=t,r},a6=e=>{let t=J(`i`,`medal`);return t.style.setProperty(`--n`,String(e)),t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,[`未得到`,`铜牌`,`银牌`,`金牌`][e]),t},o6=e=>e>=60?`${Math.floor(e/60)}:${(e%60).toFixed(2).padStart(5,`0`)}`:e.toFixed(2),s6=class{constructor(){G(this,`onDeed`,()=>{}),G(this,`timers`,[]),G(this,`shown`,{quest:``,deed:``,time:``,count:``,aim:``,seeds:-1,breath:-1}),G(this,`seedTimer`,0),G(this,`gainTimer`,0),r6(`deed`).addEventListener(`click`,()=>this.onDeed()),r6(`seedbox`).insertAdjacentHTML(`afterbegin`,n6(`seed`))}goal(e,t){let n=`${e}|${t}`;if(n===this.shown.quest)return;this.shown.quest=n;let r=r6(`quest`);r.classList.toggle(`on`,e!==``),r.children[0].textContent=e,r.children[1].textContent=t,r.classList.remove(`new`),r.offsetWidth,r.classList.add(`new`)}seeds(e,t,n){if(e===this.shown.seeds&&!n)return;this.shown.seeds=e;let r=r6(`seedbox`);r.lastElementChild.textContent=`${e}`,r.title=`风种 ${e} / ${t}`,n&&(r.classList.remove(`pop`),r.offsetWidth,r.classList.add(`pop`,`on`),clearTimeout(this.seedTimer),this.seedTimer=window.setTimeout(()=>r.classList.remove(`on`),4e3))}combo(e){let t=r6(`combo`);e<3?t.classList.remove(`on`):(t.textContent=`连风 ×${e}`,t.classList.remove(`on`),t.offsetWidth,t.classList.add(`on`))}deed(e,t=``,n=!1,r=`bell`){let i=`${e}|${t}`;if(i===this.shown.deed)return;this.shown.deed=i;let a=r6(`deed`);a.classList.toggle(`on`,e!==``),a.classList.toggle(`locked`,n),a.disabled=e===``||n,e&&(a.querySelector(`.g`).style.setProperty(`--n`,r===`fire`?`14`:`11`),a.querySelector(`b`).textContent=e,a.querySelector(`small`).textContent=t)}trial(e){r6(`race`).hidden=!e,r6(`hud`).classList.toggle(`racing`,e!==null),e?(this.shown.time=``,r6(`race`).querySelector(`h3`).textContent=e.title,r6(`race-quit`).onclick=e.quit,r6(`race-again`).onclick=e.again,this.say([e.how],3600)):this.count(``)}pace(e,t,n,r,i){let a=`${Math.max(0,e).toFixed(1)}|${t}|${r?.medal??0}|${i===null?``:i.toFixed(1)}|${n.toFixed(2)}`;if(a===this.shown.time)return;this.shown.time=a;let o=r6(`race`);o.querySelector(`b`).textContent=o6(Math.max(0,e)).slice(0,-1),o.querySelector(`span`).textContent=t;let s=o.querySelector(`em`),c=r?.medal??0;s.dataset.n!==String(c)&&(s.dataset.n=String(c),s.replaceChildren(...r?[a6(c),r.time.toFixed(1)]:[`还能完成`]));let l=o.querySelector(`u`);l.textContent=i===null?``:`${i<=0?`领先影子`:`落后影子`} ${Math.abs(i).toFixed(1)} 秒`,l.classList.toggle(`good`,i!==null&&i<=0),o.querySelector(`.fill`).style.transform=`scaleX(${n})`}count(e){if(e===this.shown.count)return;this.shown.count=e;let t=r6(`count`);t.textContent=e,t.classList.remove(`on`),e&&(t.offsetWidth,t.classList.add(`on`))}aim(e){let t=r6(`aimer`),n=e?`${e.x.toFixed(3)}|${e.y.toFixed(3)}|${e.text}|${e.inside}`:``;n!==this.shown.aim&&(this.shown.aim=n,t.classList.toggle(`on`,e!==null),e&&(t.style.transform=`translate(${(e.x*innerWidth).toFixed(1)}px,${(e.y*innerHeight).toFixed(1)}px)`,t.classList.toggle(`edge`,!e.inside),t.firstElementChild.style.transform=`rotate(${e.angle.toFixed(3)}rad)`,t.lastElementChild.textContent=e.text))}breath(e,t,n,r){let i=Math.round(e*200)/2,a=document.querySelector(`.fly circle`),o=a.closest(`.fly`);i!==this.shown.breath&&(this.shown.breath=i,a.style.strokeDasharray=`${i} 200`),o.classList.toggle(`air`,r),o.classList.toggle(`full`,e>.995),o.classList.toggle(`skim`,t>.3&&e<.995),o.classList.toggle(`low`,n||e<.2)}say(e,t=3800,n){this.hush();let r=r6(`say`);e.forEach((e,n)=>this.timers.push(window.setTimeout(()=>{r.textContent=e,r.classList.remove(`on`),r.offsetWidth,r.classList.add(`on`),r.style.setProperty(`--hold`,`${t}ms`)},n*t))),this.timers.push(window.setTimeout(()=>{r.classList.remove(`on`),n?.()},e.length*t))}hush(){for(let e of this.timers)clearTimeout(e);this.timers=[],r6(`say`).classList.remove(`on`)}cut(){let e=r6(`cut`);e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`)}scene(e){document.body.classList.toggle(`scene`,e)}title(e,t,n=5200){let r=r6(`gain`);r.children[0].textContent=e,r.children[1].textContent=t,r.classList.remove(`on`),r.offsetWidth,r.classList.add(`on`),clearTimeout(this.gainTimer),this.gainTimer=window.setTimeout(()=>r.classList.remove(`on`),n)}verdict(e){let t=r6(`verdict`);if(t.hidden=!e,document.body.classList.toggle(`judged`,e!==null),!e)return;let n=J(`div`),r=J(`div`,`row-end`);if(n.append(J(`small`,``,e.title),J(`h2`,``,e.head)),e.time>0){let t=J(`p`,`time`);t.append(J(`b`,``,o6(e.time)),` 秒`),n.append(t)}for(let t of e.lines)n.append(J(`p`,``,t));e.actions.forEach(([e,t],n)=>r.append(i6(e,t,n?`btn quiet`:`btn`))),n.append(r),t.replaceChildren(a6(e.medal),n),r.firstElementChild.focus({preventScroll:!0})}get judging(){return!r6(`verdict`).hidden}frame(e){let t=r6(`found`),n=e.join(`　`);t.textContent!==n&&(t.textContent=n),t.classList.toggle(`on`,n!==``)}};function c6(e,t){let n=J(`div`,`tabs`),r=J(`section`);n.setAttribute(`role`,`tablist`);let i=t=>{for(let e of n.children)e.setAttribute(`aria-selected`,String(e.dataset.id===t));r.replaceChildren(...e.find(e=>e.id===t).body()),r.scrollTop=0,r.style.animation=`none`,r.offsetWidth,r.style.animation=``};for(let t of e){let e=J(`button`);e.type=`button`,e.setAttribute(`role`,`tab`),e.dataset.id=t.id,e.innerHTML=`${n6(t.icon)}<span>${t.name}</span>`,e.onclick=()=>i(t.id),n.append(e)}return i(t),{nodes:[n,r],go:i}}var l6=(e=new Date)=>e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate(),u6=e=>`${Math.floor(e/100)%100} 月 ${e%100} 日`;function d6(e,t){let n=e*0x9e3779b1>>>0||1,r=()=>(n^=n<<13,n>>>=0,n^=n>>>17,n^=n<<5,(n>>>=0)/4294967296),i=[[0,-40],[40,-300],[-120,-20],[150,-400],[220,-60],[110,90],[240,-640],[-160,-300]],a=i[Math.floor(r()*i.length)],[o,s]=a,c=r()*Math.PI*2,l=(r()-.5)*.9,u=0,d=[],f=q(o,s,4),p=0,m=0,h=0,g=t.height(o,s)+4,_=11+Math.floor(r()*4);for(let e=0;e<_;e++){r()<.35&&(l=(r()-.5)*1.1);let n=34+r()*16,i=c+l,f=1/0;for(let e of[0,.25,-.25,.5,-.5,.75,-.75]){let r=c+l+e,u=o+Math.sin(r)*n,d=s+Math.cos(r)*n,p=Math.abs(t.height(u,d)-t.height(o,s)),m=Math.abs(e)*14+Math.max(0,p-8)*6+Math.max(0,Math.hypot(u-a[0],d-a[1])-170)*.8;m<f&&(f=m,i=r)}m+=Math.abs(i-c),c=i,o+=Math.sin(c)*n,s+=Math.cos(c)*n;let v=t.at(o,s);u>0?u--:r()<.22&&e<_-3&&e>0&&(u=2);let y=v.y+(u>0?12+r()*6:v.water===null?3:1.4),b=g+n*.42,x=y>b?b:Math.max(y,g-n*.5),S=Math.max(x,v.y+(v.water===null?2.6:1.2));h+=Math.max(0,S-g),g=S,d.push(f3(o,s,g)),p+=n}let v=Math.round((2.2+p/27.5+m*.35+h*.03)*2)/2;return{kind:`race`,start:f,knots:d,r:6,pace:[v,Math.round(v*1.28),Math.round(v*2.4)]}}var f6=[{id:`echo`,mark:`听水`,line:`石头也会做梦，梦里全是水声。`,x:-317,z:289,y:47,yaw:1.4,light:[.11,.13,.14]},{id:`breath`,mark:`缓息`,line:`走到最高处，是为了把呼吸放慢。`,x:-285.5,z:583,yaw:.6},{id:`home`,mark:`归处`,line:`写下这行字的人，后来学会了回家。`,x:-900,z:-1034,yaw:.4},{id:`calm`,mark:`不急`,line:`海底没有路，鱼也不着急。`,x:71,z:-521,y:-9,yaw:2.6,light:[.34,.72,.76]},{id:`lamp`,mark:`留灯`,line:`灯是给归人的，也给还不想归的人。`,x:583,z:-238,yaw:3},{id:`rain`,mark:`记雨`,line:`树替我记着，那一年的雨。`,x:-347,z:52,yaw:-.8,light:[.3,.34,.3]},{id:`tide`,mark:`又生`,line:`浪把昨天擦掉，又送来今天。`,x:246,z:-703,yaw:2.2}],p6=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function m6(e){let t=new od(1,12),n=t.getAttribute(`position`),r=new F,i=t.getAttribute(`uv`);for(let t=0;t<n.count;t++){r.fromBufferAttribute(n,t);let a=.55+.45/Math.max(Math.abs(r.x),Math.abs(r.y)*.96,Math.abs(r.z));r.multiplyScalar(a);let o=.05*Math.sin(r.x*5+e)*Math.sin(r.y*4.2+e*2)+.03*Math.sin(r.y*11+r.z*9+e*3)+.016*Math.sin(r.x*23+r.y*19);r.multiplyScalar(1+o);let s=Math.max(0,r.y);r.set(r.x*(.4-.07*s*s),r.y*.66+.4+.05*r.x*Math.sin(e*7),r.z*.17*(1-.18*s)),r.z<-.105&&(r.z=-.105+(r.z+.105)*.12),n.setXYZ(t,r.x,r.y,r.z),i.setXY(t,.5-r.x/.8,(r.y+.1)/1.2)}return t.computeVertexNormals(),t}function h6(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=384;let r=n.getContext(`2d`),i=()=>{r.globalCompositeOperation=`source-over`,r.globalAlpha=1,r.fillStyle=`#000`,r.fillRect(0,0,256,384),r.fillStyle=r.strokeStyle=`#fff`,r.font=`400 92px Kuangye, "Songti SC", serif`,r.textAlign=`center`,r.textBaseline=`middle`,[...e].forEach((e,t)=>r.fillText(e,128,128+t*104)),r.lineWidth=3.4,r.lineCap=`round`,r.beginPath(),r.moveTo(84,318),r.bezierCurveTo(116,300,140,334,168,312),r.bezierCurveTo(184,298,166,284,158,298),r.stroke(),r.globalCompositeOperation=`destination-out`;for(let e=0;e<90;e++)r.globalAlpha=.5,r.beginPath(),r.arc(p6(e,t)*256,70+p6(t,e)*270,.6+2.2*p6(e,e+t),0,7),r.fill()};i();let a=new cu(n);return a.colorSpace=pt,a.anisotropy=4,document.fonts?.load(`92px Kuangye`,e).then(()=>{i(),a.needsUpdate=!0}).catch(()=>{}),a}var g6=class{constructor(e,t){G(this,`at`,[]),G(this,`lit`,[]),G(this,`meshes`,[]),f6.forEach((n,r)=>{let i=t.at(n.x,n.z,n.y).ground,a={value:0},o=h6(n.mark,r+1),s=new ud({color:new R(.21,.203,.188),roughness:.92,emissiveMap:o,emissive:new R(1,1,1)});s.customProgramCacheKey=()=>`stone-letter`,s.onBeforeCompile=e=>{e.uniforms.lit=a,e.uniforms.place={value:new F(...n.light??[1,1,1])},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRock;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRock = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec3 vRock; uniform float lit; uniform vec3 place;
          float h3( vec3 p ) { return fract( sin( dot( p, vec3( 12.9898, 78.233, 37.719 ) ) ) * 43758.5453 ); }
          float n3( vec3 p ) { vec3 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f );
            return mix( mix( mix( h3( i ), h3( i + vec3( 1, 0, 0 ) ), f.x ), mix( h3( i + vec3( 0, 1, 0 ) ), h3( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
              mix( mix( h3( i + vec3( 0, 0, 1 ) ), h3( i + vec3( 1, 0, 1 ) ), f.x ), mix( h3( i + vec3( 0, 1, 1 ) ), h3( i + vec3( 1 ) ), f.x ), f.y ), f.z ); }`).replace(`#include <map_fragment>`,`
          float face = smoothstep( -.06, -.09, vRock.z ), cut = texture2D( emissiveMap, vEmissiveMapUv ).r * face;
          float speck = n3( vRock * 9. ) * .5 + n3( vRock * 34. ) * .3 + n3( vRock * 120. ) * .2;
          float moss = smoothstep( .40, .60, n3( vRock * 6. + 3. ) * .7 + .3 * speck + .30 * ( .25 - vRock.y ) ) * ( 1. - cut );
          diffuseColor.rgb *= .55 + .95 * speck;
          diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .055, .085, .022 ) * ( .6 + speck ), moss );
          diffuseColor.rgb *= 1. - .62 * cut;`).replace(`#include <normal_fragment_maps>`,`
          {
            vec3 dx = dFdx( vViewPosition ), dy = dFdy( vViewPosition );
            float deep = -cut * .010 + speck * .012 + moss * .010;
            float hx = dFdx( deep ), hy = dFdy( deep );
            vec3 r1 = cross( dy, normal ), r2 = cross( normal, dx ); float det = dot( dx, r1 );
            vec3 g2 = sign( det ) * ( hx * r1 + hy * r2 );
            normal = normalize( abs( det ) * normal + g2 );
          }`).replace(`#include <aomap_fragment>`,`reflectedLight.directDiffuse *= place; reflectedLight.indirectDiffuse *= place; reflectedLight.directSpecular *= place; reflectedLight.indirectSpecular *= place;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance = vec3( 1., .66, .30 ) * cut * lit * 2.6;`)};let c=new os(m6(r+1),s);c.position.set(n.x,i-.06,n.z),c.rotation.set(.05*(p6(r,3)-.5),n.yaw,.12*(p6(r,5)-.5)),c.name=`石笺 ${n.mark}`,e.add(c),this.meshes.push(c),this.lit.push(a),this.at.push(new F(n.x,i+.5,n.z))})}nearest(e){return this.at.reduce((t,n)=>n.distanceToSquared(e)<t.distanceToSquared(e)?n:t)}update(e,t,n){let r=-1;return this.at.forEach((i,a)=>{let o=i.distanceTo(t),s=this.lit[a];this.meshes[a].visible=i.distanceToSquared(n)<25600,o<3.4&&(r=a),s.value+=(+(o<5)-s.value)*(1-Math.exp(-e/.7))}),r}},_6=.14,v6=14,y6=.95,b6=(e,t)=>t<=0?0:t<=e[0]?3:t<=e[1]?2:+(t<=e[2]),x6=class{constructor(e,t){G(this,`course`,void 0),G(this,`points`,void 0),G(this,`faces`,[]),G(this,`start`,new F),G(this,`startYaw`,void 0),G(this,`state`,`ready`),G(this,`t`,-3),G(this,`count`,0),G(this,`need`,void 0),G(this,`hit`,void 0),G(this,`progress`,0),G(this,`close`,!1),G(this,`bird`,new F),G(this,`track`,null),G(this,`s`,0),G(this,`v`,14),G(this,`prev`,new F),G(this,`now`,new F),G(this,`tmp`,new F),this.course=e,this.points=e.knots.map(e=>p3(e,t)),p3(e.start,t,this.start);let n=this.points.length;for(let e=0;e<n;e++){let t=e?this.points[e-1]:this.start,r=this.points[Math.min(n-1,e+1)],i=new F().subVectors(r,t);i.y*=.6,this.faces.push(i.normalize())}this.hit=this.points.map(()=>!1),this.need=e.kind===`chase`?1:n,e.kind===`chase`&&(this.track=new m3(this.points,!0),this.track.at(0,this.bird));let r=this.points[0];this.startYaw=Math.atan2(this.start.x-r.x,this.start.z-r.z)}get limit(){return this.course.pace[2]}target(e){if(this.state===`done`||this.state===`fail`)return null;if(this.course.kind===`chase`)return this.bird;if(this.course.kind!==`gather`)return this.points[this.count]??null;let t=null,n=1/0;return this.points.forEach((r,i)=>{let a=r.distanceToSquared(e);!this.hit[i]&&a<n&&(n=a,t=r)}),t}update(e,t,n){if(this.state===`done`||this.state===`fail`)return;let r=this.t;if(this.t+=e,this.now.copy(t.pos),this.now.y+=y6,this.state===`ready`){Math.ceil(-r)!==Math.ceil(-this.t)&&this.t<0&&n.push(`tick`),this.t>=0&&(this.state=`go`,this.t=0,n.push(`go`)),this.prev.copy(this.now);return}let{kind:i,r:a}=this.course;if(i===`race`)for(;this.count<this.need&&this.crossed(this.count,a);)this.pass(this.count,n);else if(i===`land`){let e=this.points[this.count];t.mode===`ground`&&Math.hypot(t.pos.x-e.x,t.pos.z-e.z)<a&&this.pass(this.count,n)}else i===`gather`?this.points.forEach((e,t)=>{!this.hit[t]&&this.swept(this.points[t],a)&&this.pass(t,n)}):this.chase(e,a,n);i!==`chase`&&(this.progress=this.count/this.need),this.prev.copy(this.now),this.count>=this.need?(this.state=`done`,n.push(`finish`)):this.t>this.limit&&(this.state=`fail`,n.push(`fail`))}pass(e,t){this.hit[e]=!0,this.count++,t.push(`hit`)}crossed(e,t){let n=this.points[e],r=this.faces[e],i=this.tmp.subVectors(this.prev,n).dot(r),a=this.tmp.subVectors(this.now,n).dot(r);return i*a>0||i===a?!1:(this.tmp.lerpVectors(this.prev,this.now,i/(i-a)).sub(n),this.tmp.length()<t+.6)}swept(e,t){let n=this.tmp.subVectors(this.now,this.prev),r=n.lengthSq(),i=r>0?H(((e.x-this.prev.x)*n.x+(e.y-this.prev.y)*n.y+(e.z-this.prev.z)*n.z)/r,0,1):0;return this.tmp.lerpVectors(this.prev,this.now,i).distanceTo(e)<t}chase(e,t,n){let r=this.now.distanceTo(this.bird),i=r<8?25:r<t?15.5:r<40?11:6;this.v=W(this.v,i,.7,e),this.s+=this.v*e,this.track.at(this.s,this.bird),this.close=r<t;let a=Math.floor(this.progress*5);this.progress=H(this.progress+(this.close?e/v6*(r<8?1.25:1):-e/40),0,1),this.progress>=1?this.pass(0,n):Math.floor(this.progress*5)>a&&n.push(`hit`)}},S6=`wild-horizon:journey:1`,C6=()=>{try{return globalThis.localStorage??null}catch{return null}},w6=()=>({best:{},ghosts:{},seeds:new Uint8Array(b3),sights:new Set,stones:new Set,scarf:`sky`,outfit:`sky`,hair:`ebony`,places:new Set,spots:[],step:0,ended:!1,daily:{id:0,best:0,ghost:``,streak:0}}),T6=(e,t,n)=>typeof e==`number`&&Number.isFinite(e)&&e>=t&&e<=n?e:0,E6=e=>e&&typeof e==`object`?e:{},eb=e=>typeof e==`string`&&e.length<2200?e:``;function tb(e=C6()){let t=w6(),n={};try{n=E6(JSON.parse(e?.getItem(S6)??`{}`))}catch{return t}let r=E6(n.best),i=E6(n.ghosts),a=E6(n.daily);for(let e of g3){let n=T6(r[e.id],1,e.pace[2]);n&&(t.best[e.id]=n,t.ghosts[e.id]=eb(i[e.id]))}if(Array.isArray(n.seeds))for(let e of n.seeds)Number.isInteger(e)&&e>=0&&e<b3&&(t.seeds[e]=1);if(Array.isArray(n.sights))for(let e of n.sights)S3.some(t=>t.id===e)&&t.sights.add(e);if(C3.some(e=>e.id===n.scarf)&&(t.scarf=n.scarf),Array.isArray(n.stones))for(let e of n.stones)f6.some(t=>t.id===e)&&t.stones.add(e);if(w3.some(e=>e.id===n.outfit)&&(t.outfit=n.outfit),T3.some(e=>e.id===n.hair)&&(t.hair=n.hair),Array.isArray(n.places))for(let e of n.places.slice(0,64))typeof e==`string`&&e.length<12&&t.places.add(e);if(Array.isArray(n.spots))for(let e of n.spots.slice(0,24)){let n=E6(e);[n.x,n.y,n.z,n.yaw].every(e=>typeof e==`number`&&Number.isFinite(e)&&Math.abs(e)<4e3)&&typeof n.name==`string`&&n.name.length<24&&t.spots.push({name:n.name,x:n.x,y:n.y,z:n.z,yaw:n.yaw})}return t.step=T6(n.step,0,99),t.ended=n.ended===!0,t.daily={id:T6(a.id,20200101,21000101),best:T6(a.best,1,300),ghost:eb(a.ghost),streak:T6(a.streak,0,9999)},t}function nb(e,t=C6()){let n=[];e.seeds.forEach((e,t)=>{e&&n.push(t)});try{return t?.setItem(S6,JSON.stringify({...e,seeds:n,sights:[...e.sights],places:[...e.places],stones:[...e.stones]})),t!==null}catch{return!1}}function rb(e){let t=g3.map(t=>b6(t.pace,e.best[t.id]??0));return{bells:t.filter(e=>e>0).length,gold:t.filter(e=>e===3).length,silver:t.filter(e=>e>=2).length,seeds:e.seeds.reduce((e,t)=>e+t,0),sights:e.sights.size,ended:e.ended}}function ib(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new xo,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ab(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ab(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function ab(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new z(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var ob=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,sb={t:{value:0},day:{value:1}},cb=`
float hash(vec2 p){ p=fract(p*vec2(.1031,.103)); p+=dot(p,p.yx+33.3); return fract((p.x+p.y)*p.x); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }`,lb=e=>{e.setAttribute(`position`,new z(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3])},ub=(e,t,n,r)=>{let i=new Tc(new Float32Array(r*n),n).setUsage(yt);return e.setAttribute(t,i),i},db=(e,t)=>{let n=new _s({uniforms:sb,transparent:!0,depthWrite:!1,side:2,blending:1,vertexShader:`uniform float t, day;
${e}`,fragmentShader:`uniform float t, day;
${cb}
${t}`});return n.forceSinglePass=!0,n},fb=(e,t,n=6)=>{let r=new os(e,t);return r.frustumCulled=!1,r.renderOrder=n,r},pb=20,mb=class{constructor(){G(this,`mesh`,void 0),G(this,`g`,new gf),G(this,`at`,ub(this.g,`at`,4,pb)),G(this,`face`,ub(this.g,`face`,3,pb)),G(this,`state`,ub(this.g,`state`,4,pb)),G(this,`list`,[]);let e=[],t=[],n=[],r=r=>{let i=e.length/3;for(let[n,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(n,i,0),t.push(r);n.push(i,i+1,i+2,i,i+2,i+3)};r(0);for(let e=1;e<=26;e++)r(e);this.g.setAttribute(`position`,new z(new Float32Array(e),3)),this.g.setAttribute(`leaf`,new z(new Float32Array(t),1)),this.g.setIndex(n),this.g.instanceCount=0,this.mesh=fb(this.g,db(`
      attribute float leaf; attribute vec4 at, state; attribute vec3 face; varying vec2 p; varying vec4 s; varying float kind; varying float seed;
      void main(){
        s = state; kind = leaf; seed = at.x*.37 + at.z*.71;
        vec3 z = normalize(face), x = normalize(cross(abs(z.y) > .95 ? vec3(0.,0.,1.) : vec3(0.,1.,0.), z)), y = cross(z, x);
        float grow = 1. + state.y*.7;
        vec3 q;
        if (state.z > 1.5) { vec3 v = normalize(cameraPosition - at.xyz); x = normalize(cross(vec3(0.,1.,0.), v)); y = cross(v, x); z = v; }
        if (leaf < .5) { p = position.xy*1.3; q = at.xyz + (x*p.x + y*p.y)*at.w*grow; }
        else {
          float h = fract(leaf*.618 + seed), a = 6.2832*h + t*(.9 + .7*fract(leaf*.37))*(1. + state.y*2.), r = at.w*grow*(.93 + .13*sin(leaf*3.1 + t*1.3));
          vec3 c = at.xyz + (x*cos(a) + y*sin(a))*r + z*(sin(leaf*5.3 + t*1.7)*.35);
          float e = t*3.1 + leaf*2.; vec3 u = normalize(-x*sin(a) + y*cos(a) + z*.5*sin(e)), w = normalize(cross(u, z) + z*.8*cos(e));
          p = position.xy; q = c + (u*p.x*.21 + w*p.y*.105)*(state.z > 1.5 ? .7 : 1.25)*state.w;
        }
        gl_Position = projectionMatrix*viewMatrix*vec4(q, 1.);
      }`,`
      varying vec2 p; varying vec4 s; varying float kind; varying float seed;
      void main(){
        vec3 warm = vec3(1.,.55,.13), cool = vec3(.50,.80,1.), c = mix(cool, warm, s.x); float a = 0.;
        float fade = s.w*(1. - s.y);
        if (kind > .5) {
          float k = 1. - smoothstep(.72, 1., length(p*vec2(1., 1. + .7*p.x*p.x)));
          vec3 petal = mod(kind, 3.) < 1. ? vec3(.86,.44,.55) : mod(kind, 3.) < 2. ? vec3(.92,.86,.76) : vec3(.36,.52,.20);
          gl_FragColor = vec4(petal*(.12 + .95*day) + c*.25, k*fade); if (gl_FragColor.a < .02) discard;
        } else {
          float r = length(p), g = atan(p.y, p.x);
          if (s.z > 1.5) {
            float beat = .5 + .5*sin(t*3. + seed);
            float core = exp(-r*r*34.), halo = exp(-r*r*5.)*.42, ray = pow(max(0., cos(g*4. + t*.5)), 24.)*exp(-r*4.2)*.8;
            a = clamp(core*1.4 + halo*(.7+.3*beat) + ray, 0., 1.); c = mix(warm, vec3(1.,.96,.84), core)*(1.1 + 2.2*core);
          } else {
            float w = max(fwidth(r), .004), sum = 0.;
            for (int i = 0; i < 5; i++) {
              float f = float(i), at = 1. + (.018 + .010*f)*sin(g*(2. + f) + t*(1.3 + .35*f)*(mod(f, 2.) < .5 ? 1. : -1.) + f*2.1 + seed) - .012*f;
              float wide = max(.0085 - .0007*f, w*.8), d = abs(r - at);
              // 每股气流都有头有尾，绕着环流动。
              float run = .35 + .65*smoothstep(.0, .9, .5 + .5*sin(g*(1. + mod(f, 3.)) - t*(1.9 + .4*f) + f*1.7));
              sum += exp(-d*d/(wide*wide))*run*(1. - .12*f);
            }
            float haze = exp(-pow((r - .985)/.085, 2.))*.30, film = smoothstep(1., .5, r)*0.;
            float wisp = smoothstep(.55, .98, r)*(1. - smoothstep(.98, 1.02, r))*vnoise(vec2(g*5. + t*1.2, r*7. - t*1.6))*.30;
            float beat = .75 + .25*sin(t*4.);
            a = clamp(sum*1.05 + (haze*1.7 + wisp*1.3)*mix(.6, 1., s.x*beat) + film, 0., 1.);
            if (s.z > .5) { float ripple = fract(t*.45); a = clamp(a + exp(-pow((r - ripple)/.03, 2.))*(1. - ripple)*.7*s.x + (1. - smoothstep(0., 1., r))*.16, 0., 1.); }
            c = mix(c, vec3(1.,.97,.9), smoothstep(.55, 1.5, sum)*.8)*(.95 + .75*s.x + .6*sum*s.x);
          }
          a *= fade*mix(.62, 1., s.x);
          if (a < .004) discard;
          gl_FragColor = vec4(c*mix(.62, 1.25, day), a);
        }
        ${ob}
      }`))}set(e,t,n,r){this.list.length=0,e.slice(0,pb).forEach((e,i)=>this.list.push({p:e,f:r===`pad`?new F(0,1,0):t[i],r:n,look:r,hot:0,gone:0,show:0,hit:!1}))}clear(){for(let e of this.list)e.hit=!0}update(e,t,n,r){let i=0;this.list.forEach((a,o)=>{n?.[o]&&(a.hit=!0),a.gone=a.hit?Math.min(1,a.gone+e*1.7):0;let s=r||o-t<5?1:0;a.show=W(a.show,s,.35,e),a.hot=W(a.hot,r||o===t?1:0,.16,e),a.gone>=1||a.show<.01||(this.at.setXYZW(i,a.p.x,a.p.y+(a.look===`pad`?.16:0),a.p.z,a.look===`orb`?2.3:a.r),this.face.setXYZ(i,a.f.x,a.f.y,a.f.z),this.state.setXYZW(i,a.hot,1-(1-a.gone)**2,a.look===`pad`?1:a.look===`orb`?2:0,a.show*(r||o===t?1:Math.max(.35,1-(o-t)*.17))),i++)}),this.g.instanceCount=i,this.mesh.visible=i>0,this.at.needsUpdate=this.face.needsUpdate=this.state.needsUpdate=!0}},hb=class{constructor(e){G(this,`mesh`,void 0),G(this,`at`,void 0),G(this,`look`,void 0);let t=new gf;lb(t),this.at=ub(t,`at`,3,e),this.look=ub(t,`look`,2,e),t.instanceCount=e,this.mesh=fb(t,db(`
      attribute vec3 at; attribute vec2 look; varying vec2 p; varying vec2 k; varying float s;
      void main(){
        k = look; s = fract(at.x*.137 + at.z*.311);
        vec3 c = at; c.y += .16*sin(t*1.4 + s*40.); c.x += .10*sin(t*.9 + s*20.);
        vec3 v = cameraPosition - c; float d = length(v); v /= d;
        // 远处保持一个看得见的亮点，近处是一朵蒲公英。
        float size = max(.62, d*.0062)*(1. - smoothstep(420., 620., d))*look.y;
        vec3 x = normalize(cross(vec3(0.,1.,0.), v)), y = cross(v, x); p = position.xy; float a = .35*sin(t*.8 + s*30.); mat2 r = mat2(cos(a), -sin(a), sin(a), cos(a)); vec2 q = r*p;
        gl_Position = projectionMatrix*viewMatrix*vec4(c + (x*q.x + y*q.y)*size, 1.);
      }`,`
      varying vec2 p; varying vec2 k; varying float s;
      void main(){
        float r = length(p), g = atan(p.y, p.x), w = max(fwidth(r), .01);
        float core = exp(-r*r*46.), halo = exp(-r*r*7.)*.42;
        float n = 13., id = floor(g/6.2832*n + .5), da = abs(g - id*6.2832/n)*r, len = .62 + .16*fract(id*.61 + s);
        float ray = (1. - smoothstep(.008, .008 + w*1.5, da))*(1. - smoothstep(len - .05, len, r))*smoothstep(.05, .2, r)*.6;
        vec2 tip = vec2(cos(id*6.2832/n), sin(id*6.2832/n))*len; float puff = exp(-dot(p - tip, p - tip)*150.)*.85;
        float a = clamp(core*1.3 + halo*(.8 + .2*sin(t*3. + s*30.)) + ray + puff, 0., 1.);
        vec3 warm = mix(vec3(1.,.74,.34), vec3(1.,.97,.86), clamp(core + puff*.7 + ray, 0., 1.)), cold = vec3(.70,.88,1.);
        a *= mix(.34, 1., k.x); if (a < .005) discard;
        gl_FragColor = vec4(mix(cold, warm, k.x)*(1. + 1.6*core + .5*puff)*mix(.62, 1.3, day), a);
        ${ob}
      }`))}},gb=64,_b=class{constructor(e){G(this,`group`,new tc),G(this,`at`,void 0),G(this,`state`,void 0),G(this,`leaves`,void 0),G(this,`near`,{value:new F}),G(this,`tall`,{value:200});let t=new gf,n=new fu(1,1,1,40,1,!0);t.index=n.index;for(let e of[`position`,`normal`,`uv`])t.setAttribute(e,n.getAttribute(e));this.at=ub(t,`at`,4,e),this.state=ub(t,`state`,2,e),t.instanceCount=e;let r=db(`
      attribute vec4 at; attribute vec2 state; varying vec2 st; varying float face, up, near; varying vec2 s;
      void main(){
        s = state; st = uv; up = uv.y;
        float wake = state.x, wide = mix(.42, 8.5*(1. + .16*sin(uv.y*9. - t*.8)) + 3.*uv.y, wake);
        vec3 q = at.xyz + vec3(position.x*wide, uv.y*at.w, position.z*wide);
        q.x += wake*1.4*sin(uv.y*7. + t*.7); q.z += wake*1.4*cos(uv.y*6. + t*.6);
        vec3 v = cameraPosition - q; near = length(v.xz);
        face = abs(dot(normalize(v.xz), normalize(position.xz)));
        gl_Position = projectionMatrix*viewMatrix*vec4(q, 1.);
      }`,`
      varying vec2 st; varying float face, up, near; varying vec2 s;
      // 绕一圈正好接上的噪声，看不到接缝。
      float ring(vec2 p, float n){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float l=mod(i.x,n), r=mod(i.x+1.,n);
        return mix(mix(hash(vec2(l,i.y)),hash(vec2(r,i.y)),f.x),mix(hash(vec2(l,i.y+1.)),hash(vec2(r,i.y+1.)),f.x),f.y); }
      void main(){
        float a; vec3 c;
        float ends = smoothstep(0., .03, up)*(1. - smoothstep(.35, 1., up));
        if (s.x < .5) { a = pow(face, 2.2)*ends*.62*(.85 + .15*sin(t*1.8))*smoothstep(8., 40., near); c = vec3(1.,.80,.48)*1.35; }
        else {
          float swirl = st.x + up*1.7 - t*.035, rise = up*24. - t*1.1;
          float n = ring(vec2(swirl*9., rise*.55), 9.), m = ring(vec2(swirl*31., rise*.9 + 9.), 31.), w = ring(vec2(swirl*83., rise*1.5 + 3.), 83.);
          float streak = smoothstep(.34, .8, n)*(.25 + .75*smoothstep(.3, .9, m))*(.55 + .45*w);
          a = (streak*.30 + .016)*smoothstep(.02, .9, face)*ends*smoothstep(14., 90., near)*(gl_FrontFacing ? 1. : .4)*mix(.45, 1., day);
          c = mix(vec3(.72,.90,1.), vec3(1.,.97,.88), streak)*1.15;
        }
        a *= s.y; if (a < .004) discard;
        gl_FragColor = vec4(c*mix(.34, 1., day), a);
        ${ob}
      }`);this.group.add(fb(t,r,6));let i=new gf;lb(i);let a=ub(i,`id`,1,gb);for(let e=0;e<gb;e++)a.setX(e,e);i.instanceCount=gb;let o=db(`
      attribute float id; uniform vec3 near; uniform float tall; varying vec2 p; varying float k, f;
      void main(){
        float h = fract(id*.6180), u = fract(h + t*(.05 + .03*fract(id*.37))), a = id*2.4 + t*(1.5 + fract(id*.73)) + u*12.;
        float r = 2.5 + 6.*fract(id*.271) + 3.*u; k = mod(id, 4.); f = smoothstep(0., .04, u)*(1. - smoothstep(.6, 1., u));
        vec3 c = near + vec3(cos(a)*r, u*tall, sin(a)*r); float e = t*4. + id*1.7;
        vec3 x = normalize(vec3(-sin(a), .5 + .5*sin(e), cos(a))), y = normalize(cross(x, vec3(cos(e), .3, sin(e)))); p = position.xy;
        gl_Position = projectionMatrix*viewMatrix*vec4(c + x*p.x*.22 + y*p.y*.11, 1.);
      }`,`
      varying vec2 p; varying float k, f;
      void main(){ float a = (1. - smoothstep(.7, 1., length(p*vec2(1., 1. + .7*p.x*p.x))))*f; if (a < .02) discard;
        vec3 c = k < 1. ? vec3(.86,.44,.55) : k < 2. ? vec3(.92,.86,.76) : k < 3. ? vec3(.36,.52,.20) : vec3(.66,.62,.30);
        gl_FragColor = vec4(c*(.10 + 1.05*day), a); ${ob} }`);o.uniforms={...sb,near:this.near,tall:this.tall},this.leaves=fb(i,o,7),this.group.add(this.leaves)}},vb=30,yb=class{constructor(e,t){G(this,`mesh`,void 0),G(this,`pts`,Array.from({length:vb},()=>new F)),G(this,`p`,new z(new Float32Array(180),3).setUsage(yt)),G(this,`d`,new z(new Float32Array(180),3).setUsage(yt)),G(this,`fresh`,!0),G(this,`debt`,0),G(this,`look`,void 0);let n=new xo,r=new Float32Array(120),i=[];for(let e=0;e<vb;e++)r.set([e/29,-1,e/29,1],e*4),e&&i.push(e*2-2,e*2-1,e*2,e*2-1,e*2+1,e*2);n.setAttribute(`position`,this.p),n.setAttribute(`dir`,this.d),n.setAttribute(`st`,new z(r,2)),n.setIndex(i),this.look={tint:{value:e},power:{value:0},wide:{value:t}};let a=db(`attribute vec3 dir; attribute vec2 st; uniform float wide; varying vec2 q;
      void main(){ q = st; vec3 v = normalize(cameraPosition - position), n = normalize(cross(dir + vec3(1e-5), v)); gl_Position = projectionMatrix*viewMatrix*vec4(position + n*st.y*wide*(1. - .75*st.x), 1.); }`,`uniform vec3 tint; uniform float power; varying vec2 q;
      void main(){ float e = 1. - q.y*q.y, a = e*e*pow(1. - q.x, 1.6)*smoothstep(0., .04, q.x)*power; if (a < .004) discard; gl_FragColor = vec4(mix(tint, vec3(1.), e*e*(1. - q.x)*.5)*mix(.6, 1.35, day), a*.85); ${ob} }`);a.uniforms={...sb,...this.look},this.mesh=fb(n,a,7)}reset(){this.fresh=!0}update(e,t){if(this.fresh){for(let e of this.pts)e.copy(t);this.fresh=!1}for(this.debt+=e*34;this.debt>=1;this.debt--){let e=this.pts.pop();this.pts.unshift(e.copy(t))}this.pts[0].copy(t);for(let e=0;e<vb;e++){let t=this.pts[Math.max(0,e-1)],n=this.pts[Math.min(29,e+1)],r=this.pts[e];for(let i=0;i<2;i++)this.p.setXYZ(e*2+i,r.x,r.y,r.z),this.d.setXYZ(e*2+i,t.x-n.x,t.y-n.y,t.z-n.z)}this.p.needsUpdate=this.d.needsUpdate=!0}},bb=class{constructor(e,t){G(this,`group`,new tc),G(this,`ribbon`,void 0),G(this,`bird`,void 0),G(this,`last`,new F),G(this,`dir`,new F(0,0,-1)),G(this,`q`,new on),G(this,`m`,new L),G(this,`beat`,{value:0}),G(this,`bank`,0),G(this,`fresh`,!0);let n=[],r=[],i=[];for(let e of[-1,1]){let t=n.length/3;for(let t=0;t<=10;t++){let i=t/10,a=.1-.42*Math.sin(i*2.1)*.35+.62*i*i,o=.36*(1-i)**.55+.03;for(let t=0;t<=3;t++)n.push(e*i*1.15,.05*Math.sin(t/3*3.14)*(1-i),a+(t/3-.5)*o),r.push(i,t/3)}for(let e=0;e<10;e++)for(let n=0;n<3;n++){let r=t+e*4+n;i.push(r,r+1,r+4,r+1,r+5,r+4)}}let a=new od(1,2),o=n.length/3,s=a.getAttribute(`position`);for(let e=0;e<s.count;e++){let t=s.getZ(e),a=t>0?1-.75*t:1;n.push(s.getX(e)*.085*a,s.getY(e)*.085*a,t*.42),r.push(-1,.5),i.push(o+e)}let c=new xo;c.setAttribute(`position`,new z(new Float32Array(n),3)),c.setAttribute(`wing`,new z(new Float32Array(r),2)),c.setIndex(i);let l=db(`attribute vec2 wing; uniform float beat; varying vec2 w; varying float rim;
      void main(){ w = wing; vec3 q = position; float u = max(0., wing.x), a = sin(beat - u*1.1)*.62 + .12; q.y += u*1.1*sin(a)*(.5 + .5*u); q.x *= mix(1., cos(a), u);
        vec4 v = modelViewMatrix*vec4(q, 1.); rim = 0.; gl_Position = projectionMatrix*v; }`,`uniform vec3 tint; uniform float power; varying vec2 w; varying float rim;
      void main(){ float edge = w.x < 0. ? .2 : smoothstep(.55, 0., w.y) + .35*w.x, vein = w.x < 0. ? 0. : .5 + .5*sin(w.x*70.);
        vec3 c = mix(tint, vec3(1.), .55 + .35*edge); float a = w.x < 0. ? 1. : mix(.95, .55, w.y)*(1. - .10*vein*w.y);
        gl_FragColor = vec4(c*mix(.75, 1.5, day), a*power); ${ob} }`);this.ribbon=new yb(e,.16*t),l.uniforms={...sb,tint:this.ribbon.look.tint,power:this.ribbon.look.power,beat:this.beat},this.bird=fb(c,l,8),this.bird.scale.setScalar(t),this.group.add(this.bird,this.ribbon.mesh),this.group.visible=!1}show(e){e&&!this.group.visible&&(this.fresh=!0,this.ribbon.reset()),this.group.visible=e}set power(e){this.ribbon.look.power.value=e}update(e,t){this.fresh&&=(this.last.copy(t),!1);let n=this.last.subVectors(t,this.last),r=e>0?n.length()/e:0;r>.5&&(n.normalize(),this.bank=W(this.bank,H((this.dir.x*n.z-this.dir.z*n.x)*-26,-.9,.9),.2,e),this.dir.lerp(n,1-Math.exp(-e/.12)).normalize()),this.last.copy(t),this.beat.value+=e*(6+H(r,0,30)*.28),this.bird.position.copy(t),this.m.lookAt(this.dir.clone().negate(),xb,Sb),this.bird.quaternion.setFromRotationMatrix(this.m.lookAt(xb,this.dir,Sb)).multiply(this.q.setFromAxisAngle(Cb,-this.bank)),this.ribbon.update(e,t)}},xb=new F,Sb=new F(0,1,0),Cb=new F(0,0,-1);function wb(e,t,n=0){let r=e.index?e.toNonIndexed():e,i=r.getAttribute(`position`).count;for(let e of Object.keys(r.attributes))e!==`position`&&e!==`normal`&&r.deleteAttribute(e);let a=new Float32Array(i*2);for(let e=0;e<i;e++)a.set([t,n],e*2);return r.setAttribute(`part`,new z(a,2))}function Tb(e,t,n){let r=new ld(new Su(e.map(e=>new F(...e))),40,1,14,!1),i=r.getAttribute(`position`),a=r.getAttribute(`normal`);for(let e=0;e<i.count;e++){let r=Math.floor(e/15)/40,o=e%15/14*Math.PI*2,s=(t+(n-t)*r)*(1+.05*Math.sin(o*3+r*9)+.035*Math.sin(r*34+o))-1;i.setXYZ(e,i.getX(e)+a.getX(e)*s,i.getY(e)+a.getY(e)*s,i.getZ(e)+a.getZ(e)*s)}return r.computeVertexNormals(),r}function Eb(e,t,n,r,i,a,o){let s=new od(1,3),c=s.getAttribute(`position`),l=new F;for(let s=0;s<c.count;s++){l.fromBufferAttribute(c,s);let u=1+.13*Math.sin(l.x*3.1+o)*Math.sin(l.z*2.7+o*2)+.06*Math.sin(l.y*7+l.x*6+o*3),d=Math.min(l.y*u,.55);c.setXYZ(s,l.x*u*r+e,d*i+t,l.z*u*a+n)}return s.computeVertexNormals(),s}function e8(){let e=[];for(let t=0;t<9;t++){let n=t/9*Math.PI*2+.2;e.push(wb(Eb(Math.cos(n)*2.35,.02,Math.sin(n)*2.35,.78+.16*Math.sin(t*7),.34,.62+.12*Math.cos(t*5),t*1.7),0))}e.push(wb(Eb(0,-.02,0,1.55,.42,1.5,3.3),0));for(let t of[-1,1]){e.push(wb(Eb(t*2.02,.12,0,.5,.75,.5,t+5),0)),e.push(wb(Tb([[t*2.05,-.2,0],[t*1.98,1.5,.03],[t*1.78,3.4,-.04],[t*1.62,5.35,.02]],.165,.115),1));for(let n of[4.45,4.62])e.push(wb(new sd([new P(.15,0),new P(.19,.03),new P(.19,.09),new P(.15,.12)],16).translate(t*1.69,n,0),4))}e.push(wb(Tb([[-2.75,5.42,0],[-1.5,5.18,0],[0,5.1,0],[1.5,5.18,0],[2.75,5.42,0]],.15,.15),1)),e.push(wb(Tb([[-1.85,4.55,0],[0,4.5,0],[1.85,4.55,0]],.085,.085),1)),e.push(wb(new sd([[0,.98],[.17,.97],[.34,.9],[.43,.8],[.455,.72],[.475,.715],[.475,.685],[.46,.68],[.475,.62],[.495,.615],[.495,.585],[.48,.58],[.5,.4],[.53,.2],[.6,.06],[.68,0],[.67,-.03],[.62,-.02],[.52,.06],[.46,.2],[.42,.6],[.3,.84],[0,.88]].map(([e,t])=>new P(e,t)),48).scale(1.12,1.25,1.12).translate(0,2.86,0),2,1)),e.push(wb(new sd([[0,.3],[.05,.28],[.07,.2],[.05,.12],[.02,.08],[.02,-.02],[0,-.02]].map(([e,t])=>new P(e,t)),16).translate(0,4.06,0),2,1)),e.push(wb(new fu(.022,.022,.42,8).translate(0,4.36,0),4,1)),e.push(wb(new fu(.014,.014,1.25,6).translate(0,2.72,0),4,1.3)),e.push(wb(new od(.12,2).translate(0,2.74,0),2,1.3));let t=new xo,n=[],r=[];for(let e=0;e<=18;e++)for(let t=0;t<=4;t++)n.push((t/4-.5)*.34,2.12-e/18*1.25,0);for(let e=0;e<18;e++)for(let t=0;t<4;t++){let n=e*5+t;r.push(n,n+5,n+1,n+1,n+5,n+6)}return t.setAttribute(`position`,new z(new Float32Array(n),3)),t.setIndex(r),t.computeVertexNormals(),e.push(wb(t,3,1.6)),ib(e)}function t8(){let e=new od(1,5),t=e.getAttribute(`position`),n=new F;for(let e=0;e<t.count;e++){n.fromBufferAttribute(t,e);let r=Math.sin(n.x*4.1+1)*Math.sin(n.z*3.7)+.5*Math.sin(n.x*9+n.y*7)*Math.sin(n.z*8.3+2),i=1+.12*r,a=n.y>-.05?Math.min(.03+.012*r,n.y):n.y*(1.15+.5*(1-Math.hypot(n.x,n.z)));t.setXYZ(e,n.x*i*6.4,a*6.4-.15,n.z*i*6.1)}return e.computeVertexNormals(),wb(e,0)}var n8=class{constructor(e){G(this,`group`,new tc),G(this,`geo`,e8()),G(this,`bells`,[]),G(this,`mesh`,[]),G(this,`isle`,t8());for(let t of e){let e={value:0},n={value:0},r=r8(e,n),i=new os(this.geo,r);if(i.position.copy(t.p),i.rotation.y=t.yaw,t.floating){let e=new os(this.isle,r);i.add(e)}this.group.add(i),this.mesh.push({m:i,swing:e,wind:n}),this.bells.push({p:t.p,yaw:t.yaw,swing:0,rate:0,awake:!1})}}strike(e,t=1){this.bells[e].rate+=1.9*t}wake(e,t){this.bells[e].awake=t}update(e,t,n){this.bells.forEach((r,i)=>{let a=this.mesh[i],o=r.p.distanceTo(n);a.m.visible=o<520;let s=r.awake?.05*Math.sin(t*1.1+i):0;r.rate+=((s-r.swing)*14-r.rate*.55)*Math.min(e,.05),r.swing=H(r.swing+r.rate*Math.min(e,.05),-.6,.6),a.swing.value=r.swing,a.wind.value=W(a.wind.value,r.awake?1:.1,1.2,e)})}dispose(){this.geo.dispose(),this.isle.dispose();for(let e of this.mesh)e.m.material.dispose()}};function r8(e,t){let n=new ud({roughness:1,metalness:1,side:2});return n.customProgramCacheKey=()=>`journey-bell`,n.onBeforeCompile=n=>{Object.assign(n.uniforms,{swing:e,wind:t,t:sb.t}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec2 part; uniform float swing, wind, t; varying vec3 vObj; varying float vPart;
        vec3 hangs(vec3 p){ if (part.y < .5) return p; float lag = part.y > 1.5 ? .6 : part.y; vec2 q = p.xy - vec2(0., 4.5); float a = swing*lag, c = cos(a), d = sin(a); q = mat2(c, d, -d, c)*q; return vec3(q + vec2(0., 4.5), p.z); }`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
 vObj = position; vPart = part.x; if (part.y > .5) { vec3 o = hangs(vec3(0.)); objectNormal = hangs(objectNormal) - o; }`).replace(`#include <begin_vertex>`,`vec3 transformed = hangs(position);
        if (part.y > 1.5) { float u = clamp((2.12 - position.y)/1.25, 0., 1.); transformed.z += u*(.10 + .30*wind)*sin(t*3.1 - u*4.) + u*.55*wind; transformed.x += u*.10*sin(t*2.3 - u*3.); transformed.y += u*u*.25*wind; }`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vObj; varying float vPart;
        float h3(vec3 p){ p = fract(p*.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y)*p.z); }
        float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
        float grain; float rough0; float metal0;`).replace(`#include <map_fragment>`,`
        { vec3 q = vObj; float big = n3(q*1.3), mid = n3(q*5.1), fine = n3(q*23.); vec3 c;
          if (vPart < .5) { grain = mid*.6 + fine*.4; c = mix(vec3(.20,.195,.18), vec3(.42,.40,.36), big*.6 + fine*.4); float top = smoothstep(.55, .9, normalize(cross(dFdx(vObj), dFdy(vObj))).y*sign(1.)); c = mix(c, vec3(.13,.19,.055), smoothstep(.42, .72, big*.55 + mid*.5)*.8); rough0 = .93; metal0 = 0.; }
          else if (vPart < 1.5) { float along = n3(vec3(q.x*(abs(q.y - 5.1) < .55 ? 1.6 : 17.), q.y*(abs(q.y - 5.1) < .55 ? 19. : 1.5), q.z*19.)); grain = along; c = mix(vec3(.075,.042,.026), vec3(.27,.17,.10), along*.8 + fine*.2); rough0 = .78; metal0 = 0.; }
          else if (vPart < 2.5) { float worn = smoothstep(.38, .72, big*.5 + mid*.35 + fine*.25), band = smoothstep(.012, .0, abs(fract(q.y*3.2) - .5) - .47); grain = fine*.5 + band*.5; c = mix(vec3(.46,.25,.085), vec3(.085,.21,.175), worn*.72); rough0 = mix(.30, .74, worn); metal0 = mix(1., .25, worn); }
          else if (vPart < 3.5) { grain = .5 + .25*sin(q.x*420.)*sin(q.y*420.); c = mix(vec3(.05,.13,.27), vec3(.62,.55,.42), smoothstep(.052, .045, abs(q.y - 1.06))); rough0 = .95; metal0 = 0.; }
          else { grain = .5 + .5*sin(q.y*190. + q.x*60.); c = vec3(.42,.31,.17)*(.6 + .5*grain); rough0 = .95; metal0 = 0.; }
          diffuseColor.rgb = c; }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = rough0;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metal0;`).replace(`#include <normal_fragment_maps>`,`
        { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition); float fade = 1. - smoothstep(18., 60., length(vViewPosition)); vec2 dh = vec2(dFdx(grain), dFdy(grain))*.018*fade;
          vec3 r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1); vec3 g = sign(det)*(dh.x*r1 + dh.y*r2); normal = normalize(abs(det)*normal - g); }`)},n}var i8=class{constructor(e,t,n){G(this,`group`,new tc),G(this,`gates`,new mb),G(this,`seeds`,void 0),G(this,`columns`,void 0),G(this,`bells`,void 0),G(this,`bird`,new bb(new F(1,.78,.42),1.5)),G(this,`ghost`,new bb(new F(.45,.78,1),1.25)),G(this,`wakes`,[new yb(new F(.85,.95,1),.05),new yb(new F(.85,.95,1),.05)]),G(this,`scene`,void 0),this.scene=e,this.seeds=new hb(t),this.columns=new _b(n.length),this.bells=new n8(n),this.bird.power=1,this.ghost.power=.62,this.group.name=`Journey`,this.group.add(this.bells.group,this.columns.group,this.seeds.mesh,this.gates.mesh,this.bird.group,this.ghost.group,...this.wakes.map(e=>e.mesh)),e.add(this.group)}tick(e,t){sb.t.value=e,sb.day.value=t}dispose(){this.scene.remove(this.group),this.bells.dispose(),this.group.traverse(e=>{e instanceof os&&(e.geometry.dispose(),e.material.dispose())})}},a8=[`完成`,`铜牌`,`银牌`,`金牌`],o8=292,s8=40,c8=class{constructor(e){G(this,`save`,tb()),G(this,`d`,void 0),G(this,`view`,void 0),G(this,`bells`,void 0),G(this,`seedAt`,[]),G(this,`stones`,void 0),G(this,`reading`,-1),G(this,`seedWait`,new Float32Array(b3)),G(this,`seedShow`,new Float32Array(b3).fill(1)),G(this,`run`,null),G(this,`mode`,`free`),G(this,`sceneT`,0),G(this,`scenePlay`,null),G(this,`near`,-1),G(this,`combo`,0),G(this,`comboT`,0),G(this,`skimmed`,0),G(this,`seedCount`,0),G(this,`events`,[]),G(this,`v`,new F),G(this,`w`,new F),G(this,`m`,new L),G(this,`time`,0),G(this,`active`,!0),G(this,`guide`,!0),G(this,`led`,``),G(this,`reach`,3.1),this.d=e,this.bells=g3.map(t=>{let n=p3(t.bell,e.probe),r=p3(t.start,e.probe),i=this.v.subVectors(n,r).setY(0).normalize(),a=new F(n.x+i.x*19,0,n.z+i.z*19);return a.y=e.probe.height(a.x,a.z),{p:n,column:a,wake:+!!this.save.best[t.id]}}),this.view=new i8(e.scene,b3,g3.map((t,n)=>{let r=p3(t.start,e.probe),i=this.bells[n].p;return{p:i,yaw:Math.atan2(i.x-r.x,i.z-r.z),floating:t.bell.y!==void 0}})),this.stones=new g6(this.view.group,e.probe);for(let t of y3){let n=new m3(t.knots.map(t=>p3(t,e.probe)));for(let r=0;r<t.n;r++){let i=n.at(n.length*r/(t.n-1),new F);i.y=Math.max(i.y,e.probe.height(i.x,i.z)+.9),this.seedAt.push(i)}}this.seedAt.forEach((e,t)=>this.view.seeds.at.setXYZ(t,e.x,e.y,e.z)),this.bells.forEach((e,t)=>{this.awake(t)&&this.view.bells.wake(t,!0)}),this.seedCount=rb(this.save).seeds,e.quest.seeds(this.seedCount,b3,!1),e.quest.onDeed=()=>this.deed(),this.learn(),this.wear(),this.columns(0)}dispose(){this.view.dispose(),this.d.quest.hush(),this.d.quest.verdict(null),this.d.quest.trial(null)}awake(e){return(this.save.best[g3[e].id]??0)>0}isAwake(e){return g3.some((t,n)=>t.place===e&&this.awake(n))}get wokenCount(){return g3.filter((e,t)=>this.awake(t)).length}get locked(){return this.mode===`scene`||this.mode===`verdict`||this.run?.trial.state===`ready`}get busy(){return this.mode!==`free`}get inScene(){return this.mode===`scene`}get racing(){return this.mode===`trial`}persist(){nb(this.save)}learn(){let e=this.seedCount,t=t=>e>=x3.find(e=>e.name===t).need,n=this.d.flyer.breath;n.burst=t(`疾风`),n.seconds=8*(1+(t(`深息`)?.3:0)+(t(`长风`)?.3:0)),n.skimSeconds=t(`草语`)?2.1:3.2,this.reach=t(`引风`)?7.5:3.1}wear(){let e=C3.find(e=>e.id===this.save.scarf);this.d.traveler.dress(e.main,e.edge,e.band);let t=w3.find(e=>e.id===this.save.outfit);this.d.traveler.dye(t.coat,t.shirt??null,T3.find(e=>e.id===this.save.hair).coat)}begin(e){this.d.flyer.breath.on=!0,e&&this.accept(e)||(this.save.step===0&&this.d.quest.say(E3,4200),this.lead())}enable(e){this.active=e,this.view.group.visible=e,this.d.flyer.breath.on=e,this.d.flyer.lift=0,e||(this.leave(),this.d.quest.goal(``,``),this.d.quest.deed(``),this.d.quest.aim(null))}lead(){let e=g3.findIndex((e,t)=>!this.awake(t)),t=e<0?``:g3[e].place,n=this.d.goal();(n===``||n===this.led)&&this.d.setGoal(t),this.led=t}update(e,t,n){if(this.time=t,this.view.tick(t,n),!this.active)return;let{flyer:r,quest:i,camera:a}=this.d;(this.mode===`free`||this.mode===`trial`)&&this.gather(e),this.run&&this.mode===`trial`&&this.play(e),this.updrafts(),this.view.gates.update(e,this.run?.trial.count??0,this.run?.trial.hit??null,this.run?.course.kind===`gather`),this.view.bells.update(e,t,a.position),this.columns(e),this.wakes(e),r.breath.free=this.mode!==`trial`,this.mode===`free`&&this.read(e),this.mode===`free`?this.wander(e):i.deed(``),this.mode===`scene`&&this.scenePlay&&(this.sceneT+=e,this.scenePlay(this.sceneT,e)&&(this.scenePlay=null)),i.breath(r.breath.level,r.breath.skim,r.breath.spent,this.mode===`trial`),this.pointer()}wander(e){let{flyer:t,quest:n}=this.d,r=t.pos;if(this.near=this.bells.findIndex(e=>Math.hypot(e.p.x-r.x,e.p.z-r.z)<10.5&&Math.abs(r.y-e.p.y)<13),this.near>=0){let e=g3[this.near],t=_3-this.wokenCount;this.near===_3&&t>0?n.deed(`风铃纹丝不动`,`还有 ${t} 座没有醒来`,!0):n.deed(this.awake(this.near)?`再飞一次`:`敲响风铃`,`${e.title}　${e.how}`)}else{let e=this.d.offer();n.deed(e?.head??``,e?.text,!1,`fire`)}let i=this.save,a=t.breath;if(i.step===0&&t.mode===`air`?this.step(1):i.step===1&&t.speed>25?this.step(2):i.step===2&&(this.skimmed+=a.skim*e,this.skimmed>1.6&&(this.step(3),this.d.audio.seed(4))),this.near>=0&&i.step<3&&this.step(3),!this.guide)n.goal(``,``);else if(i.step===0)n.goal(`启程`,`点右下角的起飞`);else if(i.step===1)n.goal(`全速`,`把摇杆推到底，风会把你带起来`);else if(i.step===2)n.goal(`贴着花草飞`,`低低掠过草尖或水面，看花浪在身后分开`);else{let e=this.wokenCount,t=g3.findIndex(e=>e.place===this.d.goal());t>=0&&!this.awake(t)?n.goal(`风铃　${e} / ${g3.length}`,t===_3?`乘风柱升到云上，敲响最后一座`:`去${g3[t].place}，敲响沉睡的风铃`):e<g3.length?n.goal(`风铃　${e} / ${g3.length}`,`在地图上选一座风铃，罗盘会指路`):this.save.daily.id===l6()?n.goal(``,``):n.goal(`今日风路`,`翻开旅册，飞一飞今天的新路线`)}}step(e){this.save.step=e,this.persist(),e===3&&this.lead()}gather(e){let{flyer:t,quest:n,audio:r}=this.d,i=this.v.copy(t.pos);i.y+=y6,this.comboT-=e,this.comboT<=0&&this.combo&&(this.combo=0,n.combo(0));let a=this.view.seeds.at,o=this.view.seeds.look;for(let s=0;s<b3;s++){let c=this.seedAt[s];this.seedWait[s]>0&&(this.seedWait[s]-=e);let l=this.seedWait[s]<=0;this.seedShow[s]=W(this.seedShow[s],+!!l,l?.5:.09,e),o.setXY(s,+!this.save.seeds[s],this.seedShow[s]);let u=a.getX(s),d=a.getY(s),f=a.getZ(s);if(!l){let t=1-Math.exp(-e/.07);a.setXYZ(s,u+(i.x-u)*t,d+(i.y-d)*t,f+(i.z-f)*t);continue}if(this.seedShow[s]<.1&&a.setXYZ(s,c.x,c.y,c.z),Math.hypot(c.x-i.x,c.y-i.y,c.z-i.z)>this.reach)continue;this.seedWait[s]=s8,this.combo=this.comboT>0?this.combo+1:1,this.comboT=2.6,r.seed(this.combo-1),n.combo(this.combo);let p=!this.save.seeds[s];if(t.breath.add(p?.1:.05),!p)continue;this.save.seeds[s]=1,this.seedCount++,n.seeds(this.seedCount,b3,!0);let m=x3.find(e=>e.need===this.seedCount);m&&(this.learn(),n.title(`习得　${m.name}`,m.note),r.medal(1)),this.seedCount===b3&&(n.title(`风种已集齐`,`旅册里多了一条流金色的披巾`),r.medal(3)),this.persist()}a.needsUpdate=o.needsUpdate=!0}updrafts(){let{flyer:e}=this.d,t=e.pos,n=0;this.bells.forEach((r,i)=>{if(i===_3||r.wake<.9||e.mode!==`air`)return;let a=Math.hypot(t.x-r.column.x,t.z-r.column.z);a<11.8&&t.y<o8&&(n=Math.max(n,17*(1-U(7.800000000000001,11.8,a))*(1-U(262,o8,t.y))))}),n>2&&e.lift<=2&&this.d.audio.updraft(),e.lift=this.locked||this.run?0:n}columns(e){let t=this.view.columns,n=this.d.flyer.pos,r=1/0;this.bells.forEach((i,a)=>{this.awake(a)&&this.mode!==`scene`&&(i.wake=Math.min(1,i.wake+e));let o=i.wake,s=o>0?i.column:i.p,c=o>0?U(0,1,o):1,l=o===0||a===_3;if(t.at.setXYZW(a,s.x,s.y,s.z,(o>0?Math.max(40,306-s.y):a===_3?60:130)*c),t.state.setXY(a,+(o>0),l?0:o>0?c:.9),o>0&&a!==_3){let e=i.column.distanceToSquared(this.mode===`scene`?this.d.camera.position:n);e<r&&(r=e,t.near.value.copy(s),t.tall.value=Math.max(40,o8-s.y)*c)}}),t.leaves.visible=r<67600,t.at.needsUpdate=t.state.needsUpdate=!0}wakes(e){let{flyer:t,traveler:n}=this.d,r=t.mode===`air`?U(22,31,t.speed):0;this.view.wakes.forEach((i,a)=>{let o=i.look.power;o.value=W(o.value,r*(.34+.3*U(32.5,37,t.speed)),.25,e);let s=o.value>.01&&n.group.visible;s&&!i.mesh.visible&&i.reset(),i.mesh.visible=s,s&&i.update(e,n.hand(a===0?`L`:`R`,this.w))})}pointer(){let{quest:e,camera:t,flyer:n}=this.d,r=null;if(this.mode===`trial`)r=this.run.trial.target(n.pos);else if(this.mode===`free`&&this.guide&&this.save.step>=3&&this.near<0){let e=g3.findIndex(e=>e.place===this.d.goal());e>=0&&!this.awake(e)&&(r=this.w.copy(this.bells[e].p).setY(this.bells[e].p.y+6))}if(!r){e.aim(null);return}let i=r.distanceTo(n.pos),a=this.v.copy(r).applyMatrix4(this.m.copy(t.matrixWorld).invert()),o=a.z>-.1,s=Math.tan(t.fov*Math.PI/360),c=Math.max(.1,Math.abs(a.z)),l=a.x/(c*s*t.aspect),u=a.y/(c*s),d=!o&&Math.abs(l)<.86&&Math.abs(u)<.72;if(this.mode===`trial`&&d)e.aim(null);else{if(!d){o&&(u=Math.min(u,-.2));let e=Math.max(Math.abs(l)/.86,Math.abs(u)/.66,1e-4);l/=e,u/=e}e.aim({x:.5+l/2,y:.5-u/2,inside:d,angle:d?0:Math.atan2(l*t.aspect,u),text:i<1e3?`${Math.round(i/5)*5} 米`:`${(i/1e3).toFixed(1)} 公里`})}}deed(){this.mode===`free`&&this.near<0?this.d.offer()?.act():this.mode===`free`&&this.near>=0&&!(this.near===_3&&this.wokenCount<_3)&&this.launch(g3[this.near])}launch(e,t=null){this.view.bells.strike(g3.indexOf(e),.7),this.d.audio.bell(.35),this.enter(e.id,e.title,e.how,e,e,this.save.ghosts[e.id]??``,this.save.best[e.id]??0,t)}launchDaily(e=l6(),t=null){let n=this.save.daily.id===e?this.save.daily:{ghost:``,best:0};this.enter(`d${e}`,`今日风路　${u6(e)}`,`每天一条新的路，所有人飞的都一样`,d6(e,this.d.probe),null,n.ghost,n.best,t)}accept(e){let t=v3(e.id),n=/^d(\d{8})$/.exec(e.id);if(t)this.launch(t,e);else if(n)this.launchDaily(Number(n[1]),e);else return!1;return this.save.step<3&&(this.save.step=3),!0}enter(e,t,n,r,i,a,o,s){let{flyer:c,rig:l,quest:u}=this.d,d=new x6(r,this.d.probe),f=a?l3.decode(a):null,p=s?{ghost:s.ghost,time:s.time,friend:!0}:f?{ghost:f,time:o,friend:!1}:null;this.run={id:e,title:t,how:n,course:r,def:i,trial:d,ghost:new l3,rival:p,duel:s},this.mode=`trial`,this.near=-1,c.place(d.start.x,d.start.z,d.startYaw),c.hover(),c.pos.copy(d.start),c.breath.level=1,c.breath.spent=!1,l.snap();let m=r.kind===`land`?`pad`:r.kind===`gather`?`orb`:`gate`;this.view.gates.set(r.kind===`chase`?[]:d.points,d.faces,r.r,m),this.view.bird.show(r.kind===`chase`),this.view.ghost.show(p!==null),u.verdict(null),u.scene(!1),u.cut(),u.trial({title:t,how:n,quit:()=>this.leave(),again:()=>this.enter(e,t,n,r,i,a,o,s)}),u.count(`3`),this.d.audio.tick(0),this.d.audio.pulse=!0}leave(){this.run=null,this.mode=`free`,this.view.gates.clear(),this.view.bird.show(!1),this.view.ghost.show(!1),this.d.audio.pulse=!1,this.d.quest.trial(null),this.d.quest.verdict(null),this.d.quest.scene(!1)}play(e){let t=this.run,{trial:n}=t,{flyer:r,quest:i,audio:a}=this.d;this.events.length=0,n.update(e,r,this.events),n.state!==`ready`&&t.ghost.record(n.t,r.pos);for(let e of this.events)if(e===`tick`)i.count(String(Math.ceil(-n.t))),a.tick(0);else if(e===`go`)i.count(`起`),a.tick(1),setTimeout(()=>i.count(``),700);else if(e===`hit`)r.breath.add(_6),a.gate(t.course.kind===`chase`?Math.round(n.progress*5):n.count);else if(e===`finish`){this.finish();return}else if(e===`fail`){this.fail();return}let[o,s,c]=t.course.pace,l=n.t,u=l<=o?{medal:3,time:o}:l<=s?{medal:2,time:s}:{medal:1,time:c},d=t.course.kind===`chase`?n.close?`跟上了`:`再靠近些`:`${n.count} / ${n.need}`;t.course.kind===`chase`&&this.view.bird.update(e,n.bird);let f=null;if(t.rival){let n=t.rival.ghost.at(Math.max(0,l),this.w);n&&(n.y+=.6,this.view.ghost.power=.62*U(1.5,6,n.distanceTo(this.d.camera.position)),this.view.ghost.update(e,n)),l>1&&t.course.kind===`race`&&(f=this.gapTo(t))}i.pace(l,d,n.progress,u,f)}gapTo(e){let t=e.rival.ghost.pts,n=this.d.flyer.pos,r=e.trial.t*4,i=1/0,a=0;for(let e=Math.max(0,Math.floor(r-40));e<Math.min(t.length,r+40);e++){let r=t[e].distanceToSquared(n);r<i&&(i=r,a=e)}return i<900?e.trial.t-a/4:null}finish(){let e=this.run,{audio:t,quest:n}=this.d,r=Math.round(e.trial.t*100)/100,i=b6(e.course.pace,r);e.ghost.pts.push(this.d.flyer.pos.clone());let a=e.ghost.encode(),o=rb(this.save),s=[],c=e.def!==null&&!this.save.best[e.id],l=e.def?this.save.best[e.id]??0:this.save.daily.id===Number(e.id.slice(1))?this.save.daily.best:0,u=l===0||r<l;if(u){if(e.def)this.save.best[e.id]=r,this.save.ghosts[e.id]=a;else if(Number(e.id.slice(1))===l6()){let e=this.save.daily,t=new Date;t.setDate(t.getDate()-1),this.save.daily={id:l6(),best:r,ghost:a,streak:e.id===l6()?e.streak:e.id===l6(t)?e.streak+1:1}}}e.duel&&s.push(r<e.duel.time?`比朋友快了 ${(e.duel.time-r).toFixed(2)} 秒`:`朋友的影子快你 ${(r-e.duel.time).toFixed(2)} 秒`),l>0&&s.push(u?`新的最好成绩，快了 ${(l-r).toFixed(2)} 秒`:`最好成绩 ${o6(l)} 秒`),i<3&&s.push(`${a8[i+1]}需要在 ${e.course.pace[2-i].toFixed(1)} 秒内完成`),!e.def&&this.save.daily.streak>1&&s.push(`已经连续飞了 ${this.save.daily.streak} 天`);let d=c&&e.def===g3[_3];d&&(this.save.ended=!0);let f=rb(this.save);for(let e of C3)e.open(f)&&!e.open(o)&&s.push(`得到${e.name}色的披巾，可以在旅册里换上`);this.persist(),t.pulse=!1;let p=()=>{this.mode=`verdict`,n.hush(),t.medal(i),n.trial(null),n.scene(!1),n.verdict({title:e.title,head:a8[i],medal:i,time:r,lines:s,actions:[[`继续旅程`,()=>{this.leave(),this.lead()}],[`再飞一次`,()=>this.repeat(e)],...d8()?[]:[[`发给朋友`,()=>this.share(e.id,e.title,u?r:l,u?e.ghost:l3.decode(e.def?this.save.ghosts[e.id]??``:this.save.daily.ghost)??e.ghost)]]]})};this.view.gates.clear(),this.view.bird.show(!1),this.view.ghost.show(!1),c?this.awaken(g3.indexOf(e.def),d?()=>this.ending(p):p):p()}repeat(e){e.def?this.launch(e.def,e.duel):this.launchDaily(Number(e.id.slice(1)),e.duel)}fail(){let e=this.run;this.d.audio.pulse=!1,this.d.audio.fail(),this.mode=`verdict`,this.view.gates.clear(),this.view.bird.show(!1),this.view.ghost.show(!1),this.d.quest.trial(null),this.d.quest.verdict({title:e.title,head:`风停在了半路`,medal:0,time:0,lines:[`不急，慢慢来。起飞键外圈是风息，贴着花草和水面飞，它回得最快。`],actions:[[`再飞一次`,()=>this.repeat(e)],[`先四处走走`,()=>this.leave()]]})}share(e,t,n,r){let i=`${location.origin}${location.pathname}#${u3({id:e,time:n,ghost:r})}`,a=`我在《旷野之境》的“${t}”飞出了 ${n.toFixed(2)} 秒，来追我的影子吧`;navigator.share?navigator.share({title:`旷野之境`,text:a,url:i}).catch(()=>{}):this.d.ui.copy(`${a}
${i}`,`战书已复制，发给朋友就能比`)}play_(e){this.mode=`scene`,this.sceneT=0,this.scenePlay=e,this.d.quest.trial(null),this.d.quest.scene(!0),this.d.quest.cut()}awaken(e,t){let n=this.bells[e],r=g3[e],{rig:i,audio:a,quest:o}=this.d,s=new F().copy(n.p).setY(n.p.y+3.2),c=new F,l=new F,u=Math.atan2(n.p.x-n.column.x,n.p.z-n.column.z)+.5,d=0;n.wake=0,o.say([``,...r.wake],3300),this.play_((r,f)=>{d===0&&r>.7&&(d=1,this.view.bells.strike(e,1.6),this.view.bells.wake(e,!0),a.bell(1)),d===1&&r>2.2&&(d=2,a.updraft()),r>2&&(n.wake=Math.min(1,n.wake+f/3.4));let p=U(1.6,9,r),m=u+.16*r*(1-.35*p),h=7.5+21*p;return c.set(s.x+Math.sin(m)*h,s.y-.6+7*p,s.z+Math.cos(m)*h),c.y=Math.max(c.y,this.d.probe.height(c.x,c.z)+1.4),l.copy(s).lerp(this.w.set(n.column.x,n.p.y+24,n.column.z),p*.42),i.scene(c,l,46),r<10.2?!1:(n.wake=1,this.beside(e),o.cut(),t(),!0)})}ending(e){let{rig:t,audio:n,quest:r}=this.d,i=new m3([new F(60,330,170),new F(20,350,300),new F(110,310,400),new F(290,200,420),new F(330,104,270),new F(150,60,90),new F(20,38,30),new F(4,46,-90),new F(0,30,-230),new F(40,24,-360),new F(150,60,-520),new F(280,150,-700)]),a=new m3([new F(-200,370,540),new F(-240,390,640),new F(40,290,700),new F(215,120,460),new F(130,72,190),new F(9,30,-15),new F(9,24,-60),new F(12,12,-248),new F(60,6,-400),new F(121,8,-441),new F(278,20,-689),new F(120,120,-200)]),o=[6,6,5,4,5,0,0,1,2,2,3],s=new F,c=new F,l=-1;n.swell(34),r.say(e6.slice(0,3),8200),this.play_(u=>{let d=H(u/34,0,1),f=d*d*(3-2*d)*.55+d*.45;i.at(i.length*f,s),a.at(a.length*f,c),s.y=Math.max(s.y,this.d.probe.height(s.x,s.z)+5),t.scene(s,c,52);let p=Math.floor(d*o.length);if(p!==l&&p<o.length){l=p;let e=o[p];this.view.bells.strike(e,1.2),n.bell(.5,e)}return u<28.5||(l<99&&(l=99,r.title(e6[3],`谢谢你把风带回来`,6500)),u<35.5)?!1:(t.snap(),r.cut(),e(),!0)})}inspect(){let{camera:e,world:t,probe:n}=this.d,r=t.sights?.();if(!r)return[];e.updateMatrixWorld();let i=e.position,a=e.getWorldDirection(new F),o=new Set,s=this.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse.copy(e.matrixWorld).invert()),c=(e,t)=>{if(e.distanceTo(i)>t)return!1;let r=this.v.copy(e).applyMatrix4(s);if(Math.abs(r.x)>.92||Math.abs(r.y)>.92||r.z>1||this.w.subVectors(e,i).dot(a)<0)return!1;for(let t=1;t<10;t++)if(this.w.lerpVectors(i,e,t/10),n.at(this.w.x,this.w.z,this.w.y).ground>this.w.y+.6)return!1;return!0},l={finch:40,guide:60,gull:150,hare:30,fish:26,glow:26,falls:260,rain:420,rainbow:420,cave:45,springs:90,cabin:70,beacon:420,hearth:25,coral:22,storm:900,squirrel:26,bee:9,dragonfly:12,butterfly:14},u=e=>o.add(e);for(let e of r.things)(e.id===`flakes`||e.id===`storm`&&i.distanceTo(e.p)<900)&&u(e.id);for(let e of r.things)!o.has(e.id)&&c(e.p,l[e.id]??60)&&o.add(e.id);return c(new F(-281,480,592),760)&&o.add(`snow`),c(new F(121,9,-441),130)&&o.add(`palms`),this.bells.forEach((e,t)=>{t!==_3&&e.wake>=1&&[30,70,120].some(t=>c(new F(e.column.x,e.column.y+t,e.column.z),380))&&o.add(`column`)}),r.dew>.4&&i.y<110&&o.add(`dawn`),r.low>.4&&a.dot(r.sun)>.82&&o.add(`dusk`),r.day<.12&&a.y>.02&&o.add(`stars`),i.y>245&&a.y<.3&&o.add(`clouds`),i.z>560&&i.y>270&&a.z>.3&&a.y<.25&&o.add(`behind`),[...o]}names(e){return e.map(e=>{let t=S3.find(t=>t.id===e);return this.save.sights.has(e)?t.name:`${t.name}　新`})}capture(){let e=rb(this.save),t=this.inspect().filter(e=>!this.save.sights.has(e));for(let e of t)this.save.sights.add(e);if(!t.length)return[];this.persist(),this.d.audio.medal(1);let n=t.map(e=>`记下了：${S3.find(t=>t.id===e).name}`),r=rb(this.save);for(let t of C3)t.open(r)&&!t.open(e)&&n.push(`得到${t.name}色的披巾`);return n}beside(e){let{flyer:t,rig:n}=this.d,r=this.bells[e],i=p3(g3[e].start,this.d.probe),a=this.v.subVectors(i,r.p).setY(0).normalize(),o=r.p.x+a.x*7.5-a.z*2.4,s=r.p.z+a.z*7.5+a.x*2.4;t.place(o,s,Math.atan2(o-r.p.x,s-r.p.z)),t.hover(),t.pos.y=Math.max(r.p.y+1.2,this.d.probe.height(o,s)+1.2),n.snap()}travel(e){let t=g3.findIndex(t=>t.place===e),n=this.d.marks.find(t=>t.name===e);if(this.busy)return!1;if(t>=0&&t!==_3&&this.awake(t))this.beside(t);else if(n&&this.save.places.has(e)){let[e,t,r,i]=n.spot??[n.x,n.z,3,0];this.arrive(e,this.d.probe.height(e,t)+r,t,i)}else return!1;return this.d.quest.cut(),this.d.audio.updraft(),!0}arrive(e,t,n,r){let{flyer:i,probe:a,rig:o}=this.d;i.place(e,n,r),t>a.height(e,n,t)+1.2&&(i.hover(),i.pos.y=t),o.snap()}read(e){let t=this.stones.update(e,this.d.flyer.pos,this.d.camera.position),n=this.stones.nearest(this.d.camera.position);if(this.d.world.clear?.(n.x,n.z),t===this.reading||(this.reading=t,t<0))return;let r=f6[t];this.d.quest.say([r.line],5200),this.save.stones.has(r.id)||(this.save.stones.add(r.id),this.persist())}remember(e){this.save.places.has(e)||(this.save.places.add(e),this.persist())}keep(){let e=this.d.flyer.pos,t=this.d.marks.map(t=>({m:t,d:Math.hypot(t.x-e.x,t.z-e.z)-t.r})).sort((e,t)=>e.d-t.d)[0],n=t&&t.d<160?t.d<0?t.m.name:`${t.m.name}旁`:e.y>200?`高处`:`旷野`,r=this.save.spots.filter(e=>e.name.startsWith(n)).length;this.save.spots.unshift({name:r?`${n} ${r+1}`:n,x:+e.x.toFixed(1),y:+e.y.toFixed(1),z:+e.z.toFixed(1),yaw:+this.d.flyer.yaw.toFixed(2)}),this.save.spots.length=Math.min(this.save.spots.length,24),this.persist()}open(e=`bells`,t=()=>{}){let{ui:n}=this.d,r=e=>{n.close(),t(),this.busy&&this.leave(),e()};n.sheet(`旅册`,c6([{id:`bells`,name:`风铃`,icon:`bell`,body:()=>{let e=g3.map((e,t)=>{let n=this.save.best[e.id]??0,i=b6(e.pace,n),a=t===_3&&this.wokenCount<_3,o=J(`article`,n?``:`asleep`),s=J(`div`),c=J(`h3`,``,a?`？？`:e.title);return c.append(J(`small`,``,e.place)),s.append(c,J(`p`,``,a?`其余七座风铃都醒来以后，它才会出现`:n?`最好 ${o6(n)} 秒　金 ${e.pace[0].toFixed(1)}　银 ${e.pace[1].toFixed(1)}`:e.how)),o.append(a6(i),s),n?o.append(i6(`再飞`,()=>r(()=>this.launch(e)))):a||o.append(i6(`指路`,()=>r(()=>{this.d.setGoal(e.place)}),`btn quiet`)),o});return[u8(`唤醒八座沉睡的风铃`,`${this.wokenCount} / ${g3.length}`),...e]}},{id:`places`,name:`足迹`,icon:`pin`,body:()=>{let e=J(`div`),{marks:t}=this.d,n=()=>{let i=this.d.flyer.pos,a=(e,t)=>{let n=Math.hypot(e-i.x,t-i.z);return n<1e3?`${Math.round(n/10)*10} 米外`:`${(n/1e3).toFixed(1)} 公里外`},o=(e,t,n,...r)=>{let i=J(`article`,n?``:`asleep`),a=J(`div`);return a.append(J(`h3`,``,e),J(`p`,``,t)),i.append(a,...r),i},s=J(`div`,`keep`);s.append(i6(`收藏这里`,()=>{this.keep(),n()})),e.replaceChildren(u8(`走过的地方，随时可以乘风回去`,`${t.filter(e=>this.save.places.has(e.name)).length} / ${t.length}`),s,...this.save.spots.map(e=>o(e.name,`你收藏的地方，${a(e.x,e.z)}`,!0,i6(`移除`,()=>{this.save.spots.splice(this.save.spots.indexOf(e),1),this.persist(),n()},`btn quiet`),i6(`前往`,()=>r(()=>{this.arrive(e.x,e.y,e.z,e.yaw),this.d.audio.updraft()})))),...t.map(e=>{let t=this.save.places.has(e.name);return o(t?e.name:`还没去过`,t?`${e.note}，${a(e.x,e.z)}`:`在${l8(e.x-i.x,e.z-i.z)}，${a(e.x,e.z)}`,t,t?i6(`前往`,()=>r(()=>{this.travel(e.name)})):i6(`指路`,()=>r(()=>{this.d.setGoal(e.name)}),`btn quiet`))}),...this.save.stones.size?[u8(`石笺，藏在不起眼的地方`,`${this.save.stones.size} / ${f6.length}`),...f6.filter(e=>this.save.stones.has(e.id)).map(e=>o(e.mark,e.line,!0))]:[])};return n(),[e]}},{id:`daily`,name:`今日`,icon:`wind`,body:()=>{let e=l6(),t=this.save.daily,n=t.id===e?t.best:0,i=d6(e,this.d.probe),a=this.wokenCount>=1,o=J(`article`),s=J(`div`),c=J(`p`,``,a?`金 ${i.pace[0].toFixed(1)}　银 ${i.pace[1].toFixed(1)}　铜 ${i.pace[2].toFixed(1)} 秒`:`先唤醒第一座风铃`);s.append(J(`h3`,``,u6(e)),c,J(`p`,``,n?`今天最好 ${o6(n)} 秒，连续 ${t.streak} 天`:`今天还没有飞`)),o.append(a6(n?b6(i.pace,n):0),s),a&&o.append(i6(n?`再飞`:`出发`,()=>r(()=>this.launchDaily(e))));let l=[u8(`每天一条新的风路，所有人今天飞的都一样`,``),o];if(n&&!d8()){let r=l3.decode(t.ghost);r&&l.push(i6(`发给朋友，比比今天谁更快`,()=>this.share(`d${e}`,`今日风路　${u6(e)}`,n,r)))}return l}},{id:`seeds`,name:`风种`,icon:`seed`,body:()=>[u8(`沿途的风种会变成本领`,`${this.seedCount} / ${b3}`),...x3.map(e=>{let t=J(`article`,this.seedCount>=e.need?``:`asleep`),n=J(`div`),r=J(`i`,`bar`);return r.style.setProperty(`--v`,String(H(this.seedCount/e.need,0,1))),n.append(J(`h3`,``,e.name),J(`p`,``,e.note)),t.append(n,r,J(`span`,``,this.seedCount>=e.need?`已习得`:`${this.seedCount} / ${e.need}`)),t})]},{id:`sights`,name:`见闻`,icon:`photo`,body:()=>{let e=J(`div`,`sights`);return e.append(...S3.map(e=>{let t=this.save.sights.has(e.id),n=J(`figure`,t?`got`:``);return n.innerHTML=n6(e.icon),n.append(J(`b`,``,t?e.name:`未见`),J(`small`,``,t?e.note:e.hint)),n})),[u8(`用摄影拍下来，就会记进旅册`,`${this.save.sights.size} / ${S3.length}`),e]}},{id:`scarf`,name:`衣装`,icon:`scarf`,body:()=>{let e=rb(this.save),t=J(`div`,`scarves`),n=()=>t.replaceChildren(...C3.map(t=>{let r=t.open(e),i=i6(``,()=>{r&&(this.save.scarf=t.id,this.persist(),this.wear(),n())},this.save.scarf===t.id?`on`:``);return i.disabled=!r,i.style.setProperty(`--c`,t.css),i.append(J(`i`),J(`b`,``,t.name),J(`small`,``,r?this.save.scarf===t.id?`正披着`:`可以换上`:t.how)),i}));n();let r=(e,t)=>{let n=J(`div`,`scarves`),r=()=>n.replaceChildren(...e.map(e=>{let n=i6(``,()=>{this.save[t]=e.id,this.persist(),this.wear(),r()},this.save[t]===e.id?`on`:``);return n.style.setProperty(`--c`,e.css2?`linear-gradient(90deg,${e.css} 62%,${e.css2} 62%)`:e.css),n.append(J(`i`),J(`b`,``,e.name),J(`small`,``,this.save[t]===e.id?t===`hair`?`现在的发色`:`正穿着`:`随时可换`)),n}));return r(),n};return[u8(`披巾`,`${C3.filter(t=>t.open(e)).length} / ${C3.length}`),t,u8(`衣裳`,``),r(w3,`outfit`),u8(`发色`,``),r(T3,`hair`)]}}],e).nodes)}get debug(){return{run:this.run,mode:this.mode,bells:this.bells,seeds:this.seedAt,view:this.view,launch:e=>this.launch(g3[e]),awaken:(e,t)=>this.awaken(e,t),ending:e=>this.ending(e),daily:()=>this.launchDaily(),time:this.time,wrap:n0}}},l8=(e,t)=>[`北`,`东北`,`东`,`东南`,`南`,`西南`,`西`,`西北`][(Math.round(Math.atan2(e,-t)/(Math.PI/4))+8)%8];function u8(e,t){let n=J(`header`);return n.append(J(`p`,``,e),J(`span`,``,t)),n}var d8=()=>{try{return self!==top}catch{return!0}},f8=class e{constructor(t,n){G(this,`h`,new Float32Array(e.GRID*e.GRID)),G(this,`row`,0),G(this,`out`,0),G(this,`img`,null),G(this,`canvas`,document.createElement(`canvas`)),G(this,`sample`,void 0),G(this,`ext`,void 0),this.sample=t,this.ext=n,this.canvas.width=this.canvas.height=e.SIZE}get done(){return this.out>=e.SIZE}work(t){let n=performance.now()+t,{GRID:r,SIZE:i}=e,{x:a,z:o,half:s}=this.ext;for(;!this.done&&performance.now()<n;)if(this.row<r){let e=o-s+this.row/(r-1)*2*s;for(let t=0;t<r;t++){let n=this.sample(a-s+t/(r-1)*2*s,e);this.h[this.row*r+t]=n.water===null?Math.max(.05,n.ground):Math.min(-.05,n.ground-n.water)}this.row++}else this.img??=new ImageData(i,i),this.paint(this.out++);return this.done&&this.img&&(this.canvas.getContext(`2d`).putImageData(this.img,0,0),this.img=null),this.done}at(t,n){let r=e.GRID,i=H(t,0,r-1.001),a=H(n,0,r-1.001),o=i|0,s=a|0,c=i-o,l=a-s,u=s*r+o,d=this.h,f=c*c*(3-2*c)*.5+c*.5,p=l*l*(3-2*l)*.5+l*.5;return(d[u]*(1-f)+d[u+1]*f)*(1-p)+(d[u+r]*(1-f)+d[u+r+1]*f)*p}paint(t){let{GRID:n,SIZE:r}=e,i=this.img.data,a=2*this.ext.half/n,o=.7;for(let e=0;e<r;e++){let s=e/r*n,c=t/r*n,l=this.at(s,c),u=(this.at(s+o,c)-this.at(s-o,c))/(2*o*a),d=(this.at(s,c+o)-this.at(s,c-o))/(2*o*a),f=Math.max(1e-4,Math.hypot(u,d)*(2*this.ext.half/r)),p=(e,t)=>{let n=Math.abs((l/e%1+1.5)%1-.5)*e;return 1-U(t*.4,t,n/f)},m,h,g,_=Math.sin(e*12.9898+t*78.233)*43758.5453%1*3;if(l>0){let e=H(.52+(u*.75+d*.75)*1.5,.06,1.25),t=U(0,150,l);m=(40+66*t)*e,h=(54+46*t)*e,g=(50+24*t)*e;let n=Math.max(p(10,1.15)*.2,p(50,1.5)*.55)*U(1,5,l);m+=(222-m)*n,h+=(188-h)*n,g+=(136-g)*n}else{let e=1-Math.exp(l/9);m=30-20*e,h=74-48*e,g=82-46*e;let t=p(6,1.1)*.13;m+=(150-m)*t,h+=(200-h)*t,g+=(205-g)*t}let v=1-U(.5,1.7,Math.abs(l)/f);m+=(240-m)*v*.85,h+=(214-h)*v*.85,g+=(166-g)*v*.85;let y=(t*r+e)*4;i[y]=m+_,i[y+1]=h+_,i[y+2]=g+_,i[y+3]=255}}};G(f8,`GRID`,256),G(f8,`SIZE`,768);var p8=11,m8=15;function h8(e,t){let n=e.map(e=>{let n=Math.hypot(e.x,e.y),r=n>t*.9?t*.9/n:1;return{x:e.x*r,y:e.y*r,side:`none`}}),r=n.map(e=>({...e}));for(let e=0;e<40;e++){for(let e=0;e<n.length;e++)for(let t=e+1;t<n.length;t++){let r=n[e],i=n[t],a=i.x-r.x||.01,o=i.y-r.y||.01,s=Math.hypot(a,o),c=23-s;if(c<=0)continue;let l=c*.5/s;r.x-=a*l,r.y-=o*l,i.x+=a*l,i.y+=o*l}n.forEach((e,t)=>{e.x+=(r[t].x-e.x)*.08,e.y+=(r[t].y-e.y)*.08})}let i=n.map(e=>[e.x-p8,e.y-p8,e.x+p8,e.y+p8]),a=e.map((e,t)=>t).sort((t,n)=>e[n].rank-e[t].rank);for(let r of a){let a=n[r],o=e[r].w,s=[[`down`,[a.x-o/2,a.y+p8,a.x+o/2,a.y+p8+m8]],[`right`,[a.x+p8,a.y-m8/2,a.x+p8+o,a.y+m8/2]],[`left`,[a.x-p8-o,a.y-m8/2,a.x-p8,a.y+m8/2]],[`up`,[a.x-o/2,a.y-p8-m8,a.x+o/2,a.y-p8]]];for(let[e,n]of s){let o=i.every((e,t)=>t===r||n[2]<=e[0]||n[0]>=e[2]||n[3]<=e[1]||n[1]>=e[3]),s=Math.max(...[n[0],n[2]].flatMap(e=>[n[1],n[3]].map(t=>Math.hypot(e,t))))<t*1.04;if(o&&s){a.side=e,i.push(n);break}}}return n}var Y=e=>document.getElementById(e),g8=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r},_8=[`rise`,`land`,`undo`,`wind`,`roll`,`aim`,`photo`,`menu`,`look`,`sun`,`moon`,`bell`,`book`,`rest`,`fire`,`full`],v8=e=>`<i class="g" style="--n:${_8.indexOf(e)}"></i>`,y8=180/Math.PI*2.3,b8={起飞:`rise`,降落:`land`,取消降落:`undo`},x8=(()=>{try{return self!==top}catch{return!0}})(),S8=e=>e<1e3?`${Math.round(e/10)*10} 米`:`${(e/1e3).toFixed(1)} 公里`,C8=class e{constructor(){G(this,`pad`,Y(`pad`)),G(this,`onAction`,()=>{}),G(this,`onSettings`,()=>{}),G(this,`onPanel`,()=>{}),G(this,`onSound`,()=>{}),G(this,`buttons`,{}),G(this,`stick`,Y(`stick`)),G(this,`toastTimer`,0),G(this,`bare`,!1),G(this,`s`,void 0),G(this,`calmTimer`,0),G(this,`stickOn`,!1),G(this,`half`,100),G(this,`marks`,[]),G(this,`goal`,``),G(this,`shown`,{v:-1,h:-1,belt:NaN,air:!1,aim:``}),G(this,`placeTimer`,0),G(this,`flyLabel`,``),G(this,`turnLabel`,`翻滚`),G(this,`minute`,-1),G(this,`dragging`,!1),G(this,`skies`,[]),G(this,`presets`,[]);let e=(e,t,n,r,i=``)=>{let a=g8(`button`,`k ${e}`);a.type=`button`,a.setAttribute(`aria-label`,t),a.title=t,a.innerHTML=n+(i?`<span>${i}</span>`:``);let o=!1;e!==`photo`&&e!==`menu`&&e!==`time`&&e!==`book`&&e!==`full`&&a.addEventListener(`pointerdown`,t=>{t.preventDefault(),o=!0,this.onAction(e)}),a.addEventListener(`click`,()=>{o||this.onAction(e),o=!1}),r.append(a),this.buttons[e]=a};e(`time`,`调节时间`,v8(`sun`),Y(`corner`),`时间`),e(`book`,`旅册`,v8(`book`),Y(`corner`),`旅册`),e(`full`,`全屏`,v8(`full`),Y(`corner`),`全屏`),e(`freelook`,`环视`,v8(`look`),Y(`tools`),`环视`),e(`photo`,`摄影`,v8(`photo`),Y(`tools`),`摄影`),e(`menu`,`菜单`,v8(`menu`),Y(`tools`),`菜单`),e(`cruise`,`巡航`,v8(`wind`),Y(`acts`),`巡航`),e(`roll`,`翻滚`,v8(`roll`),Y(`acts`),`翻滚`),e(`recenter`,`镜头复位`,v8(`aim`),Y(`acts`),`复位`),e(`fly`,`起飞`,`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48.6" pathLength="100"/></svg>${v8(`rise`)}`,Y(`acts`),`起飞`),Y(`arc`).querySelector(`i`).innerHTML=v8(`sun`)+v8(`moon`);for(let e of[`pointerdown`,`keydown`])document.addEventListener(e,e=>{e.target instanceof Element&&e.target.id===`pad`||this.wake()},{passive:!0,capture:!0});document.addEventListener(`click`,e=>{e.target instanceof Element&&e.target.closest(`.list button,.btn,[role=tab],#panel input,#pins button,#deed,.scarves button`)&&this.onSound(e.target.closest(`.list button,.btn`)?`ok`:`move`)},!0)}wake(e=6e3){Y(`hud`).classList.remove(`calm`),clearTimeout(this.calmTimer),this.calmTimer=window.setTimeout(()=>Y(`hud`).classList.add(`calm`),e)}offerFull(e){this.buttons.full.hidden=!e}onTurn(e){let t=Y(`turn`);t.hidden=!e,t.onclick=e}progress(e,t){let n=Math.round(e*100);Y(`bar`).firstElementChild.style.transform=`scaleX(${e})`,Y(`bar`).setAttribute(`aria-valuenow`,String(n)),Y(`msg`).textContent=t}ready(e){Y(`load`).hidden=!0,Y(`err`).hidden=!0,Y(`go`).hidden=!1,Y(`resume`).hidden=!e}loading(){Y(`load`).hidden=!1,Y(`err`).hidden=Y(`go`).hidden=!0}error(e,t){Y(`load`).hidden=Y(`go`).hidden=!0,Y(`err`).hidden=!1,Y(`err`).firstElementChild.textContent=e;let n=(e,t)=>{Y(e).hidden=!t,Y(e).onclick=t??null};n(`retry`,t.retry),n(`simple`,t.simple),n(`copy`,t.copy?()=>void this.copy(location.href,`链接已复制，请粘贴到系统浏览器打开`):void 0)}onStart(e,t){Y(`start`).onclick=()=>e(!1),Y(`resume`).onclick=()=>e(!0),Y(`setup`).onclick=t}live(){Y(`cover`).classList.add(`live`)}closeCover(){Y(`cover`).classList.add(`gone`),Y(`hud`).hidden=!1,this.wake(16e3)}hint(e){Y(`lead`).textContent=e}apply(e){this.s=e,document.body.classList.toggle(`left`,e.leftHanded),document.documentElement.style.setProperty(`--touch`,String(e.touchOpacity)),Y(`stats`).hidden=!e.stats,this.restStick()}restStick(){let e=this.pad.clientWidth||innerWidth,t=this.pad.clientHeight||innerHeight,n=getComputedStyle(document.documentElement),r=e=>parseFloat(n.getPropertyValue(e))||0,i=this.s.leftHanded?e-116-r(`--r`):116+r(`--l`);this.stick.style.transform=`translate(${i}px,${t-108}px)`,this.stick.lastElementChild.style.transform=``,this.stick.classList.remove(`on`,`full`)}drawStick(e){e.y>.3&&this.tipDone(`move`),e.active?(this.stickOn=!0,this.stick.style.transform=`translate(${e.ox}px,${e.oy}px)`,this.stick.lastElementChild.style.transform=`translate(${e.x*44}px,${-e.y*44}px)`,this.stick.classList.add(`on`),this.stick.classList.toggle(`full`,e.full)):this.stickOn&&(this.stickOn=!1,this.restStick())}relayout(){this.s&&this.restStick(),this.half=Y(`compass`).clientWidth/2||this.half}tips(e){for(let t of[`move`,`look`])Y(`tip-${t}`).hidden=!e;this.buttons.fly.classList.toggle(`hey`,e),Y(`hud`).classList.toggle(`learn`,e),e&&setTimeout(()=>Y(`hud`).classList.remove(`learn`),24e3)}tipDone(e){let t=Y(`tip-${e}`);t.hidden||=!0}setGoal(e){this.goal=e;for(let t of this.marks)t.el.classList.toggle(`goal`,t.at?.name===e)}landmarks(e){for(let e of this.marks)e.el.remove();let t=Y(`compass`);this.marks=[[`北`,0],[`西`,90],[`南`,180],[`东`,-90]].map(([e,n])=>{let r=g8(`em`,``,e);return t.append(r),{at:null,bearing:n*Math.PI/180,el:r,x:NaN,d:0}});for(let n of e){let e=g8(`i`);e.innerHTML=n6(n.icon),t.append(e),this.marks.push({at:n,bearing:0,el:e,x:NaN,d:0})}}flight(e){let t=this.shown,n=Math.round(e.speed*3.6),r=Math.round(e.altitude);n!==t.v&&(t.v=n,Y(`speed`).firstElementChild.textContent=String(n)),r!==t.h&&(t.h=r,Y(`alt`).firstElementChild.textContent=String(r)),e.air!==t.air&&(t.air=e.air,Y(`dial`).classList.toggle(`air`,e.air),e.air&&this.buttons.fly.classList.remove(`hey`));let i=Math.round(e.heading*y8*2)/2;i!==t.belt&&(t.belt=i,Y(`belt`).style.transform=`translateX(${(i%34.5+34.5)%34.5-34.5}px)`);let a=this.half,o=``,s=26;for(let t of this.marks){t.at&&(t.bearing=Math.atan2(e.x-t.at.x,e.z-t.at.z),t.d=Math.hypot(e.x-t.at.x,e.z-t.at.z));let n=t.at!==null&&t.at.name===this.goal,r=t.bearing-e.heading,i=Math.round(-Math.atan2(Math.sin(r),Math.cos(r))*y8*2)/2;n&&(i=H(i,-a+14,a-14));let c=t.at!==null&&t.d<t.at.r*.4||!n&&t.at!==null&&this.marks.some(e=>e!==t&&e.at&&Math.abs(e.x-i)<21&&(e.at.name===this.goal||e.d<t.d));t.at&&!c&&Math.abs(i)<s&&(s=Math.abs(i),o=`${t.at.name}  ${S8(t.d)}`),i!==t.x&&(t.x=i,t.el.style.transform=`translateX(${H(i,-a-20,a+20)}px)`);let l=c||Math.abs(i)>a+14?`0`:`1`;t.el.style.opacity!==l&&(t.el.style.opacity=l)}o!==t.aim&&(t.aim=o,o&&(Y(`aim`).textContent=o),Y(`aim`).classList.toggle(`on`,o!==``))}place(e,t){let n=Y(`place`);n.firstElementChild.textContent=e,n.lastElementChild.textContent=t,n.classList.remove(`on`),n.offsetWidth,n.classList.add(`on`),clearTimeout(this.placeTimer),this.placeTimer=window.setTimeout(()=>n.classList.remove(`on`),5200)}state(e){if(e.fly!==this.flyLabel){this.flyLabel=e.fly;let t=this.buttons.fly;t.querySelector(`.g`).style.setProperty(`--n`,String(_8.indexOf(b8[e.fly]))),t.lastElementChild.textContent=e.fly===`取消降落`?`取消`:e.fly,t.setAttribute(`aria-label`,e.fly)}let t=(e,t)=>{this.buttons[e].classList.contains(`on`)!==t&&(this.buttons[e].classList.toggle(`on`,t),this.buttons[e].setAttribute(`aria-pressed`,String(t)))};t(`cruise`,e.cruise),t(`freelook`,e.freelook);let n=e.air||e.swim?`翻滚`:e.rest;if(n!==this.turnLabel){this.turnLabel=n;let t=this.buttons.roll;t.querySelector(`.g`).style.setProperty(`--n`,String(_8.indexOf(e.air||e.swim?`roll`:`rest`))),t.lastElementChild.textContent=n,t.setAttribute(`aria-label`,n)}}toggleBare(){this.bare=!this.bare,Y(`hud`).classList.toggle(`bare`,this.bare),Y(`place`).hidden=this.bare,this.bare&&this.toast(`界面已隐藏，双击画面可恢复`)}get isBare(){return this.bare}toast(e,t=2600){Y(`toast`).textContent=e,Y(`toast`).classList.add(`on`),clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>Y(`toast`).classList.remove(`on`),t)}stats(e){Y(`stats`).textContent=e}auto(e,t){Y(`auto`).hidden=e===null,e!==null&&(Y(`auto`).firstElementChild.textContent=e),t&&(Y(`auto`).lastElementChild.onclick=t)}cover(){Y(`hud`).classList.toggle(`off`,!Y(`menu`).hidden||!Y(`photo`).hidden||!Y(`rotate`).hidden)}sky(e){let t=!Y(`sky`).hidden;Y(`sky`).hidden=!e;for(let t of[`hud`,`photo`])Y(t).classList.toggle(`sky`,e!==null);if(Y(`place`).classList.remove(`on`),!e){t&&this.onSound(`back`);return}this.onSound(`open`);let n=Y(`arc`).querySelector(`input`),r=Y(`times`),i=r.querySelector(`input`);if(!this.presets.length)for(let[e,t]of by){let n=g8(`button`,``,e);n.type=`button`,r.insertBefore(n,i.parentElement),this.presets.push([n,t])}for(let[t,n]of this.presets)t.onclick=()=>{this.onSound(`move`);for(let[e]of this.presets)e.classList.toggle(`on`,e===t);e.go(n,!1)};let a=()=>{for(let[e]of this.presets)e.classList.remove(`on`)};if(a(),n.onpointerdown=()=>{this.dragging=!0},n.onpointerup=n.onpointercancel=()=>{this.dragging=!1},n.oninput=()=>{a(),e.go(Number(n.value),!0)},!this.skies.length)for(let[e,t]of xy){let n=g8(`button`,``,e);n.type=`button`,Y(`skies`).append(n),this.skies.push([n,t])}for(let[t,n]of this.skies){let r=n===e.weather;t.classList.toggle(`on`,r),t.setAttribute(`aria-pressed`,String(r)),t.onclick=()=>{this.onSound(`move`);for(let[e]of this.skies)e.classList.toggle(`on`,e===t),e.setAttribute(`aria-pressed`,String(e===t));e.onWeather(n)}}i.checked=e.held,i.onchange=()=>{this.onSound(`move`),e.hold(i.checked)},r.querySelector(`.btn`).onclick=e.done,this.minute=-1}get skyOpen(){return!Y(`sky`).hidden}hour(e){let t=Math.floor(e),n=t<360||t>=1080;if(t===this.minute||(this.minute=t,this.buttons.time.querySelector(`.g`).style.setProperty(`--n`,String(_8.indexOf(n?`moon`:`sun`))),!this.skyOpen))return;let r=Y(`arc`),i=r.querySelector(`input`),a=r.querySelector(`i`),o=`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`;Y(`hour`).firstElementChild.textContent=Sy(t),Y(`hour`).lastElementChild.textContent=o,this.dragging||(i.value=String(t)),i.setAttribute(`aria-valuetext`,`${Sy(t)} ${o}`),a.style.transform=`translate(${(t/1440*r.clientWidth).toFixed(1)}px,${(46+34*Math.cos(t/720*Math.PI)).toFixed(1)}px)`,a.classList.toggle(`night`,n)}rotate(e){Y(`rotate`).hidden=!e,this.cover()}snapshot(e){let t=document.querySelector(`#menu .veil`);t.width=96,t.height=Math.max(1,Math.round(96*e.height/Math.max(1,e.width)));let n=t.getContext(`2d`);n.filter=`blur(1.5px)`,n.drawImage(e,0,0,t.width,t.height),document.documentElement.style.setProperty(`--veil`,`url(${t.toDataURL(`image/jpeg`,.8)})`)}menu(e){let t=!Y(`menu`).hidden;if(Y(`menu`).hidden=!e,this.cover(),!e)return;t||this.onSound(`open`),Y(`trip`).textContent=e.trip,Y(`items`).replaceChildren(...e.items.map(([e,t])=>{let n=g8(`button`,``,e);return n.type=`button`,n.onclick=t,n})),Y(`items`).firstElementChild.focus({preventScroll:!0});let{ext:n}=e.chart,r=(e,t)=>`${50+(e-t)/n.half*50}%`,i=()=>{if(Y(`menu`).hidden)return;let t=Y(`chart`).querySelector(`canvas`);t.width=t.height=e.chart.canvas.width,e.chart.work(14)?t.getContext(`2d`).drawImage(e.chart.canvas,0,0):requestAnimationFrame(i),Y(`chart`).classList.toggle(`done`,e.chart.done)};i();let a=Y(`pins`),o=t=>{let n=e.marks.find(e=>e.name===t),r=Y(`ride`);r.hidden=!n||!e.ride(n.name),r.onclick=()=>e.travel(t),Y(`legend`).textContent=n?`罗盘已指向${n.name}，${S8(Math.hypot(n.x-e.me.x,n.z-e.me.z))}`:`轻点地图上的地名，罗盘会为你指路`},s=(Y(`chart`).clientWidth||340)/2,c=h8(e.marks.map(t=>({x:(t.x-n.x)/n.half*s,y:(t.z-n.z)/n.half*s,w:t.name.length*12.5+4,rank:(this.goal===t.name?4:0)+(e.awake(t.name)?2:0)+ +!!e.seen.has(t.name)})),s);a.replaceChildren(...e.marks.map((t,n)=>{let r=e.seen.has(t.name)||e.awake(t.name),i=g8(`button`,`${e.seen.has(t.name)?`seen`:``} ${e.awake(t.name)?`awake`:``}`),l=c[n];i.type=`button`,i.style.left=`${s+l.x}px`,i.style.top=`${s+l.y}px`,i.dataset.side=l.side,i.setAttribute(`aria-label`,t.name),i.innerHTML=`${n6(t.icon)}<span>${t.name}</span>`;let u=()=>i.classList.toggle(`goal`,this.goal===t.name);return i.onclick=()=>{e.setGoal(this.goal===t.name?``:t.name);for(let e of a.children)e.dispatchEvent(new Event(`goal`));o(this.goal)},i.addEventListener(`goal`,u),u(),r||i.classList.add(`far`),i}));let l=g8(`i`,`me`);l.style.left=r(H(e.me.x,n.x-n.half*.96,n.x+n.half*.96),n.x),l.style.top=r(H(e.me.z,n.z-n.half*.96,n.z+n.half*.96),n.z),l.style.rotate=`${-e.me.heading}rad`,a.append(l),o(this.goal)}photo(e,t){if(Y(`photo`).hidden=!e,this.cover(),Y(`photo`).classList.remove(`bare`,`flash`),Y(`place`).hidden=e||this.bare,t)for(let e of Y(`photo`).querySelectorAll(`button`))e.onclick=()=>{let n=e.dataset.a;n===`bare`?(Y(`photo`).classList.add(`bare`),this.toast(`轻点画面恢复按钮`,1500)):(n===`shot`&&(Y(`photo`).classList.remove(`flash`),Y(`photo`).offsetWidth,Y(`photo`).classList.add(`flash`)),t(n))}}get photoBare(){return Y(`photo`).classList.contains(`bare`)}photoShow(){Y(`photo`).classList.remove(`bare`)}open(e,t,n){let r=Y(e),i=g8(`header`),a=g8(`button`,`btn`,`完成`);a.type=`button`,a.onclick=()=>r.close(),i.append(g8(`h2`,``,t),a);let o=g8(`div`,`body`);o.append(...n),r.replaceChildren(i,o),r.onclose=()=>{r.replaceChildren(),this.onSound(`back`),this.onPanel(!1)},r.open||(this.onPanel(!0),r.showModal()),r.scrollTop=0}sheet(e,t){this.open(`panel`,e,t)}close(){for(let e of[`panel`,`result`]){let t=Y(e);t.open&&t.close()}}buttonsRow(e){let t=document.createElement(`div`);t.className=`row-end`;for(let[n,r,i]of e){let e=g8(`button`,i?`btn quiet`:`btn`,n);e.type=`button`,e.onclick=r,t.append(e)}return t}showPhoto(e,t,n=[]){let r=URL.createObjectURL(e),i=new Image;i.src=r,i.alt=`刚拍下的照片`;let a=`旷野之境-${new Date().toISOString().slice(0,19).replace(/[:T]/g,`-`)}.png`,o=g8(`figure`);o.append(i,g8(`figcaption`,``,t));let s=g8(`div`,`aside`);for(let e of n)s.append(g8(`p`,`found`,e));s.append(g8(`p`,``,`长按照片可以保存到相册。`));let c=[],l=new File([e],a,{type:`image/png`});navigator.canShare?.({files:[l]})&&c.push([`分享或保存`,()=>void navigator.share({files:[l]}).catch(()=>{})]),x8||c.push([`下载`,()=>this.download(r,a),c.length>0]),s.append(this.buttonsRow(c)),this.open(`result`,`照片`,[o,s]),Y(`result`).addEventListener(`close`,()=>URL.revokeObjectURL(r),{once:!0})}download(e,t){let n=document.createElement(`a`);n.href=e,n.download=t,n.click()}async copy(e,t){try{await navigator.clipboard.writeText(e),this.toast(t)}catch{let n=document.createElement(`textarea`);n.value=e,(document.querySelector(`dialog[open]`)??document.body).append(n),n.select();let r=!1;try{r=document.execCommand(`copy`)}catch{}n.remove(),this.toast(r?t:`此浏览器不允许复制，请手动选择`)}}showReport(e){let t=[[`全程`,e.total],[`前 3 分钟`,e.first3min],[`后 3 分钟`,e.last3min],...Object.entries(e.bySegment)],n=document.createElement(`table`),r=(e,t)=>{let r=document.createElement(`tr`);for(let n of e){let e=document.createElement(t);e.textContent=n,r.append(e)}n.append(r)};r([`路段`,`时长`,`平均帧率`,`1% Low`,`P99 毫秒`,`最长毫秒`],`th`);for(let[e,n]of t)n&&r([e,`${Math.round(n.seconds)} 秒`,n.avgFps.toFixed(1),n.low1Fps.toFixed(1),n.p99Ms.toFixed(1),n.maxMs.toFixed(0)],`td`);let i=document.createElement(`div`);i.className=`scroll`,i.append(n);let a=document.createElement(`p`);a.textContent=`内部短边 ${JSON.stringify(e.internalShortSide)}，超过 34 毫秒的帧 ${e.hitches.length} 次。完整日志含设备、画质和卡顿坐标。`;let o=JSON.stringify(e,null,1);this.open(`result`,`帧率结果`,[i,a,this.buttonsRow([[`复制日志`,()=>void this.copy(o,`日志已复制`)],...x8?[]:[[`下载日志`,()=>{let e=URL.createObjectURL(new Blob([o],{type:`application/json`}));this.download(e,`wild-horizon-perf.json`),setTimeout(()=>URL.revokeObjectURL(e),5e3)},!0]]])])}settings(t,n){let r={...t},i=()=>this.onSettings({...r}),a=(e,t,n)=>{let r=document.createElement(`label`);r.className=`opt`;let i=document.createElement(`span`);if(i.textContent=e,n){let e=document.createElement(`small`);e.textContent=n,i.append(e)}return r.append(i,t),r},o=(e,t,n)=>{let a=document.createElement(`input`);a.type=`range`,a.min=String(t),a.max=String(n),a.step=`0.05`,a.value=String(r[e]);let o=()=>a.style.setProperty(`--v`,String((Number(a.value)-t)/(n-t)));return a.oninput=()=>{r[e]=Number(a.value),o(),i()},o(),a},s=e=>{let t=document.createElement(`input`);return t.type=`checkbox`,t.checked=r[e],t.onchange=()=>{r[e]=t.checked,i()},t},c=(e,t,n,a)=>{let o=document.createElement(`fieldset`);o.className=`opt pick`;let s=document.createElement(`legend`);if(s.textContent=t,a){let e=document.createElement(`small`);e.textContent=a,s.append(e)}let c=document.createElement(`div`);for(let[t,a]of n){let n=document.createElement(`label`),o=document.createElement(`input`);o.type=`radio`,o.name=e,o.checked=r[e]===t,o.onchange=()=>{r[e]=t,i()};let s=document.createElement(`span`);s.textContent=a,n.append(o,s),c.append(n)}return o.append(s,c),o},l=(e,t,n,r)=>{let i=document.createElement(`button`);return i.type=`button`,i.className=`btn`,i.textContent=n,i.onclick=r,a(e,i,t)},u=g8(`input`);u.type=`checkbox`,u.checked=n.first,u.onchange=()=>n.setFirst(u.checked);let d=document.createElement(`small`);d.textContent=n.info;let f=document.createElement(`a`);f.href=`./licenses.txt`,f.target=`_blank`,f.rel=`noopener`,f.textContent=`素材与开源许可`;let p=document.createElement(`p`);p.className=`foot`,p.append(d,f);let m=[[`hand`,`操控`,`aim`,[a(`转向灵敏度`,o(`sensitivity`,.3,2.5)),a(`左手转向布局`,s(`leftHanded`),`摇杆换到右侧`),a(`上下反转`,s(`invertY`)),a(`贴地辅助`,s(`assist`),`低飞时自动顺着坡面抬升`),a(`旅程指引`,s(`guide`),`关掉后只留自由飞行，风铃随时还能敲`),a(`按键透明度`,o(`touchOpacity`,.1,1))]],[`lens`,`镜头`,`photo`,[a(`镜头距离`,o(`zoom`,.6,2),`也可以在转向区双指捏合`),a(`转弯侧倾`,o(`bank`,0,1)),a(`第一人称`,u),a(`运动模糊`,o(`blur`,0,1),`流畅档不启用`)]],[`sound`,`声音`,`wind`,[a(`音乐`,o(`music`,0,1)),a(`环境`,o(`ambience`,0,1),`风声、浪声和雨声`),a(`动作`,o(`effects`,0,1),`起落、脚步和水花`)]],[`pic`,`画面`,`peak`,[c(`quality`,`画质`,[[`auto`,`自动`],[`low`,`流畅`],[`balanced`,`均衡`],[`high`,`高清`]],`自动会按这台手机的流畅度选择`),c(`resolution`,`清晰度`,[[0,`自动`],[720,`720p`],[900,`900p`],[1080,`1080p`]]),c(`fps`,`帧率`,[[60,`60 帧`],[30,`30 帧`],[0,`不限`]],`30 帧更省电，不限仅供测试`),a(`显示帧率`,s(`stats`))]],[`misc`,`其他`,`flower`,[...n.full?[l(`全屏`,`隐藏浏览器边栏`,`打开`,n.full)]:[],...n.auto?[l(`自动路线测帧`,`沿固定路线自动飞行并记录帧率`,`开始`,n.auto)]:[],p]]],h=document.createElement(`div`);h.className=`tabs`,h.setAttribute(`role`,`tablist`);let g=m.map(([t,n,r,i],a)=>{let o=document.createElement(`button`);o.type=`button`,o.id=`tab-${t}`,o.className=t,o.setAttribute(`role`,`tab`),o.setAttribute(`aria-controls`,`page-${t}`),o.innerHTML=`${n6(r)}<span>${n}</span>`;let s=document.createElement(`section`);return s.id=`page-${t}`,s.setAttribute(`role`,`tabpanel`),s.setAttribute(`aria-labelledby`,o.id),s.append(...i),o.onclick=()=>_(a),o.onkeydown=t=>{let n={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[t.key];n&&(t.preventDefault(),_((a+n+m.length)%m.length),h.children[e.page].focus())},h.append(o),s}),_=t=>{e.page=t,g.forEach((e,n)=>{e.hidden=n!==t;let r=h.children[n];r.setAttribute(`aria-selected`,String(n===t)),r.tabIndex=n===t?0:-1})};_(e.page),this.open(`panel`,`设置`,[h,...g])}};G(C8,`page`,0);var w8=`modulepreload`,T8=function(e,t){return new URL(e,t).href},E8={},ex={},tx=function(e){return e.pathname.endsWith(`.css`)},nx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},rx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=T8(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=tx(i);return nx(E8,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ex[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:w8,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ex[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ex[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ix=Object.values(Object.assign({"../../world/index.ts":()=>rx(()=>import(`./world-BrPagUXI.js`),[],import.meta.url)}))[0];async function ax(e){return ix&&e!==`standin`?{kind:`world`,create:(await ix()).createWorld}:{kind:`standin`,create:(await rx(async()=>{let{createWorld:e}=await import(`./world-zglVhzmR.js`);return{createWorld:e}},[],import.meta.url)).createWorld}}var ox=class{constructor(e){G(this,`last`,0),G(this,`world`,void 0),this.world=e}at(e,t,n){let r=this.world.sample(e,t,n),i=Number.isFinite(r.groundY)?r.groundY:this.last;this.last=i;let a=r.waterY!==null&&Number.isFinite(r.waterY)&&r.waterY>i?r.waterY:null;return{y:a??i,ground:i,water:a,ceil:r.roofY??null}}height(e,t,n){return this.at(e,t,n).y}push(e,t,n){return this.world.collide?.(e,t,n)??!1}normal(e,t,n,r=.8,i){let a=(this.height(e+r,t,i)-this.height(e-r,t,i))/(2*r),o=(this.height(e,t+r,i)-this.height(e,t-r,i))/(2*r),s=1/Math.hypot(a,1,o);n.x=-a*s,n.y=s,n.z=-o*s}},sx=new URLSearchParams(location.search),cx=new URL(`./`,document.baseURI).href,lx=0,ux=new Cy,dx=/MicroMessenger|QQ\/|Weibo|DingTalk|AlipayClient|aweme|BytedanceWebview|NewsArticle/i.test(navigator.userAgent),fx=.0052,X=new C8,px=new s6,mx=document.getElementById(`view`),Z=function(e=i2()){let t=a2(e,Ty);if(t.quality===`low`&&t.picked!==!0&&delete t.quality,(t.quality===`balanced`||t.quality===`high`)&&t.calm!==!0&&(delete t.quality,delete t.resolution),Object.keys(t).length)return s2(t);let{touchOpacity:n,...r}=a2(e,Ey);return r.quality===`low`&&delete r.quality,s2(r)}();X.apply(Z);var hx=new Set,gx=new c0;X.onSound=e=>gx.ui(e);var _x=new c4,vx=new n4,yx=new m4,bx=r4(),xx=new F,Sx=new F,Cx={controllableMs:0},Q,$=null,wx=!1,Tx=60,Ex=null,e5=null,t5=null;async function n5(e,t){let n=await fetch(e);if(!n.ok)throw Error(`资源加载失败（${n.status}）`);let r=Number(n.headers.get(`content-length`))||18e5,i=e=>Uint8Array.from(atob(JSON.parse(e).base64),e=>e.charCodeAt(0)).buffer;if(!n.body)return i(await n.text());let a=n.body.getReader(),o=[],s=0;for(;;){let{done:e,value:n}=await a.read();if(e)break;o.push(n),s+=n.length,t(Math.min(1,s/r))}let c=new Uint8Array(s),l=0;for(let e of o)c.set(e,l),l+=e.length;return i(new TextDecoder().decode(c))}async function r5(e){X.loading(),m9=!1;let t=+!!Ex,n=0,r=`正在加载旅行者`,i=performance.now(),a=()=>{i=performance.now(),X.progress(.25*t+.65*n,`${r}…`)};a();let o=(Number(sx.get(`stall`))||45)*1e3,s=setInterval(()=>{document.hidden?i=performance.now():performance.now()-i>o&&(clearInterval(s),X.error(`网络很慢，加载停住了。可以换个网络，或重新加载试试。`,{retry:()=>location.reload()}))},1e3);try{let i=e5?null:C0(`${cx}app/`);i?.catch(()=>{}),Ex??=await n5(`${cx}app/traveler.json`,e=>{t=e,a()}),t5??=cv(await n5(`${cx}app/motion.json`,()=>{})),e5??=await i,t=1,r=`正在铺开草原与海湾`,a();let{kind:o,create:c}=await ax(e??(sx.get(`world`)===`standin`?`standin`:void 0));$?.journey?.dispose(),$?.fx.dispose(),$?.world.dispose(),$&&Q.scene.remove($.traveler.group),$=null;let l=await c({scene:Q.scene,quality:u5(),seed:42,assetBase:`${cx}world/`,onProgress:(e,t)=>{n=t>0?H(e/t,0,1):n,a()}});clearInterval(s),l.veil&&Object.assign(ev,l.veil),lx=0;let u=f2();ux.held=u!==null,ux.set(u??720),l.forecast?.(m2(),!0);let d=new ox(l),f=new b0(d);f.place(l.spawn.x,l.spawn.z,0),f.range=hy[o];let p=new ly(Ex,e5,t5,{height:(e,t,n)=>d.at(e,t,n).ground,normal:(e,t,n,r,i)=>d.normal(e,t,n,.35,i)});Q.scene.add(p.group);let m=new S0(Q.camera,d),h=o===`world`?new c8({scene:Q.scene,probe:d,flyer:f,rig:m,traveler:p,camera:Q.camera,world:l,ui:X,quest:px,audio:gx,goal:()=>m7,setGoal:e=>{m7=e,X.setGoal(e)},marks:dy[o],offer:c7}):null;for(let e of h?.save.places??[])f7.add(e);$={kind:o,world:l,probe:d,flyer:f,traveler:p,rig:m,journey:h,fx:new t4(Q.scene,uy[o]),chart:new f8((e,t)=>d.at(e,t),my)},X.landmarks(p7(o)),X.progress(.94,`正在预热画面…`),m5(),i9(1/60),await Q.renderer.compileAsync(Q.scene,Q.camera).catch(()=>{}),Q.prime(),Q.render(1/60),X.progress(1,`准备好了`),Cx.controllableMs=Math.round(performance.now()),X.ready(h2(o,42)!==null);let g=h?d3(location.hash):null;g&&X.hint(`朋友向你下了战书：${g3.find(e=>e.id===g.id)?.title??`今日风路`}，${g.time.toFixed(2)} 秒`),X.live(),m9=!0,dx?X.hint(`当前是应用内浏览器。若有卡顿或没有声音，请用系统浏览器打开。`):o===`standin`&&X.hint(`简易场景试飞版，正式的花海与海湾稍后接入。`)}catch(t){clearInterval(s),console.error(t);let n=!navigator.onLine;X.error(n?`网络好像断开了，恢复后会自动重试。`:`有内容没能加载成功，可以再试一次。`,{retry:()=>void r5(e),simple:Ex&&e!==`standin`?()=>void r5(`standin`):void 0}),n&&addEventListener(`online`,()=>void r5(e),{once:!0})}}var i5=null,a5=function(e,t=i2(),n=Date.now()){let r=a2(t,e2),i=r.at,a=r.short;return r.build!==e||typeof i!=`number`||n-i>864e5?{tier:`low`,short:0,half:!1}:{tier:r.tier===`balanced`?`balanced`:`low`,short:typeof a==`number`&&a>0?a:0,half:r.half===!0}}(`b86e7cb`),o5=a5.tier,s5=a5.short,c5=a5.half;function l5(e,t=!1){o5=e,c5=t,s5=0,l2(`b86e7cb`,{tier:e,short:0,half:c5})}var u5=()=>Z.quality===`auto`?o5:Z.quality,d5=()=>Z.fps===30||Tx<45||c5&&Z.fps===60&&Z.quality===`auto`?30:60;function f5(){let e=Math.min(innerWidth,innerHeight)*devicePixelRatio;i5=Z.resolution===0&&Z.fps!==0?new g4(u5(),e,d5(),Z.quality===`auto`?s5:0):null}function p5(){let e=Math.min(innerWidth,innerHeight)*devicePixelRatio;return Math.min(i5?i5.short:Z.resolution||(u5()===`high`?1080:720),Math.max(e,320))}function m5(){let e=mx.clientWidth||innerWidth,t=mx.clientHeight||innerHeight,n=p5()/Math.min(e,t),r=Math.sqrt(Math.min(1,p5()**2*2.25/(e*t*n*n))),i=Math.min(e,t)*devicePixelRatio;Q.configure(u5(),e*n*r,t*n*r,Z.blur,Math.min(u5()===`low`?840:1080,i)*r)}function h5(e,t){if(t!==hx.has(e)&&(t?hx.add(e):hx.delete(e),_x.cancelAll(),vx.release(),X.drawStick(_x.stick),e===`menu`&&t&&i7(),wx)){let n=hx.has(`hidden`)||hx.has(`portrait`)||hx.has(`context`);n?gx.suspend():gx.unlock(),gx.duck(hx.size>0),e===`menu`&&t&&g7(),X.menu(hx.has(`menu`)&&!n?v7():null)}}var g5=()=>matchMedia(`(orientation: portrait)`).matches&&matchMedia(`(pointer: coarse)`).matches;function _5(){X.rotate(g5()),h5(`portrait`,g5()),_x.cancelAll(),X.relayout(),$&&m5()}function v5(){h5(`hidden`,!0),wx&&!t7&&h5(`menu`,!0),w5()}document.addEventListener(`visibilitychange`,()=>{document.hidden?v5():(h5(`hidden`,!1),wx&&S5())}),addEventListener(`pagehide`,v5),addEventListener(`pageshow`,()=>h5(`hidden`,!1)),addEventListener(`blur`,()=>{_x.cancelAll(),vx.release()}),addEventListener(`resize`,()=>{clearTimeout(y5),y5=window.setTimeout(_5,60)}),addEventListener(`orientationchange`,()=>setTimeout(_5,250));var y5=0;for(let e of[`gesturestart`,`gesturechange`,`dblclick`])document.addEventListener(e,e=>e.preventDefault(),{passive:!1});var b5=0;mx.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),w5(),h5(`context`,!0),X.toast(`画面被系统回收，正在恢复…`,8e3),b5=window.setTimeout(()=>{document.getElementById(`cover`).classList.remove(`gone`),X.error(`画面没能自动恢复。重新加载后，可以从上次落点继续。`,{retry:()=>location.reload()})},6e3)}),mx.addEventListener(`webglcontextrestored`,()=>{clearTimeout(b5),m5(),h5(`context`,!1),wx&&h5(`menu`,!0)});var x5=null;async function S5(){try{x5=x5&&!x5.released?x5:await navigator.wakeLock?.request(`screen`)??null}catch{}}var C5=null;function w5(){C5&&$&&wx&&u2({world:$.kind,seed:42,...C5})}var T5=!1,E5=!1,e7=null,t7=null,n7=new w2;n7.onChange=e=>X.offerFull(e),n7.onGuide=e=>{h5(`panel`,e),e||_5()};function r7(){_x.cancelAll(),X.sky({go:(e,t)=>ux.to(e,t),hold:e=>{ux.held=e,a7()},held:ux.held,done:i7,weather:m2(),onWeather:e=>{p2(e),$?.world.forecast?.(e)}})}function i7(){X.skyOpen&&(X.sky(null),a7())}function a7(){d2(ux.held?vy(ux.goalSec):null)}function o7(e){!$||!wx||hx.size||t7&&e!==`menu`&&e!==`hide`&&e!==`view`||$.journey?.locked&&e!==`menu`||(e===`fly`?bx.toggleFly=!0:e===`cruise`?(bx.cruise=!0,X.toast($.flyer.cruiseSpeed>0?`巡航关闭`:`巡航开启：单指转向，左手可调速度`)):e===`roll`?$.flyer.mode===`ground`?$.flyer.rest():bx.roll=!0:e===`freelook`?((T5=!T5)||$.rig.reset(),X.toast(T5?`环视：只转镜头，飞行方向不变`:`环视关闭`,1600)):e===`recenter`?($.rig.reset(),$.flyer.pitch*=.15):e===`full`?n7.toggle():e===`view`?E5=!E5:e===`hide`?X.toggleBare():e===`photo`?u7():e===`book`?l7():e===`time`?X.skyOpen?i7():r7():h5(`menu`,!0))}X.onAction=o7;var s7=null;function c7(){let e=$;if(!e?.world.hearth||e.flyer.mode!==`ground`||hx.size)return null;let t=e.flyer;if((s7?s7.distanceTo(t.pos):1/0)<5)return{head:`熄灭篝火`,text:`火慢慢暗下去，天上的星会更亮`,act:()=>{s7=null,e.world.hearth(null)}};if(t.restGoal>.95)return null;let n=t.facing-.62,r=t.pos.x-Math.sin(n)*2,i=t.pos.z-Math.cos(n)*2,a=e.probe.at(r,i,t.pos.y+1);return a.water!==null||Math.abs(a.ground-t.pos.y)>.9?null:{head:`生一堆火`,text:`捡几根柴，陪自己坐一会儿`,act:()=>{s7=new F(r,a.ground,i),e.world.hearth(s7),gx.kindle()}}}function l7(e){let t=hx.has(`menu`);$?.journey?.open(e,()=>{t&&h5(`menu`,!1)})}function u7(){$?.journey?.busy?X.toast(`先飞完这一段，再来拍照`):(i7(),_x.cancelAll(),e7={zoom:Z.zoom,shoot:!1},gx.duck(!0),X.photo(!0,e=>{e===`shot`?e7&&(e7.shoot=!0):e===`time`?r7():d7()}),X.toast(`时间已停住，滑动取景，双指缩放`))}function d7(){i7(),px.frame([]),e7=null,_x.cancelAll(),$?.rig.reset(),X.photo(!1),gx.duck(!1)}var f7=new Set,p7=e=>e===`world`?[...dy[e],fy]:dy[e],m7=``,h7=0;function g7(){$&&!Q.renderer.getContext().isContextLost()&&(Q.render(0),X.snapshot(mx))}var _7=()=>Sy(ux.minute);function v7(){let e=$,t=()=>h5(`menu`,!1);return{trip:`${_7()}，已经飞过 ${(h7/1e3).toFixed(1)} 公里`,chart:e.chart,marks:p7(e.kind),seen:f7,goal:m7,me:{x:e.flyer.pos.x,z:e.flyer.pos.z,heading:e.flyer.yaw},setGoal:e=>{m7=e,X.setGoal(e)},awake:t=>e.journey?.isAwake(t)===!0,ride:t=>e.journey?.busy===!1&&(e.journey.isAwake(t)||e.journey.save.places.has(t)),travel:n=>{t(),e.journey?.travel(n)},items:[[`继续旅程`,t],...t7||!e.journey||e.journey.inScene?[]:[[`旅册`,()=>l7()]],...t7?[]:[[`摄影`,()=>{t(),u7()}],[`隐藏界面`,()=>{t(),X.toggleBare()}]],[`设置`,y7],...t7?[]:[[`回到花海`,()=>{e.journey?.leave();let n=e.world.spawn;e.flyer.place(n.x,n.z,0),e.rig.snap(),t()}]]]}}function y7(){let e=performance.getEntriesByType(`resource`).reduce((e,t)=>e+(t.transferSize||0),0);X.settings(Z,{auto:wx?()=>{X.close(),h5(`menu`,!1),x7()}:null,full:n7.offered?()=>{X.close(),n7.enter()}:null,first:E5,setFirst:e=>{E5=e},info:`版本 b86e7cb，${$?.kind===`world`?`正式场景`:`简易场景`}，内部 ${Q.size.x}×${Q.size.y}，本次下载 ${(e/1048576).toFixed(2)} MB，加载到可操控 ${(Cx.controllableMs/1e3).toFixed(1)} 秒`})}X.onPanel=e=>{e&&!hx.has(`menu`)&&g7(),h5(`panel`,e)},X.onSettings=e=>{e.quality===`auto`&&Z.quality!==`auto`&&l5(`low`);let t=e.quality!==Z.quality||e.resolution!==Z.resolution||e.fps!==Z.fps||e.blur>.01!=Z.blur>.01;Z=e,c2(e),X.apply(e),_x.stickOnLeft=!e.leftHanded,gx.setVolumes(e.music,e.ambience,e.effects),Q.blur=e.blur,$&&($.flyer.assist=e.assist,$.journey&&($.journey.guide=e.guide)),t&&(f5(),m5())},_x.stickOnLeft=!Z.leftHanded;var b7=``;function x7(){if(!$)return;let{flyer:e,world:t,rig:n,probe:r}=$;$.journey?.enable(!1),e.place(t.spawn.x,t.spawn.z,0),e.assist=!0,n.snap(),T5=E5=!1,t7=new d4(u4($.kind,r,t.spawn.x,t.spawn.z)),yx.start(),b7=``,S5(),X.auto(`自动路线`,S7)}function S7(){if(!$||!t7)return;yx.stop();let e=t7.lap;t7=null,$.flyer.assist=Z.assist,$.journey?.enable(!0),X.auto(null),X.showReport({...C7(),laps:e,...yx.report()})}function C7(){let e=Q.renderer.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`);return{build:`b86e7cb`,date:new Date().toISOString(),world:$?.kind,userAgent:navigator.userAgent,gpu:t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),screen:`${screen.width}×${screen.height}@${devicePixelRatio}`,viewport:`${innerWidth}×${innerHeight}`,estimatedRefreshHz:Tx,quality:u5(),qualitySetting:Z.quality,resolutionSetting:Z.resolution||`自动`,fpsSetting:Z.fps||`不限制`,motionBlur:u5()===`low`?0:Z.blur,controllableMs:Cx.controllableMs,frameGeneration:!1}}vx.onKey=e=>{let t={Space:`fly`,KeyC:`cruise`,KeyX:`roll`,KeyF:`freelook`,KeyR:`recenter`,KeyV:`view`,KeyP:`photo`,KeyH:`hide`,KeyM:`menu`,KeyT:`time`,KeyB:`book`,KeyG:`full`,Escape:`menu`};if(X.skyOpen&&!hx.size&&(e===`Escape`||e===`KeyT`)){i7();return}if(e7){e===`KeyT`?r7():e===`KeyP`||e===`Escape`?d7():e===`Enter`&&(e7.shoot=!0);return}if(e===`F3`){X.onSettings({...Z,stats:!Z.stats});return}if(hx.has(`menu`)&&!hx.has(`panel`)&&(e===`Escape`||e===`KeyM`)){h5(`menu`,!1);return}if((e===`KeyE`||e===`Enter`)&&!hx.size&&wx){px.onDeed();return}let n=t[e];n&&o7(n)};var w7=0,T7=0,E7=0,e9=0;function t9(){let e=_x.consumeLook(),t=fx*Z.sensitivity,n=e.x*t+vx.lookX*.0028*Z.sensitivity,r=(e.y*t+vx.lookY*.0028*Z.sensitivity)*(Z.invertY?1:-1),i=e.pinch*1.08**vx.wheel;vx.lookX=vx.lookY=vx.wheel=0,Math.abs(e.x)+Math.abs(e.y)>6&&X.tipDone(`look`),e7?(e7.zoom=H(e7.zoom*i,.35,3),$.rig.addFreeLook(n,r)):(i!==1&&(Z={...Z,zoom:H(Z.zoom*i,.6,2)},clearTimeout(e9),e9=window.setTimeout(()=>c2(Z),600)),t7||(bx.moveX=_x.stick.x,bx.moveY=_x.stick.y,bx.boost=_x.stick.full,vx.apply(bx),T5?$.rig.addFreeLook(n,r):(bx.lookX=n,bx.lookY=r)))}function n9(e){let t=$.probe.at(e.x,e.z);if(t.water!==null)return`water`;let n={x:0,y:1,z:0};return $.probe.normal(e.x,e.z,n),n.y<.8?`rock`:t.ground<3?`sand`:`grass`}function r9(){let e=$.world.light?.();e&&(Q.sun.dir.copy(e.dir),Q.sun.color.set(e.color.r,e.color.g,e.color.b),Q.sun.low=e.low,Q.sun.day=e.day)}function i9(e){let t=$,{flyer:n,rig:r,traveler:i,fx:a,world:o,probe:s}=t;lx+=e,ux.step(e),t7&&t7.update(e,n,bx),t.journey?.locked&&(Object.assign(bx,r4()),n.cruiseSpeed=0);let c=n.vel.y,l=n.mode===`air`;d9=bx.boost,n.update(e,bx),h7+=n.speed*e,Object.assign(bx,r4()),xx.set(1.6+.9*Math.sin(lx*.43),.15*Math.sin(lx*.9),1.1+.8*Math.sin(lx*.31+1)),i.update(e,lx,n,xx),a.update(e,n,s,Q.size.y),i.headPosition(Sx),r.update(e,n,{zoom:Z.zoom,bank:Z.bank,firstPerson:E5,freeLook:T5},Sx),i.visible=!E5,t.journey?.update(e,lx,1-gy(t.kind,ux.sec)),Q.heroDistance=E5||t.journey?.inScene?0:r.distance,Q.hero.set(n.pos.x,n.pos.y+.95,n.pos.z);for(let e of n.events)e===`takeoff`?gx.takeoff():e===`land`?gx.land(H(-c/8,0,1)):e===`roll`?gx.roll():e===`burst`?gx.burstWind():e===`bump`?gx.bump():e===`splash`&&(gx.splash(),t.world.plunge?.(n.pos,H(-c/8,.25,1)));if(n.events.length=0,i.footstep&&gx.footstep(n9(n.pos),n.speed),a.skim>.35&&l9<=.35&&l&&gx.splash(),l9=a.skim,(w7-=e)<=0){w7=.4;let e=0;for(let t=0;t<8;t++){let r=t%2?90:230;s.at(n.pos.x+Math.cos(t*.785)*r,n.pos.z+Math.sin(t*.785)*r).water!==null&&e++}E7=Math.min(1,e/4),!n.overWater&&!t7&&(s.normal(n.pos.x,n.pos.z,c9),c9.y>.85&&(C5={x:n.pos.x,z:n.pos.z,yaw:n.yaw}))}T7=W(T7,E7,.8,e),w7===.4&&wx&&s9(n.pos);let u=o.ambience?.()??{};(u.flutter??0)>.9&&!u9&&gx.flutter(),u9=(u.flutter??0)>.2;let d=u.night??gy(t.kind,ux.sec);gx.update({dt:e,speed:n.speed,altitude:n.altitude,air:n.mode===`air`,overWater:n.overWater,sea:T7,brush:a.brush,skim:a.skim,height:n.pos.y,rain:u.rain??0,stream:u.stream??0,night:d,streamSide:u.streamSide??0,fire:u.fire??0,fireSide:u.fireSide??0,gale:u.gale??0,cave:u.cave??0,under:Q.water}),i.setEnvironment(Q.scene.environment,(1-.8*d)*(1-.72*(u.cave??0)));let f=o.exposure?.();f!==void 0&&Number.isFinite(f)&&(Q.renderer.toneMappingExposure=H(f,.1,8)),Q.water=+((o.submerged?.()??0)>0),s7&&Math.hypot(s7.x-n.pos.x,s7.z-n.pos.z)>160&&(s7=null,o.hearth?.(null)),o.update({dt:e,time:lx,clock:ux.sec,feet:n.pos,velocity:n.vel,camera:Q.camera,quality:u5()}),r9(),Q.aperture=W(Q.aperture,0,.2,e),X.state({fly:n.mode===`air`?n.landing?`取消降落`:`降落`:`起飞`,cruise:n.cruiseSpeed>0,air:n.mode===`air`,swim:n.mode===`swim`,rest:n.restGoal===1?`坐下`:n.restGoal>.3?`躺下`:`起身`,freelook:T5})}var a9=new Map,o9=``;function s9(e){let t=e.y>235?py:dy[$.kind].find(t=>Math.hypot(e.x-t.x,e.z-t.z)<t.r),n=t?.name??``;n!==o9&&(o9=n,n&&(f7.add(n),$.journey?.remember(n)),n===m7&&m7&&(!$.journey||$.journey.isAwake(m7))&&(m7=``,X.setGoal(``)),!t||lx-(a9.get(n)??-99)<60||$.journey?.busy||(a9.set(n,lx),X.place(t.name,t.note)))}var c9={x:0,y:1,z:0},l9=0,u9=!1,d9=!1,f9=0;function p9(e){let t=$;ux.step(e,!1),t.traveler.setEnvironment(Q.scene.environment,1-.8*gy(t.kind,ux.sec)),t.rig.update(e,t.flyer,{zoom:e7.zoom,bank:0,firstPerson:!1,freeLook:!0},Sx),t.traveler.visible=!0,t.journey&&(f9-=e)<0&&(f9=.35,px.frame(t.journey.names(t.journey.inspect()))),t.world.update({dt:0,time:lx,clock:ux.sec,feet:t.flyer.pos,velocity:t.flyer.vel,camera:Q.camera,quality:u5()}),r9(),Q.aperture=W(Q.aperture,1,.25,Math.max(e,.016)),Q.focus=Math.max(.5,Q.camera.position.distanceTo(Q.hero))}var m9=!1,h9=0;function g9(e){let t=$;h9+=e,lx+=e,ux.step(e),xx.set(5.6+1.6*Math.sin(h9*.43),.2,1.4),Object.assign(bx,r4()),t.flyer.update(e,bx),t.traveler.update(e,lx,t.flyer,xx),t.fx.update(e,t.flyer,t.probe,Q.size.y),t.rig.title(h9,t.flyer),Q.heroDistance=5,Q.hero.set(t.flyer.pos.x,t.flyer.pos.y+.95,t.flyer.pos.z);let n=t.world.exposure?.();n!==void 0&&Number.isFinite(n)&&(Q.renderer.toneMappingExposure=H(n,.1,8)),t.journey?.update(e,lx,1-gy(t.kind,ux.sec)),t.world.update({dt:e,time:lx,clock:ux.sec,feet:t.flyer.pos,velocity:t.flyer.vel,camera:Q.camera,quality:u5()}),r9(),Q.aperture=.55,Q.focus=Q.camera.position.distanceTo(Q.hero),Q.render(e)}var _9=0,v9=0,y9=0,b9=0,x9=[],S9=[],C9=0,w9=sx.has(`debug`)&&sx.has(`still`);function T9(e){if(requestAnimationFrame(T9),w9)return;let t=e-C9;if(C9=e,t>2&&t<100&&(S9.push(t),S9.length>=90)){S9.sort((e,t)=>e-t);let e=1e3/S9[18],t=d5();Tx=[30,60,90,120,144].reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t),wx&&d5()!==t&&f5(),S9.length=0}if(!$||hx.size||!wx&&!m9){_9=0;return}let n=Z.fps===0?1:Math.max(1,Math.floor(Tx/d5()+.1));if(v9++%n!==0)return;if(_9===0){_9=e;return}let r=e-_9;_9=e;let i=H(r/1e3,.001,.1);if(!wx)g9(i);else{if(t9(),e7?p9(i):i9(i),!$.chart.done&&v9%6==0&&r<26&&$.chart.work(1.5),e7?.shoot&&Q.settle(),Q.render(e7?0:i),e7?.shoot){e7.shoot=!1;let e=$.journey?.capture()??[];mx.toBlob(t=>{t?X.showPhoto(t,`${o9||`旷野之境`}　${_7()}`,e):X.toast(`这次没有拍成，请再试一次`)},`image/png`)}X.drawStick(_x.stick),X.hour(ux.minute),e7||E9(),e7||(i5?.push(r)?m5():i5?.stuck&&Z.quality===`auto`&&o5!==`low`?(l5(`low`),f5(),m5()):i5?.stuck&&Z.quality===`auto`&&!c5&&Tx>=45&&(l5(`low`,!0),f5(),m5()),t7&&yx.push(r,t7.segment,p5(),$.flyer.pos,t7.lap)),x9.push(r),x9.length>120&&x9.shift(),e-y9>500&&(y9=e,eS()),e-b9>5e3&&(b9=e,w5(),i5&&Z.quality===`auto`&&i5.short!==s5&&l2(`b86e7cb`,{tier:o5,short:s5=i5.short,half:c5}))}}function E9(){let{flyer:e}=$;Q.camera.getWorldDirection(Sx),X.flight({speed:e.speed,altitude:e.altitude,air:e.mode===`air`,boost:d9,heading:Math.atan2(-Sx.x,-Sx.z),x:e.pos.x,z:e.pos.z})}function eS(){if(t7){let e=Math.floor(yx.seconds),t=`${t7.segment}  ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}  第 ${t7.lap+1} 圈`;t!==b7&&(b7=t,X.auto(t,S7))}if(!Z.stats||!x9.length)return;let e=$.flyer,t=x9.reduce((e,t)=>e+t,0),n=Math.max(...x9),r=Q.renderer.info.render;X.stats(`${(x9.length*1e3/t).toFixed(0)} 帧/秒  最长 ${n.toFixed(1)} 毫秒
${Q.size.x}×${Q.size.y}  绘制 ${r.calls}  三角 ${(r.triangles/1e3).toFixed(0)}k
${(e.speed*3.6).toFixed(0)} km/h  离地 ${e.altitude.toFixed(0)} 米
${e.pos.x.toFixed(0)}, ${e.pos.y.toFixed(0)}, ${e.pos.z.toFixed(0)}`)}X.onStart(e=>{if(!$)return;gx.unlock(),n7.begin(),gx.setVolumes(Z.music,Z.ambience,Z.effects);let t=e?h2($.kind,42):null;t&&$.flyer.place(t.x,t.z,t.yaw),wx=!0;let n=$.journey?d3(location.hash):null;$.flyer.setRangeOrigin($.world.spawn.x,$.world.spawn.z),$.flyer.assist=Z.assist,e||n?$.rig.snap():$.rig.depart(),$.journey&&($.journey.guide=Z.guide),$.journey?.begin(n),f5(),m5(),X.closeCover(),_5(),S5(),sx.has(`auto`)?x7():matchMedia(`(pointer: coarse)`).matches?X.tips(!$.journey||$.journey.save.step===0):X.toast(`空格起飞，WASD 移动，按住鼠标拖动转向，Shift 加速，E 敲响风铃`,4200)},y7);var tS=0;X.pad.addEventListener(`pointerdown`,e=>{e7?X.photoBare&&X.photoShow():X.isBare&&(e.timeStamp-tS<320&&X.toggleBare(),tS=e.timeStamp)}),function(e,t){let n=n=>{let r=e.getBoundingClientRect();return t.width=r.width,[n.clientX-r.left,n.clientY-r.top]};e.addEventListener(`pointerdown`,r=>{if(r.pointerType!==`mouse`){r.preventDefault();try{e.setPointerCapture(r.pointerId)}catch{}t.down(r.pointerId,...n(r))}}),e.addEventListener(`pointermove`,e=>{e.pointerType!==`mouse`&&t.move(e.pointerId,...n(e))});for(let n of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(n,e=>t.up(e.pointerId));for(let t of[`touchstart`,`touchmove`])e.addEventListener(t,e=>{e.cancelable&&e.preventDefault()},{passive:!1});e.addEventListener(`contextmenu`,e=>e.preventDefault())}(X.pad,_x),vx.bind(X.pad,()=>wx&&hx.size===0);function nS(){let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)X.error(dx?`这个应用内的浏览器打不开 3D 画面。请复制链接，用 Safari 或 Chrome 打开。`:`当前浏览器没有开启 WebGL 2，无法显示 3D 画面。请更新系统或换用 Safari、Chrome 再试。`,{retry:nS,copy:!0});else{e.getExtension(`WEBGL_lose_context`)?.loseContext();try{Q=new a3(mx)}catch{X.error(`创建 3D 画面失败。请关闭其他网页或重启浏览器后再试。`,{retry:()=>location.reload(),copy:!0});return}X.rotate(g5()),X.onTurn(n7.canLock?()=>void n7.enter():null),n7.check(),requestAnimationFrame(T9),r5()}}`serviceWorker`in navigator&&location.protocol===`https:`&&addEventListener(`load`,()=>void navigator.serviceWorker.register(`${cx}sw.js`).catch(()=>{})),sx.has(`debug`)&&Object.assign(globalThis,{__wild:{get game(){return $},get stage(){return Q},get touch(){return _x},get settings(){return Z},get paused(){return[...hx]},get pilot(){return t7},set:e=>X.onSettings({...Z,...e}),startAuto:x7,stopAuto:S7,packDuel:u3,step(e,t=1/60,n,r=!0){let i=r===!0?2:Number(r);for(let r=0;r<e;r++)n?.(r,bx),i9(t),r>=e-i&&Q.render(t);E9(),X.hour(ux.minute)},titleShot(e){h9=e;for(let e=0;e<90;e++)$.traveler.update(1/60,e/60,$.flyer,xx);g9(1/60),g9(1/60)},photoShot(){if(p9(0),Q.settle(),e7?.shoot){e7.shoot=!1;let e=$?.journey?.capture()??[];mx.toBlob(t=>t&&X.showPhoto(t,`${o9||`旷野之境`}　${_7()}`,e))}},freeze(e){h5(`panel`,e)},set first(e){E5=e},set time(e){lx=e,ux.set(vy(e))},get day(){return ux}}}),nS();export{u as $,ep as A,ud as B,ml as C,od as D,cf as E,l as F,O as G,pf as H,I,pt as J,te as K,L,lc as M,eu as N,Tc as O,s as P,of as Q,os as R,ic as S,_ as T,cd as U,oa as V,T as W,_s as X,oc as Y,Tr as Z,hf as _,sr as a,g as b,xo as c,du as d,h as et,R as f,lu as g,ao as h,U as i,ir as it,ol as j,gf as k,vs as l,xc as m,H as n,F as nt,ls as o,fu as p,t as q,t0 as r,nr as rt,z as s,G as t,P as tt,Su as u,yt as v,tc as w,ac as x,po as y,to as z};