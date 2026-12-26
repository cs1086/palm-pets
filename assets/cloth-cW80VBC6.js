import{Di as e,Ji as t,Jt as l,Tr as r,Ui as i,an as a,on as o,sr as s,yr as c}from"./index-H86Ka6gG.js";import{n}from"./kit-C8mXY0SK.js";var u=`vec3 unit(vec3 v){ return v*inversesqrt(max(dot(v, v), 1e-12)); }`,d=`
#include <common>
${a}
${l}
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
struct DirectionalLight { vec3 direction; vec3 color; };
#if NUM_DIR_LIGHTS > 0
uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];
#endif
#define HAS_NORMAL
/** 布：x 是摺子裡暗多少，其餘是 0。毛絮和車線：走向、半寬（公尺，正負是左右兩側） */
attribute vec4 aYarn;
uniform vec2 uTile;
uniform float uHeight;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vView;
varying float vOpen;
varying float vLamp;
/** 一根毛絮佔滿一個像素的幾成；布一律是 1 */
varying float vFine;
${u}
void main(){
  #include <skinbase_vertex>
  mat4 pull = skinWeight.x*boneMatX + skinWeight.y*boneMatY + skinWeight.z*boneMatZ + skinWeight.w*boneMatW;
  pull = bindMatrixInverse*pull*bindMatrix;
  vec4 world = modelMatrix*pull*vec4(position, 1.);
  vec3 wn = unit(mat3(modelMatrix)*mat3(pull)*normal);
  vUv = uv*uTile;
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
`,f=`
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
${o}
uniform sampler2D tDye;
uniform sampler2D tWeave;
uniform vec3 uDye;
uniform vec3 uLining;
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
${u}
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
`,p,m=new WeakMap;function h(e,t){let l=m.get(e);l||m.set(e,l=new Map);let r=l.get(t);return r||((r=_(e,n[t])).catch(()=>l.delete(t)),l.set(t,r)),r}async function g(e,t,l){let{uDye:r,uLining:i}=(await h(e,t)).uniforms;r.value.set(l),i.value.set(l)}async function _(l,a){if(!a)throw Error(`沒有這種料子`);let o=await a.maps?.()??function(){let e=(...e)=>{let t=new r(new Uint8Array(e),1,1);return t.needsUpdate=!0,t};return p??={d:e(255,255,255,255),n:e(128,128,255,255)}}(),{uSH:n,uBall:u,uGround:m,uPool:h,uCover:g,uMark:_,uSpark:v,uSparkLit:y}=l.pelt.material.uniforms,b=new c(a.color),[x,S]=a.grain??[.38*(a.rough??1),.62*(a.rough??1)],C=new e({vertexShader:d,fragmentShader:f,lights:!0,side:2,alphaToCoverage:!0,transparent:!!a.clear,blending:5,blendSrc:201,blendDst:a.clear?201:200,blendSrcAlpha:200,blendDstAlpha:a.clear?201:200,depthWrite:!a.clear,uniforms:{...i.clone(s.lights),uSH:n,uBall:u,uGround:m,uPool:h,uCover:g,uMark:_,uSpark:v,uSparkLit:y,uHeight:l.hair.uniforms.uHeight,uTile:{value:o.d.repeat},tDye:{value:o.d},tWeave:{value:o.n},uDye:{value:b},uLining:{value:new c(a.lining??b)},uGrain:{value:new t(a.bump??1,x,S,+!!a.deep)},uKind:{value:new t(a.metal??0,a.sheen??0,a.soft??.12,a.thin??0)}}});return Object.assign(C.defaultAttributeValues,{aYarn:[0,0,0,0]}),C}export{g as dye,h as worn};