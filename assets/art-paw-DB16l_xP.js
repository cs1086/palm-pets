import{Ar as ee,Cn as p,Gn as v,Gr as e,Jr as i,Kr as a,Mr as o,Pa as s,Pr as c,Si as l,Vr as u,Xn as d,Xt as f,Yt as t,Zn as m,Zt as h,_i as g,an as _,cn as n,cr as y,do as b,en as x,go as S,ho as C,kr as w,mo as T,po as E,ri as D,rr as r,uo as O,xi as k,yi as A}from"./index-CVPa8v1w.js";import{a as j}from"./duel-Bg6scU5d.js";import{t as M}from"./sim-CKqUGHdp.js";import{G,I,J as F,K as te,N as ne,P,R as re,U as ie,V as ae,W,Y as oe,a as R,d as z,i as B,j as se,m as ce,o as V,r as H,u as U,w as le,y as ue}from"./arts-FhQL5D80.js";import{n as de,r as L,t as et}from"./room-BjNTMR-E.js";function N(e,t,n,r,i,a,o=0,s=0){let[c,l,u,d]=[Math.sin(o),Math.cos(o),Math.sin(s),Math.cos(s)],f=Math.min(r,i,a);return(o,s,p)=>{let m=o-e,h=s-t,g=p-n,_=(m*l-g*c)/r,v=m*c+g*l,y=(h*d-v*u)/i,b=(v*d+h*u)/a,x=Math.sqrt(_*_+y*y+b*b),S=Math.sqrt(_*_/(r*r)+y*y/(i*i)+b*b/(a*a));return S<1e-6?-f:x*(x-1)/S}}function tt(e,t,n,r,i,a,o,s){let[c,l,u]=[i-e,a-t,o-n],d=1/(c*c+l*l+u*u);return(i,a,o)=>{let f=i-e,p=a-t,m=o-n,h=Math.min(1,Math.max(0,(f*c+p*l+m*u)*d)),g=f-c*h,_=p-l*h,v=m-u*h;return Math.sqrt(g*g+_*_+v*v)-(r+(s-r)*h)}}var K=(e,t,n)=>{let r=Math.max(0,n-Math.abs(e-t))/n;return Math.min(e,t)-r*r*n*.25},q=[[-.0865,.036,-.4,.97],[-.0345,.0865,-.11,1.03],[.0355,.088,.1,1.04],[.0875,.034,.38,.96]],J=q.map(([e,t,n])=>[e*.76-Math.sin(n)*.012,.05,t-Math.cos(n)*.045]),Y=[0,.088,-.045],X=(()=>{let[e,t]=[.86,-.3],n=Math.hypot(e,t);return[0,e/n,t/n]})(),Z=q.map(([e,t,n,r])=>{let[i,a]=[Math.sin(n),Math.cos(n)],o=N(e+i*.006,.0435,t+a*.004,.0392*r,.0365*r,.0465*r,n,.12),s=tt(e-i*.01,.056,t-a*.012,.0365*r,e*.7,.092,t-.056,.042);return(e,t,n)=>K(o(e,t,n),s(e,t,n),.024)}),nt=N(0,.062,-.012,.104,.049,.066),rt=N(0,.07,.012,.105,.046,.07,0,-.42),it=tt(0,.09,-.022,.081,0,.19,-.066,.079),at=tt(0,.19,-.066,.079,0,.98,-.34,.112),ot=q.map(([e,t,n,r])=>N(e,.0185,t,.0232*r,.0185,.0312*r,n,.03)),st=[N(0,.021,-.002,.0475,.021,.0345),N(-.0385,.0215,-.0335,.0258,.0205,.0262,.32),N(0,.0215,-.0395,.0272,.0213,.0272),N(.0385,.0215,-.0335,.0258,.0205,.0262,-.32)],ct=N(0,.142,-.1235,.0145,.0185,.0135,0,.36),lt=(e,t,n)=>{let r=Z[0](e,t,n);for(let i=1;i<4;i++)r=K(r,Z[i](e,t,n),.005);return-K(-K(-K(-K(K(nt(e,t,n),rt(e,t,n),.03),Math.min(it(e,t,n),at(e,t,n)),.045),t-.0175,.016),r,.022),ut(e,t,n)-.0012,.006)},ut=(e,t,n)=>{let r=K(K(st[1](e,t,n),st[3](e,t,n),.004),st[2](e,t,n),.007);return K(st[0](e,t,n),r,.012)},dt=(e,t,n)=>{let r=9;for(let i of ot)r=Math.min(r,i(e,t,n));return r},Q=(e,t,n)=>Math.min(ut(e,t,n),ct(e,t,n),dt(e,t,n)),en=(e,t,n,r,i,a=.0012)=>{let o=e(t+a,n,r)-e(t-a,n,r),s=e(t,n+a,r)-e(t,n-a,r),c=e(t,n,r+a)-e(t,n,r-a),l=1/Math.max(1e-9,Math.hypot(o,s,c));i[0]=o*l,i[1]=s*l,i[2]=c*l};function*tn(e,t,n,r,i=e=>e){let[a,o,s]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),c=new Float32Array(a*o*s),l=r*4*.95,u=Float32Array.from({length:o},(e,n)=>i(t[1]+n*r));for(let n=0;n<o;n+=4){for(let i=0;i<s;i+=4)for(let d=0;d<a;d+=4){let[f,p,m]=[Math.min(a,d+4),Math.min(o,n+4),Math.min(s,i+4)],h=(u[p-1]-u[n])/2,g=e(t[0]+(d+1.5)*r,u[n]+h,t[2]+(i+1.5)*r),_=Math.abs(g)<l+h;for(let s=i;s<m;s++)for(let i=n;i<p;i++)for(let n=d;n<f;n++)c[(s*o+i)*a+n]=_?e(t[0]+n*r,u[i],t[2]+s*r):g}yield}let d=new Int32Array(a*o*s).fill(-1),f=[],p=[],m=(e,t,n)=>(n*o+t)*a+e,h=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],g=new Float32Array(8);for(let e=0;e<s-1;e++){for(let n=0;n<o-1;n++)for(let o=0;o<a-1;o++){let a=0;for(let t=0;t<8;t++)g[t]=c[m(o+(t&1),n+(t>>1&1),e+(t>>2))],g[t]<0&&(a|=1<<t);if(!a||a===255)continue;let[s,l,u,_]=[0,0,0,0];for(let[e,t]of h){if((a>>e&1)==(a>>t&1))continue;let n=g[e]/(g[e]-g[t]);s+=(e&1)+((t&1)-(e&1))*n,l+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,u+=(e>>2)+((t>>2)-(e>>2))*n,_++}d[m(o,n,e)]=f.length/3,f.push(t[0]+(o+s/_)*r,i(t[1]+(n+l/_)*r),t[2]+(e+u/_)*r);let v=a&1;for(let[t,r,i]of[[1,2,4],[2,4,1],[4,1,2]]){if((a>>t&1)===v||(r===1||i===1?o:1)===0||(r===2||i===2?n:1)===0||(r===4||i===4?e:1)===0)continue;let s=(t,r)=>d[m(o-((t|r)&1),n-((t|r)>>1&1),e-((t|r)>>2))],[c,l,u,f]=[s(0,0),s(r,0),s(r,i),s(i,0)];v?p.push(c,l,u,c,u,f):p.push(c,u,l,c,f,u)}}e%8==7&&(yield)}let _=new Float32Array(f.length),v=[0,0,0];for(let t=0;t<f.length;t+=3)en(e,f[t],f[t+1],f[t+2],v),_.set(v,t),t%3e3==0&&(yield);return{at:new Float32Array(f),normal:_,index:new Uint32Array(p)}}function nn(e,t,n,r){let i=an(t,n);r[4]=S(-.012,.075,i);let a=9;for(let r=0;r<4;r++)a=Math.min(a,rn[r]=Z[r](e,t,n));let o=0;for(let e=0;e<4;e++)o+=rn[e]=Math.exp((a-rn[e])/.0065);for(let t=0;t<4;t++){let[i,,a]=J[t],s=q[t][2];r[t]=rn[t]/o*S(-.012,.032,(e-i)*Math.sin(s)+(n-a)*Math.cos(s))*(1-r[4])}}var rn=[0,0,0,0],an=(e,t)=>(e-Y[1])*X[1]+(t-Y[2])*X[2],on=(e,t,n)=>Math.min(lt(e,t,n),Q(e,t,n)),sn=(e,t,n,r,i,a,o=1)=>{let s=1;for(let[c,l]of[[.005,.3],[.012,.32],[.026,.3],[.05,.22]]){let u=c*o;s-=l*Math.max(0,u-on(e+r*u,t+i*u,n+a*u))/u}return b(s)};function cn(e,t,[n,r,i],a,o,s,c=[0,0,0]){let[l,u,d]=[-X[0]*a[4],-X[1]*a[4]-.25*(1-a[4]),-X[2]*a[4]+.8*(1-a[4])];for(let e=0;e<4;e++)l+=Math.sin(q[e][2])*a[e]*1.4,d+=Math.cos(q[e][2])*a[e];if(o>0){let n=S(-.02,-.055,t),[r,i]=[e+.03*(T(e*60,t*60,5)-.5),t-.016],a=Math.max(.004,Math.hypot(r,i));l=E(l,E(r/a,-e*5,n),o),u=E(u,0,o),d=E(d,E(i/a,1,n),o)}l+=c[0],u+=c[1],d+=c[2];let f=l*n+u*r+d*i;[l,u,d]=[l-n*f,u-r*f,d-i*f];let p=1/Math.max(1e-6,Math.hypot(l,u,d));s[0]=l*p,s[1]=u*p,s[2]=d*p}var ln=(e,t)=>S(.3,-.4,t)*S(.085,.05,e),un=[[.72,.6,.5],[.92,.89,.84]],dn=[[.62,.48,.36],[.9,.8,.66]],er=[[.5,.29,.14],[.7,.36,.13]],tr=[[.32,.13,.05],[.4,.125,.026]];function nr(e,t,n,r,i,a){let o=an(t,n),s=Math.atan2(e,(n-Y[2])*X[1]-(t-Y[1])*X[2]),[c,l]=[Math.sin(s),Math.cos(s)],u=.112+.05*(T(c*1.6+4,l*1.6,1.5)-.5)+.02*(T(c*6,l*6+9,o*30)-.5),d=S(u-.007,u+.009,o),f=o/.062+.55*T(c*1.4,l*1.4+5,o*7)+.16*c,p=Math.abs(f-Math.floor(f)-.5)*2,m=S(.4,.66,p)*S(.26,.46,T(c*2.1+7,l*2.1,o*15));for(let e=0;e<3;e++){let t=E(un[i][e],dn[i][e],r);a[e]=E(t,E(er[i][e],tr[i][e],m),d)}}var rr=512;function*ir(e,t,n){let r=yield*tn(lt,[-.15,-.004,-.46],[.15,.405,.16],e,e=>e<.15?e:.15+(e-.15)*3.2),i=yield*tn((e,t,n)=>Math.max(Q(e,t,n),t-.165),[-.125,-.004,-.146],[.125,.168,.13],e*.62),[a,o]=[r.at.length/3,i.at.length/3],s=new Float32Array((a+o)*3),c=new Float32Array((a+o)*3);s.set(r.at),s.set(i.at,a*3),c.set(r.normal),c.set(i.normal,a*3);let l=new Uint8Array((a+o)*4),u=new Uint8Array((a+o)*4),f=new Uint8Array((a+o)*4),p=new Int8Array((a+o)*4),h=[0,0,0],g=[0,0,0,0,0],_=[0,0,0],v=new Uint8Array(a+o);for(let e=0;e<a+o;e++){let[t,n,r]=[s[e*3],s[e*3+1],s[e*3+2]],[i,o,d]=[c[e*3],c[e*3+1],c[e*3+2]],m=e>=a;nn(t,n,r,g);let y=m?lt(t,n,r):Q(t,n,r);v[e]=+(y<-.005);for(let t=0;t<4;t++)l[e*4+t]=Math.round(g[t]*255);u[e*4]=m?255:0,u[e*4+1]=Math.round(g[4]*255),u[e*4+2]=Math.round(sn(t,n,r,i,o,d)*255),u[e*4+3]=Math.round((m?S(-.001,.0085,y):S(.014,.001,y))*255),nr(t,n,r,m?0:ar(t,n,r,o),0,_);for(let t=0;t<3;t++)f[e*4+t]=Math.round(Math.sqrt(_[t])*255);cn(t,r,[i,o,d],g,ln(n,o),h);for(let t=0;t<3;t++)p[e*4+t]=Math.round(h[t]*127);e%1500==0&&(yield)}let y=[];for(let[e,t]of[[r.index,0],[i.index,a]])for(let n=0;n<e.length;n+=3){let[r,i,a]=[e[n]+t,e[n+1]+t,e[n+2]+t];v[r]&&v[i]&&v[a]||y.push(r,i,a)}let x=new m;x.setAttribute(`position`,new d(s,3)),x.setAttribute(`normal`,new d(c,3)),x.setAttribute(`aToes`,new d(l,4,!0)),x.setAttribute(`aOwn`,new d(u,4,!0)),x.setAttribute(`aInk`,new d(f,4,!0)),x.setAttribute(`aNap`,new d(p,4,!0)),x.setIndex(y);let w=C(41),D=new Float64Array(r.index.length/3),ee=0;for(let e=0;e<D.length;e++){let[t,n,i]=[r.index[e*3]*3,r.index[e*3+1]*3,r.index[e*3+2]*3],[a,o,s]=[r.at[n]-r.at[t],r.at[n+1]-r.at[t+1],r.at[n+2]-r.at[t+2]],[c,l,u]=[r.at[i]-r.at[t],r.at[i+1]-r.at[t+1],r.at[i+2]-r.at[t+2]],d=Math.hypot(o*u-s*l,s*c-a*u,a*l-o*c),f=an(r.at[t+1],r.at[t+2]),p=Q((r.at[t]+r.at[n]+r.at[i])/3,(r.at[t+1]+r.at[n+1]+r.at[i+1])/3,(r.at[t+2]+r.at[n+2]+r.at[i+2])/3);ee+=d*E(1,.2,S(.06,.4,f))*(p<0?0:1),D[e]=ee}let O=new Uint32Array(rr*3*Math.ceil(t/rr)*4),k=new Float32Array(O.buffer),A=new Uint8Array(O.buffer),j=new Int8Array(O.buffer),M=Uint32Array.from({length:t},(e,t)=>t);for(let e=t-1;e>0;e--){let t=Math.floor(w.next()*(e+1)),n=M[e];M[e]=M[t],M[t]=n}let G=(e,t)=>j[e]=Math.round(b(t,-1,1)*127),I=(e,t)=>A[e]=Math.round(b(t)*255),F=0;for(let e=0;e<t;e++){let i=(e+w.next())/t*ee;for(;F<D.length-1&&D[F]<i;)F++;let[a,o,s]=[r.index[F*3]*3,r.index[F*3+1]*3,r.index[F*3+2]*3],[c,l]=[w.next(),w.next()];c+l>1&&([c,l]=[1-c,1-l]);let u=(e,t)=>e[a+t]*(1-c-l)+e[o+t]*c+e[s+t]*l,[d,f,p]=[u(r.at,0),u(r.at,1),u(r.at,2)];for(let e=0;e<6&&Q(d,f,p)<4e-4;e++)[c,l]=[w.next(),w.next()],c+l>1&&([c,l]=[1-c,1-l]),[d,f,p]=[u(r.at,0),u(r.at,1),u(r.at,2)];let[m,v,y]=[u(r.normal,0),u(r.normal,1),u(r.normal,2)],x=1/Math.hypot(m,v,y);[m,v,y]=[m*x,v*x,y*x],nn(d,f,p,g);let[C,O,A,j]=[w.next(),w.next(),w.next(),w.next()],te=an(f,p),ne=S(.08,.45,te),P=ln(f,v),re=sn(d,f,p,m,v,y,1.6),ie=Q(d,f,p),ae=S(.012,.001,ie)*S(.09,.05,f),W=ar(d,f,p,v),[oe,R,z]=[T(d*42,f*42,p*42+3)-.5,T(d*42+9,f*42,p*42)-.5,T(d*42,f*42+7,p*42)-.5],B=.2+1.1*W+.3*P,se=.24+.18*Math.max(P,W);cn(d,p,[m,v,y],g,P,h,[oe*B+(C-.5)*se,R*B+(O-.5)*se,z*B+(A-.5)*se]);let[ce,V,H]=h,U=E(E(E(.025,.0185,P),.0235,W),.0125,ae*(1-W))*E(1,1.5,ne)*E(.72,1.22,j);U*=E(1,E(.5,1,S(.2,.65,re)),1-P);let le=b(E(E(.1,.42,P),.7,W)+(O-.5)*.18),ue=U;if(ie<.035&&A>.12){let e=E(1.25,.5,le),[t,n]=[Math.cos(e),Math.sin(e)];for(let e=0;e<4&&Q(d+(m*t+ce*n)*U,f+(v*t+V*n)*U,p+(y*t+H*n)*U)<.0012;e++)U*=.72}let de=E(.0011,.0024,ne)*E(.75,1.3,A)*n*E(.4,1,U/ue),L=E(.0078,.015,ne),[et,N,tt]=[Math.floor(d/L),Math.floor(f/L),Math.floor(p/L)],K=e=>T(et*7.31+e*3.1,N*5.77+e,tt*9.13-e),q=[(et+K(1))*L-d,(N+K(2))*L-f,(tt+K(3))*L-p],J=M[e]*12;k.set([d,f,p,U],J);let Y=J*4+16;G(Y,m),G(Y+1,v),G(Y+2,y),G(Y+3,w.next()*2-1),G(Y+4,ce),G(Y+5,V),G(Y+6,H),G(Y+7,le);for(let e=0;e<4;e++)I(Y+8+e,g[e]);nr(d,f,p,W,0,_);for(let e=0;e<3;e++)I(Y+12+e,Math.sqrt(_[e]));let X=.62*T(d*105,f*105,p*105)+.38*T(d*260+5,f*260,p*260);I(Y+15,re*E(.62,1,S(.28,.66,X)));for(let e=0;e<3;e++)G(Y+16+e,q[e]/.016);G(Y+19,E(E(.3,.5,P),.75,W)),nr(d+ce*U*.6,f+V*U*.6,p+H*U*.6,W,1,_);let Z=E(.8,1.08,C)*.9;for(let e=0;e<3;e++)I(Y+20+e,Math.sqrt(Math.min(1,_[e]*Z)));I(Y+23,g[4]),I(Y+24,de/.008),I(Y+25,W),I(Y+26,P),I(Y+27,ae),e%1200==0&&(yield)}return{geometry:x,strands:O,count:t}}var ar=(e,t,n,r)=>S(.25,-.35,r)*S(.05,.03,t)*S(-.03,.02,n)*S(.108,.082,n)*S(.075,.045,Math.abs(e))*S(.0015,.008,Q(e,t,n)),or=`
uniform mat4 uPaw[6];
/** 地面多高、多軟（公尺）、壓下去的肉往外擠幾成 */
uniform vec4 uFloor;
/** 壓在底下的那一隻：x、z、半徑、多高 */
uniform vec4 uLump;
mat4 pawSkin(vec4 toes, float arm){
  return uPaw[0]*toes.x + uPaw[1]*toes.y + uPaw[2]*toes.z + uPaw[3]*toes.w + uPaw[4]*max(0., 1. - dot(toes, vec4(1.)) - arm) + uPaw[5]*arm;
}
float pawGround(vec2 p){ vec2 d = (p - uLump.xy)/uLump.z; return uFloor.x + uLump.w*exp(-dot(d, d)*1.3); }
vec3 pawPress(vec3 p, vec3 n, out float squash){
  float g = pawGround(p.xz), k = uFloor.y, y = p.y - g;
  squash = 0.;
  if(y > k*5.) return p;
  float up = k*log(1. + exp(y/k));
  squash = clamp((up - y)/(k*3.), 0., 1.);
  p.y = g + up;
  p.xz += n.xz*(up - y)*uFloor.z;
  return p;
}`,sr=`
#include <common>
precision highp sampler2DShadow;
uniform highp usampler2D uStrand;
/** 一根毛有幾個頂點、它的倒數、節數的倒數 */
uniform vec3 uKnots;
uniform float uHeight;
uniform vec3 uSway;
uniform vec4 uSpark;
uniform vec3 uSparkLit;
${or}
${n}
${t}
struct DirectionalLight { vec3 direction; vec3 color; };
#if NUM_DIR_LIGHTS > 0
uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
struct DirectionalLightShadow { float shadowIntensity; float shadowBias; float shadowNormalBias; float shadowRadius; vec2 shadowMapSize; };
uniform sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
uniform mat4 directionalShadowMatrix[NUM_DIR_LIGHT_SHADOWS];
uniform DirectionalLightShadow directionalLightShadows[NUM_DIR_LIGHT_SHADOWS];
float shadowAt(sampler2DShadow map, mat4 m, vec2 size, float radius, vec3 world, float turn){
  vec4 c = m*vec4(world, 1.);
  c.xyz /= c.w;
  if(c.x < 0. || c.x > 1. || c.y < 0. || c.y > 1. || c.z > 1. || c.z < 0.) return 1.;
  vec2 x = vec2(cos(turn), sin(turn))*radius*9./size, y = vec2(-x.y, x.x);
  float z = c.z - .002;
  return (texture(map, vec3(c.xy + x, z)) + texture(map, vec3(c.xy + y*.76, z)) + texture(map, vec3(c.xy - x*.52, z)) + texture(map, vec3(c.xy - y*.28, z)))*.25;
}
#endif
varying vec3 vColor;
varying vec2 vAt;
varying float vPixels;
varying vec2 vShine;
flat varying vec3 vKind;
flat varying float vFaint;
vec4 bytes(uint v){ return vec4(uvec4(v, v >> 8, v >> 16, v >> 24) & 255u); }
vec4 unorm(uint v){ return bytes(v)/255.; }
vec4 snorm(uint v){ vec4 b = bytes(v); return max((b - 256.*step(127.5, b))/127., -1.); }

vec3 N, C, B, root, pull;
float len, a0, a1, seed;
vec3 along(float t){
  float a = a0 + (a1 - a0)*t*.5;
  vec3 p = root + (N*cos(a) + C*sin(a))*(len*t);
  p += pull*pow(t, 1.7);
  p += (B*sin(t*4.2 + seed*19.) + N*.5*cos(t*3.7 + seed*11.))*(len*.075*t);
  p += uSway*(len*t*t);
  p.y -= .1*len*t*t;
  return p;
}
vec2 shine;
/** 和寵物的毛同一套算法（render/hair.ts） */
vec3 hairLight(vec3 albedo, vec3 T, vec3 V, vec3 L, vec3 light, float shadow, float bury, float gloss){
  float nl = dot(N, L), tl = dot(T, L), sinTL = sqrt(max(0., 1. - tl*tl));
  float bleed = mix(.28, .58, smoothstep(.06, .5, dot(albedo, vec3(.3, .5, .2))));
  float wrap = clamp((nl + bleed)/(1. + bleed), 0., 1.);
  shadow = mix(shadow, 1., smoothstep(.42, .02, nl)*.88);
  float path = bury*1.1/max(.32, nl*.7 + .42);
  vec3 veil = vec3(1.1) - sqrt(albedo)*.62;
  vec3 through = exp(-path*1.4*mix(vec3(dot(veil, vec3(.3, .6, .1))), veil, .4));
  vec3 diffuse = albedo*wrap*mix(1., sinTL, .42)*through;
  vec3 H = normalize(L + V);
  float th1 = dot(normalize(T + N*.16), H), th2 = dot(normalize(T - N*.24), H);
  float facing = smoothstep(-.12, .35, nl);
  vec3 spec = vec3(.013)*pow(max(0., 1. - th1*th1), 20.)*gloss + albedo*.42*pow(max(0., 1. - th2*th2), 11.)*gloss;
  shine = vec2(th1, shadow*facing*(1. - bury*.8)*gloss);
  float back = pow(clamp(dot(-V, L)*.5 + .5, 0., 1.), 4.), rim = 1. - abs(dot(N, V));
  vec3 trans = sqrt(albedo)*albedo*back*rim*rim*(1. - bury)*2.6;
  return light*(shadow*(diffuse + spec*facing*(1. - bury*.8)) + mix(shadow, 1., .3)*trans);
}
void main(){
  int id = int((float(gl_VertexID) + .5)*uKnots.y), k = gl_VertexID - id*int(uKnots.x);
  ivec2 at = ivec2((id & 511)*3, id >> 9);
  uvec4 a = texelFetch(uStrand, at, 0), b = texelFetch(uStrand, at + ivec2(1, 0), 0), c = texelFetch(uStrand, at + ivec2(2, 0), 0);
  vec4 own = uintBitsToFloat(a), nrm = snorm(b.x), comb = snorm(b.y), toes = unorm(b.z), base = unorm(b.w), clump = snorm(c.x), tip = unorm(c.y), more = unorm(c.z);
  float t = float(k >> 1)*uKnots.z, side = t > .99 ? 0. : (k & 1) == 0 ? -1. : 1.;
  seed = nrm.w;
  mat4 skin = pawSkin(toes, tip.a);
  float size = length(skin[1].xyz), pressed;
  N = normalize(mat3(skin)*nrm.xyz);
  root = pawPress((skin*vec4(own.xyz, 1.)).xyz, N, pressed);
  vec3 eyeward = normalize(cameraPosition - root);
  float facing = dot(N, eyeward);
  // 背對鏡頭的只留輪廓那一圈；長的、站得直的多留一點
  if(facing < -.4 - .35*comb.w){ gl_Position = vec4(2., 2., 2., 1.); return; }
  C = mat3(skin)*comb.xyz;
  C = normalize(C - N*dot(C, N));
  B = cross(N, C);
  len = own.w*size;
  a0 = mix(1.02, .12, comb.w);
  a1 = mix(1.42, .78, comb.w);
  // 碰到地的那一片被壓倒，往旁邊攤
  float high = root.y - pawGround(root.xz), lie = smoothstep(len*.9, 0., high)*clamp(-N.y*1.4, 0., 1.);
  a0 = mix(a0, 1.45, lie);
  a1 = mix(a1, 1.56, lie);
  pull = mat3(skin)*(clump.xyz*.016)*clump.w;
  pull -= N*dot(pull, N)*.7;
  vec3 p = along(t), T = normalize(along(min(t + .06, 1.06)) - p);
  float g = pawGround(p.xz) + .0007;
  if(p.y < g){ p.y = g; T = normalize(vec3(T.x, T.y*.2, T.z)); }

  vec4 mv = viewMatrix*vec4(p, 1.);
  float pixel = -2.*(viewMatrix*vec4(root, 1.)).z/(projectionMatrix[1][1]*uHeight);
  float width = more.x*.008*size, taper = 1. - .3*t*t;
  float thin = smoothstep(1.15, .6, width/pixel);
  // 遠的時候一根不到一個像素：抽掉一些，留下的畫實一點
  if(thin > .3 && fract(seed*431.7 + float(id)*.137) > width/pixel*1.5){ gl_Position = vec4(2., 2., 2., 1.); return; }
  float drawn = max(width*taper, pixel*mix(1.5, 1.12, thin));
  vec3 Tv = normalize(mat3(viewMatrix)*T), Vv = normalize(-mv.xyz), across = cross(Tv, Vv);
  Tv = normalize(mix(Tv, normalize(mat3(viewMatrix)*(N*cos(a1*.8) + C*sin(a1*.8))), .4));
  across /= max(length(across), .08);
  mv.xyz += across*(side*drawn*.5);
  gl_Position = projectionMatrix*mv;
  vAt = vec2(side*drawn/(width*taper), t);
  vPixels = width*taper/pixel*.5;
  vKind = vec3(seed, step(.2, seed), thin);
  vFaint = 1.;

  vec3 albedo = mix(base.rgb*base.rgb, tip.rgb*tip.rgb, smoothstep(.12, .62, t));
  float bury = 1. - t, ao = base.a;
  float edge = pow(1. - clamp(facing, 0., 1.), 2.);
  bury *= 1. - edge*.45;
  // 越貼近地，掌底越照不到光
  float shut = clamp(.42 - .75*N.y, 0., 1.)*smoothstep(.2, .0, root.y - uFloor.x), deep = mix(.16, 1., mix(smoothstep(.2, .72, ao + .08*t), smoothstep(.12, .62, ao + .16*t), more.z));
  ao *= 1. - .72*shut;
  vec3 bounce = bounced(ao*mix(.5, 1., pow(1. - bury, .8)), albedo);
  vec3 color = ambientAt(normalize(N + T*.3))*albedo*mix(vec3(dot(bounce, vec3(.3, .6, .1))), bounce, .45);
  float gloss = mix(.55, 1.25, fract(seed*7.31 + .5))*mix(1., .62, thin);
  N = normalize(mat3(viewMatrix)*N);
  #if NUM_DIR_LIGHTS > 0
    float shadow, lamp = poolAt(p);
    #pragma unroll_loop_start
    for(int i = 0; i < NUM_DIR_LIGHTS; i++){
      shadow = 1.;
      #if UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS
        shadow = shadowAt(directionalShadowMap[i], directionalShadowMatrix[i], directionalLightShadows[i].shadowMapSize, directionalLightShadows[i].shadowRadius, p + inverseTransformDirection(N, viewMatrix)*.007 + inverseTransformDirection(directionalLights[i].direction, viewMatrix)*.012, seed*97.);
      #endif
      color += hairLight(albedo, Tv, Vv, directionalLights[i].direction, directionalLights[i].color*(UNROLLED_LOOP_INDEX == 0 ? RECIPROCAL_PI*lamp : RECIPROCAL_PI), shadow*mix(ao, 1., .5)*deep, bury, gloss);
      #if UNROLLED_LOOP_INDEX == 0
        vShine = vec2(shine.x, shine.y*lamp);
      #endif
    }
    #pragma unroll_loop_end
  #endif
  if(uSparkLit.r + uSparkLit.g + uSparkLit.b > 0.){
    vec3 to = uSpark.xyz - p;
    color += hairLight(albedo, Tv, Vv, normalize((viewMatrix*vec4(to, 0.)).xyz), uSparkLit*RECIPROCAL_PI/(dot(to, to) + uSpark.w*uSpark.w), mix(ao, 1., .4)*deep, bury, gloss);
  }
  vColor = color;
}
`,[cr,lr,ur,dr,ei]=[new e,new e,new k,new k,new k],[ti,ni,ri]=[new k(1,0,0),new k(0,1,0),new k(0,0,1)],[ii,ai]=[new w,new w],oi=new k(...X),si=class e{skin;fur;bones=Array.from({length:6},()=>new w().makeTranslation(0,-9,0));u={uPaw:{value:this.bones},uFloor:{value:new l(0,.0022,.55,0)},uLump:{value:new l(0,0,.05,0)}};flush={value:0};kit;constructor(e,t,{geometry:n,strands:r,count:s}){this.kit=e;let u=e.keep(new c({roughness:.9}));u.userData.paw=this.u,u.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u,{uFlush:this.flush}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
          attribute vec4 aToes, aOwn, aInk, aNap; varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed;
          ${or}`).replace(`#include <beginnormal_vertex>`,`
          mat4 paw = pawSkin(aToes, aOwn.y);
          vec3 objectNormal = normalize(mat3(paw)*normal);
          float pressed; vec3 placed = pawPress((paw*vec4(position, 1.)).xyz, objectNormal, pressed);
          objectNormal = normalize(mix(objectNormal, vec3(0., -1., 0.), pressed*.8*step(objectNormal.y, 0.)));
          vRest = position; vOwn = aOwn; vInk = aInk.rgb*aInk.rgb; vNap = aNap.xyz; vPressed = pressed;`).replace(`#include <begin_vertex>`,`vec3 transformed = placed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed; uniform float uFlush; uniform vec4 uFloor;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${p}`).replace(`#include <color_fragment>`,`
          vec3 q = vRest;
          float bean = step(.5, vOwn.x), inside = clamp(vOwn.w, 0., 1.), gap = clamp(vOwn.z, 0., 1.);
          float mid = .5, sandy = 0., leather;
          if(bean > .5){
            // 肉球：粉紅裡面深深淺淺，邊緣和縫裡的血色深，壓到的地方泛白
            mid = grit(q*120. + 3.);
            float big = grit(q*38.), fine = grit(q*430. + 9.), tiny = grit(q*1150. + 5.);
            vec3 pink = mix(vec3(.72, .235, .205), vec3(.94, .5, .43), clamp(.2 + .5*big + .34*mid, 0., 1.));
            pink *= mix(.93, 1.06, fine);
            pink = mix(pink, vec3(.95, .68, .6), clamp(vPressed, 0., 1.)*.55);
            pink = mix(vec3(.36, .07, .055), pink, smoothstep(0., .7, inside)*smoothstep(.05, .75, gap));
            // 走過沙地，皮紋裡卡著幾粒沙
            sandy = smoothstep(.8, .85, grit(q*1300. + 11.))*smoothstep(.55, .8, mid);
            diffuseColor.rgb = mix(pink, vec3(.55, .44, .32), sandy*.7);
            // 皮紋：一顆一顆很細的小疙瘩，底下有一點點起伏
            leather = mid*.0011 + fine*.00042 + tiny*.0002;
          } else {
            // 毛底下的皮也畫成一根一根順著長的：沿著毛的方向取幾次平均，毛和毛之間露出來的就不是一塊光滑的布。
            // 雜訊的格子斜著擺，才不會變成一格一格的織紋
            const mat3 skew = mat3(.36, .48, -.8, -.8, .6, 0., .48, .64, .6);
            vec3 along = skew*vNap*(1.3/max(length(vNap), .05)), root = skew*q*860.;
            float strand = smoothstep(.3, .7, (grit(root - along) + grit(root) + grit(root + along))*.333);
            diffuseColor.rgb = vInk*mix(.5, 1.06, strand)*mix(.4, 1., gap)*mix(1., .7, inside);
            leather = strand*.0009;
          }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(1., mix(.4, .56, mid) + sandy*.3, bean);`).replace(`#include <normal_fragment_maps>`,`normal = gritBump(normal, leather, .8);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
          // 越貼近地越照不到光，縫裡更暗
          vec3 worldUp = (viewMatrix*vec4(0., 1., 0., 0.)).xyz;
          float down = clamp(.42 - .75*dot(normal, worldUp), 0., 1.);
          float height = dot(-vViewPosition - (viewMatrix*vec4(0., 0., 0., 1.)).xyz, worldUp) - uFloor.x;
          float shut = mix(.35, 1., gap)*(1. - .72*down*smoothstep(.2, 0., height));
          reflectedLight.indirectDiffuse *= shut;
          reflectedLight.indirectSpecular *= shut;
          // 背光沒有影子，縫裡不能漏進一條亮線
          float crease = mix(.12, 1., smoothstep(.25, .85, gap));
          reflectedLight.directDiffuse *= crease;
          reflectedLight.directSpecular *= crease;
          // 毛底下的皮跟著毛一起亮：不然縫裡一條一條黑的，毛看起來就像米粉
          vec3 coat = diffuseColor.rgb*(1. - bean)*mix(.45, 1., gap)*.75;
          #if NUM_DIR_LIGHTS > 0
            float lean0 = dot(normal, directionalLights[0].direction);
            reflectedLight.directDiffuse += coat*directionalLights[0].color*RECIPROCAL_PI*(max(0., (lean0 + .55)/1.55) - max(0., lean0));
          #endif
          // 肉是半透明的：光會在裡面散開，暗的那一邊透出紅色
          vec3 blood = diffuseColor.rgb*vec3(1., .34, .24)*bean;
          #if NUM_DIR_LIGHTS > 0
            float glance0 = dot(normal, directionalLights[0].direction);
            reflectedLight.directDiffuse += blood*directionalLights[0].color*RECIPROCAL_PI*(max(0., (glance0 + .5)/1.5) - max(0., glance0))*.5*shut;
          #endif
          #if NUM_POINT_LIGHTS > 0
            vec3 toLamp = pointLights[0].position + vViewPosition; float gone = length(toLamp), glance1 = dot(normal, toLamp)/gone;
            reflectedLight.directDiffuse += blood*pointLights[0].color*RECIPROCAL_PI*getDistanceAttenuation(gone, pointLights[0].distance, pointLights[0].decay)*(max(0., (glance1 + .6)/1.6) - max(0., glance1));
          #endif
          reflectedLight.indirectDiffuse += blood*uFlush*(.35 + .65*pow(1. - abs(dot(normal, geometryViewDir)), 2.));`)},u.customProgramCacheKey=()=>`duel-paw`,this.skin=e.add(new ee(e.keep(n),u)),this.skin.frustumCulled=!1,this.skin.castShadow=this.skin.receiveShadow=!0;let _=e.keep(new o({depthPacking:a}));_.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aToes, aOwn;
${or}`).replace(`#include <begin_vertex>`,`mat4 paw = pawSkin(aToes, aOwn.y); float pressed; vec3 transformed = pawPress((paw*vec4(position, 1.)).xyz, normalize(mat3(paw)*normal), pressed);`)},_.customProgramCacheKey=()=>`duel-paw-shade`,this.skin.customDepthMaterial=_;let b=e.keep(new y(r,rr*3,r.length/4/(rr*3),i,A));b.internalFormat=`RGBA32UI`,b.needsUpdate=!0;let S=e.low?2:3,C=t.actor.model.hair,w=e.keep(new D({vertexShader:sr,fragmentShader:C.meshes[0].material.fragmentShader,lights:!0,side:2,alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...g.clone(v.lights),...this.u,uStrand:{value:b},uKnots:{value:new k(S*2+1,1/(S*2+1),1/S)},uHeight:{value:900},uSway:{value:new k},uSH:{value:e.arena.ambient.c},uPool:{value:h},uCover:{value:f},uSpark:{value:x.at},uSparkLit:{value:x.color},uGlint:{value:new l(.05,110,.9,7)}}}));this.fur=e.add(new ee(e.keep(function(e,t){let n=t*2+1,r=new Uint32Array(e*(t*2-1)*3),i=0;for(let a=0;a<e;a++)for(let e=0,o=a*n;e<t;e++,o+=2)r[i++]=o,r[i++]=o+1,e<t-1&&(r[i++]=o+3,r[i++]=o,r[i++]=o+3),r[i++]=o+2;let a=new m;return a.setIndex(new d(r,1)),a}(s,S)),w)),this.fur.frustumCulled=!1,this.fur.renderOrder=-19,this.skin.renderOrder=-18,this.fur.receiveShadow=!0}static async make(t,n){let{low:r,rich:i}=t;return new e(t,n,await _(r?ir(.0075,9e3,2.6):i<1?ir(.0055,3e4,1.4):ir(.0048,56e3,1)))}put(e){let{bones:t}=this;this.skin.visible=this.fur.visible=!0,this.shown(!0),this.fur.material.uniforms.uHeight.value=this.kit.stage.inner.y,li(e,cr);let n=t[4].compose(dr.set(e.x,e.y,e.z),cr,ur.setScalar(e.size)),[r,i]=[e.open??0,e.curl??0];for(let e=0;e<4;e++){let a=q[e][2];lr.setFromAxisAngle(ni,a*.62*r).multiply(ci.setFromAxisAngle(ei.set(Math.cos(a),0,-Math.sin(a)),i)),ui(n,J[e],lr,t[e])}e.arm?(dr.set(...e.arm).normalize().applyQuaternion(li(e,cr).invert()),lr.setFromUnitVectors(oi,dr)):lr.identity(),ui(n,Y,lr,t[5])}shown(e){let t=this.skin.material;t.colorWrite=t.depthWrite=e}ghost(){this.fur.visible=!1,this.shown(!1)}over(e,t,n,r){this.u.uLump.value.set(e,t,n,r)}sway(e,t,n){this.fur.material.uniforms.uSway.value.set(e,t,n)}at(e,t,n,r,i=4){return r.set(e,t,n).applyMatrix4(this.bones[i])}hide(){this.skin.visible=this.fur.visible=!1,this.u.uLump.value.w=0,this.flush.value=0,this.sway(0,0,0)}},ci=new e,li=(e,t)=>t.setFromAxisAngle(ni,e.yaw).multiply(lr.setFromAxisAngle(ti,-(e.tilt??0))).multiply(lr.setFromAxisAngle(ri,e.roll??0)).multiply(lr.setFromAxisAngle(ni,e.spin??0));function ui(e,[t,n,r],i,a){ii.makeTranslation(t,n,r).multiply(ai.makeRotationFromQuaternion(i)).multiply(ai.makeTranslation(-t,-n,-r)),a.multiplyMatrices(e,ii)}var di=new r(`#ffd9a8`),ea=new r(`#cdb799`),ta=[.95,1.06,1.18],na=[1,2,2],ra=[.5,.75,1],[ia,$]=[1.84,2.54],aa=Math.PI*2,[oa,sa]=[new k,new k],ca=s({py:-1.12,p0:-.04,p1:.08,p2:.04,p3:.1,p4:0,flat:1,spread:.62,tuck:-.9,fz:-.6,earBack:.5,earFold:.25,lid:.5,jaw:.16,breathRate:1.4,breath:1.2}),[la,ua]=[[2.5,-.9,2.6],[2.2,.2,-1.2]],da=s({py:-.45,pz:-.05,p0:-.86,p1:.16,p2:.2,p3:.12,p4:.2,short:.14,handDown:0,hx:1.4,hy:1.6,hz:3,curl:0,hp:-.6,fz:1,spread:.4,earBack:.85,breathRate:4,breath:1.4}),eo=e=>e.actor.species.id===`dwarf-hamster`,to=new WeakMap,no=.0105,ro=M-.018,[io,ao]=[-.172,-.132];function*oo(e){let[t,n]=[Math.round(.344/e)+1,Math.round(.312/e)+1],[r,i,a]=[new Float32Array(t*n),new Float32Array(t*n).fill(1),new Uint8Array(t*n)],o=new Float32Array(t*n*3),s=new Float32Array(t*n*3);for(let c=0;c<n;c++){for(let n=0;n<t;n++){let[l,u,d]=[io+n*e,ao+c*e,c*t+n],f=.8+.42*T(l*70,u*70,3),p=Q(l,no,u);if(a[d]=+(p<.05),s[d*3+2]=S(.042,.02,p),p>0)r[d]=no*(1+p/.006*.34*Math.exp(1-p/.006))*S(.052,.012,p)*f;else{let e=0;for(let t=0;t<9;t++){let t=Q(l,e,u);if(t<1e-4)break;e+=t}r[d]=no*b(e/no)**1.25*E(1,f,.5),i[d]=1-.55*Math.exp(p/.007)}o.set([l,r[d],u],d*3)}c%6==5&&(yield)}let c=[];for(let i=0;i<n;i++)for(let o=0;o<t;o++){let l=i*t+o;s[l*3]=(r[i*t+Math.min(t-1,o+1)]-r[i*t+Math.max(0,o-1)])/(2*e),s[l*3+1]=(r[Math.min(n-1,i+1)*t+o]-r[Math.max(0,i-1)*t+o])/(2*e),i<n-1&&o<t-1&&a[l]+a[l+1]+a[l+t]+a[l+t+1]&&c.push(l,l+t,l+t+1,l,l+t+1,l+1)}let l=new m;return l.setAttribute(`position`,new d(o,3)),l.setAttribute(`normal`,new d(Float32Array.from({length:o.length},(e,t)=>+(t%3==1)),3)),l.setAttribute(`aSlope`,new d(s,3)),l.setAttribute(`aPit`,new d(i,1)),l.setIndex(c),{geometry:l,high:r,nx:t,nz:n,step:e}}var so=class{mesh;mould;rise={value:0};ground;flat;constructor(e,t){this.mould=t,this.ground=e.arena.ground,this.flat=e.arena.ground.height;let n=e.scene.children.find(e=>e.isMesh&&e.geometry.type===`CircleGeometry`)?.material,r=e.keep(n?n.clone():new c({color:`#a89a85`}));r.onBeforeCompile=(e,t)=>{n?.onBeforeCompile(e,t),e.uniforms.uRise=this.rise,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uRise; attribute vec3 aSlope; attribute float aPit; varying vec4 vHill;`).replace(`#include <begin_vertex>`,`
          // 木板裡面才有沙，再過去就沉到石板底下
          float toEdge = length((modelMatrix*vec4(position, 1.)).xz), pile = uRise*(1. - smoothstep(${ro.toFixed(3)}, ${M.toFixed(3)}, toEdge));
          vec3 transformed = vec3(position.x, position.y*pile + .0004 - .03*step(${(M+.006).toFixed(3)}, toEdge), position.z);
          vec3 hill = (normalize(mat3(modelMatrix)[0])*aSlope.x + normalize(mat3(modelMatrix)[2])*aSlope.y)*pile;
          vHill = vec4(hill.xz, mix(1., aPit, uRise), aSlope.z*smoothstep(0., .4, pile));`).replace(`#include <shadowmap_vertex>`,`#include <shadowmap_vertex>
          #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
            vDirectionalShadowCoord[0] = directionalShadowMatrix[0]*(worldPosition + vec4(0., .0036, 0., 0.));
          #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vHill;`).replace(`vec2 fine = texture2D(normalMap`,`slope *= 1. - vHill.w;
vec2 fine = texture2D(normalMap`).replace(`#include <lights_physical_fragment>`,`
          vec3 lifted = inverseTransformDirection(normal, viewMatrix);
          lifted.xz -= vHill.xy*max(lifted.y, .3);
          normal = normalize((viewMatrix*vec4(normalize(lifted), 0.)).xyz);
          #include <lights_physical_fragment>`).replace(`#include <aomap_fragment>`,`
          reflectedLight.indirectDiffuse *= vHill.z;
          reflectedLight.directDiffuse *= mix(1., vHill.z, .35);`)},r.customProgramCacheKey=()=>`duel-paw-print`,this.mesh=e.add(new ee(e.keep(t.geometry),r)),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=!e.low,this.mesh.userData.sketch=[.62,.52,.4]}put(e,t,n,r,i){let{mesh:a,ground:o,mould:{high:s,nx:c,nz:l,step:u}}=this;a.visible=i>.02,a.position.set(e,0,t),a.rotation.y=n,a.scale.setScalar(r),this.rise.value=i;let[d,f]=[Math.sin(n)/r,Math.cos(n)/r];o.height=(n=0,a=0)=>{let[o,p]=[n-e,a-t],[m,h]=[(o*f-p*d-io)/u,(o*d+p*f-ao)/u],[g,_]=[Math.floor(m),Math.floor(h)];if(g<0||_<0||g>=c-1||_>=l-1)return 0;let[v,y,b]=[m-g,h-_,_*c+g];return E(E(s[b],s[b+1],v),E(s[b+c],s[b+c+1],v),y)*r*i*(1-S(ro,M,Math.hypot(n,a)))}}hide(){this.mesh.visible=!1,this.ground.height=this.flat}},co=class{mesh;u={uUnder:{value:new l(0,0,0,0)}};constructor(e){this.mesh=e.add(new ee(e.keep(new u(.62,.62).rotateX(-Math.PI/2)),e.keep(new D({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:this.u,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform vec4 uUnder; varying vec2 vP;
        float blob(vec2 c, vec2 r){ return smoothstep(1.25, .35, length((vP - c)/(r + uUnder.x*.8))); }
        void main(){
          vec2 toe = vec2(.042, .05);
          float tips = max(max(blob(vec2(-.0865, .04), toe), blob(vec2(-.0345, .088), toe)), max(blob(vec2(.0355, .09), toe), blob(vec2(.0875, .038), toe)));
          float k = 1. - (1. - blob(vec2(0., -.018), vec2(.11, .085)))*(1. - .8*tips);
          gl_FragColor = vec4(mix(vec3(1.), vec3(.1, .075, .06), k*uUnder.y), 1.);
        }`})))),this.mesh.renderOrder=1,this.mesh.userData.skip=!0}put(e,t,n,r,i){this.mesh.visible=!0,this.mesh.position.set(e,.0012,n),this.mesh.rotation.y=r,this.mesh.scale.setScalar(i);let a=Math.max(0,t)/i;this.u.uUnder.value.set(a,.85*Math.exp(-a*9),0,0)}};async function lo(e,t){e.voice(`paw-loom`,.35,()=>{let[e,t]=[B(300),B(90)],n=z(()=>41);return R(1.3,(r,i)=>(e(V())*1.4+t(V())*3+n(r)*.3)*Math.sin(Math.PI*Math.min(1,i*1.05))**1.5)}),e.voice(`paw-press`,.31,()=>{let[e,t,n]=[B(240),B(900),B(80)],r=z(e=>66-24*Math.min(1,e/.9));return R(.92,(i,a)=>{let o=V(),s=.8+.2*Math.sin(aa*7*i);return(e(o)*1.5*s+t(o)*.5*a+n(V())*3+r(i)*.35)*(.12+.88*a**1.7)*Math.min(1,i/.05,(1-a)*16)})}),e.voice(`paw-squish`,.47,()=>{let e=z(e=>62+130*Math.exp(-e/.02)),[t,n]=[U(620,260),U(1150,420)],r=B(420);return R(.5,i=>{let a=V(),o=H(i-.03,.02,.07)*(.55+.45*Math.sin(aa*38*i));return e(i)*H(i,.002,.09)*1.1+r(a)*H(i,.002,.05)*2.6+(t(a)*5+n(a)*4)*o})}),e.voice(`paw-purr`,.3,()=>{let[e,t]=[B(380),B(120)];return R(1.5,(n,r)=>{let i=Math.max(0,Math.sin(aa*25*n))**3,a=.6+.4*Math.sin(aa*1.15*n+.6);return(e(V())*1.6+t(V())*4)*(.12+i)*a*Math.sin(Math.PI*r)**.4})}),e.voice(`paw-pat`,.37,()=>{let e=z(e=>58+60*Math.exp(-e/.018)),[t,n,r]=[B(360),B(1500),B(300)];return R(.26,i=>{let a=V();return e(i)*H(i,.004,.06)+t(a)*H(i,.003,.04)*2+(n(a)-r(a))*H(i,.006,.05)*1.5})}),e.voice(`paw-boing`,.3,()=>{let e=z(e=>210+330*Math.min(1,e/.07)+26*Math.sin(aa*17*e));return R(.34,t=>e(t)*H(t,.004,.08))});let n=await si.make(e,t),r=new so(e,await _(oo(e.low?.0045:e.rich<1?.003:.0023))),i=new co(e),a=new L;function o(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}let c=(t,n,r,i,a,o,s,c,l,u=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:l*(.75+Math.random()*.5),size:s,grow:u,color:ea,power:.4,opacity:c,drag:2.4,spin:.8-Math.random()*1.6}),l=new Map;function u(e,t){let n=e.actor.model.group.scale,r=l.get(e)??n.x;l.set(e,r),n.set(r*(1+.3*t),r*(1-.7*t),r*(1+.14*t))}function d(e,t,n){e.pose=le.proud,e.tempo=4;let r=[E(1.9,1.1,t),E(3.3,-.4,t),E(1.9,5,t)],i=[.95,.5,1.7];n>0?e.hands(1,r,i):e.hands(1,i,r)}function f(e,t,n,r){let[i,a]=[Math.sin(n),Math.cos(n)],o=(o,s,c,l,u)=>({x:e+(o*a+s*i)*r,z:t+(s*a-o*i)*r,r:c*r,thin:l,angle:n+u});return[...q.map(([e,t,n,r])=>o(e,t,.027*r,.76,n)),o(0,-.002,.042,.72,Math.PI/2),o(-.0385,-.0335,.0225,.98,.32),o(0,-.0395,.0235,1,0),o(.0385,-.0335,.0225,.98,-.32)]}let p=()=>{a.back(),function(){for(let[e,t]of l)e.actor.model.group.scale.setScalar(t);l.clear()}(),n.hide(),i.mesh.visible=!1,r.hide()};function m(e){let{you:t,view:n,tall:r}=e,[i,a]=e.to[e.i],[o,s]=e.to[e.j],c=Math.atan2(o-i,s-a),[l,u]=[e.out===`hit`,e.out===`dodge`],d=ta[e.level-1]*b(1+(ae(t)-1)*.4,.92,1.5),f=u?.2*d:l?.04*d:0,p=u?1.05:r?Math.PI:1.45,m=M-.105*d,h=(u?[0,.2,-.2,.4,-.4,.65,.9,1.2]:[0]).flatMap(e=>[n,-n].map(t=>{let i=c+t*(p+e),[a,l]=[Math.sin(i),Math.cos(i)],[d,h]=[o-a*f,s-l*f],g=o*a+s*l;return{side:t,yaw:i,ys:a,yk:l,px:d,pz:h,score:Math.min(u&&!r?0:.33,Math.sqrt(Math.max(0,g*g+(M-.02)**2-o*o-s*s))-g)-1.5*Math.max(0,Math.hypot(d,h)-m)-.07*Math.abs(e)+(t===n?.02:0)}})).reduce((e,t)=>t.score>e.score?t:e),g=Math.hypot(h.px,h.pz);g>m&&(h.px*=m/g,h.pz*=m/g);let _=.046*t.size*(P(t)?1.35:1),v=l?.152*d-_+.028*(t.grow-1):.035*d;return{...h,ex:o,ez:s,ox:h.px+h.ys*v,oz:h.pz+h.yk*v,way:c,ws:Math.sin(c),wk:Math.cos(c),big:d,head:_}}let h=(e,t,n,r)=>E(E(.2,t,F(e,ia,ia+.11)),n,F(e,ia+.11,r));function g(e,t){e.pose=da,e.tempo=5,e.hands(1,[2.2,3.3,1.8]),e.wink=[.3,.3],e.anim.talk=.7,e.anim.nuzzle.z=.05*Math.sin(t*47),e.anim.signal.shiver=.6}function v(t,n,r,i){e.shake(.55*r),e.jolt((.28+.14*t.level)*r),e.arena.excite=Math.max(e.arena.excite,.8*r),r>.6&&e.ring(n.px,n.pz,di,{speed:.9,far:.5,power:.35,wide:.05,push:.9}),function(t,n,r,i,a){for(let a=0;a<9;a++){let o=a/9*aa;e.kick(Math.round(6+30*i),t+Math.sin(o)*.1*r,n+Math.cos(o)*.1*r,o,.3+.35*i,.24+.22*i,.9)}for(let o=0;o<18*i*e.rich+3;o++){let e=a+.95+o*2.4%(aa-1.9),s=.115*r;c(t+Math.sin(e)*s,.005,n+Math.cos(e)*s,Math.sin(e)*(.24+.3*i),.04,Math.cos(e)*(.24+.3*i),.008,.26,.6)}}(n.px,n.pz,n.big,r*(.8+.2*t.level),i)}return{linger:2.4,play(t){let{me:c,you:l,t:_,dir:y,view:x,level:S,tall:C}=t,w=t.land[1];p();let[T,D]=[c.grow,l.grow],ee=G([0,1],[w+.01,.12],[w+.09,1])(t),k=ue(t,e,{tint:di,glow:.0046,dark:.55,ownOmen:!0,el:.02});if(_<.5){let r=y+x*(C?.55:Math.PI/2),[i,a]=[Math.sin(r),Math.cos(r)],s=E(1,Math.max(T,D),.6),[u,d]=[t.from[t.i],t.from[t.j]],[f,p]=[et(T,u,d[0],d[1]),et(D,d,u[0],u[1])],[m,h]=[(f[0]+p[0])/2,(f[1]+p[1])/2];e.sunlight(r);let g=e.arena.key.position,v=.657-.17*(s-1),b=-x*E(.55,0,F(_,.02,.4))*s,[w,ee]=[0,1].map(e=>(f[e]*T+p[e]*D)/(T+D));n.put({x:w+g.x*v+i*.02+a*b,y:g.y*v,z:ee+g.z*v+a*.02-i*b,yaw:r+b*1.2,size:(C?1.04:1.35)*(.87+.07*S)*s,open:.7,arm:[g.x,g.y,g.z]}),n.ghost();let O=F(_,.1,.2);for(let t of[c,l])t.pose=O>.1?j.rear:j.ready,t.tempo=3.4,t.gaze.copy(e.camera.position),t.anim.nuzzle.x=-.2*O,t.puff=.2*O,t.anim.signal.sniff=0;let k=.66*s;o(`omen`,{x:m+i*Math.cos(1.12)*k,y:.03+Math.sin(1.12)*k,z:h+a*Math.cos(1.12)*k},{x:m,y:.03,z:h},C?.78:.5,{ease:5,deep:.3}),t.once(`loom`,!0,()=>e.sound(`paw-loom`,1));return}if(k<1){e.sunlight(c.shown.yaw+.5*x),d(c,0,x),c.gaze.copy(e.camera.position),l.pose=j.rear,l.gaze.set(l.shown.x,.4,l.shown.z),C&&(se(t,.1),a.hide(l));return}re(t,`me`,1),re(t,`you`,1);let A=m(t),{ex:ae,ez:R,ox:z,oz:B,px:V,pz:H,ys:U,yk:L,yaw:N,way:tt,ws:K,wk:q,big:J,side:Y}=A,[X,Z]=[t.out===`hit`,t.out===`dodge`];if(l.x=z,l.z=B,t.once(`pin`,!0,()=>l.aside(0,0,!0)),l.pinned=!0,_<w&&e.hush(),t.once(`press`,!0,()=>e.sound(`paw-press`,1)),_<ia){let r=(_-ce)/(ia-ce),i=r*r*(3-2*r),s=N+.3*Y,[u,f]=[Math.sin(s),Math.cos(s)],p=(C?.17:.19)*D,m=D>1?Math.max(0,p-de(z,B,s)):0,[h,g]=[z-u*m,B-f*m];l.x=h,l.z=g,d(c,.3,Y),a.hide(c),l.yaw=s-Y;let v=l.anim.headWorld;l.pose=r>.55?da:j.rear,l.tempo=3,l.gaze.set(v.x+Math.sin(l.yaw)*.08,v.y+.3,v.z+Math.cos(l.yaw)*.08),l.anim.nuzzle.x=-.25,l.anim.talk=.7*F(r,.25,.45),l.anim.signal.shiver=F(r,.4,.8),l.wink=[0,0],r>.55&&l.hands(F(r,.6,.85),[2.2,3.3,1.8]),t.once(`eep`,r>.4,()=>e.sound(`squeak`,.7));let y=(C?E(.42,.14,i):E(.3,.135,i))+.108*(D-1),b=(C?E(.02,.03,i):E(-.05,0,i))*D;n.put({x:h+u*b,y,z:g+f*b,yaw:s,tilt:C?E(.75,.35,i):E(.95,.5,i),roll:.12*Y*(1-i),size:J,open:E(.1,1,F(r,.1,.75)),curl:E(.15,-.12,F(r,.1,.7)),arm:[-u*.5,1,-f*.5]}),n.sway(0,.25,0),n.flush.value=.3,e.sunlight(s+.7*Y,1),e.dim(.35),sa.set(h+u*p,.016*D,g+f*p);let x=C?.62:.46;o(`sky`,sa,oa.set(sa.x-u*Math.cos(x),sa.y+Math.sin(x),sa.z-f*Math.cos(x)),C?1.36:1.08,{ease:20,deep:.4,focus:v}),e.lamp(h+(u*.1+f*.05*Y)*D,.045*D,g+(f*.1-u*.05*Y)*D,di,.02*D*D);return}if(_<$){let r=N+Y*(C?-.18:-.2),[p,m]=[Math.sin(r),Math.cos(r)],y=X?F(_,w+.02,w+.18):0,[b,x]=X?[z+U*A.head,B+L*A.head]:Z?[ae,R]:[z,B],S=E(1,D,.6),T=(C?X?E(.46,.235,y):Z?.33:.36:X?E(.25,.19,y):.24)*S,O=b*p+x*m,k=Math.sqrt(Math.max(0,O*O+M*M-b*b-x*x))-O,G=C&&(D===1||k-.022>.76*T),I=G?Math.min(T*.95+.02,k-.022):T*(C?1.1:1.5),te=Math.min(.62,Math.atan(T/2/I)),P=(X?C?E(.12,.064,y):E(.085,.062,y):C?.09:.08)*S*(2*I*Math.tan(te)/T)**.7;sa.set(b+p*I,G?E(.045,.036,y)*S:function(e,t,n,r){let i=.05;if(e>t-.03)for(;i<.3&&Math.atan2(i-.057,Math.max(.01,e-t-.02))<Math.atan2(i-n,e)+r-.02;)i+=.004;return i}(I,k,P,te),x+m*I),l.yaw=r,l.gaze.copy(sa);let re=(Z?function(t,r,a,o,c){let{you:l,t:u}=t,d=F(a,o-.09,o),p=[o+.2,o+.36],m=Math.max(...p.map(e=>ie(a,e-.14,e)),0),h=.036*(F(a,p[0]-.14,p[0])-2*F(a,p[1]-.14,p[1]))*r.side,g=E(E(.2,.12,F(u,ia,o-.09)),-.002,d)+.02*m,[_,y]=[r.px+r.yk*h,r.pz-r.ys*h];n.put({x:_,y:g,z:y,yaw:r.yaw+h*3,size:r.big,open:.3+.7*(1-m),curl:.35*m,tilt:.12*(1-d)-.16*m,arm:[-r.ys*.35,1,-r.yk*.35]}),i.put(_,g,y,r.yaw,r.big);let b=W(u,ia,o-.05),x=F(a,o+.16,o+.24);l.x=E(r.ox,r.ex,b),l.z=E(r.oz,r.ez,b),l.tempo=5,b<.8?(l.pose=j.leap,l.tempo=9,l.lift=.016*ie(b,0,.8)):(l.pose=x>.3?j.rear:function(e){let{asset:t}=e.actor.model,n=to.get(t);if(!n){let[r,i,a]=t.header.landmarks.eye.c;to.set(t,n=s({py:-.6,pz:-.3,p0:-.76,p1:.3,p2:.26,p3:.24,p4:.42,short:.2,handDown:0,toMouth:1,...eo(e)?{mx:r+.42,my:i-.75,mz:a+.3}:{mx:r+.18,my:i+.68,mz:a+.35},curl:.1,hp:.2,fz:1.2,spread:.4,earBack:1,earFold:.3,breathRate:5,breath:1.3}))}return n}(l),x<.3&&!eo(l)&&l.gaze.set(l.x+Math.sin(c)*.075,0,l.z+Math.cos(c)*.075),l.wink=eo(l)?[0,0]:t.side>0?[1-x,1-F(a,o+.26,o+.32)]:[1-F(a,o+.26,o+.32),1-x],l.anim.signal.shiver=1-x,l.anim.overlay.cock=.25*x*t.side,l.puff=.5*(1-x),a>o+.3&&l.gaze.set(r.px,.05,r.pz)),t.once(`squish`,u>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`boom`,ra[t.level-1]),e.sound(`squeak`,.8),v(t,r,.8,c),e.press(f(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of p.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`paw-pat`,.8),v(t,r,.3,c)});return d-.3*m}:X?function(t,r,a,o,s){let{you:c,t:l}=t,d=na[t.level-1]===1?[o+.27]:[o+.2,o+.35],p=Math.max(0,...d.map(e=>ie(a,e-.14,e+.01))),m=F(a,o-.06,o),_=ne(c),y=E(h(l,.094*_,.066*_,o-.05),-.002,m)+.015*p;if(m<.6)g(c,l);else{let e=E(1,.12,F(a,o+.07,o+.13));c.pose=ca,c.tempo=14,c.wink=[Math.max(e,p*.9),Math.max(e,p*.9)],c.anim.signal.cheeks=.8-.4*p,c.anim.talk=a<o+.12?.9:.15,c.hands(1,la),u(c,.42*m*(1-.35*p))}n.put({x:r.px,y,z:r.pz,yaw:r.yaw,tilt:.1*(1-m),roll:.01*Math.sin(l*61)*(1-m),size:r.big,open:E(.2,1,m)*(1-.8*p),curl:.12*(1-m)+.2*p,arm:[-r.ys*.3,1,-r.yk*.3]}),n.over(c.x,c.z,.05*c.size,m*.02*_),i.put(r.px,y,r.pz,r.yaw,r.big),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-squish`,1),e.sound(`boom`,ra[t.level-1]),e.sound(`squeak`,.8),v(t,r,1,s),e.press(f(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of d.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`squeak`,.4),e.sound(`paw-pat`,.5),v(t,r,.3,s)});return m-.35*p}:function(t,r,a,o,s){let{you:c,t:l}=t,u=ne(c),d=F(a,o+.17,o+.26),p=[o+.3,o+.42],m=Math.max(...p.map(e=>ie(a,e-.12,e)),0),_=F(a,o-.05,o),y=E(h(l,.108*u,.1*u,o-.05),.09*u,_)+.02*m*u-.008*d*(1-m);g(c,l),c.lift=-.007*_*c.size,d>.3&&(c.anim.signal.shiver=0,c.hands(1-.6*d,[2.2,3.3,1.8])),c.wink=a<o+.17?[.75,.75]:[.9-.8*m,.9-.8*m],c.anim.overlay.sink=-.25*d*(1-m),n.put({x:r.px,y,z:r.pz,yaw:r.yaw,tilt:.42,curl:-.1,size:r.big,open:E(.4,1,_),roll:.012*Math.sin(l*67)*(1-d),arm:[-r.ys*.6,1,-r.yk*.6]}),i.put(r.px,y*.6,r.pz,r.yaw,r.big),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`squeak`,.6),v(t,r,.7,s),e.press(f(r.px,r.pz,r.yaw,r.big),.42)});for(let[n,r]of p.entries())t.once(`pat${n}`,a>r,()=>e.sound(`paw-pat`,.7));return .75-.3*m})(t,A,ee,w,r);d(c,E(.35,1,re),Y),c.gaze.set(V,.03,H);let oe=C?0:Math.min(.03,.25-Math.hypot(c.x,c.z));oe>0&&(c.x-=K*oe,c.z-=q*oe),C&&a.hide(c),n.flush.value=.12,e.sunlight(r+.6*Y,.5),e.dim(.12);let se=C?0:((c.x-b)*m-(c.z-x)*p)*.32,ce=C&&X?.5*(1-y):0;o(`squash`,sa,oa.set(b+m*se+(V-b)*ce,P,x-p*se+(H-x)*ce),2*te,{ease:9,deep:.12,focus:{x:b,y:.03,z:x}}),e.lamp(b+(p*.07-m*.03*Y)*D,.055*D,x+(m*.07+p*.03*Y)*D,di,.012*D*D),t.once(`purr`,_>w+.12,()=>e.sound(`paw-purr`,1));return}t.once(`lift`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep()});let nt=b((_-$)/.13);nt<1&&n.put({x:V,y:.13+.5*nt**1.2,z:H,yaw:N,size:J,open:.6,curl:.3*nt,tilt:.2*nt,arm:C?[U*.25,1,L*.25]:[-U*.35,1,-L*.35]}),r.put(V,H,N,J,t.out===`block`?.45:1);let rt=Z?N+Y*(C?-.4:.1):C?tt+.12*Y:N-.25*Y,[it,at]=[Math.sin(rt),Math.cos(rt)];if(X){let[n,r,i]=[$+.05,$+.33,$+.44],a=rt-.3*Y;t.once(`peel`,!0,()=>{l.place(V,H,a,e.arena.ground),l.grow=D});let o=b((_-n)/(r-n)),s=_<i?0:oe(_,i,i+.24),c=1-o;l.x=V+at*.02*Math.sin(o*8)*c,l.z=H-it*.02*Math.sin(o*8)*c,l.yaw=a,l.spin=(O(a,N)+(C?0:aa*Y))*c,l.roll=.55*Math.sin(o*9+.6)*c,l.pitch=.4*Math.sin(o*7)*c,l.lift=(C?.15:.1)*(1-o**1.5)+.007*J*(1-s);let d=.08+.92*te(_,i+.1,i+.14,i+.17,i+.23);l.pose=ca,l.tempo=_<i?14:6,l.hands(1,la),l.legs(1,ua),l.wink=_<r?[0,0]:[d,d],_>i?l.gaze.copy(e.camera.position):l.gaze.set(V+Math.sin(a)*.3,.02,H+Math.cos(a)*.3),s<.999&&u(l,1-s),l.lift+=.014*ie(_,i,i+.13),t.once(`flop`,_>r,()=>{e.sound(`paw-pat`,.8),e.kick(26,V,H,0,.16,.16)}),t.once(`boing`,_>i,()=>e.sound(`paw-boing`,1))}else if(Z){let t=F(_,$+.34,$+.46);l.x=ae,l.z=R,l.yaw=rt+.75*Y,l.pose=j.rear,l.tempo=4,t<.5?l.gaze.set(V,.03,H):l.gaze.copy(e.camera.position),l.wink=[t*.55,t*.55],l.anim.talk=.5*t,l.anim.overlay.sink=-.3*t}else g(l,_),l.x=V,l.z=H,l.yaw=rt+Y*E(1.5,.25,F(_,$,$+.35)),l.gaze.copy(e.camera.position),l.wink=[1-F(_,$+.28,$+.36),1-F(_,$+.36,$+.44)];let ot=$+.46,st=F(_,$+.02,$+.16),ct=F(_,ot+.08,ot+.16),[lt,ut]=[c.anim.headWorld,c.anim.headForward];oa.set(lt.x+ut.x*.026*c.size,lt.y-.008*c.size,lt.z+ut.z*.026*c.size);let dt=Y>0?`R`:`L`,Q=[.95,.5,1.7],en=ct>.3?[1.7,-.4,-2]:I(c,oa,dt);c.pose=le.proud,c.tempo=4,dt===`R`?c.hands(Math.max(st,.2),en,Q):c.hands(Math.max(st,.2),Q,en),ct>.3?c.gaze.copy(e.camera.position):_>$+.18?c.gaze.copy(oa):c.gaze.set(V,.01,H),c.wink=[0,0],c.puff=.6*F(_,ot,ot+.04),c.lift=.018*ie(_,ot,ot+.12),t.once(`oh`,_>ot,()=>e.sound(`gasp`,.8)),e.sunlight(tt+2.1*Y,.55);let tn=Z&&C?.5:1,nn=[[-.115,.02],[.115,.02],[0,.125],[0,-.075]].map(([e,t])=>[V+(e*L+t*U)*J*tn,0,H+(t*L-e*U)*J*tn,.012]),rn=X?[]:[[l.x,.045*l.size,l.z,.045*l.size]];e.frame(`print`,[...nn,...rn,[c.shown.x,.118*ne(c),c.shown.z,.012],[c.shown.x,.05*T,c.shown.z,(P(c)?.068:.034)*T]],{az:rt,el:C?Z?.62:.86:.8,fov:C?58:34,pad:C?.03:.05,up:C?Z?-.12:-.08:0,ease:7,deep:.3}),e.lamp(l.x+it*.13,.12,l.z+at*.13,di,.018)},after(e,t){p();let{px:n,pz:i,yaw:a,big:o}=m(e),s=1-F(t,.05,.9);return r.put(n,i,a,o,s*(e.out===`block`?.45:1)),s>.02},rest:p}}export{lo as default};