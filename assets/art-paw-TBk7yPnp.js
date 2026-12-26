import{$r as a,Di as C,Gi as U,Ji as j,Js as i,Jt as e,Ks as o,To as s,Tr as c,Ui as l,Us as u,Vn as d,Ws as f,Xr as p,Xt as m,Ys as h,Yt as g,Zr as _,_i as v,en as y,fr as b,hi as x,li as S,mi as t,on as n,pr as T,qi as E,qs as D,ra as O,sr as k,ti as A,yr as r}from"./index-DPOWxiBO.js";import{p as ee,y as M}from"./duel-D6VngW2L.js";import{t as N}from"./sim-Brljt4E-.js";import{B,C as F,E as L,F as te,G as ne,I,J as re,K as ie,N as ae,R,U as oe,X as z,Z as se,_ as P,d as ce,g as V,o as le,q as ue,v as H,w,y as W}from"./arts-D6yErqnb.js";import{n as de,t as et}from"./room-BtzAWLiO.js";function G(e,t,n,r,i,a,o=0,s=0){let[c,l,u,d]=[Math.sin(o),Math.cos(o),Math.sin(s),Math.cos(s)],f=Math.min(r,i,a);return(o,s,p)=>{let m=o-e,h=s-t,g=p-n,_=(m*l-g*c)/r,v=m*c+g*l,y=(h*d-v*u)/i,b=(v*d+h*u)/a,x=Math.sqrt(_*_+y*y+b*b),S=Math.sqrt(_*_/(r*r)+y*y/(i*i)+b*b/(a*a));return S<1e-6?-f:x*(x-1)/S}}function tt(e,t,n,r,i,a,o,s){let[c,l,u]=[i-e,a-t,o-n],d=1/(c*c+l*l+u*u);return(i,a,o)=>{let f=i-e,p=a-t,m=o-n,h=Math.min(1,Math.max(0,(f*c+p*l+m*u)*d)),g=f-c*h,_=p-l*h,v=m-u*h;return Math.sqrt(g*g+_*_+v*v)-(r+(s-r)*h)}}var K=(e,t,n)=>{let r=Math.max(0,n-Math.abs(e-t))/n;return Math.min(e,t)-r*r*n*.25},q=[[-.0865,.036,-.4,.97],[-.0345,.0865,-.11,1.03],[.0355,.088,.1,1.04],[.0875,.034,.38,.96]],J=q.map(([e,t,n])=>[e*.76-Math.sin(n)*.012,.05,t-Math.cos(n)*.045]),Y=[0,.088,-.045],X=(()=>{let[e,t]=[.86,-.3],n=Math.hypot(e,t);return[0,e/n,t/n]})(),Z=q.map(([e,t,n,r])=>{let[i,a]=[Math.sin(n),Math.cos(n)],o=G(e+i*.006,.0435,t+a*.004,.0392*r,.0365*r,.0465*r,n,.12),s=tt(e-i*.01,.056,t-a*.012,.0365*r,e*.7,.092,t-.056,.042);return(e,t,n)=>K(o(e,t,n),s(e,t,n),.024)}),nt=G(0,.062,-.012,.104,.049,.066),rt=G(0,.07,.012,.105,.046,.07,0,-.42),it=tt(0,.09,-.022,.081,0,.19,-.066,.079),at=tt(0,.19,-.066,.079,0,.98,-.34,.112),ot=q.map(([e,t,n,r])=>G(e,.0185,t,.0232*r,.0185,.0312*r,n,.03)),st=[G(0,.021,-.002,.0475,.021,.0345),G(-.0385,.0215,-.0335,.0258,.0205,.0262,.32),G(0,.0215,-.0395,.0272,.0213,.0272),G(.0385,.0215,-.0335,.0258,.0205,.0262,-.32)],ct=G(0,.142,-.1235,.0145,.0185,.0135,0,.36),lt=(e,t,n)=>{let r=Z[0](e,t,n);for(let i=1;i<4;i++)r=K(r,Z[i](e,t,n),.005);return-K(-K(-K(-K(K(nt(e,t,n),rt(e,t,n),.03),Math.min(it(e,t,n),at(e,t,n)),.045),t-.0175,.016),r,.022),ut(e,t,n)-.0012,.006)},ut=(e,t,n)=>{let r=K(K(st[1](e,t,n),st[3](e,t,n),.004),st[2](e,t,n),.007);return K(st[0](e,t,n),r,.012)},dt=(e,t,n)=>{let r=9;for(let i of ot)r=Math.min(r,i(e,t,n));return r},Q=(e,t,n)=>Math.min(ut(e,t,n),ct(e,t,n),dt(e,t,n)),en=(e,t,n,r,i,a=.0012)=>{let o=e(t+a,n,r)-e(t-a,n,r),s=e(t,n+a,r)-e(t,n-a,r),c=e(t,n,r+a)-e(t,n,r-a),l=1/Math.max(1e-9,Math.hypot(o,s,c));i[0]=o*l,i[1]=s*l,i[2]=c*l};function*tn(e,t,n,r,i=e=>e){let[a,o,s]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),c=new Float32Array(a*o*s),l=r*4*.95,u=Float32Array.from({length:o},(e,n)=>i(t[1]+n*r));for(let n=0;n<o;n+=4){for(let i=0;i<s;i+=4)for(let d=0;d<a;d+=4){let[f,p,m]=[Math.min(a,d+4),Math.min(o,n+4),Math.min(s,i+4)],h=(u[p-1]-u[n])/2,g=e(t[0]+(d+1.5)*r,u[n]+h,t[2]+(i+1.5)*r),_=Math.abs(g)<l+h;for(let s=i;s<m;s++)for(let i=n;i<p;i++)for(let n=d;n<f;n++)c[(s*o+i)*a+n]=_?e(t[0]+n*r,u[i],t[2]+s*r):g}yield}let d=new Int32Array(a*o*s).fill(-1),f=[],p=[],m=(e,t,n)=>(n*o+t)*a+e,h=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],g=new Float32Array(8);for(let e=0;e<s-1;e++){for(let n=0;n<o-1;n++)for(let o=0;o<a-1;o++){let a=0;for(let t=0;t<8;t++)g[t]=c[m(o+(t&1),n+(t>>1&1),e+(t>>2))],g[t]<0&&(a|=1<<t);if(!a||a===255)continue;let[s,l,u,_]=[0,0,0,0];for(let[e,t]of h){if((a>>e&1)==(a>>t&1))continue;let n=g[e]/(g[e]-g[t]);s+=(e&1)+((t&1)-(e&1))*n,l+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,u+=(e>>2)+((t>>2)-(e>>2))*n,_++}d[m(o,n,e)]=f.length/3,f.push(t[0]+(o+s/_)*r,i(t[1]+(n+l/_)*r),t[2]+(e+u/_)*r);let v=a&1;for(let[t,r,i]of[[1,2,4],[2,4,1],[4,1,2]]){if((a>>t&1)===v||(r===1||i===1?o:1)===0||(r===2||i===2?n:1)===0||(r===4||i===4?e:1)===0)continue;let s=(t,r)=>d[m(o-((t|r)&1),n-((t|r)>>1&1),e-((t|r)>>2))],[c,l,u,f]=[s(0,0),s(r,0),s(r,i),s(i,0)];v?p.push(c,l,u,c,u,f):p.push(c,u,l,c,f,u)}}e%8==7&&(yield)}let _=new Float32Array(f.length),v=[0,0,0];for(let t=0;t<f.length;t+=3)en(e,f[t],f[t+1],f[t+2],v),_.set(v,t),t%3e3==0&&(yield);return{at:new Float32Array(f),normal:_,index:new Uint32Array(p)}}function nn(e,t,n,r){let i=an(t,n);r[4]=h(-.012,.075,i);let a=9;for(let r=0;r<4;r++)a=Math.min(a,rn[r]=Z[r](e,t,n));let o=0;for(let e=0;e<4;e++)o+=rn[e]=Math.exp((a-rn[e])/.0065);for(let t=0;t<4;t++){let[i,,a]=J[t],s=q[t][2];r[t]=rn[t]/o*h(-.012,.032,(e-i)*Math.sin(s)+(n-a)*Math.cos(s))*(1-r[4])}}var rn=[0,0,0,0],an=(e,t)=>(e-Y[1])*X[1]+(t-Y[2])*X[2],on=(e,t,n)=>Math.min(lt(e,t,n),Q(e,t,n)),sn=(e,t,n,r,i,a,o=1)=>{let s=1;for(let[c,l]of[[.005,.3],[.012,.32],[.026,.3],[.05,.22]]){let u=c*o;s-=l*Math.max(0,u-on(e+r*u,t+i*u,n+a*u))/u}return f(s)};function cn(e,t,[n,r,i],a,s,c,l=[0,0,0]){let[u,d,f]=[-X[0]*a[4],-X[1]*a[4]-.25*(1-a[4]),-X[2]*a[4]+.8*(1-a[4])];for(let e=0;e<4;e++)u+=Math.sin(q[e][2])*a[e]*1.4,f+=Math.cos(q[e][2])*a[e];if(s>0){let n=h(-.02,-.055,t),[r,i]=[e+.03*(D(e*60,t*60,5)-.5),t-.016],a=Math.max(.004,Math.hypot(r,i));u=o(u,o(r/a,-e*5,n),s),d=o(d,0,s),f=o(f,o(i/a,1,n),s)}u+=l[0],d+=l[1],f+=l[2];let p=u*n+d*r+f*i;[u,d,f]=[u-n*p,d-r*p,f-i*p];let m=1/Math.max(1e-6,Math.hypot(u,d,f));c[0]=u*m,c[1]=d*m,c[2]=f*m}var ln=(e,t)=>h(.3,-.4,t)*h(.085,.05,e),un=[[.72,.6,.5],[.92,.89,.84]],dn=[[.62,.48,.36],[.9,.8,.66]],er=[[.5,.29,.14],[.7,.36,.13]],tr=[[.32,.13,.05],[.4,.125,.026]];function nr(e,t,n,r,i,a){let s=an(t,n),c=Math.atan2(e,(n-Y[2])*X[1]-(t-Y[1])*X[2]),[l,u]=[Math.sin(c),Math.cos(c)],d=.112+.05*(D(l*1.6+4,u*1.6,1.5)-.5)+.02*(D(l*6,u*6+9,s*30)-.5),f=h(d-.007,d+.009,s),p=s/.062+.55*D(l*1.4,u*1.4+5,s*7)+.16*l,m=Math.abs(p-Math.floor(p)-.5)*2,g=h(.4,.66,m)*h(.26,.46,D(l*2.1+7,u*2.1,s*15));for(let e=0;e<3;e++){let t=o(un[i][e],dn[i][e],r);a[e]=o(t,o(er[i][e],tr[i][e],g),f)}}var rr=512;function ir(e){let[t,n]=[1/0,-1/0];for(let r of e)[t,n]=[Math.min(t,r),Math.max(n,r)];let r=e=>Math.floor((e-t)/(n-t)*4095),i=new Uint32Array(4097);for(let t of e)i[r(t)+1]++;for(let e=0;e<4096;e++)i[e+1]+=i[e];let a=new Uint32Array(e.length);for(let t=0;t<e.length;t++)a[i[r(e[t])]++]=t;return a}function*ar(e,t,n){let r=yield*tn(lt,[-.15,-.004,-.46],[.15,.405,.16],e,e=>e<.15?e:.15+(e-.15)*3.2),a=yield*tn((e,t,n)=>Math.max(Q(e,t,n),t-.165),[-.125,-.004,-.146],[.125,.168,.13],e*.62),[s,c]=[r.at.length/3,a.at.length/3],l=new Float32Array((s+c)*3),u=new Float32Array((s+c)*3);l.set(r.at),l.set(a.at,s*3),u.set(r.normal),u.set(a.normal,s*3);let d=new Uint8Array((s+c)*4),p=new Uint8Array((s+c)*4),m=new Uint8Array((s+c)*4),g=new Int8Array((s+c)*4),_=[0,0,0],v=[0,0,0,0,0],y=[0,0,0],x=new Uint8Array(s+c);for(let e=0;e<s+c;e++){let[t,n,r]=[l[e*3],l[e*3+1],l[e*3+2]],[i,a,o]=[u[e*3],u[e*3+1],u[e*3+2]],c=e>=s;nn(t,n,r,v);let f=c?lt(t,n,r):Q(t,n,r);x[e]=+(f<-.005);for(let t=0;t<4;t++)d[e*4+t]=Math.round(v[t]*255);p[e*4]=c?255:0,p[e*4+1]=Math.round(v[4]*255),p[e*4+2]=Math.round(sn(t,n,r,i,a,o)*255),p[e*4+3]=Math.round((c?h(-.001,.0085,f):h(.014,.001,f))*255),nr(t,n,r,c?0:or(t,n,r,a),0,y);for(let t=0;t<3;t++)m[e*4+t]=Math.round(Math.sqrt(y[t])*255);cn(t,r,[i,a,o],v,ln(n,a),_);for(let t=0;t<3;t++)g[e*4+t]=Math.round(_[t]*127);e%1500==0&&(yield)}let S=[];for(let[e,t]of[[r.index,0],[a.index,s]])for(let n=0;n<e.length;n+=3){let[r,i,a]=[e[n]+t,e[n+1]+t,e[n+2]+t];x[r]&&x[i]&&x[a]||S.push(r,i,a)}let C=new T;C.setAttribute(`position`,new b(l,3)),C.setAttribute(`normal`,new b(u,3)),C.setAttribute(`aToes`,new b(d,4,!0)),C.setAttribute(`aOwn`,new b(p,4,!0)),C.setAttribute(`aInk`,new b(m,4,!0)),C.setAttribute(`aNap`,new b(g,4,!0)),C.setIndex(S);let U=i(41),E=new Float64Array(r.index.length/3),O=0;for(let e=0;e<E.length;e++){let[t,n,i]=[r.index[e*3]*3,r.index[e*3+1]*3,r.index[e*3+2]*3],[a,s,c]=[r.at[n]-r.at[t],r.at[n+1]-r.at[t+1],r.at[n+2]-r.at[t+2]],[l,u,d]=[r.at[i]-r.at[t],r.at[i+1]-r.at[t+1],r.at[i+2]-r.at[t+2]],f=Math.hypot(s*d-c*u,c*l-a*d,a*u-s*l),p=an(r.at[t+1],r.at[t+2]),m=Q((r.at[t]+r.at[n]+r.at[i])/3,(r.at[t+1]+r.at[n+1]+r.at[i+1])/3,(r.at[t+2]+r.at[n+2]+r.at[i+2])/3);O+=f*o(1,.2,h(.06,.4,p))*(m<0?0:1),E[e]=O}let k=new Uint32Array(rr*3*Math.ceil(t/rr)*4),A=new Float32Array(k.buffer),j=new Uint8Array(k.buffer),ee=new Int8Array(k.buffer),[M,N]=[new Float32Array(t),new Float32Array(t)],B=(e,t)=>ee[e]=Math.round(f(t,-1,1)*127),F=(e,t)=>j[e]=Math.round(f(t)*255),L=0;for(let e=0;e<t;e++){let i=(e+U.next())/t*O;for(;L<E.length-1&&E[L]<i;)L++;let[a,s,c]=[r.index[L*3]*3,r.index[L*3+1]*3,r.index[L*3+2]*3],[l,u]=[U.next(),U.next()];l+u>1&&([l,u]=[1-l,1-u]);let d=(e,t)=>e[a+t]*(1-l-u)+e[s+t]*l+e[c+t]*u,[p,m,g]=[d(r.at,0),d(r.at,1),d(r.at,2)];for(let e=0;e<6&&Q(p,m,g)<4e-4;e++)[l,u]=[U.next(),U.next()],l+u>1&&([l,u]=[1-l,1-u]),[p,m,g]=[d(r.at,0),d(r.at,1),d(r.at,2)];let[b,x,S]=[d(r.normal,0),d(r.normal,1),d(r.normal,2)],C=1/Math.hypot(b,x,S);[b,x,S]=[b*C,x*C,S*C],nn(p,m,g,v);let[T,k,j,ee]=[U.next(),U.next(),U.next(),U.next()],te=an(m,g),ne=h(.08,.45,te),I=ln(m,x),re=sn(p,m,g,b,x,S,1.6),ie=Q(p,m,g),ae=h(.012,.001,ie)*h(.09,.05,m),R=or(p,m,g,x),[oe,z,se]=[D(p*42,m*42,g*42+3)-.5,D(p*42+9,m*42,g*42)-.5,D(p*42,m*42+7,g*42)-.5],P=.2+1.1*R+.3*I,ce=.24+.18*Math.max(I,R);cn(p,g,[b,x,S],v,I,_,[oe*P+(T-.5)*ce,z*P+(k-.5)*ce,se*P+(j-.5)*ce]);let[V,le,ue]=_,H=o(o(o(.025,.0185,I),.0235,R),.0125,ae*(1-R))*o(1,1.5,ne)*o(.72,1.22,ee);H*=o(1,o(.5,1,h(.2,.65,re)),1-I);let w=f(o(o(.1,.42,I),.7,R)+(k-.5)*.18),W=H;if(ie<.035&&j>.12){let e=o(1.25,.5,w),[t,n]=[Math.cos(e),Math.sin(e)];for(let e=0;e<4&&Q(p+(b*t+V*n)*H,m+(x*t+le*n)*H,g+(S*t+ue*n)*H)<.0012;e++)H*=.72}let de=o(.0011,.0024,ne)*o(.75,1.3,j)*n*o(.4,1,H/W),et=o(.0078,.015,ne),[G,tt,K]=[Math.floor(p/et),Math.floor(m/et),Math.floor(g/et)],q=e=>D(G*7.31+e*3.1,tt*5.77+e,K*9.13-e),J=[(G+q(1))*et-p,(tt+q(2))*et-m,(K+q(3))*et-g];M[e]=m,N[e]=-g;let Y=e*12;A.set([p,m,g,H],Y);let X=Y*4+16;B(X,b),B(X+1,x),B(X+2,S),B(X+3,U.next()*2-1),B(X+4,V),B(X+5,le),B(X+6,ue),B(X+7,w);for(let e=0;e<4;e++)F(X+8+e,v[e]);nr(p,m,g,R,0,y);for(let e=0;e<3;e++)F(X+12+e,Math.sqrt(y[e]));let Z=.62*D(p*105,m*105,g*105)+.38*D(p*260+5,m*260,g*260);F(X+15,re*o(.62,1,h(.28,.66,Z)));for(let e=0;e<3;e++)B(X+16+e,J[e]/.016);B(X+19,o(o(.3,.5,I),.75,R)),nr(p+V*H*.6,m+le*H*.6,g+ue*H*.6,R,1,y);let nt=o(.8,1.08,T)*.9;for(let e=0;e<3;e++)F(X+20+e,Math.sqrt(Math.min(1,y[e]*nt)));F(X+23,v[4]),F(X+24,de/.008),F(X+25,R),F(X+26,I),F(X+27,ae),e%1200==0&&(yield)}return{geometry:C,strands:k,lines:[ir(M),ir(N)]}}var or=(e,t,n,r)=>h(.25,-.35,r)*h(.05,.03,t)*h(-.03,.02,n)*h(.108,.082,n)*h(.075,.045,Math.abs(e))*h(.0015,.008,Q(e,t,n)),sr=`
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
`,[lr,ur,dr,ei,ti]=[new t,new t,new E,new E,new E],[ni,ri,ii]=[new E(1,0,0),new E(0,1,0),new E(0,0,1)],[ai,oi]=[new p,new p],si=new E(...X),ci=class e{skin;fur;bones=Array.from({length:6},()=>new p().makeTranslation(0,-9,0));u={uPaw:{value:this.bones},uFloor:{value:new j(0,.0022,.55,0)},uLump:{value:new j(0,0,.05,0)}};flush={value:0};kit;constructor(e,t,{geometry:n,strands:r,lines:i}){this.kit=e;let o=e.keep(new A({roughness:.9}));o.userData.paw=this.u,o.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u,{uFlush:this.flush}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
          attribute vec4 aToes, aOwn, aInk, aNap; varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed;
          ${sr}`).replace(`#include <beginnormal_vertex>`,`
          mat4 paw = pawSkin(aToes, aOwn.y);
          vec3 objectNormal = normalize(mat3(paw)*normal);
          float pressed; vec3 placed = pawPress((paw*vec4(position, 1.)).xyz, objectNormal, pressed);
          objectNormal = normalize(mix(objectNormal, vec3(0., -1., 0.), pressed*.8*step(objectNormal.y, 0.)));
          vRest = position; vOwn = aOwn; vInk = aInk.rgb*aInk.rgb; vNap = aNap.xyz; vPressed = pressed;`).replace(`#include <begin_vertex>`,`vec3 transformed = placed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed; uniform float uFlush; uniform vec4 uFloor;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${d}`).replace(`#include <color_fragment>`,`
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
          reflectedLight.indirectDiffuse += blood*uFlush*(.35 + .65*pow(1. - abs(dot(normal, geometryViewDir)), 2.));`)},o.customProgramCacheKey=()=>`duel-paw`,this.skin=e.add(new _(e.keep(n),o)),this.skin.frustumCulled=!1,this.skin.castShadow=this.skin.receiveShadow=!0;let s=e.keep(new a({depthPacking:x}));s.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aToes, aOwn;
${sr}`).replace(`#include <begin_vertex>`,`mat4 paw = pawSkin(aToes, aOwn.y); float pressed; vec3 transformed = pawPress((paw*vec4(position, 1.)).xyz, normalize(mat3(paw)*normal), pressed);`)},s.customProgramCacheKey=()=>`duel-paw-shade`,this.skin.customDepthMaterial=s;let u=e.keep(new c(r,rr*3,r.length/4/(rr*3),v,U));u.internalFormat=`RGBA32UI`,u.needsUpdate=!0;let f=e.low?2:3,p=t.actor.model.hair,h=e.keep(new C({vertexShader:cr,fragmentShader:p.meshes[0].material.fragmentShader,lights:!0,side:2,alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...l.clone(k.lights),...this.u,uStrand:{value:u},uKnots:{value:new E(f*2+1,1/(f*2+1),1/f)},uHeight:{value:900},uSway:{value:new E},uSH:{value:e.arena.ambient.c},uPool:{value:m},uCover:{value:g},uSpark:{value:y.at},uSparkLit:{value:y.color},uGlint:{value:new j(.05,110,.9,7)}}}));this.fur=e.add(new _(e.keep(function(e,t){let n=t*2+1,r=new Uint32Array(e.length*e[0].length*(t*2-1)*3),i=0;for(let a of e)for(let e of a)for(let a=0,o=e*n;a<t;a++,o+=2)r[i++]=o,r[i++]=o+1,a<t-1&&(r[i++]=o+3,r[i++]=o,r[i++]=o+3),r[i++]=o+2;let a=new T;return a.setIndex(new b(r,1)),a}(i,f)),h)),this.fur.frustumCulled=!1,this.fur.renderOrder=-19,this.skin.renderOrder=-18,this.fur.receiveShadow=!0}static async make(t,n){let{low:r,rich:i}=t;return new e(t,n,await O(r?ar(.0075,9e3,2.6):i<1?ar(.0055,3e4,1.4):ar(.0048,56e3,1)))}put(e){let{bones:t}=this;this.skin.visible=this.fur.visible=!0,this.shown(!0),this.fur.material.uniforms.uHeight.value=this.kit.stage.inner.y,ui(e,lr);let n=t[4].compose(ei.set(e.x,e.y,e.z),lr,dr.setScalar(e.size)),[r,i]=[e.open??0,e.curl??0];for(let e=0;e<4;e++){let a=q[e][2];ur.setFromAxisAngle(ri,a*.62*r).multiply(li.setFromAxisAngle(ti.set(Math.cos(a),0,-Math.sin(a)),i)),di(n,J[e],ur,t[e])}e.arm?(ei.set(...e.arm).normalize().applyQuaternion(ui(e,lr).invert()),ur.setFromUnitVectors(si,ei)):ur.identity(),di(n,Y,ur,t[5]),ei.copy(this.kit.arena.camera.position).applyMatrix4(ai.copy(n).invert());let a=this.fur.geometry.index.count/2;this.fur.geometry.setDrawRange(ei.z>-ei.y?a:0,a)}shown(e){let t=this.skin.material;t.colorWrite=t.depthWrite=e}ghost(){this.fur.visible=!1,this.shown(!1)}over(e,t,n,r){this.u.uLump.value.set(e,t,n,r)}sway(e,t,n){this.fur.material.uniforms.uSway.value.set(e,t,n)}at(e,t,n,r,i=4){return r.set(e,t,n).applyMatrix4(this.bones[i])}hide(){this.skin.visible=this.fur.visible=!1,this.u.uLump.value.w=0,this.flush.value=0,this.sway(0,0,0)}},li=new t,ui=(e,t)=>t.setFromAxisAngle(ri,e.yaw).multiply(ur.setFromAxisAngle(ni,-(e.tilt??0))).multiply(ur.setFromAxisAngle(ii,e.roll??0)).multiply(ur.setFromAxisAngle(ri,e.spin??0));function di(e,[t,n,r],i,a){ai.makeTranslation(t,n,r).multiply(oi.makeRotationFromQuaternion(i)).multiply(oi.makeTranslation(-t,-n,-r)),a.multiplyMatrices(e,ai)}var ea=new r(`#ffd9a8`),ta=new r(`#cdb799`),na=[.95,1.06,1.18],ra=[1,2,2],ia=[.5,.75,1],[aa,$]=[1.84,2.54],oa=Math.PI*2,[sa,ca]=[new E,new E],la=s({py:-1.12,p0:-.04,p1:.08,p2:.04,p3:.1,p4:0,flat:1,spread:.62,tuck:-.9,fz:-.6,earBack:.5,earFold:.25,lid:.5,jaw:.16,breathRate:1.4,breath:1.2}),[ua,da]=[[2.5,-.9,2.6],[2.2,.2,-1.2]],eo=s({py:-.45,pz:-.05,p0:-.86,p1:.16,p2:.2,p3:.12,p4:.2,short:.14,handDown:0,hx:1.4,hy:1.6,hz:3,curl:0,hp:-.6,fz:1,spread:.4,earBack:.85,breathRate:4,breath:1.4}),to=e=>e.actor.species.id===`dwarf-hamster`,no=new WeakMap,ro=.0105,io=N-.018,[ao,oo]=[-.172,-.132];function*so(e){let[t,n]=[Math.round(.344/e)+1,Math.round(.312/e)+1],[r,i,a]=[new Float32Array(t*n),new Float32Array(t*n).fill(1),new Uint8Array(t*n)],s=new Float32Array(t*n*3),c=new Float32Array(t*n*3);for(let l=0;l<n;l++){for(let n=0;n<t;n++){let[u,d,p]=[ao+n*e,oo+l*e,l*t+n],m=.8+.42*D(u*70,d*70,3),g=Q(u,ro,d);if(a[p]=+(g<.05),c[p*3+2]=h(.042,.02,g),g>0)r[p]=ro*(1+g/.006*.34*Math.exp(1-g/.006))*h(.052,.012,g)*m;else{let e=0;for(let t=0;t<9;t++){let t=Q(u,e,d);if(t<1e-4)break;e+=t}r[p]=ro*f(e/ro)**1.25*o(1,m,.5),i[p]=1-.55*Math.exp(g/.007)}s.set([u,r[p],d],p*3)}l%6==5&&(yield)}let l=[];for(let i=0;i<n;i++)for(let o=0;o<t;o++){let s=i*t+o;c[s*3]=(r[i*t+Math.min(t-1,o+1)]-r[i*t+Math.max(0,o-1)])/(2*e),c[s*3+1]=(r[Math.min(n-1,i+1)*t+o]-r[Math.max(0,i-1)*t+o])/(2*e),i<n-1&&o<t-1&&a[s]+a[s+1]+a[s+t]+a[s+t+1]&&l.push(s,s+t,s+t+1,s,s+t+1,s+1)}let u=new T;return u.setAttribute(`position`,new b(s,3)),u.setAttribute(`normal`,new b(Float32Array.from({length:s.length},(e,t)=>+(t%3==1)),3)),u.setAttribute(`aSlope`,new b(c,3)),u.setAttribute(`aPit`,new b(i,1)),u.setIndex(l),{geometry:u,high:r,nx:t,nz:n,step:e}}var co=class{mesh;mould;rise={value:0};ground;flat;constructor(e,t){this.mould=t,this.ground=e.arena.ground,this.flat=e.arena.ground.height;let n=e.scene.children.find(e=>e.isMesh&&e.geometry.type===`CircleGeometry`)?.material,r=e.keep(n?n.clone():new A({color:`#a89a85`}));r.onBeforeCompile=(e,t)=>{n?.onBeforeCompile(e,t),e.uniforms.uRise=this.rise,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
          reflectedLight.directDiffuse *= mix(1., vHill.z, .35);`)},r.customProgramCacheKey=()=>`duel-paw-print`,this.mesh=e.add(new _(e.keep(t.geometry),r)),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=!e.low,this.mesh.userData.sketch=[.62,.52,.4]}put(e,t,n,r,i){let{mesh:a,ground:s,mould:{high:c,nx:l,nz:u,step:d}}=this;a.visible=i>.02,a.position.set(e,0,t),a.rotation.y=n,a.scale.setScalar(r),this.rise.value=i;let[f,p]=[Math.sin(n)/r,Math.cos(n)/r];s.height=(n=0,a=0)=>{let[s,m]=[n-e,a-t],[g,_]=[(s*p-m*f-ao)/d,(s*f+m*p-oo)/d],[v,y]=[Math.floor(g),Math.floor(_)];if(v<0||y<0||v>=l-1||y>=u-1)return 0;let[b,x,S]=[g-v,_-y,y*l+v];return o(o(c[S],c[S+1],b),o(c[S+l],c[S+l+1],b),x)*r*i*(1-h(io,N,Math.hypot(n,a)))}}hide(){this.mesh.visible=!1,this.ground.height=this.flat}},lo=class{mesh;u={uUnder:{value:new j(0,0,0,0)}};constructor(e){this.mesh=e.add(new _(e.keep(new S(.62,.62).rotateX(-Math.PI/2)),e.keep(new C({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:this.u,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform vec4 uUnder; varying vec2 vP;
        float blob(vec2 c, vec2 r){ return smoothstep(1.25, .35, length((vP - c)/(r + uUnder.x*.8))); }
        void main(){
          vec2 toe = vec2(.042, .05);
          float tips = max(max(blob(vec2(-.0865, .04), toe), blob(vec2(-.0345, .088), toe)), max(blob(vec2(.0355, .09), toe), blob(vec2(.0875, .038), toe)));
          float k = 1. - (1. - blob(vec2(0., -.018), vec2(.11, .085)))*(1. - .8*tips);
          gl_FragColor = vec4(mix(vec3(1.), vec3(.1, .075, .06), k*uUnder.y), 1.);
        }`})))),this.mesh.renderOrder=1,this.mesh.userData.skip=!0}put(e,t,n,r,i){this.mesh.visible=!0,this.mesh.position.set(e,.0012,n),this.mesh.rotation.y=r,this.mesh.scale.setScalar(i);let a=Math.max(0,t)/i;this.u.uUnder.value.set(a,.85*Math.exp(-a*9),0,0)}};async function uo(e,t){e.voice(`paw-loom`,.35,()=>{let[e,t]=[P(300),P(90)],n=w(()=>41);return H(1.3,(r,i)=>(e(W())*1.4+t(W())*3+n(r)*.3)*Math.sin(Math.PI*Math.min(1,i*1.05))**1.5)}),e.voice(`paw-press`,.31,()=>{let[e,t,n]=[P(240),P(900),P(80)],r=w(e=>66-24*Math.min(1,e/.9));return H(.92,(i,a)=>{let o=W(),s=.8+.2*Math.sin(oa*7*i);return(e(o)*1.5*s+t(o)*.5*a+n(W())*3+r(i)*.35)*(.12+.88*a**1.7)*Math.min(1,i/.05,(1-a)*16)})}),e.voice(`paw-squish`,.47,()=>{let e=w(e=>62+130*Math.exp(-e/.02)),[t,n]=[F(620,260),F(1150,420)],r=P(420);return H(.5,i=>{let a=W(),o=V(i-.03,.02,.07)*(.55+.45*Math.sin(oa*38*i));return e(i)*V(i,.002,.09)*1.1+r(a)*V(i,.002,.05)*2.6+(t(a)*5+n(a)*4)*o})}),e.voice(`paw-purr`,.3,()=>{let[e,t]=[P(380),P(120)];return H(1.5,(n,r)=>{let i=Math.max(0,Math.sin(oa*25*n))**3,a=.6+.4*Math.sin(oa*1.15*n+.6);return(e(W())*1.6+t(W())*4)*(.12+i)*a*Math.sin(Math.PI*r)**.4})}),e.voice(`paw-pat`,.37,()=>{let e=w(e=>58+60*Math.exp(-e/.018)),[t,n,r]=[P(360),P(1500),P(300)];return H(.26,i=>{let a=W();return e(i)*V(i,.004,.06)+t(a)*V(i,.003,.04)*2+(n(a)-r(a))*V(i,.006,.05)*1.5})}),e.voice(`paw-boing`,.3,()=>{let e=w(e=>210+330*Math.min(1,e/.07)+26*Math.sin(oa*17*e));return H(.34,t=>e(t)*V(t,.004,.08))});let n=await ci.make(e,t),r=new co(e,await O(so(e.low?.0045:e.rich<1?.003:.0023))),i=new lo(e),a=new ee;function c(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}let l=(t,n,r,i,a,o,s,c,l,u=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:l*(.75+Math.random()*.5),size:s,grow:u,color:ta,power:.4,opacity:c,drag:2.4,spin:.8-Math.random()*1.6}),d=new Map;function p(e,t){let n=e.actor.model.group.scale,r=d.get(e)??n.x;d.set(e,r),n.set(r*(1+.3*t),r*(1-.7*t),r*(1+.14*t))}function m(e,t,n){e.pose=L.proud,e.tempo=4;let r=[o(1.9,1.1,t),o(3.3,-.4,t),o(1.9,5,t)],i=[.95,.5,1.7];n>0?e.hands(1,r,i):e.hands(1,i,r)}function h(e,t,n,r){let[i,a]=[Math.sin(n),Math.cos(n)],o=(o,s,c,l,u)=>({x:e+(o*a+s*i)*r,z:t+(s*a-o*i)*r,r:c*r,thin:l,angle:n+u});return[...q.map(([e,t,n,r])=>o(e,t,.027*r,.76,n)),o(0,-.002,.042,.72,Math.PI/2),o(-.0385,-.0335,.0225,.98,.32),o(0,-.0395,.0235,1,0),o(.0385,-.0335,.0225,.98,-.32)]}let g=()=>{a.back(),function(){for(let[e,t]of d)e.actor.model.group.scale.setScalar(t);d.clear()}(),n.hide(),i.mesh.visible=!1,r.hide()};function _(e){let{you:t,view:n,tall:r}=e,[i,a]=e.to[e.i],[o,s]=e.to[e.j],c=Math.atan2(o-i,s-a),[l,u]=[e.out===`hit`,e.out===`dodge`],d=na[e.level-1]*f(1+(oe(t)-1)*.4,.92,1.5),p=u?.2*d:l?.04*d:0,m=u?1.05:r?Math.PI:1.45,h=N-.105*d,g=(u?[0,.2,-.2,.4,-.4,.65,.9,1.2]:[0]).flatMap(e=>[n,-n].map(t=>{let i=c+t*(m+e),[a,l]=[Math.sin(i),Math.cos(i)],[d,f]=[o-a*p,s-l*p],g=o*a+s*l;return{side:t,yaw:i,ys:a,yk:l,px:d,pz:f,score:Math.min(u&&!r?0:.33,Math.sqrt(Math.max(0,g*g+(N-.02)**2-o*o-s*s))-g)-1.5*Math.max(0,Math.hypot(d,f)-h)-.07*Math.abs(e)+(t===n?.02:0)}})).reduce((e,t)=>t.score>e.score?t:e),_=Math.hypot(g.px,g.pz);_>h&&(g.px*=h/_,g.pz*=h/_);let v=.046*t.size*(I(t)?1.35:1),y=l?.152*d-v+.028*(t.grow-1):.035*d;return{...g,ex:o,ez:s,ox:g.px+g.ys*y,oz:g.pz+g.yk*y,way:c,ws:Math.sin(c),wk:Math.cos(c),big:d,head:v}}let v=(e,t,n,r)=>o(o(.2,t,z(e,aa,aa+.11)),n,z(e,aa+.11,r));function y(e,t){e.pose=eo,e.tempo=5,e.hands(1,[2.2,3.3,1.8]),e.wink=[.3,.3],e.anim.talk=.7,e.anim.nuzzle.z=.05*Math.sin(t*47),e.anim.signal.shiver=.6}function b(t,n,r,i){e.shake(.55*r),e.jolt((.28+.14*t.level)*r),e.arena.excite=Math.max(e.arena.excite,.8*r),r>.6&&e.ring(n.px,n.pz,ea,{speed:.9,far:.5,power:.35,wide:.05,push:.9}),function(t,n,r,i,a){for(let a=0;a<9;a++){let o=a/9*oa;e.kick(Math.round(6+30*i),t+Math.sin(o)*.1*r,n+Math.cos(o)*.1*r,o,.3+.35*i,.24+.22*i,.9)}for(let o=0;o<18*i*e.rich+3;o++){let e=a+.95+o*2.4%(oa-1.9),s=.115*r;l(t+Math.sin(e)*s,.005,n+Math.cos(e)*s,Math.sin(e)*(.24+.3*i),.04,Math.cos(e)*(.24+.3*i),.008,.26,.6)}}(n.px,n.pz,n.big,r*(.8+.2*t.level),i)}return{linger:2.4,play(t){let{me:l,you:d,t:x,dir:S,view:C,level:U,tall:T}=t,E=t.land[1];g();let[D,O]=[l.grow,d.grow],k=ue([0,1],[E+.01,.12],[E+.09,1])(t),A=ce(t,e,{tint:ea,glow:.0046,dark:.55,ownOmen:!0,el:.02});if(x<.5){let r=S+C*(T?.55:Math.PI/2),[i,a]=[Math.sin(r),Math.cos(r)],s=o(1,Math.max(D,O),.6),[u,f]=[t.from[t.i],t.from[t.j]],[p,m]=[et(D,u,f[0],f[1]),et(O,f,u[0],u[1])],[h,g]=[(p[0]+m[0])/2,(p[1]+m[1])/2];e.sunlight(r);let _=e.arena.key.position,v=.657-.17*(s-1),y=-C*o(.55,0,z(x,.02,.4))*s,[b,E]=[0,1].map(e=>(p[e]*D+m[e]*O)/(D+O)),k=!0;t.once(`turn`,!0,()=>k=!1),k&&(n.put({x:b+_.x*v+i*.02+a*y,y:_.y*v,z:E+_.z*v+a*.02-i*y,yaw:r+y*1.2,size:(T?1.04:1.35)*(.87+.07*U)*s,open:.7,arm:[_.x,_.y,_.z]}),n.ghost());let A=z(x,.1,.2);for(let t of[l,d])t.pose=A>.1?M.rear:M.ready,t.tempo=3.4,t.gaze.copy(e.camera.position),t.anim.nuzzle.x=-.2*A,t.puff=.2*A,t.anim.signal.sniff=0;let j=.66*s;c(`omen`,{x:h+i*Math.cos(1.12)*j,y:.03+Math.sin(1.12)*j,z:g+a*Math.cos(1.12)*j},{x:h,y:.03,z:g},T?.78:.5,{ease:5,deep:.3}),t.once(`loom`,!0,()=>e.sound(`paw-loom`,1));return}if(A<1){e.sunlight(l.shown.yaw+.5*C),m(l,0,C),l.gaze.copy(e.camera.position),d.pose=M.rear,d.gaze.set(d.shown.x,.4,d.shown.z),T&&(ae(t,.1),a.hide(d));return}B(t,`me`,1),B(t,`you`,1);let j=_(t),{ex:ee,ez:F,ox:oe,oz:P,px:V,pz:H,ys:w,yk:W,yaw:G,way:tt,ws:K,wk:q,big:J,side:Y}=j,[X,Z]=[t.out===`hit`,t.out===`dodge`];if(d.x=oe,d.z=P,t.once(`pin`,!0,()=>d.aside(0,0,!0)),d.pinned=!0,x<E&&e.hush(),t.once(`press`,!0,()=>e.sound(`paw-press`,1)),x<aa){let r=(x-le)/(aa-le),i=r*r*(3-2*r),s=G+.3*Y,[u,f]=[Math.sin(s),Math.cos(s)],p=(T?.17:.19)*O,h=O>1?Math.max(0,p-de(oe,P,s)):0,[g,_]=[oe-u*h,P-f*h];d.x=g,d.z=_,m(l,.3,Y),a.hide(l),d.yaw=s-Y;let v=d.anim.headWorld;d.pose=r>.55?eo:M.rear,d.tempo=3,d.gaze.set(v.x+Math.sin(d.yaw)*.08,v.y+.3,v.z+Math.cos(d.yaw)*.08),d.anim.nuzzle.x=-.25,d.anim.talk=.7*z(r,.25,.45),d.anim.signal.shiver=z(r,.4,.8),d.wink=[0,0],r>.55&&d.hands(z(r,.6,.85),[2.2,3.3,1.8]),t.once(`eep`,r>.4,()=>e.sound(`squeak`,.7));let y=(T?o(.42,.14,i):o(.3,.135,i))+.108*(O-1),b=(T?o(.02,.03,i):o(-.05,0,i))*O;n.put({x:g+u*b,y,z:_+f*b,yaw:s,tilt:T?o(.75,.35,i):o(.95,.5,i),roll:.12*Y*(1-i),size:J,open:o(.1,1,z(r,.1,.75)),curl:o(.15,-.12,z(r,.1,.7)),arm:[-u*.5,1,-f*.5]}),n.sway(0,.25,0),n.flush.value=.3,e.sunlight(s+.7*Y,1),e.dim(.35),ca.set(g+u*p,.016*O,_+f*p);let S=T?.62:.46;c(`sky`,ca,sa.set(ca.x-u*Math.cos(S),ca.y+Math.sin(S),ca.z-f*Math.cos(S)),T?1.36:1.08,{ease:20,deep:.4,focus:v}),e.lamp(g+(u*.1+f*.05*Y)*O,.045*O,_+(f*.1-u*.05*Y)*O,ea,.02*O*O);return}if(x<$){let r=G+Y*(T?-.18:-.2),[u,f]=[Math.sin(r),Math.cos(r)],g=X?z(x,E+.02,E+.18):0,[_,S]=X?[oe+w*j.head,P+W*j.head]:Z?[ee,F]:[oe,P],C=o(1,O,.6),U=(T?X?o(.46,.235,g):Z?.33:.36:X?o(.25,.19,g):.24)*C,D=_*u+S*f,A=Math.sqrt(Math.max(0,D*D+N*N-_*_-S*S))-D,B=T&&(O===1||A-.022>.76*U),L=B?Math.min(U*.95+.02,A-.022):U*(T?1.1:1.5),I=Math.min(.62,Math.atan(U/2/L)),re=(X?T?o(.12,.064,g):o(.085,.062,g):T?.09:.08)*C*(2*L*Math.tan(I)/U)**.7;ca.set(_+u*L,B?o(.045,.036,g)*C:function(e,t,n,r){let i=.05;if(e>t-.03)for(;i<.3&&Math.atan2(i-.057,Math.max(.01,e-t-.02))<Math.atan2(i-n,e)+r-.02;)i+=.004;return i}(L,A,re,I),S+f*L),d.yaw=r,d.gaze.copy(ca);let ae=(Z?function(t,r,a,c,l){let{you:u,t:d}=t,f=z(a,c-.09,c),p=[c+.2,c+.36],m=Math.max(...p.map(e=>ne(a,e-.14,e)),0),g=.036*(z(a,p[0]-.14,p[0])-2*z(a,p[1]-.14,p[1]))*r.side,_=o(o(.2,.12,z(d,aa,c-.09)),-.002,f)+.02*m,[v,y]=[r.px+r.yk*g,r.pz-r.ys*g];n.put({x:v,y:_,z:y,yaw:r.yaw+g*3,size:r.big,open:.3+.7*(1-m),curl:.35*m,tilt:.12*(1-f)-.16*m,arm:[-r.ys*.35,1,-r.yk*.35]}),i.put(v,_,y,r.yaw,r.big);let x=ie(d,aa,c-.05),S=z(a,c+.16,c+.24);u.x=o(r.ox,r.ex,x),u.z=o(r.oz,r.ez,x),u.tempo=5,x<.8?(u.pose=M.leap,u.tempo=9,u.lift=.016*ne(x,0,.8)):(u.pose=S>.3?M.rear:function(e){let{asset:t}=e.actor.model,n=no.get(t);if(!n){let[r,i,a]=t.header.landmarks.eye.c;no.set(t,n=s({py:-.6,pz:-.3,p0:-.76,p1:.3,p2:.26,p3:.24,p4:.42,short:.2,handDown:0,toMouth:1,...to(e)?{mx:r+.42,my:i-.75,mz:a+.3}:{mx:r+.18,my:i+.68,mz:a+.35},curl:.1,hp:.2,fz:1.2,spread:.4,earBack:1,earFold:.3,breathRate:5,breath:1.3}))}return n}(u),S<.3&&!to(u)&&u.gaze.set(u.x+Math.sin(l)*.075,0,u.z+Math.cos(l)*.075),u.wink=to(u)?[0,0]:t.side>0?[1-S,1-z(a,c+.26,c+.32)]:[1-z(a,c+.26,c+.32),1-S],u.anim.signal.shiver=1-S,u.anim.overlay.cock=.25*S*t.side,u.puff=.5*(1-S),a>c+.3&&u.gaze.set(r.px,.05,r.pz)),t.once(`squish`,d>=c-.01,()=>{e.sound(`paw-pat`,1),e.sound(`boom`,ia[t.level-1]),e.sound(`squeak`,.8),b(t,r,.8,l),e.press(h(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of p.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`paw-pat`,.8),b(t,r,.3,l)});return f-.3*m}:X?function(t,r,a,s,c){let{you:l,t:u}=t,d=ra[t.level-1]===1?[s+.27]:[s+.2,s+.35],f=Math.max(0,...d.map(e=>ne(a,e-.14,e+.01))),m=z(a,s-.06,s),g=te(l),_=o(v(u,.094*g,.066*g,s-.05),-.002,m)+.015*f;if(m<.6)y(l,u);else{let e=o(1,.12,z(a,s+.07,s+.13));l.pose=la,l.tempo=14,l.wink=[Math.max(e,f*.9),Math.max(e,f*.9)],l.anim.signal.cheeks=.8-.4*f,l.anim.talk=a<s+.12?.9:.15,l.hands(1,ua),p(l,.42*m*(1-.35*f))}n.put({x:r.px,y:_,z:r.pz,yaw:r.yaw,tilt:.1*(1-m),roll:.01*Math.sin(u*61)*(1-m),size:r.big,open:o(.2,1,m)*(1-.8*f),curl:.12*(1-m)+.2*f,arm:[-r.ys*.3,1,-r.yk*.3]}),n.over(l.x,l.z,.05*l.size,m*.02*g),i.put(r.px,_,r.pz,r.yaw,r.big),t.once(`squish`,u>=s-.01,()=>{e.sound(`paw-squish`,1),e.sound(`boom`,ia[t.level-1]),e.sound(`squeak`,.8),b(t,r,1,c),e.press(h(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of d.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`squeak`,.4),e.sound(`paw-pat`,.5),b(t,r,.3,c)});return m-.35*f}:function(t,r,a,s,c){let{you:l,t:u}=t,d=te(l),f=z(a,s+.17,s+.26),p=[s+.3,s+.42],m=Math.max(...p.map(e=>ne(a,e-.12,e)),0),g=z(a,s-.05,s),_=o(v(u,.108*d,.1*d,s-.05),.09*d,g)+.02*m*d-.008*f*(1-m);y(l,u),l.lift=-.007*g*l.size,f>.3&&(l.anim.signal.shiver=0,l.hands(1-.6*f,[2.2,3.3,1.8])),l.wink=a<s+.17?[.75,.75]:[.9-.8*m,.9-.8*m],l.anim.overlay.sink=-.25*f*(1-m),n.put({x:r.px,y:_,z:r.pz,yaw:r.yaw,tilt:.42,curl:-.1,size:r.big,open:o(.4,1,g),roll:.012*Math.sin(u*67)*(1-f),arm:[-r.ys*.6,1,-r.yk*.6]}),i.put(r.px,_*.6,r.pz,r.yaw,r.big),t.once(`squish`,u>=s-.01,()=>{e.sound(`paw-pat`,1),e.sound(`squeak`,.6),b(t,r,.7,c),e.press(h(r.px,r.pz,r.yaw,r.big),.42)});for(let[n,r]of p.entries())t.once(`pat${n}`,a>r,()=>e.sound(`paw-pat`,.7));return .75-.3*m})(t,j,k,E,r);m(l,o(.35,1,ae),Y),l.gaze.set(V,.03,H);let R=T?0:Math.min(.03,.25-Math.hypot(l.x,l.z));R>0&&(l.x-=K*R,l.z-=q*R),T&&a.hide(l),n.flush.value=.12,e.sunlight(r+.6*Y,.5),e.dim(.12);let se=T?0:((l.x-_)*f-(l.z-S)*u)*.32,ce=T&&X?.5*(1-g):0;c(`squash`,ca,sa.set(_+f*se+(V-_)*ce,re,S-u*se+(H-S)*ce),2*I,{ease:9,deep:.12,focus:{x:_,y:.03,z:S}}),e.lamp(_+(u*.07-f*.03*Y)*O,.055*O,S+(f*.07+u*.03*Y)*O,ea,.012*O*O),t.once(`purr`,x>E+.12,()=>e.sound(`paw-purr`,1));return}t.once(`lift`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep()});let nt=f((x-$)/.13);nt<1&&n.put({x:V,y:.13+.5*nt**1.2,z:H,yaw:G,size:J,open:.6,curl:.3*nt,tilt:.2*nt,arm:T?[w*.25,1,W*.25]:[-w*.35,1,-W*.35]}),r.put(V,H,G,J,t.out===`block`?.45:1);let rt=Z?G+Y*(T?-.4:.1):T?tt+.12*Y:G-.25*Y,[it,at]=[Math.sin(rt),Math.cos(rt)];if(X){let[n,r,i]=[$+.05,$+.33,$+.44],a=rt-.3*Y;t.once(`peel`,!0,()=>{d.place(V,H,a,e.arena.ground),d.grow=O});let o=f((x-n)/(r-n)),s=x<i?0:se(x,i,i+.24),c=1-o;d.x=V+at*.02*Math.sin(o*8)*c,d.z=H-it*.02*Math.sin(o*8)*c,d.yaw=a,d.spin=(u(a,G)+(T?0:oa*Y))*c,d.roll=.55*Math.sin(o*9+.6)*c,d.pitch=.4*Math.sin(o*7)*c,d.lift=(T?.15:.1)*(1-o**1.5)+.007*J*(1-s);let l=.08+.92*re(x,i+.1,i+.14,i+.17,i+.23);d.pose=la,d.tempo=x<i?14:6,d.hands(1,ua),d.legs(1,da),d.wink=x<r?[0,0]:[l,l],x>i?d.gaze.copy(e.camera.position):d.gaze.set(V+Math.sin(a)*.3,.02,H+Math.cos(a)*.3),s<.999&&p(d,1-s),d.lift+=.014*ne(x,i,i+.13),t.once(`flop`,x>r,()=>{e.sound(`paw-pat`,.8),e.kick(26,V,H,0,.16,.16)}),t.once(`boing`,x>i,()=>e.sound(`paw-boing`,1))}else if(Z){let t=z(x,$+.34,$+.46);d.x=ee,d.z=F,d.yaw=rt+.75*Y,d.pose=M.rear,d.tempo=4,t<.5?d.gaze.set(V,.03,H):d.gaze.copy(e.camera.position),d.wink=[t*.55,t*.55],d.anim.talk=.5*t,d.anim.overlay.sink=-.3*t}else y(d,x),d.x=V,d.z=H,d.yaw=rt+Y*o(1.5,.25,z(x,$,$+.35)),d.gaze.copy(e.camera.position),d.wink=[1-z(x,$+.28,$+.36),1-z(x,$+.36,$+.44)];let ot=$+.46,st=z(x,$+.02,$+.16),ct=z(x,ot+.08,ot+.16),[lt,ut]=[l.anim.headWorld,l.anim.headForward];sa.set(lt.x+ut.x*.026*l.size,lt.y-.008*l.size,lt.z+ut.z*.026*l.size);let dt=Y>0?`R`:`L`,Q=[.95,.5,1.7],en=ct>.3?[1.7,-.4,-2]:R(l,sa,dt);l.pose=L.proud,l.tempo=4,dt===`R`?l.hands(Math.max(st,.2),en,Q):l.hands(Math.max(st,.2),Q,en),ct>.3?l.gaze.copy(e.camera.position):x>$+.18?l.gaze.copy(sa):l.gaze.set(V,.01,H),l.wink=[0,0],l.puff=.6*z(x,ot,ot+.04),l.lift=.018*ne(x,ot,ot+.12),t.once(`oh`,x>ot,()=>e.sound(`gasp`,.8)),e.sunlight(tt+2.1*Y,.55);let tn=Z&&T?.5:1,nn=[[-.115,.02],[.115,.02],[0,.125],[0,-.075]].map(([e,t])=>[V+(e*W+t*w)*J*tn,0,H+(t*W-e*w)*J*tn,.012]),rn=X?[]:[[d.x,.045*d.size,d.z,.045*d.size]];e.frame(`print`,[...nn,...rn,[l.shown.x,.118*te(l),l.shown.z,.012],[l.shown.x,.05*D,l.shown.z,(I(l)?.068:.034)*D]],{az:rt,el:T?Z?.62:.86:.8,fov:T?58:34,pad:T?.03:.05,up:T?Z?-.12:-.08:0,ease:7,deep:.3}),e.lamp(d.x+it*.13,.12,d.z+at*.13,ea,.018)},after(e,t){g();let{px:n,pz:i,yaw:a,big:o}=_(e),s=1-z(t,.05,.9);return r.put(n,i,a,o,s*(e.out===`block`?.45:1)),s>.02},rest:g}}export{uo as default};