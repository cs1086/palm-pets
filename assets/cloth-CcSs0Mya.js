import{t}from"./rolldown-runtime-P3Pd_6ND.js";import{Ca as e,En as n,Gr as r,Nr as i,Tn as a,Zr as o,ac as s,ln as c,na as l,oc as u,va as d}from"./index-DLGCHhqw.js";import{n as f}from"./kit-CsTJO28g.js";var p=t({dye:()=>b,paint:()=>S,worn:()=>y}),m=`vec3 unit(vec3 v){ return v*inversesqrt(max(dot(v, v), 1e-12)); }`,h=`
#include <common>
${a}
${c}
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
struct DirectionalLight { vec3 direction; vec3 color; };
#if NUM_DIR_LIGHTS > 0
uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];
#endif
#define HAS_NORMAL
/** 布：x 是摺子裡暗多少，其餘是 0。毛絮和車線：走向、半寬（公尺，正負是左右兩側） */
attribute vec4 aYarn;
attribute float aAccent;
varying vec3 vPrint;
uniform vec2 uTile;
uniform float uHeight;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vView;
varying float vOpen;
varying float vLamp;
/** 一根毛絮佔滿一個像素的幾成；布一律是 1 */
varying float vFine;
${m}
void main(){
  #include <skinbase_vertex>
  mat4 pull = skinWeight.x*boneMatX + skinWeight.y*boneMatY + skinWeight.z*boneMatZ + skinWeight.w*boneMatW;
  pull = bindMatrixInverse*pull*bindMatrix;
  vec4 world = modelMatrix*pull*vec4(position, 1.);
  vec3 wn = unit(mat3(modelMatrix)*mat3(pull)*normal);
  vUv = uv*uTile;
  vPrint = vec3(uv, aAccent);
  vOpen = openness(world.xyz, wn)*(aYarn.w == 0. ? 1. - aYarn.x : 1.);
  vLamp = poolAt(world.xyz);
  vec4 mvPosition = viewMatrix*world;
  vFine = 1.;
  if(aYarn.w != 0.){
    // 毛絮左右兩側的頂點存在同一個位置，到這裡才撐開成面向鏡頭的細絲；至少畫一個多像素寬，真正多細交給覆蓋率
    vec3 side = cross(mat3(viewMatrix)*(mat3(modelMatrix)*mat3(pull)*aYarn.xyz), mvPosition.xyz);
    float real = abs(aYarn.w), drawn = max(real, -1.3*mvPosition.z/(projectionMatrix[1][1]*uHeight));
    mvPosition.xyz += side*(sign(aYarn.w)*drawn/max(length(side), 1e-7));
    vFine = real/drawn*.999;
  }
  vView = -mvPosition.xyz;
  vN = mat3(viewMatrix)*wn;
  gl_Position = projectionMatrix*mvPosition;
  vec3 transformedNormal = vN;
  vec4 worldPosition = world;
  #if NUM_DIR_LIGHTS > 0
    // 投影用的是外擴過的毛皮，衣服有一半陷在毛裡，會被自己壓著的毛整片蓋暗；往光的方向挪出來再查
    worldPosition.xyz += inverseTransformDirection(directionalLights[0].direction, viewMatrix)*.0035;
  #endif
  #include <shadowmap_vertex>
}
`,g=`
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
${n}
uniform sampler2D tDye;
uniform sampler2D tWeave;
uniform vec3 uDye;
uniform vec3 uLining;
varying vec3 vPrint;
uniform vec3 uMain;
uniform vec3 uTrim;
uniform vec4 uPrint;
float ink(float d, float aa) { return 1. - smoothstep(-aa, aa, d); }
float printMask(vec2 uv, float kind) {
  vec2 p = fract(uv) - .5;
  float aa = clamp(length(fwidth(uv))*.5, .006, .24);
  float r = length(p);
  if(kind < 1.5) return ink(r - .235, aa);
  if(kind < 2.5) return dot(vec2(.5), 1. - smoothstep(vec2(.17-aa), vec2(.17+aa), abs(p)));
  if(kind < 3.5) return ink(abs(p.y) - .18, aa);
  if(kind < 5.5){
    float a = atan(p.y, p.x + .00001);
    float petal = .27 + .085*cos(5.*a);
    if(kind < 4.5) return ink(r - petal, aa)*smoothstep(.05-aa, .09+aa, r);
    float flower = ink(r - .33 - .066*cos(8.*a), aa);
    float leaf = ink(length((abs(p)-.39)*vec2(1., 2.)) - .12, aa);
    return max(leaf*.7, flower*(.72 + .28*cos(34.*r + 2.*sin(8.*a))));
  }
  if(kind < 6.5) return mix(mod(dot(floor(uv), vec2(1.)), 2.), .5, ink(abs(p.x+p.y)-.05, aa));
  if(kind < 7.5) return ink(abs(fract(uv.y + .8*abs(p.x))-.5) - .16, aa);
  if(kind < 8.5) return ink(abs(p.x)+abs(p.y) - .42, aa);
  if(kind < 9.5) return ink(abs(p.y - .17*sin(6.283185*uv.x)) - .13, aa);
  if(kind < 10.5) return ink(r - .27 - .115*cos(5.*atan(p.x, p.y + .00001)), aa);
  p.y -= .28*sqrt(abs(p.x));
  return ink(length(p*vec2(.9, 1.15)) - .29, aa);
}
/** 凹凸多深、粗糙度的倍數與位移、貼圖的深淺是不是線之間的縫 */
uniform vec4 uGrain;
/** 金屬、表面的細絨、光滲過明暗交界多少、薄到背光透得過來多少 */
uniform vec4 uKind;
uniform vec4 uMark;
uniform vec4 uSpark;
uniform vec3 uSparkLit;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vView;
varying float vOpen;
varying float vLamp;
varying float vFine;
${m}
/** 這一點是一根毛絮，不是布面 */
bool lint;
/** 表面立著一層短絨，側著看才看得到：看多斜、什麼顏色。絨是浮在整片布上的，照布面算，不照一條條毛線的凹凸算 */
float rim;
vec3 down;
vec3 clothLight(vec3 albedo, vec3 f0, vec3 N, vec3 V, vec3 L, vec3 light, float shadow, float rough){
  float nl = dot(N, L);
  float wrap = lint ? .7 : uKind.z;
  float soft = clamp((nl + wrap)/(1. + wrap), 0., 1.);
  float nv = max(.02, abs(dot(N, V))), lit = clamp(nl, 0., 1.);
  vec3 H = normalize(L + V);
  float nh = clamp(dot(N, H), 0., 1.), a = rough*rough, a2 = a*a, d = nh*nh*(a2 - 1.) + 1.;
  vec3 f = f0 + (1. - f0)*pow(1. - clamp(dot(V, H), 0., 1.), 5.);
  // 粗的表面側著看會自己擋住自己，少了這一項，毛線的每一個斜面都會泛白，像上了蠟
  float mask = .5/max(lit*sqrt(a2 + (1. - a2)*nv*nv) + nv*sqrt(a2 + (1. - a2)*lit*lit), 1e-3);
  vec3 spec = min(a2/(d*d)*mask, 12.)*f*lit;
  // 光從背後來的時候，立著的絨整圈亮起來
  float back = pow(clamp(dot(-V, L)*.5 + .5, 0., 1.), 4.);
  vec3 nap = down*uKind.y*rim*(.3*clamp(nl*.6 + .4, 0., 1.) + 1.6*back);
  vec3 through = albedo*uKind.w*clamp(-nl, 0., 1.);
  return light*(shadow*(albedo*soft + spec) + mix(shadow, 1., .3)*(nap + through));
}

void main(){
  // 內插出來的 1 會差一點點，留一點餘地
  lint = vFine < .9995;
  float face = gl_FrontFacing || lint ? 1. : -1.;
  vec3 V = normalize(vView);
  vec3 N = unit(vN)*face;
  vec3 dye = texture(tDye, vUv).rgb;
  vec3 weave = texture(tWeave, vUv).xyz;
  vec3 base = face > 0. ? uDye : uLining;
  if(uPrint.x > 0. || uPrint.y > 0.){
    float zone = smoothstep(.35, .65, vPrint.z);
    float mask = uPrint.y > 0. ? printMask(vPrint.xy*uPrint.z, uPrint.y) : 0.;
    if(uPrint.x > 0.){
      base = mix(uMain, uTrim, mix(zone, 1.-zone, mask));
      dye = vec3(clamp(dot(dye, vec3(.3, .59, .11))*1.25, .28, 1.));
    } else base = mix(base, uTrim, mask);
  }
  // 縫隙裡的光是在同色的毛線之間彈來彈去才出來的，越暗的地方顏色越濃，不是變灰。毛絮浮在外面，沒有縫隙；
  // 車線不吃貼圖，皮革的底色是乘在深色貼圖上的、比 1 還大，直接用會像在發光，最亮就到米白的棉線
  vec3 albedo = lint ? min(base*mix(.6, 1., uGrain.w), vec3(.72, .64, .5)) : base*dye/(1. - uGrain.w*min(base, vec3(.9))*(1. - dye));
  down = mix(albedo, sqrt(albedo), .4);
  float edge = 1. - max(.12, abs(dot(N, V)));
  rim = lint ? .75 : edge*edge*edge;
  float rough = clamp(weave.z*uGrain.y + uGrain.z, .05, 1.);
  // 織紋的凹凸
  vec3 dx = dFdx(-vView), dy = dFdy(-vView);
  vec2 sx = dFdx(vUv), sy = dFdy(vUv);
  vec3 across = cross(dy, N), along = cross(N, dx);
  vec3 T = across*sx.x + along*sy.x, B = across*sx.y + along*sy.y;
  float most = max(dot(T, T), dot(B, B));
  vec2 lean = (weave.xy*2. - 1.)*uGrain.x;
  if(most > 0. && !lint) N = normalize((T*lean.x + B*lean.y)*(face*inversesqrt(most)) + N*sqrt(max(.05, 1. - dot(lean, lean))));
  vec3 wn = (vec4(N, 0.)*viewMatrix).xyz, wv = (vec4(V, 0.)*viewMatrix).xyz;

  vec3 f0 = mix(vec3(.04), albedo, uKind.x);
  albedo *= 1. - uKind.x;
  // 織紋的斜面側著看幾乎跟視線平行，照鏡面算會整條泛白
  float nv = clamp(dot(N, V), .12, 1.);
  vec3 sky = ambientAt(wn);
  vec3 color = sky*albedo*bounced(vOpen, albedo);
  // 金屬靠的是映出四周：天比地亮，地平線上那一圈東西最暗
  vec3 r = reflect(-wv, wn);
  vec3 around = ambientAt(r);
  around *= mix(1., mix(.55, 1.5, smoothstep(-.12, .16, r.y))*(1. - .5*exp(-pow((r.y + .02)/.13, 2.))), (1. - rough)*uKind.x);
  color += around*(f0 + (max(vec3(1. - rough), f0) - f0)*pow(1. - nv, 5.))*vOpen;
  color += (ambientAt(-wv) + sky)*down*(uKind.y*.35*rim*vOpen);
  if(uKind.w > 0.) color += ambientAt(-wn)*albedo*(uKind.w*.5*vOpen);
  #if NUM_DIR_LIGHTS > 0
    float shadow = 1.;
    #pragma unroll_loop_start
    for(int i = 0; i < NUM_DIR_LIGHTS; i++){
      shadow = 1.;
      #if defined(USE_SHADOWMAP) && (UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS)
        shadow = receiveShadow ? getShadow(directionalShadowMap[i], directionalLightShadows[i].shadowMapSize, directionalLightShadows[i].shadowIntensity, directionalLightShadows[i].shadowBias, directionalLightShadows[i].shadowRadius, vDirectionalShadowCoord[i]) : 1.;
      #endif
      color += clothLight(albedo, f0, N, V, directionalLights[i].direction, directionalLights[i].color*(UNROLLED_LOOP_INDEX == 0 ? RECIPROCAL_PI*vLamp : RECIPROCAL_PI), shadow*mix(vOpen, 1., .45), rough);
    }
    #pragma unroll_loop_end
  #endif
  if(uSparkLit.r + uSparkLit.g + uSparkLit.b > 0.){
    vec3 to = (viewMatrix*vec4(uSpark.xyz, 1.)).xyz + vView;
    float d2 = dot(to, to);
    color += clothLight(albedo, f0, N, V, to/sqrt(d2), uSparkLit*RECIPROCAL_PI/(d2 + uSpark.w*uSpark.w), vOpen, rough);
  }
  // 躲進黑影裡的時候，衣服也要一起沉下去
  color *= 1. - uMark.y*.985;
  // 同一個覆蓋率永遠蓋住同樣的取樣點，太細的就整根不見，所以要抽籤：大半是每根抽一次，才會是連續的細絲
  float cover = 1.;
  if(lint){
    float lot = mix(fract(dot(vUv, vec2(917.3, 653.1))), fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), .35);
    cover = clamp((vFine - lot)*2.2 + .5, 0., 1.);
  }
  // 透明度只拿來決定覆蓋率；寫進畫面的一律是 0，跟毛一樣代表「這裡是寵物」
  gl_FragColor = vec4(color, cover);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,_,v=new WeakMap;function y(t,e,n=``){let r=n+`:`+e,i=v.get(t);i||v.set(t,i=new Map);let a=i.get(r);return a||((a=C(t,f[e],n===`shades`&&e===`lens`)).catch(()=>i.delete(r)),i.set(r,a)),a}async function b(t,e,n){let{uDye:r,uLining:i}=(await y(t,e,e===`canvas`?`backpack`:``)).uniforms;r.value.set(n),i.value.set(n)}var x={raincoat:[11,9],"belly-band":[7,0,5],"stall-apron":[19,0,3],"tweed-vest":[4,1,2],"sleep-robe":[16,0],"banquet-vest":[5,3],"dot-bib":[6,0,1],"ear-pearl":[0,10],"ear-daisy":[0,10],"ear-rice":[10,13],"ear-leaf":[12,14],"tail-cream":[0,7],"tail-pom":[0,22],"tail-fragile":[0,7],"hand-boba":[1,8],"hand-umbrella":[11,3],"hand-fan":[0,2,4],"hand-seed":[5,0],"slipper-hat":[0,18],"school-cap":[11,10],"bento-cape":[14,7,3],"elem-bag":[18,0],shades:[5,3]};function S(t,e,n){if(e===`lens`||e===`slot`)return;let{uMain:r,uTrim:i,uPrint:a}=t.uniforms,o=x[n.id],[c,l]=n.dye??o??[-1,-1],d=!!(s[c]&&s[l]);r.value.set(s[c]??s[0]),i.value.set(s[l]??s[0]);let f=n.pattern??o?.[2]??0,p=e.startsWith(`knit`)?.2:e===`straw`?.68:e===`brass`?3:7;a.value.set(+!!d,u[f]&&!e.startsWith(`yarn`)?f:0,p,0)}async function C(t,n,a){if(!n)throw Error(`沒有這種料子`);let s=await n.maps?.()??function(){let t=(...t)=>{let e=new o(new Uint8Array(t),1,1);return e.needsUpdate=!0,e};return _??={d:t(255,255,255,255),n:t(128,128,255,255)}}(),{uSH:c,uBall:u,uGround:f,uPool:p,uCover:m,uMark:v,uSpark:y,uSparkLit:b}=t.pelt.material.uniforms,x=new r(n.color),[S,C]=n.grain??[.38*(n.rough??1),.62*(n.rough??1)],w=new l({vertexShader:h,fragmentShader:g,lights:!0,side:2,alphaToCoverage:!0,transparent:!!n.clear,blending:5,blendSrc:201,blendDst:a?213:n.clear?201:200,blendAlpha:a?.46:0,blendSrcAlpha:200,blendDstAlpha:n.clear?201:200,depthWrite:!n.clear,uniforms:{...d.clone(i.lights),uSH:c,uBall:u,uGround:f,uPool:p,uCover:m,uMark:v,uSpark:y,uSparkLit:b,uHeight:t.hair.uniforms.uHeight,uTile:{value:s.d.repeat},tDye:{value:s.d},tWeave:{value:s.n},uDye:{value:x},uMain:{value:new r},uTrim:{value:new r},uPrint:{value:new e(0,0,0,0)},uLining:{value:new r(n.lining??x)},uGrain:{value:new e(n.bump??1,S,C,+!!n.deep)},uKind:{value:new e(n.metal??0,n.sheen??0,n.soft??.12,n.thin??0)}}});return Object.assign(w.defaultAttributeValues,{aYarn:[0,0,0,0],aAccent:[0]}),w}export{b as n,y as r,p as t};