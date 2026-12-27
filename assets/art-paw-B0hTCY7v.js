import{Ai as i,Al as a,Ca as g,Ei as C,En as e,Gr as t,Ki as o,Ma as s,Nr as c,Oi as l,Ol as u,Ri as d,Rr as f,Sa as p,Ti as m,Tl as h,Ui as n,Wi as _,Zr as v,ba as y,dn as b,jl as x,kl as S,ln as r,ms as H,na as T,or as E,un as D,va as O,vn as k,wl as A,zr as j}from"./index-B1Od-C7X.js";import{p as ee,y as M}from"./duel-C5QiQSLn.js";import{t as N}from"./sim-SQSFobu0.js";import{D as L,I,J as F,K as te,L as ne,P,Q as re,T as ie,V as ae,W,Y as oe,Z as z,_ as se,d as ce,g as B,o as le,q as ue,v as V,w,z as de}from"./arts-c-vmY5L2.js";import{n as et,t as tt}from"./room-D-Fkpuqi.js";function U(e,t,n,r,i,a,o=0,s=0){let[c,l,u,d]=[Math.sin(o),Math.cos(o),Math.sin(s),Math.cos(s)],f=Math.min(r,i,a);return(o,s,p)=>{let m=o-e,h=s-t,g=p-n,_=(m*l-g*c)/r,v=m*c+g*l,y=(h*d-v*u)/i,b=(v*d+h*u)/a,x=Math.sqrt(_*_+y*y+b*b),S=Math.sqrt(_*_/(r*r)+y*y/(i*i)+b*b/(a*a));return S<1e-6?-f:x*(x-1)/S}}function R(e,t,n,r,i,a,o,s){let[c,l,u]=[i-e,a-t,o-n],d=1/(c*c+l*l+u*u);return(i,a,o)=>{let f=i-e,p=a-t,m=o-n,h=Math.min(1,Math.max(0,(f*c+p*l+m*u)*d)),g=f-c*h,_=p-l*h,v=m-u*h;return Math.sqrt(g*g+_*_+v*v)-(r+(s-r)*h)}}var G=(e,t,n)=>{let r=Math.max(0,n-Math.abs(e-t))/n;return Math.min(e,t)-r*r*n*.25},K=[[-.0865,.036,-.4,.97],[-.0345,.0865,-.11,1.03],[.0355,.088,.1,1.04],[.0875,.034,.38,.96]],nt=K.map(([e,t,n])=>[e*.76-Math.sin(n)*.012,.05,t-Math.cos(n)*.045]),q=[0,.088,-.045],J=(()=>{let[e,t]=[.86,-.3],n=Math.hypot(e,t);return[0,e/n,t/n]})(),Y=K.map(([e,t,n,r])=>{let[i,a]=[Math.sin(n),Math.cos(n)],o=U(e+i*.006,.0435,t+a*.004,.0392*r,.0365*r,.0465*r,n,.12),s=R(e-i*.01,.056,t-a*.012,.0365*r,e*.7,.092,t-.056,.042);return(e,t,n)=>G(o(e,t,n),s(e,t,n),.024)}),X=U(0,.062,-.012,.104,.049,.066),rt=U(0,.07,.012,.105,.046,.07,0,-.42),it=R(0,.09,-.022,.081,0,.19,-.066,.079),at=R(0,.19,-.066,.079,0,.98,-.34,.112),ot=K.map(([e,t,n,r])=>U(e,.0185,t,.0232*r,.0185,.0312*r,n,.03)),Z=[U(0,.021,-.002,.0475,.021,.0345),U(-.0385,.0215,-.0335,.0258,.0205,.0262,.32),U(0,.0215,-.0395,.0272,.0213,.0272),U(.0385,.0215,-.0335,.0258,.0205,.0262,-.32)],st=U(0,.142,-.1235,.0145,.0185,.0135,0,.36),ct=(e,t,n)=>{let r=Y[0](e,t,n);for(let i=1;i<4;i++)r=G(r,Y[i](e,t,n),.005);return-G(-G(-G(-G(G(X(e,t,n),rt(e,t,n),.03),Math.min(it(e,t,n),at(e,t,n)),.045),t-.0175,.016),r,.022),lt(e,t,n)-.0012,.006)},lt=(e,t,n)=>{let r=G(G(Z[1](e,t,n),Z[3](e,t,n),.004),Z[2](e,t,n),.007);return G(Z[0](e,t,n),r,.012)},ut=(e,t,n)=>{let r=9;for(let i of ot)r=Math.min(r,i(e,t,n));return r},Q=(e,t,n)=>Math.min(lt(e,t,n),st(e,t,n),ut(e,t,n)),dt=(e,t,n,r,i,a=.0012)=>{let o=e(t+a,n,r)-e(t-a,n,r),s=e(t,n+a,r)-e(t,n-a,r),c=e(t,n,r+a)-e(t,n,r-a),l=1/Math.max(1e-9,Math.hypot(o,s,c));i[0]=o*l,i[1]=s*l,i[2]=c*l};function*en(e,t,n,r,i=e=>e){let[a,o,s]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),c=new Float32Array(a*o*s),l=r*4*.95,u=Float32Array.from({length:o},(e,n)=>i(t[1]+n*r));for(let n=0;n<o;n+=4){for(let i=0;i<s;i+=4)for(let d=0;d<a;d+=4){let[f,p,m]=[Math.min(a,d+4),Math.min(o,n+4),Math.min(s,i+4)],h=(u[p-1]-u[n])/2,g=e(t[0]+(d+1.5)*r,u[n]+h,t[2]+(i+1.5)*r),_=Math.abs(g)<l+h;for(let s=i;s<m;s++)for(let i=n;i<p;i++)for(let n=d;n<f;n++)c[(s*o+i)*a+n]=_?e(t[0]+n*r,u[i],t[2]+s*r):g}yield}let d=new Int32Array(a*o*s).fill(-1),f=[],p=[],m=(e,t,n)=>(n*o+t)*a+e,h=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],g=new Float32Array(8);for(let e=0;e<s-1;e++){for(let n=0;n<o-1;n++)for(let o=0;o<a-1;o++){let a=0;for(let t=0;t<8;t++)g[t]=c[m(o+(t&1),n+(t>>1&1),e+(t>>2))],g[t]<0&&(a|=1<<t);if(!a||a===255)continue;let[s,l,u,_]=[0,0,0,0];for(let[e,t]of h){if((a>>e&1)==(a>>t&1))continue;let n=g[e]/(g[e]-g[t]);s+=(e&1)+((t&1)-(e&1))*n,l+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,u+=(e>>2)+((t>>2)-(e>>2))*n,_++}d[m(o,n,e)]=f.length/3,f.push(t[0]+(o+s/_)*r,i(t[1]+(n+l/_)*r),t[2]+(e+u/_)*r);let v=a&1;for(let[t,r,i]of[[1,2,4],[2,4,1],[4,1,2]]){if((a>>t&1)===v||(r===1||i===1?o:1)===0||(r===2||i===2?n:1)===0||(r===4||i===4?e:1)===0)continue;let s=(t,r)=>d[m(o-((t|r)&1),n-((t|r)>>1&1),e-((t|r)>>2))],[c,l,u,f]=[s(0,0),s(r,0),s(r,i),s(i,0)];v?p.push(c,l,u,c,u,f):p.push(c,u,l,c,f,u)}}e%8==7&&(yield)}let _=new Float32Array(f.length),v=[0,0,0];for(let t=0;t<f.length;t+=3)dt(e,f[t],f[t+1],f[t+2],v),_.set(v,t),t%3e3==0&&(yield);return{at:new Float32Array(f),normal:_,index:new Uint32Array(p)}}function tn(e,t,n,r){let i=rn(t,n);r[4]=x(-.012,.075,i);let a=9;for(let r=0;r<4;r++)a=Math.min(a,nn[r]=Y[r](e,t,n));let o=0;for(let e=0;e<4;e++)o+=nn[e]=Math.exp((a-nn[e])/.0065);for(let t=0;t<4;t++){let[i,,a]=nt[t],s=K[t][2];r[t]=nn[t]/o*x(-.012,.032,(e-i)*Math.sin(s)+(n-a)*Math.cos(s))*(1-r[4])}}var nn=[0,0,0,0],rn=(e,t)=>(e-q[1])*J[1]+(t-q[2])*J[2],an=(e,t,n)=>Math.min(ct(e,t,n),Q(e,t,n)),on=(e,t,n,r,i,a,o=1)=>{let s=1;for(let[c,l]of[[.005,.3],[.012,.32],[.026,.3],[.05,.22]]){let u=c*o;s-=l*Math.max(0,u-an(e+r*u,t+i*u,n+a*u))/u}return h(s)};function sn(e,t,[n,r,i],a,o,s,c=[0,0,0]){let[l,d,f]=[-J[0]*a[4],-J[1]*a[4]-.25*(1-a[4]),-J[2]*a[4]+.8*(1-a[4])];for(let e=0;e<4;e++)l+=Math.sin(K[e][2])*a[e]*1.4,f+=Math.cos(K[e][2])*a[e];if(o>0){let n=x(-.02,-.055,t),[r,i]=[e+.03*(S(e*60,t*60,5)-.5),t-.016],a=Math.max(.004,Math.hypot(r,i));l=u(l,u(r/a,-e*5,n),o),d=u(d,0,o),f=u(f,u(i/a,1,n),o)}l+=c[0],d+=c[1],f+=c[2];let p=l*n+d*r+f*i;[l,d,f]=[l-n*p,d-r*p,f-i*p];let m=1/Math.max(1e-6,Math.hypot(l,d,f));s[0]=l*m,s[1]=d*m,s[2]=f*m}var cn=(e,t)=>x(.3,-.4,t)*x(.085,.05,e),ln=[[.72,.6,.5],[.92,.89,.84]],un=[[.62,.48,.36],[.9,.8,.66]],dn=[[.5,.29,.14],[.7,.36,.13]],er=[[.32,.13,.05],[.4,.125,.026]];function tr(e,t,n,r,i,a){let o=rn(t,n),s=Math.atan2(e,(n-q[2])*J[1]-(t-q[1])*J[2]),[c,l]=[Math.sin(s),Math.cos(s)],d=.112+.05*(S(c*1.6+4,l*1.6,1.5)-.5)+.02*(S(c*6,l*6+9,o*30)-.5),f=x(d-.007,d+.009,o),p=o/.062+.55*S(c*1.4,l*1.4+5,o*7)+.16*c,m=Math.abs(p-Math.floor(p)-.5)*2,h=x(.4,.66,m)*x(.26,.46,S(c*2.1+7,l*2.1,o*15));for(let e=0;e<3;e++){let t=u(ln[i][e],un[i][e],r);a[e]=u(t,u(dn[i][e],er[i][e],h),f)}}var nr=512;function rr(e){let[t,n]=[1/0,-1/0];for(let r of e)[t,n]=[Math.min(t,r),Math.max(n,r)];let r=e=>Math.floor((e-t)/(n-t)*4095),i=new Uint32Array(4097);for(let t of e)i[r(t)+1]++;for(let e=0;e<4096;e++)i[e+1]+=i[e];let a=new Uint32Array(e.length);for(let t=0;t<e.length;t++)a[i[r(e[t])]++]=t;return a}function*ir(e,t,n){let r=yield*en(ct,[-.15,-.004,-.46],[.15,.405,.16],e,e=>e<.15?e:.15+(e-.15)*3.2),i=yield*en((e,t,n)=>Math.max(Q(e,t,n),t-.165),[-.125,-.004,-.146],[.125,.168,.13],e*.62),[o,s]=[r.at.length/3,i.at.length/3],c=new Float32Array((o+s)*3),l=new Float32Array((o+s)*3);c.set(r.at),c.set(i.at,o*3),l.set(r.normal),l.set(i.normal,o*3);let d=new Uint8Array((o+s)*4),p=new Uint8Array((o+s)*4),m=new Uint8Array((o+s)*4),g=new Int8Array((o+s)*4),_=[0,0,0],v=[0,0,0,0,0],y=[0,0,0],b=new Uint8Array(o+s);for(let e=0;e<o+s;e++){let[t,n,r]=[c[e*3],c[e*3+1],c[e*3+2]],[i,a,s]=[l[e*3],l[e*3+1],l[e*3+2]],u=e>=o;tn(t,n,r,v);let f=u?ct(t,n,r):Q(t,n,r);b[e]=+(f<-.005);for(let t=0;t<4;t++)d[e*4+t]=Math.round(v[t]*255);p[e*4]=u?255:0,p[e*4+1]=Math.round(v[4]*255),p[e*4+2]=Math.round(on(t,n,r,i,a,s)*255),p[e*4+3]=Math.round((u?x(-.001,.0085,f):x(.014,.001,f))*255),tr(t,n,r,u?0:ar(t,n,r,a),0,y);for(let t=0;t<3;t++)m[e*4+t]=Math.round(Math.sqrt(y[t])*255);sn(t,r,[i,a,s],v,cn(n,a),_);for(let t=0;t<3;t++)g[e*4+t]=Math.round(_[t]*127);e%1500==0&&(yield)}let C=[];for(let[e,t]of[[r.index,0],[i.index,o]])for(let n=0;n<e.length;n+=3){let[r,i,a]=[e[n]+t,e[n+1]+t,e[n+2]+t];b[r]&&b[i]&&b[a]||C.push(r,i,a)}let H=new j;H.setAttribute(`position`,new f(c,3)),H.setAttribute(`normal`,new f(l,3)),H.setAttribute(`aToes`,new f(d,4,!0)),H.setAttribute(`aOwn`,new f(p,4,!0)),H.setAttribute(`aInk`,new f(m,4,!0)),H.setAttribute(`aNap`,new f(g,4,!0)),H.setIndex(C);let T=a(41),E=new Float64Array(r.index.length/3),D=0;for(let e=0;e<E.length;e++){let[t,n,i]=[r.index[e*3]*3,r.index[e*3+1]*3,r.index[e*3+2]*3],[a,o,s]=[r.at[n]-r.at[t],r.at[n+1]-r.at[t+1],r.at[n+2]-r.at[t+2]],[c,l,d]=[r.at[i]-r.at[t],r.at[i+1]-r.at[t+1],r.at[i+2]-r.at[t+2]],f=Math.hypot(o*d-s*l,s*c-a*d,a*l-o*c),p=rn(r.at[t+1],r.at[t+2]),m=Q((r.at[t]+r.at[n]+r.at[i])/3,(r.at[t+1]+r.at[n+1]+r.at[i+1])/3,(r.at[t+2]+r.at[n+2]+r.at[i+2])/3);D+=f*u(1,.2,x(.06,.4,p))*(m<0?0:1),E[e]=D}let O=new Uint32Array(nr*3*Math.ceil(t/nr)*4),k=new Float32Array(O.buffer),A=new Uint8Array(O.buffer),ee=new Int8Array(O.buffer),[M,N]=[new Float32Array(t),new Float32Array(t)],L=(e,t)=>ee[e]=Math.round(h(t,-1,1)*127),I=(e,t)=>A[e]=Math.round(h(t)*255),F=0;for(let e=0;e<t;e++){let i=(e+T.next())/t*D;for(;F<E.length-1&&E[F]<i;)F++;let[a,o,s]=[r.index[F*3]*3,r.index[F*3+1]*3,r.index[F*3+2]*3],[c,l]=[T.next(),T.next()];c+l>1&&([c,l]=[1-c,1-l]);let d=(e,t)=>e[a+t]*(1-c-l)+e[o+t]*c+e[s+t]*l,[f,p,m]=[d(r.at,0),d(r.at,1),d(r.at,2)];for(let e=0;e<6&&Q(f,p,m)<4e-4;e++)[c,l]=[T.next(),T.next()],c+l>1&&([c,l]=[1-c,1-l]),[f,p,m]=[d(r.at,0),d(r.at,1),d(r.at,2)];let[g,b,C]=[d(r.normal,0),d(r.normal,1),d(r.normal,2)],H=1/Math.hypot(g,b,C);[g,b,C]=[g*H,b*H,C*H],tn(f,p,m,v);let[O,A,j,ee]=[T.next(),T.next(),T.next(),T.next()],te=rn(p,m),ne=x(.08,.45,te),P=cn(p,b),re=on(f,p,m,g,b,C,1.6),ie=Q(f,p,m),ae=x(.012,.001,ie)*x(.09,.05,p),W=ar(f,p,m,b),[oe,z,se]=[S(f*42,p*42,m*42+3)-.5,S(f*42+9,p*42,m*42)-.5,S(f*42,p*42+7,m*42)-.5],ce=.2+1.1*W+.3*P,B=.24+.18*Math.max(P,W);sn(f,m,[g,b,C],v,P,_,[oe*ce+(O-.5)*B,z*ce+(A-.5)*B,se*ce+(j-.5)*B]);let[le,ue,V]=_,w=u(u(u(.025,.0185,P),.0235,W),.0125,ae*(1-W))*u(1,1.5,ne)*u(.72,1.22,ee);w*=u(1,u(.5,1,x(.2,.65,re)),1-P);let de=h(u(u(.1,.42,P),.7,W)+(A-.5)*.18),et=w;if(ie<.035&&j>.12){let e=u(1.25,.5,de),[t,n]=[Math.cos(e),Math.sin(e)];for(let e=0;e<4&&Q(f+(g*t+le*n)*w,p+(b*t+ue*n)*w,m+(C*t+V*n)*w)<.0012;e++)w*=.72}let tt=u(.0011,.0024,ne)*u(.75,1.3,j)*n*u(.4,1,w/et),U=u(.0078,.015,ne),[R,G,K]=[Math.floor(f/U),Math.floor(p/U),Math.floor(m/U)],nt=e=>S(R*7.31+e*3.1,G*5.77+e,K*9.13-e),q=[(R+nt(1))*U-f,(G+nt(2))*U-p,(K+nt(3))*U-m];M[e]=p,N[e]=-m;let J=e*12;k.set([f,p,m,w],J);let Y=J*4+16;L(Y,g),L(Y+1,b),L(Y+2,C),L(Y+3,T.next()*2-1),L(Y+4,le),L(Y+5,ue),L(Y+6,V),L(Y+7,de);for(let e=0;e<4;e++)I(Y+8+e,v[e]);tr(f,p,m,W,0,y);for(let e=0;e<3;e++)I(Y+12+e,Math.sqrt(y[e]));let X=.62*S(f*105,p*105,m*105)+.38*S(f*260+5,p*260,m*260);I(Y+15,re*u(.62,1,x(.28,.66,X)));for(let e=0;e<3;e++)L(Y+16+e,q[e]/.016);L(Y+19,u(u(.3,.5,P),.75,W)),tr(f+le*w*.6,p+ue*w*.6,m+V*w*.6,W,1,y);let rt=u(.8,1.08,O)*.9;for(let e=0;e<3;e++)I(Y+20+e,Math.sqrt(Math.min(1,y[e]*rt)));I(Y+23,v[4]),I(Y+24,tt/.008),I(Y+25,W),I(Y+26,P),I(Y+27,ae),e%1200==0&&(yield)}return{geometry:H,strands:O,lines:[rr(M),rr(N)]}}var ar=(e,t,n,r)=>x(.25,-.35,r)*x(.05,.03,t)*x(-.03,.02,n)*x(.108,.082,n)*x(.075,.045,Math.abs(e))*x(.0015,.008,Q(e,t,n)),or=`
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
`,[cr,lr,ur,dr,ei]=[new n,new n,new p,new p,new p],[ti,ni,ri]=[new p(1,0,0),new p(0,1,0),new p(0,0,1)],[ii,ai]=[new m,new m],oi=new p(...J),si=class e{skin;fur;bones=Array.from({length:6},()=>new m().makeTranslation(0,-9,0));u={uPaw:{value:this.bones},uFloor:{value:new g(0,.0022,.55,0)},uLump:{value:new g(0,0,.05,0)}};flush={value:0};kit;constructor(e,t,{geometry:n,strands:r,lines:a}){this.kit=e;let s=e.keep(new i({roughness:.9}));s.userData.paw=this.u,s.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u,{uFlush:this.flush}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
          attribute vec4 aToes, aOwn, aInk, aNap; varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed;
          ${or}`).replace(`#include <beginnormal_vertex>`,`
          mat4 paw = pawSkin(aToes, aOwn.y);
          vec3 objectNormal = normalize(mat3(paw)*normal);
          float pressed; vec3 placed = pawPress((paw*vec4(position, 1.)).xyz, objectNormal, pressed);
          objectNormal = normalize(mix(objectNormal, vec3(0., -1., 0.), pressed*.8*step(objectNormal.y, 0.)));
          vRest = position; vOwn = aOwn; vInk = aInk.rgb*aInk.rgb; vNap = aNap.xyz; vPressed = pressed;`).replace(`#include <begin_vertex>`,`vec3 transformed = placed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest, vInk, vNap; varying vec4 vOwn; varying float vPressed; uniform float uFlush; uniform vec4 uFloor;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${E}`).replace(`#include <color_fragment>`,`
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
          reflectedLight.indirectDiffuse += blood*uFlush*(.35 + .65*pow(1. - abs(dot(normal, geometryViewDir)), 2.));`)},s.customProgramCacheKey=()=>`duel-paw`,this.skin=e.add(new C(e.keep(n),s)),this.skin.frustumCulled=!1,this.skin.castShadow=this.skin.receiveShadow=!0;let u=e.keep(new l({depthPacking:_}));u.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aToes, aOwn;
${or}`).replace(`#include <begin_vertex>`,`mat4 paw = pawSkin(aToes, aOwn.y); float pressed; vec3 transformed = pawPress((paw*vec4(position, 1.)).xyz, normalize(mat3(paw)*normal), pressed);`)},u.customProgramCacheKey=()=>`duel-paw-shade`,this.skin.customDepthMaterial=u;let d=e.keep(new v(r,nr*3,r.length/4/(nr*3),o,y));d.internalFormat=`RGBA32UI`,d.needsUpdate=!0;let m=e.low?2:3,h=t.actor.model.hair,x=e.keep(new T({vertexShader:sr,fragmentShader:h.meshes[0].material.fragmentShader,lights:!0,side:2,alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...O.clone(c.lights),...this.u,uStrand:{value:d},uKnots:{value:new p(m*2+1,1/(m*2+1),1/m)},uHeight:{value:900},uSway:{value:new p},uSH:{value:e.arena.ambient.c},uPool:{value:b},uCover:{value:D},uSpark:{value:k.at},uSparkLit:{value:k.color},uGlint:{value:new g(.05,110,.9,7)}}}));this.fur=e.add(new C(e.keep(function(e,t){let n=t*2+1,r=new Uint32Array(e.length*e[0].length*(t*2-1)*3),i=0;for(let a of e)for(let e of a)for(let a=0,o=e*n;a<t;a++,o+=2)r[i++]=o,r[i++]=o+1,a<t-1&&(r[i++]=o+3,r[i++]=o,r[i++]=o+3),r[i++]=o+2;let a=new j;return a.setIndex(new f(r,1)),a}(a,m)),x)),this.fur.frustumCulled=!1,this.fur.renderOrder=-19,this.skin.renderOrder=-18,this.fur.receiveShadow=!0}static async make(t,n){let{low:r,rich:i}=t;return new e(t,n,await s(r?ir(.0075,9e3,2.6):i<1?ir(.0055,3e4,1.4):ir(.0048,56e3,1)))}put(e){let{bones:t}=this;this.skin.visible=this.fur.visible=!0,this.shown(!0),this.fur.material.uniforms.uHeight.value=this.kit.stage.inner.y,li(e,cr);let n=t[4].compose(dr.set(e.x,e.y,e.z),cr,ur.setScalar(e.size)),[r,i]=[e.open??0,e.curl??0];for(let e=0;e<4;e++){let a=K[e][2];lr.setFromAxisAngle(ni,a*.62*r).multiply(ci.setFromAxisAngle(ei.set(Math.cos(a),0,-Math.sin(a)),i)),ui(n,nt[e],lr,t[e])}e.arm?(dr.set(...e.arm).normalize().applyQuaternion(li(e,cr).invert()),lr.setFromUnitVectors(oi,dr)):lr.identity(),ui(n,q,lr,t[5]),dr.copy(this.kit.arena.camera.position).applyMatrix4(ii.copy(n).invert());let a=this.fur.geometry.index.count/2;this.fur.geometry.setDrawRange(dr.z>-dr.y?a:0,a)}shown(e){let t=this.skin.material;t.colorWrite=t.depthWrite=e}ghost(){this.fur.visible=!1,this.shown(!1)}over(e,t,n,r){this.u.uLump.value.set(e,t,n,r)}sway(e,t,n){this.fur.material.uniforms.uSway.value.set(e,t,n)}at(e,t,n,r,i=4){return r.set(e,t,n).applyMatrix4(this.bones[i])}hide(){this.skin.visible=this.fur.visible=!1,this.u.uLump.value.w=0,this.flush.value=0,this.sway(0,0,0)}},ci=new n,li=(e,t)=>t.setFromAxisAngle(ni,e.yaw).multiply(lr.setFromAxisAngle(ti,-(e.tilt??0))).multiply(lr.setFromAxisAngle(ri,e.roll??0)).multiply(lr.setFromAxisAngle(ni,e.spin??0));function ui(e,[t,n,r],i,a){ii.makeTranslation(t,n,r).multiply(ai.makeRotationFromQuaternion(i)).multiply(ai.makeTranslation(-t,-n,-r)),a.multiplyMatrices(e,ii)}var di=new t(`#ffd9a8`),ea=new t(`#cdb799`),ta=[.95,1.06,1.18],na=[1,2,2],ra=[.5,.75,1],[ia,$]=[1.84,2.54],aa=Math.PI*2,[oa,sa]=[new p,new p],ca=H({py:-1.12,p0:-.04,p1:.08,p2:.04,p3:.1,p4:0,flat:1,spread:.62,tuck:-.9,fz:-.6,earBack:.5,earFold:.25,lid:.5,jaw:.16,breathRate:1.4,breath:1.2}),[la,ua]=[[2.5,-.9,2.6],[2.2,.2,-1.2]],da=H({py:-.45,pz:-.05,p0:-.86,p1:.16,p2:.2,p3:.12,p4:.2,short:.14,handDown:0,hx:1.4,hy:1.6,hz:3,curl:0,hp:-.6,fz:1,spread:.4,earBack:.85,breathRate:4,breath:1.4}),eo=e=>e.actor.species.id===`dwarf-hamster`,to=new WeakMap,no=.0105,ro=N-.018,[io,ao]=[-.172,-.132];function*oo(e){let[t,n]=[Math.round(.344/e)+1,Math.round(.312/e)+1],[r,i,a]=[new Float32Array(t*n),new Float32Array(t*n).fill(1),new Uint8Array(t*n)],o=new Float32Array(t*n*3),s=new Float32Array(t*n*3);for(let c=0;c<n;c++){for(let n=0;n<t;n++){let[l,d,f]=[io+n*e,ao+c*e,c*t+n],p=.8+.42*S(l*70,d*70,3),m=Q(l,no,d);if(a[f]=+(m<.05),s[f*3+2]=x(.042,.02,m),m>0)r[f]=no*(1+m/.006*.34*Math.exp(1-m/.006))*x(.052,.012,m)*p;else{let e=0;for(let t=0;t<9;t++){let t=Q(l,e,d);if(t<1e-4)break;e+=t}r[f]=no*h(e/no)**1.25*u(1,p,.5),i[f]=1-.55*Math.exp(m/.007)}o.set([l,r[f],d],f*3)}c%6==5&&(yield)}let c=[];for(let i=0;i<n;i++)for(let o=0;o<t;o++){let l=i*t+o;s[l*3]=(r[i*t+Math.min(t-1,o+1)]-r[i*t+Math.max(0,o-1)])/(2*e),s[l*3+1]=(r[Math.min(n-1,i+1)*t+o]-r[Math.max(0,i-1)*t+o])/(2*e),i<n-1&&o<t-1&&a[l]+a[l+1]+a[l+t]+a[l+t+1]&&c.push(l,l+t,l+t+1,l,l+t+1,l+1)}let l=new j;return l.setAttribute(`position`,new f(o,3)),l.setAttribute(`normal`,new f(Float32Array.from({length:o.length},(e,t)=>+(t%3==1)),3)),l.setAttribute(`aSlope`,new f(s,3)),l.setAttribute(`aPit`,new f(i,1)),l.setIndex(c),{geometry:l,high:r,nx:t,nz:n,step:e}}var so=class{mesh;mould;rise={value:0};ground;flat;constructor(e,t){this.mould=t,this.ground=e.arena.ground,this.flat=e.arena.ground.height;let n=e.scene.children.find(e=>e.isMesh&&e.geometry.type===`CircleGeometry`)?.material,r=e.keep(n?n.clone():new i({color:`#a89a85`}));r.onBeforeCompile=(e,t)=>{n?.onBeforeCompile(e,t),e.uniforms.uRise=this.rise,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uRise; attribute vec3 aSlope; attribute float aPit; varying vec4 vHill;`).replace(`#include <begin_vertex>`,`
          // 木板裡面才有沙，再過去就沉到石板底下
          float toEdge = length((modelMatrix*vec4(position, 1.)).xz), pile = uRise*(1. - smoothstep(${ro.toFixed(3)}, ${N.toFixed(3)}, toEdge));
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
          reflectedLight.directDiffuse *= mix(1., vHill.z, .35);`)},r.customProgramCacheKey=()=>`duel-paw-print`,this.mesh=e.add(new C(e.keep(t.geometry),r)),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=!e.low,this.mesh.userData.sketch=[.62,.52,.4]}put(e,t,n,r,i){let{mesh:a,ground:o,mould:{high:s,nx:c,nz:l,step:d}}=this;a.visible=i>.02,a.position.set(e,0,t),a.rotation.y=n,a.scale.setScalar(r),this.rise.value=i;let[f,p]=[Math.sin(n)/r,Math.cos(n)/r];o.height=(n=0,a=0)=>{let[o,m]=[n-e,a-t],[h,g]=[(o*p-m*f-io)/d,(o*f+m*p-ao)/d],[_,v]=[Math.floor(h),Math.floor(g)];if(_<0||v<0||_>=c-1||v>=l-1)return 0;let[y,b,S]=[h-_,g-v,v*c+_];return u(u(s[S],s[S+1],y),u(s[S+c],s[S+c+1],y),b)*r*i*(1-x(ro,N,Math.hypot(n,a)))}}hide(){this.mesh.visible=!1,this.ground.height=this.flat}},co=class{mesh;u={uUnder:{value:new g(0,0,0,0)}};constructor(e){this.mesh=e.add(new C(e.keep(new d(.62,.62).rotateX(-Math.PI/2)),e.keep(new T({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:this.u,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform vec4 uUnder; varying vec2 vP;
        float blob(vec2 c, vec2 r){ return smoothstep(1.25, .35, length((vP - c)/(r + uUnder.x*.8))); }
        void main(){
          vec2 toe = vec2(.042, .05);
          float tips = max(max(blob(vec2(-.0865, .04), toe), blob(vec2(-.0345, .088), toe)), max(blob(vec2(.0355, .09), toe), blob(vec2(.0875, .038), toe)));
          float k = 1. - (1. - blob(vec2(0., -.018), vec2(.11, .085)))*(1. - .8*tips);
          gl_FragColor = vec4(mix(vec3(1.), vec3(.1, .075, .06), k*uUnder.y), 1.);
        }`})))),this.mesh.renderOrder=1,this.mesh.userData.skip=!0}put(e,t,n,r,i){this.mesh.visible=!0,this.mesh.position.set(e,.0012,n),this.mesh.rotation.y=r,this.mesh.scale.setScalar(i);let a=Math.max(0,t)/i;this.u.uUnder.value.set(a,.85*Math.exp(-a*9),0,0)}};async function lo(e,t){e.voice(`paw-loom`,.16,()=>{let[e,t]=[B(950),B(275)];return se(1.3,(n,r)=>(e(V())-t(V()))*Math.sin(Math.PI*Math.min(1,r*1.05))**1.5)}),e.voice(`paw-press`,.16,()=>{let[e,t,n]=[B(440),B(1150),B(170)];return se(.92,(r,i)=>{let a=V(),o=.8+.2*Math.sin(aa*7*r);return(e(a)*1.5*o+t(a)*.5*i-n(a)*1.5)*(.12+.88*i**1.7)*Math.min(1,r/.05,(1-i)*16)})}),e.voice(`paw-squish`,.144,w(.5,[`pad`,0,1,.77],[`pat`,14,.62,.91],[`air`,44,.35,.9])),e.voice(`paw-purr`,.078,ie(1.5,[`mat`])),e.voice(`paw-pat`,.117,w(.26,[`pad`,0,.92,1.02],[`flap`,7,.66],[`sand`,24,.27,.8])),e.voice(`paw-boing`,.099,w(.34,[`cork`,0,.51,.83],[`pat`,8,.74,.88],[`flap`,112,.42,1.15]));let n=await si.make(e,t),r=new so(e,await s(oo(e.low?.0045:e.rich<1?.003:.0023))),i=new co(e),a=new ee;function o(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}let c=(t,n,r,i,a,o,s,c,l,u=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:l*(.75+Math.random()*.5),size:s,grow:u,color:ea,power:.4,opacity:c,drag:2.4,spin:.8-Math.random()*1.6}),l=new Map;function d(e,t){let n=e.actor.model.group.scale,r=l.get(e)??n.x;l.set(e,r),n.set(r*(1+.3*t),r*(1-.7*t),r*(1+.14*t))}function f(e,t,n){e.pose=L.proud,e.tempo=4;let r=[u(1.9,1.1,t),u(3.3,-.4,t),u(1.9,5,t)],i=[.95,.5,1.7];n>0?e.hands(1,r,i):e.hands(1,i,r)}function p(e,t,n,r){let[i,a]=[Math.sin(n),Math.cos(n)],o=(o,s,c,l,u)=>({x:e+(o*a+s*i)*r,z:t+(s*a-o*i)*r,r:c*r,thin:l,angle:n+u});return[...K.map(([e,t,n,r])=>o(e,t,.027*r,.76,n)),o(0,-.002,.042,.72,Math.PI/2),o(-.0385,-.0335,.0225,.98,.32),o(0,-.0395,.0235,1,0),o(.0385,-.0335,.0225,.98,-.32)]}let m=()=>{a.back(),function(){for(let[e,t]of l)e.actor.model.group.scale.setScalar(t);l.clear()}(),n.hide(),i.mesh.visible=!1,r.hide()};function g(e){let{you:t,view:n,tall:r}=e,[i,a]=e.to[e.i],[o,s]=e.to[e.j],c=Math.atan2(o-i,s-a),[l,u]=[e.out===`hit`,e.out===`dodge`],d=ta[e.level-1]*h(1+(W(t)-1)*.4,.92,1.5),f=u?.2*d:l?.04*d:0,p=u?1.05:r?Math.PI:1.45,m=N-.105*d,g=(u?[0,.2,-.2,.4,-.4,.65,.9,1.2]:[0]).flatMap(e=>[n,-n].map(t=>{let i=c+t*(p+e),[a,l]=[Math.sin(i),Math.cos(i)],[d,h]=[o-a*f,s-l*f],g=o*a+s*l;return{side:t,yaw:i,ys:a,yk:l,px:d,pz:h,score:Math.min(u&&!r?0:.33,Math.sqrt(Math.max(0,g*g+(N-.02)**2-o*o-s*s))-g)-1.5*Math.max(0,Math.hypot(d,h)-m)-.07*Math.abs(e)+(t===n?.02:0)}})).reduce((e,t)=>t.score>e.score?t:e),_=Math.hypot(g.px,g.pz);_>m&&(g.px*=m/_,g.pz*=m/_);let v=.046*t.size*(ne(t)?1.35:1),y=l?.152*d-v+.028*(t.grow-1):.035*d;return{...g,ex:o,ez:s,ox:g.px+g.ys*y,oz:g.pz+g.yk*y,way:c,ws:Math.sin(c),wk:Math.cos(c),big:d,head:v}}let _=(e,t,n,r)=>u(u(.2,t,z(e,ia,ia+.11)),n,z(e,ia+.11,r));function v(e,t){e.pose=da,e.tempo=5,e.hands(1,[2.2,3.3,1.8]),e.wink=[.3,.3],e.anim.talk=.7,e.anim.nuzzle.z=.05*Math.sin(t*47),e.anim.signal.shiver=.6}function y(t,n,r,i){e.shake(.55*r),e.jolt((.28+.14*t.level)*r),e.arena.excite=Math.max(e.arena.excite,.8*r),r>.6&&e.ring(n.px,n.pz,di,{speed:.9,far:.5,power:.35,wide:.05,push:.9}),function(t,n,r,i,a){for(let a=0;a<9;a++){let o=a/9*aa;e.kick(Math.round(6+30*i),t+Math.sin(o)*.1*r,n+Math.cos(o)*.1*r,o,.3+.35*i,.24+.22*i,.9)}for(let o=0;o<18*i*e.rich+3;o++){let e=a+.95+o*2.4%(aa-1.9),s=.115*r;c(t+Math.sin(e)*s,.005,n+Math.cos(e)*s,Math.sin(e)*(.24+.3*i),.04,Math.cos(e)*(.24+.3*i),.008,.26,.6)}}(n.px,n.pz,n.big,r*(.8+.2*t.level),i)}return{linger:2.4,play(t){let{me:s,you:c,t:l,dir:b,view:x,level:S,tall:C}=t,T=t.land[1];m();let[E,D]=[s.grow,c.grow],O=F([0,1],[T+.01,.12],[T+.09,1])(t),k=ce(t,e,{tint:di,glow:.0046,dark:.55,ownOmen:!0,el:.02});if(l<.5){let r=b+x*(C?.55:Math.PI/2),[i,a]=[Math.sin(r),Math.cos(r)],d=u(1,Math.max(E,D),.6),[f,p]=[t.from[t.i],t.from[t.j]],[m,h]=[tt(E,f,p[0],p[1]),tt(D,p,f[0],f[1])],[g,_]=[(m[0]+h[0])/2,(m[1]+h[1])/2];e.sunlight(r);let v=e.arena.key.position,y=.657-.17*(d-1),H=-x*u(.55,0,z(l,.02,.4))*d,[T,O]=[0,1].map(e=>(m[e]*E+h[e]*D)/(E+D)),k=!0;t.once(`turn`,!0,()=>k=!1),k&&(n.put({x:T+v.x*y+i*.02+a*H,y:v.y*y,z:O+v.z*y+a*.02-i*H,yaw:r+H*1.2,size:(C?1.04:1.35)*(.87+.07*S)*d,open:.7,arm:[v.x,v.y,v.z]}),n.ghost());let A=z(l,.1,.2);for(let t of[s,c])t.pose=A>.1?M.rear:M.ready,t.tempo=3.4,t.gaze.copy(e.camera.position),t.anim.nuzzle.x=-.2*A,t.puff=.2*A,t.anim.signal.sniff=0;let j=.66*d;o(`omen`,{x:g+i*Math.cos(1.12)*j,y:.03+Math.sin(1.12)*j,z:_+a*Math.cos(1.12)*j},{x:g,y:.03,z:_},C?.78:.5,{ease:5,deep:.3}),t.once(`loom`,!0,()=>e.sound(`paw-loom`,1));return}if(k<1){e.sunlight(s.shown.yaw+.5*x),f(s,0,x),s.gaze.copy(e.camera.position),c.pose=M.rear,c.gaze.set(c.shown.x,.4,c.shown.z),C&&(P(t,.1),a.hide(c));return}ae(t,`me`,1),ae(t,`you`,1);let j=g(t),{ex:ee,ez:ie,ox:W,oz:se,px:B,pz:V,ys:w,yk:U,yaw:R,way:G,ws:K,wk:nt,big:q,side:J}=j,[Y,X]=[t.out===`hit`,t.out===`dodge`];if(c.x=W,c.z=se,t.once(`pin`,!0,()=>c.aside(0,0,!0)),c.pinned=!0,l<T&&e.hush(),t.once(`press`,!0,()=>e.sound(`paw-press`,1)),l<ia){let r=(l-le)/(ia-le),i=r*r*(3-2*r),d=R+.3*J,[p,m]=[Math.sin(d),Math.cos(d)],h=(C?.17:.19)*D,g=D>1?Math.max(0,h-et(W,se,d)):0,[_,v]=[W-p*g,se-m*g];c.x=_,c.z=v,f(s,.3,J),a.hide(s),c.yaw=d-J;let y=c.anim.headWorld;c.pose=r>.55?da:M.rear,c.tempo=3,c.gaze.set(y.x+Math.sin(c.yaw)*.08,y.y+.3,y.z+Math.cos(c.yaw)*.08),c.anim.nuzzle.x=-.25,c.anim.talk=.7*z(r,.25,.45),c.anim.signal.shiver=z(r,.4,.8),c.wink=[0,0],r>.55&&c.hands(z(r,.6,.85),[2.2,3.3,1.8]),t.once(`eep`,r>.4,()=>e.sound(`squeak`,.7));let b=(C?u(.42,.14,i):u(.3,.135,i))+.108*(D-1),x=(C?u(.02,.03,i):u(-.05,0,i))*D;n.put({x:_+p*x,y:b,z:v+m*x,yaw:d,tilt:C?u(.75,.35,i):u(.95,.5,i),roll:.12*J*(1-i),size:q,open:u(.1,1,z(r,.1,.75)),curl:u(.15,-.12,z(r,.1,.7)),arm:[-p*.5,1,-m*.5]}),n.sway(0,.25,0),n.flush.value=.3,e.sunlight(d+.7*J,1),e.dim(.35),sa.set(_+p*h,.016*D,v+m*h);let S=C?.62:.46;o(`sky`,sa,oa.set(sa.x-p*Math.cos(S),sa.y+Math.sin(S),sa.z-m*Math.cos(S)),C?1.36:1.08,{ease:20,deep:.4,focus:y}),e.lamp(_+(p*.1+m*.05*J)*D,.045*D,v+(m*.1-p*.05*J)*D,di,.02*D*D);return}if(l<$){let r=R+J*(C?-.18:-.2),[m,h]=[Math.sin(r),Math.cos(r)],g=Y?z(l,T+.02,T+.18):0,[b,x]=Y?[W+w*j.head,se+U*j.head]:X?[ee,ie]:[W,se],S=u(1,D,.6),E=(C?Y?u(.46,.235,g):X?.33:.36:Y?u(.25,.19,g):.24)*S,k=b*m+x*h,A=Math.sqrt(Math.max(0,k*k+N*N-b*b-x*x))-k,L=C&&(D===1||A-.022>.76*E),F=L?Math.min(E*.95+.02,A-.022):E*(C?1.1:1.5),ne=Math.min(.62,Math.atan(E/2/F)),P=(Y?C?u(.12,.064,g):u(.085,.062,g):C?.09:.08)*S*(2*F*Math.tan(ne)/E)**.7;sa.set(b+m*F,L?u(.045,.036,g)*S:function(e,t,n,r){let i=.05;if(e>t-.03)for(;i<.3&&Math.atan2(i-.057,Math.max(.01,e-t-.02))<Math.atan2(i-n,e)+r-.02;)i+=.004;return i}(F,A,P,ne),x+h*F),c.yaw=r,c.gaze.copy(sa);let re=(X?function(t,r,a,o,s){let{you:c,t:l}=t,d=z(a,o-.09,o),f=[o+.2,o+.36],m=Math.max(...f.map(e=>te(a,e-.14,e)),0),h=.036*(z(a,f[0]-.14,f[0])-2*z(a,f[1]-.14,f[1]))*r.side,g=u(u(.2,.12,z(l,ia,o-.09)),-.002,d)+.02*m,[_,v]=[r.px+r.yk*h,r.pz-r.ys*h];n.put({x:_,y:g,z:v,yaw:r.yaw+h*3,size:r.big,open:.3+.7*(1-m),curl:.35*m,tilt:.12*(1-d)-.16*m,arm:[-r.ys*.35,1,-r.yk*.35]}),i.put(_,g,v,r.yaw,r.big);let b=ue(l,ia,o-.05),x=z(a,o+.16,o+.24);c.x=u(r.ox,r.ex,b),c.z=u(r.oz,r.ez,b),c.tempo=5,b<.8?(c.pose=M.leap,c.tempo=9,c.lift=.016*te(b,0,.8)):(c.pose=x>.3?M.rear:function(e){let{asset:t}=e.actor.model,n=to.get(t);if(!n){let[r,i,a]=t.header.landmarks.eye.c;to.set(t,n=H({py:-.6,pz:-.3,p0:-.76,p1:.3,p2:.26,p3:.24,p4:.42,short:.2,handDown:0,toMouth:1,...eo(e)?{mx:r+.42,my:i-.75,mz:a+.3}:{mx:r+.18,my:i+.68,mz:a+.35},curl:.1,hp:.2,fz:1.2,spread:.4,earBack:1,earFold:.3,breathRate:5,breath:1.3}))}return n}(c),x<.3&&!eo(c)&&c.gaze.set(c.x+Math.sin(s)*.075,0,c.z+Math.cos(s)*.075),c.wink=eo(c)?[0,0]:t.side>0?[1-x,1-z(a,o+.26,o+.32)]:[1-z(a,o+.26,o+.32),1-x],c.anim.signal.shiver=1-x,c.anim.overlay.cock=.25*x*t.side,c.puff=.5*(1-x),a>o+.3&&c.gaze.set(r.px,.05,r.pz)),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`boom`,ra[t.level-1]),e.sound(`squeak`,.8),y(t,r,.8,s),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of f.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`paw-pat`,.8),y(t,r,.3,s)});return d-.3*m}:Y?function(t,r,a,o,s){let{you:c,t:l}=t,f=na[t.level-1]===1?[o+.27]:[o+.2,o+.35],m=Math.max(0,...f.map(e=>te(a,e-.14,e+.01))),h=z(a,o-.06,o),g=I(c),b=u(_(l,.094*g,.066*g,o-.05),-.002,h)+.015*m;if(h<.6)v(c,l);else{let e=u(1,.12,z(a,o+.07,o+.13));c.pose=ca,c.tempo=14,c.wink=[Math.max(e,m*.9),Math.max(e,m*.9)],c.anim.signal.cheeks=.8-.4*m,c.anim.talk=a<o+.12?.9:.15,c.hands(1,la),d(c,.42*h*(1-.35*m))}n.put({x:r.px,y:b,z:r.pz,yaw:r.yaw,tilt:.1*(1-h),roll:.01*Math.sin(l*61)*(1-h),size:r.big,open:u(.2,1,h)*(1-.8*m),curl:.12*(1-h)+.2*m,arm:[-r.ys*.3,1,-r.yk*.3]}),n.over(c.x,c.z,.05*c.size,h*.02*g),i.put(r.px,b,r.pz,r.yaw,r.big),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-squish`,1),e.sound(`boom`,ra[t.level-1]),e.sound(`squeak`,.8),y(t,r,1,s),e.press(p(r.px,r.pz,r.yaw,r.big),.85,.12)});for(let[n,i]of f.entries())t.once(`pat${n}`,a>i,()=>{e.sound(`squeak`,.4),e.sound(`paw-pat`,.5),y(t,r,.3,s)});return h-.35*m}:function(t,r,a,o,s){let{you:c,t:l}=t,d=I(c),f=z(a,o+.17,o+.26),m=[o+.3,o+.42],h=Math.max(...m.map(e=>te(a,e-.12,e)),0),g=z(a,o-.05,o),b=u(_(l,.108*d,.1*d,o-.05),.09*d,g)+.02*h*d-.008*f*(1-h);v(c,l),c.lift=-.007*g*c.size,f>.3&&(c.anim.signal.shiver=0,c.hands(1-.6*f,[2.2,3.3,1.8])),c.wink=a<o+.17?[.75,.75]:[.9-.8*h,.9-.8*h],c.anim.overlay.sink=-.25*f*(1-h),n.put({x:r.px,y:b,z:r.pz,yaw:r.yaw,tilt:.42,curl:-.1,size:r.big,open:u(.4,1,g),roll:.012*Math.sin(l*67)*(1-f),arm:[-r.ys*.6,1,-r.yk*.6]}),i.put(r.px,b*.6,r.pz,r.yaw,r.big),t.once(`squish`,l>=o-.01,()=>{e.sound(`paw-pat`,1),e.sound(`squeak`,.6),y(t,r,.7,s),e.press(p(r.px,r.pz,r.yaw,r.big),.42)});for(let[n,r]of m.entries())t.once(`pat${n}`,a>r,()=>e.sound(`paw-pat`,.7));return .75-.3*h})(t,j,O,T,r);f(s,u(.35,1,re),J),s.gaze.set(B,.03,V);let ae=C?0:Math.min(.03,.25-Math.hypot(s.x,s.z));ae>0&&(s.x-=K*ae,s.z-=nt*ae),C&&a.hide(s),n.flush.value=.12,e.sunlight(r+.6*J,.5),e.dim(.12);let oe=C?0:((s.x-b)*h-(s.z-x)*m)*.32,ce=C&&Y?.5*(1-g):0;o(`squash`,sa,oa.set(b+h*oe+(B-b)*ce,P,x-m*oe+(V-x)*ce),2*ne,{ease:9,deep:.12,focus:{x:b,y:.03,z:x}}),e.lamp(b+(m*.07-h*.03*J)*D,.055*D,x+(h*.07+m*.03*J)*D,di,.012*D*D),t.once(`purr`,l>T+.12,()=>e.sound(`paw-purr`,1));return}t.once(`lift`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep()});let rt=h((l-$)/.13);rt<1&&n.put({x:B,y:.13+.5*rt**1.2,z:V,yaw:R,size:q,open:.6,curl:.3*rt,tilt:.2*rt,arm:C?[w*.25,1,U*.25]:[-w*.35,1,-U*.35]}),r.put(B,V,R,q,t.out===`block`?.45:1);let it=X?R+J*(C?-.4:.1):C?G+.12*J:R-.25*J,[at,ot]=[Math.sin(it),Math.cos(it)];if(Y){let[n,r,i]=[$+.05,$+.33,$+.44],a=it-.3*J;t.once(`peel`,!0,()=>{c.place(B,V,a,e.arena.ground),c.grow=D});let o=h((l-n)/(r-n)),s=l<i?0:re(l,i,i+.24),u=1-o;c.x=B+ot*.02*Math.sin(o*8)*u,c.z=V-at*.02*Math.sin(o*8)*u,c.yaw=a,c.spin=(A(a,R)+(C?0:aa*J))*u,c.roll=.55*Math.sin(o*9+.6)*u,c.pitch=.4*Math.sin(o*7)*u,c.lift=(C?.15:.1)*(1-o**1.5)+.007*q*(1-s);let f=.08+.92*oe(l,i+.1,i+.14,i+.17,i+.23);c.pose=ca,c.tempo=l<i?14:6,c.hands(1,la),c.legs(1,ua),c.wink=l<r?[0,0]:[f,f],l>i?c.gaze.copy(e.camera.position):c.gaze.set(B+Math.sin(a)*.3,.02,V+Math.cos(a)*.3),s<.999&&d(c,1-s),c.lift+=.014*te(l,i,i+.13),t.once(`flop`,l>r,()=>{e.sound(`paw-pat`,.8),e.kick(26,B,V,0,.16,.16)}),t.once(`boing`,l>i,()=>e.sound(`paw-boing`,1))}else if(X){let t=z(l,$+.34,$+.46);c.x=ee,c.z=ie,c.yaw=it+.75*J,c.pose=M.rear,c.tempo=4,t<.5?c.gaze.set(B,.03,V):c.gaze.copy(e.camera.position),c.wink=[t*.55,t*.55],c.anim.talk=.5*t,c.anim.overlay.sink=-.3*t}else v(c,l),c.x=B,c.z=V,c.yaw=it+J*u(1.5,.25,z(l,$,$+.35)),c.gaze.copy(e.camera.position),c.wink=[1-z(l,$+.28,$+.36),1-z(l,$+.36,$+.44)];let Z=$+.46,st=z(l,$+.02,$+.16),ct=z(l,Z+.08,Z+.16),[lt,ut]=[s.anim.headWorld,s.anim.headForward];oa.set(lt.x+ut.x*.026*s.size,lt.y-.008*s.size,lt.z+ut.z*.026*s.size);let Q=J>0?`R`:`L`,dt=[.95,.5,1.7],en=ct>.3?[1.7,-.4,-2]:de(s,oa,Q);s.pose=L.proud,s.tempo=4,Q===`R`?s.hands(Math.max(st,.2),en,dt):s.hands(Math.max(st,.2),dt,en),ct>.3?s.gaze.copy(e.camera.position):l>$+.18?s.gaze.copy(oa):s.gaze.set(B,.01,V),s.wink=[0,0],s.puff=.6*z(l,Z,Z+.04),s.lift=.018*te(l,Z,Z+.12),t.once(`oh`,l>Z,()=>e.sound(`gasp`,.8)),e.sunlight(G+2.1*J,.55);let tn=X&&C?.5:1,nn=[[-.115,.02],[.115,.02],[0,.125],[0,-.075]].map(([e,t])=>[B+(e*U+t*w)*q*tn,0,V+(t*U-e*w)*q*tn,.012]),rn=Y?[]:[[c.x,.045*c.size,c.z,.045*c.size]];e.frame(`print`,[...nn,...rn,[s.shown.x,.118*I(s),s.shown.z,.012],[s.shown.x,.05*E,s.shown.z,(ne(s)?.068:.034)*E]],{az:it,el:C?X?.62:.86:.8,fov:C?58:34,pad:C?.03:.05,up:C?X?-.12:-.08:0,ease:7,deep:.3}),e.lamp(c.x+at*.13,.12,c.z+ot*.13,di,.018)},after(e,t){m();let{px:n,pz:i,yaw:a,big:o}=g(e),s=1-z(t,.05,.9);return r.put(n,i,a,o,s*(e.out===`block`?.45:1)),s>.02},rest:m}}export{lo as default};