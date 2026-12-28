import{Ai as o,Al as s,Ca as v,Dl as T,Ei as i,El as a,En as e,Gr as t,Ki as c,Ma as l,Ml as u,Nl as d,Nr as f,Oi as p,Ri as m,Rr as h,Sa as g,Ti as _,Ui as n,Wi as y,Zr as b,ba as x,dn as S,gs as C,jl as w,ln as r,na as E,or as D,un as O,va as ee,vn as k,zr as A}from"./index-DLGCHhqw.js";import{b as j}from"./show-DO2624Lg.js";import{t as M}from"./sim-CBiB0A1k.js";import{D as te,I,J as P,K,L as ne,P as re,Q,T as ie,V as ae,W as oe,Y as L,Z as R,_ as se,d as ce,g as H,o as le,q as ue,v as B,w as V,z}from"./arts-CKmjIjum.js";import{r as de}from"./duel-BxiIx9M5.js";import{n as et,t as tt}from"./room-DBKebsre.js";function U(e,t,n,r,i,a,o=0,s=0){let[c,l,u,d]=[Math.sin(o),Math.cos(o),Math.sin(s),Math.cos(s)],f=Math.min(r,i,a);return(o,s,p)=>{let m=o-e,h=s-t,g=p-n,_=(m*l-g*c)/r,v=m*c+g*l,y=(h*d-v*u)/i,b=(v*d+h*u)/a,x=Math.sqrt(_*_+y*y+b*b),S=Math.sqrt(_*_/(r*r)+y*y/(i*i)+b*b/(a*a));return S<1e-6?-f:x*(x-1)/S}}function W(e,t,n,r,i,a,o,s){let[c,l,u]=[i-e,a-t,o-n],d=1/(c*c+l*l+u*u);return(i,a,o)=>{let f=i-e,p=a-t,m=o-n,h=Math.min(1,Math.max(0,(f*c+p*l+m*u)*d)),g=f-c*h,_=p-l*h,v=m-u*h;return Math.sqrt(g*g+_*_+v*v)-(r+(s-r)*h)}}var G=(e,t,n)=>{let r=Math.max(0,n-Math.abs(e-t))/n;return Math.min(e,t)-r*r*n*.25},F=[[-.0865,.036,-.4,.97],[-.0345,.0865,-.11,1.03],[.0355,.088,.1,1.04],[.0875,.034,.38,.96]],nt=F.map(([e,t,n])=>[e*.76-Math.sin(n)*.012,.05,t-Math.cos(n)*.045]),q=[0,.088,-.045],J=(()=>{let[e,t]=[.86,-.3],n=Math.hypot(e,t);return[0,e/n,t/n]})(),Y=F.map(([e,t,n,r])=>{let[i,a]=[Math.sin(n),Math.cos(n)],o=U(e+i*.006,.0435,t+a*.004,.0392*r,.0365*r,.0465*r,n,.12),s=W(e-i*.01,.056,t-a*.012,.0365*r,e*.7,.092,t-.056,.042);return(e,t,n)=>G(o(e,t,n),s(e,t,n),.024)}),X=U(0,.062,-.012,.104,.049,.066),rt=U(0,.07,.012,.105,.046,.07,0,-.42),it=W(0,.09,-.022,.081,0,.19,-.066,.079),at=W(0,.19,-.066,.079,0,.98,-.34,.112),ot=F.map(([e,t,n,r])=>U(e,.0185,t,.0232*r,.0185,.0312*r,n,.03)),Z=[U(0,.021,-.002,.0475,.021,.0345),U(-.0385,.0215,-.0335,.0258,.0205,.0262,.32),U(0,.0215,-.0395,.0272,.0213,.0272),U(.0385,.0215,-.0335,.0258,.0205,.0262,-.32)],st=U(0,.142,-.1235,.0145,.0185,.0135,0,.36),ct=(e,t,n)=>{let r=Y[0](e,t,n);for(let i=1;i<4;i++)r=G(r,Y[i](e,t,n),.005);return-G(-G(-G(-G(G(X(e,t,n),rt(e,t,n),.03),Math.min(it(e,t,n),at(e,t,n)),.045),t-.0175,.016),r,.022),lt(e,t,n)-.0012,.006)},lt=(e,t,n)=>{let r=G(G(Z[1](e,t,n),Z[3](e,t,n),.004),Z[2](e,t,n),.007);return G(Z[0](e,t,n),r,.012)},ut=(e,t,n)=>{let r=9;for(let i of ot)r=Math.min(r,i(e,t,n));return r},N=(e,t,n)=>Math.min(lt(e,t,n),st(e,t,n),ut(e,t,n)),dt=(e,t,n,r,i,a=.0012)=>{let o=e(t+a,n,r)-e(t-a,n,r),s=e(t,n+a,r)-e(t,n-a,r),c=e(t,n,r+a)-e(t,n,r-a),l=1/Math.max(1e-9,Math.hypot(o,s,c));i[0]=o*l,i[1]=s*l,i[2]=c*l};function*en(e,t,n,r,i=e=>e){let[a,o,s]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),c=new Float32Array(a*o*s),l=r*4*.95,u=Float32Array.from({length:o},(e,n)=>i(t[1]+n*r));for(let n=0;n<o;n+=4){for(let i=0;i<s;i+=4)for(let d=0;d<a;d+=4){let[f,p,m]=[Math.min(a,d+4),Math.min(o,n+4),Math.min(s,i+4)],h=(u[p-1]-u[n])/2,g=e(t[0]+(d+1.5)*r,u[n]+h,t[2]+(i+1.5)*r),_=Math.abs(g)<l+h;for(let s=i;s<m;s++)for(let i=n;i<p;i++)for(let n=d;n<f;n++)c[(s*o+i)*a+n]=_?e(t[0]+n*r,u[i],t[2]+s*r):g}yield}let d=new Int32Array(a*o*s).fill(-1),f=[],p=[],m=(e,t,n)=>(n*o+t)*a+e,h=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],g=new Float32Array(8);for(let e=0;e<s-1;e++){for(let n=0;n<o-1;n++)for(let o=0;o<a-1;o++){let a=0;for(let t=0;t<8;t++)g[t]=c[m(o+(t&1),n+(t>>1&1),e+(t>>2))],g[t]<0&&(a|=1<<t);if(!a||a===255)continue;let[s,l,u,_]=[0,0,0,0];for(let[e,t]of h){if((a>>e&1)==(a>>t&1))continue;let n=g[e]/(g[e]-g[t]);s+=(e&1)+((t&1)-(e&1))*n,l+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,u+=(e>>2)+((t>>2)-(e>>2))*n,_++}d[m(o,n,e)]=f.length/3,f.push(t[0]+(o+s/_)*r,i(t[1]+(n+l/_)*r),t[2]+(e+u/_)*r);let v=a&1;for(let[t,r,i]of[[1,2,4],[2,4,1],[4,1,2]]){if((a>>t&1)===v||(r===1||i===1?o:1)===0||(r===2||i===2?n:1)===0||(r===4||i===4?e:1)===0)continue;let s=(t,r)=>d[m(o-((t|r)&1),n-((t|r)>>1&1),e-((t|r)>>2))],[c,l,u,f]=[s(0,0),s(r,0),s(r,i),s(i,0)];v?p.push(c,l,u,c,u,f):p.push(c,u,l,c,f,u)}}e%8==7&&(yield)}let _=new Float32Array(f.length),v=[0,0,0];for(let t=0;t<f.length;t+=3)dt(e,f[t],f[t+1],f[t+2],v),_.set(v,t),t%3e3==0&&(yield);return{at:new Float32Array(f),normal:_,index:new Uint32Array(p)}}function tn(e,t,n,r){let i=rn(t,n);r[4]=d(-.012,.075,i);let a=9;for(let r=0;r<4;r++)a=Math.min(a,nn[r]=Y[r](e,t,n));let o=0;for(let e=0;e<4;e++)o+=nn[e]=Math.exp((a-nn[e])/.0065);for(let t=0;t<4;t++){let[i,,a]=nt[t],s=F[t][2];r[t]=nn[t]/o*d(-.012,.032,(e-i)*Math.sin(s)+(n-a)*Math.cos(s))*(1-r[4])}}var nn=[0,0,0,0],rn=(e,t)=>(e-q[1])*J[1]+(t-q[2])*J[2],an=(e,t,n)=>Math.min(ct(e,t,n),N(e,t,n)),on=(e,t,n,r,i,a,o=1)=>{let s=1;for(let[c,l]of[[.005,.3],[.012,.32],[.026,.3],[.05,.22]]){let u=c*o;s-=l*Math.max(0,u-an(e+r*u,t+i*u,n+a*u))/u}return T(s)};function sn(e,t,[n,r,i],a,o,c,l=[0,0,0]){let[u,f,p]=[-J[0]*a[4],-J[1]*a[4]-.25*(1-a[4]),-J[2]*a[4]+.8*(1-a[4])];for(let e=0;e<4;e++)u+=Math.sin(F[e][2])*a[e]*1.4,p+=Math.cos(F[e][2])*a[e];if(o>0){let n=d(-.02,-.055,t),[r,i]=[e+.03*(w(e*60,t*60,5)-.5),t-.016],a=Math.max(.004,Math.hypot(r,i));u=s(u,s(r/a,-e*5,n),o),f=s(f,0,o),p=s(p,s(i/a,1,n),o)}u+=l[0],f+=l[1],p+=l[2];let m=u*n+f*r+p*i;[u,f,p]=[u-n*m,f-r*m,p-i*m];let h=1/Math.max(1e-6,Math.hypot(u,f,p));c[0]=u*h,c[1]=f*h,c[2]=p*h}var cn=(e,t)=>d(.3,-.4,t)*d(.085,.05,e),ln=[[.72,.6,.5],[.92,.89,.84]],un=[[.62,.48,.36],[.9,.8,.66]],dn=[[.5,.29,.14],[.7,.36,.13]],er=[[.32,.13,.05],[.4,.125,.026]];function tr(e,t,n,r,i,a){let o=rn(t,n),c=Math.atan2(e,(n-q[2])*J[1]-(t-q[1])*J[2]),[l,u]=[Math.sin(c),Math.cos(c)],f=.112+.05*(w(l*1.6+4,u*1.6,1.5)-.5)+.02*(w(l*6,u*6+9,o*30)-.5),p=d(f-.007,f+.009,o),m=o/.062+.55*w(l*1.4,u*1.4+5,o*7)+.16*l,h=Math.abs(m-Math.floor(m)-.5)*2,g=d(.4,.66,h)*d(.26,.46,w(l*2.1+7,u*2.1,o*15));for(let e=0;e<3;e++){let t=s(ln[i][e],un[i][e],r);a[e]=s(t,s(dn[i][e],er[i][e],g),p)}}var nr=512;function rr(e){let[t,n]=[1/0,-1/0];for(let r of e)[t,n]=[Math.min(t,r),Math.max(n,r)];let r=e=>Math.floor((e-t)/(n-t)*4095),i=new Uint32Array(4097);for(let t of e)i[r(t)+1]++;for(let e=0;e<4096;e++)i[e+1]+=i[e];let a=new Uint32Array(e.length);for(let t=0;t<e.length;t++)a[i[r(e[t])]++]=t;return a}function*ir(e,t,n){let r=yield*en(ct,[-.15,-.004,-.46],[.15,.405,.16],e,e=>e<.15?e:.15+(e-.15)*3.2),i=yield*en((e,t,n)=>Math.max(N(e,t,n),t-.165),[-.125,-.004,-.146],[.125,.168,.13],e*.62),[a,o]=[r.at.length/3,i.at.length/3],c=new Float32Array((a+o)*3),l=new Float32Array((a+o)*3);c.set(r.at),c.set(i.at,a*3),l.set(r.normal),l.set(i.normal,a*3);let f=new Uint8Array((a+o)*4),p=new Uint8Array((a+o)*4),m=new Uint8Array((a+o)*4),g=new Int8Array((a+o)*4),_=[0,0,0],v=[0,0,0,0,0],y=[0,0,0],b=new Uint8Array(a+o);for(let e=0;e<a+o;e++){let[t,n,r]=[c[e*3],c[e*3+1],c[e*3+2]],[i,o,s]=[l[e*3],l[e*3+1],l[e*3+2]],u=e>=a;tn(t,n,r,v);let h=u?ct(t,n,r):N(t,n,r);b[e]=+(h<-.005);for(let t=0;t<4;t++)f[e*4+t]=Math.round(v[t]*255);p[e*4]=u?255:0,p[e*4+1]=Math.round(v[4]*255),p[e*4+2]=Math.round(on(t,n,r,i,o,s)*255),p[e*4+3]=Math.round((u?d(-.001,.0085,h):d(.014,.001,h))*255),tr(t,n,r,u?0:ar(t,n,r,o),0,y);for(let t=0;t<3;t++)m[e*4+t]=Math.round(Math.sqrt(y[t])*255);sn(t,r,[i,o,s],v,cn(n,o),_);for(let t=0;t<3;t++)g[e*4+t]=Math.round(_[t]*127);e%1500==0&&(yield)}let x=[];for(let[e,t]of[[r.index,0],[i.index,a]])for(let n=0;n<e.length;n+=3){let[r,i,a]=[e[n]+t,e[n+1]+t,e[n+2]+t];b[r]&&b[i]&&b[a]||x.push(r,i,a)}let S=new A;S.setAttribute(`position`,new h(c,3)),S.setAttribute(`normal`,new h(l,3)),S.setAttribute(`aToes`,new h(f,4,!0)),S.setAttribute(`aOwn`,new h(p,4,!0)),S.setAttribute(`aInk`,new h(m,4,!0)),S.setAttribute(`aNap`,new h(g,4,!0)),S.setIndex(x);let C=u(41),E=new Float64Array(r.index.length/3),D=0;for(let e=0;e<E.length;e++){let[t,n,i]=[r.index[e*3]*3,r.index[e*3+1]*3,r.index[e*3+2]*3],[a,o,c]=[r.at[n]-r.at[t],r.at[n+1]-r.at[t+1],r.at[n+2]-r.at[t+2]],[l,u,f]=[r.at[i]-r.at[t],r.at[i+1]-r.at[t+1],r.at[i+2]-r.at[t+2]],p=Math.hypot(o*f-c*u,c*l-a*f,a*u-o*l),m=rn(r.at[t+1],r.at[t+2]),h=N((r.at[t]+r.at[n]+r.at[i])/3,(r.at[t+1]+r.at[n+1]+r.at[i+1])/3,(r.at[t+2]+r.at[n+2]+r.at[i+2])/3);D+=p*s(1,.2,d(.06,.4,m))*(h<0?0:1),E[e]=D}let O=new Uint32Array(nr*3*Math.ceil(t/nr)*4),ee=new Float32Array(O.buffer),k=new Uint8Array(O.buffer),j=new Int8Array(O.buffer),[M,te]=[new Float32Array(t),new Float32Array(t)],I=(e,t)=>j[e]=Math.round(T(t,-1,1)*127),P=(e,t)=>k[e]=Math.round(T(t)*255),K=0;for(let e=0;e<t;e++){let i=(e+C.next())/t*D;for(;K<E.length-1&&E[K]<i;)K++;let[a,o,c]=[r.index[K*3]*3,r.index[K*3+1]*3,r.index[K*3+2]*3],[l,u]=[C.next(),C.next()];l+u>1&&([l,u]=[1-l,1-u]);let f=(e,t)=>e[a+t]*(1-l-u)+e[o+t]*l+e[c+t]*u,[p,m,h]=[f(r.at,0),f(r.at,1),f(r.at,2)];for(let e=0;e<6&&N(p,m,h)<4e-4;e++)[l,u]=[C.next(),C.next()],l+u>1&&([l,u]=[1-l,1-u]),[p,m,h]=[f(r.at,0),f(r.at,1),f(r.at,2)];let[g,b,x]=[f(r.normal,0),f(r.normal,1),f(r.normal,2)],S=1/Math.hypot(g,b,x);[g,b,x]=[g*S,b*S,x*S],tn(p,m,h,v);let[O,k,A,j]=[C.next(),C.next(),C.next(),C.next()],ne=rn(m,h),re=d(.08,.45,ne),Q=cn(m,b),ie=on(p,m,h,g,b,x,1.6),ae=N(p,m,h),oe=d(.012,.001,ae)*d(.09,.05,m),L=ar(p,m,h,b),[R,se,ce]=[w(p*42,m*42,h*42+3)-.5,w(p*42+9,m*42,h*42)-.5,w(p*42,m*42+7,h*42)-.5],H=.2+1.1*L+.3*Q,le=.24+.18*Math.max(Q,L);sn(p,h,[g,b,x],v,Q,_,[R*H+(O-.5)*le,se*H+(k-.5)*le,ce*H+(A-.5)*le]);let[ue,B,V]=_,z=s(s(s(.025,.0185,Q),.0235,L),.0125,oe*(1-L))*s(1,1.5,re)*s(.72,1.22,j);z*=s(1,s(.5,1,d(.2,.65,ie)),1-Q);let de=T(s(s(.1,.42,Q),.7,L)+(k-.5)*.18),et=z;if(ae<.035&&A>.12){let e=s(1.25,.5,de),[t,n]=[Math.cos(e),Math.sin(e)];for(let e=0;e<4&&N(p+(g*t+ue*n)*z,m+(b*t+B*n)*z,h+(x*t+V*n)*z)<.0012;e++)z*=.72}let tt=s(.0011,.0024,re)*s(.75,1.3,A)*n*s(.4,1,z/et),U=s(.0078,.015,re),[W,G,F]=[Math.floor(p/U),Math.floor(m/U),Math.floor(h/U)],nt=e=>w(W*7.31+e*3.1,G*5.77+e,F*9.13-e),q=[(W+nt(1))*U-p,(G+nt(2))*U-m,(F+nt(3))*U-h];M[e]=m,te[e]=-h;let J=e*12;ee.set([p,m,h,z],J);let Y=J*4+16;I(Y,g),I(Y+1,b),I(Y+2,x),I(Y+3,C.next()*2-1),I(Y+4,ue),I(Y+5,B),I(Y+6,V),I(Y+7,de);for(let e=0;e<4;e++)P(Y+8+e,v[e]);tr(p,m,h,L,0,y);for(let e=0;e<3;e++)P(Y+12+e,Math.sqrt(y[e]));let X=.62*w(p*105,m*105,h*105)+.38*w(p*260+5,m*260,h*260);P(Y+15,ie*s(.62,1,d(.28,.66,X)));for(let e=0;e<3;e++)I(Y+16+e,q[e]/.016);I(Y+19,s(s(.3,.5,Q),.75,L)),tr(p+ue*z*.6,m+B*z*.6,h+V*z*.6,L,1,y);let rt=s(.8,1.08,O)*.9;for(let e=0;e<3;e++)P(Y+20+e,Math.sqrt(Math.min(1,y[e]*rt)));P(Y+23,v[4]),P(Y+24,tt/.008),P(Y+25,L),P(Y+26,Q),P(Y+27,oe),e%1200==0&&(yield)}return{geometry:S,strands:O,lines:[rr(M),rr(te)]}}var ar=(e,t,n,r)=>d(.25,-.35,r)*d(.05,.03,t)*d(-.03,.02,n)*d(.108,.082,n)*d(.075,.045,Math.abs(e))*d(.0015,.008,N(e,t,n)),or=`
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
`,[cr,lr,ur,dr,ei]=[new n,new n,new g,new g,new g],[ti,ni,ri]=[new g(1,0,0),new g(0,1,0),new g(0,0,1)],[ii,ai]=[new _,new _],oi=new g(...J),si=class e{skin;fur;bones=Array.from({length:6},()=>new _().makeTranslation(0,-9,0));u={uPaw:{value:this.bones},uFloor:{value:new v(0,.0022,.55,0)},uLump:{value:new v(0,0,.05,0)}};flush={value:0};kit;constructor(e,t,{geometry:n,strands:r,lines:a}){this.kit=e;let s=e.keep(new o({roughness:.9}));s.userData.paw=this.u,s.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u,{uFlush:this.flush}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
          reflectedLight.indirectDiffuse += blood*uFlush*(.35 + .65*pow(1. - abs(dot(normal, geometryViewDir)), 2.));`)},s.customProgramCacheKey=()=>`duel-paw`,this.skin=e.add(new i(e.keep(n),s)),this.skin.frustumCulled=!1,this.skin.castShadow=this.skin.receiveShadow=!0;let l=e.keep(new p({depthPacking:y}));l.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aToes, aOwn;
${or}`).replace(`#include <begin_vertex>`,`mat4 paw = pawSkin(aToes, aOwn.y); float pressed; vec3 transformed = pawPress((paw*vec4(position, 1.)).xyz, normalize(mat3(paw)*normal), pressed);`)},l.customProgramCacheKey=()=>`duel-paw-shade`,this.skin.customDepthMaterial=l;let u=e.keep(new b(r,nr*3,r.length/4/(nr*3),c,x));u.internalFormat=`RGBA32UI`,u.needsUpdate=!0;let d=e.low?2:3,m=t.actor.model.hair,_=e.keep(new E({vertexShader:sr,fragmentShader:m.meshes[0].material.fragmentShader,lights:!0,side:2,alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...ee.clone(f.lights),...this.u,uStrand:{value:u},uKnots:{value:new g(d*2+1,1/(d*2+1),1/d)},uHeight:{value:900},uSway:{value:new g},uSH:{value:e.arena.ambient.c},uPool:{value:S},uCover:{value:O},uSpark:{value:k.at},uSparkLit:{value:k.color},uGlint:{value:new v(.05,110,.9,7)}}}));this.fur=e.add(new i(e.keep(function(e,t){let n=t*2+1,r=new Uint32Array(e.length*e[0].length*(t*2-1)*3),i=0;for(let a of e)for(let e of a)for(let a=0,o=e*n;a<t;a++,o+=2)r[i++]=o,r[i++]=o+1,a<t-1&&(r[i++]=o+3,r[i++]=o,r[i++]=o+3),r[i++]=o+2;let a=new A;return a.setIndex(new h(r,1)),a}(a,d)),_)),this.fur.frustumCulled=!1,this.fur.renderOrder=-19,this.skin.renderOrder=-18,this.fur.receiveShadow=!0}static async make(t,n){let{low:r,rich:i}=t;return new e(t,n,await l(r?ir(.0075,9e3,2.6):i<1?ir(.0055,3e4,1.4):ir(.0048,56e3,1)))}put(e){let{bones:t}=this;this.skin.visible=this.fur.visible=!0,this.shown(!0),this.fur.material.uniforms.uHeight.value=this.kit.stage.inner.y,li(e,cr);let n=t[4].compose(dr.set(e.x,e.y,e.z),cr,ur.setScalar(e.size)),[r,i]=[e.open??0,e.curl??0];for(let e=0;e<4;e++){let a=F[e][2];lr.setFromAxisAngle(ni,a*.62*r).multiply(ci.setFromAxisAngle(ei.set(Math.cos(a),0,-Math.sin(a)),i)),ui(n,nt[e],lr,t[e])}e.arm?(dr.set(...e.arm).normalize().applyQuaternion(li(e,cr).invert()),lr.setFromUnitVectors(oi,dr)):lr.identity(),ui(n,q,lr,t[5]),dr.copy(this.kit.arena.camera.position).applyMatrix4(ii.copy(n).invert());let a=this.fur.geometry.index.count/2;this.fur.geometry.setDrawRange(dr.z>-dr.y?a:0,a)}shown(e){let t=this.skin.material;t.colorWrite=t.depthWrite=e}ghost(){this.fur.visible=!1,this.shown(!1)}over(e,t,n,r){this.u.uLump.value.set(e,t,n,r)}sway(e,t,n){this.fur.material.uniforms.uSway.value.set(e,t,n)}at(e,t,n,r,i=4){return r.set(e,t,n).applyMatrix4(this.bones[i])}hide(){this.skin.visible=this.fur.visible=!1,this.u.uLump.value.w=0,this.flush.value=0,this.sway(0,0,0)}},ci=new n,li=(e,t)=>t.setFromAxisAngle(ni,e.yaw).multiply(lr.setFromAxisAngle(ti,-(e.tilt??0))).multiply(lr.setFromAxisAngle(ri,e.roll??0)).multiply(lr.setFromAxisAngle(ni,e.spin??0));function ui(e,[t,n,r],i,a){ii.makeTranslation(t,n,r).multiply(ai.makeRotationFromQuaternion(i)).multiply(ai.makeTranslation(-t,-n,-r)),a.multiplyMatrices(e,ii)}var di=new t(`#ffd9a8`),ea=new t(`#cdb799`),ta=[.95,1.06,1.18],na=[1,2,2],ra=[.5,.75,1],[ia,$]=[1.84,2.54],aa=Math.PI*2,[oa,sa]=[new g,new g],ca=C({py:-1.12,p0:-.04,p1:.08,p2:.04,p3:.1,p4:0,flat:1,spread:.62,tuck:-.9,fz:-.6,earBack:.5,earFold:.25,lid:.5,jaw:.16,breathRate:1.4,breath:1.2}),[la,ua]=[[2.5,-.9,2.6],[2.2,.2,-1.2]],da=C({py:-.45,pz:-.05,p0:-.86,p1:.16,p2:.2,p3:.12,p4:.2,short:.14,handDown:0,hx:1.4,hy:1.6,hz:3,curl:0,hp:-.6,fz:1,spread:.4,earBack:.85,breathRate:4,breath:1.4}),eo=e=>e.actor.species.id===`dwarf-hamster`,to=new WeakMap,no=.0105,ro=M-.018,[io,ao]=[-.172,-.132];function*oo(e){let[t,n]=[Math.round(.344/e)+1,Math.round(.312/e)+1],[r,i,a]=[new Float32Array(t*n),new Float32Array(t*n).fill(1),new Uint8Array(t*n)],o=new Float32Array(t*n*3),c=new Float32Array(t*n*3);for(let l=0;l<n;l++){for(let n=0;n<t;n++){let[u,f,p]=[io+n*e,ao+l*e,l*t+n],m=.8+.42*w(u*70,f*70,3),h=N(u,no,f);if(a[p]=+(h<.05),c[p*3+2]=d(.042,.02,h),h>0)r[p]=no*(1+h/.006*.34*Math.exp(1-h/.006))*d(.052,.012,h)*m;else{let e=0;for(let t=0;t<9;t++){let t=N(u,e,f);if(t<1e-4)break;e+=t}r[p]=no*T(e/no)**1.25*s(1,m,.5),i[p]=1-.55*Math.exp(h/.007)}o.set([u,r[p],f],p*3)}l%6==5&&(yield)}let l=[];for(let i=0;i<n;i++)for(let o=0;o<t;o++){let s=i*t+o;c[s*3]=(r[i*t+Math.min(t-1,o+1)]-r[i*t+Math.max(0,o-1)])/(2*e),c[s*3+1]=(r[Math.min(n-1,i+1)*t+o]-r[Math.max(0,i-1)*t+o])/(2*e),i<n-1&&o<t-1&&a[s]+a[s+1]+a[s+t]+a[s+t+1]&&l.push(s,s+t,s+t+1,s,s+t+1,s+1)}let u=new A;return u.setAttribute(`position`,new h(o,3)),u.setAttribute(`normal`,new h(Float32Array.from({length:o.length},(e,t)=>+(t%3==1)),3)),u.setAttribute(`aSlope`,new h(c,3)),u.setAttribute(`aPit`,new h(i,1)),u.setIndex(l),{geometry:u,high:r,nx:t,nz:n,step:e}}var so=class{mesh;mould;rise={value:0};ground;flat;constructor(e,t){this.mould=t,this.ground=e.arena.ground,this.flat=e.arena.ground.height;let n=e.scene.children.find(e=>e.isMesh&&e.geometry.type===`CircleGeometry`)?.material,r=e.keep(n?n.clone():new o({color:`#a89a85`}));r.onBeforeCompile=(e,t)=>{n?.onBeforeCompile(e,t),e.uniforms.uRise=this.rise,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
          reflectedLight.directDiffuse *= mix(1., vHill.z, .35);`)},r.customProgramCacheKey=()=>`duel-paw-print`,this.mesh=e.add(new i(e.keep(t.geometry),r)),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=!e.low,this.mesh.userData.sketch=[.62,.52,.4]}put(e,t,n,r,i){let{mesh:a,ground:o,mould:{high:c,nx:l,nz:u,step:f}}=this;a.visible=i>.02,a.position.set(e,0,t),a.rotation.y=n,a.scale.setScalar(r),this.rise.value=i;let[p,m]=[Math.sin(n)/r,Math.cos(n)/r];o.height=(n=0,a=0)=>{let[o,h]=[n-e,a-t],[g,_]=[(o*m-h*p-io)/f,(o*p+h*m-ao)/f],[v,y]=[Math.floor(g),Math.floor(_)];if(v<0||y<0||v>=l-1||y>=u-1)return 0;let[b,x,S]=[g-v,_-y,y*l+v];return s(s(c[S],c[S+1],b),s(c[S+l],c[S+l+1],b),x)*r*i*(1-d(ro,M,Math.hypot(n,a)))}}hide(){this.mesh.visible=!1,this.ground.height=this.flat}},co=class{mesh;u={uUnder:{value:new v(0,0,0,0)}};constructor(e){this.mesh=e.add(new i(e.keep(new m(.62,.62).rotateX(-Math.PI/2)),e.keep(new E({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:this.u,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform vec4 uUnder; varying vec2 vP;
        float blob(vec2 c, vec2 r){ return smoothstep(1.25, .35, length((vP - c)/(r + uUnder.x*.8))); }
        void main(){
          vec2 toe = vec2(.042, .05);
          float tips = max(max(blob(vec2(-.0865, .04), toe), blob(vec2(-.0345, .088), toe)), max(blob(vec2(.0355, .09), toe), blob(vec2(.0875, .038), toe)));
          float k = 1. - (1. - blob(vec2(0., -.018), vec2(.11, .085)))*(1. - .8*tips);
          gl_FragColor = vec4(mix(vec3(1.), vec3(.1, .075, .06), k*uUnder.y), 1.);
        }`})))),this.mesh.renderOrder=1,this.mesh.userData.skip=!0}put(e,t,n,r,i){this.mesh.visible=!0,this.mesh.position.set(e,.0012,n),this.mesh.rotation.y=r,this.mesh.scale.setScalar(i);let a=Math.max(0,t)/i;this.u.uUnder.value.set(a,.85*Math.exp(-a*9),0,0)}};async function lo(e,t){e.voice(`paw-loom`,.16,()=>{let[e,t]=[H(950),H(275)];return se(1.3,(n,r)=>(e(B())-t(B()))*Math.sin(Math.PI*Math.min(1,r*1.05))**1.5)}),e.voice(`paw-press`,.16,()=>{let[e,t,n]=[H(440),H(1150),H(170)];return se(.92,(r,i)=>{let a=B(),o=.8+.2*Math.sin(aa*7*r);return(e(a)*1.5*o+t(a)*.5*i-n(a)*1.5)*(.12+.88*i**1.7)*Math.min(1,r/.05,(1-i)*16)})}),e.voice(`paw-squish`,.144,V(.5,[`pad`,0,1,.77],[`pat`,14,.62,.91],[`air`,44,.35,.9])),e.voice(`paw-purr`,.078,ie(1.5,[`mat`])),e.voice(`paw-pat`,.117,V(.26,[`pad`,0,.92,1.02],[`flap`,7,.66],[`sand`,24,.27,.8])),e.voice(`paw-boing`,.099,V(.34,[`cork`,0,.51,.83],[`pat`,8,.74,.88],[`flap`,112,.42,1.15]));let n=await si.make(e,t),r=new so(e,await l(oo(e.low?.0045:e.rich<1?.003:.0023))),i=new co(e),o=new de;function c(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}let u=(t,n,r,i,a,o,s,c,l,u=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:l*(.75+Math.random()*.5),size:s,grow:u,color:ea,power:.4,opacity:c,drag:2.4,spin:.8-Math.random()*1.6}),d=new Map;function f(e,t){let n=e.actor.model.group.scale,r=d.get(e)??n.x;d.set(e,r),n.set(r*(1+.3*t),r*(1-.7*t),r*(1+.14*t))}function p(e,t,n){e.pose=te.proud,e.tempo=4;let r=[s(1.9,1.1,t),s(3.3,-.4,t),s(1.9,5,t)],i=[.95,.5,1.7];n>0?e.hands(1,r,i):e.hands(1,i,r)}function m(e,t,n,r){let[i,a]=[Math.sin(n),Math.cos(n)],o=(o,s,c,l,u)=>({x:e+(o*a+s*i)*r,z:t+(s*a-o*i)*r,r:c*r,thin:l,angle:n+u});return[...F.map(([e,t,n,r])=>o(e,t,.027*r,.76,n)),o(0,-.002,.042,.72,Math.PI/2),o(-.0385,-.0335,.0225,.98,.32),o(0,-.0395,.0235,1,0),o(.0385,-.0335,.0225,.98,-.32)]}let h=()=>{o.back(),function(){for(let[e,t]of d)e.actor.model.group.scale.setScalar(t);d.clear()}(),n.hide(),i.mesh.visible=!1,r.hide()};function g(e){let{you:t,view:n,tall:r}=e,[i,a]=e.to[e.i],[o,s]=e.to[e.j],c=Math.atan2(o-i,s-a),[l,u]=[e.out===`hit`,e.out===`dodge`],d=ta[e.level-1]*T(1+(oe(t)-1)*.4,.92,1.5),f=u?.2*d:l?.04*d:0,p=u?1.05:r?Math.PI:1.45,m=M-.105*d,h=(u?[0,.2,-.2,.4,-.4,.65,.9,1.2]:[0]).flatMap(e=>[n,-n].map(t=>{let i=c+t*(p+e),[a,l]=[Math.sin(i),Math.cos(i)],[d,h]=[o-a*f,s-l*f],g=o*a+s*l;return{side:t,yaw:i,ys:a,yk:l,px:d,pz:h,score:Math.min(u&&!r?0:.33,Math.sqrt(Math.max(0,g*g+(M-.02)**2-o*o-s*s))-g)-1.5*Math.max(0,Math.hypot(d,h)-m)-.07*Math.abs(e)+(t===n?.02:0)}})).reduce((e,t)=>t.score>e.score?t:e),g=Math.hypot(h.px,h.pz);g>m&&(h.px*=m/g,h.pz*=m/g);let _=.046*t.size*(ne(t)?1.35:1),v=l?.152*d-_+.028*(t.grow-1):.035*d;return{...h,ex:o,ez:s,ox:h.px+h.ys*v,oz:h.pz+h.yk*v,way:c,ws:Math.sin(c),wk:Math.cos(c),big:d,head:_}}let _=(e,t,n,r)=>s(s(.2,t,R(e,ia,ia+.11)),n,R(e,ia+.11,r));function v(e,t){e.pose=da,e.tempo=5,e.hands(1,[2.2,3.3,1.8]),e.wink=[.3,.3],e.anim.talk=.7,e.anim.nuzzle.z=.05*Math.sin(t*47),e.anim.signal.shiver=.6}function y(t,n,r,i){e.shake(.55*r),e.jolt((.28+.14*t.level)*r),e.arena.excite=Math.max(e.arena.excite,.8*r),r>.6&&e.ring(n.px,n.pz,di,{speed:.9,far:.5,power:.35,wide:.05,push:.9}),function(t,n,r,i,a){for(let a=0;a<9;a++){let o=a/9*aa;e.kick(Math.round(6+30*i),t+Math.sin(o)*.1*r,n+Math.cos(o)*.1*r,o,.3+.35*i,.24+.22*i,.9)}for(let o=0;o<18*i*e.rich+3;o++){let e=a+.95+o*2.4%(aa-1.9),s=.115*r;u(t+Math.sin(e)*s,.005,n+Math.cos(e)*s,Math.sin(e)*(.24+.3*i),.04,Math.cos(e)*(.24+.3*i),.008,.26,.6)}}(n.px,n.pz,n.big,r*(.8+.2*t.level),i)}return{linger:2.4,play(t){let{me:l,you:u,t:d,dir:b,view:x,level:S,tall:w}=t,E=t.land[1];h();let[D,O]=[l.grow,u.grow],ee=P([0,1],[E+.01,.12],[E+.09,1])(t),k=ce(t,e,{tint:di,glow:.0046,dark:.55,ownOmen:!0,el:.02});if(d<.5){let r=b+x*(w?.55:Math.PI/2),[i,a]=[Math.sin(r),Math.cos(r)],o=s(1,Math.max(D,O),.6),[f,p]=[t.from[t.i],t.from[t.j]],[m,h]=[tt(D,f,p[0],p[1]),tt(O,p,f[0],f[1])],[g,_]=[(m[0]+h[0])/2,(m[1]+h[1])/2];e.sunlight(r);let v=e.arena.key.position,y=.657-.17*(o-1),C=-x*s(.55,0,R(d,.02,.4))*o,[T,E]=[0,1].map(e=>(m[e]*D+h[e]*O)/(D+O)),ee=!0;t.once(`turn`,!0,()=>ee=!1),ee&&(n.put({x:T+v.x*y+i*.02+a*C,y:v.y*y,z:E+v.z*y+a*.02-i*C,yaw:r+C*1.2,size:(w?1.04:1.35)*(.87+.07*S)*o,open:.7,arm:[v.x,v.y,v.z]}),n.ghost());let k=R(d,.1,.2);for(let t of[l,u])t.pose=k>.1?j.rear:j.ready,t.tempo=3.4,t.gaze.copy(e.camera.position),t.anim.nuzzle.x=-.2*k,t.puff=.2*k,t.anim.signal.sniff=0;let A=.66*o;c(`omen`,{x:g+i*Math.cos(1.12)*A,y:.03+Math.sin(1.12)*A,z:_+a*Math.cos(1.12)*A},{x:g,y:.03,z:_},w?.78:.5,{ease:5,deep:.3}),t.once(`loom`,!0,()=>e.sound(`paw-loom`,1));return}if(k<1){e.sunlight(l.shown.yaw+.5*x),p(l,0,x),l.gaze.copy(e.camera.position),u.pose=j.rear,u.gaze.set(u.shown.x,.4,u.shown.z),w&&(re(t,.1),o.hide(u));return}ae(t,`me`,1),ae(t,`you`,1);let A=g(t),{ex:ie,ez:oe,ox:se,oz:H,px:B,pz:V,ys:de,yk:U,yaw:W,way:G,ws:F,wk:nt,big:q,side:J}=A,[Y,X]=[t.out===`hit`,t.out===`dodge`];if(u.x=se,u.z=H,t.once(`pin`,!0,()=>u.aside(0,0,!0)),u.pinned=!0,d<E&&e.hush(),t.once(`press`,!0,()=>e.sound(`paw-press`,1)),d<ia){let r=(d-le)/(ia-le),i=r*r*(3-2*r),a=W+.3*J,[f,m]=[Math.sin(a),Math.cos(a)],h=(w?.17:.19)*O,g=O>1?Math.max(0,h-et(se,H,a)):0,[_,v]=[se-f*g,H-m*g];u.x=_,u.z=v,p(l,.3,J),o.hide(l),u.yaw=a-J;let y=u.anim.headWorld;u.pose=r>.55?da:j.rear,u.tempo=3,u.gaze.set(y.x+Math.sin(u.yaw)*.08,y.y+.3,y.z+Math.cos(u.yaw)*.08),u.anim.nuzzle.x=-.25,u.anim.talk=.7*R(r,.25,.45),u.anim.signal.shiver=R(r,.4,.8),u.wink=[0,0],r>.55&&u.hands(R(r,.6,.85),[2.2,3.3,1.8]),t.once(`eep`,r>.4,()=>e.sound(`squeak`,.7));let b=(w?s(.42,.14,i):s(.3,.135,i))+.108*(O-1),x=(w?s(.02,.03,i):s(-.05,0,i))*O;n.put({x:_+f*x,y:b,z:v+m*x,yaw:a,tilt:w?s(.75,.35,i):s(.95,.5,i),roll:.12*J*(1-i),size:q,open:s(.1,1,R(r,.1,.75)),curl:s(.15,-.12,R(r,.1,.7)),arm:[-f*.5,1,-m*.5]}),n.sway(0,.25,0),n.flush.value=.3,e.sunlight(a+.7*J,1),e.dim(.35),sa.set(_+f*h,.016*O,v+m*h);let S=w?.62:.46;c(`sky`,sa,oa.set(sa.x-f*Math.cos(S),sa.y+Math.sin(S),sa.z-m*Math.cos(S)),w?1.36:1.08,{ease:20,deep:.4,focus:y}),e.lamp(_+(f*.1+m*.05*J)*O,.045*O,v+(m*.1-f*.05*J)*O,di,.02*O*O);return}if(d<$){let r=W+J*(w?-.18:-.2),[a,h]=[Math.sin(r),Math.cos(r)],g=Y?R(d,E+.02,E+.18):0,[b,x]=Y?[se+de*A.head,H+U*A.head]:X?[ie,oe]:[se,H],S=s(1,O,.6),T=(w?Y?s(.46,.235,g):X?.33:.36:Y?s(.25,.19,g):.24)*S,D=b*a+x*h,k=Math.sqrt(Math.max(0,D*D+M*M-b*b-x*x))-D,te=w&&(O===1||k-.022>.76*T),P=te?Math.min(T*.95+.02,k-.022):T*(w?1.1:1.5),ne=Math.min(.62,Math.atan(T/2/P)),re=(Y?w?s(.12,.064,g):s(.085,.062,g):w?.09:.08)*S*(2*P*Math.tan(ne)/T)**.7;sa.set(b+a*P,te?s(.045,.036,g)*S:function(e,t,n,r){let i=.05;if(e>t-.03)for(;i<.3&&Math.atan2(i-.057,Math.max(.01,e-t-.02))<Math.atan2(i-n,e)+r-.02;)i+=.004;return i}(P,k,re,ne),x+h*P),u.yaw=r,u.gaze.copy(sa);let Q=(X?function(t,r,a,o,c){let{you:l,t:u}=t,d=R(a,o-.09,o),f=[o+.2,o+.36],p=Math.max(...f.map(e=>K(a,e-.14,e)),0),h=.036*(R(a,f[0]-.14,f[0])-2*R(a,f[1]-.14,f[1]))*r.side,g=s(s(.2,.12,R(u,ia,o-.09)),-.002,d)+.02*p,[_,v]=[r.px+r.yk*h,r.pz-r.ys*h];n.put({x:_,y:g,z:v,yaw:r.yaw+h*3,size:r.big,open:.3+.7*(1-p),curl:.35*p,tilt:.12*(1-d)-.16*p,arm:[-r.ys*.35,1,-r.yk*.35]}),i.put(_,g,v,r.yaw,r.big);let b=ue(u,ia,o-.05),x=R(a,o+.16,o+.24);l.x=s(r.ox,r.ex,b),l.z=s(r.oz,r.ez,b),l.tempo=5,b<.8?(l.pose=j.leap,l.tempo=9,l.lift=.016*K(b,0,.8)):(l.pose=x>.3?j.rear:function(e){let{asset:t}=e.actor.model,n=to.get(t);if(!n){let[r,i,a]=t.header.landmarks.eye.c;to.set(t,n=C({py:-.6,pz:-.3,p0:-.76,p1:.3,p2:.26,p3:.24,p4:.42,short:.2,handDown:0,toMouth:1,...eo(e)?{mx:r+.42,my:i-.75,mz:a+.3}:{mx:r+.18,my:i+.68,mz:a+.35},curl:.1,hp:.2,fz:1.2,spread:.4,earBack:1,earFold:.3,breathRate:5,breath:1.3}))}return n}(l),x<.3&&!eo(l)&&l.gaze.set(l.x+Math.sin(c)*.075,0,l.z+Math.cos(c)*.075),l.wink=eo(l)?[0,0]:t.side>0?[1-x,1-R(a,o+.26,o+.32)]:[1-R(a,o+.26,o+.32),1-x],l.anim.signal.shiver=1-x,l.anim.overlay.cock=.25*x*t.side,l.puff=.5*(1-x),a>o+.3&&l.gaze.set(r.px,.05,r.pz)),t.once(`squish`,u>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`boom`,ra[t.level-1]),e.sound(`squeak`,.8),y(t,r,.8,c),e.press(m(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of f.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`paw-pat`,.8),y(t,r,.3,c)});return d-.3*p}:Y?function(t,r,a,o,c){let{you:l,t:u}=t,d=na[t.level-1]===1?[o+.27]:[o+.2,o+.35],p=Math.max(0,...d.map(e=>K(a,e-.14,e+.01))),h=R(a,o-.06,o),g=I(l),b=s(_(u,.094*g,.066*g,o-.05),-.002,h)+.015*p;if(h<.6)v(l,u);else{let e=s(1,.12,R(a,o+.07,o+.13));l.pose=ca,l.tempo=14,l.wink=[Math.max(e,p*.9),Math.max(e,p*.9)],l.anim.signal.cheeks=.8-.4*p,l.anim.talk=a<o+.12?.9:.15,l.hands(1,la),f(l,.42*h*(1-.35*p))}n.put({x:r.px,y:b,z:r.pz,yaw:r.yaw,tilt:.1*(1-h),roll:.01*Math.sin(u*61)*(1-h),size:r.big,open:s(.2,1,h)*(1-.8*p),curl:.12*(1-h)+.2*p,arm:[-r.ys*.3,1,-r.yk*.3]}),n.over(l.x,l.z,.05*l.size,h*.02*g),i.put(r.px,b,r.pz,r.yaw,r.big),t.once(`squish`,u>=o-.01,()=>{e.sound(`paw-squish`,1),e.sound(`boom`,ra[t.level-1]),e.sound(`squeak`,.8),y(t,r,1,c),e.press(m(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of d.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`squeak`,.4),e.sound(`paw-pat`,.5),y(t,r,.3,c)});return h-.35*p}:function(t,r,a,o,c){let{you:l,t:u}=t,d=I(l),f=R(a,o+.17,o+.26),p=[o+.3,o+.42],h=Math.max(...p.map(e=>K(a,e-.12,e)),0),g=R(a,o-.05,o),b=s(_(u,.108*d,.1*d,o-.05),.09*d,g)+.02*h*d-.008*f*(1-h);v(l,u),l.lift=-.007*g*l.size,f>.3&&(l.anim.signal.shiver=0,l.hands(1-.6*f,[2.2,3.3,1.8])),l.wink=a<o+.17?[.75,.75]:[.9-.8*h,.9-.8*h],l.anim.overlay.sink=-.25*f*(1-h),n.put({x:r.px,y:b,z:r.pz,yaw:r.yaw,tilt:.42,curl:-.1,size:r.big,open:s(.4,1,g),roll:.012*Math.sin(u*67)*(1-f),arm:[-r.ys*.6,1,-r.yk*.6]}),i.put(r.px,b*.6,r.pz,r.yaw,r.big),t.once(`squish`,u>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`squeak`,.6),y(t,r,.7,c),e.press(m(r.px,r.pz,r.yaw,r.big),.42)});for(let[n,r]of p.entries())t.once(`pat${n}`,a>r,()=>e.sound(`paw-pat`,.7));return .75-.3*h})(t,A,ee,E,r);p(l,s(.35,1,Q),J),l.gaze.set(B,.03,V);let ae=w?0:Math.min(.03,.25-Math.hypot(l.x,l.z));ae>0&&(l.x-=F*ae,l.z-=nt*ae),w&&o.hide(l),n.flush.value=.12,e.sunlight(r+.6*J,.5),e.dim(.12);let L=w?0:((l.x-b)*h-(l.z-x)*a)*.32,ce=w&&Y?.5*(1-g):0;c(`squash`,sa,oa.set(b+h*L+(B-b)*ce,re,x-a*L+(V-x)*ce),2*ne,{ease:9,deep:.12,focus:{x:b,y:.03,z:x}}),e.lamp(b+(a*.07-h*.03*J)*O,.055*O,x+(h*.07+a*.03*J)*O,di,.012*O*O),t.once(`purr`,d>E+.12,()=>e.sound(`paw-purr`,1));return}t.once(`lift`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep()});let rt=T((d-$)/.13);rt<1&&n.put({x:B,y:.13+.5*rt**1.2,z:V,yaw:W,size:q,open:.6,curl:.3*rt,tilt:.2*rt,arm:w?[de*.25,1,U*.25]:[-de*.35,1,-U*.35]}),r.put(B,V,W,q,t.out===`block`?.45:1);let it=X?W+J*(w?-.4:.1):w?G+.12*J:W-.25*J,[at,ot]=[Math.sin(it),Math.cos(it)];if(Y){let[n,r,i]=[$+.05,$+.33,$+.44],o=it-.3*J;t.once(`peel`,!0,()=>{u.place(B,V,o,e.arena.ground),u.grow=O});let s=T((d-n)/(r-n)),c=d<i?0:Q(d,i,i+.24),l=1-s;u.x=B+ot*.02*Math.sin(s*8)*l,u.z=V-at*.02*Math.sin(s*8)*l,u.yaw=o,u.spin=(a(o,W)+(w?0:aa*J))*l,u.roll=.55*Math.sin(s*9+.6)*l,u.pitch=.4*Math.sin(s*7)*l,u.lift=(w?.15:.1)*(1-s**1.5)+.007*q*(1-c);let p=.08+.92*L(d,i+.1,i+.14,i+.17,i+.23);u.pose=ca,u.tempo=d<i?14:6,u.hands(1,la),u.legs(1,ua),u.wink=d<r?[0,0]:[p,p],d>i?u.gaze.copy(e.camera.position):u.gaze.set(B+Math.sin(o)*.3,.02,V+Math.cos(o)*.3),c<.999&&f(u,1-c),u.lift+=.014*K(d,i,i+.13),t.once(`flop`,d>r,()=>{e.sound(`paw-pat`,.8),e.kick(26,B,V,0,.16,.16)}),t.once(`boing`,d>i,()=>e.sound(`paw-boing`,1))}else if(X){let t=R(d,$+.34,$+.46);u.x=ie,u.z=oe,u.yaw=it+.75*J,u.pose=j.rear,u.tempo=4,t<.5?u.gaze.set(B,.03,V):u.gaze.copy(e.camera.position),u.wink=[t*.55,t*.55],u.anim.talk=.5*t,u.anim.overlay.sink=-.3*t}else v(u,d),u.x=B,u.z=V,u.yaw=it+J*s(1.5,.25,R(d,$,$+.35)),u.gaze.copy(e.camera.position),u.wink=[1-R(d,$+.28,$+.36),1-R(d,$+.36,$+.44)];let Z=$+.46,st=R(d,$+.02,$+.16),ct=R(d,Z+.08,Z+.16),[lt,ut]=[l.anim.headWorld,l.anim.headForward];oa.set(lt.x+ut.x*.026*l.size,lt.y-.008*l.size,lt.z+ut.z*.026*l.size);let N=J>0?`R`:`L`,dt=[.95,.5,1.7],en=ct>.3?[1.7,-.4,-2]:z(l,oa,N);l.pose=te.proud,l.tempo=4,N===`R`?l.hands(Math.max(st,.2),en,dt):l.hands(Math.max(st,.2),dt,en),ct>.3?l.gaze.copy(e.camera.position):d>$+.18?l.gaze.copy(oa):l.gaze.set(B,.01,V),l.wink=[0,0],l.puff=.6*R(d,Z,Z+.04),l.lift=.018*K(d,Z,Z+.12),t.once(`oh`,d>Z,()=>e.sound(`gasp`,.8)),e.sunlight(G+2.1*J,.55);let tn=X&&w?.5:1,nn=[[-.115,.02],[.115,.02],[0,.125],[0,-.075]].map(([e,t])=>[B+(e*U+t*de)*q*tn,0,V+(t*U-e*de)*q*tn,.012]),rn=Y?[]:[[u.x,.045*u.size,u.z,.045*u.size]];e.frame(`print`,[...nn,...rn,[l.shown.x,.118*I(l),l.shown.z,.012],[l.shown.x,.05*D,l.shown.z,(ne(l)?.068:.034)*D]],{az:it,el:w?X?.62:.86:.8,fov:w?58:34,pad:w?.03:.05,up:w?X?-.12:-.08:0,ease:7,deep:.3}),e.lamp(u.x+at*.13,.12,u.z+ot*.13,di,.018)},after(e,t){h();let{px:n,pz:i,yaw:a,big:o}=g(e),s=1-R(t,.05,.9);return r.put(n,i,a,o,s*(e.out===`block`?.45:1)),s>.02},rest:h}}export{lo as default};