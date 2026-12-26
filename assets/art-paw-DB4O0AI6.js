import{$r as i,Bo as y,Cr as S,Fo as P,Ht as e,Jr as a,Jt as o,Ln as s,Lo as c,Po as l,Ro as u,Ti as d,Ui as f,Ut as p,Vi as m,Wi as h,Wt as g,Yr as _,Zr as v,_r as t,ar as b,dr as x,fi as n,hi as C,io as w,nn as T,on as r,pi as D,si as O,ur as k,zi as A,zo as ee}from"./index-rR5JyEAe.js";import{p as j}from"./duel-Dx9ZtclC.js";import{t as M}from"./sim-CG8yyIYa.js";import{B as te,C as N,E,F,G as ne,I as re,J as I,K as ie,N as ae,R as oe,U,X as R,Z as se,_ as z,d as ce,g as B,o as le,q as ue,v as V,w as H,y as L}from"./arts-HdJTtYNz.js";import{t as de}from"./offstage-D-04YTBe.js";import{n as et,t as tt}from"./room-CAf4sIEx.js";function W(e,t,n,r,i,a,o=0,s=0){let[c,l,u,d]=[Math.sin(o),Math.cos(o),Math.sin(s),Math.cos(s)],f=Math.min(r,i,a);return(o,s,p)=>{let m=o-e,h=s-t,g=p-n,_=(m*l-g*c)/r,v=m*c+g*l,y=(h*d-v*u)/i,b=(v*d+h*u)/a,x=Math.sqrt(_*_+y*y+b*b),S=Math.sqrt(_*_/(r*r)+y*y/(i*i)+b*b/(a*a));return S<1e-6?-f:x*(x-1)/S}}function nt(e,t,n,r,i,a,o,s){let[c,l,u]=[i-e,a-t,o-n],d=1/(c*c+l*l+u*u);return(i,a,o)=>{let f=i-e,p=a-t,m=o-n,h=Math.min(1,Math.max(0,(f*c+p*l+m*u)*d)),g=f-c*h,_=p-l*h,v=m-u*h;return Math.sqrt(g*g+_*_+v*v)-(r+(s-r)*h)}}var G=(e,t,n)=>{let r=Math.max(0,n-Math.abs(e-t))/n;return Math.min(e,t)-r*r*n*.25},K=[[-.0865,.036,-.4,.97],[-.0345,.0865,-.11,1.03],[.0355,.088,.1,1.04],[.0875,.034,.38,.96]],q=K.map(([e,t,n])=>[e*.76-Math.sin(n)*.012,.05,t-Math.cos(n)*.045]),J=[0,.088,-.045],Y=(()=>{let[e,t]=[.86,-.3],n=Math.hypot(e,t);return[0,e/n,t/n]})(),X=K.map(([e,t,n,r])=>{let[i,a]=[Math.sin(n),Math.cos(n)],o=W(e+i*.006,.0435,t+a*.004,.0392*r,.0365*r,.0465*r,n,.12),s=nt(e-i*.01,.056,t-a*.012,.0365*r,e*.7,.092,t-.056,.042);return(e,t,n)=>G(o(e,t,n),s(e,t,n),.024)}),rt=W(0,.062,-.012,.104,.049,.066),it=W(0,.07,.012,.105,.046,.07,0,-.42),at=nt(0,.09,-.022,.081,0,.19,-.066,.079),ot=nt(0,.19,-.066,.079,0,.98,-.34,.112),st=K.map(([e,t,n,r])=>W(e,.0185,t,.0232*r,.0185,.0312*r,n,.03)),ct=[W(0,.021,-.002,.0475,.021,.0345),W(-.0385,.0215,-.0335,.0258,.0205,.0262,.32),W(0,.0215,-.0395,.0272,.0213,.0272),W(.0385,.0215,-.0335,.0258,.0205,.0262,-.32)],lt=W(0,.142,-.1235,.0145,.0185,.0135,0,.36),ut=(e,t,n)=>{let r=X[0](e,t,n);for(let i=1;i<4;i++)r=G(r,X[i](e,t,n),.005);return-G(-G(-G(-G(G(rt(e,t,n),it(e,t,n),.03),Math.min(at(e,t,n),ot(e,t,n)),.045),t-.0175,.016),r,.022),dt(e,t,n)-.0012,.006)},dt=(e,t,n)=>{let r=G(G(ct[1](e,t,n),ct[3](e,t,n),.004),ct[2](e,t,n),.007);return G(ct[0](e,t,n),r,.012)},en=(e,t,n)=>{let r=9;for(let i of st)r=Math.min(r,i(e,t,n));return r},Z=(e,t,n)=>Math.min(dt(e,t,n),lt(e,t,n),en(e,t,n)),tn=(e,t,n,r,i,a=.0012)=>{let o=e(t+a,n,r)-e(t-a,n,r),s=e(t,n+a,r)-e(t,n-a,r),c=e(t,n,r+a)-e(t,n,r-a),l=1/Math.max(1e-9,Math.hypot(o,s,c));i[0]=o*l,i[1]=s*l,i[2]=c*l};function*nn(e,t,n,r,i=e=>e){let[a,o,s]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),c=new Float32Array(a*o*s),l=r*4*.95,u=Float32Array.from({length:o},(e,n)=>i(t[1]+n*r));for(let n=0;n<o;n+=4){for(let i=0;i<s;i+=4)for(let d=0;d<a;d+=4){let[f,p,m]=[Math.min(a,d+4),Math.min(o,n+4),Math.min(s,i+4)],h=(u[p-1]-u[n])/2,g=e(t[0]+(d+1.5)*r,u[n]+h,t[2]+(i+1.5)*r),_=Math.abs(g)<l+h;for(let s=i;s<m;s++)for(let i=n;i<p;i++)for(let n=d;n<f;n++)c[(s*o+i)*a+n]=_?e(t[0]+n*r,u[i],t[2]+s*r):g}yield}let d=new Int32Array(a*o*s).fill(-1),f=[],p=[],m=(e,t,n)=>(n*o+t)*a+e,h=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],g=new Float32Array(8);for(let e=0;e<s-1;e++){for(let n=0;n<o-1;n++)for(let o=0;o<a-1;o++){let a=0;for(let t=0;t<8;t++)g[t]=c[m(o+(t&1),n+(t>>1&1),e+(t>>2))],g[t]<0&&(a|=1<<t);if(!a||a===255)continue;let[s,l,u,_]=[0,0,0,0];for(let[e,t]of h){if((a>>e&1)==(a>>t&1))continue;let n=g[e]/(g[e]-g[t]);s+=(e&1)+((t&1)-(e&1))*n,l+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,u+=(e>>2)+((t>>2)-(e>>2))*n,_++}d[m(o,n,e)]=f.length/3,f.push(t[0]+(o+s/_)*r,i(t[1]+(n+l/_)*r),t[2]+(e+u/_)*r);let v=a&1;for(let[t,r,i]of[[1,2,4],[2,4,1],[4,1,2]]){if((a>>t&1)===v||(r===1||i===1?o:1)===0||(r===2||i===2?n:1)===0||(r===4||i===4?e:1)===0)continue;let s=(t,r)=>d[m(o-((t|r)&1),n-((t|r)>>1&1),e-((t|r)>>2))],[c,l,u,f]=[s(0,0),s(r,0),s(r,i),s(i,0)];v?p.push(c,l,u,c,u,f):p.push(c,u,l,c,f,u)}}e%8==7&&(yield)}let _=new Float32Array(f.length),v=[0,0,0];for(let t=0;t<f.length;t+=3)tn(e,f[t],f[t+1],f[t+2],v),_.set(v,t),t%3e3==0&&(yield);return{at:new Float32Array(f),normal:_,index:new Uint32Array(p)}}function rn(e,t,n,r){let i=on(t,n);r[4]=y(-.012,.075,i);let a=9;for(let r=0;r<4;r++)a=Math.min(a,an[r]=X[r](e,t,n));let o=0;for(let e=0;e<4;e++)o+=an[e]=Math.exp((a-an[e])/.0065);for(let t=0;t<4;t++){let[i,,a]=q[t],s=K[t][2];r[t]=an[t]/o*y(-.012,.032,(e-i)*Math.sin(s)+(n-a)*Math.cos(s))*(1-r[4])}}var an=[0,0,0,0],on=(e,t)=>(e-J[1])*Y[1]+(t-J[2])*Y[2],sn=(e,t,n)=>Math.min(ut(e,t,n),Z(e,t,n)),cn=(e,t,n,r,i,a,o=1)=>{let s=1;for(let[c,l]of[[.005,.3],[.012,.32],[.026,.3],[.05,.22]]){let u=c*o;s-=l*Math.max(0,u-sn(e+r*u,t+i*u,n+a*u))/u}return P(s)};function ln(e,t,[n,r,i],a,o,s,l=[0,0,0]){let[d,f,p]=[-Y[0]*a[4],-Y[1]*a[4]-.25*(1-a[4]),-Y[2]*a[4]+.8*(1-a[4])];for(let e=0;e<4;e++)d+=Math.sin(K[e][2])*a[e]*1.4,p+=Math.cos(K[e][2])*a[e];if(o>0){let n=y(-.02,-.055,t),[r,i]=[e+.03*(u(e*60,t*60,5)-.5),t-.016],a=Math.max(.004,Math.hypot(r,i));d=c(d,c(r/a,-e*5,n),o),f=c(f,0,o),p=c(p,c(i/a,1,n),o)}d+=l[0],f+=l[1],p+=l[2];let m=d*n+f*r+p*i;[d,f,p]=[d-n*m,f-r*m,p-i*m];let h=1/Math.max(1e-6,Math.hypot(d,f,p));s[0]=d*h,s[1]=f*h,s[2]=p*h}var un=(e,t)=>y(.3,-.4,t)*y(.085,.05,e),dn=[[.72,.6,.5],[.92,.89,.84]],er=[[.62,.48,.36],[.9,.8,.66]],tr=[[.5,.29,.14],[.7,.36,.13]],nr=[[.32,.13,.05],[.4,.125,.026]];function rr(e,t,n,r,i,a){let o=on(t,n),s=Math.atan2(e,(n-J[2])*Y[1]-(t-J[1])*Y[2]),[l,d]=[Math.sin(s),Math.cos(s)],f=.112+.05*(u(l*1.6+4,d*1.6,1.5)-.5)+.02*(u(l*6,d*6+9,o*30)-.5),p=y(f-.007,f+.009,o),m=o/.062+.55*u(l*1.4,d*1.4+5,o*7)+.16*l,h=Math.abs(m-Math.floor(m)-.5)*2,g=y(.4,.66,h)*y(.26,.46,u(l*2.1+7,d*2.1,o*15));for(let e=0;e<3;e++){let t=c(dn[i][e],er[i][e],r);a[e]=c(t,c(tr[i][e],nr[i][e],g),p)}}var ir=512;function ar(e){let[t,n]=[1/0,-1/0];for(let r of e)[t,n]=[Math.min(t,r),Math.max(n,r)];let r=e=>Math.floor((e-t)/(n-t)*4095),i=new Uint32Array(4097);for(let t of e)i[r(t)+1]++;for(let e=0;e<4096;e++)i[e+1]+=i[e];let a=new Uint32Array(e.length);for(let t=0;t<e.length;t++)a[i[r(e[t])]++]=t;return a}function*or(e,t,n){let r=yield*nn(ut,[-.15,-.004,-.46],[.15,.405,.16],e,e=>e<.15?e:.15+(e-.15)*3.2),i=yield*nn((e,t,n)=>Math.max(Z(e,t,n),t-.165),[-.125,-.004,-.146],[.125,.168,.13],e*.62),[a,o]=[r.at.length/3,i.at.length/3],s=new Float32Array((a+o)*3),l=new Float32Array((a+o)*3);s.set(r.at),s.set(i.at,a*3),l.set(r.normal),l.set(i.normal,a*3);let d=new Uint8Array((a+o)*4),f=new Uint8Array((a+o)*4),p=new Uint8Array((a+o)*4),m=new Int8Array((a+o)*4),h=[0,0,0],g=[0,0,0,0,0],_=[0,0,0],v=new Uint8Array(a+o);for(let e=0;e<a+o;e++){let[t,n,r]=[s[e*3],s[e*3+1],s[e*3+2]],[i,o,c]=[l[e*3],l[e*3+1],l[e*3+2]],u=e>=a;rn(t,n,r,g);let b=u?ut(t,n,r):Z(t,n,r);v[e]=+(b<-.005);for(let t=0;t<4;t++)d[e*4+t]=Math.round(g[t]*255);f[e*4]=u?255:0,f[e*4+1]=Math.round(g[4]*255),f[e*4+2]=Math.round(cn(t,n,r,i,o,c)*255),f[e*4+3]=Math.round((u?y(-.001,.0085,b):y(.014,.001,b))*255),rr(t,n,r,u?0:sr(t,n,r,o),0,_);for(let t=0;t<3;t++)p[e*4+t]=Math.round(Math.sqrt(_[t])*255);ln(t,r,[i,o,c],g,un(n,o),h);for(let t=0;t<3;t++)m[e*4+t]=Math.round(h[t]*127);e%1500==0&&(yield)}let b=[];for(let[e,t]of[[r.index,0],[i.index,a]])for(let n=0;n<e.length;n+=3){let[r,i,a]=[e[n]+t,e[n+1]+t,e[n+2]+t];v[r]&&v[i]&&v[a]||b.push(r,i,a)}let S=new x;S.setAttribute(`position`,new k(s,3)),S.setAttribute(`normal`,new k(l,3)),S.setAttribute(`aToes`,new k(d,4,!0)),S.setAttribute(`aOwn`,new k(f,4,!0)),S.setAttribute(`aInk`,new k(p,4,!0)),S.setAttribute(`aNap`,new k(m,4,!0)),S.setIndex(b);let C=ee(41),w=new Float64Array(r.index.length/3),T=0;for(let e=0;e<w.length;e++){let[t,n,i]=[r.index[e*3]*3,r.index[e*3+1]*3,r.index[e*3+2]*3],[a,o,s]=[r.at[n]-r.at[t],r.at[n+1]-r.at[t+1],r.at[n+2]-r.at[t+2]],[l,u,d]=[r.at[i]-r.at[t],r.at[i+1]-r.at[t+1],r.at[i+2]-r.at[t+2]],f=Math.hypot(o*d-s*u,s*l-a*d,a*u-o*l),p=on(r.at[t+1],r.at[t+2]),m=Z((r.at[t]+r.at[n]+r.at[i])/3,(r.at[t+1]+r.at[n+1]+r.at[i+1])/3,(r.at[t+2]+r.at[n+2]+r.at[i+2])/3);T+=f*c(1,.2,y(.06,.4,p))*(m<0?0:1),w[e]=T}let D=new Uint32Array(ir*3*Math.ceil(t/ir)*4),O=new Float32Array(D.buffer),A=new Uint8Array(D.buffer),j=new Int8Array(D.buffer),[M,te]=[new Float32Array(t),new Float32Array(t)],N=(e,t)=>j[e]=Math.round(P(t,-1,1)*127),E=(e,t)=>A[e]=Math.round(P(t)*255),F=0;for(let e=0;e<t;e++){let i=(e+C.next())/t*T;for(;F<w.length-1&&w[F]<i;)F++;let[a,o,s]=[r.index[F*3]*3,r.index[F*3+1]*3,r.index[F*3+2]*3],[l,d]=[C.next(),C.next()];l+d>1&&([l,d]=[1-l,1-d]);let f=(e,t)=>e[a+t]*(1-l-d)+e[o+t]*l+e[s+t]*d,[p,m,v]=[f(r.at,0),f(r.at,1),f(r.at,2)];for(let e=0;e<6&&Z(p,m,v)<4e-4;e++)[l,d]=[C.next(),C.next()],l+d>1&&([l,d]=[1-l,1-d]),[p,m,v]=[f(r.at,0),f(r.at,1),f(r.at,2)];let[b,x,S]=[f(r.normal,0),f(r.normal,1),f(r.normal,2)],D=1/Math.hypot(b,x,S);[b,x,S]=[b*D,x*D,S*D],rn(p,m,v,g);let[k,A,ee,j]=[C.next(),C.next(),C.next(),C.next()],ne=on(m,v),re=y(.08,.45,ne),I=un(m,x),ie=cn(p,m,v,b,x,S,1.6),ae=Z(p,m,v),oe=y(.012,.001,ae)*y(.09,.05,m),U=sr(p,m,v,x),[R,se,z]=[u(p*42,m*42,v*42+3)-.5,u(p*42+9,m*42,v*42)-.5,u(p*42,m*42+7,v*42)-.5],ce=.2+1.1*U+.3*I,B=.24+.18*Math.max(I,U);ln(p,v,[b,x,S],g,I,h,[R*ce+(k-.5)*B,se*ce+(A-.5)*B,z*ce+(ee-.5)*B]);let[le,ue,V]=h,H=c(c(c(.025,.0185,I),.0235,U),.0125,oe*(1-U))*c(1,1.5,re)*c(.72,1.22,j);H*=c(1,c(.5,1,y(.2,.65,ie)),1-I);let L=P(c(c(.1,.42,I),.7,U)+(A-.5)*.18),de=H;if(ae<.035&&ee>.12){let e=c(1.25,.5,L),[t,n]=[Math.cos(e),Math.sin(e)];for(let e=0;e<4&&Z(p+(b*t+le*n)*H,m+(x*t+ue*n)*H,v+(S*t+V*n)*H)<.0012;e++)H*=.72}let et=c(.0011,.0024,re)*c(.75,1.3,ee)*n*c(.4,1,H/de),tt=c(.0078,.015,re),[W,nt,G]=[Math.floor(p/tt),Math.floor(m/tt),Math.floor(v/tt)],K=e=>u(W*7.31+e*3.1,nt*5.77+e,G*9.13-e),q=[(W+K(1))*tt-p,(nt+K(2))*tt-m,(G+K(3))*tt-v];M[e]=m,te[e]=-v;let J=e*12;O.set([p,m,v,H],J);let Y=J*4+16;N(Y,b),N(Y+1,x),N(Y+2,S),N(Y+3,C.next()*2-1),N(Y+4,le),N(Y+5,ue),N(Y+6,V),N(Y+7,L);for(let e=0;e<4;e++)E(Y+8+e,g[e]);rr(p,m,v,U,0,_);for(let e=0;e<3;e++)E(Y+12+e,Math.sqrt(_[e]));let X=.62*u(p*105,m*105,v*105)+.38*u(p*260+5,m*260,v*260);E(Y+15,ie*c(.62,1,y(.28,.66,X)));for(let e=0;e<3;e++)N(Y+16+e,q[e]/.016);N(Y+19,c(c(.3,.5,I),.75,U)),rr(p+le*H*.6,m+ue*H*.6,v+V*H*.6,U,1,_);let rt=c(.8,1.08,k)*.9;for(let e=0;e<3;e++)E(Y+20+e,Math.sqrt(Math.min(1,_[e]*rt)));E(Y+23,g[4]),E(Y+24,et/.008),E(Y+25,U),E(Y+26,I),E(Y+27,oe),e%1200==0&&(yield)}return{geometry:S,strands:D,lines:[ar(M),ar(te)]}}var sr=(e,t,n,r)=>y(.25,-.35,r)*y(.05,.03,t)*y(-.03,.02,n)*y(.108,.082,n)*y(.075,.045,Math.abs(e))*y(.0015,.008,Z(e,t,n)),cr=`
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
}`,lr=`
#include <common>
precision highp sampler2DShadow;
uniform highp usampler2D uStrand;
/** 一根毛有幾個頂點、它的倒數、節數的倒數 */
uniform vec3 uKnots;
uniform float uHeight;
uniform vec3 uSway;
uniform vec4 uSpark;
uniform vec3 uSparkLit;
${cr}
${r}
${e}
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
`,[ur,dr,ei,ti,ni]=[new n,new n,new f,new f,new f],[ri,ii,ai]=[new f(1,0,0),new f(0,1,0),new f(0,0,1)],[oi,si]=[new a,new a],ci=new f(...Y),li=class e{skin;fur;bones=Array.from({length:6},()=>new a().makeTranslation(0,-9,0));u={uPaw:{value:this.bones},uFloor:{value:new h(0,.0022,.55,0)},uLump:{value:new h(0,0,.05,0)}};flush={value:0};kit;constructor(e,t,{geometry:n,strands:r,lines:a}){this.kit=e;let c=e.keep(new i({roughness:.9}));c.userData.paw=this.u,c.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u,{uFlush:this.flush}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
          attribute vec4 aToes, aOwn, aInk, aNap; varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed;
          ${cr}`).replace(`#include <beginnormal_vertex>`,`
          mat4 paw = pawSkin(aToes, aOwn.y);
          vec3 objectNormal = normalize(mat3(paw)*normal);
          float pressed; vec3 placed = pawPress((paw*vec4(position, 1.)).xyz, objectNormal, pressed);
          objectNormal = normalize(mix(objectNormal, vec3(0., -1., 0.), pressed*.8*step(objectNormal.y, 0.)));
          vRest = position; vOwn = aOwn; vInk = aInk.rgb*aInk.rgb; vNap = aNap.xyz; vPressed = pressed;`).replace(`#include <begin_vertex>`,`vec3 transformed = placed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed; uniform float uFlush; uniform vec4 uFloor;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${s}`).replace(`#include <color_fragment>`,`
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
          reflectedLight.indirectDiffuse += blood*uFlush*(.35 + .65*pow(1. - abs(dot(normal, geometryViewDir)), 2.));`)},c.customProgramCacheKey=()=>`duel-paw`,this.skin=e.add(new _(e.keep(n),c)),this.skin.frustumCulled=!1,this.skin.castShadow=this.skin.receiveShadow=!0;let l=e.keep(new v({depthPacking:D}));l.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aToes, aOwn;
${cr}`).replace(`#include <begin_vertex>`,`mat4 paw = pawSkin(aToes, aOwn.y); float pressed; vec3 transformed = pawPress((paw*vec4(position, 1.)).xyz, normalize(mat3(paw)*normal), pressed);`)},l.customProgramCacheKey=()=>`duel-paw-shade`,this.skin.customDepthMaterial=l;let u=e.keep(new S(r,ir*3,r.length/4/(ir*3),C,m));u.internalFormat=`RGBA32UI`,u.needsUpdate=!0;let y=e.low?2:3,w=t.actor.model.hair,T=e.keep(new d({vertexShader:lr,fragmentShader:w.meshes[0].material.fragmentShader,lights:!0,side:2,alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...A.clone(b.lights),...this.u,uStrand:{value:u},uKnots:{value:new f(y*2+1,1/(y*2+1),1/y)},uHeight:{value:900},uSway:{value:new f},uSH:{value:e.arena.ambient.c},uPool:{value:g},uCover:{value:p},uSpark:{value:o.at},uSparkLit:{value:o.color},uGlint:{value:new h(.05,110,.9,7)}}}));this.fur=e.add(new _(e.keep(function(e,t){let n=t*2+1,r=new Uint32Array(e.length*e[0].length*(t*2-1)*3),i=0;for(let a of e)for(let e of a)for(let a=0,o=e*n;a<t;a++,o+=2)r[i++]=o,r[i++]=o+1,a<t-1&&(r[i++]=o+3,r[i++]=o,r[i++]=o+3),r[i++]=o+2;let a=new x;return a.setIndex(new k(r,1)),a}(a,y)),T)),this.fur.frustumCulled=!1,this.fur.renderOrder=-19,this.skin.renderOrder=-18,this.fur.receiveShadow=!0}static async make(t,n){let{low:r,rich:i}=t;return new e(t,n,await T(r?or(.0075,9e3,2.6):i<1?or(.0055,3e4,1.4):or(.0048,56e3,1)))}put(e){let{bones:t}=this;this.skin.visible=this.fur.visible=!0,this.shown(!0),this.fur.material.uniforms.uHeight.value=this.kit.stage.inner.y,di(e,ur);let n=t[4].compose(ti.set(e.x,e.y,e.z),ur,ei.setScalar(e.size)),[r,i]=[e.open??0,e.curl??0];for(let e=0;e<4;e++){let a=K[e][2];dr.setFromAxisAngle(ii,a*.62*r).multiply(ui.setFromAxisAngle(ni.set(Math.cos(a),0,-Math.sin(a)),i)),ea(n,q[e],dr,t[e])}e.arm?(ti.set(...e.arm).normalize().applyQuaternion(di(e,ur).invert()),dr.setFromUnitVectors(ci,ti)):dr.identity(),ea(n,J,dr,t[5]),ti.copy(this.kit.arena.camera.position).applyMatrix4(oi.copy(n).invert());let a=this.fur.geometry.index.count/2;this.fur.geometry.setDrawRange(ti.z>-ti.y?a:0,a)}shown(e){let t=this.skin.material;t.colorWrite=t.depthWrite=e}ghost(){this.fur.visible=!1,this.shown(!1)}over(e,t,n,r){this.u.uLump.value.set(e,t,n,r)}sway(e,t,n){this.fur.material.uniforms.uSway.value.set(e,t,n)}at(e,t,n,r,i=4){return r.set(e,t,n).applyMatrix4(this.bones[i])}hide(){this.skin.visible=this.fur.visible=!1,this.u.uLump.value.w=0,this.flush.value=0,this.sway(0,0,0)}},ui=new n,di=(e,t)=>t.setFromAxisAngle(ii,e.yaw).multiply(dr.setFromAxisAngle(ri,-(e.tilt??0))).multiply(dr.setFromAxisAngle(ai,e.roll??0)).multiply(dr.setFromAxisAngle(ii,e.spin??0));function ea(e,[t,n,r],i,a){oi.makeTranslation(t,n,r).multiply(si.makeRotationFromQuaternion(i)).multiply(si.makeTranslation(-t,-n,-r)),a.multiplyMatrices(e,oi)}var ta=new t(`#ffd9a8`),na=new t(`#cdb799`),ra=[.95,1.06,1.18],ia=[1,2,2],aa=[.5,.75,1],[oa,Q]=[1.84,2.54],$=Math.PI*2,[sa,ca]=[new f,new f],la=w({py:-1.12,p0:-.04,p1:.08,p2:.04,p3:.1,p4:0,flat:1,spread:.62,tuck:-.9,fz:-.6,earBack:.5,earFold:.25,lid:.5,jaw:.16,breathRate:1.4,breath:1.2}),[ua,da]=[[2.5,-.9,2.6],[2.2,.2,-1.2]],eo=w({py:-.45,pz:-.05,p0:-.86,p1:.16,p2:.2,p3:.12,p4:.2,short:.14,handDown:0,hx:1.4,hy:1.6,hz:3,curl:0,hp:-.6,fz:1,spread:.4,earBack:.85,breathRate:4,breath:1.4}),to=e=>e.actor.species.id===`dwarf-hamster`,no=new WeakMap,ro=.0105,io=M-.018,[ao,oo]=[-.172,-.132];function*so(e){let[t,n]=[Math.round(.344/e)+1,Math.round(.312/e)+1],[r,i,a]=[new Float32Array(t*n),new Float32Array(t*n).fill(1),new Uint8Array(t*n)],o=new Float32Array(t*n*3),s=new Float32Array(t*n*3);for(let l=0;l<n;l++){for(let n=0;n<t;n++){let[d,f,p]=[ao+n*e,oo+l*e,l*t+n],m=.8+.42*u(d*70,f*70,3),h=Z(d,ro,f);if(a[p]=+(h<.05),s[p*3+2]=y(.042,.02,h),h>0)r[p]=ro*(1+h/.006*.34*Math.exp(1-h/.006))*y(.052,.012,h)*m;else{let e=0;for(let t=0;t<9;t++){let t=Z(d,e,f);if(t<1e-4)break;e+=t}r[p]=ro*P(e/ro)**1.25*c(1,m,.5),i[p]=1-.55*Math.exp(h/.007)}o.set([d,r[p],f],p*3)}l%6==5&&(yield)}let l=[];for(let i=0;i<n;i++)for(let o=0;o<t;o++){let c=i*t+o;s[c*3]=(r[i*t+Math.min(t-1,o+1)]-r[i*t+Math.max(0,o-1)])/(2*e),s[c*3+1]=(r[Math.min(n-1,i+1)*t+o]-r[Math.max(0,i-1)*t+o])/(2*e),i<n-1&&o<t-1&&a[c]+a[c+1]+a[c+t]+a[c+t+1]&&l.push(c,c+t,c+t+1,c,c+t+1,c+1)}let d=new x;return d.setAttribute(`position`,new k(o,3)),d.setAttribute(`normal`,new k(Float32Array.from({length:o.length},(e,t)=>+(t%3==1)),3)),d.setAttribute(`aSlope`,new k(s,3)),d.setAttribute(`aPit`,new k(i,1)),d.setIndex(l),{geometry:d,high:r,nx:t,nz:n,step:e}}var co=class{mesh;mould;rise={value:0};ground;flat;constructor(e,t){this.mould=t,this.ground=e.arena.ground,this.flat=e.arena.ground.height;let n=e.scene.children.find(e=>e.isMesh&&e.geometry.type===`CircleGeometry`)?.material,r=e.keep(n?n.clone():new i({color:`#a89a85`}));r.onBeforeCompile=(e,t)=>{n?.onBeforeCompile(e,t),e.uniforms.uRise=this.rise,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uRise; attribute vec3 aSlope; attribute float aPit; varying vec4 vHill;`).replace(`#include <begin_vertex>`,`
          // 木板裡面才有沙，再過去就沉到石板底下
          float toEdge = length((modelMatrix*vec4(position, 1.)).xz), pile = uRise*(1. - smoothstep(${io.toFixed(3)}, ${M.toFixed(3)}, toEdge));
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
          reflectedLight.directDiffuse *= mix(1., vHill.z, .35);`)},r.customProgramCacheKey=()=>`duel-paw-print`,this.mesh=e.add(new _(e.keep(t.geometry),r)),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=!e.low,this.mesh.userData.sketch=[.62,.52,.4]}put(e,t,n,r,i){let{mesh:a,ground:o,mould:{high:s,nx:l,nz:u,step:d}}=this;a.visible=i>.02,a.position.set(e,0,t),a.rotation.y=n,a.scale.setScalar(r),this.rise.value=i;let[f,p]=[Math.sin(n)/r,Math.cos(n)/r];o.height=(n=0,a=0)=>{let[o,m]=[n-e,a-t],[h,g]=[(o*p-m*f-ao)/d,(o*f+m*p-oo)/d],[_,v]=[Math.floor(h),Math.floor(g)];if(_<0||v<0||_>=l-1||v>=u-1)return 0;let[b,x,S]=[h-_,g-v,v*l+_];return c(c(s[S],s[S+1],b),c(s[S+l],s[S+l+1],b),x)*r*i*(1-y(io,M,Math.hypot(n,a)))}}hide(){this.mesh.visible=!1,this.ground.height=this.flat}},lo=class{mesh;u={uUnder:{value:new h(0,0,0,0)}};constructor(e){this.mesh=e.add(new _(e.keep(new O(.62,.62).rotateX(-Math.PI/2)),e.keep(new d({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:this.u,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform vec4 uUnder; varying vec2 vP;
        float blob(vec2 c, vec2 r){ return smoothstep(1.25, .35, length((vP - c)/(r + uUnder.x*.8))); }
        void main(){
          vec2 toe = vec2(.042, .05);
          float tips = max(max(blob(vec2(-.0865, .04), toe), blob(vec2(-.0345, .088), toe)), max(blob(vec2(.0355, .09), toe), blob(vec2(.0875, .038), toe)));
          float k = 1. - (1. - blob(vec2(0., -.018), vec2(.11, .085)))*(1. - .8*tips);
          gl_FragColor = vec4(mix(vec3(1.), vec3(.1, .075, .06), k*uUnder.y), 1.);
        }`})))),this.mesh.renderOrder=1,this.mesh.userData.skip=!0}put(e,t,n,r,i){this.mesh.visible=!0,this.mesh.position.set(e,.0012,n),this.mesh.rotation.y=r,this.mesh.scale.setScalar(i);let a=Math.max(0,t)/i;this.u.uUnder.value.set(a,.85*Math.exp(-a*9),0,0)}};async function uo(e,t){e.voice(`paw-loom`,.35,()=>{let[e,t]=[z(300),z(90)],n=H(()=>41);return V(1.3,(r,i)=>(e(L())*1.4+t(L())*3+n(r)*.3)*Math.sin(Math.PI*Math.min(1,i*1.05))**1.5)}),e.voice(`paw-press`,.31,()=>{let[e,t,n]=[z(240),z(900),z(80)],r=H(e=>66-24*Math.min(1,e/.9));return V(.92,(i,a)=>{let o=L(),s=.8+.2*Math.sin($*7*i);return(e(o)*1.5*s+t(o)*.5*a+n(L())*3+r(i)*.35)*(.12+.88*a**1.7)*Math.min(1,i/.05,(1-a)*16)})}),e.voice(`paw-squish`,.47,()=>{let e=H(e=>62+130*Math.exp(-e/.02)),[t,n]=[N(620,260),N(1150,420)],r=z(420);return V(.5,i=>{let a=L(),o=B(i-.03,.02,.07)*(.55+.45*Math.sin($*38*i));return e(i)*B(i,.002,.09)*1.1+r(a)*B(i,.002,.05)*2.6+(t(a)*5+n(a)*4)*o})}),e.voice(`paw-purr`,.3,()=>{let[e,t]=[z(380),z(120)];return V(1.5,(n,r)=>{let i=Math.max(0,Math.sin($*25*n))**3,a=.6+.4*Math.sin($*1.15*n+.6);return(e(L())*1.6+t(L())*4)*(.12+i)*a*Math.sin(Math.PI*r)**.4})}),e.voice(`paw-pat`,.37,()=>{let e=H(e=>58+60*Math.exp(-e/.018)),[t,n,r]=[z(360),z(1500),z(300)];return V(.26,i=>{let a=L();return e(i)*B(i,.004,.06)+t(a)*B(i,.003,.04)*2+(n(a)-r(a))*B(i,.006,.05)*1.5})}),e.voice(`paw-boing`,.3,()=>{let e=H(e=>210+330*Math.min(1,e/.07)+26*Math.sin($*17*e));return V(.34,t=>e(t)*B(t,.004,.08))});let n=await li.make(e,t),r=new co(e,await T(so(e.low?.0045:e.rich<1?.003:.0023))),i=new lo(e),a=new de;function o(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}let s=(t,n,r,i,a,o,s,c,l,u=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:l*(.75+Math.random()*.5),size:s,grow:u,color:na,power:.4,opacity:c,drag:2.4,spin:.8-Math.random()*1.6}),u=new Map;function d(e,t){let n=e.actor.model.group.scale,r=u.get(e)??n.x;u.set(e,r),n.set(r*(1+.3*t),r*(1-.7*t),r*(1+.14*t))}function f(e,t,n){e.pose=E.proud,e.tempo=4;let r=[c(1.9,1.1,t),c(3.3,-.4,t),c(1.9,5,t)],i=[.95,.5,1.7];n>0?e.hands(1,r,i):e.hands(1,i,r)}function p(e,t,n,r){let[i,a]=[Math.sin(n),Math.cos(n)],o=(o,s,c,l,u)=>({x:e+(o*a+s*i)*r,z:t+(s*a-o*i)*r,r:c*r,thin:l,angle:n+u});return[...K.map(([e,t,n,r])=>o(e,t,.027*r,.76,n)),o(0,-.002,.042,.72,Math.PI/2),o(-.0385,-.0335,.0225,.98,.32),o(0,-.0395,.0235,1,0),o(.0385,-.0335,.0225,.98,-.32)]}let m=()=>{a.back(),function(){for(let[e,t]of u)e.actor.model.group.scale.setScalar(t);u.clear()}(),n.hide(),i.mesh.visible=!1,r.hide()};function h(e){let{you:t,view:n,tall:r}=e,[i,a]=e.to[e.i],[o,s]=e.to[e.j],c=Math.atan2(o-i,s-a),[l,u]=[e.out===`hit`,e.out===`dodge`],d=ra[e.level-1]*P(1+(U(t)-1)*.4,.92,1.5),f=u?.2*d:l?.04*d:0,p=u?1.05:r?Math.PI:1.45,m=M-.105*d,h=(u?[0,.2,-.2,.4,-.4,.65,.9,1.2]:[0]).flatMap(e=>[n,-n].map(t=>{let i=c+t*(p+e),[a,l]=[Math.sin(i),Math.cos(i)],[d,h]=[o-a*f,s-l*f],g=o*a+s*l;return{side:t,yaw:i,ys:a,yk:l,px:d,pz:h,score:Math.min(u&&!r?0:.33,Math.sqrt(Math.max(0,g*g+(M-.02)**2-o*o-s*s))-g)-1.5*Math.max(0,Math.hypot(d,h)-m)-.07*Math.abs(e)+(t===n?.02:0)}})).reduce((e,t)=>t.score>e.score?t:e),g=Math.hypot(h.px,h.pz);g>m&&(h.px*=m/g,h.pz*=m/g);let _=.046*t.size*(re(t)?1.35:1),v=l?.152*d-_+.028*(t.grow-1):.035*d;return{...h,ex:o,ez:s,ox:h.px+h.ys*v,oz:h.pz+h.yk*v,way:c,ws:Math.sin(c),wk:Math.cos(c),big:d,head:_}}let g=(e,t,n,r)=>c(c(.2,t,R(e,oa,oa+.11)),n,R(e,oa+.11,r));function _(e,t){e.pose=eo,e.tempo=5,e.hands(1,[2.2,3.3,1.8]),e.wink=[.3,.3],e.anim.talk=.7,e.anim.nuzzle.z=.05*Math.sin(t*47),e.anim.signal.shiver=.6}function v(t,n,r,i){e.shake(.55*r),e.jolt((.28+.14*t.level)*r),e.arena.excite=Math.max(e.arena.excite,.8*r),r>.6&&e.ring(n.px,n.pz,ta,{speed:.9,far:.5,power:.35,wide:.05,push:.9}),function(t,n,r,i,a){for(let a=0;a<9;a++){let o=a/9*$;e.kick(Math.round(6+30*i),t+Math.sin(o)*.1*r,n+Math.cos(o)*.1*r,o,.3+.35*i,.24+.22*i,.9)}for(let o=0;o<18*i*e.rich+3;o++){let e=a+.95+o*2.4%($-1.9),c=.115*r;s(t+Math.sin(e)*c,.005,n+Math.cos(e)*c,Math.sin(e)*(.24+.3*i),.04,Math.cos(e)*(.24+.3*i),.008,.26,.6)}}(n.px,n.pz,n.big,r*(.8+.2*t.level),i)}return{linger:2.4,play(t){let{me:s,you:u,t:y,dir:b,view:x,level:S,tall:C}=t,T=t.land[1];m();let[D,O]=[s.grow,u.grow],k=ue([0,1],[T+.01,.12],[T+.09,1])(t),A=ce(t,e,{tint:ta,glow:.0046,dark:.55,ownOmen:!0,el:.02});if(y<.5){let r=b+x*(C?.55:Math.PI/2),[i,a]=[Math.sin(r),Math.cos(r)],l=c(1,Math.max(D,O),.6),[d,f]=[t.from[t.i],t.from[t.j]],[p,m]=[tt(D,d,f[0],f[1]),tt(O,f,d[0],d[1])],[h,g]=[(p[0]+m[0])/2,(p[1]+m[1])/2];e.sunlight(r);let _=e.arena.key.position,v=.657-.17*(l-1),w=-x*c(.55,0,R(y,.02,.4))*l,[T,P]=[0,1].map(e=>(p[e]*D+m[e]*O)/(D+O));n.put({x:T+_.x*v+i*.02+a*w,y:_.y*v,z:P+_.z*v+a*.02-i*w,yaw:r+w*1.2,size:(C?1.04:1.35)*(.87+.07*S)*l,open:.7,arm:[_.x,_.y,_.z]}),n.ghost();let k=R(y,.1,.2);for(let t of[s,u])t.pose=k>.1?j.rear:j.ready,t.tempo=3.4,t.gaze.copy(e.camera.position),t.anim.nuzzle.x=-.2*k,t.puff=.2*k,t.anim.signal.sniff=0;let A=.66*l;o(`omen`,{x:h+i*Math.cos(1.12)*A,y:.03+Math.sin(1.12)*A,z:g+a*Math.cos(1.12)*A},{x:h,y:.03,z:g},C?.78:.5,{ease:5,deep:.3}),t.once(`loom`,!0,()=>e.sound(`paw-loom`,1));return}if(A<1){e.sunlight(s.shown.yaw+.5*x),f(s,0,x),s.gaze.copy(e.camera.position),u.pose=j.rear,u.gaze.set(u.shown.x,.4,u.shown.z),C&&(ae(t,.1),a.hide(u));return}te(t,`me`,1),te(t,`you`,1);let ee=h(t),{ex:N,ez:U,ox:z,oz:B,px:V,pz:H,ys:L,yk:de,yaw:W,way:nt,ws:G,wk:K,big:q,side:J}=ee,[Y,X]=[t.out===`hit`,t.out===`dodge`];if(u.x=z,u.z=B,t.once(`pin`,!0,()=>u.aside(0,0,!0)),u.pinned=!0,y<T&&e.hush(),t.once(`press`,!0,()=>e.sound(`paw-press`,1)),y<oa){let r=(y-le)/(oa-le),i=r*r*(3-2*r),l=W+.3*J,[d,p]=[Math.sin(l),Math.cos(l)],m=(C?.17:.19)*O,h=O>1?Math.max(0,m-et(z,B,l)):0,[g,_]=[z-d*h,B-p*h];u.x=g,u.z=_,f(s,.3,J),a.hide(s),u.yaw=l-J;let v=u.anim.headWorld;u.pose=r>.55?eo:j.rear,u.tempo=3,u.gaze.set(v.x+Math.sin(u.yaw)*.08,v.y+.3,v.z+Math.cos(u.yaw)*.08),u.anim.nuzzle.x=-.25,u.anim.talk=.7*R(r,.25,.45),u.anim.signal.shiver=R(r,.4,.8),u.wink=[0,0],r>.55&&u.hands(R(r,.6,.85),[2.2,3.3,1.8]),t.once(`eep`,r>.4,()=>e.sound(`squeak`,.7));let b=(C?c(.42,.14,i):c(.3,.135,i))+.108*(O-1),x=(C?c(.02,.03,i):c(-.05,0,i))*O;n.put({x:g+d*x,y:b,z:_+p*x,yaw:l,tilt:C?c(.75,.35,i):c(.95,.5,i),roll:.12*J*(1-i),size:q,open:c(.1,1,R(r,.1,.75)),curl:c(.15,-.12,R(r,.1,.7)),arm:[-d*.5,1,-p*.5]}),n.sway(0,.25,0),n.flush.value=.3,e.sunlight(l+.7*J,1),e.dim(.35),ca.set(g+d*m,.016*O,_+p*m);let S=C?.62:.46;o(`sky`,ca,sa.set(ca.x-d*Math.cos(S),ca.y+Math.sin(S),ca.z-p*Math.cos(S)),C?1.36:1.08,{ease:20,deep:.4,focus:v}),e.lamp(g+(d*.1+p*.05*J)*O,.045*O,_+(p*.1-d*.05*J)*O,ta,.02*O*O);return}if(y<Q){let r=W+J*(C?-.18:-.2),[l,m]=[Math.sin(r),Math.cos(r)],h=Y?R(y,T+.02,T+.18):0,[b,x]=Y?[z+L*ee.head,B+de*ee.head]:X?[N,U]:[z,B],S=c(1,O,.6),P=(C?Y?c(.46,.235,h):X?.33:.36:Y?c(.25,.19,h):.24)*S,D=b*l+x*m,A=Math.sqrt(Math.max(0,D*D+M*M-b*b-x*x))-D,te=C&&(O===1||A-.022>.76*P),E=te?Math.min(P*.95+.02,A-.022):P*(C?1.1:1.5),re=Math.min(.62,Math.atan(P/2/E)),I=(Y?C?c(.12,.064,h):c(.085,.062,h):C?.09:.08)*S*(2*E*Math.tan(re)/P)**.7;ca.set(b+l*E,te?c(.045,.036,h)*S:function(e,t,n,r){let i=.05;if(e>t-.03)for(;i<.3&&Math.atan2(i-.057,Math.max(.01,e-t-.02))<Math.atan2(i-n,e)+r-.02;)i+=.004;return i}(E,A,I,re),x+m*E),u.yaw=r,u.gaze.copy(ca);let ae=(X?function(t,r,a,o,s){let{you:l,t:u}=t,d=R(a,o-.09,o),f=[o+.2,o+.36],m=Math.max(...f.map(e=>ne(a,e-.14,e)),0),h=.036*(R(a,f[0]-.14,f[0])-2*R(a,f[1]-.14,f[1]))*r.side,g=c(c(.2,.12,R(u,oa,o-.09)),-.002,d)+.02*m,[_,y]=[r.px+r.yk*h,r.pz-r.ys*h];n.put({x:_,y:g,z:y,yaw:r.yaw+h*3,size:r.big,open:.3+.7*(1-m),curl:.35*m,tilt:.12*(1-d)-.16*m,arm:[-r.ys*.35,1,-r.yk*.35]}),i.put(_,g,y,r.yaw,r.big);let b=ie(u,oa,o-.05),x=R(a,o+.16,o+.24);l.x=c(r.ox,r.ex,b),l.z=c(r.oz,r.ez,b),l.tempo=5,b<.8?(l.pose=j.leap,l.tempo=9,l.lift=.016*ne(b,0,.8)):(l.pose=x>.3?j.rear:function(e){let{asset:t}=e.actor.model,n=no.get(t);if(!n){let[r,i,a]=t.header.landmarks.eye.c;no.set(t,n=w({py:-.6,pz:-.3,p0:-.76,p1:.3,p2:.26,p3:.24,p4:.42,short:.2,handDown:0,toMouth:1,...to(e)?{mx:r+.42,my:i-.75,mz:a+.3}:{mx:r+.18,my:i+.68,mz:a+.35},curl:.1,hp:.2,fz:1.2,spread:.4,earBack:1,earFold:.3,breathRate:5,breath:1.3}))}return n}(l),x<.3&&!to(l)&&l.gaze.set(l.x+Math.sin(s)*.075,0,l.z+Math.cos(s)*.075),l.wink=to(l)?[0,0]:t.side>0?[1-x,1-R(a,o+.26,o+.32)]:[1-R(a,o+.26,o+.32),1-x],l.anim.signal.shiver=1-x,l.anim.overlay.cock=.25*x*t.side,l.puff=.5*(1-x),a>o+.3&&l.gaze.set(r.px,.05,r.pz)),t.once(`squish`,u>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`boom`,aa[t.level-1]),e.sound(`squeak`,.8),v(t,r,.8,s),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of f.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`paw-pat`,.8),v(t,r,.3,s)});return d-.3*m}:Y?function(t,r,a,o,s){let{you:l,t:u}=t,f=ia[t.level-1]===1?[o+.27]:[o+.2,o+.35],m=Math.max(0,...f.map(e=>ne(a,e-.14,e+.01))),h=R(a,o-.06,o),y=F(l),b=c(g(u,.094*y,.066*y,o-.05),-.002,h)+.015*m;if(h<.6)_(l,u);else{let e=c(1,.12,R(a,o+.07,o+.13));l.pose=la,l.tempo=14,l.wink=[Math.max(e,m*.9),Math.max(e,m*.9)],l.anim.signal.cheeks=.8-.4*m,l.anim.talk=a<o+.12?.9:.15,l.hands(1,ua),d(l,.42*h*(1-.35*m))}n.put({x:r.px,y:b,z:r.pz,yaw:r.yaw,tilt:.1*(1-h),roll:.01*Math.sin(u*61)*(1-h),size:r.big,open:c(.2,1,h)*(1-.8*m),curl:.12*(1-h)+.2*m,arm:[-r.ys*.3,1,-r.yk*.3]}),n.over(l.x,l.z,.05*l.size,h*.02*y),i.put(r.px,b,r.pz,r.yaw,r.big),t.once(`squish`,u>=o-.01,()=>{e.sound(`paw-squish`,1),e.sound(`boom`,aa[t.level-1]),e.sound(`squeak`,.8),v(t,r,1,s),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of f.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`squeak`,.4),e.sound(`paw-pat`,.5),v(t,r,.3,s)});return h-.35*m}:function(t,r,a,o,s){let{you:l,t:u}=t,d=F(l),f=R(a,o+.17,o+.26),m=[o+.3,o+.42],h=Math.max(...m.map(e=>ne(a,e-.12,e)),0),y=R(a,o-.05,o),b=c(g(u,.108*d,.1*d,o-.05),.09*d,y)+.02*h*d-.008*f*(1-h);_(l,u),l.lift=-.007*y*l.size,f>.3&&(l.anim.signal.shiver=0,l.hands(1-.6*f,[2.2,3.3,1.8])),l.wink=a<o+.17?[.75,.75]:[.9-.8*h,.9-.8*h],l.anim.overlay.sink=-.25*f*(1-h),n.put({x:r.px,y:b,z:r.pz,yaw:r.yaw,tilt:.42,curl:-.1,size:r.big,open:c(.4,1,y),roll:.012*Math.sin(u*67)*(1-f),arm:[-r.ys*.6,1,-r.yk*.6]}),i.put(r.px,b*.6,r.pz,r.yaw,r.big),t.once(`squish`,u>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`squeak`,.6),v(t,r,.7,s),e.press(p(r.px,r.pz,r.yaw,r.big),.42)});for(let[n,r]of m.entries())t.once(`pat${n}`,a>r,()=>e.sound(`paw-pat`,.7));return .75-.3*h})(t,ee,k,T,r);f(s,c(.35,1,ae),J),s.gaze.set(V,.03,H);let oe=C?0:Math.min(.03,.25-Math.hypot(s.x,s.z));oe>0&&(s.x-=G*oe,s.z-=K*oe),C&&a.hide(s),n.flush.value=.12,e.sunlight(r+.6*J,.5),e.dim(.12);let se=C?0:((s.x-b)*m-(s.z-x)*l)*.32,ce=C&&Y?.5*(1-h):0;o(`squash`,ca,sa.set(b+m*se+(V-b)*ce,I,x-l*se+(H-x)*ce),2*re,{ease:9,deep:.12,focus:{x:b,y:.03,z:x}}),e.lamp(b+(l*.07-m*.03*J)*O,.055*O,x+(m*.07+l*.03*J)*O,ta,.012*O*O),t.once(`purr`,y>T+.12,()=>e.sound(`paw-purr`,1));return}t.once(`lift`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep()});let rt=P((y-Q)/.13);rt<1&&n.put({x:V,y:.13+.5*rt**1.2,z:H,yaw:W,size:q,open:.6,curl:.3*rt,tilt:.2*rt,arm:C?[L*.25,1,de*.25]:[-L*.35,1,-de*.35]}),r.put(V,H,W,q,t.out===`block`?.45:1);let it=X?W+J*(C?-.4:.1):C?nt+.12*J:W-.25*J,[at,ot]=[Math.sin(it),Math.cos(it)];if(Y){let[n,r,i]=[Q+.05,Q+.33,Q+.44],a=it-.3*J;t.once(`peel`,!0,()=>{u.place(V,H,a,e.arena.ground),u.grow=O});let o=P((y-n)/(r-n)),s=y<i?0:se(y,i,i+.24),c=1-o;u.x=V+ot*.02*Math.sin(o*8)*c,u.z=H-at*.02*Math.sin(o*8)*c,u.yaw=a,u.spin=(l(a,W)+(C?0:$*J))*c,u.roll=.55*Math.sin(o*9+.6)*c,u.pitch=.4*Math.sin(o*7)*c,u.lift=(C?.15:.1)*(1-o**1.5)+.007*q*(1-s);let f=.08+.92*I(y,i+.1,i+.14,i+.17,i+.23);u.pose=la,u.tempo=y<i?14:6,u.hands(1,ua),u.legs(1,da),u.wink=y<r?[0,0]:[f,f],y>i?u.gaze.copy(e.camera.position):u.gaze.set(V+Math.sin(a)*.3,.02,H+Math.cos(a)*.3),s<.999&&d(u,1-s),u.lift+=.014*ne(y,i,i+.13),t.once(`flop`,y>r,()=>{e.sound(`paw-pat`,.8),e.kick(26,V,H,0,.16,.16)}),t.once(`boing`,y>i,()=>e.sound(`paw-boing`,1))}else if(X){let t=R(y,Q+.34,Q+.46);u.x=N,u.z=U,u.yaw=it+.75*J,u.pose=j.rear,u.tempo=4,t<.5?u.gaze.set(V,.03,H):u.gaze.copy(e.camera.position),u.wink=[t*.55,t*.55],u.anim.talk=.5*t,u.anim.overlay.sink=-.3*t}else _(u,y),u.x=V,u.z=H,u.yaw=it+J*c(1.5,.25,R(y,Q,Q+.35)),u.gaze.copy(e.camera.position),u.wink=[1-R(y,Q+.28,Q+.36),1-R(y,Q+.36,Q+.44)];let st=Q+.46,ct=R(y,Q+.02,Q+.16),lt=R(y,st+.08,st+.16),[ut,dt]=[s.anim.headWorld,s.anim.headForward];sa.set(ut.x+dt.x*.026*s.size,ut.y-.008*s.size,ut.z+dt.z*.026*s.size);let en=J>0?`R`:`L`,Z=[.95,.5,1.7],tn=lt>.3?[1.7,-.4,-2]:oe(s,sa,en);s.pose=E.proud,s.tempo=4,en===`R`?s.hands(Math.max(ct,.2),tn,Z):s.hands(Math.max(ct,.2),Z,tn),lt>.3?s.gaze.copy(e.camera.position):y>Q+.18?s.gaze.copy(sa):s.gaze.set(V,.01,H),s.wink=[0,0],s.puff=.6*R(y,st,st+.04),s.lift=.018*ne(y,st,st+.12),t.once(`oh`,y>st,()=>e.sound(`gasp`,.8)),e.sunlight(nt+2.1*J,.55);let nn=X&&C?.5:1,rn=[[-.115,.02],[.115,.02],[0,.125],[0,-.075]].map(([e,t])=>[V+(e*de+t*L)*q*nn,0,H+(t*de-e*L)*q*nn,.012]),an=Y?[]:[[u.x,.045*u.size,u.z,.045*u.size]];e.frame(`print`,[...rn,...an,[s.shown.x,.118*F(s),s.shown.z,.012],[s.shown.x,.05*D,s.shown.z,(re(s)?.068:.034)*D]],{az:it,el:C?X?.62:.86:.8,fov:C?58:34,pad:C?.03:.05,up:C?X?-.12:-.08:0,ease:7,deep:.3}),e.lamp(u.x+at*.13,.12,u.z+ot*.13,ta,.018)},after(e,t){m();let{px:n,pz:i,yaw:a,big:o}=h(e),s=1-R(t,.05,.9);return r.put(n,i,a,o,s*(e.out===`block`?.45:1)),s>.02},rest:m}}export{uo as default};