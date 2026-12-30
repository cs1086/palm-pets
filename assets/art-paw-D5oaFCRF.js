import{$i as E,Al as o,Ar as d,Bi as e,Ci as i,Cl as a,Cn as t,Di as s,Dl as c,Fi as l,Fr as u,Hr as n,Ir as f,Jr as p,Ol as m,Si as h,Ti as g,Ui as _,Vi as v,_a as y,ba as b,cn as x,ha as S,hn as C,ka as w,kl as T,on as r,ps as ee,rr as D,sn as te,wl as O,ya as k}from"./index-DLll3EDQ.js";import{b as A}from"./show-RdrpkZgD.js";import{t as j}from"./sim-C3kjBwd-.js";import{D as ne,I,J as N,K,L as re,P as ie,Q,T as ae,V as oe,W as se,Y as M,Z as L,_ as ce,d as le,g as R,o as ue,q as de,v as V,w as B,z}from"./arts-C8ccOdD_.js";import{r as H}from"./duel-BPxB74mL.js";import{n as et,t as tt}from"./room-CU-5PXHf.js";function U(e,t,n,r,i,a,o=0,s=0){let[c,l,u,d]=[Math.sin(o),Math.cos(o),Math.sin(s),Math.cos(s)],f=Math.min(r,i,a);return(o,s,p)=>{let m=o-e,h=s-t,g=p-n,_=(m*l-g*c)/r,v=m*c+g*l,y=(h*d-v*u)/i,b=(v*d+h*u)/a,x=Math.sqrt(_*_+y*y+b*b),S=Math.sqrt(_*_/(r*r)+y*y/(i*i)+b*b/(a*a));return S<1e-6?-f:x*(x-1)/S}}function W(e,t,n,r,i,a,o,s){let[c,l,u]=[i-e,a-t,o-n],d=1/(c*c+l*l+u*u);return(i,a,o)=>{let f=i-e,p=a-t,m=o-n,h=Math.min(1,Math.max(0,(f*c+p*l+m*u)*d)),g=f-c*h,_=p-l*h,v=m-u*h;return Math.sqrt(g*g+_*_+v*v)-(r+(s-r)*h)}}var G=(e,t,n)=>{let r=Math.max(0,n-Math.abs(e-t))/n;return Math.min(e,t)-r*r*n*.25},P=[[-.0865,.036,-.4,.97],[-.0345,.0865,-.11,1.03],[.0355,.088,.1,1.04],[.0875,.034,.38,.96]],nt=P.map(([e,t,n])=>[e*.76-Math.sin(n)*.012,.05,t-Math.cos(n)*.045]),q=[0,.088,-.045],J=(()=>{let[e,t]=[.86,-.3],n=Math.hypot(e,t);return[0,e/n,t/n]})(),Y=P.map(([e,t,n,r])=>{let[i,a]=[Math.sin(n),Math.cos(n)],o=U(e+i*.006,.0435,t+a*.004,.0392*r,.0365*r,.0465*r,n,.12),s=W(e-i*.01,.056,t-a*.012,.0365*r,e*.7,.092,t-.056,.042);return(e,t,n)=>G(o(e,t,n),s(e,t,n),.024)}),X=U(0,.062,-.012,.104,.049,.066),rt=U(0,.07,.012,.105,.046,.07,0,-.42),it=W(0,.09,-.022,.081,0,.19,-.066,.079),at=W(0,.19,-.066,.079,0,.98,-.34,.112),ot=P.map(([e,t,n,r])=>U(e,.0185,t,.0232*r,.0185,.0312*r,n,.03)),Z=[U(0,.021,-.002,.0475,.021,.0345),U(-.0385,.0215,-.0335,.0258,.0205,.0262,.32),U(0,.0215,-.0395,.0272,.0213,.0272),U(.0385,.0215,-.0335,.0258,.0205,.0262,-.32)],st=U(0,.142,-.1235,.0145,.0185,.0135,0,.36),ct=(e,t,n)=>{let r=Y[0](e,t,n);for(let i=1;i<4;i++)r=G(r,Y[i](e,t,n),.005);return-G(-G(-G(-G(G(X(e,t,n),rt(e,t,n),.03),Math.min(it(e,t,n),at(e,t,n)),.045),t-.0175,.016),r,.022),lt(e,t,n)-.0012,.006)},lt=(e,t,n)=>{let r=G(G(Z[1](e,t,n),Z[3](e,t,n),.004),Z[2](e,t,n),.007);return G(Z[0](e,t,n),r,.012)},ut=(e,t,n)=>{let r=9;for(let i of ot)r=Math.min(r,i(e,t,n));return r},F=(e,t,n)=>Math.min(lt(e,t,n),st(e,t,n),ut(e,t,n)),dt=(e,t,n,r,i,a=.0012)=>{let o=e(t+a,n,r)-e(t-a,n,r),s=e(t,n+a,r)-e(t,n-a,r),c=e(t,n,r+a)-e(t,n,r-a),l=1/Math.max(1e-9,Math.hypot(o,s,c));i[0]=o*l,i[1]=s*l,i[2]=c*l};function*en(e,t,n,r,i=e=>e){let[a,o,s]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),c=new Float32Array(a*o*s),l=r*4*.95,u=Float32Array.from({length:o},(e,n)=>i(t[1]+n*r));for(let n=0;n<o;n+=4){for(let i=0;i<s;i+=4)for(let d=0;d<a;d+=4){let[f,p,m]=[Math.min(a,d+4),Math.min(o,n+4),Math.min(s,i+4)],h=(u[p-1]-u[n])/2,g=e(t[0]+(d+1.5)*r,u[n]+h,t[2]+(i+1.5)*r),_=Math.abs(g)<l+h;for(let s=i;s<m;s++)for(let i=n;i<p;i++)for(let n=d;n<f;n++)c[(s*o+i)*a+n]=_?e(t[0]+n*r,u[i],t[2]+s*r):g}yield}let d=new Int32Array(a*o*s).fill(-1),f=[],p=[],m=(e,t,n)=>(n*o+t)*a+e,h=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],g=new Float32Array(8);for(let e=0;e<s-1;e++){for(let n=0;n<o-1;n++)for(let o=0;o<a-1;o++){let a=0;for(let t=0;t<8;t++)g[t]=c[m(o+(t&1),n+(t>>1&1),e+(t>>2))],g[t]<0&&(a|=1<<t);if(!a||a===255)continue;let[s,l,u,_]=[0,0,0,0];for(let[e,t]of h){if((a>>e&1)==(a>>t&1))continue;let n=g[e]/(g[e]-g[t]);s+=(e&1)+((t&1)-(e&1))*n,l+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,u+=(e>>2)+((t>>2)-(e>>2))*n,_++}d[m(o,n,e)]=f.length/3,f.push(t[0]+(o+s/_)*r,i(t[1]+(n+l/_)*r),t[2]+(e+u/_)*r);let v=a&1;for(let[t,r,i]of[[1,2,4],[2,4,1],[4,1,2]]){if((a>>t&1)===v||(r===1||i===1?o:1)===0||(r===2||i===2?n:1)===0||(r===4||i===4?e:1)===0)continue;let s=(t,r)=>d[m(o-((t|r)&1),n-((t|r)>>1&1),e-((t|r)>>2))],[c,l,u,f]=[s(0,0),s(r,0),s(r,i),s(i,0)];v?p.push(c,l,u,c,u,f):p.push(c,u,l,c,f,u)}}e%8==7&&(yield)}let _=new Float32Array(f.length),v=[0,0,0];for(let t=0;t<f.length;t+=3)dt(e,f[t],f[t+1],f[t+2],v),_.set(v,t),t%3e3==0&&(yield);return{at:new Float32Array(f),normal:_,index:new Uint32Array(p)}}function tn(e,t,n,r){let i=rn(t,n);r[4]=o(-.012,.075,i);let a=9;for(let r=0;r<4;r++)a=Math.min(a,nn[r]=Y[r](e,t,n));let s=0;for(let e=0;e<4;e++)s+=nn[e]=Math.exp((a-nn[e])/.0065);for(let t=0;t<4;t++){let[i,,a]=nt[t],c=P[t][2];r[t]=nn[t]/s*o(-.012,.032,(e-i)*Math.sin(c)+(n-a)*Math.cos(c))*(1-r[4])}}var nn=[0,0,0,0],rn=(e,t)=>(e-q[1])*J[1]+(t-q[2])*J[2],an=(e,t,n)=>Math.min(ct(e,t,n),F(e,t,n)),on=(e,t,n,r,i,a,o=1)=>{let s=1;for(let[c,l]of[[.005,.3],[.012,.32],[.026,.3],[.05,.22]]){let u=c*o;s-=l*Math.max(0,u-an(e+r*u,t+i*u,n+a*u))/u}return O(s)};function sn(e,t,[n,r,i],a,s,l,u=[0,0,0]){let[d,f,p]=[-J[0]*a[4],-J[1]*a[4]-.25*(1-a[4]),-J[2]*a[4]+.8*(1-a[4])];for(let e=0;e<4;e++)d+=Math.sin(P[e][2])*a[e]*1.4,p+=Math.cos(P[e][2])*a[e];if(s>0){let n=o(-.02,-.055,t),[r,i]=[e+.03*(m(e*60,t*60,5)-.5),t-.016],a=Math.max(.004,Math.hypot(r,i));d=c(d,c(r/a,-e*5,n),s),f=c(f,0,s),p=c(p,c(i/a,1,n),s)}d+=u[0],f+=u[1],p+=u[2];let h=d*n+f*r+p*i;[d,f,p]=[d-n*h,f-r*h,p-i*h];let g=1/Math.max(1e-6,Math.hypot(d,f,p));l[0]=d*g,l[1]=f*g,l[2]=p*g}var cn=(e,t)=>o(.3,-.4,t)*o(.085,.05,e),ln=[[.72,.6,.5],[.92,.89,.84]],un=[[.62,.48,.36],[.9,.8,.66]],dn=[[.5,.29,.14],[.7,.36,.13]],er=[[.32,.13,.05],[.4,.125,.026]];function tr(e,t,n,r,i,a){let s=rn(t,n),l=Math.atan2(e,(n-q[2])*J[1]-(t-q[1])*J[2]),[u,d]=[Math.sin(l),Math.cos(l)],f=.112+.05*(m(u*1.6+4,d*1.6,1.5)-.5)+.02*(m(u*6,d*6+9,s*30)-.5),p=o(f-.007,f+.009,s),h=s/.062+.55*m(u*1.4,d*1.4+5,s*7)+.16*u,g=Math.abs(h-Math.floor(h)-.5)*2,_=o(.4,.66,g)*o(.26,.46,m(u*2.1+7,d*2.1,s*15));for(let e=0;e<3;e++){let t=c(ln[i][e],un[i][e],r);a[e]=c(t,c(dn[i][e],er[i][e],_),p)}}var nr=512;function rr(e){let[t,n]=[1/0,-1/0];for(let r of e)[t,n]=[Math.min(t,r),Math.max(n,r)];let r=e=>Math.floor((e-t)/(n-t)*4095),i=new Uint32Array(4097);for(let t of e)i[r(t)+1]++;for(let e=0;e<4096;e++)i[e+1]+=i[e];let a=new Uint32Array(e.length);for(let t=0;t<e.length;t++)a[i[r(e[t])]++]=t;return a}function*ir(e,t,n){let r=yield*en(ct,[-.15,-.004,-.46],[.15,.405,.16],e,e=>e<.15?e:.15+(e-.15)*3.2),i=yield*en((e,t,n)=>Math.max(F(e,t,n),t-.165),[-.125,-.004,-.146],[.125,.168,.13],e*.62),[a,s]=[r.at.length/3,i.at.length/3],l=new Float32Array((a+s)*3),d=new Float32Array((a+s)*3);l.set(r.at),l.set(i.at,a*3),d.set(r.normal),d.set(i.normal,a*3);let p=new Uint8Array((a+s)*4),h=new Uint8Array((a+s)*4),g=new Uint8Array((a+s)*4),_=new Int8Array((a+s)*4),v=[0,0,0],y=[0,0,0,0,0],b=[0,0,0],x=new Uint8Array(a+s);for(let e=0;e<a+s;e++){let[t,n,r]=[l[e*3],l[e*3+1],l[e*3+2]],[i,s,c]=[d[e*3],d[e*3+1],d[e*3+2]],u=e>=a;tn(t,n,r,y);let f=u?ct(t,n,r):F(t,n,r);x[e]=+(f<-.005);for(let t=0;t<4;t++)p[e*4+t]=Math.round(y[t]*255);h[e*4]=u?255:0,h[e*4+1]=Math.round(y[4]*255),h[e*4+2]=Math.round(on(t,n,r,i,s,c)*255),h[e*4+3]=Math.round((u?o(-.001,.0085,f):o(.014,.001,f))*255),tr(t,n,r,u?0:ar(t,n,r,s),0,b);for(let t=0;t<3;t++)g[e*4+t]=Math.round(Math.sqrt(b[t])*255);sn(t,r,[i,s,c],y,cn(n,s),v);for(let t=0;t<3;t++)_[e*4+t]=Math.round(v[t]*127);e%1500==0&&(yield)}let S=[];for(let[e,t]of[[r.index,0],[i.index,a]])for(let n=0;n<e.length;n+=3){let[r,i,a]=[e[n]+t,e[n+1]+t,e[n+2]+t];x[r]&&x[i]&&x[a]||S.push(r,i,a)}let C=new f;C.setAttribute(`position`,new u(l,3)),C.setAttribute(`normal`,new u(d,3)),C.setAttribute(`aToes`,new u(p,4,!0)),C.setAttribute(`aOwn`,new u(h,4,!0)),C.setAttribute(`aInk`,new u(g,4,!0)),C.setAttribute(`aNap`,new u(_,4,!0)),C.setIndex(S);let w=T(41),E=new Float64Array(r.index.length/3),ee=0;for(let e=0;e<E.length;e++){let[t,n,i]=[r.index[e*3]*3,r.index[e*3+1]*3,r.index[e*3+2]*3],[a,s,l]=[r.at[n]-r.at[t],r.at[n+1]-r.at[t+1],r.at[n+2]-r.at[t+2]],[u,d,f]=[r.at[i]-r.at[t],r.at[i+1]-r.at[t+1],r.at[i+2]-r.at[t+2]],p=Math.hypot(s*f-l*d,l*u-a*f,a*d-s*u),m=rn(r.at[t+1],r.at[t+2]),h=F((r.at[t]+r.at[n]+r.at[i])/3,(r.at[t+1]+r.at[n+1]+r.at[i+1])/3,(r.at[t+2]+r.at[n+2]+r.at[i+2])/3);ee+=p*c(1,.2,o(.06,.4,m))*(h<0?0:1),E[e]=ee}let D=new Uint32Array(nr*3*Math.ceil(t/nr)*4),te=new Float32Array(D.buffer),k=new Uint8Array(D.buffer),A=new Int8Array(D.buffer),[j,ne]=[new Float32Array(t),new Float32Array(t)],I=(e,t)=>A[e]=Math.round(O(t,-1,1)*127),N=(e,t)=>k[e]=Math.round(O(t)*255),K=0;for(let e=0;e<t;e++){let i=(e+w.next())/t*ee;for(;K<E.length-1&&E[K]<i;)K++;let[a,s,l]=[r.index[K*3]*3,r.index[K*3+1]*3,r.index[K*3+2]*3],[u,d]=[w.next(),w.next()];u+d>1&&([u,d]=[1-u,1-d]);let f=(e,t)=>e[a+t]*(1-u-d)+e[s+t]*u+e[l+t]*d,[p,h,g]=[f(r.at,0),f(r.at,1),f(r.at,2)];for(let e=0;e<6&&F(p,h,g)<4e-4;e++)[u,d]=[w.next(),w.next()],u+d>1&&([u,d]=[1-u,1-d]),[p,h,g]=[f(r.at,0),f(r.at,1),f(r.at,2)];let[_,x,S]=[f(r.normal,0),f(r.normal,1),f(r.normal,2)],C=1/Math.hypot(_,x,S);[_,x,S]=[_*C,x*C,S*C],tn(p,h,g,y);let[T,D,k,A]=[w.next(),w.next(),w.next(),w.next()],re=rn(h,g),ie=o(.08,.45,re),Q=cn(h,x),ae=on(p,h,g,_,x,S,1.6),oe=F(p,h,g),se=o(.012,.001,oe)*o(.09,.05,h),M=ar(p,h,g,x),[L,ce,le]=[m(p*42,h*42,g*42+3)-.5,m(p*42+9,h*42,g*42)-.5,m(p*42,h*42+7,g*42)-.5],R=.2+1.1*M+.3*Q,ue=.24+.18*Math.max(Q,M);sn(p,g,[_,x,S],y,Q,v,[L*R+(T-.5)*ue,ce*R+(D-.5)*ue,le*R+(k-.5)*ue]);let[de,V,B]=v,z=c(c(c(.025,.0185,Q),.0235,M),.0125,se*(1-M))*c(1,1.5,ie)*c(.72,1.22,A);z*=c(1,c(.5,1,o(.2,.65,ae)),1-Q);let H=O(c(c(.1,.42,Q),.7,M)+(D-.5)*.18),et=z;if(oe<.035&&k>.12){let e=c(1.25,.5,H),[t,n]=[Math.cos(e),Math.sin(e)];for(let e=0;e<4&&F(p+(_*t+de*n)*z,h+(x*t+V*n)*z,g+(S*t+B*n)*z)<.0012;e++)z*=.72}let tt=c(.0011,.0024,ie)*c(.75,1.3,k)*n*c(.4,1,z/et),U=c(.0078,.015,ie),[W,G,P]=[Math.floor(p/U),Math.floor(h/U),Math.floor(g/U)],nt=e=>m(W*7.31+e*3.1,G*5.77+e,P*9.13-e),q=[(W+nt(1))*U-p,(G+nt(2))*U-h,(P+nt(3))*U-g];j[e]=h,ne[e]=-g;let J=e*12;te.set([p,h,g,z],J);let Y=J*4+16;I(Y,_),I(Y+1,x),I(Y+2,S),I(Y+3,w.next()*2-1),I(Y+4,de),I(Y+5,V),I(Y+6,B),I(Y+7,H);for(let e=0;e<4;e++)N(Y+8+e,y[e]);tr(p,h,g,M,0,b);for(let e=0;e<3;e++)N(Y+12+e,Math.sqrt(b[e]));let X=.62*m(p*105,h*105,g*105)+.38*m(p*260+5,h*260,g*260);N(Y+15,ae*c(.62,1,o(.28,.66,X)));for(let e=0;e<3;e++)I(Y+16+e,q[e]/.016);I(Y+19,c(c(.3,.5,Q),.75,M)),tr(p+de*z*.6,h+V*z*.6,g+B*z*.6,M,1,b);let rt=c(.8,1.08,T)*.9;for(let e=0;e<3;e++)N(Y+20+e,Math.sqrt(Math.min(1,b[e]*rt)));N(Y+23,y[4]),N(Y+24,tt/.008),N(Y+25,M),N(Y+26,Q),N(Y+27,se),e%1200==0&&(yield)}return{geometry:C,strands:D,lines:[rr(j),rr(ne)]}}var ar=(e,t,n,r)=>o(.25,-.35,r)*o(.05,.03,t)*o(-.03,.02,n)*o(.108,.082,n)*o(.075,.045,Math.abs(e))*o(.0015,.008,F(e,t,n)),or=`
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
${t}
${r}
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
`,[cr,lr,ur,dr,ei]=[new e,new e,new k,new k,new k],[ti,ni,ri]=[new k(1,0,0),new k(0,1,0),new k(0,0,1)],[ii,ai]=[new h,new h],oi=new k(...J),si=class e{skin;fur;bones=Array.from({length:6},()=>new h().makeTranslation(0,-9,0));u={uPaw:{value:this.bones},uFloor:{value:new b(0,.0022,.55,0)},uLump:{value:new b(0,0,.05,0)}};flush={value:0};kit;constructor(e,t,{geometry:n,strands:r,lines:a}){this.kit=e;let o=e.keep(new s({roughness:.9}));o.userData.paw=this.u,o.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u,{uFlush:this.flush}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
          attribute vec4 aToes, aOwn, aInk, aNap; varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed;
          ${or}`).replace(`#include <beginnormal_vertex>`,`
          mat4 paw = pawSkin(aToes, aOwn.y);
          vec3 objectNormal = normalize(mat3(paw)*normal);
          float pressed; vec3 placed = pawPress((paw*vec4(position, 1.)).xyz, objectNormal, pressed);
          objectNormal = normalize(mix(objectNormal, vec3(0., -1., 0.), pressed*.8*step(objectNormal.y, 0.)));
          vRest = position; vOwn = aOwn; vInk = aInk.rgb*aInk.rgb; vNap = aNap.xyz; vPressed = pressed;`).replace(`#include <begin_vertex>`,`vec3 transformed = placed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed; uniform float uFlush; uniform vec4 uFloor;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${D}`).replace(`#include <color_fragment>`,`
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
          reflectedLight.indirectDiffuse += blood*uFlush*(.35 + .65*pow(1. - abs(dot(normal, geometryViewDir)), 2.));`)},o.customProgramCacheKey=()=>`duel-paw`,this.skin=e.add(new i(e.keep(n),o)),this.skin.frustumCulled=!1,this.skin.castShadow=this.skin.receiveShadow=!0;let c=e.keep(new g({depthPacking:v}));c.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aToes, aOwn;
${or}`).replace(`#include <begin_vertex>`,`mat4 paw = pawSkin(aToes, aOwn.y); float pressed; vec3 transformed = pawPress((paw*vec4(position, 1.)).xyz, normalize(mat3(paw)*normal), pressed);`)},c.customProgramCacheKey=()=>`duel-paw-shade`,this.skin.customDepthMaterial=c;let l=e.keep(new p(r,nr*3,r.length/4/(nr*3),_,y));l.internalFormat=`RGBA32UI`,l.needsUpdate=!0;let m=e.low?2:3,h=t.actor.model.hair,w=e.keep(new E({vertexShader:sr,fragmentShader:h.meshes[0].material.fragmentShader,lights:!0,side:2,alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...S.clone(d.lights),...this.u,uStrand:{value:l},uKnots:{value:new k(m*2+1,1/(m*2+1),1/m)},uHeight:{value:900},uSway:{value:new k},uSH:{value:e.arena.ambient.c},uPool:{value:x},uCover:{value:te},uSpark:{value:C.at},uSparkLit:{value:C.color},uGlint:{value:new b(.05,110,.9,7)}}}));this.fur=e.add(new i(e.keep(function(e,t){let n=t*2+1,r=new Uint32Array(e.length*e[0].length*(t*2-1)*3),i=0;for(let a of e)for(let e of a)for(let a=0,o=e*n;a<t;a++,o+=2)r[i++]=o,r[i++]=o+1,a<t-1&&(r[i++]=o+3,r[i++]=o,r[i++]=o+3),r[i++]=o+2;let a=new f;return a.setIndex(new u(r,1)),a}(a,m)),w)),this.fur.frustumCulled=!1,this.fur.renderOrder=-19,this.skin.renderOrder=-18,this.fur.receiveShadow=!0}static async make(t,n){let{low:r,rich:i}=t;return new e(t,n,await w(r?ir(.0075,9e3,2.6):i<1?ir(.0055,3e4,1.4):ir(.0048,56e3,1)))}put(e){let{bones:t}=this;this.skin.visible=this.fur.visible=!0,this.shown(!0),this.fur.material.uniforms.uHeight.value=this.kit.stage.inner.y,li(e,cr);let n=t[4].compose(dr.set(e.x,e.y,e.z),cr,ur.setScalar(e.size)),[r,i]=[e.open??0,e.curl??0];for(let e=0;e<4;e++){let a=P[e][2];lr.setFromAxisAngle(ni,a*.62*r).multiply(ci.setFromAxisAngle(ei.set(Math.cos(a),0,-Math.sin(a)),i)),ui(n,nt[e],lr,t[e])}e.arm?(dr.set(...e.arm).normalize().applyQuaternion(li(e,cr).invert()),lr.setFromUnitVectors(oi,dr)):lr.identity(),ui(n,q,lr,t[5]),dr.copy(this.kit.arena.camera.position).applyMatrix4(ii.copy(n).invert());let a=this.fur.geometry.index.count/2;this.fur.geometry.setDrawRange(dr.z>-dr.y?a:0,a)}shown(e){let t=this.skin.material;t.colorWrite=t.depthWrite=e}ghost(){this.fur.visible=!1,this.shown(!1)}over(e,t,n,r){this.u.uLump.value.set(e,t,n,r)}sway(e,t,n){this.fur.material.uniforms.uSway.value.set(e,t,n)}at(e,t,n,r,i=4){return r.set(e,t,n).applyMatrix4(this.bones[i])}hide(){this.skin.visible=this.fur.visible=!1,this.u.uLump.value.w=0,this.flush.value=0,this.sway(0,0,0)}},ci=new e,li=(e,t)=>t.setFromAxisAngle(ni,e.yaw).multiply(lr.setFromAxisAngle(ti,-(e.tilt??0))).multiply(lr.setFromAxisAngle(ri,e.roll??0)).multiply(lr.setFromAxisAngle(ni,e.spin??0));function ui(e,[t,n,r],i,a){ii.makeTranslation(t,n,r).multiply(ai.makeRotationFromQuaternion(i)).multiply(ai.makeTranslation(-t,-n,-r)),a.multiplyMatrices(e,ii)}var di=new n(`#ffd9a8`),ea=new n(`#cdb799`),ta=[.95,1.06,1.18],na=[1,2,2],ra=[.5,.75,1],[ia,$]=[1.84,2.54],aa=Math.PI*2,[oa,sa]=[new k,new k],ca=ee({py:-1.12,p0:-.04,p1:.08,p2:.04,p3:.1,p4:0,flat:1,spread:.62,tuck:-.9,fz:-.6,earBack:.5,earFold:.25,lid:.5,jaw:.16,breathRate:1.4,breath:1.2}),[la,ua]=[[2.5,-.9,2.6],[2.2,.2,-1.2]],da=ee({py:-.45,pz:-.05,p0:-.86,p1:.16,p2:.2,p3:.12,p4:.2,short:.14,handDown:0,hx:1.4,hy:1.6,hz:3,curl:0,hp:-.6,fz:1,spread:.4,earBack:.85,breathRate:4,breath:1.4}),eo=e=>e.actor.species.id===`dwarf-hamster`,to=new WeakMap,no=.0105,ro=j-.018,[io,ao]=[-.172,-.132];function*oo(e){let[t,n]=[Math.round(.344/e)+1,Math.round(.312/e)+1],[r,i,a]=[new Float32Array(t*n),new Float32Array(t*n).fill(1),new Uint8Array(t*n)],s=new Float32Array(t*n*3),l=new Float32Array(t*n*3);for(let u=0;u<n;u++){for(let n=0;n<t;n++){let[d,f,p]=[io+n*e,ao+u*e,u*t+n],h=.8+.42*m(d*70,f*70,3),g=F(d,no,f);if(a[p]=+(g<.05),l[p*3+2]=o(.042,.02,g),g>0)r[p]=no*(1+g/.006*.34*Math.exp(1-g/.006))*o(.052,.012,g)*h;else{let e=0;for(let t=0;t<9;t++){let t=F(d,e,f);if(t<1e-4)break;e+=t}r[p]=no*O(e/no)**1.25*c(1,h,.5),i[p]=1-.55*Math.exp(g/.007)}s.set([d,r[p],f],p*3)}u%6==5&&(yield)}let d=[];for(let i=0;i<n;i++)for(let o=0;o<t;o++){let s=i*t+o;l[s*3]=(r[i*t+Math.min(t-1,o+1)]-r[i*t+Math.max(0,o-1)])/(2*e),l[s*3+1]=(r[Math.min(n-1,i+1)*t+o]-r[Math.max(0,i-1)*t+o])/(2*e),i<n-1&&o<t-1&&a[s]+a[s+1]+a[s+t]+a[s+t+1]&&d.push(s,s+t,s+t+1,s,s+t+1,s+1)}let p=new f;return p.setAttribute(`position`,new u(s,3)),p.setAttribute(`normal`,new u(Float32Array.from({length:s.length},(e,t)=>+(t%3==1)),3)),p.setAttribute(`aSlope`,new u(l,3)),p.setAttribute(`aPit`,new u(i,1)),p.setIndex(d),{geometry:p,high:r,nx:t,nz:n,step:e}}var so=class{mesh;mould;rise={value:0};ground;flat;constructor(e,t){this.mould=t,this.ground=e.arena.ground,this.flat=e.arena.ground.height;let n=e.scene.children.find(e=>e.isMesh&&e.geometry.type===`CircleGeometry`)?.material,r=e.keep(n?n.clone():new s({color:`#a89a85`}));r.onBeforeCompile=(e,t)=>{n?.onBeforeCompile(e,t),e.uniforms.uRise=this.rise,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uRise; attribute vec3 aSlope; attribute float aPit; varying vec4 vHill;`).replace(`#include <begin_vertex>`,`
          // 木板裡面才有沙，再過去就沉到石板底下
          float toEdge = length((modelMatrix*vec4(position, 1.)).xz), pile = uRise*(1. - smoothstep(${ro.toFixed(3)}, ${j.toFixed(3)}, toEdge));
          vec3 transformed = vec3(position.x, position.y*pile + .0004 - .03*step(${(j+.006).toFixed(3)}, toEdge), position.z);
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
          reflectedLight.directDiffuse *= mix(1., vHill.z, .35);`)},r.customProgramCacheKey=()=>`duel-paw-print`,this.mesh=e.add(new i(e.keep(t.geometry),r)),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=!e.low,this.mesh.userData.sketch=[.62,.52,.4]}put(e,t,n,r,i){let{mesh:a,ground:s,mould:{high:l,nx:u,nz:d,step:f}}=this;a.visible=i>.02,a.position.set(e,0,t),a.rotation.y=n,a.scale.setScalar(r),this.rise.value=i;let[p,m]=[Math.sin(n)/r,Math.cos(n)/r];s.height=(n=0,a=0)=>{let[s,h]=[n-e,a-t],[g,_]=[(s*m-h*p-io)/f,(s*p+h*m-ao)/f],[v,y]=[Math.floor(g),Math.floor(_)];if(v<0||y<0||v>=u-1||y>=d-1)return 0;let[b,x,S]=[g-v,_-y,y*u+v];return c(c(l[S],l[S+1],b),c(l[S+u],l[S+u+1],b),x)*r*i*(1-o(ro,j,Math.hypot(n,a)))}}hide(){this.mesh.visible=!1,this.ground.height=this.flat}},co=class{mesh;u={uUnder:{value:new b(0,0,0,0)}};constructor(e){this.mesh=e.add(new i(e.keep(new l(.62,.62).rotateX(-Math.PI/2)),e.keep(new E({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:this.u,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform vec4 uUnder; varying vec2 vP;
        float blob(vec2 c, vec2 r){ return smoothstep(1.25, .35, length((vP - c)/(r + uUnder.x*.8))); }
        void main(){
          vec2 toe = vec2(.042, .05);
          float tips = max(max(blob(vec2(-.0865, .04), toe), blob(vec2(-.0345, .088), toe)), max(blob(vec2(.0355, .09), toe), blob(vec2(.0875, .038), toe)));
          float k = 1. - (1. - blob(vec2(0., -.018), vec2(.11, .085)))*(1. - .8*tips);
          gl_FragColor = vec4(mix(vec3(1.), vec3(.1, .075, .06), k*uUnder.y), 1.);
        }`})))),this.mesh.renderOrder=1,this.mesh.userData.skip=!0}put(e,t,n,r,i){this.mesh.visible=!0,this.mesh.position.set(e,.0012,n),this.mesh.rotation.y=r,this.mesh.scale.setScalar(i);let a=Math.max(0,t)/i;this.u.uUnder.value.set(a,.85*Math.exp(-a*9),0,0)}};async function lo(e,t){e.voice(`paw-loom`,.16,()=>{let[e,t]=[R(950),R(275)];return ce(1.3,(n,r)=>(e(V())-t(V()))*Math.sin(Math.PI*Math.min(1,r*1.05))**1.5)}),e.voice(`paw-press`,.16,()=>{let[e,t,n]=[R(440),R(1150),R(170)];return ce(.92,(r,i)=>{let a=V(),o=.8+.2*Math.sin(aa*7*r);return(e(a)*1.5*o+t(a)*.5*i-n(a)*1.5)*(.12+.88*i**1.7)*Math.min(1,r/.05,(1-i)*16)})}),e.voice(`paw-squish`,.144,B(.5,[`pad`,0,1,.77],[`pat`,14,.62,.91],[`air`,44,.35,.9])),e.voice(`paw-purr`,.078,ae(1.5,[`mat`])),e.voice(`paw-pat`,.117,B(.26,[`pad`,0,.92,1.02],[`flap`,7,.66],[`sand`,24,.27,.8])),e.voice(`paw-boing`,.099,B(.34,[`cork`,0,.51,.83],[`pat`,8,.74,.88],[`flap`,112,.42,1.15]));let n=await si.make(e,t),r=new so(e,await w(oo(e.low?.0045:e.rich<1?.003:.0023))),i=new co(e),o=new H;function s(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}let l=(t,n,r,i,a,o,s,c,l,u=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:l*(.75+Math.random()*.5),size:s,grow:u,color:ea,power:.4,opacity:c,drag:2.4,spin:.8-Math.random()*1.6}),u=new Map;function d(e,t){let n=e.actor.model.group.scale,r=u.get(e)??n.x;u.set(e,r),n.set(r*(1+.3*t),r*(1-.7*t),r*(1+.14*t))}function f(e,t,n){e.pose=ne.proud,e.tempo=4;let r=[c(1.9,1.1,t),c(3.3,-.4,t),c(1.9,5,t)],i=[.95,.5,1.7];n>0?e.hands(1,r,i):e.hands(1,i,r)}function p(e,t,n,r){let[i,a]=[Math.sin(n),Math.cos(n)],o=(o,s,c,l,u)=>({x:e+(o*a+s*i)*r,z:t+(s*a-o*i)*r,r:c*r,thin:l,angle:n+u});return[...P.map(([e,t,n,r])=>o(e,t,.027*r,.76,n)),o(0,-.002,.042,.72,Math.PI/2),o(-.0385,-.0335,.0225,.98,.32),o(0,-.0395,.0235,1,0),o(.0385,-.0335,.0225,.98,-.32)]}let m=()=>{o.back(),function(){for(let[e,t]of u)e.actor.model.group.scale.setScalar(t);u.clear()}(),n.hide(),i.mesh.visible=!1,r.hide()};function h(e){let{you:t,view:n,tall:r}=e,[i,a]=e.to[e.i],[o,s]=e.to[e.j],c=Math.atan2(o-i,s-a),[l,u]=[e.out===`hit`,e.out===`dodge`],d=ta[e.level-1]*O(1+(se(t)-1)*.4,.92,1.5),f=u?.2*d:l?.04*d:0,p=u?1.05:r?Math.PI:1.45,m=j-.105*d,h=(u?[0,.2,-.2,.4,-.4,.65,.9,1.2]:[0]).flatMap(e=>[n,-n].map(t=>{let i=c+t*(p+e),[a,l]=[Math.sin(i),Math.cos(i)],[d,h]=[o-a*f,s-l*f],g=o*a+s*l;return{side:t,yaw:i,ys:a,yk:l,px:d,pz:h,score:Math.min(u&&!r?0:.33,Math.sqrt(Math.max(0,g*g+(j-.02)**2-o*o-s*s))-g)-1.5*Math.max(0,Math.hypot(d,h)-m)-.07*Math.abs(e)+(t===n?.02:0)}})).reduce((e,t)=>t.score>e.score?t:e),g=Math.hypot(h.px,h.pz);g>m&&(h.px*=m/g,h.pz*=m/g);let _=.046*t.size*(re(t)?1.35:1),v=l?.152*d-_+.028*(t.grow-1):.035*d;return{...h,ex:o,ez:s,ox:h.px+h.ys*v,oz:h.pz+h.yk*v,way:c,ws:Math.sin(c),wk:Math.cos(c),big:d,head:_}}let g=(e,t,n,r)=>c(c(.2,t,L(e,ia,ia+.11)),n,L(e,ia+.11,r));function _(e,t){e.pose=da,e.tempo=5,e.hands(1,[2.2,3.3,1.8]),e.wink=[.3,.3],e.anim.talk=.7,e.anim.nuzzle.z=.05*Math.sin(t*47),e.anim.signal.shiver=.6}function v(t,n,r,i){e.shake(.55*r),e.jolt((.28+.14*t.level)*r),e.arena.excite=Math.max(e.arena.excite,.8*r),r>.6&&e.ring(n.px,n.pz,di,{speed:.9,far:.5,power:.35,wide:.05,push:.9}),function(t,n,r,i,a){for(let a=0;a<9;a++){let o=a/9*aa;e.kick(Math.round(6+30*i),t+Math.sin(o)*.1*r,n+Math.cos(o)*.1*r,o,.3+.35*i,.24+.22*i,.9)}for(let o=0;o<18*i*e.rich+3;o++){let e=a+.95+o*2.4%(aa-1.9),s=.115*r;l(t+Math.sin(e)*s,.005,n+Math.cos(e)*s,Math.sin(e)*(.24+.3*i),.04,Math.cos(e)*(.24+.3*i),.008,.26,.6)}}(n.px,n.pz,n.big,r*(.8+.2*t.level),i)}return{linger:2.4,play(t){let{me:l,you:u,t:y,dir:b,view:x,level:S,tall:C}=t,w=t.land[1];m();let[T,E]=[l.grow,u.grow],D=N([0,1],[w+.01,.12],[w+.09,1])(t),te=le(t,e,{tint:di,glow:.0046,dark:.55,ownOmen:!0,el:.02});if(y<.5){let r=b+x*(C?.55:Math.PI/2),[i,a]=[Math.sin(r),Math.cos(r)],o=c(1,Math.max(T,E),.6),[d,f]=[t.from[t.i],t.from[t.j]],[p,m]=[tt(T,d,f[0],f[1]),tt(E,f,d[0],d[1])],[h,g]=[(p[0]+m[0])/2,(p[1]+m[1])/2];e.sunlight(r);let _=e.arena.key.position,v=.657-.17*(o-1),w=-x*c(.55,0,L(y,.02,.4))*o,[ee,D]=[0,1].map(e=>(p[e]*T+m[e]*E)/(T+E)),te=!0;t.once(`turn`,!0,()=>te=!1),te&&(n.put({x:ee+_.x*v+i*.02+a*w,y:_.y*v,z:D+_.z*v+a*.02-i*w,yaw:r+w*1.2,size:(C?1.04:1.35)*(.87+.07*S)*o,open:.7,arm:[_.x,_.y,_.z]}),n.ghost());let O=L(y,.1,.2);for(let t of[l,u])t.pose=O>.1?A.rear:A.ready,t.tempo=3.4,t.gaze.copy(e.camera.position),t.anim.nuzzle.x=-.2*O,t.puff=.2*O,t.anim.signal.sniff=0;let k=.66*o;s(`omen`,{x:h+i*Math.cos(1.12)*k,y:.03+Math.sin(1.12)*k,z:g+a*Math.cos(1.12)*k},{x:h,y:.03,z:g},C?.78:.5,{ease:5,deep:.3}),t.once(`loom`,!0,()=>e.sound(`paw-loom`,1));return}if(te<1){e.sunlight(l.shown.yaw+.5*x),f(l,0,x),l.gaze.copy(e.camera.position),u.pose=A.rear,u.gaze.set(u.shown.x,.4,u.shown.z),C&&(ie(t,.1),o.hide(u));return}oe(t,`me`,1),oe(t,`you`,1);let k=h(t),{ex:ae,ez:se,ox:ce,oz:R,px:V,pz:B,ys:H,yk:U,yaw:W,way:G,ws:P,wk:nt,big:q,side:J}=k,[Y,X]=[t.out===`hit`,t.out===`dodge`];if(u.x=ce,u.z=R,t.once(`pin`,!0,()=>u.aside(0,0,!0)),u.pinned=!0,y<w&&e.hush(),t.once(`press`,!0,()=>e.sound(`paw-press`,1)),y<ia){let r=(y-ue)/(ia-ue),i=r*r*(3-2*r),a=W+.3*J,[d,p]=[Math.sin(a),Math.cos(a)],m=(C?.17:.19)*E,h=E>1?Math.max(0,m-et(ce,R,a)):0,[g,_]=[ce-d*h,R-p*h];u.x=g,u.z=_,f(l,.3,J),o.hide(l),u.yaw=a-J;let v=u.anim.headWorld;u.pose=r>.55?da:A.rear,u.tempo=3,u.gaze.set(v.x+Math.sin(u.yaw)*.08,v.y+.3,v.z+Math.cos(u.yaw)*.08),u.anim.nuzzle.x=-.25,u.anim.talk=.7*L(r,.25,.45),u.anim.signal.shiver=L(r,.4,.8),u.wink=[0,0],r>.55&&u.hands(L(r,.6,.85),[2.2,3.3,1.8]),t.once(`eep`,r>.4,()=>e.sound(`squeak`,.7));let b=(C?c(.42,.14,i):c(.3,.135,i))+.108*(E-1),x=(C?c(.02,.03,i):c(-.05,0,i))*E;n.put({x:g+d*x,y:b,z:_+p*x,yaw:a,tilt:C?c(.75,.35,i):c(.95,.5,i),roll:.12*J*(1-i),size:q,open:c(.1,1,L(r,.1,.75)),curl:c(.15,-.12,L(r,.1,.7)),arm:[-d*.5,1,-p*.5]}),n.sway(0,.25,0),n.flush.value=.3,e.sunlight(a+.7*J,1),e.dim(.35),sa.set(g+d*m,.016*E,_+p*m);let S=C?.62:.46;s(`sky`,sa,oa.set(sa.x-d*Math.cos(S),sa.y+Math.sin(S),sa.z-p*Math.cos(S)),C?1.36:1.08,{ease:20,deep:.4,focus:v}),e.lamp(g+(d*.1+p*.05*J)*E,.045*E,_+(p*.1-d*.05*J)*E,di,.02*E*E);return}if(y<$){let r=W+J*(C?-.18:-.2),[a,m]=[Math.sin(r),Math.cos(r)],h=Y?L(y,w+.02,w+.18):0,[b,x]=Y?[ce+H*k.head,R+U*k.head]:X?[ae,se]:[ce,R],S=c(1,E,.6),T=(C?Y?c(.46,.235,h):X?.33:.36:Y?c(.25,.19,h):.24)*S,te=b*a+x*m,O=Math.sqrt(Math.max(0,te*te+j*j-b*b-x*x))-te,ne=C&&(E===1||O-.022>.76*T),N=ne?Math.min(T*.95+.02,O-.022):T*(C?1.1:1.5),re=Math.min(.62,Math.atan(T/2/N)),ie=(Y?C?c(.12,.064,h):c(.085,.062,h):C?.09:.08)*S*(2*N*Math.tan(re)/T)**.7;sa.set(b+a*N,ne?c(.045,.036,h)*S:function(e,t,n,r){let i=.05;if(e>t-.03)for(;i<.3&&Math.atan2(i-.057,Math.max(.01,e-t-.02))<Math.atan2(i-n,e)+r-.02;)i+=.004;return i}(N,O,ie,re),x+m*N),u.yaw=r,u.gaze.copy(sa);let Q=(X?function(t,r,a,o,s){let{you:l,t:u}=t,d=L(a,o-.09,o),f=[o+.2,o+.36],m=Math.max(...f.map(e=>K(a,e-.14,e)),0),h=.036*(L(a,f[0]-.14,f[0])-2*L(a,f[1]-.14,f[1]))*r.side,g=c(c(.2,.12,L(u,ia,o-.09)),-.002,d)+.02*m,[_,y]=[r.px+r.yk*h,r.pz-r.ys*h];n.put({x:_,y:g,z:y,yaw:r.yaw+h*3,size:r.big,open:.3+.7*(1-m),curl:.35*m,tilt:.12*(1-d)-.16*m,arm:[-r.ys*.35,1,-r.yk*.35]}),i.put(_,g,y,r.yaw,r.big);let b=de(u,ia,o-.05),x=L(a,o+.16,o+.24);l.x=c(r.ox,r.ex,b),l.z=c(r.oz,r.ez,b),l.tempo=5,b<.8?(l.pose=A.leap,l.tempo=9,l.lift=.016*K(b,0,.8)):(l.pose=x>.3?A.rear:function(e){let{asset:t}=e.actor.model,n=to.get(t);if(!n){let[r,i,a]=t.header.landmarks.eye.c;to.set(t,n=ee({py:-.6,pz:-.3,p0:-.76,p1:.3,p2:.26,p3:.24,p4:.42,short:.2,handDown:0,toMouth:1,...eo(e)?{mx:r+.42,my:i-.75,mz:a+.3}:{mx:r+.18,my:i+.68,mz:a+.35},curl:.1,hp:.2,fz:1.2,spread:.4,earBack:1,earFold:.3,breathRate:5,breath:1.3}))}return n}(l),x<.3&&!eo(l)&&l.gaze.set(l.x+Math.sin(s)*.075,0,l.z+Math.cos(s)*.075),l.wink=eo(l)?[0,0]:t.side>0?[1-x,1-L(a,o+.26,o+.32)]:[1-L(a,o+.26,o+.32),1-x],l.anim.signal.shiver=1-x,l.anim.overlay.cock=.25*x*t.side,l.puff=.5*(1-x),a>o+.3&&l.gaze.set(r.px,.05,r.pz)),t.once(`squish`,u>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`boom`,ra[t.level-1]),e.sound(`squeak`,.8),v(t,r,.8,s),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of f.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`paw-pat`,.8),v(t,r,.3,s)});return d-.3*m}:Y?function(t,r,a,o,s){let{you:l,t:u}=t,f=na[t.level-1]===1?[o+.27]:[o+.2,o+.35],m=Math.max(0,...f.map(e=>K(a,e-.14,e+.01))),h=L(a,o-.06,o),y=I(l),b=c(g(u,.094*y,.066*y,o-.05),-.002,h)+.015*m;if(h<.6)_(l,u);else{let e=c(1,.12,L(a,o+.07,o+.13));l.pose=ca,l.tempo=14,l.wink=[Math.max(e,m*.9),Math.max(e,m*.9)],l.anim.signal.cheeks=.8-.4*m,l.anim.talk=a<o+.12?.9:.15,l.hands(1,la),d(l,.42*h*(1-.35*m))}n.put({x:r.px,y:b,z:r.pz,yaw:r.yaw,tilt:.1*(1-h),roll:.01*Math.sin(u*61)*(1-h),size:r.big,open:c(.2,1,h)*(1-.8*m),curl:.12*(1-h)+.2*m,arm:[-r.ys*.3,1,-r.yk*.3]}),n.over(l.x,l.z,.05*l.size,h*.02*y),i.put(r.px,b,r.pz,r.yaw,r.big),t.once(`squish`,u>=o-.01,()=>{e.sound(`paw-squish`,1),e.sound(`boom`,ra[t.level-1]),e.sound(`squeak`,.8),v(t,r,1,s),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of f.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`squeak`,.4),e.sound(`paw-pat`,.5),v(t,r,.3,s)});return h-.35*m}:function(t,r,a,o,s){let{you:l,t:u}=t,d=I(l),f=L(a,o+.17,o+.26),m=[o+.3,o+.42],h=Math.max(...m.map(e=>K(a,e-.12,e)),0),y=L(a,o-.05,o),b=c(g(u,.108*d,.1*d,o-.05),.09*d,y)+.02*h*d-.008*f*(1-h);_(l,u),l.lift=-.007*y*l.size,f>.3&&(l.anim.signal.shiver=0,l.hands(1-.6*f,[2.2,3.3,1.8])),l.wink=a<o+.17?[.75,.75]:[.9-.8*h,.9-.8*h],l.anim.overlay.sink=-.25*f*(1-h),n.put({x:r.px,y:b,z:r.pz,yaw:r.yaw,tilt:.42,curl:-.1,size:r.big,open:c(.4,1,y),roll:.012*Math.sin(u*67)*(1-f),arm:[-r.ys*.6,1,-r.yk*.6]}),i.put(r.px,b*.6,r.pz,r.yaw,r.big),t.once(`squish`,u>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`squeak`,.6),v(t,r,.7,s),e.press(p(r.px,r.pz,r.yaw,r.big),.42)});for(let[n,r]of m.entries())t.once(`pat${n}`,a>r,()=>e.sound(`paw-pat`,.7));return .75-.3*h})(t,k,D,w,r);f(l,c(.35,1,Q),J),l.gaze.set(V,.03,B);let oe=C?0:Math.min(.03,.25-Math.hypot(l.x,l.z));oe>0&&(l.x-=P*oe,l.z-=nt*oe),C&&o.hide(l),n.flush.value=.12,e.sunlight(r+.6*J,.5),e.dim(.12);let M=C?0:((l.x-b)*m-(l.z-x)*a)*.32,le=C&&Y?.5*(1-h):0;s(`squash`,sa,oa.set(b+m*M+(V-b)*le,ie,x-a*M+(B-x)*le),2*re,{ease:9,deep:.12,focus:{x:b,y:.03,z:x}}),e.lamp(b+(a*.07-m*.03*J)*E,.055*E,x+(m*.07+a*.03*J)*E,di,.012*E*E),t.once(`purr`,y>w+.12,()=>e.sound(`paw-purr`,1));return}t.once(`lift`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep()});let rt=O((y-$)/.13);rt<1&&n.put({x:V,y:.13+.5*rt**1.2,z:B,yaw:W,size:q,open:.6,curl:.3*rt,tilt:.2*rt,arm:C?[H*.25,1,U*.25]:[-H*.35,1,-U*.35]}),r.put(V,B,W,q,t.out===`block`?.45:1);let it=X?W+J*(C?-.4:.1):C?G+.12*J:W-.25*J,[at,ot]=[Math.sin(it),Math.cos(it)];if(Y){let[n,r,i]=[$+.05,$+.33,$+.44],o=it-.3*J;t.once(`peel`,!0,()=>{u.place(V,B,o,e.arena.ground),u.grow=E});let s=O((y-n)/(r-n)),c=y<i?0:Q(y,i,i+.24),l=1-s;u.x=V+ot*.02*Math.sin(s*8)*l,u.z=B-at*.02*Math.sin(s*8)*l,u.yaw=o,u.spin=(a(o,W)+(C?0:aa*J))*l,u.roll=.55*Math.sin(s*9+.6)*l,u.pitch=.4*Math.sin(s*7)*l,u.lift=(C?.15:.1)*(1-s**1.5)+.007*q*(1-c);let f=.08+.92*M(y,i+.1,i+.14,i+.17,i+.23);u.pose=ca,u.tempo=y<i?14:6,u.hands(1,la),u.legs(1,ua),u.wink=y<r?[0,0]:[f,f],y>i?u.gaze.copy(e.camera.position):u.gaze.set(V+Math.sin(o)*.3,.02,B+Math.cos(o)*.3),c<.999&&d(u,1-c),u.lift+=.014*K(y,i,i+.13),t.once(`flop`,y>r,()=>{e.sound(`paw-pat`,.8),e.kick(26,V,B,0,.16,.16)}),t.once(`boing`,y>i,()=>e.sound(`paw-boing`,1))}else if(X){let t=L(y,$+.34,$+.46);u.x=ae,u.z=se,u.yaw=it+.75*J,u.pose=A.rear,u.tempo=4,t<.5?u.gaze.set(V,.03,B):u.gaze.copy(e.camera.position),u.wink=[t*.55,t*.55],u.anim.talk=.5*t,u.anim.overlay.sink=-.3*t}else _(u,y),u.x=V,u.z=B,u.yaw=it+J*c(1.5,.25,L(y,$,$+.35)),u.gaze.copy(e.camera.position),u.wink=[1-L(y,$+.28,$+.36),1-L(y,$+.36,$+.44)];let Z=$+.46,st=L(y,$+.02,$+.16),ct=L(y,Z+.08,Z+.16),[lt,ut]=[l.anim.headWorld,l.anim.headForward];oa.set(lt.x+ut.x*.026*l.size,lt.y-.008*l.size,lt.z+ut.z*.026*l.size);let F=J>0?`R`:`L`,dt=[.95,.5,1.7],en=ct>.3?[1.7,-.4,-2]:z(l,oa,F);l.pose=ne.proud,l.tempo=4,F===`R`?l.hands(Math.max(st,.2),en,dt):l.hands(Math.max(st,.2),dt,en),ct>.3?l.gaze.copy(e.camera.position):y>$+.18?l.gaze.copy(oa):l.gaze.set(V,.01,B),l.wink=[0,0],l.puff=.6*L(y,Z,Z+.04),l.lift=.018*K(y,Z,Z+.12),t.once(`oh`,y>Z,()=>e.sound(`gasp`,.8)),e.sunlight(G+2.1*J,.55);let tn=X&&C?.5:1,nn=[[-.115,.02],[.115,.02],[0,.125],[0,-.075]].map(([e,t])=>[V+(e*U+t*H)*q*tn,0,B+(t*U-e*H)*q*tn,.012]),rn=Y?[]:[[u.x,.045*u.size,u.z,.045*u.size]];e.frame(`print`,[...nn,...rn,[l.shown.x,.118*I(l),l.shown.z,.012],[l.shown.x,.05*T,l.shown.z,(re(l)?.068:.034)*T]],{az:it,el:C?X?.62:.86:.8,fov:C?58:34,pad:C?.03:.05,up:C?X?-.12:-.08:0,ease:7,deep:.3}),e.lamp(u.x+at*.13,.12,u.z+ot*.13,di,.018)},after(e,t){m();let{px:n,pz:i,yaw:a,big:o}=h(e),s=1-L(t,.05,.9);return r.put(n,i,a,o,s*(e.out===`block`?.45:1)),s>.02},rest:m}}export{lo as default};