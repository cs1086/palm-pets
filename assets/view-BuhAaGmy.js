import{$r as e,Gi as t,Gs as n,Hs as r,Ki as i,Ti as a,Wi as o,Ws as s,Yr as c,_r as l,dr as u,fi as d,qs as f,ur as p,zn as m}from"./index-CItYHh5l.js";var h=Math.PI*2,g=new t(0,1,0),_=1.75,v=5.4,y=[[2.72,4.02],[3.5,4.3],[4.46,5.05],[4.94,6.4],[4.9,7.8],[4.42,9.15],[3.5,10.35],[2.4,11.3],[1.55,11.7],[.98,11],[.7,9.7],[.72,8.3],[1.3,6.95],[2.15,5.6]],b=8.2,x=.44,S=e=>x*(e-7.4)/3.7,C=1.5,w=12.2,T=32,E=new t(-2.55,7.7,.2),D={r:0,y:0,nr:0,ny:0};function O(e){let t=y.length,n=Math.floor(e),r=e-n,[i,a,o,s]=[-1,0,1,2].map(e=>y[(n+e+t)%t]),c=e=>.5*(2*a[e]+(o[e]-i[e])*r+(2*i[e]-5*a[e]+4*o[e]-s[e])*r*r+(3*a[e]-i[e]-3*o[e]+s[e])*r**3),l=e=>.5*(o[e]-i[e]+2*(2*i[e]-5*a[e]+4*o[e]-s[e])*r+3*(3*a[e]-i[e]-3*o[e]+s[e])*r*r),[u,d]=[l(0),l(1)],f=Math.hypot(u,d)||1;return Object.assign(D,{r:c(0),y:c(1),nr:d/f,ny:-u/f})}var k=`
varying vec4 vConch; varying vec3 vRest;
uniform vec4 uConch;      // 換成圓殼幾成、糊掉幾成、身上還沾著幾成沙、燈泡的倒影多亮
uniform vec3 uKeyDir, uKeyLit, uSparkLit; uniform vec4 uSpark; uniform vec3 uFur;
${m}
/** 圓殼上的這一點，在螺線上是第幾圈、橫切線上多高。more 是當成多繞了幾圈 */
vec2 coil(vec3 p, float more){
  float turn = fract(atan(p.x, p.z)/6.2831853 + .25) - 1. + more;
  float g = max(p.y*100., .01)*exp(-turn*.5596);
  float m = max(0., ceil(log(4.02/g)/.5596));
  return vec2(turn - m, g*exp(m*.5596));
}
struct Skin { vec3 color; float high; float rough; };
/** wide 是一個像素跨過幾條肋：太遠就不畫細的 */
Skin conchSkin(float turn, float g, float wide, float blur){
  float at = (g - 4.02)*${C.toFixed(2)}, i = floor(at), f = at - i;
  float seen = smoothstep(.75, .25, wide), seam = min(g - 4.02, mix(9., 7.035 - g, blur));
  float dome = 1. - pow(abs(f*2. - 1.), 3.), groove = smoothstep(.62, 1., abs(f*2. - 1.))*seen;
  float h1 = fract(sin(i*12.9898 + 4.1)*43758.5453), h2 = fract(h1*57.31);
  // 每條肋上一個一個的月牙：前緣彎的、後緣淡出去。有的地方擠在一起，有的地方幾乎沒有
  float n = grit(vec3(turn*5., i*3.7, 2.)), fine = grit(vec3(turn*41., g*3.1, 6.)), zone = grit(vec3(turn*3.1 + 7., g*.5, 1.));
  float run = turn*(7. + 5.*h1) + h2 + (n - .5)*1.1, p = fract(run + .3*(f - .5)*(f - .5)*4.), k = fract(sin(floor(run)*78.233 + i*3.1)*43758.5453);
  float long_ = .06 + .5*zone*(.45 + .8*k);
  float mark = smoothstep(0., .06, p)*smoothstep(long_ + .16, long_, p)*smoothstep(.02, .22, dome)*step(.14, k);
  // 轉快了，月牙被拉成一條一條長長的影子：有的肋幾乎整圈是褐色的，有的還是白的
  float drag = fract(turn*(1.1 + .9*h1) + h2), band = smoothstep(.3, .75, h1), smear = mix(.12, .8, band)*(.55 + .45*smoothstep(0., .4, drag)*smoothstep(1., .55, drag))*smoothstep(.0, .3, dome);
  mark = mix(mark, smear, blur);
  vec3 cream = mix(mix(vec3(.74, .55, .35), vec3(.85, .71, .52), fine), vec3(.88, .7, .5), blur*.7);
  vec3 c = mix(cream, mix(vec3(.21, .058, .018), vec3(.33, .11, .035), n), mark*.94);
  // 肋和肋中間的溝比較深
  c = mix(c, vec3(.17, .06, .022), groove*mix(.72, .92, blur));
  // 生長線：一條一條很細的，沿著口緣的形狀
  float line = pow(.5 + .5*sin((turn*96. + n*1.6)*6.2831853), 5.)*smoothstep(.5, .15, wide)*(1. - blur);
  c *= 1. - .16*line;
  // 糊成一條一條的細線
  c *= mix(1., .62 + .76*grit(vec3(turn*1.6, g*8.5, 4.)), blur*smoothstep(1.2, .3, wide*4.));
  // 尖端磨得發白
  float worn = smoothstep(-2.4, -4.6, turn);
  c = mix(c, vec3(.76, .6, .5), worn*.65);
  // 縫合線裡暗
  c *= mix(mix(.36, .5, blur), 1., smoothstep(.0, .34, seam));
  float rough = mix(.34, .62, max(groove, worn*.6)) + .1*(fine - .5);
  return Skin(c, dome*mix(.00042, .00078, blur)*seen + line*-.00005 *smoothstep(0., .3, mix(1., seam, blur)) + fine*.00006*(1. - blur) + smoothstep(.3, 0., seam)*-.0006, mix(rough, .22 + .3*groove, blur));
}
`,A={vertexShader:`
    attribute vec4 aRing; varying vec4 vRing; varying vec3 vAt, vN, vOwn, vViewPosition;
    void main(){
      vec4 w = modelMatrix*vec4(position, 1.); vAt = w.xyz; vOwn = position; vN = mat3(modelMatrix)*normal; vRing = aRing; vViewPosition = -(viewMatrix*w).xyz;
      gl_Position = projectionMatrix*viewMatrix*w;
    }`,fragmentShader:`
    varying vec4 vRing; varying vec3 vAt, vN, vOwn, vViewPosition;
    uniform vec3 uEar, uEye, uAmb; uniform vec4 uFast; uniform vec2 uWide[33]; uniform mat4 modelMatrix;
    ${k}
    vec2 wideAt(float y){
      float u = clamp(y/${w.toFixed(1)}, 0., .9999)*${T.toFixed(1)}; int i = int(u);
      return mix(uWide[i], uWide[i + 1], u - float(i));
    }
    void main(){
      vec3 V = normalize(cameraPosition - vAt), N, skin, p = vAt; float a;
      if(vRing.x > .5){
        N = normalize(vN); if(dot(N, V) < 0.) N = -N;
        a = vRing.y*smoothstep(0., .5, abs(dot(N, V)))*(1. + .35*sin(vRing.w*12.566 - uFast.y));
        skin = uEar;
      } else {
        // 視線離軸最近的那一點：比實心的寬、比口緣窄，就有一部分的時間擋得到
        vec3 D = normalize(vOwn - uEye); vec3 c = uEye - D*dot(uEye.xz, D.xz)/max(dot(D.xz, D.xz), 1e-3);
        float r = length(c.xz)*100.; vec2 w = wideAt(c.y*100.);
        float inner = max(w.x*.97, w.x*.72 + .05);
        a = smoothstep(w.x*.72, inner, r)*pow(1. - smoothstep(inner, max(w.y, inner + .05), r), 1.25)*mix(.3, .92, smoothstep(.2, 2., w.x))*smoothstep(12., 10.2, c.y*100.)*smoothstep(.8, 2.6, c.y*100.);
        // 從上面往下看，離軸多近就說不準了：收掉
        a *= mix(.12, 1., smoothstep(.72, .46, abs(D.y)));
        if(a < .004) discard;
        vec2 on = coil(c, 0.); Skin s = conchSkin(on.x, on.y, .12, 1.);
        vec2 last = coil(c, 1.); Skin t = conchSkin(last.x, last.y, .12, 1.);
        skin = mix(t.color, s.color, smoothstep(0., .3, fract(atan(c.x, c.z)/6.2831853 + .25)));
        // 靠近軸的地方，左右兩邊的螺紋對不上：只留平均的顏色
        skin = mix(vec3(.6, .43, .3), skin, .72*smoothstep(.2, .6, r/max(w.y, .1)));
        N = normalize(mat3(modelMatrix)*vec3(c.x, -.2*length(c.xz), c.z) + V*.012); p = (modelMatrix*vec4(c, 1.)).xyz;
      }
      vec3 toLamp = uSpark.xyz - p; float d2 = dot(toLamp, toLamp);
      vec3 light = uAmb + uKeyLit*(vec3(.075, .06, .045) + .3*max(dot(N, uKeyDir), 0.) + .3*pow(max(dot(-V, uKeyDir), 0.), 3.)) + min(uSparkLit/max(d2, 1e-3), vec3(4.))*(.05 + .25*max(dot(N, toLamp)/sqrt(d2), 0.));
      gl_FragColor = vec4(skin*light*a, a)*uFast.x;
    }`},j=new t,[M,N]=[new d,new d],P=class{mesh;halo;kit;solid;all;u={uConch:{value:new i(0,0,0,1)},uFur:{value:new l(`#a8703c`)},uKeyDir:{value:new t(0,1,0)},uKeyLit:{value:new t},uSpark:{value:null},uSparkLit:{value:null}};fast={uFast:{value:new i(0,0,0,0)},uEar:{value:new l(`#b07a68`)},uEye:{value:new t},uAmb:{value:new t},uWide:{value:[]}};constructor(t,r){this.kit=t,this.u.uSpark.value=r.at,this.u.uSparkLit.value=r.color;let{g:i,solid:a,all:l,wideAt:d}=function(e,t){let r=Math.round(88*e),i=Math.round(58*e),a=[{turn:-14,off:0,sheen:0,deep:0}],c=Math.round(v*i);for(let e=0;e<=c;e++)a.push({turn:-5.4+e/c*v,off:0,sheen:0,deep:0});for(let[e,t,n]of[[.006,.08,.25],[.016,.24,.7],[.027,.34,1],[.036,.33,1],[.041,.22,1],[.04,.06,1],[.033,-.08,1],[.02,-.17,1]])a.push({turn:e,off:t,sheen:n,deep:0});let l=Math.round(26*e);for(let e=0;e<=l;e++)a.push({turn:-e/l*.62,off:-.2,sheen:1,deep:e/l});let d=r+1,m=a.length*d,g=new Float32Array((m+4161)*3),x=new Float32Array((m+4161)*3),E=new Float32Array((m+4161)*4),D=w,k=new Float32Array(2736);for(let[e,t]of a.entries()){let i=_**t.turn;for(let a=0;a<d;a++){let o=a%r/r,c=o<.76?o/.76*b:b+(o-.76)/.24*(y.length-b),l=O(c),u=f(0,.5,c)*f(8.799999999999999,7.6,c),p=l.y,m=(p-y[0][1])*C,_=1-Math.abs((m-Math.floor(m))*2-1)**2.4,v=Math.exp(-(((c-1.95)/.62)**2)),x=Math.max(0,Math.cos(t.turn*h*8.5))**1.3*v*f(.05,-.1,t.turn),w=t.off*(t.sheen>0&&t.off>0?.3+.7*u:1)+u*(_*.075+.36*x)+.05*(n(t.turn*5+40,p*.8,3)-.5),[T,A]=[Math.max(0,l.r+l.nr*w)*i,(p+l.ny*w)*i],j=t.turn*h-Math.PI/2-S(p),M=e*d+a;if(g.set([T*Math.sin(j),A,T*Math.cos(j)],M*3),E.set([t.turn,p,t.sheen,t.sheen?Math.exp(-t.deep*5.5):s(.42,1,f(0,.55,c)*f(10.6,7.799999999999999,c))],M*4),t.sheen<.3&&c<b&&t.turn>-2.2){let[e,t]=[Math.round(A/D*56),Math.floor((j/h%1+1)*48)%48];e>=0&&e<=56&&(k[e*48+t]=Math.max(k[e*48+t],T))}}}let A=new Float32Array(6);for(let e=0;e<a.length;e++)for(let t=0;t<d;t++){let[n,i]=[Math.max(0,e-1)*d+t,Math.min(a.length-1,e+1)*d+t],[o,s]=[e*d+(t+r-1)%r,e*d+(t+1)%r];for(let e=0;e<3;e++)A[e]=g[i*3+e]-g[n*3+e],A[3+e]=g[s*3+e]-g[o*3+e];let[c,l,u]=[A[1]*A[5]-A[2]*A[4],A[2]*A[3]-A[0]*A[5],A[0]*A[4]-A[1]*A[3]],f=1/(Math.hypot(c,l,u)||1);x.set([c*f,l*f,u*f],(e*d+t)*3)}let j=[];for(let e=0;e+1<a.length;e++)for(let t=0;t<r;t++){let[n,r]=[e*d+t,(e+1)*d+t];j.push(n,r,r+1,n,r+1,n+1)}let M=j.length,N=new Float32Array(57),P=new Float32Array(57);for(let e=0;e<=56;e++){let n=k.slice(e*48,(e+1)*48).sort();N[e]=n[Math.floor(48*(t?s(.42,.68,f(6.2,8.6,e/56*D)):.66))],P[e]=n[47]}for(let e of[N,P]){for(let t=1;t<56;t++)e[t]<=0&&e[t+1]>0&&(e[t]=(e[t-1]+e[t+1])/2);for(let t=0;t<2;t++){let t=e.slice();for(let n=1;n<56;n++)e[n]=t[n-1]*.25+t[n]*.5+t[n+1]*.25}}let F=56;for(;F>1&&N[F]<1.2;)F--;for(let e=0;e<=56;e++){let t=e>F,n=t?(e-F)/(56-F):0,r=t?F/56*D-.9*n*n*(2-n):e/56*D,i=t?N[F]*(1-n)**.8:N[e];for(let a=0;a<=72;a++){let o=a/72*h,s=m+e*73+a;g.set([i*Math.sin(o),r,i*Math.cos(o)],s*3),E.set([0,r,2,t?1-n:1],s*4)}}for(let e=0;e<=56;e++){let[t,n]=[Math.max(0,e-1),Math.min(56,e+1)].map(e=>(m+e*73)*3),[r,i]=[g[n+1]-g[t+1],g[n+2]-g[t+2]],a=Math.hypot(r,i)||1;for(let t=0;t<=72;t++){let n=t/72*h;x.set([r/a*Math.sin(n),-i/a,r/a*Math.cos(n)],(m+e*73+t)*3)}}for(let e=0;e<56;e++)for(let t=0;t<72;t++){let[n,r]=[m+e*73+t,m+(e+1)*73+t];j.push(n,n+1,r+1,n,r+1,r)}for(let e=0;e<g.length;e++)g[e]*=.01;let I=new u;I.setAttribute(`position`,new p(g,3)),I.setAttribute(`normal`,new p(x,3)),I.setAttribute(`aConch`,new p(E,4)),I.setIndex(j);let L=Array.from({length:33},(e,t)=>{let n=t/T*56,r=e=>s(e[Math.floor(n)],e[Math.min(56,Math.floor(n)+1)],n%1);return new o(r(N),Math.max(r(N)*1.03,r(P)))});return{g:I,solid:M,all:j.length,wideAt:L}}(t.low?.55:1,!t.low);this.solid=a,this.all=l;let m=t.keep(new e({roughness:.4,envMapIntensity:1.25}));m.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aConch; varying vec4 vConch; varying vec3 vRest;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vConch = aConch; vRest = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${k}
Skin skin; float sheen, dark, thin;`).replace(`#include <color_fragment>`,`
          bool round_ = vConch.z > 1.5;
          // 兩個模型一點一點換過去，都還寫得到深度
          float pick = gritHash(vec3(floor(gl_FragCoord.xy), 3.));
          if(round_ ? pick >= uConch.x : pick < uConch.x) discard;
          vec2 on = round_ ? coil(vRest, 0.) : vConch.xy;
          float wide = min((round_ ? fwidth(vRest.y)*100.*on.y/max(vRest.y*100., .1) : fwidth(vConch.y))*${C.toFixed(2)}, 1.);
          skin = conchSkin(on.x, on.y, wide, round_ ? 1. : uConch.y);
          if(round_){
            // 口緣那條接縫，兩邊的螺紋對不上：花四分之一圈慢慢換過去
            vec2 last = coil(vRest, 1.); Skin b = conchSkin(last.x, last.y, wide, 1.);
            float k = smoothstep(0., .3, fract(atan(vRest.x, vRest.z)/6.2831853 + .25));
            skin.color = mix(b.color, skin.color, k); skin.high = mix(b.high, skin.high, k); skin.rough = mix(b.rough, skin.rough, k);
          }
          sheen = round_ ? 0. : clamp(vConch.z, 0., 1.); dark = clamp(vConch.w, 0., 1.); thin = 0.;
          if(sheen > 0.){
            // 口緣與裡面：像上了釉，邊上淺、往裡面越來越橘
            float deep = clamp(-vConch.x*2.4, 0., 1.), n = grit(vec3(vConch.x*30., vConch.y*2.2, 9.));
            vec3 glaze = mix(vec3(.9, .72, .53), vec3(.84, .37, .17), smoothstep(-.02, .1, -vConch.x + .05*n));
            glaze = mix(glaze, vec3(.5, .14, .07), smoothstep(.1, .8, deep));
            // 口緣一對一對的白色齒，中間是深褐色
            float along = grit(vec3(vConch.y*1.3, 2., 7.)), tooth = abs(fract((vConch.y - 4.02)*${(C/2).toFixed(2)} + .35*along) - .5)*2., edge = smoothstep(.058, .03, abs(vConch.x - .018) + .012*n)*step(4.6, vConch.y);
            glaze = mix(glaze, vec3(.24, .075, .032), smoothstep(.4 + .3*along, .85, tooth)*edge*.72);
            skin.color = mix(skin.color, glaze, sheen); skin.high *= 1. - sheen; skin.rough = mix(skin.rough, .13, sheen);
            thin = sheen*smoothstep(.25, .0, deep);
          }
          if(round_){
            // 從上面看進去：口緣的橘色糊成一圈，中間是牠的毛
            float inside = 1. - dark;
            skin.color = mix(skin.color, vec3(.52, .24, .12), smoothstep(0., .25, inside));
            skin.color = mix(skin.color, uFur, smoothstep(.3, .62, inside));
            skin.high *= 1. - smoothstep(0., .2, inside); skin.rough = mix(skin.rough, .55, smoothstep(.1, .4, inside)); dark = 1. - .45*smoothstep(.5, 1., inside);
          }
          // 剛從沙裡出來：一片一片還黏著沙，溝裡卡得最久
          vec3 bit = mat3(.36, .48, -.8, -.8, .6, 0., .48, .64, .6)*vRest;
          float cling = grit(bit*95.)*.55 + grit(bit*260. + 5.)*.3 + (.0005 - skin.high)*500., stuck = smoothstep(.0, .1, cling + uConch.z*1.15 - 1.)*step(.3, grit(bit*2300.) + uConch.z*.3)*(1. - sheen*.7);
          skin.color = mix(skin.color, vec3(.44, .35, .24)*(.55 + .9*grit(bit*2900.)), stuck); skin.rough = mix(skin.rough, .95, stuck);
          diffuseColor.rgb = skin.color*mix(.25, 1., dark);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(skin.rough, .08, 1.);`).replace(`#include <normal_fragment_maps>`,`normal = gritBump(normal, skin.high, 1.);`).replace(`#include <opaque_fragment>`,`
          vec3 Nw = inverseTransformDirection(normal, viewMatrix), Vw = inverseTransformDirection(normalize(vViewPosition), viewMatrix), R = reflect(-Vw, Nw);
          // 場子外圈那一排小燈泡，在釉面上是一顆一顆的亮點
          float ba = atan(R.x, R.z)*6.3662, bu = (floor(mod(ba + .5, 5.)) + .5)*.2;
          vec2 bq = vec2((fract(ba + .5) - .5)*.157, R.y - (.33 - .32*bu*(1. - bu)));
          float nv = clamp(dot(Nw, Vw), 0., 1.), F = .045 + .95*pow(1. - nv, 5.), soft = mix(.075, .03, sheen);
          outgoingLight += vec3(1., .66, .3)*smoothstep(soft, soft*.35, length(bq))*F*mix(2.2, 9., sheen)*uConch.w*dark*(round_ ? .12 : 1.);
          // 轉快了，殼的邊透光：背光的那一面也不會是死黑的
          if(round_) outgoingLight += skin.color*vec3(1., .8, .6)*uKeyLit*.075*dark;
          // 口緣薄，光從後面透過來是橘紅色的
          outgoingLight += thin*uKeyLit*max(dot(-Nw, uKeyDir), 0.)*vec3(.3, .085, .03)*.55;
          #include <opaque_fragment>`)},m.customProgramCacheKey=()=>`conch`,this.mesh=t.add(new c(t.keep(i),m)),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.userData.sketch=[.95,.72,.5],this.fast.uWide.value=d,this.halo=t.low?null:this.ring(d)}ring(e){let t=e.map((e,t)=>[e.y*1.03+.05,t/T*w]),n=[0,1,2,3].map(e=>Array.from({length:6},(t,n)=>[1.7+e*.62+.1*n,10.2+2.1*Math.sin(n/5*1.5)*(1-.1*e)])),[r,i,o]=[[],[],[]];for(let[e,a]of[t,...n].entries()){let t=e>0,n=r.length/3;for(let[e,[n,o]]of a.entries()){let s=e/(a.length-1);for(let e=0;e<=44;e++){let a=e/44*h;r.push(n*.01*Math.sin(a),o*.01,n*.01*Math.cos(a)),i.push(+!!t,.13*Math.sin(Math.PI*Math.min(1,.15+s*.85)),0,e/44)}}for(let e=0;e+1<a.length;e++)for(let t=0;t<44;t++){let[r,i]=[n+e*45+t,n+(e+1)*45+t];o.push(r,r+1,i+1,r,i+1,i)}}let s=this.kit.keep(new u);s.setAttribute(`position`,new p(new Float32Array(r),3)),s.setAttribute(`aRing`,new p(new Float32Array(i),4)),s.setIndex(o),s.computeVertexNormals();let l=this.kit.keep(new a({...A,uniforms:{...this.u,...this.fast},transparent:!0,depthWrite:!1,side:0,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201})),d=this.kit.add(new c(s,l));return d.renderOrder=7,d.frustumCulled=!1,d}put(e,t){let{mesh:n,halo:i,u:a}=this,o=r(t.fast??0);n.visible=!0,n.position.copy(e);let s=t.size??1;n.scale.set(s*(t.hand??1),s,s),M.setFromAxisAngle(g,t.yaw+(t.spin??0));let c=t.tilt??0;c&&M.premultiply(N.setFromAxisAngle(j.set(Math.cos(t.toward??0),0,-Math.sin(t.toward??0)),c)),n.quaternion.copy(M),a.uConch.value.set(o,f(0,.5,o),t.sand??0,this.kit.arena.glow.value);let[l,u]=[o>=1?this.solid:0,o<=0?this.solid:this.all];if(n.geometry.setDrawRange(l,u-l),i){i.visible=o>.02,i.position.copy(n.position),i.quaternion.copy(n.quaternion),i.scale.copy(n.scale),i.updateMatrixWorld(),this.fast.uFast.value.set(f(.2,1,o),(t.spin??0)*3,0,0),this.fast.uEye.value.copy(this.kit.camera.position),i.worldToLocal(this.fast.uEye.value);let{level:e}=this.kit.arena;this.fast.uAmb.value.set(e.r,e.g,e.b).multiplyScalar(.8)}let{key:d}=this.kit.arena;a.uKeyDir.value.copy(d.position).normalize(),a.uKeyLit.value.set(d.color.r,d.color.g,d.color.b).multiplyScalar(d.intensity)}mouth(e,t){let{mesh:n}=this;return t?.set(0,Math.sin(x*.9),Math.cos(x*.9)).applyQuaternion(n.quaternion),e.copy(E).multiplyScalar(.01).multiply(n.scale).applyQuaternion(n.quaternion).add(n.position)}fur(e,t){this.u.uFur.value.copy(e),this.fast.uEar.value.copy(t)}hide(){this.mesh.visible=!1,this.halo&&(this.halo.visible=!1)}};function F(e,t,n,r){let[i,a,o]=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],s=-(i*Math.sin(e)+o*Math.cos(e));return s<=0?0:Math.max(0,n[3]+r[3]-Math.hypot(i*Math.cos(e)-o*Math.sin(e),a*Math.cos(t)+s*Math.sin(t)))}function I(e,t,n,r,i,a,o){let s=[e,t],c=1e9;for(let l=-8;l<=8;l++)for(let u=0;u<=4;u++){let[d,f]=[e+a*l/8,t+o*u/4],p=i.map(([e,,t])=>e*Math.cos(d)-t*Math.sin(d)),m=i.map(([e,t,n])=>t*Math.cos(f)-(e*Math.sin(d)+n*Math.cos(d))*Math.sin(f)),h=Math.max((Math.max(...p)-Math.min(...p)+.08)/n,Math.max(...m)-Math.min(...m)+.08),g=i.reduce((e,t)=>e+F(d,f,r,t),.0016*Math.abs(l)+.002*u+L*h);g<c&&([c,s]=[g,[d,f]])}return s}var L=.11;function R(e,t,n,r,i){let[a,o,s,c]=[Math.sin(t),Math.cos(t),Math.sin(n),Math.cos(n)],l=t=>e.reduce((e,n)=>e+n[t],0)/e.length,[u,d,f,p,m]=[l(0),l(1),l(2),0,0];for(let t=0;t<5;t++){let[t,n,l,h]=[9,-9,9,-9];for(let[i,p,m,g]of e){let[e,_,v]=[i-u,p-d,m-f],y=e*a+v*o,b=r/Math.max(.1,r-y*c-_*s),[x,S]=[e*o-v*a,_*c-y*s];t=Math.min(t,(x-g)*b),n=Math.max(n,(x+g)*b),l=Math.min(l,(S-g)*b),h=Math.max(h,(S+g)*b)}let[g,_]=[(t+n)/2,(l+h)/2];u+=g*o-_*s*a,d+=_*c,f-=g*a+_*s*o,[p,m]=[(n-t)/(1-i),(h-l)/(1-i)]}return{x:u,y:d,z:f,w:p,h:m,az:t,el:n,near:r}}export{I as n,P as r,R as t};