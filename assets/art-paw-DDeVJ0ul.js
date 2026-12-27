import{Ai as a,Al as o,Ca as _,Ei as T,El as i,En as e,Gr as t,Ki as s,Ma as c,Ml as l,Nr as u,Oi as d,Ri as f,Rr as p,Sa as m,Ti as h,Tl as g,Ui as n,Wi as v,Zr as y,ba as b,dn as x,hs as S,jl as C,kl as w,ln as r,na as E,or as N,un as O,va as ee,vn as k,zr as A}from"./index-BcyblMQn.js";import{p as te,y as j}from"./duel-C2nm8uWr.js";import{t as M}from"./sim-BZ4k7KZ1.js";import{D,I,J as F,K as ne,L,P,Q as re,T as ie,V as ae,W,Y as oe,Z as z,_ as se,d as ce,g as B,o as le,q as ue,v as V,w as H,z as de}from"./arts-D8d53aPv.js";import{n as et,t as tt}from"./room-BYU8wzX0.js";function U(e,t,n,r,i,a,o=0,s=0){let[c,l,u,d]=[Math.sin(o),Math.cos(o),Math.sin(s),Math.cos(s)],f=Math.min(r,i,a);return(o,s,p)=>{let m=o-e,h=s-t,g=p-n,_=(m*l-g*c)/r,v=m*c+g*l,y=(h*d-v*u)/i,b=(v*d+h*u)/a,x=Math.sqrt(_*_+y*y+b*b),S=Math.sqrt(_*_/(r*r)+y*y/(i*i)+b*b/(a*a));return S<1e-6?-f:x*(x-1)/S}}function R(e,t,n,r,i,a,o,s){let[c,l,u]=[i-e,a-t,o-n],d=1/(c*c+l*l+u*u);return(i,a,o)=>{let f=i-e,p=a-t,m=o-n,h=Math.min(1,Math.max(0,(f*c+p*l+m*u)*d)),g=f-c*h,_=p-l*h,v=m-u*h;return Math.sqrt(g*g+_*_+v*v)-(r+(s-r)*h)}}var G=(e,t,n)=>{let r=Math.max(0,n-Math.abs(e-t))/n;return Math.min(e,t)-r*r*n*.25},K=[[-.0865,.036,-.4,.97],[-.0345,.0865,-.11,1.03],[.0355,.088,.1,1.04],[.0875,.034,.38,.96]],nt=K.map(([e,t,n])=>[e*.76-Math.sin(n)*.012,.05,t-Math.cos(n)*.045]),q=[0,.088,-.045],J=(()=>{let[e,t]=[.86,-.3],n=Math.hypot(e,t);return[0,e/n,t/n]})(),Y=K.map(([e,t,n,r])=>{let[i,a]=[Math.sin(n),Math.cos(n)],o=U(e+i*.006,.0435,t+a*.004,.0392*r,.0365*r,.0465*r,n,.12),s=R(e-i*.01,.056,t-a*.012,.0365*r,e*.7,.092,t-.056,.042);return(e,t,n)=>G(o(e,t,n),s(e,t,n),.024)}),X=U(0,.062,-.012,.104,.049,.066),rt=U(0,.07,.012,.105,.046,.07,0,-.42),it=R(0,.09,-.022,.081,0,.19,-.066,.079),at=R(0,.19,-.066,.079,0,.98,-.34,.112),ot=K.map(([e,t,n,r])=>U(e,.0185,t,.0232*r,.0185,.0312*r,n,.03)),Z=[U(0,.021,-.002,.0475,.021,.0345),U(-.0385,.0215,-.0335,.0258,.0205,.0262,.32),U(0,.0215,-.0395,.0272,.0213,.0272),U(.0385,.0215,-.0335,.0258,.0205,.0262,-.32)],st=U(0,.142,-.1235,.0145,.0185,.0135,0,.36),ct=(e,t,n)=>{let r=Y[0](e,t,n);for(let i=1;i<4;i++)r=G(r,Y[i](e,t,n),.005);return-G(-G(-G(-G(G(X(e,t,n),rt(e,t,n),.03),Math.min(it(e,t,n),at(e,t,n)),.045),t-.0175,.016),r,.022),lt(e,t,n)-.0012,.006)},lt=(e,t,n)=>{let r=G(G(Z[1](e,t,n),Z[3](e,t,n),.004),Z[2](e,t,n),.007);return G(Z[0](e,t,n),r,.012)},ut=(e,t,n)=>{let r=9;for(let i of ot)r=Math.min(r,i(e,t,n));return r},Q=(e,t,n)=>Math.min(lt(e,t,n),st(e,t,n),ut(e,t,n)),dt=(e,t,n,r,i,a=.0012)=>{let o=e(t+a,n,r)-e(t-a,n,r),s=e(t,n+a,r)-e(t,n-a,r),c=e(t,n,r+a)-e(t,n,r-a),l=1/Math.max(1e-9,Math.hypot(o,s,c));i[0]=o*l,i[1]=s*l,i[2]=c*l};function*en(e,t,n,r,i=e=>e){let[a,o,s]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),c=new Float32Array(a*o*s),l=r*4*.95,u=Float32Array.from({length:o},(e,n)=>i(t[1]+n*r));for(let n=0;n<o;n+=4){for(let i=0;i<s;i+=4)for(let d=0;d<a;d+=4){let[f,p,m]=[Math.min(a,d+4),Math.min(o,n+4),Math.min(s,i+4)],h=(u[p-1]-u[n])/2,g=e(t[0]+(d+1.5)*r,u[n]+h,t[2]+(i+1.5)*r),_=Math.abs(g)<l+h;for(let s=i;s<m;s++)for(let i=n;i<p;i++)for(let n=d;n<f;n++)c[(s*o+i)*a+n]=_?e(t[0]+n*r,u[i],t[2]+s*r):g}yield}let d=new Int32Array(a*o*s).fill(-1),f=[],p=[],m=(e,t,n)=>(n*o+t)*a+e,h=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],g=new Float32Array(8);for(let e=0;e<s-1;e++){for(let n=0;n<o-1;n++)for(let o=0;o<a-1;o++){let a=0;for(let t=0;t<8;t++)g[t]=c[m(o+(t&1),n+(t>>1&1),e+(t>>2))],g[t]<0&&(a|=1<<t);if(!a||a===255)continue;let[s,l,u,_]=[0,0,0,0];for(let[e,t]of h){if((a>>e&1)==(a>>t&1))continue;let n=g[e]/(g[e]-g[t]);s+=(e&1)+((t&1)-(e&1))*n,l+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,u+=(e>>2)+((t>>2)-(e>>2))*n,_++}d[m(o,n,e)]=f.length/3,f.push(t[0]+(o+s/_)*r,i(t[1]+(n+l/_)*r),t[2]+(e+u/_)*r);let v=a&1;for(let[t,r,i]of[[1,2,4],[2,4,1],[4,1,2]]){if((a>>t&1)===v||(r===1||i===1?o:1)===0||(r===2||i===2?n:1)===0||(r===4||i===4?e:1)===0)continue;let s=(t,r)=>d[m(o-((t|r)&1),n-((t|r)>>1&1),e-((t|r)>>2))],[c,l,u,f]=[s(0,0),s(r,0),s(r,i),s(i,0)];v?p.push(c,l,u,c,u,f):p.push(c,u,l,c,f,u)}}e%8==7&&(yield)}let _=new Float32Array(f.length),v=[0,0,0];for(let t=0;t<f.length;t+=3)dt(e,f[t],f[t+1],f[t+2],v),_.set(v,t),t%3e3==0&&(yield);return{at:new Float32Array(f),normal:_,index:new Uint32Array(p)}}function tn(e,t,n,r){let i=rn(t,n);r[4]=l(-.012,.075,i);let a=9;for(let r=0;r<4;r++)a=Math.min(a,nn[r]=Y[r](e,t,n));let o=0;for(let e=0;e<4;e++)o+=nn[e]=Math.exp((a-nn[e])/.0065);for(let t=0;t<4;t++){let[i,,a]=nt[t],s=K[t][2];r[t]=nn[t]/o*l(-.012,.032,(e-i)*Math.sin(s)+(n-a)*Math.cos(s))*(1-r[4])}}var nn=[0,0,0,0],rn=(e,t)=>(e-q[1])*J[1]+(t-q[2])*J[2],an=(e,t,n)=>Math.min(ct(e,t,n),Q(e,t,n)),on=(e,t,n,r,a,o,s=1)=>{let c=1;for(let[i,l]of[[.005,.3],[.012,.32],[.026,.3],[.05,.22]]){let u=i*s;c-=l*Math.max(0,u-an(e+r*u,t+a*u,n+o*u))/u}return i(c)};function sn(e,t,[n,r,i],a,s,c,u=[0,0,0]){let[d,f,p]=[-J[0]*a[4],-J[1]*a[4]-.25*(1-a[4]),-J[2]*a[4]+.8*(1-a[4])];for(let e=0;e<4;e++)d+=Math.sin(K[e][2])*a[e]*1.4,p+=Math.cos(K[e][2])*a[e];if(s>0){let n=l(-.02,-.055,t),[r,i]=[e+.03*(o(e*60,t*60,5)-.5),t-.016],a=Math.max(.004,Math.hypot(r,i));d=w(d,w(r/a,-e*5,n),s),f=w(f,0,s),p=w(p,w(i/a,1,n),s)}d+=u[0],f+=u[1],p+=u[2];let m=d*n+f*r+p*i;[d,f,p]=[d-n*m,f-r*m,p-i*m];let h=1/Math.max(1e-6,Math.hypot(d,f,p));c[0]=d*h,c[1]=f*h,c[2]=p*h}var cn=(e,t)=>l(.3,-.4,t)*l(.085,.05,e),ln=[[.72,.6,.5],[.92,.89,.84]],un=[[.62,.48,.36],[.9,.8,.66]],dn=[[.5,.29,.14],[.7,.36,.13]],er=[[.32,.13,.05],[.4,.125,.026]];function tr(e,t,n,r,i,a){let s=rn(t,n),c=Math.atan2(e,(n-q[2])*J[1]-(t-q[1])*J[2]),[u,d]=[Math.sin(c),Math.cos(c)],f=.112+.05*(o(u*1.6+4,d*1.6,1.5)-.5)+.02*(o(u*6,d*6+9,s*30)-.5),p=l(f-.007,f+.009,s),m=s/.062+.55*o(u*1.4,d*1.4+5,s*7)+.16*u,h=Math.abs(m-Math.floor(m)-.5)*2,g=l(.4,.66,h)*l(.26,.46,o(u*2.1+7,d*2.1,s*15));for(let e=0;e<3;e++){let t=w(ln[i][e],un[i][e],r);a[e]=w(t,w(dn[i][e],er[i][e],g),p)}}var nr=512;function rr(e){let[t,n]=[1/0,-1/0];for(let r of e)[t,n]=[Math.min(t,r),Math.max(n,r)];let r=e=>Math.floor((e-t)/(n-t)*4095),i=new Uint32Array(4097);for(let t of e)i[r(t)+1]++;for(let e=0;e<4096;e++)i[e+1]+=i[e];let a=new Uint32Array(e.length);for(let t=0;t<e.length;t++)a[i[r(e[t])]++]=t;return a}function*ir(e,t,n){let r=yield*en(ct,[-.15,-.004,-.46],[.15,.405,.16],e,e=>e<.15?e:.15+(e-.15)*3.2),a=yield*en((e,t,n)=>Math.max(Q(e,t,n),t-.165),[-.125,-.004,-.146],[.125,.168,.13],e*.62),[s,c]=[r.at.length/3,a.at.length/3],u=new Float32Array((s+c)*3),d=new Float32Array((s+c)*3);u.set(r.at),u.set(a.at,s*3),d.set(r.normal),d.set(a.normal,s*3);let f=new Uint8Array((s+c)*4),m=new Uint8Array((s+c)*4),h=new Uint8Array((s+c)*4),g=new Int8Array((s+c)*4),_=[0,0,0],v=[0,0,0,0,0],y=[0,0,0],b=new Uint8Array(s+c);for(let e=0;e<s+c;e++){let[t,n,r]=[u[e*3],u[e*3+1],u[e*3+2]],[i,a,o]=[d[e*3],d[e*3+1],d[e*3+2]],c=e>=s;tn(t,n,r,v);let p=c?ct(t,n,r):Q(t,n,r);b[e]=+(p<-.005);for(let t=0;t<4;t++)f[e*4+t]=Math.round(v[t]*255);m[e*4]=c?255:0,m[e*4+1]=Math.round(v[4]*255),m[e*4+2]=Math.round(on(t,n,r,i,a,o)*255),m[e*4+3]=Math.round((c?l(-.001,.0085,p):l(.014,.001,p))*255),tr(t,n,r,c?0:ar(t,n,r,a),0,y);for(let t=0;t<3;t++)h[e*4+t]=Math.round(Math.sqrt(y[t])*255);sn(t,r,[i,a,o],v,cn(n,a),_);for(let t=0;t<3;t++)g[e*4+t]=Math.round(_[t]*127);e%1500==0&&(yield)}let x=[];for(let[e,t]of[[r.index,0],[a.index,s]])for(let n=0;n<e.length;n+=3){let[r,i,a]=[e[n]+t,e[n+1]+t,e[n+2]+t];b[r]&&b[i]&&b[a]||x.push(r,i,a)}let S=new A;S.setAttribute(`position`,new p(u,3)),S.setAttribute(`normal`,new p(d,3)),S.setAttribute(`aToes`,new p(f,4,!0)),S.setAttribute(`aOwn`,new p(m,4,!0)),S.setAttribute(`aInk`,new p(h,4,!0)),S.setAttribute(`aNap`,new p(g,4,!0)),S.setIndex(x);let T=C(41),E=new Float64Array(r.index.length/3),N=0;for(let e=0;e<E.length;e++){let[t,n,i]=[r.index[e*3]*3,r.index[e*3+1]*3,r.index[e*3+2]*3],[a,o,s]=[r.at[n]-r.at[t],r.at[n+1]-r.at[t+1],r.at[n+2]-r.at[t+2]],[c,u,d]=[r.at[i]-r.at[t],r.at[i+1]-r.at[t+1],r.at[i+2]-r.at[t+2]],f=Math.hypot(o*d-s*u,s*c-a*d,a*u-o*c),p=rn(r.at[t+1],r.at[t+2]),m=Q((r.at[t]+r.at[n]+r.at[i])/3,(r.at[t+1]+r.at[n+1]+r.at[i+1])/3,(r.at[t+2]+r.at[n+2]+r.at[i+2])/3);N+=f*w(1,.2,l(.06,.4,p))*(m<0?0:1),E[e]=N}let O=new Uint32Array(nr*3*Math.ceil(t/nr)*4),ee=new Float32Array(O.buffer),k=new Uint8Array(O.buffer),te=new Int8Array(O.buffer),[j,M]=[new Float32Array(t),new Float32Array(t)],D=(e,t)=>te[e]=Math.round(i(t,-1,1)*127),I=(e,t)=>k[e]=Math.round(i(t)*255),F=0;for(let e=0;e<t;e++){let a=(e+T.next())/t*N;for(;F<E.length-1&&E[F]<a;)F++;let[s,c,u]=[r.index[F*3]*3,r.index[F*3+1]*3,r.index[F*3+2]*3],[d,f]=[T.next(),T.next()];d+f>1&&([d,f]=[1-d,1-f]);let p=(e,t)=>e[s+t]*(1-d-f)+e[c+t]*d+e[u+t]*f,[m,h,g]=[p(r.at,0),p(r.at,1),p(r.at,2)];for(let e=0;e<6&&Q(m,h,g)<4e-4;e++)[d,f]=[T.next(),T.next()],d+f>1&&([d,f]=[1-d,1-f]),[m,h,g]=[p(r.at,0),p(r.at,1),p(r.at,2)];let[b,x,S]=[p(r.normal,0),p(r.normal,1),p(r.normal,2)],C=1/Math.hypot(b,x,S);[b,x,S]=[b*C,x*C,S*C],tn(m,h,g,v);let[O,k,A,te]=[T.next(),T.next(),T.next(),T.next()],ne=rn(h,g),L=l(.08,.45,ne),P=cn(h,x),re=on(m,h,g,b,x,S,1.6),ie=Q(m,h,g),ae=l(.012,.001,ie)*l(.09,.05,h),W=ar(m,h,g,x),[oe,z,se]=[o(m*42,h*42,g*42+3)-.5,o(m*42+9,h*42,g*42)-.5,o(m*42,h*42+7,g*42)-.5],ce=.2+1.1*W+.3*P,B=.24+.18*Math.max(P,W);sn(m,g,[b,x,S],v,P,_,[oe*ce+(O-.5)*B,z*ce+(k-.5)*B,se*ce+(A-.5)*B]);let[le,ue,V]=_,H=w(w(w(.025,.0185,P),.0235,W),.0125,ae*(1-W))*w(1,1.5,L)*w(.72,1.22,te);H*=w(1,w(.5,1,l(.2,.65,re)),1-P);let de=i(w(w(.1,.42,P),.7,W)+(k-.5)*.18),et=H;if(ie<.035&&A>.12){let e=w(1.25,.5,de),[t,n]=[Math.cos(e),Math.sin(e)];for(let e=0;e<4&&Q(m+(b*t+le*n)*H,h+(x*t+ue*n)*H,g+(S*t+V*n)*H)<.0012;e++)H*=.72}let tt=w(.0011,.0024,L)*w(.75,1.3,A)*n*w(.4,1,H/et),U=w(.0078,.015,L),[R,G,K]=[Math.floor(m/U),Math.floor(h/U),Math.floor(g/U)],nt=e=>o(R*7.31+e*3.1,G*5.77+e,K*9.13-e),q=[(R+nt(1))*U-m,(G+nt(2))*U-h,(K+nt(3))*U-g];j[e]=h,M[e]=-g;let J=e*12;ee.set([m,h,g,H],J);let Y=J*4+16;D(Y,b),D(Y+1,x),D(Y+2,S),D(Y+3,T.next()*2-1),D(Y+4,le),D(Y+5,ue),D(Y+6,V),D(Y+7,de);for(let e=0;e<4;e++)I(Y+8+e,v[e]);tr(m,h,g,W,0,y);for(let e=0;e<3;e++)I(Y+12+e,Math.sqrt(y[e]));let X=.62*o(m*105,h*105,g*105)+.38*o(m*260+5,h*260,g*260);I(Y+15,re*w(.62,1,l(.28,.66,X)));for(let e=0;e<3;e++)D(Y+16+e,q[e]/.016);D(Y+19,w(w(.3,.5,P),.75,W)),tr(m+le*H*.6,h+ue*H*.6,g+V*H*.6,W,1,y);let rt=w(.8,1.08,O)*.9;for(let e=0;e<3;e++)I(Y+20+e,Math.sqrt(Math.min(1,y[e]*rt)));I(Y+23,v[4]),I(Y+24,tt/.008),I(Y+25,W),I(Y+26,P),I(Y+27,ae),e%1200==0&&(yield)}return{geometry:S,strands:O,lines:[rr(j),rr(M)]}}var ar=(e,t,n,r)=>l(.25,-.35,r)*l(.05,.03,t)*l(-.03,.02,n)*l(.108,.082,n)*l(.075,.045,Math.abs(e))*l(.0015,.008,Q(e,t,n)),or=`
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
${e}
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
`,[cr,lr,ur,dr,ei]=[new n,new n,new m,new m,new m],[ti,ni,ri]=[new m(1,0,0),new m(0,1,0),new m(0,0,1)],[ii,ai]=[new h,new h],oi=new m(...J),si=class e{skin;fur;bones=Array.from({length:6},()=>new h().makeTranslation(0,-9,0));u={uPaw:{value:this.bones},uFloor:{value:new _(0,.0022,.55,0)},uLump:{value:new _(0,0,.05,0)}};flush={value:0};kit;constructor(e,t,{geometry:n,strands:r,lines:i}){this.kit=e;let o=e.keep(new a({roughness:.9}));o.userData.paw=this.u,o.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u,{uFlush:this.flush}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
          attribute vec4 aToes, aOwn, aInk, aNap; varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed;
          ${or}`).replace(`#include <beginnormal_vertex>`,`
          mat4 paw = pawSkin(aToes, aOwn.y);
          vec3 objectNormal = normalize(mat3(paw)*normal);
          float pressed; vec3 placed = pawPress((paw*vec4(position, 1.)).xyz, objectNormal, pressed);
          objectNormal = normalize(mix(objectNormal, vec3(0., -1., 0.), pressed*.8*step(objectNormal.y, 0.)));
          vRest = position; vOwn = aOwn; vInk = aInk.rgb*aInk.rgb; vNap = aNap.xyz; vPressed = pressed;`).replace(`#include <begin_vertex>`,`vec3 transformed = placed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed; uniform float uFlush; uniform vec4 uFloor;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${N}`).replace(`#include <color_fragment>`,`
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
          reflectedLight.indirectDiffuse += blood*uFlush*(.35 + .65*pow(1. - abs(dot(normal, geometryViewDir)), 2.));`)},o.customProgramCacheKey=()=>`duel-paw`,this.skin=e.add(new T(e.keep(n),o)),this.skin.frustumCulled=!1,this.skin.castShadow=this.skin.receiveShadow=!0;let c=e.keep(new d({depthPacking:v}));c.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aToes, aOwn;
${or}`).replace(`#include <begin_vertex>`,`mat4 paw = pawSkin(aToes, aOwn.y); float pressed; vec3 transformed = pawPress((paw*vec4(position, 1.)).xyz, normalize(mat3(paw)*normal), pressed);`)},c.customProgramCacheKey=()=>`duel-paw-shade`,this.skin.customDepthMaterial=c;let l=e.keep(new y(r,nr*3,r.length/4/(nr*3),s,b));l.internalFormat=`RGBA32UI`,l.needsUpdate=!0;let f=e.low?2:3,h=t.actor.model.hair,g=e.keep(new E({vertexShader:sr,fragmentShader:h.meshes[0].material.fragmentShader,lights:!0,side:2,alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...ee.clone(u.lights),...this.u,uStrand:{value:l},uKnots:{value:new m(f*2+1,1/(f*2+1),1/f)},uHeight:{value:900},uSway:{value:new m},uSH:{value:e.arena.ambient.c},uPool:{value:x},uCover:{value:O},uSpark:{value:k.at},uSparkLit:{value:k.color},uGlint:{value:new _(.05,110,.9,7)}}}));this.fur=e.add(new T(e.keep(function(e,t){let n=t*2+1,r=new Uint32Array(e.length*e[0].length*(t*2-1)*3),i=0;for(let a of e)for(let e of a)for(let a=0,o=e*n;a<t;a++,o+=2)r[i++]=o,r[i++]=o+1,a<t-1&&(r[i++]=o+3,r[i++]=o,r[i++]=o+3),r[i++]=o+2;let a=new A;return a.setIndex(new p(r,1)),a}(i,f)),g)),this.fur.frustumCulled=!1,this.fur.renderOrder=-19,this.skin.renderOrder=-18,this.fur.receiveShadow=!0}static async make(t,n){let{low:r,rich:i}=t;return new e(t,n,await c(r?ir(.0075,9e3,2.6):i<1?ir(.0055,3e4,1.4):ir(.0048,56e3,1)))}put(e){let{bones:t}=this;this.skin.visible=this.fur.visible=!0,this.shown(!0),this.fur.material.uniforms.uHeight.value=this.kit.stage.inner.y,li(e,cr);let n=t[4].compose(dr.set(e.x,e.y,e.z),cr,ur.setScalar(e.size)),[r,i]=[e.open??0,e.curl??0];for(let e=0;e<4;e++){let a=K[e][2];lr.setFromAxisAngle(ni,a*.62*r).multiply(ci.setFromAxisAngle(ei.set(Math.cos(a),0,-Math.sin(a)),i)),ui(n,nt[e],lr,t[e])}e.arm?(dr.set(...e.arm).normalize().applyQuaternion(li(e,cr).invert()),lr.setFromUnitVectors(oi,dr)):lr.identity(),ui(n,q,lr,t[5]),dr.copy(this.kit.arena.camera.position).applyMatrix4(ii.copy(n).invert());let a=this.fur.geometry.index.count/2;this.fur.geometry.setDrawRange(dr.z>-dr.y?a:0,a)}shown(e){let t=this.skin.material;t.colorWrite=t.depthWrite=e}ghost(){this.fur.visible=!1,this.shown(!1)}over(e,t,n,r){this.u.uLump.value.set(e,t,n,r)}sway(e,t,n){this.fur.material.uniforms.uSway.value.set(e,t,n)}at(e,t,n,r,i=4){return r.set(e,t,n).applyMatrix4(this.bones[i])}hide(){this.skin.visible=this.fur.visible=!1,this.u.uLump.value.w=0,this.flush.value=0,this.sway(0,0,0)}},ci=new n,li=(e,t)=>t.setFromAxisAngle(ni,e.yaw).multiply(lr.setFromAxisAngle(ti,-(e.tilt??0))).multiply(lr.setFromAxisAngle(ri,e.roll??0)).multiply(lr.setFromAxisAngle(ni,e.spin??0));function ui(e,[t,n,r],i,a){ii.makeTranslation(t,n,r).multiply(ai.makeRotationFromQuaternion(i)).multiply(ai.makeTranslation(-t,-n,-r)),a.multiplyMatrices(e,ii)}var di=new t(`#ffd9a8`),ea=new t(`#cdb799`),ta=[.95,1.06,1.18],na=[1,2,2],ra=[.5,.75,1],[ia,$]=[1.84,2.54],aa=Math.PI*2,[oa,sa]=[new m,new m],ca=S({py:-1.12,p0:-.04,p1:.08,p2:.04,p3:.1,p4:0,flat:1,spread:.62,tuck:-.9,fz:-.6,earBack:.5,earFold:.25,lid:.5,jaw:.16,breathRate:1.4,breath:1.2}),[la,ua]=[[2.5,-.9,2.6],[2.2,.2,-1.2]],da=S({py:-.45,pz:-.05,p0:-.86,p1:.16,p2:.2,p3:.12,p4:.2,short:.14,handDown:0,hx:1.4,hy:1.6,hz:3,curl:0,hp:-.6,fz:1,spread:.4,earBack:.85,breathRate:4,breath:1.4}),eo=e=>e.actor.species.id===`dwarf-hamster`,to=new WeakMap,no=.0105,ro=M-.018,[io,ao]=[-.172,-.132];function*oo(e){let[t,n]=[Math.round(.344/e)+1,Math.round(.312/e)+1],[r,a,s]=[new Float32Array(t*n),new Float32Array(t*n).fill(1),new Uint8Array(t*n)],c=new Float32Array(t*n*3),u=new Float32Array(t*n*3);for(let d=0;d<n;d++){for(let n=0;n<t;n++){let[f,p,m]=[io+n*e,ao+d*e,d*t+n],h=.8+.42*o(f*70,p*70,3),g=Q(f,no,p);if(s[m]=+(g<.05),u[m*3+2]=l(.042,.02,g),g>0)r[m]=no*(1+g/.006*.34*Math.exp(1-g/.006))*l(.052,.012,g)*h;else{let e=0;for(let t=0;t<9;t++){let t=Q(f,e,p);if(t<1e-4)break;e+=t}r[m]=no*i(e/no)**1.25*w(1,h,.5),a[m]=1-.55*Math.exp(g/.007)}c.set([f,r[m],p],m*3)}d%6==5&&(yield)}let d=[];for(let i=0;i<n;i++)for(let a=0;a<t;a++){let o=i*t+a;u[o*3]=(r[i*t+Math.min(t-1,a+1)]-r[i*t+Math.max(0,a-1)])/(2*e),u[o*3+1]=(r[Math.min(n-1,i+1)*t+a]-r[Math.max(0,i-1)*t+a])/(2*e),i<n-1&&a<t-1&&s[o]+s[o+1]+s[o+t]+s[o+t+1]&&d.push(o,o+t,o+t+1,o,o+t+1,o+1)}let f=new A;return f.setAttribute(`position`,new p(c,3)),f.setAttribute(`normal`,new p(Float32Array.from({length:c.length},(e,t)=>+(t%3==1)),3)),f.setAttribute(`aSlope`,new p(u,3)),f.setAttribute(`aPit`,new p(a,1)),f.setIndex(d),{geometry:f,high:r,nx:t,nz:n,step:e}}var so=class{mesh;mould;rise={value:0};ground;flat;constructor(e,t){this.mould=t,this.ground=e.arena.ground,this.flat=e.arena.ground.height;let n=e.scene.children.find(e=>e.isMesh&&e.geometry.type===`CircleGeometry`)?.material,r=e.keep(n?n.clone():new a({color:`#a89a85`}));r.onBeforeCompile=(e,t)=>{n?.onBeforeCompile(e,t),e.uniforms.uRise=this.rise,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
          reflectedLight.directDiffuse *= mix(1., vHill.z, .35);`)},r.customProgramCacheKey=()=>`duel-paw-print`,this.mesh=e.add(new T(e.keep(t.geometry),r)),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=!e.low,this.mesh.userData.sketch=[.62,.52,.4]}put(e,t,n,r,i){let{mesh:a,ground:o,mould:{high:s,nx:c,nz:u,step:d}}=this;a.visible=i>.02,a.position.set(e,0,t),a.rotation.y=n,a.scale.setScalar(r),this.rise.value=i;let[f,p]=[Math.sin(n)/r,Math.cos(n)/r];o.height=(n=0,a=0)=>{let[o,m]=[n-e,a-t],[h,g]=[(o*p-m*f-io)/d,(o*f+m*p-ao)/d],[_,v]=[Math.floor(h),Math.floor(g)];if(_<0||v<0||_>=c-1||v>=u-1)return 0;let[y,b,x]=[h-_,g-v,v*c+_];return w(w(s[x],s[x+1],y),w(s[x+c],s[x+c+1],y),b)*r*i*(1-l(ro,M,Math.hypot(n,a)))}}hide(){this.mesh.visible=!1,this.ground.height=this.flat}},co=class{mesh;u={uUnder:{value:new _(0,0,0,0)}};constructor(e){this.mesh=e.add(new T(e.keep(new f(.62,.62).rotateX(-Math.PI/2)),e.keep(new E({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:this.u,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform vec4 uUnder; varying vec2 vP;
        float blob(vec2 c, vec2 r){ return smoothstep(1.25, .35, length((vP - c)/(r + uUnder.x*.8))); }
        void main(){
          vec2 toe = vec2(.042, .05);
          float tips = max(max(blob(vec2(-.0865, .04), toe), blob(vec2(-.0345, .088), toe)), max(blob(vec2(.0355, .09), toe), blob(vec2(.0875, .038), toe)));
          float k = 1. - (1. - blob(vec2(0., -.018), vec2(.11, .085)))*(1. - .8*tips);
          gl_FragColor = vec4(mix(vec3(1.), vec3(.1, .075, .06), k*uUnder.y), 1.);
        }`})))),this.mesh.renderOrder=1,this.mesh.userData.skip=!0}put(e,t,n,r,i){this.mesh.visible=!0,this.mesh.position.set(e,.0012,n),this.mesh.rotation.y=r,this.mesh.scale.setScalar(i);let a=Math.max(0,t)/i;this.u.uUnder.value.set(a,.85*Math.exp(-a*9),0,0)}};async function lo(e,t){e.voice(`paw-loom`,.16,()=>{let[e,t]=[B(950),B(275)];return se(1.3,(n,r)=>(e(V())-t(V()))*Math.sin(Math.PI*Math.min(1,r*1.05))**1.5)}),e.voice(`paw-press`,.16,()=>{let[e,t,n]=[B(440),B(1150),B(170)];return se(.92,(r,i)=>{let a=V(),o=.8+.2*Math.sin(aa*7*r);return(e(a)*1.5*o+t(a)*.5*i-n(a)*1.5)*(.12+.88*i**1.7)*Math.min(1,r/.05,(1-i)*16)})}),e.voice(`paw-squish`,.144,H(.5,[`pad`,0,1,.77],[`pat`,14,.62,.91],[`air`,44,.35,.9])),e.voice(`paw-purr`,.078,ie(1.5,[`mat`])),e.voice(`paw-pat`,.117,H(.26,[`pad`,0,.92,1.02],[`flap`,7,.66],[`sand`,24,.27,.8])),e.voice(`paw-boing`,.099,H(.34,[`cork`,0,.51,.83],[`pat`,8,.74,.88],[`flap`,112,.42,1.15]));let n=await si.make(e,t),r=new so(e,await c(oo(e.low?.0045:e.rich<1?.003:.0023))),a=new co(e),o=new te;function s(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}let l=(t,n,r,i,a,o,s,c,l,u=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:l*(.75+Math.random()*.5),size:s,grow:u,color:ea,power:.4,opacity:c,drag:2.4,spin:.8-Math.random()*1.6}),u=new Map;function d(e,t){let n=e.actor.model.group.scale,r=u.get(e)??n.x;u.set(e,r),n.set(r*(1+.3*t),r*(1-.7*t),r*(1+.14*t))}function f(e,t,n){e.pose=D.proud,e.tempo=4;let r=[w(1.9,1.1,t),w(3.3,-.4,t),w(1.9,5,t)],i=[.95,.5,1.7];n>0?e.hands(1,r,i):e.hands(1,i,r)}function p(e,t,n,r){let[i,a]=[Math.sin(n),Math.cos(n)],o=(o,s,c,l,u)=>({x:e+(o*a+s*i)*r,z:t+(s*a-o*i)*r,r:c*r,thin:l,angle:n+u});return[...K.map(([e,t,n,r])=>o(e,t,.027*r,.76,n)),o(0,-.002,.042,.72,Math.PI/2),o(-.0385,-.0335,.0225,.98,.32),o(0,-.0395,.0235,1,0),o(.0385,-.0335,.0225,.98,-.32)]}let m=()=>{o.back(),function(){for(let[e,t]of u)e.actor.model.group.scale.setScalar(t);u.clear()}(),n.hide(),a.mesh.visible=!1,r.hide()};function h(e){let{you:t,view:n,tall:r}=e,[a,o]=e.to[e.i],[s,c]=e.to[e.j],l=Math.atan2(s-a,c-o),[u,d]=[e.out===`hit`,e.out===`dodge`],f=ta[e.level-1]*i(1+(W(t)-1)*.4,.92,1.5),p=d?.2*f:u?.04*f:0,m=d?1.05:r?Math.PI:1.45,h=M-.105*f,g=(d?[0,.2,-.2,.4,-.4,.65,.9,1.2]:[0]).flatMap(e=>[n,-n].map(t=>{let i=l+t*(m+e),[a,o]=[Math.sin(i),Math.cos(i)],[u,f]=[s-a*p,c-o*p],g=s*a+c*o;return{side:t,yaw:i,ys:a,yk:o,px:u,pz:f,score:Math.min(d&&!r?0:.33,Math.sqrt(Math.max(0,g*g+(M-.02)**2-s*s-c*c))-g)-1.5*Math.max(0,Math.hypot(u,f)-h)-.07*Math.abs(e)+(t===n?.02:0)}})).reduce((e,t)=>t.score>e.score?t:e),_=Math.hypot(g.px,g.pz);_>h&&(g.px*=h/_,g.pz*=h/_);let v=.046*t.size*(L(t)?1.35:1),y=u?.152*f-v+.028*(t.grow-1):.035*f;return{...g,ex:s,ez:c,ox:g.px+g.ys*y,oz:g.pz+g.yk*y,way:l,ws:Math.sin(l),wk:Math.cos(l),big:f,head:v}}let _=(e,t,n,r)=>w(w(.2,t,z(e,ia,ia+.11)),n,z(e,ia+.11,r));function v(e,t){e.pose=da,e.tempo=5,e.hands(1,[2.2,3.3,1.8]),e.wink=[.3,.3],e.anim.talk=.7,e.anim.nuzzle.z=.05*Math.sin(t*47),e.anim.signal.shiver=.6}function y(t,n,r,i){e.shake(.55*r),e.jolt((.28+.14*t.level)*r),e.arena.excite=Math.max(e.arena.excite,.8*r),r>.6&&e.ring(n.px,n.pz,di,{speed:.9,far:.5,power:.35,wide:.05,push:.9}),function(t,n,r,i,a){for(let a=0;a<9;a++){let o=a/9*aa;e.kick(Math.round(6+30*i),t+Math.sin(o)*.1*r,n+Math.cos(o)*.1*r,o,.3+.35*i,.24+.22*i,.9)}for(let o=0;o<18*i*e.rich+3;o++){let e=a+.95+o*2.4%(aa-1.9),s=.115*r;l(t+Math.sin(e)*s,.005,n+Math.cos(e)*s,Math.sin(e)*(.24+.3*i),.04,Math.cos(e)*(.24+.3*i),.008,.26,.6)}}(n.px,n.pz,n.big,r*(.8+.2*t.level),i)}return{linger:2.4,play(t){let{me:c,you:l,t:u,dir:b,view:x,level:C,tall:T}=t,E=t.land[1];m();let[N,O]=[c.grow,l.grow],ee=F([0,1],[E+.01,.12],[E+.09,1])(t),k=ce(t,e,{tint:di,glow:.0046,dark:.55,ownOmen:!0,el:.02});if(u<.5){let r=b+x*(T?.55:Math.PI/2),[i,a]=[Math.sin(r),Math.cos(r)],o=w(1,Math.max(N,O),.6),[d,f]=[t.from[t.i],t.from[t.j]],[p,m]=[tt(N,d,f[0],f[1]),tt(O,f,d[0],d[1])],[h,g]=[(p[0]+m[0])/2,(p[1]+m[1])/2];e.sunlight(r);let _=e.arena.key.position,v=.657-.17*(o-1),y=-x*w(.55,0,z(u,.02,.4))*o,[S,E]=[0,1].map(e=>(p[e]*N+m[e]*O)/(N+O)),ee=!0;t.once(`turn`,!0,()=>ee=!1),ee&&(n.put({x:S+_.x*v+i*.02+a*y,y:_.y*v,z:E+_.z*v+a*.02-i*y,yaw:r+y*1.2,size:(T?1.04:1.35)*(.87+.07*C)*o,open:.7,arm:[_.x,_.y,_.z]}),n.ghost());let k=z(u,.1,.2);for(let t of[c,l])t.pose=k>.1?j.rear:j.ready,t.tempo=3.4,t.gaze.copy(e.camera.position),t.anim.nuzzle.x=-.2*k,t.puff=.2*k,t.anim.signal.sniff=0;let A=.66*o;s(`omen`,{x:h+i*Math.cos(1.12)*A,y:.03+Math.sin(1.12)*A,z:g+a*Math.cos(1.12)*A},{x:h,y:.03,z:g},T?.78:.5,{ease:5,deep:.3}),t.once(`loom`,!0,()=>e.sound(`paw-loom`,1));return}if(k<1){e.sunlight(c.shown.yaw+.5*x),f(c,0,x),c.gaze.copy(e.camera.position),l.pose=j.rear,l.gaze.set(l.shown.x,.4,l.shown.z),T&&(P(t,.1),o.hide(l));return}ae(t,`me`,1),ae(t,`you`,1);let A=h(t),{ex:te,ez:ie,ox:W,oz:se,px:B,pz:V,ys:H,yk:U,yaw:R,way:G,ws:K,wk:nt,big:q,side:J}=A,[Y,X]=[t.out===`hit`,t.out===`dodge`];if(l.x=W,l.z=se,t.once(`pin`,!0,()=>l.aside(0,0,!0)),l.pinned=!0,u<E&&e.hush(),t.once(`press`,!0,()=>e.sound(`paw-press`,1)),u<ia){let r=(u-le)/(ia-le),i=r*r*(3-2*r),a=R+.3*J,[d,p]=[Math.sin(a),Math.cos(a)],m=(T?.17:.19)*O,h=O>1?Math.max(0,m-et(W,se,a)):0,[g,_]=[W-d*h,se-p*h];l.x=g,l.z=_,f(c,.3,J),o.hide(c),l.yaw=a-J;let v=l.anim.headWorld;l.pose=r>.55?da:j.rear,l.tempo=3,l.gaze.set(v.x+Math.sin(l.yaw)*.08,v.y+.3,v.z+Math.cos(l.yaw)*.08),l.anim.nuzzle.x=-.25,l.anim.talk=.7*z(r,.25,.45),l.anim.signal.shiver=z(r,.4,.8),l.wink=[0,0],r>.55&&l.hands(z(r,.6,.85),[2.2,3.3,1.8]),t.once(`eep`,r>.4,()=>e.sound(`squeak`,.7));let y=(T?w(.42,.14,i):w(.3,.135,i))+.108*(O-1),b=(T?w(.02,.03,i):w(-.05,0,i))*O;n.put({x:g+d*b,y,z:_+p*b,yaw:a,tilt:T?w(.75,.35,i):w(.95,.5,i),roll:.12*J*(1-i),size:q,open:w(.1,1,z(r,.1,.75)),curl:w(.15,-.12,z(r,.1,.7)),arm:[-d*.5,1,-p*.5]}),n.sway(0,.25,0),n.flush.value=.3,e.sunlight(a+.7*J,1),e.dim(.35),sa.set(g+d*m,.016*O,_+p*m);let x=T?.62:.46;s(`sky`,sa,oa.set(sa.x-d*Math.cos(x),sa.y+Math.sin(x),sa.z-p*Math.cos(x)),T?1.36:1.08,{ease:20,deep:.4,focus:v}),e.lamp(g+(d*.1+p*.05*J)*O,.045*O,_+(p*.1-d*.05*J)*O,di,.02*O*O);return}if(u<$){let r=R+J*(T?-.18:-.2),[i,m]=[Math.sin(r),Math.cos(r)],h=Y?z(u,E+.02,E+.18):0,[g,b]=Y?[W+H*A.head,se+U*A.head]:X?[te,ie]:[W,se],x=w(1,O,.6),C=(T?Y?w(.46,.235,h):X?.33:.36:Y?w(.25,.19,h):.24)*x,N=g*i+b*m,k=Math.sqrt(Math.max(0,N*N+M*M-g*g-b*b))-N,D=T&&(O===1||k-.022>.76*C),F=D?Math.min(C*.95+.02,k-.022):C*(T?1.1:1.5),L=Math.min(.62,Math.atan(C/2/F)),P=(Y?T?w(.12,.064,h):w(.085,.062,h):T?.09:.08)*x*(2*F*Math.tan(L)/C)**.7;sa.set(g+i*F,D?w(.045,.036,h)*x:function(e,t,n,r){let i=.05;if(e>t-.03)for(;i<.3&&Math.atan2(i-.057,Math.max(.01,e-t-.02))<Math.atan2(i-n,e)+r-.02;)i+=.004;return i}(F,k,P,L),b+m*F),l.yaw=r,l.gaze.copy(sa);let re=(X?function(t,r,i,o,s){let{you:c,t:l}=t,u=z(i,o-.09,o),d=[o+.2,o+.36],f=Math.max(...d.map(e=>ne(i,e-.14,e)),0),m=.036*(z(i,d[0]-.14,d[0])-2*z(i,d[1]-.14,d[1]))*r.side,h=w(w(.2,.12,z(l,ia,o-.09)),-.002,u)+.02*f,[g,_]=[r.px+r.yk*m,r.pz-r.ys*m];n.put({x:g,y:h,z:_,yaw:r.yaw+m*3,size:r.big,open:.3+.7*(1-f),curl:.35*f,tilt:.12*(1-u)-.16*f,arm:[-r.ys*.35,1,-r.yk*.35]}),a.put(g,h,_,r.yaw,r.big);let v=ue(l,ia,o-.05),b=z(i,o+.16,o+.24);c.x=w(r.ox,r.ex,v),c.z=w(r.oz,r.ez,v),c.tempo=5,v<.8?(c.pose=j.leap,c.tempo=9,c.lift=.016*ne(v,0,.8)):(c.pose=b>.3?j.rear:function(e){let{asset:t}=e.actor.model,n=to.get(t);if(!n){let[r,i,a]=t.header.landmarks.eye.c;to.set(t,n=S({py:-.6,pz:-.3,p0:-.76,p1:.3,p2:.26,p3:.24,p4:.42,short:.2,handDown:0,toMouth:1,...eo(e)?{mx:r+.42,my:i-.75,mz:a+.3}:{mx:r+.18,my:i+.68,mz:a+.35},curl:.1,hp:.2,fz:1.2,spread:.4,earBack:1,earFold:.3,breathRate:5,breath:1.3}))}return n}(c),b<.3&&!eo(c)&&c.gaze.set(c.x+Math.sin(s)*.075,0,c.z+Math.cos(s)*.075),c.wink=eo(c)?[0,0]:t.side>0?[1-b,1-z(i,o+.26,o+.32)]:[1-z(i,o+.26,o+.32),1-b],c.anim.signal.shiver=1-b,c.anim.overlay.cock=.25*b*t.side,c.puff=.5*(1-b),i>o+.3&&c.gaze.set(r.px,.05,r.pz)),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`boom`,ra[t.level-1]),e.sound(`squeak`,.8),y(t,r,.8,s),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,a]of d.entries())t.once(`pat${n}`,i>a,()=>{e.sound(`paw-pat`,.8),y(t,r,.3,s)});return u-.3*f}:Y?function(t,r,i,o,s){let{you:c,t:l}=t,u=na[t.level-1]===1?[o+.27]:[o+.2,o+.35],f=Math.max(0,...u.map(e=>ne(i,e-.14,e+.01))),m=z(i,o-.06,o),h=I(c),g=w(_(l,.094*h,.066*h,o-.05),-.002,m)+.015*f;if(m<.6)v(c,l);else{let e=w(1,.12,z(i,o+.07,o+.13));c.pose=ca,c.tempo=14,c.wink=[Math.max(e,f*.9),Math.max(e,f*.9)],c.anim.signal.cheeks=.8-.4*f,c.anim.talk=i<o+.12?.9:.15,c.hands(1,la),d(c,.42*m*(1-.35*f))}n.put({x:r.px,y:g,z:r.pz,yaw:r.yaw,tilt:.1*(1-m),roll:.01*Math.sin(l*61)*(1-m),size:r.big,open:w(.2,1,m)*(1-.8*f),curl:.12*(1-m)+.2*f,arm:[-r.ys*.3,1,-r.yk*.3]}),n.over(c.x,c.z,.05*c.size,m*.02*h),a.put(r.px,g,r.pz,r.yaw,r.big),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-squish`,1),e.sound(`boom`,ra[t.level-1]),e.sound(`squeak`,.8),y(t,r,1,s),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,a]of u.entries())t.once(`pat${n}`,i>a,()=>{e.sound(`squeak`,.4),e.sound(`paw-pat`,.5),y(t,r,.3,s)});return m-.35*f}:function(t,r,i,o,s){let{you:c,t:l}=t,u=I(c),d=z(i,o+.17,o+.26),f=[o+.3,o+.42],m=Math.max(...f.map(e=>ne(i,e-.12,e)),0),h=z(i,o-.05,o),g=w(_(l,.108*u,.1*u,o-.05),.09*u,h)+.02*m*u-.008*d*(1-m);v(c,l),c.lift=-.007*h*c.size,d>.3&&(c.anim.signal.shiver=0,c.hands(1-.6*d,[2.2,3.3,1.8])),c.wink=i<o+.17?[.75,.75]:[.9-.8*m,.9-.8*m],c.anim.overlay.sink=-.25*d*(1-m),n.put({x:r.px,y:g,z:r.pz,yaw:r.yaw,tilt:.42,curl:-.1,size:r.big,open:w(.4,1,h),roll:.012*Math.sin(l*67)*(1-d),arm:[-r.ys*.6,1,-r.yk*.6]}),a.put(r.px,g*.6,r.pz,r.yaw,r.big),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`squeak`,.6),y(t,r,.7,s),e.press(p(r.px,r.pz,r.yaw,r.big),.42)});for(let[n,r]of f.entries())t.once(`pat${n}`,i>r,()=>e.sound(`paw-pat`,.7));return .75-.3*m})(t,A,ee,E,r);f(c,w(.35,1,re),J),c.gaze.set(B,.03,V);let ae=T?0:Math.min(.03,.25-Math.hypot(c.x,c.z));ae>0&&(c.x-=K*ae,c.z-=nt*ae),T&&o.hide(c),n.flush.value=.12,e.sunlight(r+.6*J,.5),e.dim(.12);let oe=T?0:((c.x-g)*m-(c.z-b)*i)*.32,ce=T&&Y?.5*(1-h):0;s(`squash`,sa,oa.set(g+m*oe+(B-g)*ce,P,b-i*oe+(V-b)*ce),2*L,{ease:9,deep:.12,focus:{x:g,y:.03,z:b}}),e.lamp(g+(i*.07-m*.03*J)*O,.055*O,b+(m*.07+i*.03*J)*O,di,.012*O*O),t.once(`purr`,u>E+.12,()=>e.sound(`paw-purr`,1));return}t.once(`lift`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep()});let rt=i((u-$)/.13);rt<1&&n.put({x:B,y:.13+.5*rt**1.2,z:V,yaw:R,size:q,open:.6,curl:.3*rt,tilt:.2*rt,arm:T?[H*.25,1,U*.25]:[-H*.35,1,-U*.35]}),r.put(B,V,R,q,t.out===`block`?.45:1);let it=X?R+J*(T?-.4:.1):T?G+.12*J:R-.25*J,[at,ot]=[Math.sin(it),Math.cos(it)];if(Y){let[n,r,a]=[$+.05,$+.33,$+.44],o=it-.3*J;t.once(`peel`,!0,()=>{l.place(B,V,o,e.arena.ground),l.grow=O});let s=i((u-n)/(r-n)),c=u<a?0:re(u,a,a+.24),f=1-s;l.x=B+ot*.02*Math.sin(s*8)*f,l.z=V-at*.02*Math.sin(s*8)*f,l.yaw=o,l.spin=(g(o,R)+(T?0:aa*J))*f,l.roll=.55*Math.sin(s*9+.6)*f,l.pitch=.4*Math.sin(s*7)*f,l.lift=(T?.15:.1)*(1-s**1.5)+.007*q*(1-c);let p=.08+.92*oe(u,a+.1,a+.14,a+.17,a+.23);l.pose=ca,l.tempo=u<a?14:6,l.hands(1,la),l.legs(1,ua),l.wink=u<r?[0,0]:[p,p],u>a?l.gaze.copy(e.camera.position):l.gaze.set(B+Math.sin(o)*.3,.02,V+Math.cos(o)*.3),c<.999&&d(l,1-c),l.lift+=.014*ne(u,a,a+.13),t.once(`flop`,u>r,()=>{e.sound(`paw-pat`,.8),e.kick(26,B,V,0,.16,.16)}),t.once(`boing`,u>a,()=>e.sound(`paw-boing`,1))}else if(X){let t=z(u,$+.34,$+.46);l.x=te,l.z=ie,l.yaw=it+.75*J,l.pose=j.rear,l.tempo=4,t<.5?l.gaze.set(B,.03,V):l.gaze.copy(e.camera.position),l.wink=[t*.55,t*.55],l.anim.talk=.5*t,l.anim.overlay.sink=-.3*t}else v(l,u),l.x=B,l.z=V,l.yaw=it+J*w(1.5,.25,z(u,$,$+.35)),l.gaze.copy(e.camera.position),l.wink=[1-z(u,$+.28,$+.36),1-z(u,$+.36,$+.44)];let Z=$+.46,st=z(u,$+.02,$+.16),ct=z(u,Z+.08,Z+.16),[lt,ut]=[c.anim.headWorld,c.anim.headForward];oa.set(lt.x+ut.x*.026*c.size,lt.y-.008*c.size,lt.z+ut.z*.026*c.size);let Q=J>0?`R`:`L`,dt=[.95,.5,1.7],en=ct>.3?[1.7,-.4,-2]:de(c,oa,Q);c.pose=D.proud,c.tempo=4,Q===`R`?c.hands(Math.max(st,.2),en,dt):c.hands(Math.max(st,.2),dt,en),ct>.3?c.gaze.copy(e.camera.position):u>$+.18?c.gaze.copy(oa):c.gaze.set(B,.01,V),c.wink=[0,0],c.puff=.6*z(u,Z,Z+.04),c.lift=.018*ne(u,Z,Z+.12),t.once(`oh`,u>Z,()=>e.sound(`gasp`,.8)),e.sunlight(G+2.1*J,.55);let tn=X&&T?.5:1,nn=[[-.115,.02],[.115,.02],[0,.125],[0,-.075]].map(([e,t])=>[B+(e*U+t*H)*q*tn,0,V+(t*U-e*H)*q*tn,.012]),rn=Y?[]:[[l.x,.045*l.size,l.z,.045*l.size]];e.frame(`print`,[...nn,...rn,[c.shown.x,.118*I(c),c.shown.z,.012],[c.shown.x,.05*N,c.shown.z,(L(c)?.068:.034)*N]],{az:it,el:T?X?.62:.86:.8,fov:T?58:34,pad:T?.03:.05,up:T?X?-.12:-.08:0,ease:7,deep:.3}),e.lamp(l.x+at*.13,.12,l.z+ot*.13,di,.018)},after(e,t){m();let{px:n,pz:i,yaw:a,big:o}=h(e),s=1-z(t,.05,.9);return r.put(n,i,a,o,s*(e.out===`block`?.45:1)),s>.02},rest:m}}export{lo as default};