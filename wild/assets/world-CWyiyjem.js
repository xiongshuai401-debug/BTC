import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,M as f,N as p,O as m,R as h,S as g,T as _,U as v,V as y,W as b,a as x,b as S,c as C,d as w,f as T,g as E,h as D,j as O,k,l as A,m as j,o as ee,p as te,q as M,s as N,t as P,u as F,v as ne,w as I,x as re,y as L,z as ie}from"./index-DmO3YLhu.js";var R=e=>Math.min(1,Math.max(0,e));function z(e,t,n){let r=R((n-e)/(t-e));return r*r*(3-2*r)}function B(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x4bf19f61)|0;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}function V(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=z(0,1,e-r),o=z(0,1,t-i);return((1-a)*B(r,i,n)+a*B(r+1,i,n))*(1-o)+((1-a)*B(r,i+1,n)+a*B(r+1,i+1,n))*o}function H(e,t){return Math.exp(-e*e-t*t)}function ae(e,t,n){let r=r=>V(e/r,t/r,n)*2-1,i=r(124),a=r(47),o=r(17),s=r(6),c=r(2.4),l=t+270+2.6*a+1.3*o+.44*s+22*H((e-124)/47,0)+101*H((e+225)/101,0)+147*H((e-354)/158,0)+49*Math.sin(e*.012)*z(150,640,Math.abs(e)),u=Math.hypot(e,t-130)*(.98+.06*i+.038*a),d=H(e/163,(t+109)/68),f=H((e+253)/134,(t+238)/144)*154+H((e+593)/252,(t+40)/285)*340+H((e-619)/250,(t-142)/266)*365+H((e+200)/429,(t-588)/203)*421+H((e-632)/757,(t-875)/223)*476+H((e+1130)/330,(t-186)/655)*590,p=1-Math.abs(r(141)+.42*a+.11*o),m=f*(.66+.11*i+.2*p+.055*a+.012*o+.004*s+.001*c),h=39+d*45+6*Math.sin(.027*e+.021*t)+7*i+3*a+.85*o+.25*s+.062*c,g=z(65,280,Math.abs(e)),_=h+m*(.66+.34*z(-300,600,t))+g*(21+31*i+12*a+4*o+1*s),v=Math.min(l,1450-u),y=Math.max(0,-v),b=(1-Math.exp(-y/59))*(1.75+.64*i+.23*a+.07*o),x=z(163,460,y+56*i+18*a),S=-b-x*(25+6*a+4*i),C=.055*v+(o*.18+s*.075)*z(0,34,v),w=Math.max(10,14+(h-39)*.59+m*.091+g*5),T=w+(_-w)*z(32,315,t),E=z(40,173,v),D=v>0?C+(Math.min(T,18+.51*v)-C)*E:S;if(v<0)for(let[n,r,i,s,c,l]of oe){let u=(e-n)/i,d=(t-r)/s+l*u+.63*u*u,f=Math.hypot(u,d)+.103*a+.052*o;if(f<2.6){let e=(c+.16*o)*(1-z(.08,1.36,f))-.61-.38*f;D=Math.max(D,S+(e-S)*(1-z(1.17,2.6,f)))}}let O=Math.hypot((e-302)/101,(t-306)/76)+.09*a+.05*o;return D+=(61+13*z(.6,1.3,O)+2*a+o-D)*(1-z(1.26,1.85,O))}var oe=[[121,-441,78,28,4.76,.67],[-172,-523,116,38,4.51,-.59],[278,-688,144,37,4.63,.77],[-504,-658,175,49,4.3,.62],[-48,-718,102,18,1.21,.39],[631,-655,167,42,4.6,-.17]],U=[];for(let e=1;e<=135;e++)U.push((U[U.length-1]??0)+(e<=32?2:e<=64?4:e<=88?8:e<=112?16:40));var W=[-12e3,...U.slice().reverse().map(e=>-e),0,...U,12e3],G=W.length;function se(e){let t=0,n=G-1;for(;n-t>1;){let r=t+n>>1;e<W[r]?n=r:t=r}return t}function K(e,t){t+=64;let n=se(e),r=se(t),i=R((e-W[n])/(W[n+1]-W[n])),a=R((t-W[r])/(W[r+1]-W[r])),o=n+r*G;return{a:i+a<=1?o:o+G+1,b:o+1,c:o+G,wa:Math.abs(1-i-a),wb:Math.min(i,1-a),wc:Math.min(a,1-i)}}function q(e,t){return e[t.a]*t.wa+e[t.b]*t.wb+e[t.c]*t.wc}var ce=class{constructor(e){P(this,`seed`,void 0),P(this,`height`,new Float32Array(G*G)),P(this,`water`,new Float32Array(G*G)),P(this,`bloom`,new Float32Array(G*G)),P(this,`hue`,new Float32Array(G*G)),P(this,`slope`,new Float32Array(G*G)),this.seed=e;for(let t=0;t<G;t++)for(let n=0;n<G;n++){let r=W[n],i=W[t]-64,a=t*G+n;this.height[a]=ae(r,i,e),this.water[a]=Math.hypot((r-302)/101,(i-306)/76)<1.38?66:0}for(let t=1;t<G-1;t++)for(let n=1;n<G-1;n++){let r=W[n],i=W[t]-64,a=t*G+n,o=this.height[a];if(o<1||o>255)continue;let s=(this.height[a+1]-this.height[a-1])/(W[n+1]-W[n-1]),c=(this.height[a+G]-this.height[a-G])/(W[t+1]-W[t-1]),l=this.slope[a]=1/Math.hypot(1,s,c),u=46*(V(r/92,i/92,e+13)-.5),d=58*(V(r/71,i/71,e+17)-.5),f=.88*r+.47*i+u+d*.4,p=-.47*r+.88*i+d,m=V(f/112,p/41,e+4)*.6+V(f/43,p/17,e+3)*.25+V(f/12,p/7,e+9)*.15,h=H((r-4)/62,(i-14)/58)*.1;this.bloom[a]=z(.4,.66,m+s*.05+h)*(1-z(113,251,o))*z(.73,.92,l)*z(this.water[a]?1:4.6,10,o-this.water[a]),this.hue[a]=R((V(f/150,p/58,e+6)-.5)*1.35+(V(f/19,p/11,e)-.5)*.2+.45+h*1.6)}}gradient(e){let{a:t,b:n,c:r}=e,i=this.height,a=n%G,o=Math.floor(n/G),s=W[a]-W[a-1],c=W[o+1]-W[o];return t===n-1?[(i[n]-i[t])/s,(i[r]-i[t])/c]:[(i[t]-i[r])/s,(i[t]-i[n])/c]}sample(e,t){let n=K(e,t),r=q(this.height,n),i=this.water[n.a]===this.water[n.b]&&this.water[n.a]===this.water[n.c]?this.water[n.a]:q(this.water,n);return{groundY:r,waterY:r<i?i:null}}},J=128,Y=.4,le=25,ue=1.3,de=22,et=1.35,X=1/60,tt=class{constructor(e){P(this,`uniforms`,void 0),P(this,`dx`,new Float32Array(16384)),P(this,`dz`,new Float32Array(16384)),P(this,`vx`,new Float32Array(16384)),P(this,`vz`,new Float32Array(16384)),P(this,`awake`,new Uint8Array(J)),P(this,`bytes`,new Uint8Array(32768).fill(128)),P(this,`map`,void 0),P(this,`ci`,0),P(this,`cj`,0),P(this,`from`,new M),P(this,`carry`,0),P(this,`time`,0),P(this,`started`,!1),this.uniforms=e,this.map=new w(this.bytes,J,J,h,o),this.map.wrapS=this.map.wrapT=t,this.map.minFilter=this.map.magFilter=k,this.map.unpackAlignment=1,this.map.needsUpdate=!0,e.swayMap={value:this.map},e.swayAt={value:new u(1e6,1e6)}}at(e,t){let n=(Math.floor(e/Y)&127)+(Math.floor(t/Y)&127)*J;return[this.dx[n],this.dz[n]]}update(e,t,n,r,i){(!this.started||Math.hypot(t.x-this.from.x,t.z-this.from.z)>12)&&(this.dx.fill(0),this.dz.fill(0),this.vx.fill(0),this.vz.fill(0),this.awake.fill(0),this.bytes.fill(128),this.map.needsUpdate=!0,this.from.copy(t),this.ci=Math.floor(t.x/Y),this.cj=Math.floor(t.z/Y),this.started=!0),this.follow(t),this.time+=e,e>0&&!i&&this.push(e,t,n,r),this.from.copy(t),this.carry=Math.min(this.carry+e,X*4);let a=!1;for(;this.carry>=.016665666666666665;)this.carry-=X,a=this.step()||a;a&&this.write(),this.uniforms.swayAt.value.set(t.x,t.z)}follow(e){let t=Math.floor(e.x/Y),n=Math.floor(e.z/Y),r=e=>{this.dx[e]=this.dz[e]=this.vx[e]=this.vz[e]=0,this.bytes[2*e]=this.bytes[2*e+1]=128};for(;this.ci!==t;){let e=Math.sign(t-this.ci);this.ci+=e;let n=this.ci+(e>0?63:-64)&127;for(let e=0;e<J;e++)r(n+e*J)}for(;this.cj!==n;){let e=Math.sign(n-this.cj);this.cj+=e;let t=this.cj+(e>0?63:-64)&127;for(let e=0;e<J;e++)r(e+t*J);this.awake[t]=0}}push(e,t,n,r){let i=1-Math.min(1,Math.max(0,(r-.6)/6.4));if(i<=0)return;let a=Math.hypot(n.x,n.z),o=Math.min(1,a/10),s=((r>.15?.3*(.6+.4*Math.sin(this.time*5.2)):.05)*(1-o)+o)*i**1.6*(r>.15?74+Math.min(40,a):30),c=r>.15?2.35+.34*Math.max(0,r):1,l=this.from.x,u=this.from.z,d=t.x-l,f=t.z-u,p=d*d+f*f,m=a>.1?n.x/a:0,h=a>.1?n.z/a:0,g=Math.floor((Math.min(l,t.x)-c)/Y),_=Math.floor((Math.max(l,t.x)+c)/Y),v=Math.floor((Math.min(u,t.z)-c)/Y),y=Math.floor((Math.max(u,t.z)+c)/Y);for(let t=v;t<=y;t++){let n=t&127;this.awake[n]=1;for(let r=g;r<=_;r++){let i=(r+.5)*Y-l,a=(t+.5)*Y-u,g=p>1e-9?Math.min(1,Math.max(0,(i*d+a*f)/p)):1,_=i-d*g,v=a-f*g,y=(_*_+v*v)/(c*c);if(y>=1)continue;let b=(1-y)**2*s*e,x=Math.sqrt(y)*c+.12,S=(r&127)+n*J;this.vx[S]+=b*(_/x*.95+m*.62*o),this.vz[S]+=b*(v/x*.95+h*.62*o)}}}step(){let{dx:e,dz:t,vx:n,vz:r,awake:i}=this,a=!1;for(let o=0;o<J;o++){let s=o-1&127,c=o+1&127;if(!i[o]&&!i[s]&&!i[c])continue;a=!0;let l=o*J,u=s*J,d=c*J;for(let i=0;i<J;i++){let a=l+i,o=l+(i-1&127),s=l+(i+1&127);n[a]+=X*(de*(e[o]+e[s]+e[u+i]+e[d+i]-4*e[a])-le*e[a]-ue*n[a]),r[a]+=X*(de*(t[o]+t[s]+t[u+i]+t[d+i]-4*t[a])-le*t[a]-ue*r[a])}}if(!a)return!1;for(let a=0;a<J;a++){let o=a*J,s=0;for(let i=o;i<o+J;i++){e[i]+=X*n[i],t[i]+=X*r[i];let a=e[i]*e[i]+t[i]*t[i];if(a>et*et){let o=et/Math.sqrt(a);e[i]*=o,t[i]*=o,n[i]*=.7,r[i]*=.7}s=Math.max(s,a,(n[i]*n[i]+r[i]*r[i])/le)}s<3e-5?(i[a]&&(e.fill(0,o,o+J),t.fill(0,o,o+J),n.fill(0,o,o+J),r.fill(0,o,o+J)),i[a]=0):i[a]=1}return i.some(e=>e)||(e.fill(0),t.fill(0),n.fill(0),r.fill(0)),!0}write(){let{dx:e,dz:t,bytes:n}=this,r=127/et;for(let i=0;i<16384;i++)n[2*i]=128.5+e[i]*r,n[2*i+1]=128.5+t[i]*r;this.map.needsUpdate=!0}dispose(){this.map.dispose()}},nt=`
uniform sampler2D swayMap;uniform vec2 swayAt;
vec2 lean(vec2 p){
 vec2 e=abs(p-swayAt);
 float edge=1.-smoothstep(${(J*Y*.5-6).toFixed(1)},${(J*Y*.5-1.5).toFixed(1)},max(e.x,e.y));
 if(edge<=0.)return vec2(0.);
 return (textureLod(swayMap,p/${(J*Y).toFixed(1)},0.).rg*255.-128.)*${(et/127).toFixed(6)}*edge;
}
`,Z=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,Q=`
uniform sampler2D grain;
uniform sampler2D skyMap;
uniform float clockT,level,cloudFog;
uniform vec3 sun;
uniform float day,low,dew;
uniform vec3 solar,haze;
varying vec3 P;
float sat(float v){return clamp(v,0.,1.);}
// Daylight tint for a direction: neutral at noon, amber to violet when the sun is low, deep blue at night.
vec3 tint(vec3 ray){
 float g=max(0.,dot(sun,ray));
 float up=sat(abs(ray.y)*1.9);
 vec3 warm=mix(mix(vec3(1.02,.60,.42),vec3(1.32,.74,.36),pow(g,3.)),vec3(.52,.50,.72),up);
 vec3 t=mix(vec3(1.),warm,low);
 return mix(vec3(.021,.04,.081),t,day)+vec3(1.,.34,.103)*pow(g,5.)*low*(1.-up)*.55;
}
// The dome holds the upper half only, with rows crowding towards the horizon where the eye rests.
vec2 dome(vec3 ray){
 return vec2(atan(ray.z,ray.x)*.15915494+.813+clockT*.00013,(sqrt(.3025+1.1459156*asin(clamp(ray.y,0.,1.)))-.55)/.9);
}
vec3 sky(vec3 ray,float blur){
 vec2 a=dome(ray);
 vec3 enc=textureLod(skyMap,a,blur).rgb;
 // Open sky is a slow ramp: there a coarser level, blended between texels, is smoother than eight bits allow.
 if(blur<.5){vec3 ramp=textureLod(skyMap,a,4.).rgb;vec3 e=max(abs(enc-ramp)*.5,abs(ramp-textureLod(skyMap,a,5.5).rgb));enc=mix(ramp,enc,smoothstep(.005,.014,max(e.r,max(e.g,e.b))));} vec3 s=4.*enc*enc;
 float g=max(0.,dot(sun,ray));
 // Blue air scatters away as the sun drops: grey the source first, or amber times blue turns to mud.
 float w=low*(1.-sat(abs(ray.y)*1.55))*(.45+.55*sat(dot(normalize(sun.xz+.0001),normalize(ray.xz+.0001))*.5+.5));
 s=mix(s,vec3(dot(s,vec3(.3,.5,.2)))*vec3(1.12,.98,.92),w*.9);
 return s*tint(ray)+
 solar*(pow(g,300.)*.35+smoothstep(.99980,.99991,g)*mix(26.,11.,step(.02,day)));
}
vec3 mist(vec3 c,vec3 p){
 float d=distance(cameraPosition,p);
 float thick=1.+.94*(low);
 float f=1.-exp(-max(0.,d-18.)*thick*(.00040-.00025*smoothstep(50.,500.,cameraPosition.y)));
 // The far end meets the sky's own horizon colour, so sea and sky join without an edge.
 vec3 a=haze*mix(vec3(.34,.50,.66),vec3(1.),smoothstep(420.,2600.,d))*tint(normalize(p-cameraPosition));
 // Morning mist: thick over the sea and the low meadows, thin on the slopes, torn into banks that drift.
 if(dew>.01){
  float e=exp(-max(0.,cameraPosition.y)/15.),b=exp(-max(0.,p.y)/15.),h=p.y-cameraPosition.y;
  float mean=abs(h)<.6?e:(e-b)*15./h;
  float banks=.35+1.3*texture2D(grain,p.xz*.0017+clockT*vec2(.0009,.0004)).r;
  float g=max(0.,dot(sun,normalize(p-cameraPosition)));
  c=mix(c,a*.92+solar*(.10+.42*g*g*g),(1.-exp(-max(0.,d-9.)*mean*banks*.0105*dew))*.94);
 }
 return mix(mix(c,a,f),vec3(.86,1.05,1.31)*mix(.06,1.,day),cloudFog*(1.-exp(-d*.047)));
}
float shade(vec2 p){
 float a=texture2D(grain,(p-vec2(3.,1.)*clockT)*.0016).r;
 return .57+.43*smoothstep(.19,.56,a);
}
`,rt=`
vec3 sward(vec4 large,vec4 tufts,float lift){
 float lush=sat(large.r*.95+.35*(tufts.r-.5)+.35*(large.b-.5)+lift);
 vec3 c=mix(vec3(.040,.092,.018),vec3(.108,.176,.030),smoothstep(.18,.55,lush));
 return mix(c,vec3(.225,.240,.066),smoothstep(.50,.95,lush));
}
`,it=`
varying vec3 P;
void main(){
 P=position;
 gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
 gl_Position.z=gl_Position.w;
}`,at=Q+`
uniform float rainbow;
void main(){
 vec3 ray=normalize(P);
 vec3 c=sky(ray,0.);
 if(rainbow>.0){
 float ring=(dot(ray,normalize(vec3(.53,-.23,.81)))-.747)*68.;
 c+=rainbow*day*.32*exp(-ring*ring)*(.57+.43*cos(ring*3.+vec3(.9,-.7,-2.3)));
 }
 vec2 st=ray.xz/(max(ray.y,0.)+.64);
 if(day<.56){
 float galaxy=exp(-12.*abs(dot(ray,normalize(vec3(.45,.46,-.82)))));
 vec2 grid=st*74.,id=floor(grid);
 vec3 h=fract(sin(vec3(dot(id,vec2(127.1,311.7)),dot(id,vec2(269.5,183.3)),dot(id,vec2(419.2,371.9))))*43758.5453);
 float r=length(fract(grid)-.2-.6*h.xy);
 float mag=pow(h.z,22.);
 float twinkle=.8+.2*sin(clockT*(1.5+3.*h.x)+h.y*40.);
 vec3 stars=mix(vec3(1.,.82,.66),vec3(.72,.85,1.),h.x)*(mag*3.4*twinkle*exp(-r*r*mix(560.,260.,mag))+(.05+.26*h.x*h.x)*step(.45,h.z)*exp(-r*r*700.))+.15*galaxy*texture2D(grain,st*.77).b*vec3(.59,.57,1.);
 float tick=mod(clockT,67.);
 vec2 meteor=st-vec2(.35-tick*.53,-.24+tick*.18);
 float streak=exp(-abs(meteor.y+meteor.x*.34)*520.)*smoothstep(0.,.014,meteor.x)*(1.-smoothstep(.01,.29,meteor.x));
 // Clouds are part of the sky picture; they are greyer than the air, so use that to hide the stars behind them.
 vec3 air=textureLod(skyMap,dome(ray),1.).rgb;
 float clear=smoothstep(.20,.42,1.-air.r/max(air.b,.001));
 c+=(stars+streak*(1.-smoothstep(.93,1.3,tick)))*smoothstep(.02,.3,ray.y)*smoothstep(.45,.95,1.-day)*clear;
 }
 gl_FragColor=vec4(mix(c,mix(.06,1.,day)*vec3(.86,1.05,1.31),cloudFog),1.);
`+Z,ot=`
attribute vec3 field;
varying vec3 P,N,F;
void main(){
 P=position;N=normal;F=field;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,st=Q+`
varying vec3 N,F;
uniform sampler2D canopy,palmShadow,turf,rock,dots;
`+nt+rt+`
void main(){
 vec3 n=normalize(N);
 vec3 face=normalize(cross(dFdx(P),dFdy(P)));
 vec2 p=P.xz;
 float d=distance(cameraPosition,P);
 // Frames accumulate with a shifting sub-pixel offset, so pictures may be read a little finer than one frame can hold.
 vec2 ux=dFdx(p)*.62,uy=dFdy(p)*.62;
 vec4 large=texture2D(grain,p*.0067);
 vec4 tufts=texture2D(grain,p*.078);
 vec4 tiny=d<60.?mix(textureGrad(grain,p*.43,ux*.43,uy*.43),vec4(.5),smoothstep(30.,60.,d)):vec4(.5);
 float wave=texture2D(grain,p*vec2(.014,.046)-clockT*vec2(.05,.012)).r;
 // Turf rendered from real blades up close; tussocks and clumps at their true size from the air.
 float far=smoothstep(14.,110.,d);
 vec3 even=vec3(18.,10.6,42.);
 vec3 blades=vec3(1.);
 if(d<110.)blades=mix(textureGrad(turf,p*.31,ux*.31,uy*.31).rgb*even,vec3(1.),far*.8);
 // The meadow from above, twice: at its true size, and turned and enlarged, blurred to clumps only, so no tile shows.
 mat2 turn=mat2(.809,.588,-.588,.809);
 vec4 m1=texture2D(dots,p*.05,-.69);
 vec4 m2=texture2D(dots,turn*p*.0137+.37,1.2);
 // The same relief read a step towards the sun gives every tussock a lit and a shaded side.
 vec2 lit=sun.xz/max(sun.y,.35)*.34;
 float relief=m1.g-texture2D(dots,(p+lit)*.05,-.69).g;
 if(level>.5)relief+=.7*(m2.g-textureLod(dots,turn*(p+lit*4.)*.0137+.37,2.+log2(max(d,30.)*.016)).g);
 float hollow=(m1.g-.49)*2.1+(m2.g-.49)*1.5;
 vec3 grass=sward(large,tufts,.55*(m2.g-.48));
 grass*=blades*(.84+.34*wave)*max(.25,1.+hollow*mix(.30,.80,far)+relief*mix(.35,.85,far));
 // Flowers keep their true size at every distance. Once they are smaller than a pixel the texture averages them,
 // and only their share of the ground remains, with grass always showing between them.
 float field=F.x;
 if(field>.01){
 float species=F.y+(m1.r-.62)*.22+(tufts.b-.5)*.2;
 vec3 petal=mix(vec3(.78,.22,.38),vec3(.86,.87,.80),smoothstep(.44,.62,species));
 petal=mix(petal,vec3(.40,.27,.74),1.-smoothstep(.14,.30,species));
 petal=mix(petal,vec3(.90,.58,.10),smoothstep(.74,.88,species));
 float rank=field*.84+(.78-m2.r)*.8;
 float crisp=smoothstep(.06,-.06,m1.r-rank);
 // Opening order is spread evenly, so twice its mean shortfall is the share of ground in flower.
 float share=sat(2.3*(1.-m1.r)*rank)*(.66+.7*tufts.g)*mix(1.,mix(.50,.72,smoothstep(.74,.88,species)),smoothstep(.44,.62,species));
 // Which of the two holds depends on how much ground one pixel spans, not on distance alone.
 float span=max(dot(ux,ux),dot(uy,uy));
 float cover=mix(crisp,share*1.25,smoothstep(.00006,.0009,span));
 vec3 head=petal*clamp(-.22+2.5*m1.g+relief*.35,.2,1.6);
 // Heads stand above the blades and shade the grass on the far side from the sun.
 if(d<60.)grass*=1.-.45*(1.-smoothstep(25.,60.,d))*smoothstep(.06,-.06,texture2D(dots,(p+lit*.16)*.05).r-rank);
 grass=mix(grass,head,cover*smoothstep(12.,70.,d));
 }
 // Under standing blades the earth lies in their shade.
 grass*=mix(1.,mix(level<.5?.82:.70,1.,smoothstep(8.,90.,d)),smoothstep(.70,.80,n.y));
 // The passing traveller leaves a paler track where the blades lie over.
 if(d<46.)grass*=1.+.50*min(1.,length(lean(p)));
 float slope=mix(n.y,face.y,.28);
 float cliffs=smoothstep(56.,119.,P.y)*max(1.-smoothstep(.62,.82,slope+.22*(large.b-.5)+.15*(tufts.g-.5)),smoothstep(199.,350.,P.y+large.a*65.));
 cliffs=max(cliffs,1.-smoothstep(.50,.64,slope+.2*(tufts.g-.5)));
 // Rock is projected along whichever horizontal axis the face looks down.
 float side=smoothstep(.42,.58,abs(n.x)/(abs(n.x)+abs(n.z)+.0001));
 vec2 cl=mix(vec2(P.x,P.y),vec2(P.z,P.y),step(.5,side));
 vec2 dx=mix(dFdx(P.xy),dFdx(P.zy),step(.5,side))*.62,dy=mix(dFdy(P.xy),dFdy(P.zy),step(.5,side))*.62;
 vec3 r1=vec3(.6,.5,.5),r2=r1;
 float cav=.75;vec2 rn=vec2(0.);
 if(cliffs>.004){
 // Three unrelated scales, the middle one tilted, so that no block repeats along a wall.
 r1=mix(textureGrad(rock,cl*.085,dx*.085,dy*.085).rgb,vec3(.6,.5,.5),smoothstep(12.,70.,d));
 r2=textureGrad(rock,cl*.0093+.37,dx*.0093,dy*.0093).rgb;
 vec3 r3=mix(textureGrad(rock,mat2(.94,.34,-.34,.94)*cl*.029+.13,mat2(.94,.34,-.34,.94)*dx*.029,mat2(.94,.34,-.34,.94)*dy*.029).rgb,vec3(.6,.5,.5),.25+.6*smoothstep(120.,520.,d));
 cav=r1.r*r3.r*r2.r*3.3;
 rn=((r1.gb-.5)+(r3.gb-.5)*.9+(r2.gb-.5)*1.25)*2.;
 }
 vec3 limestone=mix(vec3(.17,.165,.165),vec3(.47,.435,.375),sat(large.b*1.1+.5*(tufts.b-.5)+.2*sin(P.y*.21+large.r*9.)*.5))*cav;
 // Lichen and thin grass gather on ledges that catch the rain.
 limestone=mix(limestone,vec3(.105,.140,.045)*(.6+cav*.7),smoothstep(.58,.80,slope+(r2.r-.5)*.35)*(1.-smoothstep(150.,250.,P.y))*.75);
 float snow=smoothstep(262.,338.,P.y+(large.b-.5)*90.+(tufts.b-.5)*26.+slope*88.-60.)*smoothstep(.50,.66,slope+(r2.r-.5)*.22+.10*smoothstep(330.,430.,P.y));
 limestone=mix(limestone,vec3(.88,.95,1.04)*(.84+.18*r1.r),snow);
 vec3 col=mix(grass,limestone,cliffs);
 float dry=smoothstep(.035,.49,P.y-F.z+.055*tufts.g);
 vec3 sand=mix(vec3(.40,.325,.215),vec3(.80,.69,.52),dry);
 // Wind ripples: long crests, broken up by noise and gone with distance.
 float phase=dot(p,vec2(5.1,8.3))+large.b*26.+tufts.r*4.6;
 float ripple=(1.-smoothstep(6.,34.,d))*dry*smoothstep(.36,.62,large.g);
 sand*=1.+.10*ripple*sin(phase);
 sand*=.74+.26*tiny.g+.16*tufts.r+.12*large.g;
 float dune=smoothstep(2.14,3.52,P.y-F.z+(tufts.r-.5)*.86+(large.g-.5)*1.12);
 // The swash runs up the sand in lobes, so the meeting line follows the waves and not the mesh.
 float shoreH=P.y-F.z;
 if(shoreH<.5&&F.z<30.){
 float lobe=.055+.050*sin(clockT*1.05+large.r*9.+tufts.g*2.)+.16*(tufts.r-.42)+.10*(large.g-.5);
 float wet=1.-smoothstep(0.,.20,shoreH-lobe);
 sand*=mix(1.,.62,wet);
 float film=1.-smoothstep(-.02,.012,shoreH-lobe),lace=(1.-smoothstep(.004,.034,abs(shoreH-lobe+.012*tiny.g)))*(.55+.45*tiny.r);
 sand=mix(sand,vec3(.56,.80,.74),film*.72);
 sand=mix(sand,vec3(1.05,1.10,1.12),lace*.8+film*.35*smoothstep(.45,.75,tufts.b+.3*tiny.r-.1));
 }
 col=mix(sand,col,dune);
 vec2 bump=((tiny.ba-.5)*(1.-far*.8)+(tufts.ba-.5)*(.35+.9*far))*(1.-cliffs);
 vec3 along=mix(vec3(sign(n.z+.0001),0.,0.),vec3(0.,0.,-sign(n.x+.0001)),step(.5,side));
 vec3 normalD=normalize(mix(n,face,cliffs*.25)+vec3(bump.x,0.,bump.y)*(.24+.12*dune)+vec3(.52,0.,.85)*cos(phase)*ripple*.17*(1.-dune)+(along*rn.x*sign(dot(along,vec3(1.)))+vec3(0.,1.,0.)*rn.y)*cliffs*(1.-snow*.7)*.85);
 float diffuse=max(dot(normalD,sun),0.);
 float contact=1.-.30*(1.-smoothstep(10.,40.,d))*dune*(1.-cliffs);
 // Crowns throw their shade away from the sun, drawn out as it sinks, over a soft pool at the foot.
 vec2 reach=sun.xz/max(sun.y,.24)*4.6/2048.,under=P.xz/2048.+.5;
 float thrown=texture2D(canopy,under+reach).r;
 if(level>.5)thrown=max(thrown,.85*textureLod(canopy,under+reach*1.7,0.).r);
 // Seen from above a crown is a dot; drawn down a cliff it would become a long stain.
 float flatland=1.-smoothstep(.05,.6,cliffs);
 thrown*=flatland;contact*=1.-.40*flatland*texture2D(canopy,under).r;
 float open=1.-.86*smoothstep(.06,.52,thrown);
 contact*=1.-.74*texture2D(palmShadow,(p+vec2(0.,350.))*vec2(3./2048.,3./1024.)+.5).r;
 float spec=pow(max(dot(normalD,normalize(sun+normalize(cameraPosition-P))),0.),22.)*(.035*cliffs+.16*snow+.02);
 vec3 c=(col+spec)*(mix(vec3(.12,.13,.10),vec3(.21,.30,.44),normalD.y*.5+.5)*(mix(vec3(.38,.54,.84),vec3(1.),day)+low*vec3(1.05,.56,.31))+solar*diffuse*open*shade(p)*1.42)*contact;
 gl_FragColor=vec4(mist(c,P),1.);
`+Z,ct=`
attribute float depth;
varying vec3 P;
varying float deep;
void main(){
 P=position;deep=depth;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,lt=Q+`
varying float deep;
void main(){
 vec2 p=P.xz;
 float d=distance(cameraPosition,P);
 vec3 V=normalize(cameraPosition-P);
 vec4 a=texture2D(grain,p*vec2(.009,.019)+clockT*vec2(.005,.008));
 vec4 b=level<.5?a: texture2D(grain,p*vec2(.078,.16)-clockT*vec2(.014,.019));
 vec2 wave=(a.rg-.5)*.39+(b.ba-.5)*.23;
 wave*=mix(.47+.39*smoothstep(1.5,8.,deep),.21,step(30.,P.y));
 vec3 n=normalize(vec3(wave.x,1.,wave.y));
 vec3 R=reflect(-V,n);
 float lake=step(30.,P.y);
 float fresnel=.043+.41*pow(1.-sat(dot(n,V)),4.);
 vec3 reflected=sky(normalize(vec3(R.x,abs(R.y)+.04,R.z)),mix(3.3,1.7,lake));
 // The lagoon is lit from the sandy bottom, so hue changes with actual depth.
 float depth=max(0.,deep*(1.+.17*(a.b-.5)));
 vec4 shoal=texture2D(grain,p*.0046+wave*.026);
 vec3 col=mix(vec3(.79,1.13,.917),vec3(.041,.9,.96),smoothstep(0.,.57,depth));
 col=mix(col,vec3(.006,.495,.904),smoothstep(.32,1.64,depth+(shoal.b-.5)*.58));
 col=mix(col,vec3(.003,.37,.684),smoothstep(1.8,6.1,depth));
 col=mix(col,vec3(.004,.112,.34),smoothstep(5.,22.,depth));
 float coral=smoothstep(.53,.83,shoal.r*.76+a.b*.24)*smoothstep(.63,1.49,depth);
 col*=1.-.53*coral;
 // Two drifting bands of refracted light, kept away from the horizon.
 vec2 caustic=texture2D(grain,p*.041+.036*wave+clockT*.0019).rb;
 float lace=min(abs(caustic.x-.49),abs(caustic.y-.51));
 float sparkle=1.-smoothstep(.006,.045,lace);
 col*=.91+.12*shoal.g+.095*a.a+wave.x+.19*sparkle*(1.-smoothstep(5.,53.,d))*(1.-smoothstep(1.8,5.,depth));
 col*=mix(.04,1.,day)*mix(.73,1.,shade(p));
 vec3 c=mix(col,reflected*.78,sat(fresnel*.65+.32*lake));
 float g=max(0.,dot(sun,R));
 c+=solar*(pow(g,1700.)*5.+pow(g,70.)*.19);
 float swash=depth+.036*sin(clockT*1.82+shoal.r*7.)+.07*(a.a-.5)+.053*(b.g-.5);
 // Thin water over sand stays clear; foam lies on it in torn lace.
 vec4 torn=texture2D(grain,p*.13+vec2(.02,.03)*sin(clockT*.6));
 float foam=(1.-smoothstep(.02,.17,swash))*smoothstep(.50,.72,torn.r*.62+torn.b*.30+.16*b.a);
 foam+=.5*(1.-smoothstep(.003,.028,abs(swash-.16-.024*sin(clockT))))*smoothstep(.29,.63,b.r);
 c=mix(c,vec3(1.54,1.68,1.73)*mix(.084,1.,day),sat(foam)*(1.-.94*lake));
 gl_FragColor=vec4(mist(c,P),1.);
`+Z,ut=[{x:494,z:308,a:Math.PI,w:9},{x:446,z:227,a:2.62,w:4.2},{x:218,z:456,a:5.24,w:5}];function dt(e,t){let n=Math.cos(t.a),r=Math.sin(t.a),i=[],a=i=>e.sample(t.x+n*i,t.z+r*i),o=-14,s=a(o).groundY+.25,c=3,l=0,u=0,d=0;for(let e=0;e<4e3&&d<12;e++){let e=.02;l-=9.8*e,o+=c*e,s+=l*e,u+=e;let f=a(o),p=(f.waterY??f.groundY)+(f.waterY===null?.3:.05),m=s-p;if(m<0){let e=(a(o+.6).groundY-a(o-.6).groundY)/1.2;s=p;let t=Math.max(2.6,Math.min(15,(c+l*e)/(1+e*e)));c=t*.985+.05,l=f.waterY===null?t*Math.min(0,e):0}f.waterY!==null&&(d+=c*e);let h=i[i.length-1];(!h||Math.hypot(o-h.t,s-h.y)>1.6)&&i.push({x:t.x+n*o,y:s,z:t.z+r*o,t:o,free:Math.max(0,m),w:u})}return{out:i,dx:n,dz:r}}var en=class{constructor(e,t){P(this,`group`,new S),P(this,`feet`,[]),P(this,`mist`,void 0);let n=[],r=[],i=[],a=[],o=[],l=[],u=[];ut.forEach((t,s)=>{let{out:c,dx:d,dz:f}=dt(e,t),p=n.length/3;c.forEach((o,l)=>{let u=c[Math.max(0,l-1)],m=c[Math.min(c.length-1,l+1)],h=Math.hypot(m.x-u.x,m.y-u.y,m.z-u.z)||1,g=Math.hypot(m.x-u.x,m.z-u.z)/h,_=-(m.y-u.y)/h,v=t.w*(1+.55*Math.min(1,l/c.length)+.16*Math.sin(l*.31+s*2)+.1*Math.sin(l*.83));for(let t=0;t<=8;t++){let a=t/8*2-1,s=a*v*.5,c=o.x-f*s,l=o.z+d*s,u=o.y+(1-a*a)*.35*Math.min(1,o.free),p=e.sample(c,l);u=Math.max(u-(1-Math.min(1,o.free/3))*Math.max(0,o.y-((p.waterY??p.groundY)+.3)),(p.waterY??p.groundY)+.12),n.push(c,u,l),r.push(a,o.w,Math.min(1,o.free/6),v),i.push(d*_,g,f*_)}if(l)for(let e=0;e<8;e++){let t=p+l*9+e,n=t-8-1;a.push(n,t,n+1,n+1,t,t+1)}});let m=c.find(t=>e.sample(t.x,t.z).waterY!==null)??c[c.length-1],h=c.length-1;for(let e=1;e<c.length;e++)c[e-1].free>4&&c[e].free<=4&&(h=e);this.feet.push(new M(c[h].x,c[h].y,c[h].z));let g=o.length/3,_=t.w*2.6;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(m.x+d*_*.7+e*_,66.07,m.z+f*_*.7+t*_),l.push(e,t);u.push(g,g+2,g+1,g,g+3,g+2)});let d=new C;d.setAttribute(`position`,new D(n,3)),d.setAttribute(`st`,new D(r,4)),d.setAttribute(`face`,new D(i,3)),d.setIndex(a);let p=new f(d,new s({uniforms:t,transparent:!0,depthWrite:!1,side:2,vertexShader:`
attribute vec4 st;attribute vec3 face;
varying vec3 P,N;varying vec4 f;
void main(){P=position;N=face;f=st;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:Q+`
varying vec3 N;varying vec4 f;
void main(){
 // The second coordinate is the time a drop has been under way: strands stretch by themselves as they gain speed.
 float t=f.y-clockT,x=f.x*f.w;
 // Gusts and ledges push the strands about; pulses of thicker water run down between them.
 x+=(texture2D(grain,vec2(f.x*.11,t*.21)).a-.5)*f.w*.22*f.z;
 float pulse=texture2D(grain,vec2(x*.035+.7,t*.55)).r;
 float a=texture2D(grain,vec2(x*.055,t*.16)).r,b=texture2D(grain,vec2(x*.16+.3,t*.43)).b,c=texture2D(grain,vec2(x*.42,t*.92+.5)).g;
 float d=distance(cameraPosition,P);
 float fine=1.-smoothstep(60.,260.,d);
 float strand=a*.62+b*.44+(c-.5)*.34*fine+(pulse-.5)*.42;
 float edge=1.-smoothstep(.45,1.,abs(f.x)+(.5-b)*.7);
 float body=smoothstep(.26,.62,strand+.16*f.z)*edge;
 vec3 n=normalize(N+vec3((b-.5)*.8,(c-.5)*.5,(a-.5)*.8));
 float lit=.42+.58*sat(dot(n,sun)*.7+.42);
 vec3 thin=vec3(.30,.47,.52),foam=vec3(.93,.98,1.02);
 vec3 col=mix(thin,foam,smoothstep(.38,.80,strand+.22*f.z));
 vec3 amb=vec3(.40,.50,.62)*(mix(vec3(.12,.18,.30),vec3(1.),day)+low*vec3(.7,.36,.2));
 vec3 light=amb+solar*lit*1.15*shade(P.xz);
 gl_FragColor=vec4(mist(col*light,P),body*mix(.72,.97,smoothstep(.4,.8,strand+.2*f.z)));
`+Z}));p.renderOrder=3;let m=new C;m.setAttribute(`position`,new D(o,3)),m.setAttribute(`uv`,new D(l,2)),m.setIndex(u);let h=new f(m,new s({uniforms:t,transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec3 P;varying vec2 q;void main(){P=position;q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:Q+`
varying vec2 q;
void main(){
 float r=length(q);
 vec2 way=q/max(r,.05);
 float a=texture2D(grain,P.xz*.07-way*clockT*.05).r,b=texture2D(grain,P.xz*.19-way*clockT*.09).b;
 float rings=.5+.5*sin(r*26.-clockT*3.4+a*5.);
 float churn=smoothstep(.55,.95,a*.6+b*.5+(1.-r)*.55)+.30*rings*smoothstep(.35,.75,b+.2*(1.-r));
 gl_FragColor=vec4(mist(vec3(.9,.97,1.)*(vec3(.36,.45,.55)*mix(.08,1.,day)+solar*.75),P),sat(churn)*(1.-smoothstep(.45,1.,r))*.85);
`+Z}));h.renderOrder=2;let g=new _,v=new c;g.setIndex(v.index),g.setAttribute(`position`,v.attributes.position),g.setAttribute(`uv`,v.attributes.uv);let y=[];this.feet.forEach((e,t)=>{for(let n=0;n<7;n++)y.push(e.x,e.y,e.z,n/7+t*.31+.05*B(n,t,3))}),g.setAttribute(`inst`,new I(new Float32Array(y),4)),g.setAttribute(`big`,new I(new Float32Array(this.feet.flatMap((e,t)=>Array.from({length:7},()=>ut[t].w))),1)),g.instanceCount=y.length/4;let b=new f(g,new s({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
uniform float clockT;attribute vec4 inst;attribute float big;
varying vec2 st;varying float show;varying vec3 P;
void main(){
 float life=fract(inst.w+clockT*.085),k=floor(inst.w*7.+floor(inst.w+clockT*.085)*3.);
 float s=big*(1.6+3.4*life);
 vec3 c=inst.xyz+vec3(sin(k*2.4)*big*.8,big*.25+big*2.1*life,cos(k*1.7)*big*.8);
 c.xz+=vec2(1.,.4)*life*big*.9;
 vec4 v=viewMatrix*vec4(c,1.);
 v.xy+=position.xy*vec2(s*1.5,s);v.z+=big*.4;
 P=c;show=smoothstep(0.,.18,life)*(1.-smoothstep(.35,1.,life));
 st=(vec2(mod(k,2.),mod(floor(k*.5),2.))+uv)*.5;
 gl_Position=projectionMatrix*v;
}`,fragmentShader:Q.replace(`varying vec3 P;`,``)+`
varying vec2 st;varying float show;varying vec3 P;uniform sampler2D vapor;
void main(){
 vec4 c=texture2D(vapor,st,1.);
 float d=distance(cameraPosition,P);
 gl_FragColor=vec4(mist(vec3(.92,.98,1.04)*(vec3(.42,.52,.64)*mix(.07,1.,day)+solar*.62),P),c.a*show*.34*smoothstep(4.,22.,d));
`+Z}));b.frustumCulled=!1,b.renderOrder=4,this.mist=b,this.group.add(h,p,b)}update(e){this.mist.visible=this.feet.some(t=>t.distanceToSquared(e)<49e4)}near(e){let t=0;return this.feet.forEach((n,r)=>{t=Math.max(t,Math.exp(-n.distanceTo(e)/(22+ut[r].w*9)))}),t}},tn=[`oak`,`elm`,`birch`,`fir`,`spruce`,`bush`,`palm`],nn=`
vec3 leaf(vec3 albedo,vec3 n,float ao,vec3 p,float thin){
 vec3 V=normalize(cameraPosition-p);
 float s=shade(p.xz);
 float w=sat(dot(n,sun)*.62+.38);
 vec3 lit=solar*(w*w*1.5*mix(.42,1.,ao)*s);
 vec3 amb=mix(vec3(.21,.24,.12),vec3(.33,.43,.56),n.y*.5+.5)*(.10+.95*ao)*(mix(vec3(.38,.54,.84),vec3(1.),day)+low*vec3(1.05,.56,.31));
 float back=pow(max(dot(-V,sun),0.),4.)*thin;
 return albedo*(lit+amb)+albedo*vec3(1.15,1.08,.5)*solar*back*(.25+.75*ao)*s*1.1;
}
float coverage(float a,vec2 st,float texels){
 vec2 g=max(abs(dFdx(st)),abs(dFdy(st)))*texels;
 a*=1.+max(0.,log2(max(g.x,g.y)))*.27;
 return (a-.42)/max(fwidth(a),.0001)+.5;
}
`,rn=`
uniform float clockT,treeNear;
varying vec3 P,N;varying vec2 st;varying vec4 info;
float sway(vec3 root,float k){return (sin(dot(root.xz,vec2(.11,.07))-clockT*1.25)+.4*sin(clockT*3.1+root.x))*k;}
`,an=`
${nt}
attribute vec4 trunk;attribute vec4 inst;attribute vec2 vary;
attribute vec4 shape;attribute vec2 leafUv;
${rn}
void main(){
 float c=cos(vary.x),s=sin(vary.x);
 mat3 r=mat3(c,0.,-s,0.,1.,0.,s,0.,c);
 vec3 q=r*position*inst.w;
 N=r*shape.xyz;
 float k=trunk.x*inst.w;
 q.xz+=vec2(1.,.4)*sway(inst.xyz,.022*k);
 q.xz+=lean(inst.xz+q.xz)*.13*min(k,2.2);
 q.y+=.012*k*sin(clockT*2.3+position.x*9.+inst.z);
 P=inst.xyz+q;
 bool wood=leafUv.x<0.;
 st=wood?vec2(-leafUv.x/8191.,leafUv.y/4095.):leafUv/32767.;
 info=vec4(shape.w,wood?1.:0.,vary.y,1.-smoothstep(treeNear*.92,treeNear,distance(cameraPosition.xz,inst.xz)));
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,on=(e,t=`1.`,n=`.14,.46`,r=`.75`)=>Q+nn+`
varying vec3 N;varying vec2 st;varying vec4 info;
uniform sampler2D leaves,bark;
void main(){
 float n0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+clockT*37.1);
 if(info.w<=n0)discard;
 vec4 c=texture2D(leaves,st);
 float a=1.;vec3 col;vec3 n=normalize(N);
 if(info.y>.5){
 vec4 g=texture2D(grain,vec2(st.x*1.3,st.y*.22)+P.xz*.02);
 // Ridges and furrows, twice round the stem, with their own light and shade.
 vec3 rind=texture2D(bark,vec2((st.x-1.)*2.0408,st.y*2.1)).rgb;
 float rough=(.22+1.35*rind.r)*(.70+.6*g.g);
 rough*=${t};
 col=${e}*rough;
 vec3 round=normalize(cross(vec3(0.,1.,.01),n));
 n=normalize(n+(round*(rind.g-.5)+vec3(0.,1.,0.)*(rind.b-.5))*1.9);
 // Moss keeps to the damp side.
 col=mix(col,vec3(.075,.115,.028)*(.5+rind.r),smoothstep(.52,.78,g.r+.22*n.z-.1)*${r});
 gl_FragColor=vec4(mist(leaf(col,n,info.x,P,0.),P),1.);
 }else{
 a=coverage(c.a,st,1024.);
 // A leaf spray seen edge-on would smear into streaks; let it go before that.
 vec3 g=cross(dFdx(P),dFdy(P));
 a*=smoothstep(${n},abs(dot(normalize(g),normalize(cameraPosition-P))));
 if(a<.05)discard;
 col=c.rgb*mix(vec3(.88,.86,.90),vec3(1.14,1.03,.86),info.z);
 gl_FragColor=vec4(mist(leaf(col*1.18,n,info.x,P,1.),P),clamp(a,0.,1.));
 }
`+Z,sn=`
attribute vec4 inst;attribute vec3 vary;
${rn}
varying vec3 right,up;varying float above;
void main(){
 vec3 to=normalize(cameraPosition-inst.xyz-vec3(0.,inst.w*.5,0.));
 right=normalize(vec3(to.z,0.,-to.x)+vec3(.00001,0.,0.));
 // The card always faces the eye. Two pictures of the same tree, level and from 55 degrees up, take turns.
 up=cross(to,right);
 float slant=max(up.y,.0);
 above=smoothstep(.42,.70,to.y);
 float palm=step(5.5,vary.y);
 // A palm leans one way, so mirror its card to agree with the mesh.
 float flip=palm>.5?sign(dot(right.xz,vec2(cos(vary.x),-sin(vary.x)))+.0001):(fract(vary.x*7.)<.5?-1.:1.);
 float sx=(position.x*1.12+.09*palm)*flip;
 float lift=(uv.y-.5)*1.12*mix(mix(1.,slant,.8),1.,above);
 P=inst.xyz+vec3(0.,inst.w*.5,0.)+(right*sx+up*lift)*inst.w;
 P.xz+=vec2(1.,.4)*sway(inst.xyz,.018*uv.y*inst.w);
 vec2 cell=vec2(mod(vary.y,4.),1.-floor(vary.y/4.));
 st=(cell+mix(vec2(.004),vec2(.996),uv))*vec2(.25,.5);
 info=vec4(flip,0.,vary.z,smoothstep(treeNear*.92,treeNear,distance(cameraPosition.xz,inst.xz)));
 N=to;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,cn=Q+nn+`
varying vec3 N,right,up;varying vec2 st;varying vec4 info;varying float above;
uniform sampler2D crowns,crownsN,aboveC,aboveN;
void main(){
 float n0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+clockT*37.1);
 if(info.w<=1.-n0)discard;
 bool top=above>fract(n0*7.31+.13);
 vec2 gx=dFdx(st)*.62,gy=dFdy(st)*.62;
 vec4 c=top?textureGrad(aboveC,st,gx,gy):textureGrad(crowns,st,gx,gy);
 float a=coverage(c.a,st*vec2(1.,.5),top?1280.:2048.);
 if(a<.05)discard;
 vec3 e=top?textureGrad(aboveN,st,gx,gy).rgb:textureGrad(crownsN,st,gx,gy).rgb;
 vec2 xy=e.xy*2.-1.;
 vec3 n=normalize(right*xy.x*info.x+up*xy.y+N*sqrt(max(.04,1.-dot(xy,xy))));
 vec3 col=c.rgb*mix(vec3(.88,.86,.90),vec3(1.14,1.03,.86),info.z);
 gl_FragColor=vec4(mist(leaf(col*1.18,n,e.z,P,.8),P),clamp(a,0.,1.));
`+Z,ln={birch:`vec3(.46,.43,.37)`,palm:`vec3(.36,.29,.205)`,bush:`vec3(.10,.075,.05)`,fir:`vec3(.085,.068,.054)`,spruce:`vec3(.095,.070,.052)`},un=40,dn=`
uniform vec3 sun;uniform float treeNear;attribute vec4 inst;
varying vec2 q;varying float show;varying vec3 P;varying float k;
void main(){
 k=fract(sin(dot(inst.xz,vec2(12.9898,78.233)))*43758.5453);
 vec3 s=normalize(vec3(sun.x,max(sun.y,.30),sun.z));
 vec3 foot=inst.xyz+vec3(k-.5,0.,fract(k*7.3)-.5)*inst.w*.55-vec3(s.x,0.,s.z)*inst.w*.35;
 vec3 mid=foot+s*inst.w*.62;
 vec3 eye=cameraPosition-mid;
 vec3 side=normalize(cross(s,eye));
 P=foot+s*(position.y+.5)*inst.w*1.25+side*position.x*(1.1+2.3*fract(k*13.7));
 q=vec2(position.x*2.,position.y+.5);
 float d=length(eye);
 show=smoothstep(3.,12.,d)*(1.-smoothstep(treeNear*.6,treeNear,d))*step(.25,k);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,er=Q.replace(`varying vec3 P;`,``)+`
varying vec2 q;varying float show;varying vec3 P;varying float k;
void main(){
 float g=max(0.,dot(normalize(P-cameraPosition),sun));
 float streak=.55+.45*sin(q.x*(5.+4.*k)+k*40.)*sin(q.x*3.1+clockT*.23+k*9.);
 float a=(1.-q.x*q.x);a*=a*streak*smoothstep(0.,.35,q.y)*(1.-smoothstep(.55,1.,q.y));
 a*=show*(.22+1.1*g*g)*(low*.55+dew*.75)*(1.-cloudFog);
 gl_FragColor=vec4(solar*a*.42,1.);
`+Z,tr=class{constructor(e){P(this,`uniforms`,void 0),P(this,`group`,new S),P(this,`list`,[]),P(this,`near`,[]),P(this,`cells`,new Map),P(this,`last`,new M(1e6,0,0)),P(this,`beams`,void 0),P(this,`beamAt`,new I(new Float32Array(160),4).setUsage(j)),P(this,`quality`,-1),this.uniforms=e,e.treeNear={value:60};let t=new _,n=new c;t.setIndex(n.index),t.setAttribute(`position`,n.attributes.position),t.setAttribute(`inst`,this.beamAt),t.instanceCount=0,this.beams=new f(t,new s({uniforms:e,vertexShader:dn,fragmentShader:er,transparent:!0,depthWrite:!1,side:2,blending:2})),this.beams.name=`beams`,this.beams.frustumCulled=!1,this.beams.renderOrder=5,this.group.add(this.beams)}add(e,t,n,r,i,a,o){this.list.push({x:t,y:n,z:r,h:i,spin:a,tone:o,kind:tn.indexOf(e)})}build(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));for(let e of this.list){let t=`${Math.floor(e.x/48)},${Math.floor(e.z/48)}`,n=this.cells.get(t);n?n.push(e):this.cells.set(t,[e])}for(let r of n){let n=new _,i=4+t+r.offset,a=r.vertices,o=(t,n)=>{let r=t(e.slice(i,i+n));return i+=n,r};n.setAttribute(`position`,new N(o(e=>new Float32Array(e),a*12),3)),n.setAttribute(`shape`,new N(o(e=>new Int8Array(e),a*4),4,!0)),n.setAttribute(`leafUv`,new N(o(e=>new Int16Array(e),a*4),2)),n.setAttribute(`trunk`,new N(o(e=>new Uint8Array(e),a*4),4,!0)),n.setIndex(new N(o(e=>new Uint16Array(e),r.indices*2),1));let c=new I(new Float32Array(384),4).setUsage(j),l=new I(new Float32Array(192),2).setUsage(j);n.setAttribute(`inst`,c),n.setAttribute(`vary`,l),n.instanceCount=0;let u=new f(n,new s({uniforms:this.uniforms,vertexShader:an,fragmentShader:on(ln[r.name]??`vec3(.185,.140,.098)`,r.name===`palm`?`(.72+.42*smoothstep(-.6,.5,sin(st.y*44.+g.r*2.)))`:`1.`,r.name===`fir`||r.name===`spruce`?`.03,.16`:void 0,r.name===`palm`?`0.`:r.name===`birch`?`.25`:void 0),side:2,alphaToCoverage:!0}));u.frustumCulled=!1,this.near.push({mesh:u,inst:c,vary:l}),this.group.add(u)}let r=new s({uniforms:this.uniforms,vertexShader:sn,fragmentShader:cn,side:2,alphaToCoverage:!0}),i=new Map;for(let e of this.list){let t=`${Math.floor(e.x/400)},${Math.floor(e.z/400)}`,n=i.get(t);n?n.push(e):i.set(t,[e])}let a=new c;for(let e of i.values()){let t=new _;t.setIndex(a.index),t.setAttribute(`position`,a.attributes.position),t.setAttribute(`uv`,a.attributes.uv),t.setAttribute(`inst`,new I(new Float32Array(e.flatMap(e=>[e.x,e.y,e.z,e.h])),4)),t.setAttribute(`vary`,new I(new Float32Array(e.flatMap(e=>[e.spin,e.kind,e.tone])),3)),t.instanceCount=e.length;let n=new x,i=new M;for(let t of e)n.expandByPoint(i.set(t.x,t.y,t.z));t.boundingSphere=n.expandByScalar(18).getBoundingSphere(new v),this.group.add(new f(t,r))}}update(e,t){if(this.beams.visible=this.beams.geometry.instanceCount>0&&this.uniforms.day.value>.12&&this.uniforms.low.value+this.uniforms.dew.value>.04,this.quality===t&&this.last.distanceToSquared(e)<9)return;this.quality=t,this.last.copy(e);let n=[44,66,96][t];this.uniforms.treeNear.value=n;let r=n+4,i=[],a=Math.floor(e.x/48),o=Math.floor(e.z/48),s=Math.ceil(r/48);for(let t=a-s;t<=a+s;t++)for(let n=o-s;n<=o+s;n++)for(let a of this.cells.get(`${t},${n}`)??[]){let t=Math.hypot(a.x-e.x,a.z-e.z);t<r&&i.push({t:a,d:t})}i.sort((e,t)=>e.d-t.d);let c=this.near.map(()=>0),l=0;for(let{t:e}of i){l<un&&e.h>5&&tn[e.kind]!==`palm`&&tn[e.kind]!==`bush`&&this.beamAt.setXYZW(l++,e.x,e.y,e.z,e.h);let t=c[e.kind],n=this.near[e.kind];t>=96||(n.inst.setXYZW(t,e.x,e.y,e.z,e.h),n.vary.setXY(t,e.spin,e.tone),c[e.kind]++)}this.beams.geometry.instanceCount=l,this.beamAt.needsUpdate=!0,this.near.forEach((e,t)=>{e.mesh.geometry.instanceCount=c[t],e.mesh.visible=c[t]>0,e.inst.needsUpdate=e.vary.needsUpdate=!0})}},nr=`
uniform highp sampler2D lattice;
uniform sampler2D grain,canopy;
uniform float clockT;
uniform vec3 sun;
uniform vec4 band;
uniform float tile;
attribute vec4 seed;
attribute vec3 tileAt;
float sat(float v){return clamp(v,0.,1.);}
${rt}
${nt}
varying vec3 P,N,tone;
varying vec4 f;
float rung(float v){
 float a=abs(v);
 a=a<64.?a*.5:a<192.?32.+(a-64.)*.25:a<384.?64.+(a-192.)*.125:a<768.?88.+(a-384.)*.0625:112.+(a-768.)*.025;
 return ${((G-1)/2).toFixed(1)}+(v<0.?-a:a);
}
// Height, share of flowers, hue and whether anything grows at all; and the lie of the slope.
vec4 soil(vec2 p,out vec2 tilt){
 vec2 l=clamp(vec2(rung(p.x),rung(p.y+${64 .toFixed(1)})),1.,${(G-2).toFixed(1)});
 ivec2 i=ivec2(l);vec2 w=l-floor(l);
 vec4 a=texelFetch(lattice,w.x+w.y<=1.?i:i+1,0),b=texelFetch(lattice,i+ivec2(1,0),0),c=texelFetch(lattice,i+ivec2(0,1),0);
 vec3 k=vec3(abs(1.-w.x-w.y),min(w.x,1.-w.y),min(w.y,1.-w.x));
 vec4 m=a*k.x+b*k.y+c*k.z;
 tilt=m.yz;
 vec3 q=vec3(a.w,b.w,c.w),grows=floor(q/65536.),rest=q-grows*65536.,bloom=floor(rest/256.);
 return vec4(m.x,vec3(dot(bloom,k),dot(rest-bloom*256.,k),dot(grows,k))/255.);
}
float lee(vec2 p){
 vec2 at=p/2048.+.5;
 return 1.-smoothstep(.06,.52,textureLod(canopy,at+sun.xz/max(sun.y,.24)*4.6/2048.,0.).r)*.86;
}
vec2 spot(){
 // Tiles are the same patch turned four ways, so that no pattern shows.
 float k=floor(tileAt.z*4.);
 vec2 u=seed.xy;
 u=k<1.?u:k<2.?vec2(u.y,1.-u.x):k<3.?1.-u:vec2(1.-u.y,u.x);
 return (tileAt.xy+u)*tile;
}
// This ring's share at a distance: strand by strand it takes over from the one inside and gives way to the one outside.
// Strands are stored in order of rank and low ranks stay longest, so a thinned-out tile can be drawn by its first half.
float share(float d){
 float from=mix(band.x,band.y,seed.z),to=mix(band.w,band.z,seed.z);
 return smoothstep(from*.9,from+.01,d)*(1.-smoothstep(to*.88,to,d));
}
vec2 air(vec2 p){
 float gust=textureLod(grain,p*vec2(.014,.046)-clockT*vec2(.05,.012),0.).r;
 float wave=sin(dot(p,vec2(.84,.32))-clockT*2.8+seed.z*1.4)+.45*sin(clockT*(3.6+seed.w)+seed.z*30.);
 return vec2(.95,.31)*(wave*.10*(.35+gust)+.55*(gust-.25));
}
`,rr=`
${nr}
varying vec2 rib;
void main(){
 vec2 at=spot(),tilt;
 vec4 g=soil(at,tilt);
 float d=distance(cameraPosition,vec3(at.x,g.x,at.y));
 float show=share(d)*smoothstep(.05,.6,g.w);
 vec4 patchy=textureLod(grain,at*.078,0.),large=textureLod(grain,at*.0067,0.);
 float spin=seed.w*6.283;
 vec2 dir=vec2(cos(spin),sin(spin));
 float own=patchy.b;
#ifdef CLOSE
 // Blades stand in loose tussocks: each leans out from the middle of its own.
 vec2 cell=floor(at/.47);
 vec2 mid=(cell+.25+.5*fract(sin(vec2(dot(cell,vec2(127.1,311.7)),dot(cell,vec2(269.5,183.3))))*43758.5453))*.47;
 vec2 out2=at-mid;
 own=fract(sin(dot(cell,vec2(41.3,289.1)))*2731.7);
 at-=out2*.22;
 dir=normalize(out2*2.2+dir*.75+.0001);
#endif
 float H=(.17+.20*own+.26*patchy.g+.12*large.r)*mix(.50,1.25,fract(seed.z*17.3))*show;
 // One in sixteen carries a seed head above the rest.
 float ear=step(.94,fract(seed.w*17.7));
 H*=1.+.55*ear;
 float t=position.y;
 vec2 push=vec2(0.);
#ifdef CLOSE
 push=lean(at)*mix(.75,1.2,seed.w);
#endif
 float laid=min(1.,length(push));
 push+=push.yx*vec2(-1.,1.)*sin(clockT*(15.+9.*seed.z)+seed.w*40.)*.14*laid;
 vec2 bow=dir*(.22+.80*fract(seed.w*9.7))*(1.-.35*laid)*(1.-.5*ear)+air(at)+push*1.25;
 vec3 q=vec3(at.x,g.x-.02,at.y);
 q.xz+=bow*H*t*t;
 float sag=min(.62,dot(bow,bow)*.32);
 q.y+=H*(t-sag*t*t);
 vec3 along=normalize(vec3(bow.x*2.*t,1.-2.*sag*t,bow.y*2.*t));
 vec3 to=normalize(cameraPosition-q);
 vec3 across=cross(along,to);
 // Turned partly to the eye, or half of them would be seen on edge and vanish.
 vec3 face=normalize(across+vec3(-dir.y,0.,dir.x)*.55*sign(dot(across,vec3(-dir.y,0.,dir.x))+.0001));
 // Never thinner than about a pixel: fewer strands further out cover the same ground.
 float wide=(.0034+.0036*fract(seed.z*31.)+.00138*d)*mix(1.-pow(t,2.2)*.94,t<.5?.45:t<.9?1.7:.1,ear);
 q+=face*position.x*wide;
 N=normalize(cross(face,along));N*=sign(dot(N,to)+.0001);
 // A blade is a shallow gutter: each half looks a little outwards.
 N=normalize(N+face*position.x*.55+vec3(0.,.55,0.));
 // From afar the eye sees the slope and no longer the strand.
 N=normalize(mix(N,normalize(vec3(tilt.x,1.,tilt.y)),.75*smoothstep(12.,70.,d)));
 P=q;rib=vec2(position.x*(1.-t),ear);
 f=vec4(t,lee(at),fract(seed.z*7.7),laid);
#ifdef CLOSE
 patchy=textureLod(grain,at*.078,1.);
#endif
 tone=sward(large,patchy,0.);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 if(H<.02)gl_Position=vec4(2.,2.,2.,1.);
}`,ir=Q+nn+`
varying vec3 N,tone;varying vec4 f;varying vec2 rib;
void main(){
 vec3 n=normalize(N);
 float t=f.x,d=distance(cameraPosition,P),away=smoothstep(10.,120.,d);
 // Fresh at the foot, paler and warmer towards the tip; one in a dozen has dried to straw.
 vec3 c=tone*mix(vec3(1.0,1.18,.96),vec3(2.45,2.10,1.36),t*t*.7+.3*t);
 c*=mix(vec3(.74,.84,.86),vec3(1.24,1.12,.90),f.z);
 c=mix(c,vec3(.34,.27,.115)*(.6+.6*t),max(step(.94,f.z)*smoothstep(.1,.6,t),rib.y*smoothstep(.55,.72,t)*.8));
 c*=1.+.5*f.w*t;
 // Veins run the length of the blade, with a pale midrib; too fine to matter beyond a few steps.
 float near=1.-smoothstep(1.5,5.,d),side=abs(rib.x)/max(1.-t,.05);
 c*=1.+near*(.10*sin(side*22.)+.30*(1.-smoothstep(.0,.16,side))-.08);
 float ao=mix(mix(.30,1.,smoothstep(0.,.58,t)),.62+.38*t,away);
 vec3 lit=leaf(c,n,ao,P,.35+.65*t);
 vec3 V=normalize(cameraPosition-P);
 float gloss=pow(max(dot(n,normalize(sun+V)),0.),34.)*.16*t*(1.-away);
 gl_FragColor=vec4(mist((lit+solar*gloss*shade(P.xz))*mix(.36,1.,f.y),P),1.);
`+Z,ar=`
${nr}
attribute vec2 part;
varying vec2 st;varying vec3 kind;
void main(){
 vec2 at=spot(),tilt;
 vec4 g=soil(at,tilt);
 float d=distance(cameraPosition,vec3(at.x,g.x,at.y));
 // Each kind keeps company: they stand in drifts with grass between.
 float drift=textureLod(grain,at*.031,0.).r;
 float show=step(seed.z,g.y*(.35+1.35*smoothstep(.25,.62,drift)))*share(d)*step(.5,g.w);
 float own=fract(seed.z*57.3+tileAt.z*13.),turn=fract(seed.w*23.1+tileAt.z*7.);
 float H=(.34+.36*own)*show;
 vec2 push=vec2(0.);
#ifdef CLOSE
 push=lean(at)*mix(.8,1.25,own);
#endif
 float laid=min(1.,length(push));
 push+=push.yx*vec2(-1.,1.)*sin(clockT*(12.+7.*own)+turn*40.)*.18*laid;
 vec2 dir=vec2(cos(turn*6.283),sin(turn*6.283));
 vec2 bow=dir*.26+air(at)*1.15+push*1.1;
 float sag=min(.55,dot(bow,bow)*.30);
 vec3 foot=vec3(at.x,g.x-.02,at.y);
 float t=part.y;
 vec3 q=foot+vec3(bow.x*t*t,t-sag*t*t,bow.y*t*t)*H;
 vec3 along=normalize(vec3(bow.x*2.*t,1.-2.*sag*t,bow.y*2.*t));
 vec3 to=normalize(cameraPosition-q);
 vec3 face=normalize(cross(along,to));
 if(part.x<.5){
  // Stem.
  q+=face*position.x*(.0030+.0007*d);N=normalize(to*.7+face*position.x*.9+vec3(0.,.3,0.));
 }else if(part.x<1.5){
  // Leaves on the stem.
  vec3 side=normalize(vec3(cos(position.z+turn*6.),.35,sin(position.z+turn*6.)));
  vec3 cr=normalize(cross(side,vec3(0.,1.,0.)));
  q+=(side*position.y*.13+cr*position.x*.013*(1.+.05*d)-vec3(0.,position.y*position.y*.05,0.))*show;N=normalize(cross(cr,side)+vec3(0.,.3,0.));
 }else{
  // Head: a shallow bowl that turns to the light.
  // Three in ten are still half closed and stand upright.
  float bud=step(.70,fract(seed.w*37.3+tileAt.z*5.))*(1.-smoothstep(30.,60.,d));
  vec3 up=normalize(vec3(0.,.62+bud,0.)+vec3(dir.x,0.,dir.y)*.62+to*.36*(1.-bud)+sun*.25+vec3(bow.x,0.,bow.y)*.3);
  vec3 a=normalize(cross(up,vec3(.31,.2,.93))),b=cross(up,a);
  float r=(.026+.036*fract(seed.w*5.3)+.0022*d)*show*(1.-.42*bud);
  float cup=mix(.22,.78,fract(own*9.1))+1.15*bud;
  q+=(a*position.x+b*position.z)*r+up*(position.y*cup*r+.004);
  N=normalize(mix(up-(a*position.x+b*position.z)*cup*1.2,vec3(tilt.x,1.,tilt.y),.6*smoothstep(20.,90.,d)));
 }
 P=q;
 float hue=g.z+(fract(seed.w*91.7+tileAt.z*3.)-.5)*.20+(drift-.45)*.16;
 float species=hue<.18?2.:hue<.52?0.:hue<.826?1.:3.;
 // The picture holds the four faces, two by two.
 vec2 pic=vec2(.25+.5*mod(species,2.),.75-.5*floor(species*.5));
 st=pic+vec2(position.x,position.z)*.232;
 kind=vec3(part.x,own,length(position.xz));
 f=vec4(t,lee(at),own,laid);
 tone=sward(textureLod(grain,at*.0067,0.),textureLod(grain,at*.078,1.),0.);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 if(show<.03)gl_Position=vec4(2.,2.,2.,1.);
}`,or=Q+nn+`
uniform sampler2D flora;
varying vec3 N,tone,kind;varying vec4 f;varying vec2 st;
void main(){
 vec3 n=normalize(N);
 vec3 c;float a=1.;float ao;
 if(kind.x>1.5){
  vec4 petal=texture2D(flora,st,-.5);
#ifdef WHOLE
  a=coverage(petal.a,st,1024.);
  if(a<.05)discard;
#endif
  // Petals deepen towards the heart; from behind they are paler and show the sepals.
  c=petal.rgb*mix(.88,1.10,kind.y);
  if(gl_FrontFacing){n=-n;c=mix(vec3(.10,.17,.045),c*.95,smoothstep(.20,.42,kind.z));}
  ao=mix(.62,1.,smoothstep(0.,.8,kind.z));
 }else{
  c=tone*mix(vec3(.72,.92,.80),vec3(1.0,1.12,.8),f.x);ao=mix(.14,.95,f.x);
 }
 gl_FragColor=vec4(mist(leaf(c,n,ao,P,.9)*mix(.36,1.,f.y),P),clamp(a,0.,1.));
`+Z,sr=`
attribute vec4 inst;attribute vec4 turn;
varying vec3 P,N;varying vec3 local;varying vec2 f;
void main(){
 float c=cos(turn.x),s=sin(turn.x);
 mat3 r=mat3(c,0.,-s,0.,1.,0.,s,0.,c);
 vec3 size=vec3(1.,turn.y,turn.z);
 local=position*size*inst.w;
 P=inst.xyz+r*local;N=normalize(r*(normal/size));
 f=vec2(position.y,turn.w);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,cr=Q+`
uniform sampler2D rock,canopy;
varying vec3 N,local;varying vec2 f;
void main(){
 vec3 n=normalize(N);
 vec3 w=abs(n);w=pow(w,vec3(4.));w/=w.x+w.y+w.z;
 vec3 a=texture2D(rock,local.zy*.42+f.y).rgb*w.x+texture2D(rock,local.xz*.42+f.y).rgb*w.y+texture2D(rock,local.xy*.42+f.y).rgb*w.z;
 vec3 b=texture2D(rock,local.xy*1.7+local.z).rgb;
 n=normalize(n+vec3(a.g-.5+.6*(b.g-.5),0.,a.b-.5+.6*(b.b-.5))*1.5);
 float cav=a.r*b.r*2.6;
 vec3 c=mix(vec3(.25,.24,.225),vec3(.44,.405,.345),f.y)*cav;
 // Moss on top, damp earth at the foot, a few rounds of lichen.
 vec4 g=texture2D(grain,P.xz*.35+f.y);
 float moss=smoothstep(.46,.86,n.y+.55*(g.r-.5)+.3*(f.y-.5))*step(6.,P.y);
 c=mix(c,vec3(.080,.125,.028)*(.6+.9*b.r),moss*.9);
 c=mix(c,vec3(.50,.50,.40),smoothstep(.70,.78,g.b)*(1.-moss)*.5);
 float foot=smoothstep(-.10,.42,f.x);
 vec2 at=P.xz/2048.+.5;
 float open=1.-.86*smoothstep(.06,.52,texture2D(canopy,at+sun.xz/max(sun.y,.24)*4.6/2048.).r);
 vec3 amb=mix(vec3(.10,.12,.06),vec3(.27,.36,.50),n.y*.5+.5)*(mix(vec3(.22,.30,.46),vec3(1.),day)+low*vec3(1.05,.56,.31));
 vec3 lit=c*(amb+solar*max(dot(n,sun),0.)*open*shade(P.xz)*1.42)*mix(.30,1.,foot);
 gl_FragColor=vec4(mist(lit,P),1.);
`+Z,lr=`
${nt}
uniform float clockT;
attribute vec4 inst;attribute vec4 turn;attribute vec2 frond;
varying vec3 P,N;varying vec2 st;varying vec3 f;
void main(){
 float a=turn.x+frond.x*6.283,t=position.y;
 float L=inst.w*(.78+.44*fract(frond.x*7.3+turn.w));
 vec2 dir=vec2(cos(a),sin(a));
 float rise=.72+.5*fract(frond.x*3.7+turn.w);
 vec2 push=lean(inst.xz)*.5+vec2(.95,.3)*.05*sin(clockT*1.9+a*2.+inst.x);
 vec3 q=vec3(dir.x*t,rise*t-(.62+.3*rise)*t*t,dir.y*t)*L;
 q.xz+=push*t*t*L;
 vec3 along=normalize(vec3(dir.x,rise-2.*(.62+.3*rise)*t,dir.y));
 vec3 side=vec3(-dir.y,0.,dir.x);
 // Folded along the rib like a shallow roof.
 q+=side*position.x*L*.19-vec3(0.,abs(position.x)*L*.045,0.);
 P=inst.xyz+q;N=normalize(cross(side,along));N*=sign(N.y+.0001);N=normalize(N+side*position.x*.5);
 st=vec2(.5+(.5+position.x*.49)*.5,(.006+t*.988)*.5);
 f=vec3(t,turn.w,turn.y);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,ur=Q+nn+`
uniform sampler2D leaves;
varying vec3 N;varying vec2 st;varying vec3 f;
void main(){
 vec4 c=texture2D(leaves,st);
 float a=coverage(c.a,st,1024.);
 if(a<.05)discard;
 vec3 n=normalize(N);if(!gl_FrontFacing)n=normalize(n*vec3(1.,.4,1.));
 vec3 col=c.rgb*mix(vec3(.52,.78,.66),vec3(.86,.98,.62),f.y);
 gl_FragColor=vec4(mist(leaf(col,n,mix(.22,1.,f.x),P,.8)*mix(.5,1.,f.z),P),clamp(a,0.,1.));
`+Z;function dr(e,t,n){let r=new _,i=[],a=[],o=[];for(let r=0;r<e;r++){let s=[B(r,1,n),B(r,2,n),(r+B(r,3,n))/e,B(r,4,n)],c=i.length/3;for(let e=0;e<t;e++)for(let n of[-1,1])i.push(n,(e/t)**.9,0),a.push(...s);i.push(0,1,0),a.push(...s);for(let e=0;e<t-1;e++){let t=c+e*2;o.push(t,t+1,t+2,t+1,t+3,t+2)}let l=c+t*2-2;o.push(l,l+1,l+2)}return r.setAttribute(`position`,new D(i,3)),r.setAttribute(`seed`,new D(a,4)),r.setIndex(o),r}function ei(e,t,n){let r=Math.max(0,t-1),i=[3,6,6,7][t],a=[1.25,1,1.14,1.1][t],o=t===3,s=new _,c=[],l=[],u=[],d=[],f=(e,t,n,r,i,a)=>(c.push(t,n,r),l.push(...e),u.push(i,a),c.length/3-1);for(let s=0;s<e;s++){let c=[B(s,1,n),B(s,2,n),(s+B(s,3,n))/e,B(s,4,n)],l=-1,u=-1;for(let e=0;r&&e<=r;e++){let t=f(c,-1,0,0,0,e/r),n=f(c,1,0,0,0,e/r);e&&d.push(l,u,t,u,n,t),l=t,u=n}for(let e=0;o&&e<2;e++){let t=.2+.26*e,n=e*2.4,r=f(c,-1,.35,n,1,t),i=f(c,1,.35,n,1,t);d.push(r,i,f(c,0,1,n,1,t),f(c,0,0,n,1,t),i,r)}let p=t>1?f(c,0,0,0,2,1):-1,m=[];for(let e=0;e<i;e++){let t=e/i*6.2832;o&&m.push(f(c,Math.cos(t)*.5,.25,Math.sin(t)*.5,2,1)),m.push(f(c,Math.cos(t)*a,a,Math.sin(t)*a,2,1))}for(let e=2;t<2&&e<i;e++)d.push(m[0],m[e],m[e-1]);for(let e=0;t>1&&e<i;e++){if(!o){d.push(p,m[(e+1)%i],m[e]);continue}let t=(e+1)%i*2,n=e*2;d.push(p,m[t],m[n],m[n],m[t],m[n+1],m[t],m[t+1],m[n+1])}}return s.setAttribute(`position`,new D(c,3)),s.setAttribute(`seed`,new D(l,4)),s.setAttribute(`part`,new D(u,2)),s.setIndex(d),s}function ti(e){let t=new n(1,3),r=t.attributes.position,i=new M,a=Array.from({length:13},(t,n)=>({n:new M(B(n,1,e)-.5,B(n,2,e)-.42,B(n,3,e)-.5).normalize(),d:.46+.32*B(n,4,e)}));for(let t=0;t<r.count;t++){i.fromBufferAttribute(r,t);for(let e of a){let t=i.dot(e.n)-e.d;t>0&&i.addScaledVector(e.n,-t*.95)}i.multiplyScalar(.94+.12*V(i.x*2.3+9,i.z*2.3+i.y*1.7+9,e)),r.setXYZ(t,i.x,i.y,i.z)}let o=new Map,s=e=>`${r.getX(e).toFixed(3)},${r.getY(e).toFixed(3)},${r.getZ(e).toFixed(3)}`,c=new M,l=new M,u=new M;for(let e=0;e<r.count;e+=3){c.fromBufferAttribute(r,e),l.fromBufferAttribute(r,e+1).sub(c),u.fromBufferAttribute(r,e+2).sub(c);let t=l.cross(u);for(let n=0;n<3;n++){let r=o.get(s(e+n));r?r.add(t):o.set(s(e+n),t.clone())}}let d=new _,f=[],p=new Map,m=[],h=[];for(let e=0;e<r.count;e++){let t=s(e),n=p.get(t);if(n===void 0){n=m.length/3,p.set(t,n);let i=o.get(t).normalize();m.push(r.getX(e),r.getY(e),r.getZ(e)),h.push(i.x,i.y,i.z)}f.push(n)}return t.dispose(),d.setAttribute(`position`,new D(m,3)),d.setAttribute(`normal`,new D(h,3)),d.setIndex(f),d}function ni(e){let t=new _,n=[],r=[],i=[];for(let t=0;t<e;t++)for(let a=0;a<5;a++)for(let o of[-1,0,1]){let s=n.length/3;n.push(o,a/4,0),r.push((t+.35*B(t,5,5))/e,0),a&&o<1&&i.push(s-3,s-2,s,s-2,s+1,s)}return t.setAttribute(`position`,new D(n,3)),t.setAttribute(`frond`,new D(r,2)),t.setIndex(i),t}var ri=[{tile:2,ends:[[4,6],[4.5,6.5],[6,9]],blades:[135,145,215],rows:3,heads:[13,15,20],detail:3},{tile:4,ends:[[12.5,17],[15,20],[20,26]],blades:[42,46,60],rows:2,heads:[8,8.5,12],detail:2},{tile:10,ends:[[44,58],[50,66],[72,92]],blades:[8.4,8.8,12],rows:1,heads:[2.5,2.7,3.8],detail:1},{tile:32,ends:[[125,220],[140,250],[190,340]],blades:[1,1.05,1.4],rows:1,heads:[.58,.62,.85],detail:0}],ii=class{constructor(e,t){P(this,`data`,void 0),P(this,`u`,void 0),P(this,`group`,new S),P(this,`lattice`,void 0),P(this,`rings`,[]),P(this,`things`,[]),P(this,`scattered`,new u(1e6,0)),P(this,`frustum`,new L),P(this,`matrix`,new O),P(this,`ball`,new v),P(this,`level`,-1),this.data=e,this.u=t,this.lattice=this.survey(),t.lattice={value:this.lattice},ri.forEach((e,n)=>{let r=(r,i,a,o)=>r.map((r,c)=>{let[u,d]=n?ri[n-1].ends[c]:[0,0],[p,m]=e.ends[c],h=Object.assign(Object.create(t),{band:{value:new l(u,d,p,m)},tile:{value:e.tile}}),g={};n<2&&(g.CLOSE=``,o&&(g.WHOLE=``));let v=Math.round(r*e.tile*e.tile),y=i(v),b=new s({uniforms:h,defines:g,vertexShader:o?ar:rr,fragmentShader:o?or:ir,side:2,alphaToCoverage:o&&n<2}),x=Math.ceil((m+e.tile)/e.tile);return[1,.5].map(e=>{let t=new _,r=new Float32Array(Math.ceil(x*x*3.2+16)*3),i=new I(r,3).setUsage(j);for(let e in y.attributes)t.setAttribute(e,y.attributes[e]);t.setIndex(y.index),t.setDrawRange(0,Math.ceil(v*e)*(y.index.count/v)),t.setAttribute(`tileAt`,i),t.instanceCount=0;let o=new f(t,b);return o.name=`${a} ${n}${e<1?` half`:``}`,o.frustumCulled=!1,this.group.add(o),{mesh:o,at:i,list:r,count:0}})});this.rings.push({tile:e.tile,plots:new Map,bands:e.ends.map(([,e],t)=>new u(n?ri[n-1].ends[t][0]*.9:0,e)),fades:e.ends.map(([e,t],r)=>new u(n?ri[n-1].ends[r].reduce((e,t)=>e+t/2,0)*.9:0,(e+t)/2)),blades:r(e.blades,t=>dr(t,e.rows,3+n*4),`blades`,!1),heads:r(e.heads,t=>ei(t,e.detail,11+n*4),`flowers`,!0)})});let n=new s({uniforms:t,vertexShader:sr,fragmentShader:cr}),r=new s({uniforms:t,vertexShader:lr,fragmentShader:ur,side:2,alphaToCoverage:!0});for(let[e,t,i]of[[ti(5),n,`stones`],[ti(17),n,`boulders`],[ni(11),r,`ferns`]]){let n=new I(new Float32Array(640),4).setUsage(j),r=new I(new Float32Array(640),4).setUsage(j);e.setAttribute(`inst`,n),e.setAttribute(`turn`,r),e.instanceCount=0;let a=new f(e,t);a.name=i,a.frustumCulled=!1,this.group.add(a),this.things.push({mesh:a,inst:n,turn:r})}}survey(){let{height:e,water:t,bloom:n,hue:r,slope:i}=this.data,a=new Float32Array(G*G*4);for(let o=1;o<G-1;o++)for(let s=1;s<G-1;s++){let c=o*G+s,l=e[c],u=c*4,d=z(3,4,l-t[c])*z(.7,.8,i[c]);a[u]=l,a[u+1]=(e[c-1]-e[c+1])/(W[s+1]-W[s-1]),a[u+2]=(e[c-G]-e[c+G])/(W[o+1]-W[o-1]),a[u+3]=Math.round(d*255)*65536+Math.round(n[c]*255)*256+Math.round(r[c]*255)}let o=new w(a,G,G,d,E);return o.needsUpdate=!0,o}plot(e,t,n){let r=`${t},${n}`,i=e.plots.get(r);if(i)return i;e.plots.size>4e3&&e.plots.clear();let{data:a}=this,o=e.tile,s=o>20?4:2,c=1/0,l=-1/0,u=!1,d=0;for(let e=0;e<=s;e++)for(let r=0;r<=s;r++){let i=K((t+e/s)*o,(n+r/s)*o),f=q(a.height,i);c=Math.min(c,f),l=Math.max(l,f),f-q(a.water,i)>3&&q(a.slope,i)>.7&&(u=!0),d=Math.max(d,q(a.bloom,i))}let f={y:(c+l)/2+.2,rough:Math.hypot(o*.71,(l-c)/2)+.6,grows:u,bloom:d,salt:B(t,n,77)};return e.plots.set(r,f),f}shadeAt(e,t){let n=this.u.canopy.value.image.data,r=Math.floor(e+1024),i=Math.floor(t+1024);return r<0||i<0||r>2047||i>2047?0:n[i*2048+r]/255}scatter(e,t){let{data:n}=this,r=n.seed,i=3.2,a=[34,48,64][t],o=[0,0,0],s=Math.floor(e.x/i),c=Math.floor(e.z/i),l=Math.ceil(a/i);for(let t=s-l;t<=s+l;t++)for(let s=c-l;s<=c+l;s++){let c=B(t,s,r+50),l=(t+B(t,s,r+51))*i,u=(s+B(t,s,r+52))*i,d=this.shadeAt(l,u),f=V(l/47,u/47,r+53),p=c<.04+.62*z(.05,.35,d),m=!p&&c>.94-.24*z(.52,.72,f);if(!p&&!m||Math.hypot(l-e.x,u-e.z)>a)continue;let h=n.sample(l,u),g=h.groundY-(h.waterY??0);if(h.waterY!==null||g<1.2||p&&g<5)continue;let _=B(t,s,r+54),v=p?2:+(_>.72),y=this.things[v],b=o[v];if(b>=160)continue;let x=p?.42+.38*_:v?.34+.85*((_-.72)/.28)**2:.09+.24*_;y.inst.setXYZW(b,l,h.groundY+(p?-.02:-x*.06),u,x),y.turn.setXYZW(b,B(t,s,r+55)*6.283,p?1-.6*d:.55+.35*B(t,s,r+56),.7+.5*B(t,s,r+57),B(t,s,r+58)),o[v]++}this.things.forEach((e,t)=>{e.mesh.geometry.instanceCount=o[t],e.mesh.visible=o[t]>0,e.inst.needsUpdate=e.turn.needsUpdate=!0}),this.scattered.set(e.x,e.z)}update(e,t){let n=e.position;(this.level!==t||Math.hypot(this.scattered.x-n.x,this.scattered.y-n.z)>6)&&this.scatter(n,t),this.level=t,e.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(this.matrix.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let e of this.rings){let{tile:r}=e,i=e.bands[t],a=e.fades[t],o=e.blades[t],s=e.heads[t];for(let t of[...e.blades,...e.heads].flat())t.count=0,t.mesh.visible=!1;let c=Math.floor(n.x/r),l=Math.floor(n.z/r),u=Math.ceil(i.y/r);for(let t=0;t<=u;t++)for(let u=-t;u<=t;u++)for(let d=-t;d<=t;d+=Math.abs(u)===t?1:Math.max(1,t*2)){let t=(c+u+.5)*r,f=(l+d+.5)*r;if(Math.hypot(t-n.x,f-n.z)>i.y+r*.71)continue;let p=this.plot(e,c+u,l+d);if(!p.grows)continue;let m=Math.hypot(t-n.x,p.y-n.y,f-n.z);if(m-p.rough>i.y||m+p.rough<i.x||(this.ball.center.set(t,p.y,f),this.ball.radius=p.rough,!this.frustum.intersectsSphere(this.ball)))continue;let h=m-p.rough>a.y||m+p.rough<a.x;for(let e of p.bloom>.01?[o[+!!h],s[h||p.bloom*1.7<.5?1:0]]:[o[+!!h]]){let t=e.count*3;t>=e.list.length||(e.list[t]=c+u,e.list[t+1]=l+d,e.list[t+2]=p.salt,e.count++)}}for(let e of[...o,...s])e.mesh.geometry.instanceCount=e.count,e.mesh.visible=e.count>0,e.at.clearUpdateRanges(),e.at.addUpdateRange(0,e.count*3),e.at.needsUpdate=e.count>0}}dispose(){this.lattice.dispose()}},ai=0,oi=1,si=2,ci=`
vec3 coat(vec3 c,vec3 n,vec3 p){
 float w=sat(dot(n,sun)*.7+.3);
 vec3 amb=mix(vec3(.20,.22,.14),vec3(.34,.44,.58),n.y*.5+.5)*(mix(vec3(.16,.22,.36),vec3(1.),day)+low*vec3(1.05,.56,.31));
 return mist(c*(amb+solar*w*1.35*shade(p.xz)),p);
}`,li=class{constructor(){P(this,`p`,[]),P(this,`n`,[]),P(this,`c`,[]),P(this,`part`,[]),P(this,`i`,[])}ball(e,t,r,i,a,o,s,c=0,l=s,u=1,d=0){let f=new n(1,u).attributes.position,p=new F(s),m=new F(l),h=new O().makeRotationX(c),g=new M,_=new M,v=this.p.length/3;for(let n=0;n<f.count;n++){g.fromBufferAttribute(f,n),_.set(g.x/i,g.y/a,g.z/o).normalize().applyMatrix4(h);let s=z(.1,-.55,g.y);g.multiply(new M(i,a,o)).applyMatrix4(h),this.p.push(g.x+e,g.y+t,g.z+r),this.n.push(_.x,_.y,_.z),this.c.push(p.r+(m.r-p.r)*s,p.g+(m.g-p.g)*s,p.b+(m.b-p.b)*s),this.part.push(d),this.i.push(v+n)}}sheet(e,t,n,r){let i=this.p.length/3;e.forEach((e,t)=>{this.p.push(...e),this.n.push(0,1,0);let i=n(t);this.c.push(i.r,i.g,i.b),this.part.push(r)}),this.i.push(...t.map(e=>e+i))}build(){let e=new _;return e.setAttribute(`position`,new D(this.p,3)),e.setAttribute(`normal`,new D(this.n,3)),e.setAttribute(`color`,new D(this.c,3)),e.setAttribute(`part`,new D(this.part,1)),e.setIndex(this.i),e}};function $(e,t,n,r){let i=new I(new Float32Array(n*r),n).setUsage(j);return e.setAttribute(t,i),i}function ui(){let e=new li,t=0xffffff;e.ball(0,0,0,.105,.1,.3,t,0,0xf4efe6),e.ball(0,.045,-.29,.075,.075,.09,t),e.ball(0,.03,-.4,.018,.018,.055,0xd89a48,0,0xd89a48,0);let n=new F(0xd8d8d8),r=new F(t),i=new F(9079440);e.sheet([[-.05,.02,.22],[.05,.02,.22],[-.11,.03,.55],[0,.02,.5],[.11,.03,.55]],[0,2,3,0,3,1,1,3,4],()=>n,0);for(let t of[-1,1]){let a=[[.06,.03,-.16],[.06,.03,.12],[.42,.03,-.24],[.42,.02,.1],[.72,.03,-.15],[.74,.02,.09],[1.02,.02,.1]].map(([e,n,r])=>[e*t,n,r]),o=t>0?[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]:[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5];e.sheet(a,o,e=>e===6?i:e>3?n:r,t)}return e.build()}function di(){let e=new li,t=0xa98458,n=0xe9dcc4;e.ball(0,.15,.06,.095,.115,.165,t,.12,n,2),e.ball(0,.16,-.08,.075,.095,.11,t,-.3,n,1),e.ball(0,.265,-.175,.055,.058,.078,0xb08a5e,.2,n,2),e.ball(0,.255,-.25,.016,.014,.014,6046776,0,6046776,0);for(let r of[-1,1])e.ball(.047*r,.28,-.195,.011,.013,.013,1511692,0,1511692,1),e.ball(.028*r,.395,-.135,.019,.092,.013,0xa07a50,.28,0xa07a50,1,2),e.ball(.065*r,.075,.1,.042,.075,.085,t,0,n,1),e.ball(.062*r,.02,.06,.024,.02,.085,n,0,n,1),e.ball(.04*r,.055,-.13,.022,.06,.024,n,0,n,1);return e.ball(0,.165,.225,.042,.042,.038,0xfaf6ee,0,0xfaf6ee,1),e.build()}var ea=class{constructor(e,t){P(this,`data`,void 0),P(this,`u`,void 0),P(this,`group`,new S),P(this,`birds`,[]),P(this,`birdA`,void 0),P(this,`birdB`,void 0),P(this,`birdC`,void 0),P(this,`birdMesh`,void 0),P(this,`hares`,[]),P(this,`hareA`,void 0),P(this,`hareB`,void 0),P(this,`hareMesh`,void 0),P(this,`fish`,[]),P(this,`shoals`,[]),P(this,`fishA`,void 0),P(this,`fishMesh`,void 0),P(this,`glow`,[]),P(this,`glowA`,void 0),P(this,`glowMesh`,void 0),P(this,`flutter`,0),P(this,`nextFlock`,2),P(this,`nextGuide`,26),P(this,`guide`,0),P(this,`turn`,0),P(this,`v`,new M),P(this,`side`,new M),this.data=e,this.u=t;let n=[0xc77a45,0x9a6f4e,0xe0a640,7311284].map(e=>new F(e)),r=new F(0xf6f7f8),i=new F(0xe9eef2),a=(e,t,n)=>({kind:e,on:e===si,sit:!1,p:new M,v:new M,phase:B(t,e,5)*9,beat:8,spread:1,life:0,slot:t,tint:n});for(let e=0;e<18;e++)this.birds.push(a(ai,e,n[e%4]));for(let e=0;e<7;e++)this.birds.push(a(oi,e,r));for(let e=0;e<9;e++)this.birds.push(a(si,e,i));let o=ui();this.birdA=$(o,`inst`,4,this.birds.length),this.birdB=$(o,`pose`,4,this.birds.length),this.birdC=$(o,`tint`,3,this.birds.length);let l=t;this.birdMesh=new f(o,new s({uniforms:l,side:2,vertexShader:`
attribute float part;attribute vec3 color;attribute vec4 inst,pose;attribute vec3 tint;
varying vec3 P,N,C;
void main(){
 // pose: heading, climb, wing angle, bank. A wing angle above 8 means folded.
 vec3 q=position,n=normal;
 float s=abs(q.x);
 if(abs(part)>.5){
 if(pose.z>8.){q.x*=.12;q.z=q.z*.6+s*.34;q.y+=.05;}
 else{
 float a=pose.z*(.75+.45*s)-.55*max(0.,-pose.z)*s;
 q.y-=q.z*(.22+.55*s*abs(pose.z))*step(.06,s);
 q=vec3(sign(q.x)*(.06+(s-.06)*cos(a)),q.y+(s-.06)*sin(a),q.z);
 n=vec3(-sign(q.x)*sin(a),cos(a),0.);
 }}
 float cb=cos(pose.w),sb=sin(pose.w);q.xy=mat2(cb,sb,-sb,cb)*q.xy;n.xy=mat2(cb,sb,-sb,cb)*n.xy;
 float cc=cos(pose.y),sc=sin(pose.y);q.yz=mat2(cc,sc,-sc,cc)*q.yz;n.yz=mat2(cc,sc,-sc,cc)*n.yz;
 float c=cos(pose.x),d=sin(pose.x);mat2 r=mat2(c,-d,d,c);q.xz=r*q.xz;n.xz=r*n.xz;
 P=inst.xyz+q*inst.w;N=n;C=color*mix(tint,vec3(1.),step(color.b,.35));
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,fragmentShader:Q+ci+`
varying vec3 N,C;
void main(){
 vec3 n=normalize(N);if(!gl_FrontFacing&&abs(n.y)>.3)n=-n;
 float through=sat(-dot(n,sun))*.45;
 gl_FragColor=vec4(coat(C,n,P)+C*solar*through*.6,1.);
`+Z})),this.birdMesh.frustumCulled=!1;for(let e=0;e<5;e++)this.hares.push({on:!1,p:new M,yaw:0,hop:0,run:0,hide:0,seed:B(e,4,9)*20});let d=di();this.hareA=$(d,`inst`,4,5),this.hareB=$(d,`pose`,4,5),this.hareMesh=new f(d,new s({uniforms:l,vertexShader:`
attribute float part;attribute vec3 color;attribute vec4 inst,pose;
varying vec3 P,N,C;
void main(){
 // pose: heading, pitch, ear lay, stretch
 vec3 q=position,n=normal;
 if(part>1.5){float a=pose.z*(1.+.3*sign(q.x));float y=q.y-.31,z=q.z+.15;q.y=.31+y*cos(a)-z*sin(a);q.z=-.15+y*sin(a)+z*cos(a);}
 q.z*=pose.w;q.y*=2.-pose.w;
 float cc=cos(pose.y),sc=sin(pose.y);q.yz=mat2(cc,sc,-sc,cc)*q.yz;n.yz=mat2(cc,sc,-sc,cc)*n.yz;
 float c=cos(pose.x),d=sin(pose.x);mat2 r=mat2(c,-d,d,c);q.xz=r*q.xz;n.xz=r*n.xz;
 P=inst.xyz+q*inst.w;N=n;C=color*(.86+.28*fract(sin(dot(floor(position*70.),vec3(12.9,78.2,37.7)))*4375.5));
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,fragmentShader:Q+ci+`
varying vec3 N,C;
void main(){
 vec3 n=normalize(N),V=normalize(cameraPosition-P);
 float rim=pow(1.-sat(dot(n,V)),3.);
 gl_FragColor=vec4(coat(C*(1.+rim*.7),n,P),1.);
`+Z})),this.hareMesh.frustumCulled=!1;for(let e=0;e<3;e++){this.shoals.push({c:new u(1e5,0),a:e*2,far:1e9});for(let t=0;t<26;t++)this.fish.push({p:new u(1e5,0),v:new u(1,0),phase:B(t,e,8)*7,shoal:e})}let p=new _,m=[],h=[];for(let e=0;e<=6;e++)m.push(-.5,0,e/6,.5,0,e/6);for(let e=0;e<6;e++)h.push(e*2,e*2+2,e*2+1,e*2+1,e*2+2,e*2+3);p.setAttribute(`position`,new D(m,3)),p.setIndex(h),this.fishA=$(p,`inst`,4,this.fish.length),this.fishMesh=new f(p,new s({uniforms:l,transparent:!0,depthWrite:!1,side:2,vertexShader:`
uniform float clockT;attribute vec4 inst;varying vec2 q;varying vec3 P;varying float far;
void main(){
 float z=position.z,wag=sin(clockT*11.+inst.w-z*2.6)*.17*z*z;
 q=vec2(position.x*2.,z);
 vec2 dir=vec2(cos(inst.z),sin(inst.z));
 vec2 p=inst.xy-dir*(z-.35)*.46+vec2(-dir.y,dir.x)*(position.x*.40+wag*.46);
 P=vec3(p.x,.045,p.y);far=distance(cameraPosition,P);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,fragmentShader:Q.replace(`varying vec3 P;`,``)+`
varying vec2 q;varying vec3 P;varying float far;
void main(){
 // A slim body with a forked tail, seen from above through a little water.
 float z=q.y,w=z<.78?.10+1.75*sqrt(z)*pow(max(0.,1.-z/.84),1.05):mix(.16,.85,(z-.78)/.22);
 float a=1.-smoothstep(w-.22,w+.05,abs(q.x));
 if(z>.86)a*=smoothstep(.10,.34,abs(q.x)+(1.-z)*2.);
 float back=1.-smoothstep(.12,.62,abs(q.x));
 vec3 c=mix(vec3(.22,.52,.56),vec3(.03,.21,.29),back)+vec3(.9,1.,1.)*pow(max(0.,sin(q.x*3.+clockT*1.7+P.x*2.)),24.)*.35;
 gl_FragColor=vec4(mist(c*mix(.05,1.,day),P),a*.72*(1.-smoothstep(40.,85.,far)));
`+Z})),this.fishMesh.frustumCulled=!1,this.fishMesh.renderOrder=2;for(let e=0;e<240;e++)this.glow.push({x:1e5,y:0,z:0,k:B(e,6,4)});let g=new _,v=new c;g.setIndex(v.index),g.setAttribute(`position`,v.attributes.position),this.glowA=$(g,`inst`,4,this.glow.length),this.glowMesh=new f(g,new s({uniforms:l,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
uniform float clockT;attribute vec4 inst;varying vec2 q;varying float on;
void main(){
 float k=inst.w;
 vec3 c=inst.xyz+vec3(sin(clockT*(.35+k*.3)+k*40.),.35*sin(clockT*(.6+k*.4)+k*70.),cos(clockT*(.31+k*.27)+k*90.))*vec3(1.3,1.,1.3);
 float beat=.5+.5*sin(clockT*(1.1+k*1.3)+k*50.);
 vec4 v=viewMatrix*vec4(c,1.);
 on=(.10+.90*beat*beat*beat)*smoothstep(1.2,3.5,-v.z)*(1.-smoothstep(30.,44.,-v.z));
 q=position.xy*2.;
 v.xy+=position.xy*(.30+.012*-v.z);
 gl_Position=projectionMatrix*v;
}`,fragmentShader:`
varying vec2 q;varying float on;uniform float day;
void main(){
 float r=dot(q,q);if(r>1.)discard;
 float halo=(1.-r)*(1.-r);
 gl_FragColor=vec4((vec3(.62,.95,.22)*halo*.30+vec3(1.9,2.3,.9)*exp(-r*60.))*on*(1.-smoothstep(.12,.62,day)),1.);
`+Z})),this.glowMesh.frustumCulled=!1,this.glowMesh.renderOrder=6,this.birdMesh.name=`birds`,this.hareMesh.name=`hares`,this.fishMesh.name=`fish`,this.glowMesh.name=`fireflies`,this.group.add(this.birdMesh,this.hareMesh,this.fishMesh,this.glowMesh)}meadow(e,t){let n=this.data.sample(e,t);if(n.waterY!==null||n.groundY<6||n.groundY>120)return null;let r=this.data.sample(e+1.5,t).groundY-n.groundY,i=this.data.sample(e,t+1.5).groundY-n.groundY;return Math.hypot(r,i)<.9?n.groundY:null}update(e,t,n,r,i,a){let o=this.u.day.value,s=this.data.sample(n.x,n.z),c=n.y-(s.waterY??s.groundY),l=Math.hypot(r.x,r.z);this.flutter=Math.max(0,this.flutter-e*.8),this.flock(e,t,n,r,c,l,o),this.run(e,t,n,r,i,c,l,o),this.swim(e,n,c,o),this.shine(n,o,a)}flock(e,t,n,r,i,a,o){let s=this.birds.filter(e=>e.kind===ai);if(this.nextFlock-=e,this.nextFlock<0&&o>.35&&s.every(e=>!e.on)){this.nextFlock=1.5;let e=a>2?Math.atan2(r.z,r.x)+(Math.random()-.5)*.24:Math.random()*6.283,t=42+Math.random()*22,o=n.x+Math.cos(e)*t,c=n.z+Math.sin(e)*t;if(i<26&&this.meadow(o,c)!==null){let e=11+Math.floor(Math.random()*7);s.forEach((t,n)=>{if(n>=e)return;let r=o+(Math.random()-.5)*9,i=c+(Math.random()-.5)*9,a=this.meadow(r,i);a!==null&&(t.on=t.sit=!0,t.life=0,t.p.set(r,a+.28,i),t.v.set(Math.random()-.5,0,Math.random()-.5))})}}let c=s.some(e=>e.on&&e.sit&&e.p.distanceTo(n)<7+a*.42);for(let i of s){if(!i.on)continue;let o=i.p.distanceTo(n);if(i.sit){c?(i.life-=e,i.life<-.45*B(i.slot,7,1)&&(i.sit=!1,this.flutter=1,i.life=0,this.v.subVectors(i.p,n).setY(0).normalize(),i.v.set(r.x*.62+this.v.x*3+(Math.random()-.5)*4,6+Math.random()*3,r.z*.62+this.v.z*3+(Math.random()-.5)*4))):o>95&&(i.on=!1);continue}i.life+=e,this.v.copy(i.v).setY(0).normalize(),this.side.set(-this.v.z,0,this.v.x);let s=Math.min(17,Math.max(10,a*.85))+2*B(i.slot,3,2);i.v.addScaledVector(this.v,(s-Math.hypot(i.v.x,i.v.z))*1.4*e),i.v.addScaledVector(this.side,(Math.sin(t*1.6+i.phase)*2.2+2.6)*e);let l=this.data.sample(i.p.x,i.p.z).groundY+5.5+5*B(i.slot,9,3)+i.life*1.1;i.v.y+=((l-i.p.y)*1.1-i.v.y*1.2)*e,i.p.addScaledVector(i.v,e),i.beat=17-5*z(.5,3,i.life),i.spread=i.life<1.6?1.05:.25+.8*z(-.3,.35,Math.sin(t*5+i.phase)),i.life>9&&o>60&&(i.on=!1,this.nextFlock=Math.max(this.nextFlock,3))}let l=this.birds.filter(e=>e.kind===oi);if(this.guide>0)this.guide-=e,a<5&&(this.guide=Math.min(this.guide,.01));else if(a>7&&i>3&&o>.35&&(this.nextGuide-=e),this.nextGuide<0){this.guide=24+Math.random()*14,this.nextGuide=60+Math.random()*50,this.turn=Math.random()<.5?-1:1,this.v.copy(r).setY(0).normalize(),this.side.set(-this.v.z,0,this.v.x);for(let e of l)e.on=!0,e.life=0,e.p.copy(n).addScaledVector(this.v,-16-e.slot*1.8).addScaledVector(this.side,this.turn*(15+e.slot*2)),e.p.y=Math.max(e.p.y+5,this.data.sample(e.p.x,e.p.z).groundY+4),e.v.copy(r).multiplyScalar(1.15)}this.v.copy(r).setY(0),this.v.lengthSq()<1&&this.v.set(0,0,-1),this.v.normalize(),this.side.set(-this.v.z,0,this.v.x);for(let i of l){if(!i.on)continue;i.life+=e;let a=i.slot,o=a%2?1:-1,s=Math.floor((a+1)/2);if(this.guide>0){let c=n.x+this.v.x*(5.5-s*1.5+.7*Math.sin(t*.7+a*2))+this.side.x*(o*(2.6+s*1.5)+.6*Math.sin(t*.53+a*3)),l=n.z+this.v.z*(5.5-s*1.5+.7*Math.sin(t*.7+a*2))+this.side.z*(o*(2.6+s*1.5)+.6*Math.sin(t*.53+a*3)),u=Math.max(n.y+1.5+.5*Math.sin(t*.8+a*1.7)+s*.25,this.data.sample(i.p.x,i.p.z).groundY+1.6),d=2.2*z(0,3,i.life),f=2*Math.sqrt(d+.3);i.v.x+=((c-i.p.x)*d+(r.x-i.v.x)*f)*e,i.v.y+=((u-i.p.y)*d+(r.y-i.v.y)*f)*e,i.v.z+=((l-i.p.z)*d+(r.z-i.v.z)*f)*e}else i.v.addScaledVector(this.side,o*4*e),i.v.y+=(2.6-i.v.y)*.8*e,Math.hypot(i.v.x,i.v.z)<12&&i.v.addScaledVector(this.v,6*e),(i.p.distanceTo(n)>110||i.life>90)&&(i.on=!1);i.p.addScaledVector(i.v,e),i.beat=7.5,i.spread=.22+.62*z(-.5,.5,Math.sin(t*.9+a*1.1))+.25*z(.5,3,i.v.y)}for(let n of this.birds){if(n.kind!==si)continue;let r=n.slot,i=(.1+.05*B(r,2,6))*(r%2?1:-1),a=34+46*B(r,4,6),s=t*i*1.6+r*2.1,c=-20+190*B(r,5,6),l=-345-90*B(r,6,6),u=c+a*Math.cos(s)+14*Math.sin(s*.37+r),d=l+a*.8*Math.sin(s),f=11+22*B(r,7,6)+4*Math.sin(t*.23+r);e>0&&n.v.set((u-n.p.x)/e,(f-n.p.y)/e,(d-n.p.z)/e),n.p.set(u,f,d),n.beat=6,n.spread=.1+.6*z(.55,.9,Math.sin(t*.41+r*2.3)),n.on=o>.12}let u=0;for(let r of this.birds){if(!r.on||r.p.distanceToSquared(n)>176400)continue;r.phase+=r.beat*e;let i=r.kind===ai?.58:r.kind===oi?.62:.92,a=Math.hypot(r.v.x,r.v.z),o=r.kind===si?r.slot%2?-.42:.42:r.kind===oi?.16*Math.sin(t*.6+r.slot):.2;this.birdA.setXYZW(u,r.p.x,r.p.y,r.p.z,i),this.birdB.setXYZW(u,Math.atan2(-r.v.x,-r.v.z),r.sit?.25:Math.atan2(r.v.y,a+2)*.8,r.sit?9:.16+r.spread*Math.sin(r.phase),o),this.birdC.setXYZ(u,r.tint.r,r.tint.g,r.tint.b),u++}this.birdMesh.geometry.instanceCount=u,this.birdMesh.visible=u>0,this.birdA.needsUpdate=this.birdB.needsUpdate=this.birdC.needsUpdate=!0}run(e,t,n,r,i,a,o,s){let c=0;for(let l of this.hares){let u=Math.hypot(l.p.x-n.x,l.p.z-n.z);if(l.on&&(u>75||l.hide>=1)&&(l.on=!1),!l.on){if(a>14||s<.2||Math.random()>e*.7)continue;let t=o>2?Math.atan2(r.z,r.x)+(Math.random()-.5)*1.1:Math.random()*6.283,i=o>2?34+Math.random()*20:17+Math.random()*16,c=n.x+Math.cos(t)*i,u=n.z+Math.sin(t)*i,d=this.meadow(c,u);if(d===null)continue;l.on=!0,l.p.set(c,d,u),l.yaw=Math.random()*6.283,l.run=l.hide=l.hop=0,l.seed+=3.7}let d=0,f=.12*Math.max(0,Math.sin(t*1.9+l.seed))**8,p=1+.012*Math.sin(t*3.1+l.seed),m=0;if(l.run===0&&u<7+o*.5&&a<9&&(l.run=.001),l.run>0){l.run+=e;let t=Math.atan2(-(l.p.x-n.x),-(l.p.z-n.z))+.75*Math.sin(l.run*3.3+l.seed);l.yaw+=Math.atan2(Math.sin(t-l.yaw),Math.cos(t-l.yaw))*Math.min(1,e*9),l.hop=(l.hop+e*3.4)%1;let r=Math.sin(Math.PI*l.hop),i=7.5*z(0,.4,l.run)*(.55+.75*r);l.p.x-=Math.sin(l.yaw)*i*e,l.p.z-=Math.cos(l.yaw)*i*e,m=r*.24,d=Math.cos(Math.PI*l.hop)*.42,p=1+.24*r,f=.95,l.run>3.2&&(l.hide=Math.min(1,l.hide+e*1.6))}else{let n=(t*.21+l.seed)%1;if(n<.07){let t=n/.07;m=Math.sin(Math.PI*t)*.07,l.p.x-=Math.sin(l.yaw)*e*.9,l.p.z-=Math.cos(l.yaw)*e*.9,d=.18*Math.cos(Math.PI*t)}l.yaw+=.25*e*Math.sin(t*.3+l.seed)}let h=this.data.sample(l.p.x,l.p.z);h.waterY===null?(l.p.y=h.groundY,l.p.distanceToSquared(i)>6400||(this.hareA.setXYZW(c,l.p.x,l.p.y+m-l.hide*.25,l.p.z,1.15*(1-.6*l.hide)),this.hareB.setXYZW(c,l.yaw,d,f,p),c++)):l.on=!1}this.hareMesh.geometry.instanceCount=c,this.hareMesh.visible=c>0,this.hareA.needsUpdate=this.hareB.needsUpdate=!0}swim(e,t,n,r){if(this.fishMesh.visible=!1,n>45||t.z>-200||r<.1)return;let i=!1;this.shoals.forEach((n,r)=>{if(n.far=Math.hypot(n.c.x-t.x,n.c.y-t.z),n.far>85){for(let e=0;e<4;e++){let e=Math.random()*6.283,i=18+Math.random()*45,a=t.x+Math.cos(e)*i,o=t.z+Math.sin(e)*i,s=this.data.sample(a,o);if(s.waterY===0&&s.groundY<-.55&&s.groundY>-4){n.c.set(a,o);for(let e of this.fish)e.shoal===r&&e.p.set(a+(Math.random()-.5)*6,o+(Math.random()-.5)*6);break}}return}i=!0,n.a+=(Math.sin(t.x*.05+r+n.c.y*.07)*.5+.2)*e;let a=n.c.x+Math.cos(n.a)*1.3*e,o=n.c.y+Math.sin(n.a)*1.3*e,s=this.data.sample(a+Math.cos(n.a)*5,o+Math.sin(n.a)*5);s.waterY===0&&s.groundY<-.5&&s.groundY>-5?n.c.set(a,o):n.a+=2.4*e}),i&&(this.fish.forEach((r,i)=>{let a=this.shoals[r.shoal],o=r.phase*3+a.a*.6,s=a.c.x+Math.cos(o)*(.8+2.4*B(i,1,3))-r.p.x,c=a.c.y+Math.sin(o*1.3)*(.8+2.4*B(i,2,3))-r.p.y,l=s*1.1+Math.cos(a.a)*1.2,u=c*1.1+Math.sin(a.a)*1.2,d=r.p.x-t.x,f=r.p.y-t.z,p=Math.hypot(d,f),m=z(9,2,p)*z(7,1,n);l+=d/(p+.1)*46*m,u+=f/(p+.1)*46*m,r.v.x+=(l-r.v.x*1.6)*e,r.v.y+=(u-r.v.y*1.6)*e,r.p.x+=r.v.x*e,r.p.y+=r.v.y*e,this.fishA.setXYZW(i,r.p.x,r.p.y,Math.atan2(r.v.y,r.v.x),r.phase+i)}),this.fishA.needsUpdate=!0,this.fishMesh.visible=!0)}shine(e,t,n){if(this.glowMesh.visible=t<.6,!this.glowMesh.visible)return;let r=[110,170,240][n];for(let t=0;t<r;t++){let n=this.glow[t],r=B(t,11,2)*2*32,i=B(t,12,2)*2*32,a=Math.floor((e.x+32-r)/64)*2*32+r,o=Math.floor((e.z+32-i)/64)*2*32+i;if(a===n.x&&o===n.z)continue;n.x=a,n.z=o;let s=this.meadow(a,o);n.y=s===null?-500:s+.5+1.7*n.k*n.k,this.glowA.setXYZW(t,a,n.y,o,n.k),this.glowA.needsUpdate=!0}this.glowMesh.geometry.instanceCount=r}},ta=class{constructor(e,t){P(this,`u`,void 0),P(this,`group`,new S),P(this,`local`,0),P(this,`curtain`,void 0),P(this,`rain`,void 0),this.u=e;let n=new s({uniforms:e,transparent:!0,depthWrite:!1,side:2,vertexShader:`
 varying vec2 st;
 void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec2 st;
 uniform sampler2D grain;
 uniform float clockT,day,storm;
 void main(){
 float t=texture2D(grain,vec2(st.x*.84,st.y*.04+clockT*.004)).b;
 float edge=smoothstep(.0,.23,st.x)*(1.-smoothstep(.77,1.,st.x));
 gl_FragColor=vec4(vec3(.28,.39,.52)*mix(.05,1.,day),edge*storm*(.32+.5*t)*(1.-smoothstep(.55,1.,st.y)));
 `+Z});n.forceSinglePass=!0,this.curtain=new f(new c(426,332),n),this.curtain.position.set(300,166,308);let i=new C,a=new N(new Float32Array(3072),3);for(let e=0;e<512;e++){let n=B(e,2,t)*34-17,r=B(e,3,t)*34-17,i=B(e,1,t)*24-12;a.setXYZ(e*2,n,i,r),a.setXYZ(e*2+1,n-.034,i+.37,r)}i.setAttribute(`position`,a),this.rain=new m(i,new r({transparent:!0,depthWrite:!1,color:0xc4e5ff})),this.rain.frustumCulled=!1,this.group.add(this.curtain,this.rain)}update(e,t,n,r){let i=e%200,a=this.u.storm.value=z(30,58,i)*(1-z(90,117,i)),o=this.curtain.position;o.x=303+(i-77)*2.4,this.curtain.rotation.y=Math.atan2(n.x-o.x,n.z-o.z);let s=(1-z(89,194,Math.hypot(o.x-n.x,o.z-n.z)))*(1-z(198,313,n.y));if(this.local=s*a,this.curtain.visible=a>.003&&s<.96,this.rain.visible=s*a>.003,this.u.rainbow.value=s*z(95,118,i)*(1-z(123,153,i)),this.u.cloudFog.value=Math.max(this.u.cloudFog.value,.52*s*a),!this.rain.visible)return;this.rain.position.copy(n),this.rain.material.opacity=.44*a*s*this.u.day.value;let c=[120,256,512][r],l=this.rain.geometry.attributes.position;this.rain.geometry.setDrawRange(0,c*2);for(let e=0;e<c;e++){let n=(l.getY(2*e)+36-t*18)%24-12;l.setY(e*2,n),l.setY(e*2+1,n+.37)}l.needsUpdate=!0}},na=class{constructor(e,t){P(this,`u`,void 0),P(this,`group`,new S),P(this,`banks`,[]),P(this,`wings`,void 0),P(this,`swarm`,[]),P(this,`transform`,new a),this.u=t;let n=new c(1,1),r=new s({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`varying vec2 st;varying float d;
  void main(){
  // One of four clouds, some of them turned about.
  float k=floor(mod(modelMatrix[3].z*.0713,4.)),f=step(.5,fract(modelMatrix[3].z*.0317));
  st=(vec2(mod(k,2.),floor(k*.5))+vec2(mix(uv.x,1.-uv.x,f),uv.y))*.5;
  vec4 org=modelViewMatrix*vec4(0.,0.,0.,1.);
  d=length(org.xyz);
  org.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
  gl_Position=projectionMatrix*org;
  }`,fragmentShader:`uniform sampler2D vapor;uniform float day;uniform float low;
  varying vec2 st;varying float d;
  void main(){
  vec4 c=texture2D(vapor,st);
  gl_FragColor=vec4(c.rgb*c.rgb*4.7*mix(vec3(.021,.04,.081),mix(vec3(1.),vec3(1.12,.70,.55),low),day),c.a*smoothstep(26.,110.,d)*(1.-smoothstep(1090.,1740.,d)));
  `+Z});for(let t=0;t<24;t++){let i=new f(n,r),a=250+B(t,12,e.seed)*230;i.scale.set(a,a*(.46+B(t,11,e.seed)*.09),1),i.position.set(t===0?-40:Math.sign(t%2-.5)*(397+B(t,4,e.seed)*770),t===0?232:283+B(t,7,e.seed)*245,t===0?-660:B(t,9,e.seed)*1554-910),i.userData.home=i.position.x,this.banks.push(i),this.group.add(i)}for(let t=0;t<38;t++){let n=(B(t,3,e.seed)-.5)*22,r=35-B(t,2,e.seed)*157;this.swarm.push({p:new M(n,e.sample(n,r).groundY+.97,r),alarm:0})}this.wings=new i(new A(1,6),new p({color:0xffbe55,side:2}),this.swarm.length*2),this.wings.frustumCulled=!1,this.group.add(this.wings)}update(e,t,n,r,i){let a=0;this.banks.forEach((t,r)=>{if(t.position.x=t.userData.home+Math.sin(e*.016+r)*127,t.visible=r<[7,14,24][i],!t.visible)return;let o=t.position,s=Math.hypot((n.x-o.x)/(t.scale.x*.37),(n.y-o.y)/(t.scale.y*.41),(n.z-o.z)/96);a=Math.max(a,.94*(1-z(.11,1.09,s)))}),this.u.cloudFog.value=a;let o=0,s=this.transform;this.swarm.forEach((i,a)=>{if(i.alarm=i.p.distanceToSquared(r)<8?1:Math.max(0,i.alarm-t*.39),i.p.distanceToSquared(n)>1089||this.u.day.value<.3)return;let c=e*2+a,l=Math.sin(31*e+a)*1.02;for(let e of[-1,1])s.position.copy(i.p),s.position.x+=Math.sin(c)*.55+Math.sign(i.p.x)*i.alarm*2+e*.046*Math.cos(l),s.position.y+=Math.cos(c*1.26)*.23+i.alarm*1.56,s.position.z+=Math.sin(c*.55),s.rotation.set(1,c*.27,e*l),s.scale.set(.051,.032,1),s.updateMatrix(),this.wings.setMatrixAt(o++,s.matrix)}),this.wings.count=o,this.wings.instanceMatrix.needsUpdate=!0}};function ra(e,t){let n=new S,r=new f(new ee(2,2,2),new s({uniforms:t,vertexShader:it,fragmentShader:at,depthWrite:!1,side:1}));r.frustumCulled=!1,r.renderOrder=5,n.add(r);let i=new s({uniforms:t,vertexShader:ot,fragmentShader:st}),a=new s({uniforms:t,vertexShader:ct,fragmentShader:lt}),o=e.height,c=e.water;for(let t=0;t<G-1;t+=64)for(let r=0;r<G-1;r+=64){let s=Math.min(64,G-1-r),l=Math.min(64,G-1-t),u=(s+1)*(l+1),d=new Float32Array(u*3),p=new Float32Array(u*3),m=new Float32Array(u*3),h=new Float32Array(u*3),g=new Float32Array(u),_=[],v=[];for(let n=t;n<=t+l;n++)for(let i=r;i<=r+s;i++){let a=i+n*G,u=i-r+(n-t)*(s+1);if(d[3*u]=h[3*u]=W[i],d[3*u+1]=o[a],h[3*u+1]=c[a],d[3*u+2]=h[3*u+2]=W[n]-64,p[u*3]=e.bloom[a],p[u*3+1]=e.hue[a],p[u*3+2]=c[a],g[u]=c[a]-o[a],m[u*3]=(o[a-1]-o[a+1])/(W[i+1]-W[i-1])||0,m[u*3+1]=1,m[u*3+2]=(o[a-G]-o[a+G])/(W[n+1]-W[n-1])||0,i===r+s||n===t+l)continue;let f=a+1,y=a+G,b=y+1,x=u+1,S=u+s+1;(o[a]>=c[a]||o[f]>=c[f]||o[y]>=c[y]||o[b]>=c[b])&&_.push(u,S,x,x,S,S+1),(o[a]<c[a]||o[f]<c[f]||o[y]<c[y]||o[b]<c[b])&&v.push(u,S,x,x,S,S+1)}if(_.length){let e=new C;e.setAttribute(`position`,new N(d,3)),e.setAttribute(`normal`,new N(m,3)),e.setAttribute(`field`,new N(p,3)),e.setIndex(_),n.add(new f(e,i))}if(v.length){let e=new C;e.setAttribute(`position`,new N(h,3)),e.setAttribute(`depth`,new N(g,1)),e.setIndex(v);let t=new f(e,a);t.renderOrder=1,n.add(t)}}return n}function ia(n){let r=n.height,i=document.createElement(`canvas`);i.width=r*2,i.height=r;let a=i.getContext(`2d`,{willReadFrequently:!0});a.drawImage(n,0,0);let o=a.getImageData(0,0,r*2,r).data,s=new Uint8Array(r*r*2);for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=(e*r+t)*2,i=(e*r*2+t)*4;s[n]=o[i],s[n+1]=o[i+r*4]}let c=new w(s,r,r,h);return c.wrapS=c.wrapT=t,c.magFilter=k,c.minFilter=e,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}function aa(e){let t=document.createElement(`canvas`);t.width=512,t.height=256;let n=t.getContext(`2d`);n.drawImage(e,-160,0,512,256),n.drawImage(e,352,0,512,256);let r=n.getImageData(0,0,512,256).data,i=new Uint16Array(r.length),a=[.09,.15,.13];for(let e=0;e<256;e++){let t=Math.max(0,1-(e+.5)/128),n=(Math.sqrt(.3025+1.8*t)-.55)/.9,o=Math.min(255,Math.floor((1-n)*256)),s=Math.min(1,Math.max(0,(e-127)/26));for(let t=0;t<512;t++)for(let n=0;n<4;n++){let c=4*(r[(o*512+t)*4+n]/255)**2;i[(e*512+t)*4+n]=T.toHalfFloat(n===3?1:c+(a[n]-c)*Math.sqrt(s))}}let o=new w(i,512,256,d,re);return o.flipY=!0,o.mapping=303,o.magFilter=o.minFilter=k,o.needsUpdate=!0,o}function oa(e){let t=document.createElement(`canvas`);t.width=64,t.height=128;let n=t.getContext(`2d`);n.drawImage(e,0,0,64,128);let r=n.getImageData(0,125,64,2).data,i=[0,0,0];for(let e=0;e<r.length;e++)e%4<3&&(i[e%4]+=4*(r[e]/255)**2/(r.length/4));return new F(i[0],i[1],i[2])}var sa=Math.PI*2,{sin:ca,cos:la}=Math,ua=class{constructor(e,t,n){P(this,`trees`,[]);let r=new Uint8Array(2097152),i=(e,t,n,i)=>{let a=1023.5+e*3,o=511.5+(t+350)*3;if(n*=3,!(a-n<1||a+n>=2047||o-n<1||o+n>=1023))for(let e=Math.floor(a-n);e<=a+n;e++)for(let t=Math.floor(o-n);t<=o+n;t++){let s=t*2048+e;r[s]=Math.max(r[s],Math.round(i*Math.min(1,1.65*(1-((e-a)**2+(t-o)**2)/(n*n)))))}},a=(e,t,r,a)=>{n(`bush`,e,t-a*.03,r,a*.86),i(e,r,a*.53,214),i(e+a*.26,r+a*.29,a*.52,227)},o=(t,n)=>B(t,n,e.seed),s=(t,n,r)=>{let i=e.sample(t,n).groundY;if(i<.68||i>6.1||Math.abs(t)<10||this.trees.some(e=>(e.x-t)**2+(e.z-n)**2<10))return;let a=.65+o(r,131)*.71;this.trees.push({x:t,y:i,z:n,scale:a,angle:o(r,278)*sa})};for(let t=-21;t<=21;t++){if(t===0||o(t,10)<.25&&Math.abs(t)>1)continue;let n=t*18+o(t,43)*9-4,r=-194,i=1.25+o(t,26)*1.45;for(;r>-515&&e.sample(n,r).groundY>i;)--r;for(let e=0;e<4;e++)s(n+(o(t,e+6)-.5)*17,r+(o(t,e+50)-.39)*19,t*17+e);for(let i=0;i<12;i++){let s=n+(o(t,i+81)-.5)*24,c=r+o(t,i+104)*20,l=e.sample(s,c).groundY;l>1.86&&l<5.4&&Math.abs(s)>11&&a(s,l,c,1.05+o(t,i+321)*3.6)}}for(let[t,n,r,i,,c]of oe)for(let l=0;l<r*1.94;l++){let u=o(l,t)*1.58-.79,d=t+u*r,f=n+i*((o(l,n)-.5)*.95-c*u-.63*u*u),p=e.sample(d,f).groundY;p<1.16||(l%6==0?s(d,f,l+t):a(d,p,f,1.4+o(l,t+123)*3.2))}for(let e of this.trees)n(`palm`,e.x,e.y,e.z,e.scale*11.4,e.angle);for(let{x:e,z:t,scale:n,angle:r}of this.trees){i(e,t,.71*n,226);let a=2.4*la(r),o=-2.4*ca(r);for(let r=0;r<44;r++){let s=r/44;i(e+(a*s*s+6.3*s)*n,t+(o*s*s+6.9*s)*n,.38*n,202)}let s=e+(a+6.3)*n,c=t+(o+6.9)*n;for(let e=0;e<13;e++){let t=e*2.4,r=e/13;for(let a=0;a<=19;a++){let o=a/19,l=o*(4.42-r**3*2.8+.47*ca(e*8)),u=o*(2.5+r*4.3)-o*o*(5.1-r*1.07);i(s+n*(l*la(t)+.7*u),c+n*(l*ca(t)+.76*u),n*(.23+.44*ca(o*Math.PI)),219)}}}let c=new w(r,2048,1024,ie);c.magFilter=c.minFilter=k,c.needsUpdate=!0,t.palmShadow={value:c}}},da=class{constructor(e,t,n){P(this,`uniforms`,void 0),P(this,`group`,new S),P(this,`trees`,void 0),this.uniforms=t,this.trees=new tr(t);let r=e.seed,i=new Uint8Array(4194304);for(let t=0;t<15e3;t++){let n=(B(t,2,r)-.5)*1750,a=B(t,1,r)*1090-380,o=K(n,a),s=q(e.height,o),c=V(n/115,a/115,r+21)*.7+V(n/29,a/29,r+11)*.3;if(s<9||s>230||s<q(e.water,o)||q(e.slope,o)<.82||Math.abs(n)<54&&a<150||c<.56)continue;let l=B(t,3,r),u=V(n/74,a/74,r+31),d=s+(B(t,7,r)-.5)*46>108,f=d?B(t,8,r)<.6?`fir`:`spruce`:u>.6?`birch`:B(t,8,r)<.62?`oak`:`elm`,p=d?6.5+l*9.5:5.5+l*7.5,m=1024+n,h=1024+a,g=p*(d?.3:.46);for(let e=Math.floor(h-g);e<=h+g;e++)for(let t=Math.floor(m-g);t<=m+g;t++){let n=Math.max(0,1-((e-h)**2+(t-m)**2)/(g*g));i[e*2048+t]=Math.max(i[e*2048+t],Math.round(255*n**.7))}this.trees.add(f,n,s,a,p,B(t,5,r)*6.283,B(t,6,r))}let a=new w(i,2048,2048,ie);a.minFilter=a.magFilter=k,a.needsUpdate=!0,t.canopy={value:a},new ua(e,t,(e,t,n,i,a,o)=>{let s=B(Math.floor(t*5),Math.floor(i*5),r);this.trees.add(e,t,n,i,a,o??s*6.283,s)}),this.trees.build(n),this.group.add(this.trees.group)}update(e,t){this.trees.update(e,t)}dispose(){this.uniforms.canopy.value.dispose(),this.uniforms.palmShadow.value.dispose()}},eo=Q+`
varying vec2 v;
void main(){
 vec4 n=texture2D(grain,P.xz*.064+clockT*.012);
 float r=abs(v.x+.55*(n.b-.5));
 float edge=1.-smoothstep(.68,1.,r);
 float crest=smoothstep(.23,.68,r);
 float alpha=(.43+crest*.76+1.84*(n.a-.46))*edge*(1.-v.y*v.y)*smoothstep(.0,.065,v.y+.009);
 gl_FragColor=vec4(mist(vec3(.96,1.31,1.48)*mix(.09,1.,day),P),max(0.,alpha));
`+Z,to=96,no=150,ro=[[.93,.4,.54],[.94,.9,.82],[.52,.37,.84],[.95,.63,.14]],io=class{constructor(e,t){P(this,`terrain`,void 0),P(this,`uniforms`,void 0),P(this,`group`,new S),P(this,`trace`,[]),P(this,`age`,0),P(this,`prev`,new M),P(this,`spray`,Array.from({length:72},()=>({p:new M,v:new M,ttl:0}))),P(this,`cursor`,0),P(this,`carry`,0),P(this,`trail`,void 0),P(this,`bits`,void 0),P(this,`mat`,new a),P(this,`petals`,void 0),P(this,`loose`,Array.from({length:no},()=>({p:new M,v:new M,c:new F,ttl:0,max:1,size:.05,a:0,b:0,spin:1}))),P(this,`due`,0),P(this,`nextPetal`,0),P(this,`tone`,new F),this.terrain=e,this.uniforms=t;let n=new C,r=[];n.setAttribute(`position`,new N(new Float32Array(576),3)),n.setAttribute(`uv`,new N(new Float32Array(384),2));for(let e=2;e<192;e+=2)r.push(e-2,e-1,e,e,e-1,e+1);n.setIndex(r),n.setDrawRange(0,0),this.trail=new f(n,new s({uniforms:t,transparent:!0,depthWrite:!1,side:2,fragmentShader:eo,vertexShader:`
 varying vec3 P;varying vec2 v;
 void main(){P=position;v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
 `})),this.trail.frustumCulled=!1,this.trail.material.forceSinglePass=!0,this.bits=new i(new A(1,5),new p({side:2}),72),this.bits.frustumCulled=!1,this.bits.count=0,this.group.add(this.trail,this.bits);let o=new C,c=[],l=[],u=[];for(let e=0;e<=4;e++){let t=e/4,n=.52*Math.sin(Math.min(1,t*.86+.1)*Math.PI)**.8;for(let e of[-1,0,1]){let n=(.62+.42*t)*(e?1:.88);u.push(n,n*(.9+.1*t),n)}for(let r of[-1,0,1])c.push(r*n,(r?.2*n:0)+.34*(t-.4)**2,t-.5-(e===4&&!r?.09:0));if(e<4)for(let t of[0,1]){let n=e*3+t;l.push(n,n+3,n+1,n+1,n+3,n+4)}}o.setAttribute(`position`,new D(c,3)),o.setIndex(l),o.setAttribute(`color`,new D(u,3)),this.petals=new i(o,new p({side:2,vertexColors:!0}),no),this.petals.frustumCulled=!1,this.petals.count=0,this.petals.setColorAt(0,this.tone.setRGB(1,1,1)),this.group.add(this.petals)}update(e,t,n){this.age+=e;let{groundY:r,waterY:i}=this.terrain.sample(t.x,t.z),a=t.y-(i??r),o=i!==null,s=Math.hypot(n.x,n.z),c=R(s/12)*R((1.45-a)/.85),l=a>-.32&&c>.04,u=this.trace;for(u.length&&t.distanceTo(this.prev)>Math.max(8,e*110)&&(u.length=0),this.prev.copy(t);u.length&&this.age-u[u.length-1].time>1.72;)u.pop();l&&o&&(!u.length||this.age-u[0].time>.018)&&(u.length&&this.age-u[0].time>.14&&(u.length=0),u.unshift({pos:new M(t.x,i+.045,t.z),time:this.age,dx:-n.z/s,dz:n.x/s}),u.length>to&&u.pop());let d=this.trail.geometry;if(u.forEach(({pos:e,time:t,dx:n,dz:r},i)=>{let a=(this.age-t)/1.72;for(let t=0;t<2;t++){let o=2*t-1,s=(.54+6.4*a)*o;d.attributes.position.setXYZ(i*2+t,e.x+n*s,e.y,e.z+r*s),d.attributes.uv.setXY(i*2+t,o,a)}}),d.attributes.uv.needsUpdate=d.attributes.position.needsUpdate=!0,d.setDrawRange(0,6*Math.max(0,u.length-1)),l&&o)for(this.carry+=c*e*102;this.carry>=1;){this.carry--;let e=this.spray[this.cursor++%72],a=(Math.random()-.5)*2;e.ttl=.57,e.p.set(t.x+a*.42,(i??r)+.08,t.z+Math.random()*.44),e.v.set(-n.z/s*a*4,.9+Math.random()*3.1,n.x/s*a*4)}let f=0;for(let t of this.spray)if((t.ttl-=e)>0){t.v.y-=e*10,t.p.addScaledVector(t.v,e);let n=this.mat;n.position.copy(t.p),n.rotation.set(t.ttl*8,t.ttl*14,this.age*3);let r=Math.min(1,t.ttl*5)*.108;n.scale.set(r,r*.53,r),n.updateMatrix(),this.bits.setMatrixAt(f,n.matrix),this.bits.setColorAt(f++,new F(0xe7ffff).multiplyScalar(this.uniforms.day.value+.25))}this.bits.count=f,this.bits.instanceMatrix.needsUpdate=!0,this.bits.instanceColor&&(this.bits.instanceColor.needsUpdate=!0),this.scatter(e,t,n,a,o,r)}scatter(e,t,n,r,i,a){let o=Math.hypot(n.x,n.z),s=i?0:R(o/9)*R((4.2-r)/3);if(s>.03){let r=K(t.x,t.z),i=R(q(this.terrain.bloom,r)*1.6);this.due+=e*s*i*(18+2.6*Math.min(o,34));let c=q(this.terrain.hue,r),l=n.x/o,u=n.z/o;for(;this.due>=1;){this.due--;let r=this.loose[this.nextPetal++%no],i=Math.random()<.5?-1:1,d=i*(.25+1.5*Math.random()),f=c+(Math.random()-.5)*.36,p=Math.random()*o*e;r.c.setRGB(...ro[f<.18?2:f<.52?0:f<.826?1:3]).multiplyScalar((.9+.35*Math.random())*(.08+.92*this.uniforms.day.value)),r.p.set(t.x-l*p-u*d,a+.42+.35*Math.random(),t.z-u*p+l*d),r.v.set(n.x*(.18+.3*Math.random())-u*i*(1+2.2*Math.random()),1.7+2.6*Math.random()*(.5+s),n.z*(.18+.3*Math.random())+l*i*(1+2.2*Math.random())),r.max=r.ttl=2.1+2*Math.random(),r.size=.042+.034*Math.random(),r.a=Math.random()*6.3,r.b=Math.random()*6.3,r.spin=(Math.random()<.5?-1:1)*(3+4*Math.random())}}let c=0,l=Math.exp(-e*1.9),u=this.mat;for(let t of this.loose)t.ttl<=0||(t.ttl-=e,t.a+=t.spin*e,t.b+=2.7*e,t.v.multiplyScalar(l),t.v.y-=1.5*e,t.v.x+=(Math.sin(t.b*1.9)*2.4+.9)*e,t.v.z+=Math.cos(t.b*1.5)*2.2*e,t.p.addScaledVector(t.v,e),t.ttl<=0||(u.position.copy(t.p),u.rotation.set(t.a,t.b,Math.sin(t.b)*1.2),u.scale.setScalar(t.size*Math.min(1,t.ttl*2.2,(t.max-t.ttl)*9+.2)),u.updateMatrix(),this.petals.setMatrixAt(c,u.matrix),this.petals.setColorAt(c++,t.c)));this.petals.count=c,c&&(this.petals.instanceMatrix.needsUpdate=!0,this.petals.instanceColor.needsUpdate=!0)}},ao={low:0,balanced:1,high:2};async function oo(e){let{scene:n,seed:r=42,assetBase:a=`/world/`,onProgress:o}=e,s=0;o(0,16);let c=new b,l=fetch(a+`trees.json`).then(async e=>{if(!e.ok)throw Error(`trees.json ${e.status}`);return Uint8Array.from(atob((await e.json()).base64),e=>e.charCodeAt(0)).buffer});l.catch(()=>{});let u=await Promise.allSettled([`azure.webp`,`noise.png`,`blossom.webp`,`vapor.webp`,`turf.webp`,`rock.webp`,`dots.webp`,`leaves.webp`,`crowns.webp`,`crowns_n.webp`,`above.webp`,`above_n.webp`,`bark.webp`].map(async e=>{let t=await c.loadAsync(a+e);return o(++s,16),t})),d=await l;o(++s,16);let p=u.find(e=>e.status===`rejected`);if(p){for(let e of u)e.status===`fulfilled`&&e.value.dispose();throw p.reason}let[h,_,v,x,S,C,w,T,E,D,O,k,A]=u.map(e=>e.value);h.wrapS=t;let j=ia(w.image);w.dispose();for(let e of[_,S,C,A])e.wrapS=e.wrapT=t;for(let e of[S,C,A])e.anisotropy=4;for(let e of[v,S,T,E,O])e.colorSpace=y;let ee=aa(h.image),N=new ce(r);o(++s,16);let P=new M(0,N.sample(0,40).groundY,40),I=new te(0xfff1d5,2.1),re=new g(0xd9efff,0xa5aa6e,1.12),L={storm:{value:0},rainbow:{value:0},vapor:{value:x},skyMap:{value:h},grain:{value:_},flora:{value:v},turf:{value:S},rock:{value:C},dots:{value:j},leaves:{value:T},crowns:{value:E},crownsN:{value:D},aboveC:{value:O},aboveN:{value:k},bark:{value:A},haze:{value:oa(h.image)},clockT:{value:0},cloudFog:{value:0},level:{value:ao[e.quality]},day:{value:1},dew:{value:0},solar:{value:new F},low:{value:0},sun:{value:new M}},ie=new tt(L),R=ra(N,L);R.name=`Wilds`;let B=new da(N,L,d),V=new io(N,L),H=new ii(N,L),ae=new na(N,L),oe=new ta(L,r),U=new en(N,L),W=new ea(N,L);R.add(H.group,U.group,W.group,oe.group,ae.group,B.group,V.group,I,re);let G={env:n.environment,fog:n.fog},se=new ne(0xb4daf5,.0012);n.fog=se,n.environment=ee,n.add(R);let K=!1,q=0;function J(e){let t=e*Math.PI/600,n=.66*Math.cos(t),r=z(-.2,.32,n);L.day.value=r;let i=(e%1200+1200)%1200;L.dew.value=z(845,925,i)*z(1085,1e3,i);let a=L.solar.value.setRGB(1,.44+.5*z(0,.46,n),.2+.63*z(0,.46,n)).multiplyScalar(z(-.14,.21,n));L.low.value=(1-z(.05,.46,n))*z(-.22,-.02,n),L.sun.value.set(-.51*Math.cos(t)+.84*Math.sin(t),n,-.56).normalize(),n<-.15&&(L.sun.value.set(-L.sun.value.x,-L.sun.value.y,L.sun.value.z),a.setRGB(.235,.325,.48).multiplyScalar(z(.16,.4,-n))),I.position.copy(L.sun.value).multiplyScalar(450),I.color.copy(a),re.intensity=.08+r*1.02,se.color.setRGB(.47,.72,.98).multiplyScalar(.055+.945*r)}return J(0),o(++s,16),{spawn:P,sample:(e,t)=>N.sample(e,t),update({dt:e,time:t,clock:n=t,feet:r,velocity:i,camera:a,quality:o}){if(K)return;let s=ao[o];L.level.value=s,L.clockT.value=t,J(n),ae.update(t,Math.min(.1,Math.max(0,e)),a.position,r,s),oe.update(t,Math.min(.1,Math.max(0,e)),a.position,s),B.update(a.position,s);let c=Math.min(.1,Math.max(0,e)),l=N.sample(r.x,r.z);ie.update(c,r,i,r.y-(l.waterY??l.groundY),l.waterY!==null),V.update(c,r,i),U.update(a.position),H.update(a,s),W.update(c,t,r,i,a.position,s),q=U.near(r)},ambience:()=>({flutter:W.flutter,stream:q,rain:oe.local*(1-L.cloudFog.value*.2)}),dispose(){if(K)return;K=!0,n.remove(R),n.environment===ee&&(n.environment=G.env),n.fog===se&&(n.fog=G.fog),B.dispose(),H.dispose(),ie.dispose();let e=new Set;R.traverse(t=>{(t instanceof f||t instanceof m)&&(t.geometry.dispose(),t instanceof i&&t.dispose(),e.add(t.material))});for(let t of e)t.dispose();for(let e of[h,_,v,x,S,C,j,T,E,D,O,k,A,ee])e.dispose();R.clear()}}}export{oo as createWorld};