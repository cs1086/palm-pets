import{$i as e,Al as t,Ci as n,Cn as r,Di as i,Dl as a,Fr as o,Hi as s,Hr as c,Ir as l,Jr as u,Ol as d,Qi as f,Yi as p,Zi as m,ba as h,bi as g,ji as _,kl as v,kr as y,wl as b,xa as x,ya as S,yi as C}from"./index-DN1kUQAm.js";var w=`
/** 風往東南吹。一道一道的陣風往前跑：x 是現在這裡被壓得多低（0–1），y 是細碎的抖動 */
const vec2 WIND = vec2(.84, .54);
vec2 windAt(vec2 p){
  vec2 q = vec2(dot(p, WIND), dot(p, vec2(-WIND.y, WIND.x)));
  float a = textureLod(tNoise, vec2(q.x*.0098 - uTime*.027, q.y*.0044 + uTime*.0016), 0.).r;
  float b = textureLod(tNoise, vec2(q.x*.029 - uTime*.088, q.y*.0125 + .37), 0.).g;
  float g = smoothstep(.36, .8, a*.64 + b*.36);
  // 火車帶過去的那一陣風：中心、強度、離鐵路多遠
  float train = uGust.w*exp(-pow((p.x - uGust.x)/uGust.y, 2.))*exp(-abs(p.y - uGust.z)*.085);
  // 手指撥過的那一叢（stir.ts）葉子翻過來，顏色跟著變
  vec2 hand = p - uPoke.xy;
  g = clamp(g + train + .8*abs(uPoke.w)*exp(-dot(hand, hand)*uPoke.z), 0., 1.7);
  return vec2(g, sin(uTime*5.1 + p.x*2.3 + p.y*1.7)*.5 + sin(uTime*7.7 + p.x*3.9 - p.y*2.9)*.5);
}
/** 手指撥開的那一叢：xy 是往哪邊倒，z 是壓得多低。彈回來的時候是負的，會往中間靠一下 */
vec3 partAt(vec2 p){
  vec2 d = (p - uPoke.xy)*sqrt(uPoke.z);
  return vec3(d*1.5, 1.)*uPoke.w*exp(-dot(d, d));
}`,T=`
uniform sampler2D tShade, tNoise; uniform vec4 uShadeBox, uShadowAt, uGust, uPoke; uniform vec3 uHaze, uHazeSun, uToSun, uSunC; uniform float uHazeK, uLamp, uTime, uFlick;
uniform vec4 uBulbAt[8]; uniform vec3 uBulbC[8];
${r}
/** 空氣：越遠越接近天邊的顏色，朝著太陽的那一邊更亮。藍光先被散射進來，所以遠的東西先變藍 */
vec3 thick(float l, float y){ return 1. - exp(-l*uHazeK*mix(1., .62, smoothstep(0., 260., y))*vec3(.74, .96, 1.36)); }
vec3 airy(vec3 c, vec3 p){
  vec3 d = p - cameraPosition;
  float l = length(d);
  return mix(c, mix(uHaze, uHazeSun, pow(max(dot(d/l, uToSun), 0.), 5.)*.8), thick(l, p.y));
}
/** x 照不照得到太陽、y 看得到多少天空；範圍外都是空地 */
vec2 shadeAt(vec2 p){
  vec2 q = (p - uShadeBox.xy)*uShadeBox.zw;
  vec2 e = smoothstep(vec2(0.), vec2(.03), q)*smoothstep(vec2(1.), vec2(.97), q);
  return mix(vec2(1.), textureLod(tShade, q, 0.).rg, e.x*e.y);
}
/** 雲的影子在遠處的田和山上慢慢走 */
float cloudAt(vec2 p){
  float n = textureLod(tNoise, p*.00115 + uTime*vec2(-.0011, -.0007), 0.).r;
  return 1. - smoothstep(.52, .7, n)*.62*smoothstep(52., 120., length(p - vec2(2., -30.)));
}
vec3 bulbsAt(vec3 p, vec3 n){
  vec3 sum = vec3(0.);
  if(uLamp < .02) return sum;
  for(int i = 0; i < 8; i++){
    vec3 d = uBulbAt[i].xyz - p;
    float l2 = dot(d, d), r = uBulbAt[i].w;
    if(l2 > r*r) continue;
    float f = 1. - l2*l2/(r*r*r*r);
    float face = clamp(dot(n, d)/sqrt(l2)*.8 + .2, 0., 1.);
    sum += uBulbC[i]*(face*f*f/(l2 + .35))*(i == 7 ? uFlick : 1.);
  }
  return sum;
}`,E=y.lights_fragment_begin.replace(`i < NUM_DIR_LIGHTS`,`i < 1`).replace(`directLight.color *= poolAt((vec4(geometryPosition, 0.)*viewMatrix).xyz + cameraPosition);`,`directLight.color *= sunK;`);function D(e,t,n={}){let r=new i({roughness:t.rough??.9,metalness:t.metal??0,side:t.both?2:0});return t.both&&(r.shadowSide=2),r.onBeforeCompile=r=>{Object.assign(r.uniforms,e.uniforms,n),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorld, vFace; uniform sampler2D tNoise; uniform float uTime; uniform vec4 uGust, uPoke;
${w}
${t.pars??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 seat = instanceMatrix[3].xyz;
        #else
          vec3 seat = position;
        #endif
        ${t.vertex??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 airAt = vec4(transformed, 1.); vec3 airN = objectNormal;
        #ifdef USE_INSTANCING
          airAt = instanceMatrix*airAt; airN = mat3(instanceMatrix)*airN;
        #endif
        vWorld = (modelMatrix*airAt).xyz; vFace = normalize(mat3(modelMatrix)*airN);`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
        precision highp sampler2DArray;
        varying vec3 vWorld, vFace; float rough, open, gloss; vec3 glow;
        ${T}
        /** 沒有切線資料，用畫面上相鄰的點推出貼圖的方向 */
        vec3 lean(vec3 N, vec3 p, vec2 q, vec3 t){
          vec3 q0 = dFdx(p), q1 = dFdy(p); vec2 s0 = dFdx(q), s1 = dFdy(q);
          vec3 a = cross(q1, N), b = cross(N, q0);
          vec3 T = a*s0.x + b*s1.x, B = a*s0.y + b*s1.y;
          float det = max(dot(T, T), dot(B, B));
          float k = det == 0. ? 0. : inversesqrt(det);
          return normalize(T*(t.x*k) + B*(t.y*k) + N*max(t.z, .05));
        }
        ${t.fragPars??``}`).replace(`#include <color_fragment>`,`rough = roughness; open = 1.; gloss = 1.; glow = vec3(0.);
${t.color??``}
diffuseColor.a = 1.;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(rough, .04, 1.);`).replace(`#include <normal_fragment_maps>`,t.normal??``).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
        vec2 shade = shadeAt(vWorld.xz);
        // 影子圖只罩住身邊，再遠用俯視圖。俯視圖記的是地面，離地高的東西不能照抄
        float farK = smoothstep(.8, 1., length(vWorld.xz - uShadowAt.xz)/uShadowAt.w);
        float low = ${t.land?`1.`:`smoothstep(3.4, 1.2, vWorld.y)`};
        float sunK = mix(1., mix(1., shade.x, low), farK)*cloudAt(vWorld.xz);
        ${t.land?`sunK *= hedge;`:``}
        float skyK = open*mix(1., shade.y, low)${t.land?`*mix(1., hedge, .25)`:``};`).replace(`#include <lights_fragment_begin>`,E).replace(`#include <lights_fragment_maps>`,`{
        vec3 wn = inverseTransformDirection(normal, viewMatrix);
        vec3 seen = inverseTransformDirection(geometryViewDir, viewMatrix);
        irradiance = ambientAt(wn)*3.14159265*bounced(clamp(skyK, 0., 1.), diffuseColor.rgb) + bulbsAt(vWorld, wn)*min(1., open*1.3);
        radiance += ambientAt(reflect(-seen, wn))*clamp(skyK, 0., 1.);
      }`).replace(`#include <opaque_fragment>`,`
        ${t.thin?`
        #if NUM_DIR_LIGHTS > 0
          outgoingLight += diffuseColor.rgb*vec3(1.1, 1.08, .5)*directionalLights[0].color*clamp(-dot(normal, directionalLights[0].direction)*.85 + .15, 0., 1.)*${t.thin.toFixed(3)}*open*sunK;
        #endif`:``}
        // 草和土是一根一根、一粒一粒的，低角度逆光不會像一塊平板那樣整片泛白
        outgoingLight -= totalSpecular*(1. - gloss);
        outgoingLight = airy(outgoingLight + glow, vWorld);
        #include <opaque_fragment>`)},r.customProgramCacheKey=()=>`suburb:${t.key}`,r}var O=1.0625,k=`
uniform sampler2D tSkyA, tSkyB; uniform vec3 uGainA, uGainB; uniform vec2 uTurn; uniform float uMix, uNight, uGlare;
vec3 decodeSky(vec3 t){ vec3 c = pow(t, vec3(2.2)); return c/max(1. - c, .06); }
vec3 skyAt(vec3 d){
  float turn = atan(d.x, d.z)/6.2831853;
  float v = (1. - asin(clamp(d.y, -.06, 1.))/1.5707963)/${O.toFixed(4)};
  vec3 a = decodeSky(textureLod(tSkyA, vec2(turn + uTurn.x, v), 0.).rgb)*uGainA;
  vec3 b = decodeSky(textureLod(tSkyB, vec2(turn + uTurn.y, v), 0.).rgb)*uGainB;
  vec3 c = mix(a, b, uMix);
  // 太陽那一側照片亮過頭，整片沖成白的，看起來像陰天：亮的壓下來、顏色留住，跟拍照時用減光鏡一樣
  float l = dot(c, vec3(.2126, .7152, .0722)), k = 1./(1. + max(0., l*uGlare - .4)*.95);
  c = max(vec3(0.), mix(vec3(l), c, 1. + (1. - k)*.7))*k;
  // 夜空的照片是剛天黑時拍的，西邊還有晚霞；入夜以後換成算出來的，南邊的天腳帶一點城裡的光
  float y = max(d.y, 0.);
  vec3 dark = mix(vec3(.0165, .0268, .1018), vec3(.0088, .0171, .0786), smoothstep(.3, 1., y))*mix(.6, 1., smoothstep(0., .22, y)) + vec3(.034, .021, .014)*exp(-y*6.)*smoothstep(-.4, 1., d.z);
  return mix(c, dark, uNight);
}`;function A(){let e=new Uint8Array(262144),n=v(23),r=e=>{let r=Float32Array.from({length:e*e},()=>n.next());return(n,i)=>{let[o,s]=[n/256*e,i/256*e],[c,l]=[Math.floor(o),Math.floor(s)],[u,d]=[t(0,1,o-c),t(0,1,s-l)],f=(t,n)=>r[(l+n)%e*e+(c+t)%e];return a(a(f(0,0),f(1,0),u),a(f(0,1),f(1,1),u),d)}},[i,o,c,l,d,f]=[r(5),r(11),r(23),r(9),r(19),r(41)],[m,h]=[r(47),r(96)];for(let t=0;t<256;t++)for(let r=0;r<256;r++){let a=(t*256+r)*4;e[a]=255*b((i(r,t)*.55+o(r,t)*.3+c(r,t)*.15-.5)*1.5+.5),e[a+1]=255*b((l(r,t)*.55+d(r,t)*.3+f(r,t)*.15-.5)*1.5+.5),e[a+2]=255*(m(r,t)*.6+h(r,t)*.4),e[a+3]=255*n.next()}let _=new u(e,256,256,s);return _.wrapS=_.wrapT=p,_.minFilter=g,_.magFilter=C,_.generateMipmaps=!0,_.anisotropy=4,_.needsUpdate=!0,_}var j=e=>e.toFixed(3),M=`
vec3 sheet(vec3 p, float k, vec2 wind, float far){
  float fine = 1. - smoothstep(16., 46., far);
  vec4 a = texture2D(tNoise, p.xz*.53), b = texture2D(tNoise, p.xz*.093);
  float lump = mix(.5, a.b*.6 + a.a*.4, fine);
  float row = mix(.5, .5 + .5*cos(p.x*20.944 + a.r*3.), fine*.6);
  float gap = smoothstep(.12, .62, lump*.7 + row*.3 + .12);
  vec3 c = mix(vec3(.30, .25, .075), vec3(.60, .44, .165), clamp(lump*.7 + b.g*.42, 0., 1.));
  c = ripen(c, clamp(k + (b.r - .5)*.3, 0., 1.))*mix(.42, 1., gap);
  // 斜斜看過去看到的是稻穗朝著人的那一面，不是頂上：越遠越往人這邊倒，才接得上近處一條一條的
  vec3 n = normalize(vec3((a.r - .5)*1.1 + wind.x*.25, 1., (a.g - .5)*1.1 + wind.x*.16) + normalize(vec3(cameraPosition.x - p.x, 0., cameraPosition.z - p.z))*1.4*smoothstep(4., 30., far));
  // 近的地方看得進行與行中間，那裡面是暗的
  float deep = 1. - smoothstep(12., 42., far);
  return paddy(c, n, p, .02 + (1. - gap)*.14 + deep*.2, mix(.5, 1., gap)*(1. - deep*.45), wind, 0.);
}`,N=`
vec3 paddy(vec3 c, vec3 n, vec3 p, float depth, float open, vec2 wind, float edge){
  float sun = cloudAt(p.xz), nl = dot(n, uToSun);
  vec3 seen = normalize(cameraPosition - p);
  float into = exp(-max(depth, 0.)*4.6/max(uToSun.y, .16));
  vec3 lit = uSunC*.3183*sun*into*(clamp(nl*.72 + .28, 0., 1.) + clamp(.5 - nl*.5, 0., 1.)*vec3(.72, .62, .22)*(.55 + 1.15*pow(max(dot(-seen, uToSun), 0.), 3.)));
  return c*(lit*(1. + (wind.x - .42)*.34) + ambientAt(n)*open) + ambientAt(vec3(0., 1., 0.))*open*.062;
}
vec3 ripen(vec3 c, float k){ return mix(c*vec3(.66, .92, .62), c*vec3(1.06, .98, .86), k); }`;function P(t,r,i,a={}){let[s,c,u]=[[],[],[]],d=e=>{let t=c.length;for(let[t,n,r]of e)s.push(t,i(n),n),c.push(r);u.push(t,t+1,t+2,t,t+2,t+3)};for(let[e,t,n,i]of r){let r=[[e,i],[t,i],[t,n],[e,n]];d(r.map(([e,t])=>[e,t,0])),r.forEach(([e,t],n)=>{let[i,a]=r[(n+1)%4];d([[e,t,1],[i,a,1],[i,a,0],[e,t,0]])})}let f=new l;f.setAttribute(`position`,new o(new Float32Array(s),3)),f.setAttribute(`drop`,new o(new Float32Array(c),1)),f.setIndex(u);let p=new n(f,new e({uniforms:t.uniforms,toneMapped:!1,vertexShader:`attribute float drop; varying vec3 vP; varying float vD; void main(){ vD = drop; vP = position + vec3(0., .66 - drop*1.1, 0.); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`,fragmentShader:`
      varying vec3 vP; varying float vD; ${T} ${w} ${N} ${M} ${a.pars??``}
      void main(){
        ${a.cut??``}
        // 一塊一塊的田：每塊熟的程度不一樣，有的剛插秧，有的收割過了
        vec2 q = mat2(.985, -.174, .174, .985)*vP.xz;
        vec2 size = vec2(34., 62.);
        q.x += floor(q.y/size.y)*13.;
        vec2 id = floor(q/size), f = fract(q/size)*size;
        float h = fract(sin(dot(id, vec2(127.1, 311.7)))*43758.5453), h2 = fract(h*91.7);
        float far = length(vP - cameraPosition), plain = ${a.plain??`0.`};
        vec2 w = windAt(vP.xz);
        vec3 c;
        if(h < .66 || plain > .5) c = sheet(vP, mix(.25 + .75*h2, ${a.kind??`.6`}, plain), w, far);
        else {
          vec3 soil = h < .82 ? vec3(.10, .17, .045) : h < .93 ? vec3(.26, .20, .115) : vec3(.075, .12, .045);
          soil *= .7 + .6*texture2D(tNoise, vP.xz*.06).g;
          c = paddy(soil, vec3(0., 1., 0.), vP, 0., 1., vec2(.42, 0.), 0.);
        }
        float ridge = (1. - plain)*(1. - smoothstep(.5, 1.3, min(min(f.x, size.x - f.x), min(f.y, size.y - f.y))));
        c = mix(c, paddy(vec3(.09, .13, .04), vec3(0., 1., 0.), vP, .06, .8, vec2(.42, 0.), 0.), ridge);
        c *= 1. - .82*smoothstep(0., .5, vD);
        gl_FragColor = vec4(airy(c, vP), 1.);
      }`}));return p.frustumCulled=!1,p}function F(t,r){let i=new l;i.setAttribute(`position`,new o(new Float32Array([r.x0,r.y,r.z1,r.x1,r.y,r.z1,r.x1,r.y,r.z0,r.x0,r.y,r.z0]),3)),i.setIndex([0,1,2,0,2,3]);let a=new n(i,new e({uniforms:t.uniforms,toneMapped:!1,vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }`,fragmentShader:`
      varying vec3 vP; uniform vec4 uDrop; ${T} ${k}
      void main(){
        vec3 seen = normalize(cameraPosition - vP);
        float far = length(cameraPosition - vP);
        // 靠著兩邊的牆流得慢一點
        float mid = 1. - pow(abs(vP.z - ${j((r.z0+r.z1)/2)})/${j((r.z1-r.z0)/2)}, 2.);
        float t = uTime*(.1 + .16*mid)*${j(r.flow)};
        vec2 q = vP.xz*vec2(.24, .47);
        vec3 a = texture2D(tNoise, q + vec2(t, 0.)).rgb, b = texture2D(tNoise, q*2.3 + vec2(t*1.7, .3)).rgb, d = texture2D(tNoise, q*5.1 + vec2(t*2.3, .7)).rgb;
        float calm = 1./(1. + far*.05);
        vec3 n = normalize(vec3((a.r - .5)*.2 + (b.g - .5)*.15 + (d.b - .5)*.08, 1., (a.g - .5)*.22 + (b.r - .5)*.16 + (d.r - .5)*.09)*vec3(calm, 1., calm));
        // 手指點過的地方，水紋一圈一圈往外（stir.ts）
        if(uDrop.w > .004){
          vec2 to = vP.xz - uDrop.xy;
          float l = length(to), k = (l - uDrop.z)/(.035 + uDrop.z*.11);
          n = normalize(n + vec3(to.x, 0., to.y)/max(l, .01)*cos(k*2.4)*exp(-k*k*.16)*uDrop.w*.55);
        }
        vec2 shade = shadeAt(vP.xz);
        ${r.shade??``}
        // 橋底下是暗的
        float under = smoothstep(${j(r.bridge.half+.7)}, ${j(r.bridge.half-.2)}, abs(vP.x - ${j(r.bridge.x)}));
        float sun = shade.x*(1. - under);
        vec3 r = reflect(-seen, n);
        r.y = abs(r.y);
        vec3 up = skyAt(r);
        // 低角度的倒影照到的是對岸：牆、草和稻子
        float side = r.z > 0. ? ${j(r.z1)} - vP.z : vP.z - ${j(r.z0)};
        float rise = r.y/max(abs(r.z), .05)*side;
        vec3 wall = mix(vec3(.17, .165, .14), r.z < 0. ? vec3(${r.far.map(j).join()}) : vec3(${r.near.map(j).join()}), smoothstep(${j(r.curb-.04)}, ${j(r.curb+.1)}, rise));
        vec3 e = ambientAt(vec3(0., .4, r.z > 0. ? -.9 : .9)) + uSunC*.3183*max(0., (r.z > 0. ? -uToSun.z : uToSun.z)*.7 + .2);
        up = mix(wall*e, up, smoothstep(${j(r.top)}, ${j(r.top+.45)}, rise + (a.b - .5)*.3));
        float fres = .03 + .97*pow(1. - max(dot(n, seen), 0.), 5.);
        // 水本身：帶泥的綠，淺的地方看得到底
        vec3 deep = mix(vec3(.052, .06, .026), vec3(.13, .115, .06), .35 + .5*(a.r - .3) + .3*(1. - mid));
        vec3 body = deep*(uSunC*.3183*sun*max(uToSun.y, 0.)*.9 + ambientAt(vec3(0., 1., 0.))*(.35 + .65*shade.y)*(1. - under*.8));
        vec3 h = normalize(seen + uToSun);
        vec3 glint = uSunC*sun*pow(max(dot(n, h), 0.), 420.)*2.2;
        vec3 c = mix(body, up*(1. - under*.85), fres) + min(glint, vec3(9.)) + bulbsAt(vP, reflect(-seen, n))*.05;
        gl_FragColor = vec4(airy(c, vP), 1.);
      }`}));return a.frustumCulled=!1,a}var I=(e,t,n,r)=>{let i=Math.abs(d(e,t,n)*2-1);return 1-(Math.sqrt(i*i+r*r)-r)/(Math.sqrt(1+r*r)-r)};function L(e,n){let r=Math.hypot(e,n+30),i=Math.atan2(e,-(n+30)),a=.2+.8*t(-.55,.75,Math.cos(i)),o=e+(d(e*.0017+5,n*.0017,11)-.5)*380,s=n+(d(e*.0017,n*.0017+9,12)-.5)*380,c=d(o*75e-5+3,s*75e-5,13),l=I(o*.0013,s*.0013,5,.34),u=I(o*.0031+7,s*.0031,6,.26),f=I(o*.0068,s*.0068+4,7,.22),p=t(560,1700,r),m=t(285,520,r)*(1-t(640,980,r)),h=(.4+.6*c)*(.3+.7*l)+(.32*u+.13*f)*(.35+.65*l),g=t(.3,.72,d(o*.0019,s*.0019,9))*(.35+.65*I(o*.0042+2,s*.0042,8,.4))+.16*f;return Math.max(-8,(h*p*455+g*m*96)*a-7)}var R=`
float dome(float s){
  float top = 0.;
  for(int k = -1; k < 2; k++){
    float c = floor(s) + float(k), h = fract(sin(c*91.73)*4375.85), h2 = fract(h*57.31);
    float d = (s - c - .2 - .6*h)/(.62 + .5*h2);
    top = max(top, (.4 + .6*h2)*(1. - d*d));
  }
  return top;
}
float crownAt(float s){
  float grove = .7 + .3*sin(s*.19 + 2.*sin(s*.053));
  float q = s*4.7, i = floor(q), u = q - i;
  float rough = mix(fract(sin(i*12.99)*4375.85), fract(sin((i + 1.)*12.99)*4375.85), u*u*(3. - 2.*u));
  return (max(max(dome(s), dome(s*1.83 + 41.)*.85), .16) + rough*.2 - .1)*grove;
}`;function z(t,r,i=L){let{A:a,R:s,ang:c,rad:u}=function(e){let[t,n]={high:[380,44],low:[190,24],thin:[130,13]}[e];return{A:t,R:n,ang:e=>{let t=e*2-1;return Math.PI*(.62*t+.38*t**3)},rad:e=>270+1860*e**1.35}}(r),[d,f]=[[],[]];for(let e=0;e<=s;e++)for(let t=0;t<=a;t++){let[n,r]=[c(t/a),u(e/s)],[o,l]=[Math.sin(n)*r,-30-Math.cos(n)*r];if(d.push(o,e===s?-40:i(o,l),l),t<a&&e<s){let n=e*(a+1)+t;f.push(n,n+1,n+a+2,n,n+a+2,n+a+1)}}let p=new l;p.setAttribute(`position`,new o(new Float32Array(d),3)),p.setIndex(f),p.computeVertexNormals();let m=p.getAttribute(`normal`);for(let e=0;e<=s;e++){let[t,n]=[e*(a+1),e*(a+1)+a],r=new S(m.getX(t)+m.getX(n),m.getY(t)+m.getY(n),m.getZ(t)+m.getZ(n)).normalize();m.setXYZ(t,r.x,r.y,r.z),m.setXYZ(n,r.x,r.y,r.z)}let h=function(e,t,n,r){let[i,a,o,s]=[[],[],[],[]],c=[],l=e=>void(i[(e.at+1)*3+1]=e.y);for(let u=0;u<=t;u++){let d=[],f=.012,p=n=>{let r=(n*(t+1)+u)*3;return(e[r+1]-2)/Math.hypot(e[r],e[r+2]+30)};for(let m=0;m<n;m++){if(p(m)<=f||(f=p(m),p(m+1)>=f))continue;let n=m*(t+1)+u,[h,g,_]=[e[n*3],e[n*3+1],e[n*3+2]],v=Math.hypot(h,_+30),y=9*(v/380)**.35,b=c.filter(e=>Math.abs(e.j-m)<3).sort((e,t)=>Math.abs(e.j-m)-Math.abs(t.j-m))[0],x=Math.atan2(h,-(_+30)),S=b?b.s+Math.abs(x-b.a)*v/(y*.8):u*7.3+m,C=i.length/3;for(let e of[-.5,1])i.push(h,g+e*y,_),a.push(r.getX(n),r.getY(n),r.getZ(n)),o.push(S,e);b&&s.push(b.at,C,C+1,b.at,C+1,b.at+1);let w={j:m,at:C,s:S,a:x,y:g,on:!1};b?b.on=!0:l(w),d.push(w)}for(let e of c)e.on||l(e);c=d}return{pos:i,nor:a,rim:o,index:s}}(d,a,s,m),g=d.length/3,_=new Float32Array((g+h.pos.length/3)*2).fill(-9);_.set(h.rim,g*2),p.setAttribute(`position`,new o(new Float32Array([...d,...h.pos]),3)),p.setAttribute(`normal`,new o(new Float32Array([...m.array,...h.nor]),3)),p.setAttribute(`rim`,new o(_,2)),p.setIndex([...f,...h.index.map(e=>e+g)]);let v=new n(p,new e({uniforms:t.uniforms,toneMapped:!1,alphaToCoverage:!0,vertexShader:`attribute vec2 rim; varying vec3 vP, vN; varying vec2 vRim; void main(){ vP = position; vN = normal; vRim = rim; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }`,fragmentShader:`
      varying vec3 vP, vN; varying vec2 vRim; ${T} ${R}
      /** 溝：一道一道順著坡往下切。稜上接近 1，溝底是 0 */
      float gully(vec2 q, float bend){ return abs(texture2D(tNoise, vec2(q.x*.0046 + bend, q.y*.0013)).r*2. - 1.); }
      void main(){
        vec3 n = normalize(vN);
        if(n.y < 0.) n = -n;
        // 人一直站在中間，貼圖繞著人捲一圈，坡面才不會被拉成一條一條
        vec2 o = vec2(vP.x, vP.z + 30.);
        float a = atan(o.x, -o.y), r = length(o);
        vec2 q = vec2(a*1000., vP.y*1.5 + r*.6);
        vec4 w = texture2D(tNoise, q*.0021), b = texture2D(tNoise, q*.0093 + vec2(.3, 0.)), d = texture2D(tNoise, q*.041);
        float g0 = gully(q - vec2(14., 0.), w.g*.42), g1 = gully(q + vec2(14., 0.), w.g*.42), g = smoothstep(0., .34, (g0 + g1)*.5);
        // 溝、坡、樹冠，三種大小的起伏
        float tilt = (g0 - g1)*1.05 + (w.r - .5)*.9 + (b.r - .5)*.9 + (d.r - .5)*.7;
        n = normalize(n + vec3(cos(a), 0., sin(a))*tilt + vec3(0., (w.g - .5)*.5 + (b.g - .5)*.7 + (d.g - .5)*.6, 0.));
        float deep = (.56 + .44*g)*(.62 + .38*smoothstep(.25, .62, b.g*.55 + d.g*.45));
        vec3 c = mix(vec3(.017, .036, .012), vec3(.064, .088, .024), clamp(b.r*.6 + w.r*.8 - .3, 0., 1.));
        // 崩塌過的坡：一小片一小片露出來的土
        c = mix(c, vec3(.16, .135, .095), smoothstep(.66, .74, w.g*.62 + b.r*.38)*smoothstep(.12, .4, 1. - normalize(vN).y)*.45);
        vec3 col = c*(uSunC*.3183*max(dot(n, uToSun), 0.)*deep*cloudAt(vP.xz*.55) + ambientAt(n)*(.4 + .6*deep));
        // 山比天邊近得多，中間隔的空氣沒那麼厚，顏色比天邊深；山腳再貼一層薄薄的水氣
        vec3 e = vP - cameraPosition;
        float l = length(e);
        vec3 haze = mix(uHaze, uHazeSun, pow(max(dot(e/l, uToSun), 0.), 5.)*.8)*.7;
        col = mix(col, haze, thick(l, vP.y));
        gl_FragColor = vec4(mix(col, haze*1.35, exp(-max(vP.y, 0.)*.03)*smoothstep(260., 760., l)*clamp(uHazeK*330., 0., .62)), 1.);
        float over = crownAt(vRim.x) - vRim.y;
        gl_FragColor.a = clamp(over/max(fwidth(over), .0001) + .5, 0., 1.);
      }`}));return v.frustumCulled=!1,v}var B=class{uniforms={uPoke:{value:new h(0,0,1,0)},uDrop:{value:new h(0,0,0,0)}};bent=9;wet=9;pace=.4;brush({x:e,z:t},n){this.uniforms.uPoke.value.set(e,t,1/(.28+n*.07)**2,0),this.bent=0}drop({x:e,z:t},n){this.uniforms.uDrop.value.set(e,t,0,0),this.pace=.32+n*.05,this.wet=0}update(e){this.bent+=e,this.wet+=e;let{bent:t,wet:n}=this,{uPoke:r,uDrop:i}=this.uniforms,a=Math.max(0,t-.4);r.value.w=t<3?Math.min(1,t/.08)*Math.exp(-a*2.1)*Math.cos(a*5.6):0,i.value.z=n*this.pace,i.value.w=n<3?Math.min(1,n/.05)*Math.exp(-n*1.4):0}},V=.92,H=[0,160,320].map(e=>[(e+4)/1024,(e+156)/1024]),U=[480,560].map(e=>[(e+6)/1024,(e+74)/1024]),W=class{p=[];n=[];u=[];s=[];k=[];i=[];strip(e,n,r,i,o,s,c){let l=this.p.length/3,[u,d]=[new S,new S];e.forEach((f,p)=>{u.subVectors(e[Math.min(e.length-1,p+1)],e[Math.max(0,p-1)]).normalize(),d.crossVectors(r,u).normalize();let m=.16+.84*t(.12,.84,f.y/V),h=n[p]<1e-4;for(let e of h?[0]:[-1,1])this.p.push(f.x+r.x*n[p]*e*.5,f.y+r.y*n[p]*e*.5,f.z+r.z*n[p]*e*.5),this.n.push(d.x,d.y,d.z),this.s.push(r.x,r.y,r.z),this.u.push(a(i[0],i[1],e*.5+.5),o[p]),this.k.push(s.r,s.g,s.b,m*(c>0?1:.92)*(c>0?1:-1));if(!p)return;let g=l+(p-1)*2;h?this.i.push(g,g+1,g+2):this.i.push(g,g+1,g+3,g,g+3,g+2)})}into(e){return e.setAttribute(`position`,new o(new Float32Array(this.p),3)),e.setAttribute(`normal`,new o(new Float32Array(this.n),3)),e.setAttribute(`side`,new o(new Float32Array(this.s),3)),e.setAttribute(`uv`,new o(new Float32Array(this.u),2)),e.setAttribute(`kind`,new o(new Float32Array(this.k),4)),e.setIndex(this.i),e}};function G(e,t){let n=new W,r=t?17:8,i=t?9:6,o=t?1:1.75,s=new c;for(let i=0;i<r;i++){let c=i*2.4+e.range(-.4,.4),l=new S(Math.cos(c),0,Math.sin(c)),u=i>r*.62,d=u?e.range(.5,.66):e.range(.12,.46),f=u?e.range(.24,.36):e.range(.34,.5),p=u?e.range(1.05,1.35):e.range(.95,1.25),m=u?e.range(.5,1.2):e.range(1.2,2.1),h=l.clone().multiplyScalar(.02+d*.07).setY(d),g=t?4:3,_=[h.clone()];for(let e=1;e<=g;e++){let t=p-m*((e-.5)/g)**1.5;h.addScaledVector(l,Math.cos(t)*f/g),h.y+=Math.sin(t)*f/g,_.push(h.clone())}let v=(t?[.6,1,.92,.6,0]:[.7,1,.75,0]).map(e=>e*.0125*o),y=!u&&e.chance(.4);s.set(y?`#c9a868`:u?`#dfe0a8`:`#d4d898`).multiplyScalar(e.range(.82,1.06)),n.strip(_,v,new S(-l.z,0,l.x),U[+!!e.chance(y?.9:.36)],_.map((e,t)=>a(.98,.02,t/g)),s,0)}for(let r=0;r<i;r++){let i=r*2.4+1+e.range(-.5,.5),c=new S(Math.cos(i),0,Math.sin(i)),l=e.range(.66,.8),u=e.range(.05,.13),d=c.clone().multiplyScalar(u).setY(l);s.set(`#cdb96c`).multiplyScalar(e.range(.8,1));let f=c.clone().multiplyScalar(.025);n.strip(t?[f,d.clone().lerp(f,.45).addScaledVector(c,-.008),d]:[f,d],(t?[1,.9,.6]:[1,.7]).map(e=>e*.005*o),new S(-c.z,0,c.x),U[1],t?[.95,.6,.3]:[.95,.3],s,0);let p=[d.clone()],m=d.clone(),h=t?4:2,g=e.range(.2,.25);for(let e=1;e<=h;e++){let t=a(.75,-1.45,b((e-.35)/(h*.62)));m.addScaledVector(c,Math.cos(t)*g/h),m.y+=Math.sin(t)*g/h,p.push(m.clone())}s.set(e.chance(.2)?`#e9dfae`:`#fff2d2`).multiplyScalar(e.range(.86,1.1));let _=H[r%3],v=p.map((e,t)=>a(.01,.97,t/h)),y=new S(-c.z,0,c.x);if(n.strip(p,p.map(()=>.075*(t?1:1.2)),y,_,v,s,1),!t)continue;let x=p[h].clone().sub(p[1]).normalize();n.strip(p,p.map(()=>.07),new S().crossVectors(y,x).normalize(),_,v,s,1)}return n}function K(e,t){e.colorSpace=m,t.colorSpace=``;for(let n of[e,t])n.flipY=!1,n.anisotropy=4,n.minFilter=g,n.needsUpdate=!0}var q=`${T}
${w}

vec3 paddy(vec3 c, vec3 n, vec3 p, float depth, float open, vec2 wind, float edge){
  vec2 shade = shadeAt(p.xz);
  float sun = shade.x*cloudAt(p.xz);
  float into = exp(-max(depth, 0.)*mix(4., 1.1, edge)/max(uToSun.y, .16));
  float nl = dot(n, uToSun);
  vec3 seen = normalize(cameraPosition - p);
  vec3 lit = uSunC*.3183*sun*into*(clamp(nl*.72 + .28, 0., 1.) + clamp(.5 - nl*.5, 0., 1.)*vec3(.72, .62, .22)*(.55 + 1.15*pow(max(dot(-seen, uToSun), 0.), 3.)));
  vec3 h = normalize(seen + uToSun);
  vec3 shine = uSunC*sun*into*pow(max(dot(n, h), 0.), 26.)*.035;
  vec3 sky = ambientAt(n)*open*(.3 + .7*shade.y);
  // 稻葉像上了蠟，會反一點天空的顏色；少了這個，太陽下就黃得像油漆
  vec3 wax = ambientAt(vec3(0., 1., 0.))*open*(.3 + .7*shade.y)*(.045 + .07*pow(1. - abs(dot(n, seen)), 3.));
  // 被風壓低的那一片，葉面與穗的側面朝上，會亮一道
  float wave = 1. + (wind.x - .42)*.34;
  return c*(lit*wave + sky + bulbsAt(p, n)*.3183*open) + shine + wax;
}
/** 熟到什麼程度：還沒全熟的田帶青 */
vec3 ripen(vec3 c, float k){ return mix(c*vec3(.66, .92, .62), c*vec3(1.06, .98, .86), k); }
const float TALL = ${V.toFixed(2)};`;function J(e,t,n){let[r,i,a]=[[],[],[]],s=n===3?[0,.55,1]:[0,1];for(let{pts:n,edge:o,u:c}of e){let e=c,l=[];n.forEach(([c,u],d)=>{let[f,p]=[n[Math.max(0,d-1)],n[Math.min(n.length-1,d+1)]],m=Math.hypot(p[0]-f[0],p[1]-f[1])||1,[h,g]=[(p[0]-f[0])/m,(p[1]-f[1])/m];d&&(e+=Math.hypot(c-n[d-1][0],u-n[d-1][1])/1.2);let _=Math.min(.99,t(c,u))+o,v=s.map(t=>(r.push(c,t,u),i.push(e,h,g,_),r.length/3-1));if(d)for(let e=0;e<s.length-1;e++)a.push(l[e],v[e],v[e+1],l[e],v[e+1],l[e+1]);l=v})}let c=new l;return c.setAttribute(`position`,new o(new Float32Array(r),3)),c.setAttribute(`row`,new o(new Float32Array(i),4)),c.setIndex(a),c}function Y(t){let n=`
    attribute vec4 seat; attribute vec3 side; attribute vec4 kind; uniform float uSlope;
    varying vec3 vP, vN, vS, vC; varying vec2 vU; varying vec4 vK; varying vec2 vW;
    ${q}
    void main(){
      float a = seat.z*6.2832, c = cos(a), s = sin(a);
      mat2 turn = mat2(c, -s, s, c);
      float tall = .9 + .2*fract(seat.z*37.7);
      vec3 p = position*vec3(1., tall, 1.);
      vec3 n = normal, sd = side;
      p.xz = turn*p.xz; n.xz = turn*n.xz; sd.xz = turn*sd.xz;
      vec2 wind = windAt(seat.xy);
      float ear = step(0., kind.a);
      float bend = p.y*p.y*(1. + .22*fract(seat.z*91.3));
      vec2 push = WIND*(.05 + wind.x*.21) + vec2(.7, -.5)*wind.y*(.014 + .018*wind.x);
      // 穗比葉子重，晃得慢、慢半拍
      push += ear*WIND.yx*vec2(1., -1.)*sin(uTime*2.6 + seat.z*40.)*.02*(1. + wind.x);
      vec3 part = partAt(seat.xy);
      push += part.xy;
      p.xz += push*bend;
      p.y = (p.y - dot(push, push)*bend*.8 - ear*wind.x*.02)*(1. - .38*part.z);
      vec2 at = seat.xy + p.xz;
      vP = vec3(at.x, p.y - uSlope*min(seat.y, 6.), at.y);
      vN = normalize(n + vec3(push.x, 0., push.y)*.8); vS = sd; vU = uv; vC = kind.rgb;
      vK = vec4(abs(kind.a), ear, seat.w, p.y); vW = wind;
      gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.);
    }`,r=`
    varying vec3 vP, vN, vS, vC; varying vec2 vU; varying vec4 vK; varying vec2 vW;
    uniform sampler2D tRice, tRiceN;
    ${q}
    void main(){
      vec4 t = texture2D(tRice, vU);
      if(t.a < .42 && vK.y > .5) discard;
      vec3 n = normalize(vN)*(gl_FrontFacing ? 1. : -1.);
      if(vK.y > .5){
        vec3 m = texture2D(tRiceN, vU).xyz*2. - 1.;
        n = normalize(n*max(m.z, .1) + normalize(vS)*m.x*1.3 + cross(n, normalize(vS))*m.y*.6);
      } else n = normalize(n + vec3(0., .35, 0.));
      float ripeK = fract(vK.z), edge = step(1., vK.z);
      vec3 c = ripen(t.rgb*vC, vK.y > .5 ? mix(.35, 1., ripeK) : ripeK*.9);
      vec3 col = paddy(c, n, vP, TALL - vK.w, vK.x, vW, edge*.8);
      gl_FragColor = vec4(airy(col, vP), 1.);
    }`;return new e({uniforms:t,vertexShader:n,fragmentShader:r,side:2,toneMapped:!1})}function X(t){return new e({uniforms:t,side:2,toneMapped:!1,vertexShader:`
      attribute vec4 row; varying vec3 vP; varying vec2 vU, vW; varying vec2 vD; varying float vK, vY; uniform float uSlope;
      ${q}
      void main(){
        vec3 p = position;
        vec2 wind = windAt(p.xz);
        float y = p.y*1.02, bend = y*y;
        vec3 part = partAt(p.xz);
        vec2 push = WIND*(.05 + wind.x*.21) + vec2(.7, -.5)*wind.y*.02 + part.xy;
        vU = vec2(row.x, p.y); vD = row.yz; vK = row.w; vW = wind; vY = y;
        p.xz += push*bend;
        vP = vec3(p.x, (y - dot(push, push)*bend*.8)*(1. - .38*part.z) - uSlope*min(position.z, 6.) - .02, p.z);
        gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.);
      }`,fragmentShader:`
      varying vec3 vP; varying vec2 vU, vW, vD; varying float vK, vY;
      uniform sampler2D tRow, tRowN; uniform float uReach, uThin, uDeep; uniform vec3 uEye;
      ${q}
      void main(){
        float far = length(vP.xz - uEye.xz);
        float dice = texture2D(tNoise, vP.xz*.9).b;
        // 近處由一叢一叢的接手
        if(far < uReach - 2.6 + dice*2.4) discard;
        // 只看得到邊的長條會縮成一條灰線，整片田就像梳子：不畫
        float k = fract(vK), edge = step(1., vK);
        if(abs(dot(vec2(-vD.y, vD.x), normalize(cameraPosition.xz - vP.xz))) < uThin*(1. - .5*edge)*(.5 + dice)) discard;
        vec4 t = texture2D(tRow, vU), q = texture2D(tRowN, vU);
        float cut = mix(.34, .2, smoothstep(10., 50., far));
        if(t.a < cut) discard;
        // 縮小的貼圖把空的地方（黑的）也平均進來了，除回去才是稻子本來的顏色
        vec3 row = t.rgb/max(t.a, .05), m = q.xyz/max(q.a, .05)*2. - 1.;
        vec3 side = vec3(vD.x, 0., vD.y), face = vec3(-vD.y, 0., vD.x);
        vec3 seen = cameraPosition - vP;
        // 稻穗是一粒一粒圓的，從哪邊看，看到的都是朝著自己的那一面；照長條的方向算，橫的直的一淡一深，田裡就會有格子
        vec3 front = normalize(mix(normalize(vec3(seen.x, 0., seen.z)), face*(dot(face, seen) > 0. ? 1. : -1.), edge*.5));
        vec3 n = normalize(side*m.x + front*max(m.z, .15) + vec3(0., m.y + .5, 0.));
        vec3 c = ripen(row*row*(.86 + .3*texture2D(tNoise, vP.xz*.11).g), k);
        // 一叢一叢的那邊看得到葉子跟葉子互相遮的陰影，接手的地方先暗一點，再慢慢亮起來
        c *= mix(.74, 1., smoothstep(uReach, uReach + 24., far));
        // 長條隔得比真的行距遠，照實往下暗，一排一排就像矮籬笆；真的田裡中間還有稻子，看得到的都是上層
        vec3 col = paddy(c, n, vP, (TALL - vY)*mix(uDeep, 1., edge), .16 + .8*smoothstep(.1, .78, vY), vW, edge*.8);
        gl_FragColor = vec4(airy(col, vP), 1.);
      }`})}function Z(t,r,i){let a=[],o=new f,s=v(31),u=t=>new e({side:2,toneMapped:!1,uniforms:{tRice:{value:r},tRiceN:{value:i}},vertexShader:`attribute vec3 side; attribute vec4 kind; varying vec3 vN, vS, vC; varying vec2 vU; varying float vK; void main(){ vN = mat3(modelMatrix)*normal; vS = mat3(modelMatrix)*side; vU = uv; vC = kind.rgb; vK = kind.a; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec3 vN, vS, vC; varying vec2 vU; varying float vK; uniform sampler2D tRice, tRiceN;
      void main(){ vec4 t = texture2D(tRice, vU); if(t.a < .42 && vK > 0.) discard;
        vec3 n = normalize(vN); if(n.z < 0.) n = -n;
        if(vK > 0.){ vec3 m = texture2D(tRiceN, vU).xyz*2. - 1.; n = normalize(n*max(m.z, .1) + normalize(vS)*m.x*1.3); }
        ${t} }`}),d=u(`gl_FragColor = vec4(sqrt(clamp(t.rgb*vC, 0., 1.)), 1.);`),m=u(`gl_FragColor = vec4(n*.5 + .5, 1.);`),h=[];for(let e=0;e<3;e++)for(let t=0;t<6;t++){let r=G(s,!0).into(new l),[i,a,c,u]=[((t+e%2*.5)/6-.5)*1.2+s.range(-.03,.03),(e-1)*.14,s.range(.9,1.1),s.next()*6];for(let e of[-1.2,0,1.2]){let t=new n(r,d);t.position.set(i+e,0,a),t.rotation.y=u,t.scale.y=c,t.frustumCulled=!1,o.add(t),h.push(t)}}let y=new _(-.6,.6,1,0,.1,10);y.position.set(0,0,4),y.updateMatrixWorld();let[b,S,w,T]=[t.getRenderTarget(),t.getClearColor(new c),t.getClearAlpha(),t.shadowMap.autoUpdate];t.shadowMap.autoUpdate=!1;for(let e of[d,m]){let n=new x(1024,768,{samples:4,generateMipmaps:!0,minFilter:g,magFilter:C,wrapS:p,anisotropy:4});for(let t of h)t.material=e;t.setRenderTarget(n),t.setClearColor(e===d?new c(.62,.55,.34):new c(.5,.6,.9),0),t.clear(),t.render(o,y),a.push(n)}t.setRenderTarget(b),t.setClearColor(S,w),t.shadowMap.autoUpdate=T;for(let e of h)e.geometry.dispose();return d.dispose(),m.dispose(),a}export{w as _,J as a,B as c,L as d,P as f,k as g,O as h,Z as i,M as l,T as m,G as n,X as o,F as p,K as r,Y as s,q as t,z as u,D as v,A as y};