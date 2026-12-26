import{Bn as h,Co as ee,Ei as D,Gs as O,Hi as i,Hs as a,Ki as o,Ks as s,Qr as c,Vs as l,Wi as u,Ws as d,Xr as f,Xt as p,Yr as m,Yt as e,Zt as g,ci as _,dr as v,ei as y,fr as b,gi as x,mi as S,na as C,or as w,pi as t,qi as T,qs as E,sn as n,tn as te,vr as r,wr as k}from"./index-CV5qhzMW.js";import{b as A,f as ne}from"./duel-BVc8Qmca.js";import{t as j}from"./sim-DrypumQX.js";import{B as M,C as N,E as P,F as re,G,I,J as ie,K as ae,N as oe,R as L,U as se,X as R,Z as ce,_ as z,d as le,g as B,o as ue,q as de,v as V,w as H,y as U}from"./arts-D3r6qyyX.js";import{n as et,t as W}from"./room-EsQ9mK0G.js";function F(e,t,n,r,i,a,o=0,s=0){let[c,l,u,d]=[Math.sin(o),Math.cos(o),Math.sin(s),Math.cos(s)],f=Math.min(r,i,a);return(o,s,p)=>{let m=o-e,h=s-t,g=p-n,_=(m*l-g*c)/r,v=m*c+g*l,y=(h*d-v*u)/i,b=(v*d+h*u)/a,x=Math.sqrt(_*_+y*y+b*b),S=Math.sqrt(_*_/(r*r)+y*y/(i*i)+b*b/(a*a));return S<1e-6?-f:x*(x-1)/S}}function tt(e,t,n,r,i,a,o,s){let[c,l,u]=[i-e,a-t,o-n],d=1/(c*c+l*l+u*u);return(i,a,o)=>{let f=i-e,p=a-t,m=o-n,h=Math.min(1,Math.max(0,(f*c+p*l+m*u)*d)),g=f-c*h,_=p-l*h,v=m-u*h;return Math.sqrt(g*g+_*_+v*v)-(r+(s-r)*h)}}var K=(e,t,n)=>{let r=Math.max(0,n-Math.abs(e-t))/n;return Math.min(e,t)-r*r*n*.25},q=[[-.0865,.036,-.4,.97],[-.0345,.0865,-.11,1.03],[.0355,.088,.1,1.04],[.0875,.034,.38,.96]],J=q.map(([e,t,n])=>[e*.76-Math.sin(n)*.012,.05,t-Math.cos(n)*.045]),Y=[0,.088,-.045],X=(()=>{let[e,t]=[.86,-.3],n=Math.hypot(e,t);return[0,e/n,t/n]})(),Z=q.map(([e,t,n,r])=>{let[i,a]=[Math.sin(n),Math.cos(n)],o=F(e+i*.006,.0435,t+a*.004,.0392*r,.0365*r,.0465*r,n,.12),s=tt(e-i*.01,.056,t-a*.012,.0365*r,e*.7,.092,t-.056,.042);return(e,t,n)=>K(o(e,t,n),s(e,t,n),.024)}),nt=F(0,.062,-.012,.104,.049,.066),rt=F(0,.07,.012,.105,.046,.07,0,-.42),it=tt(0,.09,-.022,.081,0,.19,-.066,.079),at=tt(0,.19,-.066,.079,0,.98,-.34,.112),ot=q.map(([e,t,n,r])=>F(e,.0185,t,.0232*r,.0185,.0312*r,n,.03)),st=[F(0,.021,-.002,.0475,.021,.0345),F(-.0385,.0215,-.0335,.0258,.0205,.0262,.32),F(0,.0215,-.0395,.0272,.0213,.0272),F(.0385,.0215,-.0335,.0258,.0205,.0262,-.32)],ct=F(0,.142,-.1235,.0145,.0185,.0135,0,.36),lt=(e,t,n)=>{let r=Z[0](e,t,n);for(let i=1;i<4;i++)r=K(r,Z[i](e,t,n),.005);return-K(-K(-K(-K(K(nt(e,t,n),rt(e,t,n),.03),Math.min(it(e,t,n),at(e,t,n)),.045),t-.0175,.016),r,.022),ut(e,t,n)-.0012,.006)},ut=(e,t,n)=>{let r=K(K(st[1](e,t,n),st[3](e,t,n),.004),st[2](e,t,n),.007);return K(st[0](e,t,n),r,.012)},dt=(e,t,n)=>{let r=9;for(let i of ot)r=Math.min(r,i(e,t,n));return r},Q=(e,t,n)=>Math.min(ut(e,t,n),ct(e,t,n),dt(e,t,n)),en=(e,t,n,r,i,a=.0012)=>{let o=e(t+a,n,r)-e(t-a,n,r),s=e(t,n+a,r)-e(t,n-a,r),c=e(t,n,r+a)-e(t,n,r-a),l=1/Math.max(1e-9,Math.hypot(o,s,c));i[0]=o*l,i[1]=s*l,i[2]=c*l};function*tn(e,t,n,r,i=e=>e){let[a,o,s]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),c=new Float32Array(a*o*s),l=r*4*.95,u=Float32Array.from({length:o},(e,n)=>i(t[1]+n*r));for(let n=0;n<o;n+=4){for(let i=0;i<s;i+=4)for(let d=0;d<a;d+=4){let[f,p,m]=[Math.min(a,d+4),Math.min(o,n+4),Math.min(s,i+4)],h=(u[p-1]-u[n])/2,g=e(t[0]+(d+1.5)*r,u[n]+h,t[2]+(i+1.5)*r),_=Math.abs(g)<l+h;for(let s=i;s<m;s++)for(let i=n;i<p;i++)for(let n=d;n<f;n++)c[(s*o+i)*a+n]=_?e(t[0]+n*r,u[i],t[2]+s*r):g}yield}let d=new Int32Array(a*o*s).fill(-1),f=[],p=[],m=(e,t,n)=>(n*o+t)*a+e,h=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],g=new Float32Array(8);for(let e=0;e<s-1;e++){for(let n=0;n<o-1;n++)for(let o=0;o<a-1;o++){let a=0;for(let t=0;t<8;t++)g[t]=c[m(o+(t&1),n+(t>>1&1),e+(t>>2))],g[t]<0&&(a|=1<<t);if(!a||a===255)continue;let[s,l,u,_]=[0,0,0,0];for(let[e,t]of h){if((a>>e&1)==(a>>t&1))continue;let n=g[e]/(g[e]-g[t]);s+=(e&1)+((t&1)-(e&1))*n,l+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,u+=(e>>2)+((t>>2)-(e>>2))*n,_++}d[m(o,n,e)]=f.length/3,f.push(t[0]+(o+s/_)*r,i(t[1]+(n+l/_)*r),t[2]+(e+u/_)*r);let v=a&1;for(let[t,r,i]of[[1,2,4],[2,4,1],[4,1,2]]){if((a>>t&1)===v||(r===1||i===1?o:1)===0||(r===2||i===2?n:1)===0||(r===4||i===4?e:1)===0)continue;let s=(t,r)=>d[m(o-((t|r)&1),n-((t|r)>>1&1),e-((t|r)>>2))],[c,l,u,f]=[s(0,0),s(r,0),s(r,i),s(i,0)];v?p.push(c,l,u,c,u,f):p.push(c,u,l,c,f,u)}}e%8==7&&(yield)}let _=new Float32Array(f.length),v=[0,0,0];for(let t=0;t<f.length;t+=3)en(e,f[t],f[t+1],f[t+2],v),_.set(v,t),t%3e3==0&&(yield);return{at:new Float32Array(f),normal:_,index:new Uint32Array(p)}}function nn(e,t,n,r){let i=an(t,n);r[4]=E(-.012,.075,i);let a=9;for(let r=0;r<4;r++)a=Math.min(a,rn[r]=Z[r](e,t,n));let o=0;for(let e=0;e<4;e++)o+=rn[e]=Math.exp((a-rn[e])/.0065);for(let t=0;t<4;t++){let[i,,a]=J[t],s=q[t][2];r[t]=rn[t]/o*E(-.012,.032,(e-i)*Math.sin(s)+(n-a)*Math.cos(s))*(1-r[4])}}var rn=[0,0,0,0],an=(e,t)=>(e-Y[1])*X[1]+(t-Y[2])*X[2],on=(e,t,n)=>Math.min(lt(e,t,n),Q(e,t,n)),sn=(e,t,n,r,i,o,s=1)=>{let c=1;for(let[a,l]of[[.005,.3],[.012,.32],[.026,.3],[.05,.22]]){let u=a*s;c-=l*Math.max(0,u-on(e+r*u,t+i*u,n+o*u))/u}return a(c)};function cn(e,t,[n,r,i],a,o,s,c=[0,0,0]){let[l,u,f]=[-X[0]*a[4],-X[1]*a[4]-.25*(1-a[4]),-X[2]*a[4]+.8*(1-a[4])];for(let e=0;e<4;e++)l+=Math.sin(q[e][2])*a[e]*1.4,f+=Math.cos(q[e][2])*a[e];if(o>0){let n=E(-.02,-.055,t),[r,i]=[e+.03*(O(e*60,t*60,5)-.5),t-.016],a=Math.max(.004,Math.hypot(r,i));l=d(l,d(r/a,-e*5,n),o),u=d(u,0,o),f=d(f,d(i/a,1,n),o)}l+=c[0],u+=c[1],f+=c[2];let p=l*n+u*r+f*i;[l,u,f]=[l-n*p,u-r*p,f-i*p];let m=1/Math.max(1e-6,Math.hypot(l,u,f));s[0]=l*m,s[1]=u*m,s[2]=f*m}var ln=(e,t)=>E(.3,-.4,t)*E(.085,.05,e),un=[[.72,.6,.5],[.92,.89,.84]],dn=[[.62,.48,.36],[.9,.8,.66]],er=[[.5,.29,.14],[.7,.36,.13]],tr=[[.32,.13,.05],[.4,.125,.026]];function nr(e,t,n,r,i,a){let o=an(t,n),s=Math.atan2(e,(n-Y[2])*X[1]-(t-Y[1])*X[2]),[c,l]=[Math.sin(s),Math.cos(s)],u=.112+.05*(O(c*1.6+4,l*1.6,1.5)-.5)+.02*(O(c*6,l*6+9,o*30)-.5),f=E(u-.007,u+.009,o),p=o/.062+.55*O(c*1.4,l*1.4+5,o*7)+.16*c,m=Math.abs(p-Math.floor(p)-.5)*2,h=E(.4,.66,m)*E(.26,.46,O(c*2.1+7,l*2.1,o*15));for(let e=0;e<3;e++){let t=d(un[i][e],dn[i][e],r);a[e]=d(t,d(er[i][e],tr[i][e],h),f)}}var rr=512;function ir(e){let[t,n]=[1/0,-1/0];for(let r of e)[t,n]=[Math.min(t,r),Math.max(n,r)];let r=e=>Math.floor((e-t)/(n-t)*4095),i=new Uint32Array(4097);for(let t of e)i[r(t)+1]++;for(let e=0;e<4096;e++)i[e+1]+=i[e];let a=new Uint32Array(e.length);for(let t=0;t<e.length;t++)a[i[r(e[t])]++]=t;return a}function*ar(e,t,n){let r=yield*tn(lt,[-.15,-.004,-.46],[.15,.405,.16],e,e=>e<.15?e:.15+(e-.15)*3.2),i=yield*tn((e,t,n)=>Math.max(Q(e,t,n),t-.165),[-.125,-.004,-.146],[.125,.168,.13],e*.62),[o,c]=[r.at.length/3,i.at.length/3],l=new Float32Array((o+c)*3),u=new Float32Array((o+c)*3);l.set(r.at),l.set(i.at,o*3),u.set(r.normal),u.set(i.normal,o*3);let f=new Uint8Array((o+c)*4),p=new Uint8Array((o+c)*4),m=new Uint8Array((o+c)*4),h=new Int8Array((o+c)*4),g=[0,0,0],_=[0,0,0,0,0],y=[0,0,0],x=new Uint8Array(o+c);for(let e=0;e<o+c;e++){let[t,n,r]=[l[e*3],l[e*3+1],l[e*3+2]],[i,a,s]=[u[e*3],u[e*3+1],u[e*3+2]],c=e>=o;nn(t,n,r,_);let d=c?lt(t,n,r):Q(t,n,r);x[e]=+(d<-.005);for(let t=0;t<4;t++)f[e*4+t]=Math.round(_[t]*255);p[e*4]=c?255:0,p[e*4+1]=Math.round(_[4]*255),p[e*4+2]=Math.round(sn(t,n,r,i,a,s)*255),p[e*4+3]=Math.round((c?E(-.001,.0085,d):E(.014,.001,d))*255),nr(t,n,r,c?0:or(t,n,r,a),0,y);for(let t=0;t<3;t++)m[e*4+t]=Math.round(Math.sqrt(y[t])*255);cn(t,r,[i,a,s],_,ln(n,a),g);for(let t=0;t<3;t++)h[e*4+t]=Math.round(g[t]*127);e%1500==0&&(yield)}let S=[];for(let[e,t]of[[r.index,0],[i.index,o]])for(let n=0;n<e.length;n+=3){let[r,i,a]=[e[n]+t,e[n+1]+t,e[n+2]+t];x[r]&&x[i]&&x[a]||S.push(r,i,a)}let C=new b;C.setAttribute(`position`,new v(l,3)),C.setAttribute(`normal`,new v(u,3)),C.setAttribute(`aToes`,new v(f,4,!0)),C.setAttribute(`aOwn`,new v(p,4,!0)),C.setAttribute(`aInk`,new v(m,4,!0)),C.setAttribute(`aNap`,new v(h,4,!0)),C.setIndex(S);let w=s(41),ee=new Float64Array(r.index.length/3),T=0;for(let e=0;e<ee.length;e++){let[t,n,i]=[r.index[e*3]*3,r.index[e*3+1]*3,r.index[e*3+2]*3],[a,o,s]=[r.at[n]-r.at[t],r.at[n+1]-r.at[t+1],r.at[n+2]-r.at[t+2]],[c,l,u]=[r.at[i]-r.at[t],r.at[i+1]-r.at[t+1],r.at[i+2]-r.at[t+2]],f=Math.hypot(o*u-s*l,s*c-a*u,a*l-o*c),p=an(r.at[t+1],r.at[t+2]),m=Q((r.at[t]+r.at[n]+r.at[i])/3,(r.at[t+1]+r.at[n+1]+r.at[i+1])/3,(r.at[t+2]+r.at[n+2]+r.at[i+2])/3);T+=f*d(1,.2,E(.06,.4,p))*(m<0?0:1),ee[e]=T}let D=new Uint32Array(rr*3*Math.ceil(t/rr)*4),te=new Float32Array(D.buffer),k=new Uint8Array(D.buffer),A=new Int8Array(D.buffer),[ne,j]=[new Float32Array(t),new Float32Array(t)],M=(e,t)=>A[e]=Math.round(a(t,-1,1)*127),N=(e,t)=>k[e]=Math.round(a(t)*255),P=0;for(let e=0;e<t;e++){let i=(e+w.next())/t*T;for(;P<ee.length-1&&ee[P]<i;)P++;let[o,s,c]=[r.index[P*3]*3,r.index[P*3+1]*3,r.index[P*3+2]*3],[l,u]=[w.next(),w.next()];l+u>1&&([l,u]=[1-l,1-u]);let f=(e,t)=>e[o+t]*(1-l-u)+e[s+t]*l+e[c+t]*u,[p,m,h]=[f(r.at,0),f(r.at,1),f(r.at,2)];for(let e=0;e<6&&Q(p,m,h)<4e-4;e++)[l,u]=[w.next(),w.next()],l+u>1&&([l,u]=[1-l,1-u]),[p,m,h]=[f(r.at,0),f(r.at,1),f(r.at,2)];let[v,b,x]=[f(r.normal,0),f(r.normal,1),f(r.normal,2)],S=1/Math.hypot(v,b,x);[v,b,x]=[v*S,b*S,x*S],nn(p,m,h,_);let[C,D,k,A]=[w.next(),w.next(),w.next(),w.next()],re=an(m,h),G=E(.08,.45,re),I=ln(m,b),ie=sn(p,m,h,v,b,x,1.6),ae=Q(p,m,h),oe=E(.012,.001,ae)*E(.09,.05,m),L=or(p,m,h,b),[se,R,ce]=[O(p*42,m*42,h*42+3)-.5,O(p*42+9,m*42,h*42)-.5,O(p*42,m*42+7,h*42)-.5],z=.2+1.1*L+.3*I,le=.24+.18*Math.max(I,L);cn(p,h,[v,b,x],_,I,g,[se*z+(C-.5)*le,R*z+(D-.5)*le,ce*z+(k-.5)*le]);let[B,ue,de]=g,V=d(d(d(.025,.0185,I),.0235,L),.0125,oe*(1-L))*d(1,1.5,G)*d(.72,1.22,A);V*=d(1,d(.5,1,E(.2,.65,ie)),1-I);let H=a(d(d(.1,.42,I),.7,L)+(D-.5)*.18),U=V;if(ae<.035&&k>.12){let e=d(1.25,.5,H),[t,n]=[Math.cos(e),Math.sin(e)];for(let e=0;e<4&&Q(p+(v*t+B*n)*V,m+(b*t+ue*n)*V,h+(x*t+de*n)*V)<.0012;e++)V*=.72}let et=d(.0011,.0024,G)*d(.75,1.3,k)*n*d(.4,1,V/U),W=d(.0078,.015,G),[F,tt,K]=[Math.floor(p/W),Math.floor(m/W),Math.floor(h/W)],q=e=>O(F*7.31+e*3.1,tt*5.77+e,K*9.13-e),J=[(F+q(1))*W-p,(tt+q(2))*W-m,(K+q(3))*W-h];ne[e]=m,j[e]=-h;let Y=e*12;te.set([p,m,h,V],Y);let X=Y*4+16;M(X,v),M(X+1,b),M(X+2,x),M(X+3,w.next()*2-1),M(X+4,B),M(X+5,ue),M(X+6,de),M(X+7,H);for(let e=0;e<4;e++)N(X+8+e,_[e]);nr(p,m,h,L,0,y);for(let e=0;e<3;e++)N(X+12+e,Math.sqrt(y[e]));let Z=.62*O(p*105,m*105,h*105)+.38*O(p*260+5,m*260,h*260);N(X+15,ie*d(.62,1,E(.28,.66,Z)));for(let e=0;e<3;e++)M(X+16+e,J[e]/.016);M(X+19,d(d(.3,.5,I),.75,L)),nr(p+B*V*.6,m+ue*V*.6,h+de*V*.6,L,1,y);let nt=d(.8,1.08,C)*.9;for(let e=0;e<3;e++)N(X+20+e,Math.sqrt(Math.min(1,y[e]*nt)));N(X+23,_[4]),N(X+24,et/.008),N(X+25,L),N(X+26,I),N(X+27,oe),e%1200==0&&(yield)}return{geometry:C,strands:D,lines:[ir(ne),ir(j)]}}var or=(e,t,n,r)=>E(.25,-.35,r)*E(.05,.03,t)*E(-.03,.02,n)*E(.108,.082,n)*E(.075,.045,Math.abs(e))*E(.0015,.008,Q(e,t,n)),sr=`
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
`,[lr,ur,dr,ei,ti]=[new t,new t,new o,new o,new o],[ni,ri,ii]=[new o(1,0,0),new o(0,1,0),new o(0,0,1)],[ai,oi]=[new m,new m],si=new o(...X),ci=class e{skin;fur;bones=Array.from({length:6},()=>new m().makeTranslation(0,-9,0));u={uPaw:{value:this.bones},uFloor:{value:new T(0,.0022,.55,0)},uLump:{value:new T(0,0,.05,0)}};flush={value:0};kit;constructor(e,t,{geometry:n,strands:r,lines:a}){this.kit=e;let s=e.keep(new y({roughness:.9}));s.userData.paw=this.u,s.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u,{uFlush:this.flush}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
          attribute vec4 aToes, aOwn, aInk, aNap; varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed;
          ${sr}`).replace(`#include <beginnormal_vertex>`,`
          mat4 paw = pawSkin(aToes, aOwn.y);
          vec3 objectNormal = normalize(mat3(paw)*normal);
          float pressed; vec3 placed = pawPress((paw*vec4(position, 1.)).xyz, objectNormal, pressed);
          objectNormal = normalize(mix(objectNormal, vec3(0., -1., 0.), pressed*.8*step(objectNormal.y, 0.)));
          vRest = position; vOwn = aOwn; vInk = aInk.rgb*aInk.rgb; vNap = aNap.xyz; vPressed = pressed;`).replace(`#include <begin_vertex>`,`vec3 transformed = placed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed; uniform float uFlush; uniform vec4 uFloor;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${h}`).replace(`#include <color_fragment>`,`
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
          reflectedLight.indirectDiffuse += blood*uFlush*(.35 + .65*pow(1. - abs(dot(normal, geometryViewDir)), 2.));`)},s.customProgramCacheKey=()=>`duel-paw`,this.skin=e.add(new f(e.keep(n),s)),this.skin.frustumCulled=!1,this.skin.castShadow=this.skin.receiveShadow=!0;let l=e.keep(new c({depthPacking:S}));l.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aToes, aOwn;
${sr}`).replace(`#include <begin_vertex>`,`mat4 paw = pawSkin(aToes, aOwn.y); float pressed; vec3 transformed = pawPress((paw*vec4(position, 1.)).xyz, normalize(mat3(paw)*normal), pressed);`)},l.customProgramCacheKey=()=>`duel-paw-shade`,this.skin.customDepthMaterial=l;let d=e.keep(new k(r,rr*3,r.length/4/(rr*3),x,u));d.internalFormat=`RGBA32UI`,d.needsUpdate=!0;let m=e.low?2:3,_=t.actor.model.hair,C=e.keep(new D({vertexShader:cr,fragmentShader:_.meshes[0].material.fragmentShader,lights:!0,side:2,alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...i.clone(w.lights),...this.u,uStrand:{value:d},uKnots:{value:new o(m*2+1,1/(m*2+1),1/m)},uHeight:{value:900},uSway:{value:new o},uSH:{value:e.arena.ambient.c},uPool:{value:g},uCover:{value:p},uSpark:{value:te.at},uSparkLit:{value:te.color},uGlint:{value:new T(.05,110,.9,7)}}}));this.fur=e.add(new f(e.keep(function(e,t){let n=t*2+1,r=new Uint32Array(e.length*e[0].length*(t*2-1)*3),i=0;for(let a of e)for(let e of a)for(let a=0,o=e*n;a<t;a++,o+=2)r[i++]=o,r[i++]=o+1,a<t-1&&(r[i++]=o+3,r[i++]=o,r[i++]=o+3),r[i++]=o+2;let a=new b;return a.setIndex(new v(r,1)),a}(a,m)),C)),this.fur.frustumCulled=!1,this.fur.renderOrder=-19,this.skin.renderOrder=-18,this.fur.receiveShadow=!0}static async make(t,n){let{low:r,rich:i}=t;return new e(t,n,await C(r?ar(.0075,9e3,2.6):i<1?ar(.0055,3e4,1.4):ar(.0048,56e3,1)))}put(e){let{bones:t}=this;this.skin.visible=this.fur.visible=!0,this.shown(!0),this.fur.material.uniforms.uHeight.value=this.kit.stage.inner.y,ui(e,lr);let n=t[4].compose(ei.set(e.x,e.y,e.z),lr,dr.setScalar(e.size)),[r,i]=[e.open??0,e.curl??0];for(let e=0;e<4;e++){let a=q[e][2];ur.setFromAxisAngle(ri,a*.62*r).multiply(li.setFromAxisAngle(ti.set(Math.cos(a),0,-Math.sin(a)),i)),di(n,J[e],ur,t[e])}e.arm?(ei.set(...e.arm).normalize().applyQuaternion(ui(e,lr).invert()),ur.setFromUnitVectors(si,ei)):ur.identity(),di(n,Y,ur,t[5]),ei.copy(this.kit.arena.camera.position).applyMatrix4(ai.copy(n).invert());let a=this.fur.geometry.index.count/2;this.fur.geometry.setDrawRange(ei.z>-ei.y?a:0,a)}shown(e){let t=this.skin.material;t.colorWrite=t.depthWrite=e}ghost(){this.fur.visible=!1,this.shown(!1)}over(e,t,n,r){this.u.uLump.value.set(e,t,n,r)}sway(e,t,n){this.fur.material.uniforms.uSway.value.set(e,t,n)}at(e,t,n,r,i=4){return r.set(e,t,n).applyMatrix4(this.bones[i])}hide(){this.skin.visible=this.fur.visible=!1,this.u.uLump.value.w=0,this.flush.value=0,this.sway(0,0,0)}},li=new t,ui=(e,t)=>t.setFromAxisAngle(ri,e.yaw).multiply(ur.setFromAxisAngle(ni,-(e.tilt??0))).multiply(ur.setFromAxisAngle(ii,e.roll??0)).multiply(ur.setFromAxisAngle(ri,e.spin??0));function di(e,[t,n,r],i,a){ai.makeTranslation(t,n,r).multiply(oi.makeRotationFromQuaternion(i)).multiply(oi.makeTranslation(-t,-n,-r)),a.multiplyMatrices(e,ai)}var ea=new r(`#ffd9a8`),ta=new r(`#cdb799`),na=[.95,1.06,1.18],ra=[1,2,2],ia=[.5,.75,1],[aa,$]=[1.84,2.54],oa=Math.PI*2,[sa,ca]=[new o,new o],la=ee({py:-1.12,p0:-.04,p1:.08,p2:.04,p3:.1,p4:0,flat:1,spread:.62,tuck:-.9,fz:-.6,earBack:.5,earFold:.25,lid:.5,jaw:.16,breathRate:1.4,breath:1.2}),[ua,da]=[[2.5,-.9,2.6],[2.2,.2,-1.2]],eo=ee({py:-.45,pz:-.05,p0:-.86,p1:.16,p2:.2,p3:.12,p4:.2,short:.14,handDown:0,hx:1.4,hy:1.6,hz:3,curl:0,hp:-.6,fz:1,spread:.4,earBack:.85,breathRate:4,breath:1.4}),to=e=>e.actor.species.id===`dwarf-hamster`,no=new WeakMap,ro=.0105,io=j-.018,[ao,oo]=[-.172,-.132];function*so(e){let[t,n]=[Math.round(.344/e)+1,Math.round(.312/e)+1],[r,i,o]=[new Float32Array(t*n),new Float32Array(t*n).fill(1),new Uint8Array(t*n)],s=new Float32Array(t*n*3),c=new Float32Array(t*n*3);for(let l=0;l<n;l++){for(let n=0;n<t;n++){let[u,f,p]=[ao+n*e,oo+l*e,l*t+n],m=.8+.42*O(u*70,f*70,3),h=Q(u,ro,f);if(o[p]=+(h<.05),c[p*3+2]=E(.042,.02,h),h>0)r[p]=ro*(1+h/.006*.34*Math.exp(1-h/.006))*E(.052,.012,h)*m;else{let e=0;for(let t=0;t<9;t++){let t=Q(u,e,f);if(t<1e-4)break;e+=t}r[p]=ro*a(e/ro)**1.25*d(1,m,.5),i[p]=1-.55*Math.exp(h/.007)}s.set([u,r[p],f],p*3)}l%6==5&&(yield)}let l=[];for(let i=0;i<n;i++)for(let a=0;a<t;a++){let s=i*t+a;c[s*3]=(r[i*t+Math.min(t-1,a+1)]-r[i*t+Math.max(0,a-1)])/(2*e),c[s*3+1]=(r[Math.min(n-1,i+1)*t+a]-r[Math.max(0,i-1)*t+a])/(2*e),i<n-1&&a<t-1&&o[s]+o[s+1]+o[s+t]+o[s+t+1]&&l.push(s,s+t,s+t+1,s,s+t+1,s+1)}let u=new b;return u.setAttribute(`position`,new v(s,3)),u.setAttribute(`normal`,new v(Float32Array.from({length:s.length},(e,t)=>+(t%3==1)),3)),u.setAttribute(`aSlope`,new v(c,3)),u.setAttribute(`aPit`,new v(i,1)),u.setIndex(l),{geometry:u,high:r,nx:t,nz:n,step:e}}var co=class{mesh;mould;rise={value:0};ground;flat;constructor(e,t){this.mould=t,this.ground=e.arena.ground,this.flat=e.arena.ground.height;let n=e.scene.children.find(e=>e.isMesh&&e.geometry.type===`CircleGeometry`)?.material,r=e.keep(n?n.clone():new y({color:`#a89a85`}));r.onBeforeCompile=(e,t)=>{n?.onBeforeCompile(e,t),e.uniforms.uRise=this.rise,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uRise; attribute vec3 aSlope; attribute float aPit; varying vec4 vHill;`).replace(`#include <begin_vertex>`,`
          // 木板裡面才有沙，再過去就沉到石板底下
          float toEdge = length((modelMatrix*vec4(position, 1.)).xz), pile = uRise*(1. - smoothstep(${io.toFixed(3)}, ${j.toFixed(3)}, toEdge));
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
          reflectedLight.directDiffuse *= mix(1., vHill.z, .35);`)},r.customProgramCacheKey=()=>`duel-paw-print`,this.mesh=e.add(new f(e.keep(t.geometry),r)),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=!e.low,this.mesh.userData.sketch=[.62,.52,.4]}put(e,t,n,r,i){let{mesh:a,ground:o,mould:{high:s,nx:c,nz:l,step:u}}=this;a.visible=i>.02,a.position.set(e,0,t),a.rotation.y=n,a.scale.setScalar(r),this.rise.value=i;let[f,p]=[Math.sin(n)/r,Math.cos(n)/r];o.height=(n=0,a=0)=>{let[o,m]=[n-e,a-t],[h,g]=[(o*p-m*f-ao)/u,(o*f+m*p-oo)/u],[_,v]=[Math.floor(h),Math.floor(g)];if(_<0||v<0||_>=c-1||v>=l-1)return 0;let[y,b,x]=[h-_,g-v,v*c+_];return d(d(s[x],s[x+1],y),d(s[x+c],s[x+c+1],y),b)*r*i*(1-E(io,j,Math.hypot(n,a)))}}hide(){this.mesh.visible=!1,this.ground.height=this.flat}},lo=class{mesh;u={uUnder:{value:new T(0,0,0,0)}};constructor(e){this.mesh=e.add(new f(e.keep(new _(.62,.62).rotateX(-Math.PI/2)),e.keep(new D({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:this.u,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform vec4 uUnder; varying vec2 vP;
        float blob(vec2 c, vec2 r){ return smoothstep(1.25, .35, length((vP - c)/(r + uUnder.x*.8))); }
        void main(){
          vec2 toe = vec2(.042, .05);
          float tips = max(max(blob(vec2(-.0865, .04), toe), blob(vec2(-.0345, .088), toe)), max(blob(vec2(.0355, .09), toe), blob(vec2(.0875, .038), toe)));
          float k = 1. - (1. - blob(vec2(0., -.018), vec2(.11, .085)))*(1. - .8*tips);
          gl_FragColor = vec4(mix(vec3(1.), vec3(.1, .075, .06), k*uUnder.y), 1.);
        }`})))),this.mesh.renderOrder=1,this.mesh.userData.skip=!0}put(e,t,n,r,i){this.mesh.visible=!0,this.mesh.position.set(e,.0012,n),this.mesh.rotation.y=r,this.mesh.scale.setScalar(i);let a=Math.max(0,t)/i;this.u.uUnder.value.set(a,.85*Math.exp(-a*9),0,0)}};async function uo(e,t){e.voice(`paw-loom`,.35,()=>{let[e,t]=[z(300),z(90)],n=H(()=>41);return V(1.3,(r,i)=>(e(U())*1.4+t(U())*3+n(r)*.3)*Math.sin(Math.PI*Math.min(1,i*1.05))**1.5)}),e.voice(`paw-press`,.31,()=>{let[e,t,n]=[z(240),z(900),z(80)],r=H(e=>66-24*Math.min(1,e/.9));return V(.92,(i,a)=>{let o=U(),s=.8+.2*Math.sin(oa*7*i);return(e(o)*1.5*s+t(o)*.5*a+n(U())*3+r(i)*.35)*(.12+.88*a**1.7)*Math.min(1,i/.05,(1-a)*16)})}),e.voice(`paw-squish`,.47,()=>{let e=H(e=>62+130*Math.exp(-e/.02)),[t,n]=[N(620,260),N(1150,420)],r=z(420);return V(.5,i=>{let a=U(),o=B(i-.03,.02,.07)*(.55+.45*Math.sin(oa*38*i));return e(i)*B(i,.002,.09)*1.1+r(a)*B(i,.002,.05)*2.6+(t(a)*5+n(a)*4)*o})}),e.voice(`paw-purr`,.3,()=>{let[e,t]=[z(380),z(120)];return V(1.5,(n,r)=>{let i=Math.max(0,Math.sin(oa*25*n))**3,a=.6+.4*Math.sin(oa*1.15*n+.6);return(e(U())*1.6+t(U())*4)*(.12+i)*a*Math.sin(Math.PI*r)**.4})}),e.voice(`paw-pat`,.37,()=>{let e=H(e=>58+60*Math.exp(-e/.018)),[t,n,r]=[z(360),z(1500),z(300)];return V(.26,i=>{let a=U();return e(i)*B(i,.004,.06)+t(a)*B(i,.003,.04)*2+(n(a)-r(a))*B(i,.006,.05)*1.5})}),e.voice(`paw-boing`,.3,()=>{let e=H(e=>210+330*Math.min(1,e/.07)+26*Math.sin(oa*17*e));return V(.34,t=>e(t)*B(t,.004,.08))});let n=await ci.make(e,t),r=new co(e,await C(so(e.low?.0045:e.rich<1?.003:.0023))),i=new lo(e),o=new ne;function s(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}let c=(t,n,r,i,a,o,s,c,l,u=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:l*(.75+Math.random()*.5),size:s,grow:u,color:ta,power:.4,opacity:c,drag:2.4,spin:.8-Math.random()*1.6}),u=new Map;function f(e,t){let n=e.actor.model.group.scale,r=u.get(e)??n.x;u.set(e,r),n.set(r*(1+.3*t),r*(1-.7*t),r*(1+.14*t))}function p(e,t,n){e.pose=P.proud,e.tempo=4;let r=[d(1.9,1.1,t),d(3.3,-.4,t),d(1.9,5,t)],i=[.95,.5,1.7];n>0?e.hands(1,r,i):e.hands(1,i,r)}function m(e,t,n,r){let[i,a]=[Math.sin(n),Math.cos(n)],o=(o,s,c,l,u)=>({x:e+(o*a+s*i)*r,z:t+(s*a-o*i)*r,r:c*r,thin:l,angle:n+u});return[...q.map(([e,t,n,r])=>o(e,t,.027*r,.76,n)),o(0,-.002,.042,.72,Math.PI/2),o(-.0385,-.0335,.0225,.98,.32),o(0,-.0395,.0235,1,0),o(.0385,-.0335,.0225,.98,-.32)]}let h=()=>{o.back(),function(){for(let[e,t]of u)e.actor.model.group.scale.setScalar(t);u.clear()}(),n.hide(),i.mesh.visible=!1,r.hide()};function g(e){let{you:t,view:n,tall:r}=e,[i,o]=e.to[e.i],[s,c]=e.to[e.j],l=Math.atan2(s-i,c-o),[u,d]=[e.out===`hit`,e.out===`dodge`],f=na[e.level-1]*a(1+(se(t)-1)*.4,.92,1.5),p=d?.2*f:u?.04*f:0,m=d?1.05:r?Math.PI:1.45,h=j-.105*f,g=(d?[0,.2,-.2,.4,-.4,.65,.9,1.2]:[0]).flatMap(e=>[n,-n].map(t=>{let i=l+t*(m+e),[a,o]=[Math.sin(i),Math.cos(i)],[u,f]=[s-a*p,c-o*p],g=s*a+c*o;return{side:t,yaw:i,ys:a,yk:o,px:u,pz:f,score:Math.min(d&&!r?0:.33,Math.sqrt(Math.max(0,g*g+(j-.02)**2-s*s-c*c))-g)-1.5*Math.max(0,Math.hypot(u,f)-h)-.07*Math.abs(e)+(t===n?.02:0)}})).reduce((e,t)=>t.score>e.score?t:e),_=Math.hypot(g.px,g.pz);_>h&&(g.px*=h/_,g.pz*=h/_);let v=.046*t.size*(I(t)?1.35:1),y=u?.152*f-v+.028*(t.grow-1):.035*f;return{...g,ex:s,ez:c,ox:g.px+g.ys*y,oz:g.pz+g.yk*y,way:l,ws:Math.sin(l),wk:Math.cos(l),big:f,head:v}}let _=(e,t,n,r)=>d(d(.2,t,R(e,aa,aa+.11)),n,R(e,aa+.11,r));function v(e,t){e.pose=eo,e.tempo=5,e.hands(1,[2.2,3.3,1.8]),e.wink=[.3,.3],e.anim.talk=.7,e.anim.nuzzle.z=.05*Math.sin(t*47),e.anim.signal.shiver=.6}function y(t,n,r,i){e.shake(.55*r),e.jolt((.28+.14*t.level)*r),e.arena.excite=Math.max(e.arena.excite,.8*r),r>.6&&e.ring(n.px,n.pz,ea,{speed:.9,far:.5,power:.35,wide:.05,push:.9}),function(t,n,r,i,a){for(let a=0;a<9;a++){let o=a/9*oa;e.kick(Math.round(6+30*i),t+Math.sin(o)*.1*r,n+Math.cos(o)*.1*r,o,.3+.35*i,.24+.22*i,.9)}for(let o=0;o<18*i*e.rich+3;o++){let e=a+.95+o*2.4%(oa-1.9),s=.115*r;c(t+Math.sin(e)*s,.005,n+Math.cos(e)*s,Math.sin(e)*(.24+.3*i),.04,Math.cos(e)*(.24+.3*i),.008,.26,.6)}}(n.px,n.pz,n.big,r*(.8+.2*t.level),i)}return{linger:2.4,play(t){let{me:c,you:u,t:b,dir:x,view:S,level:C,tall:w}=t,T=t.land[1];h();let[E,D]=[c.grow,u.grow],te=de([0,1],[T+.01,.12],[T+.09,1])(t),O=le(t,e,{tint:ea,glow:.0046,dark:.55,ownOmen:!0,el:.02});if(b<.5){let r=x+S*(w?.55:Math.PI/2),[i,a]=[Math.sin(r),Math.cos(r)],o=d(1,Math.max(E,D),.6),[l,f]=[t.from[t.i],t.from[t.j]],[p,m]=[W(E,l,f[0],f[1]),W(D,f,l[0],l[1])],[h,g]=[(p[0]+m[0])/2,(p[1]+m[1])/2];e.sunlight(r);let _=e.arena.key.position,v=.657-.17*(o-1),y=-S*d(.55,0,R(b,.02,.4))*o,[ee,T]=[0,1].map(e=>(p[e]*E+m[e]*D)/(E+D)),te=!0;t.once(`turn`,!0,()=>te=!1),te&&(n.put({x:ee+_.x*v+i*.02+a*y,y:_.y*v,z:T+_.z*v+a*.02-i*y,yaw:r+y*1.2,size:(w?1.04:1.35)*(.87+.07*C)*o,open:.7,arm:[_.x,_.y,_.z]}),n.ghost());let O=R(b,.1,.2);for(let t of[c,u])t.pose=O>.1?A.rear:A.ready,t.tempo=3.4,t.gaze.copy(e.camera.position),t.anim.nuzzle.x=-.2*O,t.puff=.2*O,t.anim.signal.sniff=0;let k=.66*o;s(`omen`,{x:h+i*Math.cos(1.12)*k,y:.03+Math.sin(1.12)*k,z:g+a*Math.cos(1.12)*k},{x:h,y:.03,z:g},w?.78:.5,{ease:5,deep:.3}),t.once(`loom`,!0,()=>e.sound(`paw-loom`,1));return}if(O<1){e.sunlight(c.shown.yaw+.5*S),p(c,0,S),c.gaze.copy(e.camera.position),u.pose=A.rear,u.gaze.set(u.shown.x,.4,u.shown.z),w&&(oe(t,.1),o.hide(u));return}M(t,`me`,1),M(t,`you`,1);let k=g(t),{ex:ne,ez:N,ox:se,oz:z,px:B,pz:V,ys:H,yk:U,yaw:F,way:tt,ws:K,wk:q,big:J,side:Y}=k,[X,Z]=[t.out===`hit`,t.out===`dodge`];if(u.x=se,u.z=z,t.once(`pin`,!0,()=>u.aside(0,0,!0)),u.pinned=!0,b<T&&e.hush(),t.once(`press`,!0,()=>e.sound(`paw-press`,1)),b<aa){let r=(b-ue)/(aa-ue),i=r*r*(3-2*r),a=F+.3*Y,[l,f]=[Math.sin(a),Math.cos(a)],m=(w?.17:.19)*D,h=D>1?Math.max(0,m-et(se,z,a)):0,[g,_]=[se-l*h,z-f*h];u.x=g,u.z=_,p(c,.3,Y),o.hide(c),u.yaw=a-Y;let v=u.anim.headWorld;u.pose=r>.55?eo:A.rear,u.tempo=3,u.gaze.set(v.x+Math.sin(u.yaw)*.08,v.y+.3,v.z+Math.cos(u.yaw)*.08),u.anim.nuzzle.x=-.25,u.anim.talk=.7*R(r,.25,.45),u.anim.signal.shiver=R(r,.4,.8),u.wink=[0,0],r>.55&&u.hands(R(r,.6,.85),[2.2,3.3,1.8]),t.once(`eep`,r>.4,()=>e.sound(`squeak`,.7));let y=(w?d(.42,.14,i):d(.3,.135,i))+.108*(D-1),x=(w?d(.02,.03,i):d(-.05,0,i))*D;n.put({x:g+l*x,y,z:_+f*x,yaw:a,tilt:w?d(.75,.35,i):d(.95,.5,i),roll:.12*Y*(1-i),size:J,open:d(.1,1,R(r,.1,.75)),curl:d(.15,-.12,R(r,.1,.7)),arm:[-l*.5,1,-f*.5]}),n.sway(0,.25,0),n.flush.value=.3,e.sunlight(a+.7*Y,1),e.dim(.35),ca.set(g+l*m,.016*D,_+f*m);let S=w?.62:.46;s(`sky`,ca,sa.set(ca.x-l*Math.cos(S),ca.y+Math.sin(S),ca.z-f*Math.cos(S)),w?1.36:1.08,{ease:20,deep:.4,focus:v}),e.lamp(g+(l*.1+f*.05*Y)*D,.045*D,_+(f*.1-l*.05*Y)*D,ea,.02*D*D);return}if(b<$){let r=F+Y*(w?-.18:-.2),[a,l]=[Math.sin(r),Math.cos(r)],h=X?R(b,T+.02,T+.18):0,[g,x]=X?[se+H*k.head,z+U*k.head]:Z?[ne,N]:[se,z],S=d(1,D,.6),C=(w?X?d(.46,.235,h):Z?.33:.36:X?d(.25,.19,h):.24)*S,E=g*a+x*l,O=Math.sqrt(Math.max(0,E*E+j*j-g*g-x*x))-E,M=w&&(D===1||O-.022>.76*C),P=M?Math.min(C*.95+.02,O-.022):C*(w?1.1:1.5),I=Math.min(.62,Math.atan(C/2/P)),ie=(X?w?d(.12,.064,h):d(.085,.062,h):w?.09:.08)*S*(2*P*Math.tan(I)/C)**.7;ca.set(g+a*P,M?d(.045,.036,h)*S:function(e,t,n,r){let i=.05;if(e>t-.03)for(;i<.3&&Math.atan2(i-.057,Math.max(.01,e-t-.02))<Math.atan2(i-n,e)+r-.02;)i+=.004;return i}(P,O,ie,I),x+l*P),u.yaw=r,u.gaze.copy(ca);let oe=(Z?function(t,r,a,o,s){let{you:c,t:l}=t,u=R(a,o-.09,o),f=[o+.2,o+.36],p=Math.max(...f.map(e=>G(a,e-.14,e)),0),h=.036*(R(a,f[0]-.14,f[0])-2*R(a,f[1]-.14,f[1]))*r.side,g=d(d(.2,.12,R(l,aa,o-.09)),-.002,u)+.02*p,[_,v]=[r.px+r.yk*h,r.pz-r.ys*h];n.put({x:_,y:g,z:v,yaw:r.yaw+h*3,size:r.big,open:.3+.7*(1-p),curl:.35*p,tilt:.12*(1-u)-.16*p,arm:[-r.ys*.35,1,-r.yk*.35]}),i.put(_,g,v,r.yaw,r.big);let b=ae(l,aa,o-.05),x=R(a,o+.16,o+.24);c.x=d(r.ox,r.ex,b),c.z=d(r.oz,r.ez,b),c.tempo=5,b<.8?(c.pose=A.leap,c.tempo=9,c.lift=.016*G(b,0,.8)):(c.pose=x>.3?A.rear:function(e){let{asset:t}=e.actor.model,n=no.get(t);if(!n){let[r,i,a]=t.header.landmarks.eye.c;no.set(t,n=ee({py:-.6,pz:-.3,p0:-.76,p1:.3,p2:.26,p3:.24,p4:.42,short:.2,handDown:0,toMouth:1,...to(e)?{mx:r+.42,my:i-.75,mz:a+.3}:{mx:r+.18,my:i+.68,mz:a+.35},curl:.1,hp:.2,fz:1.2,spread:.4,earBack:1,earFold:.3,breathRate:5,breath:1.3}))}return n}(c),x<.3&&!to(c)&&c.gaze.set(c.x+Math.sin(s)*.075,0,c.z+Math.cos(s)*.075),c.wink=to(c)?[0,0]:t.side>0?[1-x,1-R(a,o+.26,o+.32)]:[1-R(a,o+.26,o+.32),1-x],c.anim.signal.shiver=1-x,c.anim.overlay.cock=.25*x*t.side,c.puff=.5*(1-x),a>o+.3&&c.gaze.set(r.px,.05,r.pz)),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`boom`,ia[t.level-1]),e.sound(`squeak`,.8),y(t,r,.8,s),e.press(m(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of f.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`paw-pat`,.8),y(t,r,.3,s)});return u-.3*p}:X?function(t,r,a,o,s){let{you:c,t:l}=t,u=ra[t.level-1]===1?[o+.27]:[o+.2,o+.35],p=Math.max(0,...u.map(e=>G(a,e-.14,e+.01))),h=R(a,o-.06,o),g=re(c),b=d(_(l,.094*g,.066*g,o-.05),-.002,h)+.015*p;if(h<.6)v(c,l);else{let e=d(1,.12,R(a,o+.07,o+.13));c.pose=la,c.tempo=14,c.wink=[Math.max(e,p*.9),Math.max(e,p*.9)],c.anim.signal.cheeks=.8-.4*p,c.anim.talk=a<o+.12?.9:.15,c.hands(1,ua),f(c,.42*h*(1-.35*p))}n.put({x:r.px,y:b,z:r.pz,yaw:r.yaw,tilt:.1*(1-h),roll:.01*Math.sin(l*61)*(1-h),size:r.big,open:d(.2,1,h)*(1-.8*p),curl:.12*(1-h)+.2*p,arm:[-r.ys*.3,1,-r.yk*.3]}),n.over(c.x,c.z,.05*c.size,h*.02*g),i.put(r.px,b,r.pz,r.yaw,r.big),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-squish`,1),e.sound(`boom`,ia[t.level-1]),e.sound(`squeak`,.8),y(t,r,1,s),e.press(m(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of u.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`squeak`,.4),e.sound(`paw-pat`,.5),y(t,r,.3,s)});return h-.35*p}:function(t,r,a,o,s){let{you:c,t:l}=t,u=re(c),f=R(a,o+.17,o+.26),p=[o+.3,o+.42],h=Math.max(...p.map(e=>G(a,e-.12,e)),0),g=R(a,o-.05,o),b=d(_(l,.108*u,.1*u,o-.05),.09*u,g)+.02*h*u-.008*f*(1-h);v(c,l),c.lift=-.007*g*c.size,f>.3&&(c.anim.signal.shiver=0,c.hands(1-.6*f,[2.2,3.3,1.8])),c.wink=a<o+.17?[.75,.75]:[.9-.8*h,.9-.8*h],c.anim.overlay.sink=-.25*f*(1-h),n.put({x:r.px,y:b,z:r.pz,yaw:r.yaw,tilt:.42,curl:-.1,size:r.big,open:d(.4,1,g),roll:.012*Math.sin(l*67)*(1-f),arm:[-r.ys*.6,1,-r.yk*.6]}),i.put(r.px,b*.6,r.pz,r.yaw,r.big),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`squeak`,.6),y(t,r,.7,s),e.press(m(r.px,r.pz,r.yaw,r.big),.42)});for(let[n,r]of p.entries())t.once(`pat${n}`,a>r,()=>e.sound(`paw-pat`,.7));return .75-.3*h})(t,k,te,T,r);p(c,d(.35,1,oe),Y),c.gaze.set(B,.03,V);let L=w?0:Math.min(.03,.25-Math.hypot(c.x,c.z));L>0&&(c.x-=K*L,c.z-=q*L),w&&o.hide(c),n.flush.value=.12,e.sunlight(r+.6*Y,.5),e.dim(.12);let ce=w?0:((c.x-g)*l-(c.z-x)*a)*.32,le=w&&X?.5*(1-h):0;s(`squash`,ca,sa.set(g+l*ce+(B-g)*le,ie,x-a*ce+(V-x)*le),2*I,{ease:9,deep:.12,focus:{x:g,y:.03,z:x}}),e.lamp(g+(a*.07-l*.03*Y)*D,.055*D,x+(l*.07+a*.03*Y)*D,ea,.012*D*D),t.once(`purr`,b>T+.12,()=>e.sound(`paw-purr`,1));return}t.once(`lift`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep()});let nt=a((b-$)/.13);nt<1&&n.put({x:B,y:.13+.5*nt**1.2,z:V,yaw:F,size:J,open:.6,curl:.3*nt,tilt:.2*nt,arm:w?[H*.25,1,U*.25]:[-H*.35,1,-U*.35]}),r.put(B,V,F,J,t.out===`block`?.45:1);let rt=Z?F+Y*(w?-.4:.1):w?tt+.12*Y:F-.25*Y,[it,at]=[Math.sin(rt),Math.cos(rt)];if(X){let[n,r,i]=[$+.05,$+.33,$+.44],o=rt-.3*Y;t.once(`peel`,!0,()=>{u.place(B,V,o,e.arena.ground),u.grow=D});let s=a((b-n)/(r-n)),c=b<i?0:ce(b,i,i+.24),d=1-s;u.x=B+at*.02*Math.sin(s*8)*d,u.z=V-it*.02*Math.sin(s*8)*d,u.yaw=o,u.spin=(l(o,F)+(w?0:oa*Y))*d,u.roll=.55*Math.sin(s*9+.6)*d,u.pitch=.4*Math.sin(s*7)*d,u.lift=(w?.15:.1)*(1-s**1.5)+.007*J*(1-c);let p=.08+.92*ie(b,i+.1,i+.14,i+.17,i+.23);u.pose=la,u.tempo=b<i?14:6,u.hands(1,ua),u.legs(1,da),u.wink=b<r?[0,0]:[p,p],b>i?u.gaze.copy(e.camera.position):u.gaze.set(B+Math.sin(o)*.3,.02,V+Math.cos(o)*.3),c<.999&&f(u,1-c),u.lift+=.014*G(b,i,i+.13),t.once(`flop`,b>r,()=>{e.sound(`paw-pat`,.8),e.kick(26,B,V,0,.16,.16)}),t.once(`boing`,b>i,()=>e.sound(`paw-boing`,1))}else if(Z){let t=R(b,$+.34,$+.46);u.x=ne,u.z=N,u.yaw=rt+.75*Y,u.pose=A.rear,u.tempo=4,t<.5?u.gaze.set(B,.03,V):u.gaze.copy(e.camera.position),u.wink=[t*.55,t*.55],u.anim.talk=.5*t,u.anim.overlay.sink=-.3*t}else v(u,b),u.x=B,u.z=V,u.yaw=rt+Y*d(1.5,.25,R(b,$,$+.35)),u.gaze.copy(e.camera.position),u.wink=[1-R(b,$+.28,$+.36),1-R(b,$+.36,$+.44)];let ot=$+.46,st=R(b,$+.02,$+.16),ct=R(b,ot+.08,ot+.16),[lt,ut]=[c.anim.headWorld,c.anim.headForward];sa.set(lt.x+ut.x*.026*c.size,lt.y-.008*c.size,lt.z+ut.z*.026*c.size);let dt=Y>0?`R`:`L`,Q=[.95,.5,1.7],en=ct>.3?[1.7,-.4,-2]:L(c,sa,dt);c.pose=P.proud,c.tempo=4,dt===`R`?c.hands(Math.max(st,.2),en,Q):c.hands(Math.max(st,.2),Q,en),ct>.3?c.gaze.copy(e.camera.position):b>$+.18?c.gaze.copy(sa):c.gaze.set(B,.01,V),c.wink=[0,0],c.puff=.6*R(b,ot,ot+.04),c.lift=.018*G(b,ot,ot+.12),t.once(`oh`,b>ot,()=>e.sound(`gasp`,.8)),e.sunlight(tt+2.1*Y,.55);let tn=Z&&w?.5:1,nn=[[-.115,.02],[.115,.02],[0,.125],[0,-.075]].map(([e,t])=>[B+(e*U+t*H)*J*tn,0,V+(t*U-e*H)*J*tn,.012]),rn=X?[]:[[u.x,.045*u.size,u.z,.045*u.size]];e.frame(`print`,[...nn,...rn,[c.shown.x,.118*re(c),c.shown.z,.012],[c.shown.x,.05*E,c.shown.z,(I(c)?.068:.034)*E]],{az:rt,el:w?Z?.62:.86:.8,fov:w?58:34,pad:w?.03:.05,up:w?Z?-.12:-.08:0,ease:7,deep:.3}),e.lamp(u.x+it*.13,.12,u.z+at*.13,ea,.018)},after(e,t){h();let{px:n,pz:i,yaw:a,big:o}=g(e),s=1-R(t,.05,.9);return r.put(n,i,a,o,s*(e.out===`block`?.45:1)),s>.02},rest:h}}export{uo as default};