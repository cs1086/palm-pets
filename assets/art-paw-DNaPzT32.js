import{Ci as k,Fo as x,Hi as T,Ht as e,Io as i,Jt as a,Kr as o,Li as s,Ln as c,Lo as l,Mo as u,No as d,Ro as f,Ut as p,Vi as m,Wt as h,Yr as g,Zr as _,ai as v,cr as y,di as b,hr as t,lr as S,nn as P,no as w,on as n,pi as I,qr as D,rr as O,ui as r,xr as A,zi as j}from"./index-ByRL2kbP.js";import{p as M}from"./duel-BxauwPSI.js";import{t as N}from"./sim-DYM_HcFW.js";import{B as ee,C,E,F,G as te,I as ne,J,K as re,N as ie,R as ae,U as R,X as z,Z as oe,_ as B,d as se,g as V,o as ce,q as le,v as H,w as U,y as W}from"./arts-C6HCTtVi.js";import{t as ue}from"./offstage-BMV1ZZhf.js";import{n as de,t as et}from"./room-CfZ790Ox.js";function G(e,t,n,r,i,a,o=0,s=0){let[c,l,u,d]=[Math.sin(o),Math.cos(o),Math.sin(s),Math.cos(s)],f=Math.min(r,i,a);return(o,s,p)=>{let m=o-e,h=s-t,g=p-n,_=(m*l-g*c)/r,v=m*c+g*l,y=(h*d-v*u)/i,b=(v*d+h*u)/a,x=Math.sqrt(_*_+y*y+b*b),S=Math.sqrt(_*_/(r*r)+y*y/(i*i)+b*b/(a*a));return S<1e-6?-f:x*(x-1)/S}}function tt(e,t,n,r,i,a,o,s){let[c,l,u]=[i-e,a-t,o-n],d=1/(c*c+l*l+u*u);return(i,a,o)=>{let f=i-e,p=a-t,m=o-n,h=Math.min(1,Math.max(0,(f*c+p*l+m*u)*d)),g=f-c*h,_=p-l*h,v=m-u*h;return Math.sqrt(g*g+_*_+v*v)-(r+(s-r)*h)}}var K=(e,t,n)=>{let r=Math.max(0,n-Math.abs(e-t))/n;return Math.min(e,t)-r*r*n*.25},q=[[-.0865,.036,-.4,.97],[-.0345,.0865,-.11,1.03],[.0355,.088,.1,1.04],[.0875,.034,.38,.96]],L=q.map(([e,t,n])=>[e*.76-Math.sin(n)*.012,.05,t-Math.cos(n)*.045]),Y=[0,.088,-.045],X=(()=>{let[e,t]=[.86,-.3],n=Math.hypot(e,t);return[0,e/n,t/n]})(),Z=q.map(([e,t,n,r])=>{let[i,a]=[Math.sin(n),Math.cos(n)],o=G(e+i*.006,.0435,t+a*.004,.0392*r,.0365*r,.0465*r,n,.12),s=tt(e-i*.01,.056,t-a*.012,.0365*r,e*.7,.092,t-.056,.042);return(e,t,n)=>K(o(e,t,n),s(e,t,n),.024)}),nt=G(0,.062,-.012,.104,.049,.066),rt=G(0,.07,.012,.105,.046,.07,0,-.42),it=tt(0,.09,-.022,.081,0,.19,-.066,.079),at=tt(0,.19,-.066,.079,0,.98,-.34,.112),ot=q.map(([e,t,n,r])=>G(e,.0185,t,.0232*r,.0185,.0312*r,n,.03)),st=[G(0,.021,-.002,.0475,.021,.0345),G(-.0385,.0215,-.0335,.0258,.0205,.0262,.32),G(0,.0215,-.0395,.0272,.0213,.0272),G(.0385,.0215,-.0335,.0258,.0205,.0262,-.32)],ct=G(0,.142,-.1235,.0145,.0185,.0135,0,.36),lt=(e,t,n)=>{let r=Z[0](e,t,n);for(let i=1;i<4;i++)r=K(r,Z[i](e,t,n),.005);return-K(-K(-K(-K(K(nt(e,t,n),rt(e,t,n),.03),Math.min(it(e,t,n),at(e,t,n)),.045),t-.0175,.016),r,.022),ut(e,t,n)-.0012,.006)},ut=(e,t,n)=>{let r=K(K(st[1](e,t,n),st[3](e,t,n),.004),st[2](e,t,n),.007);return K(st[0](e,t,n),r,.012)},dt=(e,t,n)=>{let r=9;for(let i of ot)r=Math.min(r,i(e,t,n));return r},Q=(e,t,n)=>Math.min(ut(e,t,n),ct(e,t,n),dt(e,t,n)),en=(e,t,n,r,i,a=.0012)=>{let o=e(t+a,n,r)-e(t-a,n,r),s=e(t,n+a,r)-e(t,n-a,r),c=e(t,n,r+a)-e(t,n,r-a),l=1/Math.max(1e-9,Math.hypot(o,s,c));i[0]=o*l,i[1]=s*l,i[2]=c*l};function*tn(e,t,n,r,i=e=>e){let[a,o,s]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),c=new Float32Array(a*o*s),l=r*4*.95,u=Float32Array.from({length:o},(e,n)=>i(t[1]+n*r));for(let n=0;n<o;n+=4){for(let i=0;i<s;i+=4)for(let d=0;d<a;d+=4){let[f,p,m]=[Math.min(a,d+4),Math.min(o,n+4),Math.min(s,i+4)],h=(u[p-1]-u[n])/2,g=e(t[0]+(d+1.5)*r,u[n]+h,t[2]+(i+1.5)*r),_=Math.abs(g)<l+h;for(let s=i;s<m;s++)for(let i=n;i<p;i++)for(let n=d;n<f;n++)c[(s*o+i)*a+n]=_?e(t[0]+n*r,u[i],t[2]+s*r):g}yield}let d=new Int32Array(a*o*s).fill(-1),f=[],p=[],m=(e,t,n)=>(n*o+t)*a+e,h=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],g=new Float32Array(8);for(let e=0;e<s-1;e++){for(let n=0;n<o-1;n++)for(let o=0;o<a-1;o++){let a=0;for(let t=0;t<8;t++)g[t]=c[m(o+(t&1),n+(t>>1&1),e+(t>>2))],g[t]<0&&(a|=1<<t);if(!a||a===255)continue;let[s,l,u,_]=[0,0,0,0];for(let[e,t]of h){if((a>>e&1)==(a>>t&1))continue;let n=g[e]/(g[e]-g[t]);s+=(e&1)+((t&1)-(e&1))*n,l+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,u+=(e>>2)+((t>>2)-(e>>2))*n,_++}d[m(o,n,e)]=f.length/3,f.push(t[0]+(o+s/_)*r,i(t[1]+(n+l/_)*r),t[2]+(e+u/_)*r);let v=a&1;for(let[t,r,i]of[[1,2,4],[2,4,1],[4,1,2]]){if((a>>t&1)===v||(r===1||i===1?o:1)===0||(r===2||i===2?n:1)===0||(r===4||i===4?e:1)===0)continue;let s=(t,r)=>d[m(o-((t|r)&1),n-((t|r)>>1&1),e-((t|r)>>2))],[c,l,u,f]=[s(0,0),s(r,0),s(r,i),s(i,0)];v?p.push(c,l,u,c,u,f):p.push(c,u,l,c,f,u)}}e%8==7&&(yield)}let _=new Float32Array(f.length),v=[0,0,0];for(let t=0;t<f.length;t+=3)en(e,f[t],f[t+1],f[t+2],v),_.set(v,t),t%3e3==0&&(yield);return{at:new Float32Array(f),normal:_,index:new Uint32Array(p)}}function nn(e,t,n,r){let i=an(t,n);r[4]=f(-.012,.075,i);let a=9;for(let r=0;r<4;r++)a=Math.min(a,rn[r]=Z[r](e,t,n));let o=0;for(let e=0;e<4;e++)o+=rn[e]=Math.exp((a-rn[e])/.0065);for(let t=0;t<4;t++){let[i,,a]=L[t],s=q[t][2];r[t]=rn[t]/o*f(-.012,.032,(e-i)*Math.sin(s)+(n-a)*Math.cos(s))*(1-r[4])}}var rn=[0,0,0,0],an=(e,t)=>(e-Y[1])*X[1]+(t-Y[2])*X[2],on=(e,t,n)=>Math.min(lt(e,t,n),Q(e,t,n)),sn=(e,t,n,r,i,a,o=1)=>{let s=1;for(let[c,l]of[[.005,.3],[.012,.32],[.026,.3],[.05,.22]]){let u=c*o;s-=l*Math.max(0,u-on(e+r*u,t+i*u,n+a*u))/u}return d(s)};function cn(e,t,[n,r,a],o,s,c,l=[0,0,0]){let[u,d,p]=[-X[0]*o[4],-X[1]*o[4]-.25*(1-o[4]),-X[2]*o[4]+.8*(1-o[4])];for(let e=0;e<4;e++)u+=Math.sin(q[e][2])*o[e]*1.4,p+=Math.cos(q[e][2])*o[e];if(s>0){let n=f(-.02,-.055,t),[r,a]=[e+.03*(i(e*60,t*60,5)-.5),t-.016],o=Math.max(.004,Math.hypot(r,a));u=x(u,x(r/o,-e*5,n),s),d=x(d,0,s),p=x(p,x(a/o,1,n),s)}u+=l[0],d+=l[1],p+=l[2];let m=u*n+d*r+p*a;[u,d,p]=[u-n*m,d-r*m,p-a*m];let h=1/Math.max(1e-6,Math.hypot(u,d,p));c[0]=u*h,c[1]=d*h,c[2]=p*h}var ln=(e,t)=>f(.3,-.4,t)*f(.085,.05,e),un=[[.72,.6,.5],[.92,.89,.84]],dn=[[.62,.48,.36],[.9,.8,.66]],er=[[.5,.29,.14],[.7,.36,.13]],tr=[[.32,.13,.05],[.4,.125,.026]];function nr(e,t,n,r,a,o){let s=an(t,n),c=Math.atan2(e,(n-Y[2])*X[1]-(t-Y[1])*X[2]),[l,u]=[Math.sin(c),Math.cos(c)],d=.112+.05*(i(l*1.6+4,u*1.6,1.5)-.5)+.02*(i(l*6,u*6+9,s*30)-.5),p=f(d-.007,d+.009,s),m=s/.062+.55*i(l*1.4,u*1.4+5,s*7)+.16*l,h=Math.abs(m-Math.floor(m)-.5)*2,g=f(.4,.66,h)*f(.26,.46,i(l*2.1+7,u*2.1,s*15));for(let e=0;e<3;e++){let t=x(un[a][e],dn[a][e],r);o[e]=x(t,x(er[a][e],tr[a][e],g),p)}}var rr=512;function ir(e){let[t,n]=[1/0,-1/0];for(let r of e)[t,n]=[Math.min(t,r),Math.max(n,r)];let r=e=>Math.floor((e-t)/(n-t)*4095),i=new Uint32Array(4097);for(let t of e)i[r(t)+1]++;for(let e=0;e<4096;e++)i[e+1]+=i[e];let a=new Uint32Array(e.length);for(let t=0;t<e.length;t++)a[i[r(e[t])]++]=t;return a}function*ar(e,t,n){let r=yield*tn(lt,[-.15,-.004,-.46],[.15,.405,.16],e,e=>e<.15?e:.15+(e-.15)*3.2),a=yield*tn((e,t,n)=>Math.max(Q(e,t,n),t-.165),[-.125,-.004,-.146],[.125,.168,.13],e*.62),[o,s]=[r.at.length/3,a.at.length/3],c=new Float32Array((o+s)*3),u=new Float32Array((o+s)*3);c.set(r.at),c.set(a.at,o*3),u.set(r.normal),u.set(a.normal,o*3);let p=new Uint8Array((o+s)*4),m=new Uint8Array((o+s)*4),h=new Uint8Array((o+s)*4),g=new Int8Array((o+s)*4),_=[0,0,0],v=[0,0,0,0,0],b=[0,0,0],P=new Uint8Array(o+s);for(let e=0;e<o+s;e++){let[t,n,r]=[c[e*3],c[e*3+1],c[e*3+2]],[i,a,s]=[u[e*3],u[e*3+1],u[e*3+2]],l=e>=o;nn(t,n,r,v);let d=l?lt(t,n,r):Q(t,n,r);P[e]=+(d<-.005);for(let t=0;t<4;t++)p[e*4+t]=Math.round(v[t]*255);m[e*4]=l?255:0,m[e*4+1]=Math.round(v[4]*255),m[e*4+2]=Math.round(sn(t,n,r,i,a,s)*255),m[e*4+3]=Math.round((l?f(-.001,.0085,d):f(.014,.001,d))*255),nr(t,n,r,l?0:or(t,n,r,a),0,b);for(let t=0;t<3;t++)h[e*4+t]=Math.round(Math.sqrt(b[t])*255);cn(t,r,[i,a,s],v,ln(n,a),_);for(let t=0;t<3;t++)g[e*4+t]=Math.round(_[t]*127);e%1500==0&&(yield)}let w=[];for(let[e,t]of[[r.index,0],[a.index,o]])for(let n=0;n<e.length;n+=3){let[r,i,a]=[e[n]+t,e[n+1]+t,e[n+2]+t];P[r]&&P[i]&&P[a]||w.push(r,i,a)}let T=new S;T.setAttribute(`position`,new y(c,3)),T.setAttribute(`normal`,new y(u,3)),T.setAttribute(`aToes`,new y(p,4,!0)),T.setAttribute(`aOwn`,new y(m,4,!0)),T.setAttribute(`aInk`,new y(h,4,!0)),T.setAttribute(`aNap`,new y(g,4,!0)),T.setIndex(w);let I=l(41),D=new Float64Array(r.index.length/3),O=0;for(let e=0;e<D.length;e++){let[t,n,i]=[r.index[e*3]*3,r.index[e*3+1]*3,r.index[e*3+2]*3],[a,o,s]=[r.at[n]-r.at[t],r.at[n+1]-r.at[t+1],r.at[n+2]-r.at[t+2]],[c,l,u]=[r.at[i]-r.at[t],r.at[i+1]-r.at[t+1],r.at[i+2]-r.at[t+2]],d=Math.hypot(o*u-s*l,s*c-a*u,a*l-o*c),p=an(r.at[t+1],r.at[t+2]),m=Q((r.at[t]+r.at[n]+r.at[i])/3,(r.at[t+1]+r.at[n+1]+r.at[i+1])/3,(r.at[t+2]+r.at[n+2]+r.at[i+2])/3);O+=d*x(1,.2,f(.06,.4,p))*(m<0?0:1),D[e]=O}let k=new Uint32Array(rr*3*Math.ceil(t/rr)*4),A=new Float32Array(k.buffer),j=new Uint8Array(k.buffer),M=new Int8Array(k.buffer),[N,ee]=[new Float32Array(t),new Float32Array(t)],C=(e,t)=>M[e]=Math.round(d(t,-1,1)*127),E=(e,t)=>j[e]=Math.round(d(t)*255),F=0;for(let e=0;e<t;e++){let a=(e+I.next())/t*O;for(;F<D.length-1&&D[F]<a;)F++;let[o,s,c]=[r.index[F*3]*3,r.index[F*3+1]*3,r.index[F*3+2]*3],[l,u]=[I.next(),I.next()];l+u>1&&([l,u]=[1-l,1-u]);let p=(e,t)=>e[o+t]*(1-l-u)+e[s+t]*l+e[c+t]*u,[m,h,g]=[p(r.at,0),p(r.at,1),p(r.at,2)];for(let e=0;e<6&&Q(m,h,g)<4e-4;e++)[l,u]=[I.next(),I.next()],l+u>1&&([l,u]=[1-l,1-u]),[m,h,g]=[p(r.at,0),p(r.at,1),p(r.at,2)];let[y,S,P]=[p(r.normal,0),p(r.normal,1),p(r.normal,2)],w=1/Math.hypot(y,S,P);[y,S,P]=[y*w,S*w,P*w],nn(m,h,g,v);let[T,k,j,M]=[I.next(),I.next(),I.next(),I.next()],te=an(h,g),ne=f(.08,.45,te),J=ln(h,S),re=sn(m,h,g,y,S,P,1.6),ie=Q(m,h,g),ae=f(.012,.001,ie)*f(.09,.05,h),R=or(m,h,g,S),[z,oe,B]=[i(m*42,h*42,g*42+3)-.5,i(m*42+9,h*42,g*42)-.5,i(m*42,h*42+7,g*42)-.5],se=.2+1.1*R+.3*J,V=.24+.18*Math.max(J,R);cn(m,g,[y,S,P],v,J,_,[z*se+(T-.5)*V,oe*se+(k-.5)*V,B*se+(j-.5)*V]);let[ce,le,H]=_,U=x(x(x(.025,.0185,J),.0235,R),.0125,ae*(1-R))*x(1,1.5,ne)*x(.72,1.22,M);U*=x(1,x(.5,1,f(.2,.65,re)),1-J);let W=d(x(x(.1,.42,J),.7,R)+(k-.5)*.18),ue=U;if(ie<.035&&j>.12){let e=x(1.25,.5,W),[t,n]=[Math.cos(e),Math.sin(e)];for(let e=0;e<4&&Q(m+(y*t+ce*n)*U,h+(S*t+le*n)*U,g+(P*t+H*n)*U)<.0012;e++)U*=.72}let de=x(.0011,.0024,ne)*x(.75,1.3,j)*n*x(.4,1,U/ue),et=x(.0078,.015,ne),[G,tt,K]=[Math.floor(m/et),Math.floor(h/et),Math.floor(g/et)],q=e=>i(G*7.31+e*3.1,tt*5.77+e,K*9.13-e),L=[(G+q(1))*et-m,(tt+q(2))*et-h,(K+q(3))*et-g];N[e]=h,ee[e]=-g;let Y=e*12;A.set([m,h,g,U],Y);let X=Y*4+16;C(X,y),C(X+1,S),C(X+2,P),C(X+3,I.next()*2-1),C(X+4,ce),C(X+5,le),C(X+6,H),C(X+7,W);for(let e=0;e<4;e++)E(X+8+e,v[e]);nr(m,h,g,R,0,b);for(let e=0;e<3;e++)E(X+12+e,Math.sqrt(b[e]));let Z=.62*i(m*105,h*105,g*105)+.38*i(m*260+5,h*260,g*260);E(X+15,re*x(.62,1,f(.28,.66,Z)));for(let e=0;e<3;e++)C(X+16+e,L[e]/.016);C(X+19,x(x(.3,.5,J),.75,R)),nr(m+ce*U*.6,h+le*U*.6,g+H*U*.6,R,1,b);let nt=x(.8,1.08,T)*.9;for(let e=0;e<3;e++)E(X+20+e,Math.sqrt(Math.min(1,b[e]*nt)));E(X+23,v[4]),E(X+24,de/.008),E(X+25,R),E(X+26,J),E(X+27,ae),e%1200==0&&(yield)}return{geometry:T,strands:k,lines:[ir(N),ir(ee)]}}var or=(e,t,n,r)=>f(.25,-.35,r)*f(.05,.03,t)*f(-.03,.02,n)*f(.108,.082,n)*f(.075,.045,Math.abs(e))*f(.0015,.008,Q(e,t,n)),sr=`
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
}`,cr=`
#include <common>
precision highp sampler2DShadow;
uniform highp usampler2D uStrand;
/** 一根毛有幾個頂點、它的倒數、節數的倒數 */
uniform vec3 uKnots;
uniform float uHeight;
uniform vec3 uSway;
uniform vec4 uSpark;
uniform vec3 uSparkLit;
${sr}
${n}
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
`,[lr,ur,dr,ei,ti]=[new r,new r,new m,new m,new m],[ni,ri,ii]=[new m(1,0,0),new m(0,1,0),new m(0,0,1)],[ai,oi]=[new o,new o],si=new m(...X),ci=class e{skin;fur;bones=Array.from({length:6},()=>new o().makeTranslation(0,-9,0));u={uPaw:{value:this.bones},uFloor:{value:new T(0,.0022,.55,0)},uLump:{value:new T(0,0,.05,0)}};flush={value:0};kit;constructor(e,t,{geometry:n,strands:r,lines:i}){this.kit=e;let o=e.keep(new _({roughness:.9}));o.userData.paw=this.u,o.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u,{uFlush:this.flush}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
          attribute vec4 aToes, aOwn, aInk, aNap; varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed;
          ${sr}`).replace(`#include <beginnormal_vertex>`,`
          mat4 paw = pawSkin(aToes, aOwn.y);
          vec3 objectNormal = normalize(mat3(paw)*normal);
          float pressed; vec3 placed = pawPress((paw*vec4(position, 1.)).xyz, objectNormal, pressed);
          objectNormal = normalize(mix(objectNormal, vec3(0., -1., 0.), pressed*.8*step(objectNormal.y, 0.)));
          vRest = position; vOwn = aOwn; vInk = aInk.rgb*aInk.rgb; vNap = aNap.xyz; vPressed = pressed;`).replace(`#include <begin_vertex>`,`vec3 transformed = placed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed; uniform float uFlush; uniform vec4 uFloor;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${c}`).replace(`#include <color_fragment>`,`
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
          reflectedLight.indirectDiffuse += blood*uFlush*(.35 + .65*pow(1. - abs(dot(normal, geometryViewDir)), 2.));`)},o.customProgramCacheKey=()=>`duel-paw`,this.skin=e.add(new D(e.keep(n),o)),this.skin.frustumCulled=!1,this.skin.castShadow=this.skin.receiveShadow=!0;let l=e.keep(new g({depthPacking:b}));l.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aToes, aOwn;
${sr}`).replace(`#include <begin_vertex>`,`mat4 paw = pawSkin(aToes, aOwn.y); float pressed; vec3 transformed = pawPress((paw*vec4(position, 1.)).xyz, normalize(mat3(paw)*normal), pressed);`)},l.customProgramCacheKey=()=>`duel-paw-shade`,this.skin.customDepthMaterial=l;let u=e.keep(new A(r,rr*3,r.length/4/(rr*3),I,j));u.internalFormat=`RGBA32UI`,u.needsUpdate=!0;let d=e.low?2:3,f=t.actor.model.hair,v=e.keep(new k({vertexShader:cr,fragmentShader:f.meshes[0].material.fragmentShader,lights:!0,side:2,alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...s.clone(O.lights),...this.u,uStrand:{value:u},uKnots:{value:new m(d*2+1,1/(d*2+1),1/d)},uHeight:{value:900},uSway:{value:new m},uSH:{value:e.arena.ambient.c},uPool:{value:h},uCover:{value:p},uSpark:{value:a.at},uSparkLit:{value:a.color},uGlint:{value:new T(.05,110,.9,7)}}}));this.fur=e.add(new D(e.keep(function(e,t){let n=t*2+1,r=new Uint32Array(e.length*e[0].length*(t*2-1)*3),i=0;for(let a of e)for(let e of a)for(let a=0,o=e*n;a<t;a++,o+=2)r[i++]=o,r[i++]=o+1,a<t-1&&(r[i++]=o+3,r[i++]=o,r[i++]=o+3),r[i++]=o+2;let a=new S;return a.setIndex(new y(r,1)),a}(i,d)),v)),this.fur.frustumCulled=!1,this.fur.renderOrder=-19,this.skin.renderOrder=-18,this.fur.receiveShadow=!0}static async make(t,n){let{low:r,rich:i}=t;return new e(t,n,await P(r?ar(.0075,9e3,2.6):i<1?ar(.0055,3e4,1.4):ar(.0048,56e3,1)))}put(e){let{bones:t}=this;this.skin.visible=this.fur.visible=!0,this.shown(!0),this.fur.material.uniforms.uHeight.value=this.kit.stage.inner.y,ui(e,lr);let n=t[4].compose(ei.set(e.x,e.y,e.z),lr,dr.setScalar(e.size)),[r,i]=[e.open??0,e.curl??0];for(let e=0;e<4;e++){let a=q[e][2];ur.setFromAxisAngle(ri,a*.62*r).multiply(li.setFromAxisAngle(ti.set(Math.cos(a),0,-Math.sin(a)),i)),di(n,L[e],ur,t[e])}e.arm?(ei.set(...e.arm).normalize().applyQuaternion(ui(e,lr).invert()),ur.setFromUnitVectors(si,ei)):ur.identity(),di(n,Y,ur,t[5]),ei.copy(this.kit.arena.camera.position).applyMatrix4(ai.copy(n).invert());let a=this.fur.geometry.index.count/2;this.fur.geometry.setDrawRange(ei.z>-ei.y?a:0,a)}shown(e){let t=this.skin.material;t.colorWrite=t.depthWrite=e}ghost(){this.fur.visible=!1,this.shown(!1)}over(e,t,n,r){this.u.uLump.value.set(e,t,n,r)}sway(e,t,n){this.fur.material.uniforms.uSway.value.set(e,t,n)}at(e,t,n,r,i=4){return r.set(e,t,n).applyMatrix4(this.bones[i])}hide(){this.skin.visible=this.fur.visible=!1,this.u.uLump.value.w=0,this.flush.value=0,this.sway(0,0,0)}},li=new r,ui=(e,t)=>t.setFromAxisAngle(ri,e.yaw).multiply(ur.setFromAxisAngle(ni,-(e.tilt??0))).multiply(ur.setFromAxisAngle(ii,e.roll??0)).multiply(ur.setFromAxisAngle(ri,e.spin??0));function di(e,[t,n,r],i,a){ai.makeTranslation(t,n,r).multiply(oi.makeRotationFromQuaternion(i)).multiply(oi.makeTranslation(-t,-n,-r)),a.multiplyMatrices(e,ai)}var ea=new t(`#ffd9a8`),ta=new t(`#cdb799`),na=[.95,1.06,1.18],ra=[1,2,2],ia=[.5,.75,1],[aa,$]=[1.84,2.54],oa=Math.PI*2,[sa,ca]=[new m,new m],la=w({py:-1.12,p0:-.04,p1:.08,p2:.04,p3:.1,p4:0,flat:1,spread:.62,tuck:-.9,fz:-.6,earBack:.5,earFold:.25,lid:.5,jaw:.16,breathRate:1.4,breath:1.2}),[ua,da]=[[2.5,-.9,2.6],[2.2,.2,-1.2]],eo=w({py:-.45,pz:-.05,p0:-.86,p1:.16,p2:.2,p3:.12,p4:.2,short:.14,handDown:0,hx:1.4,hy:1.6,hz:3,curl:0,hp:-.6,fz:1,spread:.4,earBack:.85,breathRate:4,breath:1.4}),to=e=>e.actor.species.id===`dwarf-hamster`,no=new WeakMap,ro=.0105,io=N-.018,[ao,oo]=[-.172,-.132];function*so(e){let[t,n]=[Math.round(.344/e)+1,Math.round(.312/e)+1],[r,a,o]=[new Float32Array(t*n),new Float32Array(t*n).fill(1),new Uint8Array(t*n)],s=new Float32Array(t*n*3),c=new Float32Array(t*n*3);for(let l=0;l<n;l++){for(let n=0;n<t;n++){let[u,p,m]=[ao+n*e,oo+l*e,l*t+n],h=.8+.42*i(u*70,p*70,3),g=Q(u,ro,p);if(o[m]=+(g<.05),c[m*3+2]=f(.042,.02,g),g>0)r[m]=ro*(1+g/.006*.34*Math.exp(1-g/.006))*f(.052,.012,g)*h;else{let e=0;for(let t=0;t<9;t++){let t=Q(u,e,p);if(t<1e-4)break;e+=t}r[m]=ro*d(e/ro)**1.25*x(1,h,.5),a[m]=1-.55*Math.exp(g/.007)}s.set([u,r[m],p],m*3)}l%6==5&&(yield)}let l=[];for(let i=0;i<n;i++)for(let a=0;a<t;a++){let s=i*t+a;c[s*3]=(r[i*t+Math.min(t-1,a+1)]-r[i*t+Math.max(0,a-1)])/(2*e),c[s*3+1]=(r[Math.min(n-1,i+1)*t+a]-r[Math.max(0,i-1)*t+a])/(2*e),i<n-1&&a<t-1&&o[s]+o[s+1]+o[s+t]+o[s+t+1]&&l.push(s,s+t,s+t+1,s,s+t+1,s+1)}let u=new S;return u.setAttribute(`position`,new y(s,3)),u.setAttribute(`normal`,new y(Float32Array.from({length:s.length},(e,t)=>+(t%3==1)),3)),u.setAttribute(`aSlope`,new y(c,3)),u.setAttribute(`aPit`,new y(a,1)),u.setIndex(l),{geometry:u,high:r,nx:t,nz:n,step:e}}var co=class{mesh;mould;rise={value:0};ground;flat;constructor(e,t){this.mould=t,this.ground=e.arena.ground,this.flat=e.arena.ground.height;let n=e.scene.children.find(e=>e.isMesh&&e.geometry.type===`CircleGeometry`)?.material,r=e.keep(n?n.clone():new _({color:`#a89a85`}));r.onBeforeCompile=(e,t)=>{n?.onBeforeCompile(e,t),e.uniforms.uRise=this.rise,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uRise; attribute vec3 aSlope; attribute float aPit; varying vec4 vHill;`).replace(`#include <begin_vertex>`,`
          // 木板裡面才有沙，再過去就沉到石板底下
          float toEdge = length((modelMatrix*vec4(position, 1.)).xz), pile = uRise*(1. - smoothstep(${io.toFixed(3)}, ${N.toFixed(3)}, toEdge));
          vec3 transformed = vec3(position.x, position.y*pile + .0004 - .03*step(${(N+.006).toFixed(3)}, toEdge), position.z);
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
          reflectedLight.directDiffuse *= mix(1., vHill.z, .35);`)},r.customProgramCacheKey=()=>`duel-paw-print`,this.mesh=e.add(new D(e.keep(t.geometry),r)),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=!e.low,this.mesh.userData.sketch=[.62,.52,.4]}put(e,t,n,r,i){let{mesh:a,ground:o,mould:{high:s,nx:c,nz:l,step:u}}=this;a.visible=i>.02,a.position.set(e,0,t),a.rotation.y=n,a.scale.setScalar(r),this.rise.value=i;let[d,p]=[Math.sin(n)/r,Math.cos(n)/r];o.height=(n=0,a=0)=>{let[o,m]=[n-e,a-t],[h,g]=[(o*p-m*d-ao)/u,(o*d+m*p-oo)/u],[_,v]=[Math.floor(h),Math.floor(g)];if(_<0||v<0||_>=c-1||v>=l-1)return 0;let[y,b,S]=[h-_,g-v,v*c+_];return x(x(s[S],s[S+1],y),x(s[S+c],s[S+c+1],y),b)*r*i*(1-f(io,N,Math.hypot(n,a)))}}hide(){this.mesh.visible=!1,this.ground.height=this.flat}},lo=class{mesh;u={uUnder:{value:new T(0,0,0,0)}};constructor(e){this.mesh=e.add(new D(e.keep(new v(.62,.62).rotateX(-Math.PI/2)),e.keep(new k({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:this.u,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform vec4 uUnder; varying vec2 vP;
        float blob(vec2 c, vec2 r){ return smoothstep(1.25, .35, length((vP - c)/(r + uUnder.x*.8))); }
        void main(){
          vec2 toe = vec2(.042, .05);
          float tips = max(max(blob(vec2(-.0865, .04), toe), blob(vec2(-.0345, .088), toe)), max(blob(vec2(.0355, .09), toe), blob(vec2(.0875, .038), toe)));
          float k = 1. - (1. - blob(vec2(0., -.018), vec2(.11, .085)))*(1. - .8*tips);
          gl_FragColor = vec4(mix(vec3(1.), vec3(.1, .075, .06), k*uUnder.y), 1.);
        }`})))),this.mesh.renderOrder=1,this.mesh.userData.skip=!0}put(e,t,n,r,i){this.mesh.visible=!0,this.mesh.position.set(e,.0012,n),this.mesh.rotation.y=r,this.mesh.scale.setScalar(i);let a=Math.max(0,t)/i;this.u.uUnder.value.set(a,.85*Math.exp(-a*9),0,0)}};async function uo(e,t){e.voice(`paw-loom`,.35,()=>{let[e,t]=[B(300),B(90)],n=U(()=>41);return H(1.3,(r,i)=>(e(W())*1.4+t(W())*3+n(r)*.3)*Math.sin(Math.PI*Math.min(1,i*1.05))**1.5)}),e.voice(`paw-press`,.31,()=>{let[e,t,n]=[B(240),B(900),B(80)],r=U(e=>66-24*Math.min(1,e/.9));return H(.92,(i,a)=>{let o=W(),s=.8+.2*Math.sin(oa*7*i);return(e(o)*1.5*s+t(o)*.5*a+n(W())*3+r(i)*.35)*(.12+.88*a**1.7)*Math.min(1,i/.05,(1-a)*16)})}),e.voice(`paw-squish`,.47,()=>{let e=U(e=>62+130*Math.exp(-e/.02)),[t,n]=[C(620,260),C(1150,420)],r=B(420);return H(.5,i=>{let a=W(),o=V(i-.03,.02,.07)*(.55+.45*Math.sin(oa*38*i));return e(i)*V(i,.002,.09)*1.1+r(a)*V(i,.002,.05)*2.6+(t(a)*5+n(a)*4)*o})}),e.voice(`paw-purr`,.3,()=>{let[e,t]=[B(380),B(120)];return H(1.5,(n,r)=>{let i=Math.max(0,Math.sin(oa*25*n))**3,a=.6+.4*Math.sin(oa*1.15*n+.6);return(e(W())*1.6+t(W())*4)*(.12+i)*a*Math.sin(Math.PI*r)**.4})}),e.voice(`paw-pat`,.37,()=>{let e=U(e=>58+60*Math.exp(-e/.018)),[t,n,r]=[B(360),B(1500),B(300)];return H(.26,i=>{let a=W();return e(i)*V(i,.004,.06)+t(a)*V(i,.003,.04)*2+(n(a)-r(a))*V(i,.006,.05)*1.5})}),e.voice(`paw-boing`,.3,()=>{let e=U(e=>210+330*Math.min(1,e/.07)+26*Math.sin(oa*17*e));return H(.34,t=>e(t)*V(t,.004,.08))});let n=await ci.make(e,t),r=new co(e,await P(so(e.low?.0045:e.rich<1?.003:.0023))),i=new lo(e),a=new ue;function o(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}let s=(t,n,r,i,a,o,s,c,l,u=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:l*(.75+Math.random()*.5),size:s,grow:u,color:ta,power:.4,opacity:c,drag:2.4,spin:.8-Math.random()*1.6}),c=new Map;function l(e,t){let n=e.actor.model.group.scale,r=c.get(e)??n.x;c.set(e,r),n.set(r*(1+.3*t),r*(1-.7*t),r*(1+.14*t))}function f(e,t,n){e.pose=E.proud,e.tempo=4;let r=[x(1.9,1.1,t),x(3.3,-.4,t),x(1.9,5,t)],i=[.95,.5,1.7];n>0?e.hands(1,r,i):e.hands(1,i,r)}function p(e,t,n,r){let[i,a]=[Math.sin(n),Math.cos(n)],o=(o,s,c,l,u)=>({x:e+(o*a+s*i)*r,z:t+(s*a-o*i)*r,r:c*r,thin:l,angle:n+u});return[...q.map(([e,t,n,r])=>o(e,t,.027*r,.76,n)),o(0,-.002,.042,.72,Math.PI/2),o(-.0385,-.0335,.0225,.98,.32),o(0,-.0395,.0235,1,0),o(.0385,-.0335,.0225,.98,-.32)]}let m=()=>{a.back(),function(){for(let[e,t]of c)e.actor.model.group.scale.setScalar(t);c.clear()}(),n.hide(),i.mesh.visible=!1,r.hide()};function h(e){let{you:t,view:n,tall:r}=e,[i,a]=e.to[e.i],[o,s]=e.to[e.j],c=Math.atan2(o-i,s-a),[l,u]=[e.out===`hit`,e.out===`dodge`],f=na[e.level-1]*d(1+(R(t)-1)*.4,.92,1.5),p=u?.2*f:l?.04*f:0,m=u?1.05:r?Math.PI:1.45,h=N-.105*f,g=(u?[0,.2,-.2,.4,-.4,.65,.9,1.2]:[0]).flatMap(e=>[n,-n].map(t=>{let i=c+t*(m+e),[a,l]=[Math.sin(i),Math.cos(i)],[d,f]=[o-a*p,s-l*p],g=o*a+s*l;return{side:t,yaw:i,ys:a,yk:l,px:d,pz:f,score:Math.min(u&&!r?0:.33,Math.sqrt(Math.max(0,g*g+(N-.02)**2-o*o-s*s))-g)-1.5*Math.max(0,Math.hypot(d,f)-h)-.07*Math.abs(e)+(t===n?.02:0)}})).reduce((e,t)=>t.score>e.score?t:e),_=Math.hypot(g.px,g.pz);_>h&&(g.px*=h/_,g.pz*=h/_);let v=.046*t.size*(ne(t)?1.35:1),y=l?.152*f-v+.028*(t.grow-1):.035*f;return{...g,ex:o,ez:s,ox:g.px+g.ys*y,oz:g.pz+g.yk*y,way:c,ws:Math.sin(c),wk:Math.cos(c),big:f,head:v}}let g=(e,t,n,r)=>x(x(.2,t,z(e,aa,aa+.11)),n,z(e,aa+.11,r));function _(e,t){e.pose=eo,e.tempo=5,e.hands(1,[2.2,3.3,1.8]),e.wink=[.3,.3],e.anim.talk=.7,e.anim.nuzzle.z=.05*Math.sin(t*47),e.anim.signal.shiver=.6}function v(t,n,r,i){e.shake(.55*r),e.jolt((.28+.14*t.level)*r),e.arena.excite=Math.max(e.arena.excite,.8*r),r>.6&&e.ring(n.px,n.pz,ea,{speed:.9,far:.5,power:.35,wide:.05,push:.9}),function(t,n,r,i,a){for(let a=0;a<9;a++){let o=a/9*oa;e.kick(Math.round(6+30*i),t+Math.sin(o)*.1*r,n+Math.cos(o)*.1*r,o,.3+.35*i,.24+.22*i,.9)}for(let o=0;o<18*i*e.rich+3;o++){let e=a+.95+o*2.4%(oa-1.9),c=.115*r;s(t+Math.sin(e)*c,.005,n+Math.cos(e)*c,Math.sin(e)*(.24+.3*i),.04,Math.cos(e)*(.24+.3*i),.008,.26,.6)}}(n.px,n.pz,n.big,r*(.8+.2*t.level),i)}return{linger:2.4,play(t){let{me:s,you:c,t:y,dir:b,view:S,level:P,tall:T}=t,I=t.land[1];m();let[D,O]=[s.grow,c.grow],k=le([0,1],[I+.01,.12],[I+.09,1])(t),A=se(t,e,{tint:ea,glow:.0046,dark:.55,ownOmen:!0,el:.02});if(y<.5){let r=b+S*(T?.55:Math.PI/2),[i,a]=[Math.sin(r),Math.cos(r)],l=x(1,Math.max(D,O),.6),[u,d]=[t.from[t.i],t.from[t.j]],[f,p]=[et(D,u,d[0],d[1]),et(O,d,u[0],u[1])],[m,h]=[(f[0]+p[0])/2,(f[1]+p[1])/2];e.sunlight(r);let g=e.arena.key.position,_=.657-.17*(l-1),v=-S*x(.55,0,z(y,.02,.4))*l,[w,I]=[0,1].map(e=>(f[e]*D+p[e]*O)/(D+O));n.put({x:w+g.x*_+i*.02+a*v,y:g.y*_,z:I+g.z*_+a*.02-i*v,yaw:r+v*1.2,size:(T?1.04:1.35)*(.87+.07*P)*l,open:.7,arm:[g.x,g.y,g.z]}),n.ghost();let k=z(y,.1,.2);for(let t of[s,c])t.pose=k>.1?M.rear:M.ready,t.tempo=3.4,t.gaze.copy(e.camera.position),t.anim.nuzzle.x=-.2*k,t.puff=.2*k,t.anim.signal.sniff=0;let A=.66*l;o(`omen`,{x:m+i*Math.cos(1.12)*A,y:.03+Math.sin(1.12)*A,z:h+a*Math.cos(1.12)*A},{x:m,y:.03,z:h},T?.78:.5,{ease:5,deep:.3}),t.once(`loom`,!0,()=>e.sound(`paw-loom`,1));return}if(A<1){e.sunlight(s.shown.yaw+.5*S),f(s,0,S),s.gaze.copy(e.camera.position),c.pose=M.rear,c.gaze.set(c.shown.x,.4,c.shown.z),T&&(ie(t,.1),a.hide(c));return}ee(t,`me`,1),ee(t,`you`,1);let j=h(t),{ex:C,ez:R,ox:B,oz:V,px:H,pz:U,ys:W,yk:ue,yaw:G,way:tt,ws:K,wk:q,big:L,side:Y}=j,[X,Z]=[t.out===`hit`,t.out===`dodge`];if(c.x=B,c.z=V,t.once(`pin`,!0,()=>c.aside(0,0,!0)),c.pinned=!0,y<I&&e.hush(),t.once(`press`,!0,()=>e.sound(`paw-press`,1)),y<aa){let r=(y-ce)/(aa-ce),i=r*r*(3-2*r),l=G+.3*Y,[u,d]=[Math.sin(l),Math.cos(l)],p=(T?.17:.19)*O,m=O>1?Math.max(0,p-de(B,V,l)):0,[h,g]=[B-u*m,V-d*m];c.x=h,c.z=g,f(s,.3,Y),a.hide(s),c.yaw=l-Y;let _=c.anim.headWorld;c.pose=r>.55?eo:M.rear,c.tempo=3,c.gaze.set(_.x+Math.sin(c.yaw)*.08,_.y+.3,_.z+Math.cos(c.yaw)*.08),c.anim.nuzzle.x=-.25,c.anim.talk=.7*z(r,.25,.45),c.anim.signal.shiver=z(r,.4,.8),c.wink=[0,0],r>.55&&c.hands(z(r,.6,.85),[2.2,3.3,1.8]),t.once(`eep`,r>.4,()=>e.sound(`squeak`,.7));let v=(T?x(.42,.14,i):x(.3,.135,i))+.108*(O-1),b=(T?x(.02,.03,i):x(-.05,0,i))*O;n.put({x:h+u*b,y:v,z:g+d*b,yaw:l,tilt:T?x(.75,.35,i):x(.95,.5,i),roll:.12*Y*(1-i),size:L,open:x(.1,1,z(r,.1,.75)),curl:x(.15,-.12,z(r,.1,.7)),arm:[-u*.5,1,-d*.5]}),n.sway(0,.25,0),n.flush.value=.3,e.sunlight(l+.7*Y,1),e.dim(.35),ca.set(h+u*p,.016*O,g+d*p);let S=T?.62:.46;o(`sky`,ca,sa.set(ca.x-u*Math.cos(S),ca.y+Math.sin(S),ca.z-d*Math.cos(S)),T?1.36:1.08,{ease:20,deep:.4,focus:_}),e.lamp(h+(u*.1+d*.05*Y)*O,.045*O,g+(d*.1-u*.05*Y)*O,ea,.02*O*O);return}if(y<$){let r=G+Y*(T?-.18:-.2),[u,d]=[Math.sin(r),Math.cos(r)],m=X?z(y,I+.02,I+.18):0,[h,b]=X?[B+W*j.head,V+ue*j.head]:Z?[C,R]:[B,V],S=x(1,O,.6),P=(T?X?x(.46,.235,m):Z?.33:.36:X?x(.25,.19,m):.24)*S,D=h*u+b*d,A=Math.sqrt(Math.max(0,D*D+N*N-h*h-b*b))-D,ee=T&&(O===1||A-.022>.76*P),E=ee?Math.min(P*.95+.02,A-.022):P*(T?1.1:1.5),ne=Math.min(.62,Math.atan(P/2/E)),J=(X?T?x(.12,.064,m):x(.085,.062,m):T?.09:.08)*S*(2*E*Math.tan(ne)/P)**.7;ca.set(h+u*E,ee?x(.045,.036,m)*S:function(e,t,n,r){let i=.05;if(e>t-.03)for(;i<.3&&Math.atan2(i-.057,Math.max(.01,e-t-.02))<Math.atan2(i-n,e)+r-.02;)i+=.004;return i}(E,A,J,ne),b+d*E),c.yaw=r,c.gaze.copy(ca);let ie=(Z?function(t,r,a,o,s){let{you:c,t:l}=t,u=z(a,o-.09,o),d=[o+.2,o+.36],f=Math.max(...d.map(e=>te(a,e-.14,e)),0),m=.036*(z(a,d[0]-.14,d[0])-2*z(a,d[1]-.14,d[1]))*r.side,h=x(x(.2,.12,z(l,aa,o-.09)),-.002,u)+.02*f,[g,_]=[r.px+r.yk*m,r.pz-r.ys*m];n.put({x:g,y:h,z:_,yaw:r.yaw+m*3,size:r.big,open:.3+.7*(1-f),curl:.35*f,tilt:.12*(1-u)-.16*f,arm:[-r.ys*.35,1,-r.yk*.35]}),i.put(g,h,_,r.yaw,r.big);let y=re(l,aa,o-.05),b=z(a,o+.16,o+.24);c.x=x(r.ox,r.ex,y),c.z=x(r.oz,r.ez,y),c.tempo=5,y<.8?(c.pose=M.leap,c.tempo=9,c.lift=.016*te(y,0,.8)):(c.pose=b>.3?M.rear:function(e){let{asset:t}=e.actor.model,n=no.get(t);if(!n){let[r,i,a]=t.header.landmarks.eye.c;no.set(t,n=w({py:-.6,pz:-.3,p0:-.76,p1:.3,p2:.26,p3:.24,p4:.42,short:.2,handDown:0,toMouth:1,...to(e)?{mx:r+.42,my:i-.75,mz:a+.3}:{mx:r+.18,my:i+.68,mz:a+.35},curl:.1,hp:.2,fz:1.2,spread:.4,earBack:1,earFold:.3,breathRate:5,breath:1.3}))}return n}(c),b<.3&&!to(c)&&c.gaze.set(c.x+Math.sin(s)*.075,0,c.z+Math.cos(s)*.075),c.wink=to(c)?[0,0]:t.side>0?[1-b,1-z(a,o+.26,o+.32)]:[1-z(a,o+.26,o+.32),1-b],c.anim.signal.shiver=1-b,c.anim.overlay.cock=.25*b*t.side,c.puff=.5*(1-b),a>o+.3&&c.gaze.set(r.px,.05,r.pz)),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`boom`,ia[t.level-1]),e.sound(`squeak`,.8),v(t,r,.8,s),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of d.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`paw-pat`,.8),v(t,r,.3,s)});return u-.3*f}:X?function(t,r,a,o,s){let{you:c,t:u}=t,d=ra[t.level-1]===1?[o+.27]:[o+.2,o+.35],f=Math.max(0,...d.map(e=>te(a,e-.14,e+.01))),m=z(a,o-.06,o),h=F(c),y=x(g(u,.094*h,.066*h,o-.05),-.002,m)+.015*f;if(m<.6)_(c,u);else{let e=x(1,.12,z(a,o+.07,o+.13));c.pose=la,c.tempo=14,c.wink=[Math.max(e,f*.9),Math.max(e,f*.9)],c.anim.signal.cheeks=.8-.4*f,c.anim.talk=a<o+.12?.9:.15,c.hands(1,ua),l(c,.42*m*(1-.35*f))}n.put({x:r.px,y,z:r.pz,yaw:r.yaw,tilt:.1*(1-m),roll:.01*Math.sin(u*61)*(1-m),size:r.big,open:x(.2,1,m)*(1-.8*f),curl:.12*(1-m)+.2*f,arm:[-r.ys*.3,1,-r.yk*.3]}),n.over(c.x,c.z,.05*c.size,m*.02*h),i.put(r.px,y,r.pz,r.yaw,r.big),t.once(`squish`,u>=o-.01,()=>{e.sound(`paw-squish`,1),e.sound(`boom`,ia[t.level-1]),e.sound(`squeak`,.8),v(t,r,1,s),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of d.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`squeak`,.4),e.sound(`paw-pat`,.5),v(t,r,.3,s)});return m-.35*f}:function(t,r,a,o,s){let{you:c,t:l}=t,u=F(c),d=z(a,o+.17,o+.26),f=[o+.3,o+.42],m=Math.max(...f.map(e=>te(a,e-.12,e)),0),h=z(a,o-.05,o),y=x(g(l,.108*u,.1*u,o-.05),.09*u,h)+.02*m*u-.008*d*(1-m);_(c,l),c.lift=-.007*h*c.size,d>.3&&(c.anim.signal.shiver=0,c.hands(1-.6*d,[2.2,3.3,1.8])),c.wink=a<o+.17?[.75,.75]:[.9-.8*m,.9-.8*m],c.anim.overlay.sink=-.25*d*(1-m),n.put({x:r.px,y,z:r.pz,yaw:r.yaw,tilt:.42,curl:-.1,size:r.big,open:x(.4,1,h),roll:.012*Math.sin(l*67)*(1-d),arm:[-r.ys*.6,1,-r.yk*.6]}),i.put(r.px,y*.6,r.pz,r.yaw,r.big),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`squeak`,.6),v(t,r,.7,s),e.press(p(r.px,r.pz,r.yaw,r.big),.42)});for(let[n,r]of f.entries())t.once(`pat${n}`,a>r,()=>e.sound(`paw-pat`,.7));return .75-.3*m})(t,j,k,I,r);f(s,x(.35,1,ie),Y),s.gaze.set(H,.03,U);let ae=T?0:Math.min(.03,.25-Math.hypot(s.x,s.z));ae>0&&(s.x-=K*ae,s.z-=q*ae),T&&a.hide(s),n.flush.value=.12,e.sunlight(r+.6*Y,.5),e.dim(.12);let oe=T?0:((s.x-h)*d-(s.z-b)*u)*.32,se=T&&X?.5*(1-m):0;o(`squash`,ca,sa.set(h+d*oe+(H-h)*se,J,b-u*oe+(U-b)*se),2*ne,{ease:9,deep:.12,focus:{x:h,y:.03,z:b}}),e.lamp(h+(u*.07-d*.03*Y)*O,.055*O,b+(d*.07+u*.03*Y)*O,ea,.012*O*O),t.once(`purr`,y>I+.12,()=>e.sound(`paw-purr`,1));return}t.once(`lift`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep()});let nt=d((y-$)/.13);nt<1&&n.put({x:H,y:.13+.5*nt**1.2,z:U,yaw:G,size:L,open:.6,curl:.3*nt,tilt:.2*nt,arm:T?[W*.25,1,ue*.25]:[-W*.35,1,-ue*.35]}),r.put(H,U,G,L,t.out===`block`?.45:1);let rt=Z?G+Y*(T?-.4:.1):T?tt+.12*Y:G-.25*Y,[it,at]=[Math.sin(rt),Math.cos(rt)];if(X){let[n,r,i]=[$+.05,$+.33,$+.44],a=rt-.3*Y;t.once(`peel`,!0,()=>{c.place(H,U,a,e.arena.ground),c.grow=O});let o=d((y-n)/(r-n)),s=y<i?0:oe(y,i,i+.24),f=1-o;c.x=H+at*.02*Math.sin(o*8)*f,c.z=U-it*.02*Math.sin(o*8)*f,c.yaw=a,c.spin=(u(a,G)+(T?0:oa*Y))*f,c.roll=.55*Math.sin(o*9+.6)*f,c.pitch=.4*Math.sin(o*7)*f,c.lift=(T?.15:.1)*(1-o**1.5)+.007*L*(1-s);let p=.08+.92*J(y,i+.1,i+.14,i+.17,i+.23);c.pose=la,c.tempo=y<i?14:6,c.hands(1,ua),c.legs(1,da),c.wink=y<r?[0,0]:[p,p],y>i?c.gaze.copy(e.camera.position):c.gaze.set(H+Math.sin(a)*.3,.02,U+Math.cos(a)*.3),s<.999&&l(c,1-s),c.lift+=.014*te(y,i,i+.13),t.once(`flop`,y>r,()=>{e.sound(`paw-pat`,.8),e.kick(26,H,U,0,.16,.16)}),t.once(`boing`,y>i,()=>e.sound(`paw-boing`,1))}else if(Z){let t=z(y,$+.34,$+.46);c.x=C,c.z=R,c.yaw=rt+.75*Y,c.pose=M.rear,c.tempo=4,t<.5?c.gaze.set(H,.03,U):c.gaze.copy(e.camera.position),c.wink=[t*.55,t*.55],c.anim.talk=.5*t,c.anim.overlay.sink=-.3*t}else _(c,y),c.x=H,c.z=U,c.yaw=rt+Y*x(1.5,.25,z(y,$,$+.35)),c.gaze.copy(e.camera.position),c.wink=[1-z(y,$+.28,$+.36),1-z(y,$+.36,$+.44)];let ot=$+.46,st=z(y,$+.02,$+.16),ct=z(y,ot+.08,ot+.16),[lt,ut]=[s.anim.headWorld,s.anim.headForward];sa.set(lt.x+ut.x*.026*s.size,lt.y-.008*s.size,lt.z+ut.z*.026*s.size);let dt=Y>0?`R`:`L`,Q=[.95,.5,1.7],en=ct>.3?[1.7,-.4,-2]:ae(s,sa,dt);s.pose=E.proud,s.tempo=4,dt===`R`?s.hands(Math.max(st,.2),en,Q):s.hands(Math.max(st,.2),Q,en),ct>.3?s.gaze.copy(e.camera.position):y>$+.18?s.gaze.copy(sa):s.gaze.set(H,.01,U),s.wink=[0,0],s.puff=.6*z(y,ot,ot+.04),s.lift=.018*te(y,ot,ot+.12),t.once(`oh`,y>ot,()=>e.sound(`gasp`,.8)),e.sunlight(tt+2.1*Y,.55);let tn=Z&&T?.5:1,nn=[[-.115,.02],[.115,.02],[0,.125],[0,-.075]].map(([e,t])=>[H+(e*ue+t*W)*L*tn,0,U+(t*ue-e*W)*L*tn,.012]),rn=X?[]:[[c.x,.045*c.size,c.z,.045*c.size]];e.frame(`print`,[...nn,...rn,[s.shown.x,.118*F(s),s.shown.z,.012],[s.shown.x,.05*D,s.shown.z,(ne(s)?.068:.034)*D]],{az:rt,el:T?Z?.62:.86:.8,fov:T?58:34,pad:T?.03:.05,up:T?Z?-.12:-.08:0,ease:7,deep:.3}),e.lamp(c.x+it*.13,.12,c.z+at*.13,ea,.018)},after(e,t){m();let{px:n,pz:i,yaw:a,big:o}=h(e),s=1-z(t,.05,.9);return r.put(n,i,a,o,s*(e.out===`block`?.45:1)),s>.02},rest:m}}export{uo as default};