import{$n as v,$t as e,Ai as b,Do as D,Eo as i,Ga as a,Mi as o,Ni as s,Oi as c,Rr as l,So as u,To as d,Ur as f,Vr as p,Zr as m,_r as h,an as g,ar as _,dr as t,en as y,gn as n,ii as x,ir as S,jn as C,mi as w,ni as T,pn as E,ti as r,tn as O,wo as k,xo as ee,zr as A}from"./index-DJcXm5bg.js";import{p as j}from"./duel-BjDNPWxZ.js";import{t as M}from"./sim-bOAhFqC0.js";import{B as te,C as N,E as P,F,G as ne,I as re,J,K as ie,N as ae,R as oe,U,X as R,Z as se,_ as z,g as B,i as ce,l as le,q as ue,v as V,w as H,y as L}from"./arts-BXOpz1na.js";import{n as de,r as et,t as W}from"./room-BeZemBxq.js";function G(e,t,n,r,i,a,o=0,s=0){let[c,l,u,d]=[Math.sin(o),Math.cos(o),Math.sin(s),Math.cos(s)],f=Math.min(r,i,a);return(o,s,p)=>{let m=o-e,h=s-t,g=p-n,_=(m*l-g*c)/r,v=m*c+g*l,y=(h*d-v*u)/i,b=(v*d+h*u)/a,x=Math.sqrt(_*_+y*y+b*b),S=Math.sqrt(_*_/(r*r)+y*y/(i*i)+b*b/(a*a));return S<1e-6?-f:x*(x-1)/S}}function tt(e,t,n,r,i,a,o,s){let[c,l,u]=[i-e,a-t,o-n],d=1/(c*c+l*l+u*u);return(i,a,o)=>{let f=i-e,p=a-t,m=o-n,h=Math.min(1,Math.max(0,(f*c+p*l+m*u)*d)),g=f-c*h,_=p-l*h,v=m-u*h;return Math.sqrt(g*g+_*_+v*v)-(r+(s-r)*h)}}var K=(e,t,n)=>{let r=Math.max(0,n-Math.abs(e-t))/n;return Math.min(e,t)-r*r*n*.25},q=[[-.0865,.036,-.4,.97],[-.0345,.0865,-.11,1.03],[.0355,.088,.1,1.04],[.0875,.034,.38,.96]],I=q.map(([e,t,n])=>[e*.76-Math.sin(n)*.012,.05,t-Math.cos(n)*.045]),Y=[0,.088,-.045],X=(()=>{let[e,t]=[.86,-.3],n=Math.hypot(e,t);return[0,e/n,t/n]})(),Z=q.map(([e,t,n,r])=>{let[i,a]=[Math.sin(n),Math.cos(n)],o=G(e+i*.006,.0435,t+a*.004,.0392*r,.0365*r,.0465*r,n,.12),s=tt(e-i*.01,.056,t-a*.012,.0365*r,e*.7,.092,t-.056,.042);return(e,t,n)=>K(o(e,t,n),s(e,t,n),.024)}),nt=G(0,.062,-.012,.104,.049,.066),rt=G(0,.07,.012,.105,.046,.07,0,-.42),it=tt(0,.09,-.022,.081,0,.19,-.066,.079),at=tt(0,.19,-.066,.079,0,.98,-.34,.112),ot=q.map(([e,t,n,r])=>G(e,.0185,t,.0232*r,.0185,.0312*r,n,.03)),st=[G(0,.021,-.002,.0475,.021,.0345),G(-.0385,.0215,-.0335,.0258,.0205,.0262,.32),G(0,.0215,-.0395,.0272,.0213,.0272),G(.0385,.0215,-.0335,.0258,.0205,.0262,-.32)],ct=G(0,.142,-.1235,.0145,.0185,.0135,0,.36),lt=(e,t,n)=>{let r=Z[0](e,t,n);for(let i=1;i<4;i++)r=K(r,Z[i](e,t,n),.005);return-K(-K(-K(-K(K(nt(e,t,n),rt(e,t,n),.03),Math.min(it(e,t,n),at(e,t,n)),.045),t-.0175,.016),r,.022),ut(e,t,n)-.0012,.006)},ut=(e,t,n)=>{let r=K(K(st[1](e,t,n),st[3](e,t,n),.004),st[2](e,t,n),.007);return K(st[0](e,t,n),r,.012)},dt=(e,t,n)=>{let r=9;for(let i of ot)r=Math.min(r,i(e,t,n));return r},Q=(e,t,n)=>Math.min(ut(e,t,n),ct(e,t,n),dt(e,t,n)),en=(e,t,n,r,i,a=.0012)=>{let o=e(t+a,n,r)-e(t-a,n,r),s=e(t,n+a,r)-e(t,n-a,r),c=e(t,n,r+a)-e(t,n,r-a),l=1/Math.max(1e-9,Math.hypot(o,s,c));i[0]=o*l,i[1]=s*l,i[2]=c*l};function*tn(e,t,n,r,i=e=>e){let[a,o,s]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),c=new Float32Array(a*o*s),l=r*4*.95,u=Float32Array.from({length:o},(e,n)=>i(t[1]+n*r));for(let n=0;n<o;n+=4){for(let i=0;i<s;i+=4)for(let d=0;d<a;d+=4){let[f,p,m]=[Math.min(a,d+4),Math.min(o,n+4),Math.min(s,i+4)],h=(u[p-1]-u[n])/2,g=e(t[0]+(d+1.5)*r,u[n]+h,t[2]+(i+1.5)*r),_=Math.abs(g)<l+h;for(let s=i;s<m;s++)for(let i=n;i<p;i++)for(let n=d;n<f;n++)c[(s*o+i)*a+n]=_?e(t[0]+n*r,u[i],t[2]+s*r):g}yield}let d=new Int32Array(a*o*s).fill(-1),f=[],p=[],m=(e,t,n)=>(n*o+t)*a+e,h=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],g=new Float32Array(8);for(let e=0;e<s-1;e++){for(let n=0;n<o-1;n++)for(let o=0;o<a-1;o++){let a=0;for(let t=0;t<8;t++)g[t]=c[m(o+(t&1),n+(t>>1&1),e+(t>>2))],g[t]<0&&(a|=1<<t);if(!a||a===255)continue;let[s,l,u,_]=[0,0,0,0];for(let[e,t]of h){if((a>>e&1)==(a>>t&1))continue;let n=g[e]/(g[e]-g[t]);s+=(e&1)+((t&1)-(e&1))*n,l+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,u+=(e>>2)+((t>>2)-(e>>2))*n,_++}d[m(o,n,e)]=f.length/3,f.push(t[0]+(o+s/_)*r,i(t[1]+(n+l/_)*r),t[2]+(e+u/_)*r);let v=a&1;for(let[t,r,i]of[[1,2,4],[2,4,1],[4,1,2]]){if((a>>t&1)===v||(r===1||i===1?o:1)===0||(r===2||i===2?n:1)===0||(r===4||i===4?e:1)===0)continue;let s=(t,r)=>d[m(o-((t|r)&1),n-((t|r)>>1&1),e-((t|r)>>2))],[c,l,u,f]=[s(0,0),s(r,0),s(r,i),s(i,0)];v?p.push(c,l,u,c,u,f):p.push(c,u,l,c,f,u)}}e%8==7&&(yield)}let _=new Float32Array(f.length),v=[0,0,0];for(let t=0;t<f.length;t+=3)en(e,f[t],f[t+1],f[t+2],v),_.set(v,t),t%3e3==0&&(yield);return{at:new Float32Array(f),normal:_,index:new Uint32Array(p)}}function nn(e,t,n,r){let i=an(t,n);r[4]=D(-.012,.075,i);let a=9;for(let r=0;r<4;r++)a=Math.min(a,rn[r]=Z[r](e,t,n));let o=0;for(let e=0;e<4;e++)o+=rn[e]=Math.exp((a-rn[e])/.0065);for(let t=0;t<4;t++){let[i,,a]=I[t],s=q[t][2];r[t]=rn[t]/o*D(-.012,.032,(e-i)*Math.sin(s)+(n-a)*Math.cos(s))*(1-r[4])}}var rn=[0,0,0,0],an=(e,t)=>(e-Y[1])*X[1]+(t-Y[2])*X[2],on=(e,t,n)=>Math.min(lt(e,t,n),Q(e,t,n)),sn=(e,t,n,r,i,a,o=1)=>{let s=1;for(let[c,l]of[[.005,.3],[.012,.32],[.026,.3],[.05,.22]]){let u=c*o;s-=l*Math.max(0,u-on(e+r*u,t+i*u,n+a*u))/u}return u(s)};function cn(e,t,[n,r,i],a,o,s,c=[0,0,0]){let[l,u,f]=[-X[0]*a[4],-X[1]*a[4]-.25*(1-a[4]),-X[2]*a[4]+.8*(1-a[4])];for(let e=0;e<4;e++)l+=Math.sin(q[e][2])*a[e]*1.4,f+=Math.cos(q[e][2])*a[e];if(o>0){let n=D(-.02,-.055,t),[r,i]=[e+.03*(d(e*60,t*60,5)-.5),t-.016],a=Math.max(.004,Math.hypot(r,i));l=k(l,k(r/a,-e*5,n),o),u=k(u,0,o),f=k(f,k(i/a,1,n),o)}l+=c[0],u+=c[1],f+=c[2];let p=l*n+u*r+f*i;[l,u,f]=[l-n*p,u-r*p,f-i*p];let m=1/Math.max(1e-6,Math.hypot(l,u,f));s[0]=l*m,s[1]=u*m,s[2]=f*m}var ln=(e,t)=>D(.3,-.4,t)*D(.085,.05,e),un=[[.72,.6,.5],[.92,.89,.84]],dn=[[.62,.48,.36],[.9,.8,.66]],er=[[.5,.29,.14],[.7,.36,.13]],tr=[[.32,.13,.05],[.4,.125,.026]];function nr(e,t,n,r,i,a){let o=an(t,n),s=Math.atan2(e,(n-Y[2])*X[1]-(t-Y[1])*X[2]),[c,l]=[Math.sin(s),Math.cos(s)],u=.112+.05*(d(c*1.6+4,l*1.6,1.5)-.5)+.02*(d(c*6,l*6+9,o*30)-.5),f=D(u-.007,u+.009,o),p=o/.062+.55*d(c*1.4,l*1.4+5,o*7)+.16*c,m=Math.abs(p-Math.floor(p)-.5)*2,h=D(.4,.66,m)*D(.26,.46,d(c*2.1+7,l*2.1,o*15));for(let e=0;e<3;e++){let t=k(un[i][e],dn[i][e],r);a[e]=k(t,k(er[i][e],tr[i][e],h),f)}}var rr=512;function ir(e){let[t,n]=[1/0,-1/0];for(let r of e)[t,n]=[Math.min(t,r),Math.max(n,r)];let r=e=>Math.floor((e-t)/(n-t)*4095),i=new Uint32Array(4097);for(let t of e)i[r(t)+1]++;for(let e=0;e<4096;e++)i[e+1]+=i[e];let a=new Uint32Array(e.length);for(let t=0;t<e.length;t++)a[i[r(e[t])]++]=t;return a}function*ar(e,t,n){let r=yield*tn(lt,[-.15,-.004,-.46],[.15,.405,.16],e,e=>e<.15?e:.15+(e-.15)*3.2),a=yield*tn((e,t,n)=>Math.max(Q(e,t,n),t-.165),[-.125,-.004,-.146],[.125,.168,.13],e*.62),[o,s]=[r.at.length/3,a.at.length/3],c=new Float32Array((o+s)*3),l=new Float32Array((o+s)*3);c.set(r.at),c.set(a.at,o*3),l.set(r.normal),l.set(a.normal,o*3);let f=new Uint8Array((o+s)*4),p=new Uint8Array((o+s)*4),m=new Uint8Array((o+s)*4),h=new Int8Array((o+s)*4),g=[0,0,0],v=[0,0,0,0,0],y=[0,0,0],b=new Uint8Array(o+s);for(let e=0;e<o+s;e++){let[t,n,r]=[c[e*3],c[e*3+1],c[e*3+2]],[i,a,s]=[l[e*3],l[e*3+1],l[e*3+2]],u=e>=o;nn(t,n,r,v);let d=u?lt(t,n,r):Q(t,n,r);b[e]=+(d<-.005);for(let t=0;t<4;t++)f[e*4+t]=Math.round(v[t]*255);p[e*4]=u?255:0,p[e*4+1]=Math.round(v[4]*255),p[e*4+2]=Math.round(sn(t,n,r,i,a,s)*255),p[e*4+3]=Math.round((u?D(-.001,.0085,d):D(.014,.001,d))*255),nr(t,n,r,u?0:or(t,n,r,a),0,y);for(let t=0;t<3;t++)m[e*4+t]=Math.round(Math.sqrt(y[t])*255);cn(t,r,[i,a,s],v,ln(n,a),g);for(let t=0;t<3;t++)h[e*4+t]=Math.round(g[t]*127);e%1500==0&&(yield)}let x=[];for(let[e,t]of[[r.index,0],[a.index,o]])for(let n=0;n<e.length;n+=3){let[r,i,a]=[e[n]+t,e[n+1]+t,e[n+2]+t];b[r]&&b[i]&&b[a]||x.push(r,i,a)}let C=new _;C.setAttribute(`position`,new S(c,3)),C.setAttribute(`normal`,new S(l,3)),C.setAttribute(`aToes`,new S(f,4,!0)),C.setAttribute(`aOwn`,new S(p,4,!0)),C.setAttribute(`aInk`,new S(m,4,!0)),C.setAttribute(`aNap`,new S(h,4,!0)),C.setIndex(x);let w=i(41),T=new Float64Array(r.index.length/3),E=0;for(let e=0;e<T.length;e++){let[t,n,i]=[r.index[e*3]*3,r.index[e*3+1]*3,r.index[e*3+2]*3],[a,o,s]=[r.at[n]-r.at[t],r.at[n+1]-r.at[t+1],r.at[n+2]-r.at[t+2]],[c,l,u]=[r.at[i]-r.at[t],r.at[i+1]-r.at[t+1],r.at[i+2]-r.at[t+2]],d=Math.hypot(o*u-s*l,s*c-a*u,a*l-o*c),f=an(r.at[t+1],r.at[t+2]),p=Q((r.at[t]+r.at[n]+r.at[i])/3,(r.at[t+1]+r.at[n+1]+r.at[i+1])/3,(r.at[t+2]+r.at[n+2]+r.at[i+2])/3);E+=d*k(1,.2,D(.06,.4,f))*(p<0?0:1),T[e]=E}let O=new Uint32Array(rr*3*Math.ceil(t/rr)*4),ee=new Float32Array(O.buffer),A=new Uint8Array(O.buffer),j=new Int8Array(O.buffer),[M,te]=[new Float32Array(t),new Float32Array(t)],N=(e,t)=>j[e]=Math.round(u(t,-1,1)*127),P=(e,t)=>A[e]=Math.round(u(t)*255),F=0;for(let e=0;e<t;e++){let i=(e+w.next())/t*E;for(;F<T.length-1&&T[F]<i;)F++;let[a,o,s]=[r.index[F*3]*3,r.index[F*3+1]*3,r.index[F*3+2]*3],[c,l]=[w.next(),w.next()];c+l>1&&([c,l]=[1-c,1-l]);let f=(e,t)=>e[a+t]*(1-c-l)+e[o+t]*c+e[s+t]*l,[p,m,h]=[f(r.at,0),f(r.at,1),f(r.at,2)];for(let e=0;e<6&&Q(p,m,h)<4e-4;e++)[c,l]=[w.next(),w.next()],c+l>1&&([c,l]=[1-c,1-l]),[p,m,h]=[f(r.at,0),f(r.at,1),f(r.at,2)];let[_,b,x]=[f(r.normal,0),f(r.normal,1),f(r.normal,2)],S=1/Math.hypot(_,b,x);[_,b,x]=[_*S,b*S,x*S],nn(p,m,h,v);let[C,O,A,j]=[w.next(),w.next(),w.next(),w.next()],ne=an(m,h),re=D(.08,.45,ne),J=ln(m,b),ie=sn(p,m,h,_,b,x,1.6),ae=Q(p,m,h),oe=D(.012,.001,ae)*D(.09,.05,m),U=or(p,m,h,b),[R,se,z]=[d(p*42,m*42,h*42+3)-.5,d(p*42+9,m*42,h*42)-.5,d(p*42,m*42+7,h*42)-.5],B=.2+1.1*U+.3*J,ce=.24+.18*Math.max(J,U);cn(p,h,[_,b,x],v,J,g,[R*B+(C-.5)*ce,se*B+(O-.5)*ce,z*B+(A-.5)*ce]);let[le,ue,V]=g,H=k(k(k(.025,.0185,J),.0235,U),.0125,oe*(1-U))*k(1,1.5,re)*k(.72,1.22,j);H*=k(1,k(.5,1,D(.2,.65,ie)),1-J);let L=u(k(k(.1,.42,J),.7,U)+(O-.5)*.18),de=H;if(ae<.035&&A>.12){let e=k(1.25,.5,L),[t,n]=[Math.cos(e),Math.sin(e)];for(let e=0;e<4&&Q(p+(_*t+le*n)*H,m+(b*t+ue*n)*H,h+(x*t+V*n)*H)<.0012;e++)H*=.72}let et=k(.0011,.0024,re)*k(.75,1.3,A)*n*k(.4,1,H/de),W=k(.0078,.015,re),[G,tt,K]=[Math.floor(p/W),Math.floor(m/W),Math.floor(h/W)],q=e=>d(G*7.31+e*3.1,tt*5.77+e,K*9.13-e),I=[(G+q(1))*W-p,(tt+q(2))*W-m,(K+q(3))*W-h];M[e]=m,te[e]=-h;let Y=e*12;ee.set([p,m,h,H],Y);let X=Y*4+16;N(X,_),N(X+1,b),N(X+2,x),N(X+3,w.next()*2-1),N(X+4,le),N(X+5,ue),N(X+6,V),N(X+7,L);for(let e=0;e<4;e++)P(X+8+e,v[e]);nr(p,m,h,U,0,y);for(let e=0;e<3;e++)P(X+12+e,Math.sqrt(y[e]));let Z=.62*d(p*105,m*105,h*105)+.38*d(p*260+5,m*260,h*260);P(X+15,ie*k(.62,1,D(.28,.66,Z)));for(let e=0;e<3;e++)N(X+16+e,I[e]/.016);N(X+19,k(k(.3,.5,J),.75,U)),nr(p+le*H*.6,m+ue*H*.6,h+V*H*.6,U,1,y);let nt=k(.8,1.08,C)*.9;for(let e=0;e<3;e++)P(X+20+e,Math.sqrt(Math.min(1,y[e]*nt)));P(X+23,v[4]),P(X+24,et/.008),P(X+25,U),P(X+26,J),P(X+27,oe),e%1200==0&&(yield)}return{geometry:C,strands:O,lines:[ir(M),ir(te)]}}var or=(e,t,n,r)=>D(.25,-.35,r)*D(.05,.03,t)*D(-.03,.02,n)*D(.108,.082,n)*D(.075,.045,Math.abs(e))*D(.0015,.008,Q(e,t,n)),sr=`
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
`,[lr,ur,dr,ei,ti]=[new r,new r,new o,new o,new o],[ni,ri,ii]=[new o(1,0,0),new o(0,1,0),new o(0,0,1)],[ai,oi]=[new l,new l],si=new o(...X),ci=class e{skin;fur;bones=Array.from({length:6},()=>new l().makeTranslation(0,-9,0));u={uPaw:{value:this.bones},uFloor:{value:new s(0,.0022,.55,0)},uLump:{value:new s(0,0,.05,0)}};flush={value:0};kit;constructor(e,t,{geometry:n,strands:r,lines:i}){this.kit=e;let a=e.keep(new f({roughness:.9}));a.userData.paw=this.u,a.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u,{uFlush:this.flush}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
          attribute vec4 aToes, aOwn, aInk, aNap; varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed;
          ${sr}`).replace(`#include <beginnormal_vertex>`,`
          mat4 paw = pawSkin(aToes, aOwn.y);
          vec3 objectNormal = normalize(mat3(paw)*normal);
          float pressed; vec3 placed = pawPress((paw*vec4(position, 1.)).xyz, objectNormal, pressed);
          objectNormal = normalize(mix(objectNormal, vec3(0., -1., 0.), pressed*.8*step(objectNormal.y, 0.)));
          vRest = position; vOwn = aOwn; vInk = aInk.rgb*aInk.rgb; vNap = aNap.xyz; vPressed = pressed;`).replace(`#include <begin_vertex>`,`vec3 transformed = placed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed; uniform float uFlush; uniform vec4 uFloor;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${C}`).replace(`#include <color_fragment>`,`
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
          reflectedLight.indirectDiffuse += blood*uFlush*(.35 + .65*pow(1. - abs(dot(normal, geometryViewDir)), 2.));`)},a.customProgramCacheKey=()=>`duel-paw`,this.skin=e.add(new A(e.keep(n),a)),this.skin.frustumCulled=!1,this.skin.castShadow=this.skin.receiveShadow=!0;let l=e.keep(new p({depthPacking:T}));l.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aToes, aOwn;
${sr}`).replace(`#include <begin_vertex>`,`mat4 paw = pawSkin(aToes, aOwn.y); float pressed; vec3 transformed = pawPress((paw*vec4(position, 1.)).xyz, normalize(mat3(paw)*normal), pressed);`)},l.customProgramCacheKey=()=>`duel-paw-shade`,this.skin.customDepthMaterial=l;let u=e.keep(new h(r,rr*3,r.length/4/(rr*3),x,b));u.internalFormat=`RGBA32UI`,u.needsUpdate=!0;let d=e.low?2:3,m=t.actor.model.hair,E=e.keep(new w({vertexShader:cr,fragmentShader:m.meshes[0].material.fragmentShader,lights:!0,side:2,alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...c.clone(v.lights),...this.u,uStrand:{value:u},uKnots:{value:new o(d*2+1,1/(d*2+1),1/d)},uHeight:{value:900},uSway:{value:new o},uSH:{value:e.arena.ambient.c},uPool:{value:O},uCover:{value:y},uSpark:{value:g.at},uSparkLit:{value:g.color},uGlint:{value:new s(.05,110,.9,7)}}}));this.fur=e.add(new A(e.keep(function(e,t){let n=t*2+1,r=new Uint32Array(e.length*e[0].length*(t*2-1)*3),i=0;for(let a of e)for(let e of a)for(let a=0,o=e*n;a<t;a++,o+=2)r[i++]=o,r[i++]=o+1,a<t-1&&(r[i++]=o+3,r[i++]=o,r[i++]=o+3),r[i++]=o+2;let a=new _;return a.setIndex(new S(r,1)),a}(i,d)),E)),this.fur.frustumCulled=!1,this.fur.renderOrder=-19,this.skin.renderOrder=-18,this.fur.receiveShadow=!0}static async make(t,n){let{low:r,rich:i}=t;return new e(t,n,await E(r?ar(.0075,9e3,2.6):i<1?ar(.0055,3e4,1.4):ar(.0048,56e3,1)))}put(e){let{bones:t}=this;this.skin.visible=this.fur.visible=!0,this.shown(!0),this.fur.material.uniforms.uHeight.value=this.kit.stage.inner.y,ui(e,lr);let n=t[4].compose(ei.set(e.x,e.y,e.z),lr,dr.setScalar(e.size)),[r,i]=[e.open??0,e.curl??0];for(let e=0;e<4;e++){let a=q[e][2];ur.setFromAxisAngle(ri,a*.62*r).multiply(li.setFromAxisAngle(ti.set(Math.cos(a),0,-Math.sin(a)),i)),di(n,I[e],ur,t[e])}e.arm?(ei.set(...e.arm).normalize().applyQuaternion(ui(e,lr).invert()),ur.setFromUnitVectors(si,ei)):ur.identity(),di(n,Y,ur,t[5]),ei.copy(this.kit.arena.camera.position).applyMatrix4(ai.copy(n).invert());let a=this.fur.geometry.index.count/2;this.fur.geometry.setDrawRange(ei.z>-ei.y?a:0,a)}shown(e){let t=this.skin.material;t.colorWrite=t.depthWrite=e}ghost(){this.fur.visible=!1,this.shown(!1)}over(e,t,n,r){this.u.uLump.value.set(e,t,n,r)}sway(e,t,n){this.fur.material.uniforms.uSway.value.set(e,t,n)}at(e,t,n,r,i=4){return r.set(e,t,n).applyMatrix4(this.bones[i])}hide(){this.skin.visible=this.fur.visible=!1,this.u.uLump.value.w=0,this.flush.value=0,this.sway(0,0,0)}},li=new r,ui=(e,t)=>t.setFromAxisAngle(ri,e.yaw).multiply(ur.setFromAxisAngle(ni,-(e.tilt??0))).multiply(ur.setFromAxisAngle(ii,e.roll??0)).multiply(ur.setFromAxisAngle(ri,e.spin??0));function di(e,[t,n,r],i,a){ai.makeTranslation(t,n,r).multiply(oi.makeRotationFromQuaternion(i)).multiply(oi.makeTranslation(-t,-n,-r)),a.multiplyMatrices(e,ai)}var ea=new t(`#ffd9a8`),ta=new t(`#cdb799`),na=[.95,1.06,1.18],ra=[1,2,2],ia=[.5,.75,1],[aa,$]=[1.84,2.54],oa=Math.PI*2,[sa,ca]=[new o,new o],la=a({py:-1.12,p0:-.04,p1:.08,p2:.04,p3:.1,p4:0,flat:1,spread:.62,tuck:-.9,fz:-.6,earBack:.5,earFold:.25,lid:.5,jaw:.16,breathRate:1.4,breath:1.2}),[ua,da]=[[2.5,-.9,2.6],[2.2,.2,-1.2]],eo=a({py:-.45,pz:-.05,p0:-.86,p1:.16,p2:.2,p3:.12,p4:.2,short:.14,handDown:0,hx:1.4,hy:1.6,hz:3,curl:0,hp:-.6,fz:1,spread:.4,earBack:.85,breathRate:4,breath:1.4}),to=e=>e.actor.species.id===`dwarf-hamster`,no=new WeakMap,ro=.0105,io=M-.018,[ao,oo]=[-.172,-.132];function*so(e){let[t,n]=[Math.round(.344/e)+1,Math.round(.312/e)+1],[r,i,a]=[new Float32Array(t*n),new Float32Array(t*n).fill(1),new Uint8Array(t*n)],o=new Float32Array(t*n*3),s=new Float32Array(t*n*3);for(let c=0;c<n;c++){for(let n=0;n<t;n++){let[l,f,p]=[ao+n*e,oo+c*e,c*t+n],m=.8+.42*d(l*70,f*70,3),h=Q(l,ro,f);if(a[p]=+(h<.05),s[p*3+2]=D(.042,.02,h),h>0)r[p]=ro*(1+h/.006*.34*Math.exp(1-h/.006))*D(.052,.012,h)*m;else{let e=0;for(let t=0;t<9;t++){let t=Q(l,e,f);if(t<1e-4)break;e+=t}r[p]=ro*u(e/ro)**1.25*k(1,m,.5),i[p]=1-.55*Math.exp(h/.007)}o.set([l,r[p],f],p*3)}c%6==5&&(yield)}let c=[];for(let i=0;i<n;i++)for(let o=0;o<t;o++){let l=i*t+o;s[l*3]=(r[i*t+Math.min(t-1,o+1)]-r[i*t+Math.max(0,o-1)])/(2*e),s[l*3+1]=(r[Math.min(n-1,i+1)*t+o]-r[Math.max(0,i-1)*t+o])/(2*e),i<n-1&&o<t-1&&a[l]+a[l+1]+a[l+t]+a[l+t+1]&&c.push(l,l+t,l+t+1,l,l+t+1,l+1)}let l=new _;return l.setAttribute(`position`,new S(o,3)),l.setAttribute(`normal`,new S(Float32Array.from({length:o.length},(e,t)=>+(t%3==1)),3)),l.setAttribute(`aSlope`,new S(s,3)),l.setAttribute(`aPit`,new S(i,1)),l.setIndex(c),{geometry:l,high:r,nx:t,nz:n,step:e}}var co=class{mesh;mould;rise={value:0};ground;flat;constructor(e,t){this.mould=t,this.ground=e.arena.ground,this.flat=e.arena.ground.height;let n=e.scene.children.find(e=>e.isMesh&&e.geometry.type===`CircleGeometry`)?.material,r=e.keep(n?n.clone():new f({color:`#a89a85`}));r.onBeforeCompile=(e,t)=>{n?.onBeforeCompile(e,t),e.uniforms.uRise=this.rise,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
          reflectedLight.directDiffuse *= mix(1., vHill.z, .35);`)},r.customProgramCacheKey=()=>`duel-paw-print`,this.mesh=e.add(new A(e.keep(t.geometry),r)),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=!e.low,this.mesh.userData.sketch=[.62,.52,.4]}put(e,t,n,r,i){let{mesh:a,ground:o,mould:{high:s,nx:c,nz:l,step:u}}=this;a.visible=i>.02,a.position.set(e,0,t),a.rotation.y=n,a.scale.setScalar(r),this.rise.value=i;let[d,f]=[Math.sin(n)/r,Math.cos(n)/r];o.height=(n=0,a=0)=>{let[o,p]=[n-e,a-t],[m,h]=[(o*f-p*d-ao)/u,(o*d+p*f-oo)/u],[g,_]=[Math.floor(m),Math.floor(h)];if(g<0||_<0||g>=c-1||_>=l-1)return 0;let[v,y,b]=[m-g,h-_,_*c+g];return k(k(s[b],s[b+1],v),k(s[b+c],s[b+c+1],v),y)*r*i*(1-D(io,M,Math.hypot(n,a)))}}hide(){this.mesh.visible=!1,this.ground.height=this.flat}},lo=class{mesh;u={uUnder:{value:new s(0,0,0,0)}};constructor(e){this.mesh=e.add(new A(e.keep(new m(.62,.62).rotateX(-Math.PI/2)),e.keep(new w({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:this.u,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform vec4 uUnder; varying vec2 vP;
        float blob(vec2 c, vec2 r){ return smoothstep(1.25, .35, length((vP - c)/(r + uUnder.x*.8))); }
        void main(){
          vec2 toe = vec2(.042, .05);
          float tips = max(max(blob(vec2(-.0865, .04), toe), blob(vec2(-.0345, .088), toe)), max(blob(vec2(.0355, .09), toe), blob(vec2(.0875, .038), toe)));
          float k = 1. - (1. - blob(vec2(0., -.018), vec2(.11, .085)))*(1. - .8*tips);
          gl_FragColor = vec4(mix(vec3(1.), vec3(.1, .075, .06), k*uUnder.y), 1.);
        }`})))),this.mesh.renderOrder=1,this.mesh.userData.skip=!0}put(e,t,n,r,i){this.mesh.visible=!0,this.mesh.position.set(e,.0012,n),this.mesh.rotation.y=r,this.mesh.scale.setScalar(i);let a=Math.max(0,t)/i;this.u.uUnder.value.set(a,.85*Math.exp(-a*9),0,0)}};async function uo(e,t){e.voice(`paw-loom`,.35,()=>{let[e,t]=[z(300),z(90)],n=H(()=>41);return V(1.3,(r,i)=>(e(L())*1.4+t(L())*3+n(r)*.3)*Math.sin(Math.PI*Math.min(1,i*1.05))**1.5)}),e.voice(`paw-press`,.31,()=>{let[e,t,n]=[z(240),z(900),z(80)],r=H(e=>66-24*Math.min(1,e/.9));return V(.92,(i,a)=>{let o=L(),s=.8+.2*Math.sin(oa*7*i);return(e(o)*1.5*s+t(o)*.5*a+n(L())*3+r(i)*.35)*(.12+.88*a**1.7)*Math.min(1,i/.05,(1-a)*16)})}),e.voice(`paw-squish`,.47,()=>{let e=H(e=>62+130*Math.exp(-e/.02)),[t,n]=[N(620,260),N(1150,420)],r=z(420);return V(.5,i=>{let a=L(),o=B(i-.03,.02,.07)*(.55+.45*Math.sin(oa*38*i));return e(i)*B(i,.002,.09)*1.1+r(a)*B(i,.002,.05)*2.6+(t(a)*5+n(a)*4)*o})}),e.voice(`paw-purr`,.3,()=>{let[e,t]=[z(380),z(120)];return V(1.5,(n,r)=>{let i=Math.max(0,Math.sin(oa*25*n))**3,a=.6+.4*Math.sin(oa*1.15*n+.6);return(e(L())*1.6+t(L())*4)*(.12+i)*a*Math.sin(Math.PI*r)**.4})}),e.voice(`paw-pat`,.37,()=>{let e=H(e=>58+60*Math.exp(-e/.018)),[t,n,r]=[z(360),z(1500),z(300)];return V(.26,i=>{let a=L();return e(i)*B(i,.004,.06)+t(a)*B(i,.003,.04)*2+(n(a)-r(a))*B(i,.006,.05)*1.5})}),e.voice(`paw-boing`,.3,()=>{let e=H(e=>210+330*Math.min(1,e/.07)+26*Math.sin(oa*17*e));return V(.34,t=>e(t)*B(t,.004,.08))});let n=await ci.make(e,t),r=new co(e,await E(so(e.low?.0045:e.rich<1?.003:.0023))),i=new lo(e),o=new et;function s(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}let c=(t,n,r,i,a,o,s,c,l,u=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:l*(.75+Math.random()*.5),size:s,grow:u,color:ta,power:.4,opacity:c,drag:2.4,spin:.8-Math.random()*1.6}),l=new Map;function d(e,t){let n=e.actor.model.group.scale,r=l.get(e)??n.x;l.set(e,r),n.set(r*(1+.3*t),r*(1-.7*t),r*(1+.14*t))}function f(e,t,n){e.pose=P.proud,e.tempo=4;let r=[k(1.9,1.1,t),k(3.3,-.4,t),k(1.9,5,t)],i=[.95,.5,1.7];n>0?e.hands(1,r,i):e.hands(1,i,r)}function p(e,t,n,r){let[i,a]=[Math.sin(n),Math.cos(n)],o=(o,s,c,l,u)=>({x:e+(o*a+s*i)*r,z:t+(s*a-o*i)*r,r:c*r,thin:l,angle:n+u});return[...q.map(([e,t,n,r])=>o(e,t,.027*r,.76,n)),o(0,-.002,.042,.72,Math.PI/2),o(-.0385,-.0335,.0225,.98,.32),o(0,-.0395,.0235,1,0),o(.0385,-.0335,.0225,.98,-.32)]}let m=()=>{o.back(),function(){for(let[e,t]of l)e.actor.model.group.scale.setScalar(t);l.clear()}(),n.hide(),i.mesh.visible=!1,r.hide()};function h(e){let{you:t,view:n,tall:r}=e,[i,a]=e.to[e.i],[o,s]=e.to[e.j],c=Math.atan2(o-i,s-a),[l,d]=[e.out===`hit`,e.out===`dodge`],f=na[e.level-1]*u(1+(U(t)-1)*.4,.92,1.5),p=d?.2*f:l?.04*f:0,m=d?1.05:r?Math.PI:1.45,h=M-.105*f,g=(d?[0,.2,-.2,.4,-.4,.65,.9,1.2]:[0]).flatMap(e=>[n,-n].map(t=>{let i=c+t*(m+e),[a,l]=[Math.sin(i),Math.cos(i)],[u,f]=[o-a*p,s-l*p],g=o*a+s*l;return{side:t,yaw:i,ys:a,yk:l,px:u,pz:f,score:Math.min(d&&!r?0:.33,Math.sqrt(Math.max(0,g*g+(M-.02)**2-o*o-s*s))-g)-1.5*Math.max(0,Math.hypot(u,f)-h)-.07*Math.abs(e)+(t===n?.02:0)}})).reduce((e,t)=>t.score>e.score?t:e),_=Math.hypot(g.px,g.pz);_>h&&(g.px*=h/_,g.pz*=h/_);let v=.046*t.size*(re(t)?1.35:1),y=l?.152*f-v+.028*(t.grow-1):.035*f;return{...g,ex:o,ez:s,ox:g.px+g.ys*y,oz:g.pz+g.yk*y,way:c,ws:Math.sin(c),wk:Math.cos(c),big:f,head:v}}let g=(e,t,n,r)=>k(k(.2,t,R(e,aa,aa+.11)),n,R(e,aa+.11,r));function _(e,t){e.pose=eo,e.tempo=5,e.hands(1,[2.2,3.3,1.8]),e.wink=[.3,.3],e.anim.talk=.7,e.anim.nuzzle.z=.05*Math.sin(t*47),e.anim.signal.shiver=.6}function v(t,n,r,i){e.shake(.55*r),e.jolt((.28+.14*t.level)*r),e.arena.excite=Math.max(e.arena.excite,.8*r),r>.6&&e.ring(n.px,n.pz,ea,{speed:.9,far:.5,power:.35,wide:.05,push:.9}),function(t,n,r,i,a){for(let a=0;a<9;a++){let o=a/9*oa;e.kick(Math.round(6+30*i),t+Math.sin(o)*.1*r,n+Math.cos(o)*.1*r,o,.3+.35*i,.24+.22*i,.9)}for(let o=0;o<18*i*e.rich+3;o++){let e=a+.95+o*2.4%(oa-1.9),s=.115*r;c(t+Math.sin(e)*s,.005,n+Math.cos(e)*s,Math.sin(e)*(.24+.3*i),.04,Math.cos(e)*(.24+.3*i),.008,.26,.6)}}(n.px,n.pz,n.big,r*(.8+.2*t.level),i)}return{linger:2.4,play(t){let{me:c,you:l,t:y,dir:b,view:x,level:S,tall:C}=t,w=t.land[1];m();let[T,E]=[c.grow,l.grow],D=ue([0,1],[w+.01,.12],[w+.09,1])(t),O=le(t,e,{tint:ea,glow:.0046,dark:.55,ownOmen:!0,el:.02});if(y<.5){let r=b+x*(C?.55:Math.PI/2),[i,a]=[Math.sin(r),Math.cos(r)],o=k(1,Math.max(T,E),.6),[u,d]=[t.from[t.i],t.from[t.j]],[f,p]=[W(T,u,d[0],d[1]),W(E,d,u[0],u[1])],[m,h]=[(f[0]+p[0])/2,(f[1]+p[1])/2];e.sunlight(r);let g=e.arena.key.position,_=.657-.17*(o-1),v=-x*k(.55,0,R(y,.02,.4))*o,[w,D]=[0,1].map(e=>(f[e]*T+p[e]*E)/(T+E));n.put({x:w+g.x*_+i*.02+a*v,y:g.y*_,z:D+g.z*_+a*.02-i*v,yaw:r+v*1.2,size:(C?1.04:1.35)*(.87+.07*S)*o,open:.7,arm:[g.x,g.y,g.z]}),n.ghost();let O=R(y,.1,.2);for(let t of[c,l])t.pose=O>.1?j.rear:j.ready,t.tempo=3.4,t.gaze.copy(e.camera.position),t.anim.nuzzle.x=-.2*O,t.puff=.2*O,t.anim.signal.sniff=0;let ee=.66*o;s(`omen`,{x:m+i*Math.cos(1.12)*ee,y:.03+Math.sin(1.12)*ee,z:h+a*Math.cos(1.12)*ee},{x:m,y:.03,z:h},C?.78:.5,{ease:5,deep:.3}),t.once(`loom`,!0,()=>e.sound(`paw-loom`,1));return}if(O<1){e.sunlight(c.shown.yaw+.5*x),f(c,0,x),c.gaze.copy(e.camera.position),l.pose=j.rear,l.gaze.set(l.shown.x,.4,l.shown.z),C&&(ae(t,.1),o.hide(l));return}te(t,`me`,1),te(t,`you`,1);let A=h(t),{ex:N,ez:U,ox:z,oz:B,px:V,pz:H,ys:L,yk:et,yaw:G,way:tt,ws:K,wk:q,big:I,side:Y}=A,[X,Z]=[t.out===`hit`,t.out===`dodge`];if(l.x=z,l.z=B,t.once(`pin`,!0,()=>l.aside(0,0,!0)),l.pinned=!0,y<w&&e.hush(),t.once(`press`,!0,()=>e.sound(`paw-press`,1)),y<aa){let r=(y-ce)/(aa-ce),i=r*r*(3-2*r),a=G+.3*Y,[u,d]=[Math.sin(a),Math.cos(a)],p=(C?.17:.19)*E,m=E>1?Math.max(0,p-de(z,B,a)):0,[h,g]=[z-u*m,B-d*m];l.x=h,l.z=g,f(c,.3,Y),o.hide(c),l.yaw=a-Y;let _=l.anim.headWorld;l.pose=r>.55?eo:j.rear,l.tempo=3,l.gaze.set(_.x+Math.sin(l.yaw)*.08,_.y+.3,_.z+Math.cos(l.yaw)*.08),l.anim.nuzzle.x=-.25,l.anim.talk=.7*R(r,.25,.45),l.anim.signal.shiver=R(r,.4,.8),l.wink=[0,0],r>.55&&l.hands(R(r,.6,.85),[2.2,3.3,1.8]),t.once(`eep`,r>.4,()=>e.sound(`squeak`,.7));let v=(C?k(.42,.14,i):k(.3,.135,i))+.108*(E-1),b=(C?k(.02,.03,i):k(-.05,0,i))*E;n.put({x:h+u*b,y:v,z:g+d*b,yaw:a,tilt:C?k(.75,.35,i):k(.95,.5,i),roll:.12*Y*(1-i),size:I,open:k(.1,1,R(r,.1,.75)),curl:k(.15,-.12,R(r,.1,.7)),arm:[-u*.5,1,-d*.5]}),n.sway(0,.25,0),n.flush.value=.3,e.sunlight(a+.7*Y,1),e.dim(.35),ca.set(h+u*p,.016*E,g+d*p);let x=C?.62:.46;s(`sky`,ca,sa.set(ca.x-u*Math.cos(x),ca.y+Math.sin(x),ca.z-d*Math.cos(x)),C?1.36:1.08,{ease:20,deep:.4,focus:_}),e.lamp(h+(u*.1+d*.05*Y)*E,.045*E,g+(d*.1-u*.05*Y)*E,ea,.02*E*E);return}if(y<$){let r=G+Y*(C?-.18:-.2),[u,m]=[Math.sin(r),Math.cos(r)],h=X?R(y,w+.02,w+.18):0,[b,x]=X?[z+L*A.head,B+et*A.head]:Z?[N,U]:[z,B],S=k(1,E,.6),T=(C?X?k(.46,.235,h):Z?.33:.36:X?k(.25,.19,h):.24)*S,O=b*u+x*m,ee=Math.sqrt(Math.max(0,O*O+M*M-b*b-x*x))-O,te=C&&(E===1||ee-.022>.76*T),P=te?Math.min(T*.95+.02,ee-.022):T*(C?1.1:1.5),re=Math.min(.62,Math.atan(T/2/P)),J=(X?C?k(.12,.064,h):k(.085,.062,h):C?.09:.08)*S*(2*P*Math.tan(re)/T)**.7;ca.set(b+u*P,te?k(.045,.036,h)*S:function(e,t,n,r){let i=.05;if(e>t-.03)for(;i<.3&&Math.atan2(i-.057,Math.max(.01,e-t-.02))<Math.atan2(i-n,e)+r-.02;)i+=.004;return i}(P,ee,J,re),x+m*P),l.yaw=r,l.gaze.copy(ca);let ae=(Z?function(t,r,o,s,c){let{you:l,t:u}=t,d=R(o,s-.09,s),f=[s+.2,s+.36],m=Math.max(...f.map(e=>ne(o,e-.14,e)),0),h=.036*(R(o,f[0]-.14,f[0])-2*R(o,f[1]-.14,f[1]))*r.side,g=k(k(.2,.12,R(u,aa,s-.09)),-.002,d)+.02*m,[_,y]=[r.px+r.yk*h,r.pz-r.ys*h];n.put({x:_,y:g,z:y,yaw:r.yaw+h*3,size:r.big,open:.3+.7*(1-m),curl:.35*m,tilt:.12*(1-d)-.16*m,arm:[-r.ys*.35,1,-r.yk*.35]}),i.put(_,g,y,r.yaw,r.big);let b=ie(u,aa,s-.05),x=R(o,s+.16,s+.24);l.x=k(r.ox,r.ex,b),l.z=k(r.oz,r.ez,b),l.tempo=5,b<.8?(l.pose=j.leap,l.tempo=9,l.lift=.016*ne(b,0,.8)):(l.pose=x>.3?j.rear:function(e){let{asset:t}=e.actor.model,n=no.get(t);if(!n){let[r,i,o]=t.header.landmarks.eye.c;no.set(t,n=a({py:-.6,pz:-.3,p0:-.76,p1:.3,p2:.26,p3:.24,p4:.42,short:.2,handDown:0,toMouth:1,...to(e)?{mx:r+.42,my:i-.75,mz:o+.3}:{mx:r+.18,my:i+.68,mz:o+.35},curl:.1,hp:.2,fz:1.2,spread:.4,earBack:1,earFold:.3,breathRate:5,breath:1.3}))}return n}(l),x<.3&&!to(l)&&l.gaze.set(l.x+Math.sin(c)*.075,0,l.z+Math.cos(c)*.075),l.wink=to(l)?[0,0]:t.side>0?[1-x,1-R(o,s+.26,s+.32)]:[1-R(o,s+.26,s+.32),1-x],l.anim.signal.shiver=1-x,l.anim.overlay.cock=.25*x*t.side,l.puff=.5*(1-x),o>s+.3&&l.gaze.set(r.px,.05,r.pz)),t.once(`squish`,u>=s-.01,()=>{e.sound(`paw-pat`,1),e.sound(`boom`,ia[t.level-1]),e.sound(`squeak`,.8),v(t,r,.8,c),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of f.entries())t.once(`pat${n}`,o>i,()=>{e.sound(`paw-pat`,.8),v(t,r,.3,c)});return d-.3*m}:X?function(t,r,a,o,s){let{you:c,t:l}=t,u=ra[t.level-1]===1?[o+.27]:[o+.2,o+.35],f=Math.max(0,...u.map(e=>ne(a,e-.14,e+.01))),m=R(a,o-.06,o),h=F(c),y=k(g(l,.094*h,.066*h,o-.05),-.002,m)+.015*f;if(m<.6)_(c,l);else{let e=k(1,.12,R(a,o+.07,o+.13));c.pose=la,c.tempo=14,c.wink=[Math.max(e,f*.9),Math.max(e,f*.9)],c.anim.signal.cheeks=.8-.4*f,c.anim.talk=a<o+.12?.9:.15,c.hands(1,ua),d(c,.42*m*(1-.35*f))}n.put({x:r.px,y,z:r.pz,yaw:r.yaw,tilt:.1*(1-m),roll:.01*Math.sin(l*61)*(1-m),size:r.big,open:k(.2,1,m)*(1-.8*f),curl:.12*(1-m)+.2*f,arm:[-r.ys*.3,1,-r.yk*.3]}),n.over(c.x,c.z,.05*c.size,m*.02*h),i.put(r.px,y,r.pz,r.yaw,r.big),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-squish`,1),e.sound(`boom`,ia[t.level-1]),e.sound(`squeak`,.8),v(t,r,1,s),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of u.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`squeak`,.4),e.sound(`paw-pat`,.5),v(t,r,.3,s)});return m-.35*f}:function(t,r,a,o,s){let{you:c,t:l}=t,u=F(c),d=R(a,o+.17,o+.26),f=[o+.3,o+.42],m=Math.max(...f.map(e=>ne(a,e-.12,e)),0),h=R(a,o-.05,o),y=k(g(l,.108*u,.1*u,o-.05),.09*u,h)+.02*m*u-.008*d*(1-m);_(c,l),c.lift=-.007*h*c.size,d>.3&&(c.anim.signal.shiver=0,c.hands(1-.6*d,[2.2,3.3,1.8])),c.wink=a<o+.17?[.75,.75]:[.9-.8*m,.9-.8*m],c.anim.overlay.sink=-.25*d*(1-m),n.put({x:r.px,y,z:r.pz,yaw:r.yaw,tilt:.42,curl:-.1,size:r.big,open:k(.4,1,h),roll:.012*Math.sin(l*67)*(1-d),arm:[-r.ys*.6,1,-r.yk*.6]}),i.put(r.px,y*.6,r.pz,r.yaw,r.big),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`squeak`,.6),v(t,r,.7,s),e.press(p(r.px,r.pz,r.yaw,r.big),.42)});for(let[n,r]of f.entries())t.once(`pat${n}`,a>r,()=>e.sound(`paw-pat`,.7));return .75-.3*m})(t,A,D,w,r);f(c,k(.35,1,ae),Y),c.gaze.set(V,.03,H);let oe=C?0:Math.min(.03,.25-Math.hypot(c.x,c.z));oe>0&&(c.x-=K*oe,c.z-=q*oe),C&&o.hide(c),n.flush.value=.12,e.sunlight(r+.6*Y,.5),e.dim(.12);let se=C?0:((c.x-b)*m-(c.z-x)*u)*.32,ce=C&&X?.5*(1-h):0;s(`squash`,ca,sa.set(b+m*se+(V-b)*ce,J,x-u*se+(H-x)*ce),2*re,{ease:9,deep:.12,focus:{x:b,y:.03,z:x}}),e.lamp(b+(u*.07-m*.03*Y)*E,.055*E,x+(m*.07+u*.03*Y)*E,ea,.012*E*E),t.once(`purr`,y>w+.12,()=>e.sound(`paw-purr`,1));return}t.once(`lift`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep()});let nt=u((y-$)/.13);nt<1&&n.put({x:V,y:.13+.5*nt**1.2,z:H,yaw:G,size:I,open:.6,curl:.3*nt,tilt:.2*nt,arm:C?[L*.25,1,et*.25]:[-L*.35,1,-et*.35]}),r.put(V,H,G,I,t.out===`block`?.45:1);let rt=Z?G+Y*(C?-.4:.1):C?tt+.12*Y:G-.25*Y,[it,at]=[Math.sin(rt),Math.cos(rt)];if(X){let[n,r,i]=[$+.05,$+.33,$+.44],a=rt-.3*Y;t.once(`peel`,!0,()=>{l.place(V,H,a,e.arena.ground),l.grow=E});let o=u((y-n)/(r-n)),s=y<i?0:se(y,i,i+.24),c=1-o;l.x=V+at*.02*Math.sin(o*8)*c,l.z=H-it*.02*Math.sin(o*8)*c,l.yaw=a,l.spin=(ee(a,G)+(C?0:oa*Y))*c,l.roll=.55*Math.sin(o*9+.6)*c,l.pitch=.4*Math.sin(o*7)*c,l.lift=(C?.15:.1)*(1-o**1.5)+.007*I*(1-s);let f=.08+.92*J(y,i+.1,i+.14,i+.17,i+.23);l.pose=la,l.tempo=y<i?14:6,l.hands(1,ua),l.legs(1,da),l.wink=y<r?[0,0]:[f,f],y>i?l.gaze.copy(e.camera.position):l.gaze.set(V+Math.sin(a)*.3,.02,H+Math.cos(a)*.3),s<.999&&d(l,1-s),l.lift+=.014*ne(y,i,i+.13),t.once(`flop`,y>r,()=>{e.sound(`paw-pat`,.8),e.kick(26,V,H,0,.16,.16)}),t.once(`boing`,y>i,()=>e.sound(`paw-boing`,1))}else if(Z){let t=R(y,$+.34,$+.46);l.x=N,l.z=U,l.yaw=rt+.75*Y,l.pose=j.rear,l.tempo=4,t<.5?l.gaze.set(V,.03,H):l.gaze.copy(e.camera.position),l.wink=[t*.55,t*.55],l.anim.talk=.5*t,l.anim.overlay.sink=-.3*t}else _(l,y),l.x=V,l.z=H,l.yaw=rt+Y*k(1.5,.25,R(y,$,$+.35)),l.gaze.copy(e.camera.position),l.wink=[1-R(y,$+.28,$+.36),1-R(y,$+.36,$+.44)];let ot=$+.46,st=R(y,$+.02,$+.16),ct=R(y,ot+.08,ot+.16),[lt,ut]=[c.anim.headWorld,c.anim.headForward];sa.set(lt.x+ut.x*.026*c.size,lt.y-.008*c.size,lt.z+ut.z*.026*c.size);let dt=Y>0?`R`:`L`,Q=[.95,.5,1.7],en=ct>.3?[1.7,-.4,-2]:oe(c,sa,dt);c.pose=P.proud,c.tempo=4,dt===`R`?c.hands(Math.max(st,.2),en,Q):c.hands(Math.max(st,.2),Q,en),ct>.3?c.gaze.copy(e.camera.position):y>$+.18?c.gaze.copy(sa):c.gaze.set(V,.01,H),c.wink=[0,0],c.puff=.6*R(y,ot,ot+.04),c.lift=.018*ne(y,ot,ot+.12),t.once(`oh`,y>ot,()=>e.sound(`gasp`,.8)),e.sunlight(tt+2.1*Y,.55);let tn=Z&&C?.5:1,nn=[[-.115,.02],[.115,.02],[0,.125],[0,-.075]].map(([e,t])=>[V+(e*et+t*L)*I*tn,0,H+(t*et-e*L)*I*tn,.012]),rn=X?[]:[[l.x,.045*l.size,l.z,.045*l.size]];e.frame(`print`,[...nn,...rn,[c.shown.x,.118*F(c),c.shown.z,.012],[c.shown.x,.05*T,c.shown.z,(re(c)?.068:.034)*T]],{az:rt,el:C?Z?.62:.86:.8,fov:C?58:34,pad:C?.03:.05,up:C?Z?-.12:-.08:0,ease:7,deep:.3}),e.lamp(l.x+it*.13,.12,l.z+at*.13,ea,.018)},after(e,t){m();let{px:n,pz:i,yaw:a,big:o}=h(e),s=1-R(t,.05,.9);return r.put(n,i,a,o,s*(e.out===`block`?.45:1)),s>.02},rest:m}}export{uo as default};