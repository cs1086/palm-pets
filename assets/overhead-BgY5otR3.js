import{Al as j,Ca as F,Ci as se,Dl as V,Ei as i,El as a,Gi as o,Gr as s,Jr as c,Lr as l,Mi as u,Ml as d,Ol as f,Pr as p,Ri as m,Rr as h,Sa as g,Ta as _,Tl as v,Zr as y,_i as b,di as ee,fi as x,gi as S,jl as C,kt as w,na as T,ni as E,oi as D,qr as O}from"./index-B1Od-C7X.js";import{T as k,g as te,h as A,u as e,w as M}from"./story-DjAFVr0J.js";var N=`
uniform samplerCube tAround; uniform vec3 uEye, uRoomLow, uRoomHigh; uniform float uFlick;
/** 每一滴雨在不同的地方，裡面的燈就要在不同的位置：先算這條視線碰到巷子的哪裡，再換成從拍照的地方看過去的方向 */
vec3 toward(vec3 at, vec3 d){
  vec3 k = 1./mix(vec3(1e-4), d, step(vec3(1e-4), abs(d)));
  vec3 t = max((uRoomHigh - at)*k, (uRoomLow - at)*k);
  return at + d*min(t.x, min(t.y, t.z)) - uEye;
}
/** 招牌會閃，拍的時候在透明通道做了記號，查的時候照現在多亮來算 */
vec3 lively(vec4 c){ return c.rgb*mix(uFlick, 1., clamp(c.a, 0., 1.)); }
vec3 around(vec3 at, vec3 d){ return lively(texture(tAround, toward(at, d))); }
vec3 around(vec3 at, vec3 d, float lod){ return lively(textureLod(tAround, toward(at, d), lod)); }
`,P=`
vec3 lens(vec2 q, vec3 at, vec3 d, vec3 R, vec3 U, float px){
  float r = min(length(q), .996), ci = sqrt(1. - r*r), st = r/1.28, ct = sqrt(1. - st*st), b = ct - ci/1.28, s = r*b, c = ci*ct + r*st;
  q *= r/max(length(q), 1e-4);
  vec3 side = q.x*R + q.y*U, n = side - ci*d, a = (1. - 2.*s*s)*d - 2.*c*b*side, o = d + 2.*ci*n;
  float f = .02 + .98*pow(1. - ci, 5.), wide = .0022 + .2/(px*px);
  // 中間薄薄透一點後面的顏色，才像水，不像黑珍珠
  return (around(at, a) + sparks(at, a, wide))*(1. - f)*(1. - f) + (around(at, o) + sparks(at, o, wide))*f + around(at, d, 3.5)*.2*ci;
}
`,ne=`vec3 lamplight(vec3 p){ return vec3(0.); } vec3 sparks(vec3 p, vec3 d, float wide){ return vec3(0.); }`,t=class{uniforms;snapping={value:0};pair;cube;own=new Set;face=0;laps=2;drawn=!1;constructor(e,t,n,r){this.pair=[0,1].map(()=>new p(r,{type:x,generateMipmaps:!0,minFilter:se})),this.cube=new O(.03,60,this.pair[0]),this.cube.position.copy(e),this.uniforms={tAround:{value:this.pair[1].texture},uEye:{value:e},uRoomLow:{value:t},uRoomHigh:{value:n},uFlick:{value:1}}}attach(e,t,n){for(let t of e.children)n.includes(t)||this.own.add(t);t.onBeforeRender=()=>void(this.drawn=!0)}again(e=1){this.face=0,this.laps=e}update(e,t){if(this.laps&&this.drawn){if(_.on){if(!_.whole(()=>{for(let n=0;n<6;n++)this.shoot(e,t,n)}))return;this.face=6}else this.shoot(e,t,this.face++);this.face<6||(this.face=0,this.laps--,this.uniforms.tAround.value=this.pair[0].texture,this.pair.reverse())}}shoot(e,t,n){let{cube:r,own:i}=this,a=this.pair[0];r.coordinateSystem!==e.coordinateSystem&&(r.coordinateSystem=e.coordinateSystem,r.updateCoordinateSystem(),r.updateMatrixWorld(!0));let o=t.children.filter(e=>e.visible&&!i.has(e));for(let e of o)e.visible=!1;let s=e.getRenderTarget(),{shadowMap:c}=e,{autoUpdate:l}=c;c.autoUpdate=!1,a.texture.mipmapsAutoUpdate=n===5,this.snapping.value=1,e.setRenderTarget(a,n),e.render(t,r.children[n]),this.snapping.value=0,c.autoUpdate=l,e.setRenderTarget(s);for(let e of o)e.visible=!0}dispose(){for(let e of this.pair)e.dispose()}},I=5.2,re=7,L=.0135,R=.17,ie=(e,t,n,r)=>({at:new g(e,t,n),r,v:new g,wob:0,turn:0,beat:0}),ae=`
float hash1(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); }
vec2 hash2(vec2 p){ vec3 q = fract(vec3(p.xyx)*vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz)*q.zy); }
`,oe=e=>`
uniform vec4 uPlot; uniform float uSoil, uTime, uAmount;
${e?`uniform vec4 uHero[${e}]; uniform float uHeroK[${e}];`:``}
/** 第 i 朵水花在哪裡。age 是幾歲，0–1 看得到；k 是多大 */
vec3 splash(float i, out float age, out float k){
  ${e?`if(i < ${e}.){ int j = int(i + .5); age = uHero[j].w; k = uHeroK[j]; return uHero[j].xyz; }`:``}
  float h = hash1(vec2(i, 3.)), pace = 1.3 + 1.1*h, t = uTime*pace + h*57., n = floor(t);
  age = fract(t)/(pace*${R.toFixed(3)});
  if(hash1(vec2(i, 5.)) > uAmount) age = 2.;
  vec2 q = hash2(vec2(i + 11., mod(n, 512.))); float s = hash1(vec2(i + 23., mod(n, 512.)));
  k = mix(.0042, .0098, s*s);
  return vec3(mix(uPlot.x, uPlot.z, q.x), uSoil, mix(uPlot.y, uPlot.w, q.y));
}
`,z=`
attribute vec4 aAt, aLook;
uniform vec3 uShift, uBox, uCentre, uWind, uKeepLow, uKeepHigh; uniform vec4 uDry, uFocus; uniform float uFlow, uHalf, uHeld, uNear;
struct Bead { vec3 at; vec3 v; float r; float on; vec2 form; float seed; };
/** 從天上掉下來的時候，有沒有先打在傘上、屋簷上 */
float open(vec3 p, vec3 d){
  float k = 1.;
  if(uDry.w > 0. && p.y < uDry.y){ vec2 q = (p + d*((uDry.y - p.y)/d.y)).xz; k = smoothstep(uDry.w*.94, uDry.w*1.04, length(q - uDry.xz)); }
  #if ROOFS > 0
  for(int i = 0; i < ROOFS; i++) if(p.y < uRoofY[i]){
    vec2 q = (p + d*((uRoofY[i] - p.y)/d.y)).xz; vec2 s = step(uRoof[i].xy, q)*step(q, uRoof[i].zw); k *= 1. - s.x*s.y;
  }
  #endif
  return k;
}
Bead find(){
  Bead b; b.on = 1.; b.form = vec2(0.);
  if(aLook.x < .5){
    // 天上掉下來的一大片
    float pace = .8 + .4*aAt.w;
    b.at = mod(aAt.xyz*uBox + uShift*pace, uBox) - uBox*.5 + uCentre;
    b.v = vec3(uWind.x, -${I.toFixed(1)}, uWind.z)*pace; b.r = mix(.0011, .0034, aLook.y*aLook.y); b.seed = aLook.z;
    b.form = vec2(.03 + .1*aLook.w, (aLook.w - .5)*.5);
    vec3 k = step(uKeepLow, b.at)*step(b.at, uKeepHigh);
    b.on = step(aLook.z*.97 + .015, uAmount)*open(b.at, normalize(b.v))*(1. - k.x*k.y*k.z*uHeld);
  } else if(aLook.x < 1.5){
    // 一滴一滴擺好的：掛在眼前的、屋簷滴下來的
    b.at = aAt.xyz; b.r = aAt.w; b.v = vec3(0., -aLook.w, 0.); b.form = aLook.yz; b.seed = fract(aAt.x*91.7);
    b.on = step(.0002, b.r);
  } else {
    // 水花頂端甩出去的小水珠
    float age, k; vec3 c = splash(aLook.y, age, k); float t = age*${R.toFixed(3)}, a = aLook.z*6.2831853;
    vec3 v = vec3(cos(a)*(.16 + .2*aLook.w), .46 + .5*fract(aLook.w*7.3), sin(a)*(.16 + .2*aLook.w))*(k/.007);
    b.at = c + vec3(cos(a), 0., sin(a))*k*.5 + v*t - vec3(0., 4.9*t*t, 0.);
    b.v = v - vec3(0., 9.8*t, 0.); b.r = k*mix(.07, .15, aLook.w); b.seed = aLook.w;
    b.on = step(age, 1.5)*step(.12, age)*step(c.y, b.at.y);
  }
  return b;
}
`,B=new g,n=class{group=new ee;wind=new g;dry=new F;held;amount=0;halt=null;o;home;u;shift=new g;at;look;drips=[];clocks;was=1;hang=-9;bump=new g(0,-99,0);constructor(e){this.o=e;let{stage:t,around:n}=e,r=t.quality.name===`low`;this.held=e.held??[],this.home=this.held.map(e=>({...e,at:e.at.clone(),v:new g}));let a=j(5);for(let[t,n,r]of e.drips??[]){let[e,i]=[a.range(.3,.62),a.next()];for(let a of[0,1])this.drips.push({x:t,y:n,z:r,pace:e,seed:i+a*.5})}let o=e.heroes??[];this.clocks=o.map(()=>a.next()*3);let s=e.splashes+o.length,c=r?3:6,l=this.held.length+this.drips.length,u=l+e.count+s*c,d=new Float32Array(u*4),f=new Float32Array(u*4);for(let e=0;e<l;e++)f[e*4]=1;for(let t=l;t<l+e.count;t++){for(let e=0;e<3;e++)d[t*4+e]=a.next();d[t*4+3]=Math.floor(a.next()*16)/16,f.set([0,a.next(),a.next(),a.next()],t*4)}for(let t=0;t<s*c;t++)f.set([2,Math.floor(t/c),t%c/c+a.range(-.06,.06),a.next()],(l+e.count+t)*4);this.at=new S(d,4).setUsage(E),this.look=new S(f,4).setUsage(E);let p=e.roofs??[],m=e.keep??[new g(9,9,9),new g(8,8,8)];this.u={...n.uniforms,...e.lamps?.uniforms,uShift:{value:this.shift},uBox:{value:e.box},uCentre:{value:e.centre},uWind:{value:this.wind},uDry:{value:this.dry},uKeepLow:{value:m[0]},uKeepHigh:{value:m[1]},uAmount:{value:0},uFlow:{value:1},uHalf:{value:400},uHeld:{value:0},uNear:{value:e.near??(r?.3:.14)},uFaint:{value:new g},uTime:{value:0},uFocus:{value:new F(1,9,1,1)},uPlot:{value:e.plot},uSoil:{value:e.soil},...p.length?{uRoof:{value:p.map(e=>e[0])},uRoofY:{value:p.map(e=>e[1])}}:{},...o.length?{uHero:{value:o.map(([e,t,n])=>new F(e,t,n,2))},uHeroK:{value:o.map(e=>e[4])}}:{}};let _={ROOFS:p.length},v=e.lamps?.glsl??ne,y=`${p.length?`uniform vec4 uRoof[${p.length}]; uniform float uRoofY[${p.length}];`:``} ${ae} ${oe(o.length)} ${z}`,ee=e=>(e.setAttribute(`aAt`,this.at),e.setAttribute(`aLook`,this.look),e.instanceCount=u,e),x=(e,t)=>(e.frustumCulled=!1,e.renderOrder=t,this.group.add(e),e);x(new i(ee(function(){let e=new b;return e.setAttribute(`position`,new h(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e}()),A(new T({toneMapped:!1,uniforms:this.u,defines:_,vertexShader:`${y} ${N} ${v}
        uniform vec3 uFaint; varying vec3 vTone; varying vec3 vQ;
        void main(){
          Bead b = find(); vec3 to = b.at - cameraPosition; float far = length(to), len = length(b.v)*uFlow*${L};
          float grid = far/(uHalf*projectionMatrix[1][1]), px = b.r/grid, still = 1. - smoothstep(3., 7., len/b.r), speck = still*step(px, 1.3);
          float k = b.on*smoothstep(.12, .3, far)*mix((1. - still)*(.45 + .55*b.seed)*min(pow(.07/max(len, .004), .7), 3.)*.36, min(px*px, 1.)*1.4, speck);
          vec3 d = b.v/max(length(b.v), 1e-4); if(length(b.v) < .01) d = vec3(0., -1., 0.);
          vec3 side = normalize(cross(d, to));
          // 雨自己不發光：後面有燈的地方才看得到，經過燈旁邊特別亮
          vTone = (uFaint + lamplight(b.at) + around(b.at, to/far, 4.)*.5)*k; vQ = vec3(position.xy, speck);
          float wide = mix(.00055*(1. + far*.7), grid*1.5, speck), tall = mix(max(len*.5, b.r), grid*1.5, speck);
          vec3 up = mix(d, normalize(cross(side, to)), speck);
          gl_Position = k > .001 ? projectionMatrix*viewMatrix*vec4(b.at + up*position.y*tall + side*position.x*wide, 1.) : vec4(2., 2., 2., 1.);
        }`,fragmentShader:`varying vec3 vTone, vQ; void main(){ float k = mix((1. - vQ.x*vQ.x)*(1. - abs(vQ.y)), max(0., 1. - dot(vQ.xy, vQ.xy)), vQ.z); gl_FragColor = vec4(min(vTone, vec3(20.)), k); }`}))),6),x(new i(ee(function(e){let t=new Float32Array(72),n=[];for(let n=0;n<e;n++){let r=n/e*Math.PI*2;t[n*3]=Math.cos(r),t[n*3+1]=Math.sin(r)}n.push(0,1,23);for(let t=1;t<e/2-1;t++)n.push(t,t+1,e-t,t+1,e-t-1,e-t);let r=new b;return r.setAttribute(`position`,new h(t,3)),r.setIndex(n),r}(24)),new T({toneMapped:!1,uniforms:this.u,defines:_,vertexShader:`${y}
        varying vec2 vQ; flat varying vec3 vAt, vD, vR, vU; flat varying float vPx, vThin;
        void main(){
          Bead b = find(); vec3 to = b.at - cameraPosition; float far = length(to), len = length(b.v)*uFlow*${L};
          float px = b.r*uHalf*projectionMatrix[1][1]/far, still = 1. - smoothstep(3., 7., len/b.r);
          float z = -(viewMatrix*vec4(b.at, 1.)).z, off = z > uFocus.x ? clamp((z - uFocus.x - uFocus.y)/uFocus.w, 0., 1.) : clamp((uFocus.x - uFocus.y - z)/uFocus.z, 0., 1.);
          float wide = max(1., off*uHalf*.0056/px); vThin = 1./(wide*wide);
          vD = to/far; vec3 fall = length(b.v) < .01 ? vec3(0., -1., 0.) : normalize(b.v);
          vR = normalize(cross(vD, fall)); vU = cross(vR, vD); vAt = b.at; vQ = position.xy; vPx = px;
          float a = b.form.y, c = cos(a), s = sin(a); vec2 q = position.xy; q = vec2(q.x*c - q.y*s, q.x*s + q.y*c)*vec2(1. + b.form.x, 1. - b.form.x); q = vec2(q.x*c + q.y*s, -q.x*s + q.y*c);
          q *= b.r*wide*sqrt(still)*vec2(1., 1. + len/b.r*.5);
          bool on = b.on > .5 && still > .02 && px >= 1.3 && far > uNear;
          gl_Position = on ? projectionMatrix*viewMatrix*vec4(b.at + vR*q.x + vU*q.y, 1.) : vec4(2., 2., 2., 1.);
        }`,fragmentShader:`${N} ${v} ${P} uniform float uGain; varying vec2 vQ; flat varying vec3 vAt, vD, vR, vU; flat varying float vPx, vThin;
        void main(){
          vec3 c = lens(vQ, vAt, vD, vR, vU, vPx)*uGain;
          // 糊開的那一圈看得穿：後面是什麼顏色，問剛才拍的那一圈
          if(vThin < .98) c = mix(around(vAt, vD, 2.5), c, vThin);
          gl_FragColor = vec4(min(c, vec3(24.)), 1.);
        }`})),0),this.u.uGain={value:1.6};let C=new b,[w,D]=r?[24,6]:[40,9],O=new Float32Array((w+1)*(D+1)*3),k=[];for(let e=0;e<=D;e++)for(let t=0;t<=w;t++)if(O.set([t/w,e/D,0],(e*(w+1)+t)*3),t<w&&e<D){let n=e*(w+1)+t;k.push(n,n+1,n+w+2,n,n+w+2,n+w+1)}C.setAttribute(`position`,new h(O,3)),C.setAttribute(`aIndex`,new S(new Float32Array(s).map((e,t)=>t),1)),C.setIndex(k),C.instanceCount=s;let M=te(new T({toneMapped:!1,uniforms:this.u,side:2,vertexShader:`${ae} ${oe(o.length)}
        attribute float aIndex; varying vec3 vP, vN; varying vec2 vF; flat varying vec3 vAt; flat varying float vJet;
        vec3 form(vec2 g, float a, float k, float seed, float jet){
          float th = g.x*6.2831853, v = g.y;
          if(jet > .5){
            // 水柱：底下寬、上面細，頂端一顆圓的
            float rise = sin(3.14159*clamp(a, 0., 1.)), ball = clamp((v - .78)/.22, 0., 1.);
            float r = mix(.42*exp(-v*9.) + .11*(1. - .45*v), .2*sqrt(max(0., 4.*ball*(1. - ball))), smoothstep(.0, .12, ball));
            return vec3(cos(th)*r*k, pow(v, 1.15)*k*2.3*rise, sin(th)*r*k);
          }
          float n = floor(8. + 6.*fract(seed*7.3)), w = th*n + seed*20. + .8*sin(th*2. + seed*9.);
          float finger = pow(.5 + .5*cos(w), 2.4)*(.6 + .4*sin(th*3. + seed*31.));
          float R = k*(.34 + .66*sqrt(a)), H = k*1.2*pow(sin(3.14159*clamp(a*.94 + .05, 0., 1.)), .8);
          // 越上面越往外翻；頂端一根一根的手指，中間凹下去
          float up = v*(1. + (finger*.95 - .3)*smoothstep(.45, 1., v));
          float out_ = 1. - .16*v + .5*v*v + .05*cos(w)*v;
          return vec3(cos(th + .05*sin(w*2.)*v)*R*out_, H*up, sin(th + .05*sin(w*2.)*v)*R*out_);
        }
        void main(){
          float a, k; vec3 at = splash(aIndex, a, k); float seed = hash1(vec2(aIndex, 8.)), jet = step(.66, hash1(vec2(aIndex, 13.)));
          ${o.length?`if(aIndex < ${o.length}.) jet = 0.;`:``}
          vec2 g = position.xy; vec3 p = form(g, a, k, seed, jet), du = form(g + vec2(.012, 0.), a, k, seed, jet) - p, dv = g.y > .97 ? p - form(g - vec2(0., .03), a, k, seed, jet) : form(g + vec2(0., .03), a, k, seed, jet) - p;
          vN = normalize(cross(dv, du) + vec3(0., 1e-7, 0.)); vP = at + p; vF = g; vAt = at + vec3(0., k*.6, 0.); vJet = jet;
          gl_Position = a < 1. ? projectionMatrix*viewMatrix*vec4(vP, 1.) : vec4(2., 2., 2., 1.);
        }`,fragmentShader:`${N} ${v} ${P} uniform float uGain; varying vec3 vP, vN; varying vec2 vF; flat varying vec3 vAt; flat varying float vJet;
        void main(){
          vec3 d = normalize(vP - cameraPosition), n = normalize(vN); if(dot(n, d) > 0.) n = -n;
          vec3 R = normalize(cross(d, vec3(0., 1., 0.))), U = cross(R, d); vec2 q = vec2(dot(n, R), dot(n, U)); float r = length(q);
          // 薄的地方看得穿，斜著看的邊緣和頂端厚厚的那一圈才像玻璃
          float rim = smoothstep(.78, .98, vF.y), a = mix(.1 + .75*pow(r, 3.), .9, max(rim, vJet)); a *= smoothstep(0., .12, vF.y + vJet);
          gl_FragColor = vec4(min(lens(q*mix(.86, 1., vJet), vAt, d, R, U, 30.)*uGain, vec3(24.)), a);
        }`}));x(new i(C,M),5)}set gain(e){this.u.uGain.value=e}update(e,t){let{flow:n,time:r,lights:i}=t,{u:o,was:s,shift:c,wind:l,o:u}=this,d=e*n,f=n<1&&n<=s;f&&this.halt===null&&this.freeze(r+n/re),f?this.hang=I*n/re:(this.halt=null,this.hang=Math.max(-9,this.hang-I*n*e)),this.was=n;let{box:p}=u;c.x=(c.x+l.x*d)%(p.x*40),c.y=(c.y-I*d)%(p.y*40),c.z=(c.z+l.z*d)%(p.z*40),o.uAmount.value=a(o.uAmount.value,this.amount,1.4,e),o.uFlow.value=n,o.uTime.value=r,o.uHalf.value=u.stage.inner.y/2;let{focus:m}=u.stage.post;u.stage.quality.dof&&o.uFocus.value.set(m.distance,m.range,m.near,m.far),this.group.visible=o.uAmount.value>.01;let{level:h}=i;o.uFaint.value.set(h.r*.8+.1,h.g*.85+.11,h.b*.9+.14),this.clocks.forEach((e,t)=>o.uHero.value[t].w=V((r+e)/1.3)*(1.3/R)+(o.uAmount.value>.5?0:2)),this.group.visible&&this.write(e,r)}snap(e){this.amount=this.u.uAmount.value=e}freeze(e){this.halt=e,this.held.forEach((e,t)=>{let n=this.home[t];e.at.copy(n.at),e.v.set(0,0,0),e.r=n.r,e.wob=n.wob,e.turn=n.turn,e.pull=0}),this.o.heroes?.forEach((t,n)=>this.clocks[n]=t[3]*R-e+1.3*Math.ceil(e/1.3+1))}write(e,t){let[n,r]=[this.at.array,this.look.array],{hang:i,held:o,u:s,o:c}=this,l=i>-1.6&&s.uAmount.value>.3;s.uHeld.value=+!!l,o.forEach((t,o)=>{let s=o*4;t.beat+=e*38*Math.sqrt(.004/Math.max(.001,t.r)),t.wob=a(t.wob,0,2.6,e);let u=t.at.distanceTo(this.bump);l&&u<.13&&(t.at.addScaledVector(B.copy(t.at).sub(this.bump).normalize(),Math.min(.13-u,e*2.2)),t.wob=Math.min(.3,t.wob+e*3));let d=t.at.y+i;n[s]=t.at.x,n[s+1]=d,n[s+2]=t.at.z,n[s+3]=l&&d>c.soil?t.r:0,r[s+1]=this.home[o].wob+(t.pull??0)+t.wob*Math.cos(t.beat),r[s+2]=t.turn,r[s+3]=I}),this.drips.forEach((e,i)=>{let a=(o.length+i)*4,l=e.pace*2,u=V(t/l+e.seed)*l-e.pace*.75,d=e.y-(u>0?4.9*u*u:0);n[a]=e.x,n[a+1]=d-.002,n[a+2]=e.z,n[a+3]=d>c.soil?.0028*v(.3+.7*C(-e.pace*.75,0,u))*s.uAmount.value:0,r[a+1]=u>0?.05*Math.sin(u*90):-.16*C(-.2,0,u),r[a+3]=u>0?9.8*u:0});let u=(o.length+this.drips.length)*4;for(let e of[this.at,this.look])e.clearUpdateRanges(),e.addUpdateRange(0,u),e.needsUpdate=u>0}};function r(e,t,n,r,i,a=[],o={}){let{also:s=[],screen:c,seed:l=17}=o,u=j(l),d=e=>!!c&&[...r,...s].some(t=>{let[n,r]=[1,9];for(let i of[`x`,`y`,`z`]){let a=e[i]-t[i],[o,s]=[(c[0][i]-t[i])/a,(c[1][i]-t[i])/a];n=Math.max(n,Math.min(o,s)),r=Math.min(r,Math.max(o,s))}return n<r}),f=a.filter(e=>!d(e.at)),p=(e,t)=>{let n=e.at.clone().sub(t),r=-n.z;return{x:n.x/r,y:n.y/r,r:e.r/r,far:r}};for(let a=0;f.length<e&&a<e*30;a++){let e=.0015+.0056*u.next()**2.5,a=ie(u.range(t.x,n.x),u.range(t.y,n.y),u.range(t.z,n.z),e);if(u.chance(.5)){let e=u.range(.42,1.5);if(a.at.set(r[0].x+u.range(.01,.305)*e,r[0].y+u.range(-.17,.27)*e,r[0].z-e),a.at.x<t.x||a.at.x>n.x||a.at.y>n.y||a.at.z<t.z)continue}if(a.at.distanceTo(i.at)<i.r||d(a.at))continue;let o=e=>{let[t,n]=[p(a,e),p(i,e)];return t.far>.12&&t.far<n.far+i.r&&Math.hypot(t.x-n.x,t.y-n.y)<n.r*.92+t.r};s.some(o)||r.some(e=>{let t=p(a,e);return t.far<.12?!1:o(e)?!0:f.some(n=>{let r=p(n,e);return r.far>.12&&Math.hypot(t.x-r.x,t.y-r.y)<(t.r+r.r)*1.7})})||(a.wob=u.range(-.03,.13),a.turn=u.range(-.9,.9),f.push(a))}return f}var H={soil:-.2,left:-.46,right:.36,near:1.5,far:-3.6},U={z0:-1,z1:-.56,top:.7},W={x:-.13,z0:-1.6,z1:.12,high:.86,low:.79},G={z0:-4.8,z1:-1.62,top:.34},ce={z0:-1.32,z1:-.46,top:.7},K={x0:.16,x1:.335,y0:.44,y1:1.02,z:-1.5},q={x0:-.12,x1:.2,z0:-.66,z1:-.46},J=H.right+.02,Y=e=>e.toFixed(4),X=`
#define LAMP 4
uniform vec4 uLamp[LAMP]; uniform vec3 uTone[LAMP]; uniform vec4 uNeon; uniform vec3 uNeonTone, uSkyTone, uSoilTone;
/** 兩點中間有沒有隔著遮雨棚 */
float eave(vec3 p, vec3 q){
  float a = p.y - ${Y(W.high)} + (p.x - ${Y(H.left)})*${Y((W.high-W.low)/(W.x-H.left))}, b = q.y - ${Y(W.high)} + (q.x - ${Y(H.left)})*${Y((W.high-W.low)/(W.x-H.left))};
  if(a*b >= 0.) return 1.;
  vec3 c = mix(p, q, a/(a - b)); float s = .02;
  return 1. - smoothstep(${Y(W.x)} + s, ${Y(W.x)} - s, c.x)*smoothstep(${Y(W.z0)} - s, ${Y(W.z0)} + s, c.z)*smoothstep(${Y(W.z1)} + s, ${Y(W.z1)} - s, c.z)*.96;
}
/** 屋子裡的燈只能從門口照出來 */
float door(vec3 p, vec3 q){
  if(p.x < ${Y(H.left)}) return 1.; vec3 c = mix(p, q, (${Y(H.left)} - p.x)/(q.x - p.x)); float s = .035;
  return smoothstep(${Y(U.z0)} - s, ${Y(U.z0)} + s, c.z)*smoothstep(${Y(U.z1)} + s, ${Y(U.z1)} - s, c.z)*smoothstep(${Y(U.top)} + s, ${Y(U.top)} - s, c.y);
}
/** 雨絲用的：不管面向哪裡，只看離燈多近 */
vec3 lamplight(vec3 p){
  vec3 c = vec3(0.);
  for(int i = 0; i < LAMP; i++){ vec3 l = uLamp[i].xyz - p; c += uTone[i]/(dot(l, l) + uLamp[i].w)*(i == 1 ? door(p, uLamp[i].xyz) : 1.); }
  vec3 l = vec3(uNeon.x, clamp(p.y, uNeon.y, uNeon.z), uNeon.w) - p;
  return (c + uNeonTone/(dot(l, l) + .02))*.5;
}
/** 從 p 往 d 看，看不看得到燈泡：一小團很亮的。wide 是這一團多大（弧度的平方），東西在畫面上越小就要越大，才不會一閃一閃 */
vec3 sparks(vec3 p, vec3 d, float wide){
  vec3 c = vec3(0.); float k = min(1., .0022/wide)*14.;
  for(int i = 0; i < LAMP; i++){ vec3 l = uLamp[i].xyz - p; c += uTone[i]*exp((dot(normalize(l), normalize(d)) - 1.)*2./wide); }
  return c*k;
}
float glint(vec3 n, vec3 l, vec3 v, float a2){ float h = max(dot(n, normalize(l + v)), 0.), k = h*h*(a2 - 1.) + 1.; return a2/(12.57*k*k); }
/** 一個點上所有的燈：dif 是照亮多少，spe 是反光 */
void lit(vec3 p, vec3 n, vec3 v, float rough, out vec3 dif, out vec3 spe){
  dif = mix(uSoilTone, uSkyTone, n.y*.5 + .5)*(p.x < ${Y(H.left-.02)} ? .3 : 1.); spe = vec3(0.);
  float a2 = rough*rough; a2 = max(a2*a2, 2e-4);
  for(int i = 0; i < LAMP; i++){
    vec3 l = uLamp[i].xyz - p; float d2 = dot(l, l); l /= sqrt(d2);
    float k = max(dot(n, l), 0.); if(k <= 0.) continue;
    vec3 e = uTone[i]*k/(d2 + uLamp[i].w)*(i == 1 ? door(p, uLamp[i].xyz) : eave(p, uLamp[i].xyz));
    dif += e; spe += e*min(glint(n, l, v, a2), 30.);
  }
  // 招牌是直直的一條光：照亮看中間，反光看鏡子裡離得最近的那一點
  vec3 l = vec3(uNeon.x, clamp(p.y, uNeon.y, uNeon.z), uNeon.w) - p; float d2 = dot(l, l); l /= sqrt(d2);
  vec3 e = uNeonTone*(max(dot(n, l), 0.)*.9 + .1)/(d2 + .02); dif += e;
  vec3 r = reflect(-v, n); float t = (uNeon.w - p.z)/(abs(r.z) < 1e-3 ? 1e-3 : r.z);
  l = normalize(vec3(uNeon.x, clamp(p.y + r.y*max(t, 0.), uNeon.y, uNeon.z), uNeon.w) - p); spe += e*min(glint(n, l, v, a2), 30.);
}
float rnd(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); }
float soft(vec2 p){ vec2 i = floor(p), g = fract(p); g = g*g*(3. - 2.*g); return mix(mix(rnd(i), rnd(i + vec2(1., 0.)), g.x), mix(rnd(i + vec2(0., 1.)), rnd(i + vec2(1.)), g.x), g.y); }
/** 下雨的晚上，遠一點的東西罩著一層被燈照亮的水氣 */
vec3 haze(vec3 c, vec3 p){ float far = distance(p, cameraPosition); return mix(c, uSkyTone*.55 + uTone[2]*.03 + uNeonTone*.12, 1. - exp(-far*.09)); }
`,le=()=>({uLamp:{value:[new F(-.31,.69,-.78,.006),new F(-.86,.56,-.74,.03),new F(-.2,.96,-3.8,.02),new F(.3,1.5,-2.55,.06)]},uTone:{value:[0,1,2,3].map(()=>new g)},uNeon:{value:new F((K.x0+K.x1)/2,K.y0,K.y1,K.z)},uNeonTone:{value:new g},uSkyTone:{value:new g},uSoilTone:{value:new g}}),ue=null,de=()=>{if(ue)return ue;let e=e=>{let t=new y(new Float32Array(e),1,1,o,D);return t.needsUpdate=!0,t};return ue={d:e([1,1,1,1]),n:e([.5,.5,.6,1])}};function et(e,t){let n=Array.from({length:6},()=>new F(0,0,9,0)),r=Array.from({length:3},()=>new F(0,0,0,0)),i={value:0},a=`${N} ${X} varying vec3 vW, vN; uniform sampler2D tD, tN; uniform vec4 uMap; uniform vec3 uTint; uniform float uDamp;
    #ifdef GATE
    uniform vec4 uWaves[6], uTouch[3]; uniform float uBeat;
    /** 漣漪：xy 是水面往哪裡斜，z 是這裡離盪開的那一圈多近 */
    vec3 ripple(vec2 p){
      vec3 c = vec3(0.);
      for(int i = 0; i < 6; i++){
        vec4 w = uWaves[i]; if(w.z > 2.4) continue; vec2 d = p - w.xy; float r = length(d), front = w.z*.34 + .015, x = (r - front)/.05;
        float fade = exp(-w.z*1.7)*w.w, k = sin((r - w.z*.34)*105.)*exp(-x*x*(x > 0. ? 3. : .28))*fade;
        c += vec3(d/max(r, 1e-3)*k, exp(-x*x*1.4)*fade);
      }
      for(int i = 0; i < 3; i++){
        vec4 t = uTouch[i]; if(t.z < .01) continue; vec2 d = p - t.xy; float r = max(length(d*vec2(1., .86)) - t.w, 0.);
        c += vec3(normalize(d + 1e-4)*sin(r*150. - uBeat*21.)*exp(-r*17.)*.75, exp(-r*34.)*(1.5 + .5*sin(r*150. - uBeat*21. + 1.6)))*t.z;
      }
      return c;
    }
    #endif
    void main(){
      vec3 n = normalize(vN), v = normalize(cameraPosition - vW), a = abs(n), T, B; if(!gl_FrontFacing) n = -n; vec2 uv;
      if(a.y > .7){ uv = vW.xz; T = vec3(1., 0., 0.); B = vec3(0., 0., -1.); }
      else if(a.x > a.z){ uv = vec2(vW.z, -vW.y); T = vec3(0., 0., 1.); B = vec3(0., 1., 0.); }
      else { uv = vec2(vW.x, -vW.y); T = vec3(1., 0., 0.); B = vec3(0., 1., 0.); }
      #ifdef GATE
      vec3 wave = ripple(vW.zy); uv += wave.xy*vec2(1., -1.)*.03;
      #endif
      vec3 m = texture2D(tN, uv*uMap.x).xyz; vec2 b = (m.xy*2. - 1.)*uMap.y;
      #ifdef GATE
      b = clamp(b + wave.xy*vec2(1., 1.)*1.1, vec2(-.95), vec2(.95));
      #endif
      vec3 base = texture2D(tD, uv*uMap.x).rgb*uTint;
      // 舊牆：一塊一塊深淺不一，雨水又從上面拉下一條一條的痕跡
      float up = vW.y - ${Y(H.soil)}, patchy = soft(uv*2.3 + 7.)*.6 + soft(uv*7.1)*.4, run = soft(vec2(uv.x*17., uv.y*1.3 + 3.))*.65 + soft(vec2(uv.x*43., uv.y*2.1))*.35;
      base *= mix(.72, 1.08, patchy)*mix(1., mix(.62, 1.04, run), .7*step(a.y, .7));
      base *= mix(.5, 1., smoothstep(0., .16, up + patchy*.05));
      float wet = clamp(uDamp*(.35 + smoothstep(.42, .62, run) + smoothstep(.3, 0., up)*.6), 0., 1.);
      base *= mix(1., .58, wet); float rough = mix(clamp(m.z*uMap.z + uMap.w, .06, 1.), .2, wet*.75);
      n = normalize(T*b.x + B*b.y + n*sqrt(max(.05, 1. - dot(b, b))));
      vec3 dif, spe; lit(vW, n, v, rough, dif, spe);
      // 牆腳、遮雨棚底下，天光進不去
      dif *= mix(.45, 1., smoothstep(0., .14, up + step(.7, a.y)));
      float g = pow(1. - max(dot(n, v), 0.), 5.), k = .04 + .96*g*(1. - rough)*(1. - rough);
      vec3 c = base*dif + spe*k*1.6 + around(vW, reflect(-v, n), 1. + rough*5.)*k*(1. - rough*.8);
      #ifdef GATE
      // 盪開的那一圈接得住招牌的光
      c += (uNeonTone*1.6 + uTone[2]*.05)*(wave.z*.35 + max(dot(wave.xy, vec2(-.6, .8)), 0.)*1.6);
      #endif
      gl_FragColor = vec4(min(haze(c, vW), vec3(24.)), 1.);
    }`;return Object.assign((o={})=>{let c=o.maps??de(),[l,u]=o.rough??[1,0];return new T({vertexShader:`varying vec3 vW, vN; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vW = w.xyz; vN = mat3(modelMatrix)*normal; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:a,toneMapped:!1,side:o.both?2:0,uniforms:{...e,...t.uniforms,tD:{value:c.d},tN:{value:c.n},uMap:{value:new F(1/(o.size??1),o.maps?o.bump??1:0,o.maps?l:0,o.maps?u:o.rough?.[1]??.6)},uTint:{value:new s(o.tint??`#ffffff`)},uDamp:{value:o.wet??0},...o.gate?{uWaves:{value:n},uTouch:{value:r},uBeat:i}:{}},defines:o.gate?{GATE:1}:{}})},{waves:n,touch:r,beat:i})}function tt(e,t,n){let r={uBalls:{value:Array.from({length:6},()=>new F(0,-9,0,0))},uWet:{value:1},uPuddle:{value:1},uRing:{value:0},uRingTime:{value:0},uPaws:{value:new F(0,0,.1,0)}};return{material:new T({toneMapped:!1,uniforms:{...e,...t.uniforms,...r,tD:{value:n.d},tN:{value:n.n}},vertexShader:`varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`${N} ${X} varying vec3 vW; uniform sampler2D tD, tN; uniform vec4 uBalls[6], uPaws; uniform float uWet, uPuddle, uRing, uRingTime;
      /** 一個腳印：後面一塊大的、前面四個趾頭。往 +x 走 */
      float paw(vec2 p){
        // 肉墊前面圓圓的、後面三瓣；趾頭跟它中間要隔開，遠遠看才是一個腳印
        p.y = abs(p.y);
        float d = length((p - vec2(-.0125, 0.))/vec2(1., 1.2)) - .0128; d = min(d, length(p - vec2(-.0205, .0108)) - .0088); d = min(d, length(p - vec2(-.0225, 0.)) - .0082);
        d = min(d, length((p - vec2(.0085, .0238))/vec2(1.32, 1.)) - .0068); return min(d, length((p - vec2(.0212, .0092))/vec2(1.36, 1.)) - .0072);
      }
      /** 繞著小碗走一圈的腳印。w 是看不看得到 */
      float tracks(vec2 p){
        if(uPaws.w < .01) return 1.; vec2 q = p - uPaws.xy; float r = length(q); if(abs(r - uPaws.z) > .06) return 1.;
        float step_ = 6.2831853/6., a = atan(q.y, q.x), id = floor(a/step_ + .5), t = id*step_, side = mod(id, 2.) < .5 ? .011 : -.011;
        vec2 c = vec2(cos(t), sin(t)), w = vec2(-c.y, c.x), k = q - c*(uPaws.z + side); return paw(vec2(dot(k, w), dot(k, c)));
      }
      float under(vec3 p){
        float k = 1.;
        for(int i = 0; i < 6; i++){ vec3 d = uBalls[i].xyz - p; float l2 = max(dot(d, d), 1e-6); k *= 1. - clamp(d.y/sqrt(l2), 0., 1.)*min(1., uBalls[i].w*uBalls[i].w/l2)*.9; }
        return k;
      }
      void main(){
        vec3 v = normalize(cameraPosition - vW); vec2 uv = vW.xz*1.1;
        vec3 m = texture2D(tN, uv).xyz; vec2 b = m.xy*2. - 1.; vec3 base = texture2D(tD, uv).rgb*.78;
        // 低的地方積水：巷子中間、水溝蓋旁邊
        float deep = soft(vW.xz*vec2(3.4, 2.6) + 3.)*.62 + soft(vW.xz*vec2(9., 8.))*.3 + .1*smoothstep(.3, 0., abs(vW.x + .03));
        // 遮雨棚底下是乾的，邊邊被雨潑濕一點點；天光也被棚子擋掉一半
        float ragged = (soft(vW.xz*11.) - .5)*.07 + (soft(vW.xz*37.) - .5)*.025;
        float dry = smoothstep(${Y(W.x)} + .012, ${Y(W.x)} - .035, vW.x + ragged)*smoothstep(${Y(W.z1)} + .02, ${Y(W.z1)} - .05, vW.z + ragged)*smoothstep(${Y(W.z0)} - .02, ${Y(W.z0)} + .05, vW.z + ragged);
        float pond = smoothstep(.5, .59, deep)*uPuddle*(1. - dry), damp = clamp(uWet*mix(1., .1, dry) + pond, 0., 1.);
        // 濕腳印：一灘一灘薄薄的水，邊緣鼓起來一點
        float mark = tracks(vW.xz) + (soft(vW.xz*170.) - .5)*.0013, print = smoothstep(.0012, -.0012, mark)*uPaws.w; damp = max(damp, print);
        base *= mix(mix(1., 1.95, dry), .42, damp);
        vec3 n = normalize(vec3(b.x, 1.6, -b.y)); n = normalize(mix(n, vec3(0., 1., 0.), max(pond, print*.9)*.985));
        if(print > .01) n = normalize(n + vec3(dFdx(mark)*dFdx(vW.x) + dFdy(mark)*dFdy(vW.x), 0., dFdx(mark)*dFdx(vW.z) + dFdy(mark)*dFdy(vW.z))/max(dot(dFdx(vW), dFdx(vW)) + dot(dFdy(vW), dFdy(vW)), 1e-9)*smoothstep(-.004, 0., mark)*.22);
        if(uRing > .01){
          for(int k = 0; k < 2; k++){
            vec2 c = vW.xz*(k == 0 ? 15. : 24.) + float(k)*7.3, id = floor(c); float h = rnd(id + 3.), t = fract(uRingTime*(1.1 + .5*h) + h*7.);
            vec2 q = fract(c) - .5 - (vec2(rnd(id + 9.), rnd(id + 17.)) - .5)*.4; float r = length(q), size = mix(.35, 1., rnd(id + 23.)), e = (r - t*.44*size)/.085, w = sin(e*4.2)*exp(-e*e*1.6)*(1. - t)*(1. - t);
            n.xz += normalize(q + 1e-4)*w*.2*uRing*step(.36, rnd(id + 31.))*mix(.12, 1., pond)*(1. - dry);
          }
          n = normalize(n);
        }
        float rough = mix(clamp(m.z*.9, .25, 1.), .3, damp*.7); rough = mix(rough, .05, max(pond, print*.85));
        vec3 dif, spe; lit(vW, n, v, rough, dif, spe); dif -= mix(uSoilTone, uSkyTone, n.y*.5 + .5)*dry*.62;
        float open = under(vW), side = smoothstep(0., .1, min(vW.x - ${Y(H.left)}, ${Y(H.right)} - vW.x)); side = vW.z < ${Y(H.far)} ? 1. : mix(.4, 1., side);
        // 斜斜地看濕的柏油，倒影會被拉成長長的一條：上下多看幾個方向
        vec3 r = reflect(-v, n); r.y = abs(r.y); float g = .025 + .975*pow(1. - max(dot(n, v), 0.), 5.), slick = max(pond, print*.8), far = mix(3.2, .4, slick), s = mix(.55, .04, slick);
        vec3 sky = around(vW, r, far)*.5 + around(vW, normalize(r*vec3(1., 1. + s, 1.)), far)*.25 + around(vW, normalize(r*vec3(1., 1. - s, 1.)), far)*.25;
        vec3 c = (base*dif*side + spe*.05*damp)*mix(open, 1., .06) + sky*g*mix(.5, 1.1, slick)*damp*mix(open, 1., .3);
        gl_FragColor = vec4(min(haze(c, vW), vec3(24.)), 1.);
      }`}),uniforms:r}}var nt=`
${e}
uniform sampler2D tBack; uniform float uBack, uLit, uSnapping; uniform vec3 uBackTint;
float block_(float a, float cells, float seed, float low, float high){ float x = a*cells, i = floor(x), h = hash1(vec2(i, seed)); return mix(low, high, h*h); }
vec3 pane(vec2 p, vec2 grid, float seed, float most){
  vec2 g = p*grid, id = floor(g), q = abs(fract(g) - .5); float on = step(1. - most, hash1(id + seed)), k = smoothstep(.36, .24, max(q.x*.9, q.y));
  float h = hash1(id*1.7 + seed + 5.); return (h < .6 ? vec3(1., .66, .34) : h < .86 ? vec3(.72, .9, 1.) : vec3(.5, 1., .72))*k*on*(.3 + .9*h);
}
vec3 backdrop(vec3 d){
  float a = atan(d.x, -d.z), e = asin(clamp(d.y, -1., 1.));
  // 整座城市的燈把低低的雨雲照成灰橘色
  vec3 c = mix(vec3(.052, .037, .033), vec3(.0075, .0085, .0145), smoothstep(-.05, .75, e));
  c *= .8 + .5*(.5 + .5*sin(a*2.3 + sin(e*5. + 1.)*1.4))*(.5 + .5*sin(e*8. - a*1.1 + 2.));
  // 給水珠和濕地看的那一份天亮一點：真的照片裡，水珠下半邊那一塊亮的就是天
  c *= 1. + uSnapping*3.;
  float far = block_(a + 1.3, 5.2, 4., .16, .42), near = block_(a + .4, 3.1, 9., .04, .26);
  if(e < far) c = vec3(.0115, .0105, .0135) + pane(vec2(a + 1.3, e), vec2(26., 21.), 3., .16*uLit)*.32 + c*.22;
  if(e < near) c = vec3(.006, .0058, .0075) + pane(vec2(a + .4, e), vec2(15.5, 12.), 8., .12*uLit)*.7 + c*.08;
  // 巷口：老街的燈和招牌都糊成一片光
  float z = max(-d.z, .05); vec2 uv = vec2(.5 + d.x/z*1.5, .432 + d.y/z*2.35);
  float in_ = smoothstep(.46, .3, abs(uv.x - .5))*smoothstep(1., .93, uv.y)*step(.0, uv.y)*step(d.z, -.1);
  vec3 s = textureLod(tBack, clamp(uv, .002, .998), 0.).rgb; float top = max(s.r, max(s.g, s.b));
  c = mix(c, s*(.2 + 3.4*top*top), in_);
  return c*uBack*uBackTint;
}
`,rt=(e={value:0})=>({glsl:nt,uniforms:{tBack:{value:k(1024,512,e=>{let t=j(52),[n,r]=[512,290],i=(t,n,r,i)=>{let a=e.createRadialGradient(t,n,0,t,n,r);a.addColorStop(0,i),a.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=a,e.fillRect(0,0,1024,512)},a=(t,n,r,i,a=.7)=>{e.beginPath(),e.ellipse(t,n,r,r*.78,0,0,7),e.fillStyle=e.strokeStyle=i,e.globalAlpha=a,e.fill(),e.globalAlpha=a*.6,e.lineWidth=Math.max(1,r*.14),e.stroke(),e.globalAlpha=1};e.fillStyle=`#04050a`,e.fillRect(0,0,1024,512),i(n,r-10,300,`rgba(255,128,52,.42)`),i(n+10,r-26,110,`rgba(255,186,110,.4)`);let o=[[`#c4170f`,`#ff8a5c`],[`#dd7f08`,`#ffd77a`],[`#0b8a63`,`#8dffd0`],[`#1748c0`,`#8fc4ff`],[`#b01670`,`#ff9ad4`],[`#d2200f`,`#ffc36a`]];for(let i of[17,13,10,8,6.6,5.4,4.5,3.8,3.2,2.7])for(let a of[-1,1]){let s=n+a*560/i,c=150/i;e.fillStyle=`#07070c`,e.fillRect(a>0?s-14/i:s-c*1.6,r-1500/i,c*1.6+14/i,1500/i+90/i);for(let n=0;n<4;n++)t.chance(.55)&&(e.globalAlpha=t.range(.18,.5),e.fillStyle=t.pick([`#ffb866`,`#ffd9a0`,`#9fd0ff`]),e.fillRect(s+a*t.range(10,130)/i,r-t.range(700,1300)/i,46/i,62/i),e.globalAlpha=1);e.globalAlpha=t.range(.3,.75),e.fillStyle=t.pick([`#ffb45e`,`#ffcf8e`,`#ff9c4a`,`#ffe2b4`,`#ff7a3a`]);let l=t.range(96,176)/i;e.beginPath(),e.roundRect(a>0?s-6/i:s-c,r-l,c,l+40/i,14/i),e.fill(),e.globalAlpha=1;let[u,d]=t.pick(o),[f,p]=[t.range(76,116)/i,t.range(230,420)/i],[m,h]=[a>0?s-f*t.range(.7,1.1):s-f*t.range(-.1,.3),r-t.range(620,760)/i];e.globalAlpha=.92,e.fillStyle=u,e.beginPath(),e.roundRect(m,h,f,p,f*.24),e.fill(),e.fillStyle=d,e.globalAlpha=.62;let g=Math.max(2,Math.round(p/f/.95));for(let t=0;t<g;t++)e.beginPath(),e.ellipse(m+f/2,h+p*(t+.5)/g,f*.27,p/g*.3,0,0,7),e.fill();e.globalAlpha=1}e.globalCompositeOperation=`lighter`;for(let[e,t,i]of[[13,9,16],[8,11,20],[5,13,26],[3.4,15,30]])for(let o=0;o<t;o++){let s=o/(t-1)*2-1;a(n+s*500/e,r-(560-(1-s*s)*i*5)/e,21/e+1.6,o%4==2?`#ff9a2e`:`#ff2f14`,.6)}for(let e of[20,14.5,11,8.6,6.8,5.4,4.3,3.4])for(let i of[-1,1])a(n+i*372/e+t.range(-8,8)/e,r-372/e,62/e**.92+1.6,i>0?`#ffb04e`:`#ffc67c`,.66);for(let[e,t,i,o]of[[-22,7,5,`#ff2a16`],[-9,7,5,`#ff2a16`],[16,9,7,`#ffe9c8`],[31,9,7,`#ffe9c8`],[52,13,8,`#ff2a16`],[-52,12,8,`#ff3a1c`],[-30,-46,5.5,`#28ffb0`],[74,4,6,`#ffb04e`]])a(n+e,r+t,i,o,.8);e.globalCompositeOperation=`source-over`},1.3)},uBack:{value:1},uLit:{value:1},uBackTint:{value:new s(1,1,1)},uSnapping:e}});function it(e,t,n){let r=new m(1,1),i=r.getAttribute(`position`),a=new g(...t).cross(new g(...n)).normalize(),o=r.getAttribute(`normal`);for(let r=0;r<4;r++){let[s,c]=[i.getX(r)+.5,i.getY(r)+.5];i.setXYZ(r,e[0]+t[0]*s+n[0]*c,e[1]+t[1]*s+n[1]*c,e[2]+t[2]*s+n[2]*c),o.setXYZ(r,a.x,a.y,a.z)}return r}var at=(e,t,n,r,i,a)=>new l(t-e,r-n,a-i).translate((e+t)/2,(n+r)/2,(i+a)/2),ot=(e,t,n,r,i,a=12)=>new c(i,i,n-t,a).translate(e,(t+n)/2,r),st=e=>{let t=w(e);for(let t of e)t.dispose();return t};function ct(e,t,n=1){let r=new i(new m(1,1),A(new T({toneMapped:!1,uniforms:{uAt:{value:e},uSize:{value:new g(t,t*n,n)},uHue:{value:new g}},vertexShader:`uniform vec3 uAt, uSize; varying vec2 vQ; void main(){ vQ = position.xy*2.; vec3 d = normalize(uAt - cameraPosition), r = normalize(cross(d, vec3(0., 1., 0.))), u = cross(r, d), p = uAt + r*position.x*uSize.x + u*position.y*uSize.y;
      // 畫在原來的地方，深度往鏡頭這邊移：不然會跟斜斜的招牌插在一起，切出一條直直的邊
      vec4 near_ = projectionMatrix*viewMatrix*vec4(p - normalize(p - cameraPosition)*uSize.x*.4, 1.); gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); gl_Position.z = near_.z/near_.w*gl_Position.w; }`,fragmentShader:`varying vec2 vQ; uniform vec3 uHue, uSize; void main(){ vec2 q = vQ; q.y = sign(q.y)*max(abs(q.y)*uSize.z - (uSize.z - 1.), 0.); float r = length(vec2(vQ.x, q.y)); float k = max(0., 1. - r); gl_FragColor = vec4(uHue*(k*k*.35 + k*k*k*k*k*.9), 1.); }`})));return r.frustumCulled=!1,r.renderOrder=4,r}var lt=`'BiauKai', 'DFKai-SB', 'Kaiti TC', 'STKaiti', 'KaiTi', 'Songti TC', serif`,ut=()=>k(192,640,e=>{e.fillStyle=`#000`,e.fillRect(0,0,192,640),e.strokeStyle=`#0f0`,e.lineWidth=9,e.beginPath(),e.roundRect(12,12,168,616,16),e.stroke(),e.fillStyle=`#f00`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 112px ${lt}`,[...`永安中藥房`].forEach((t,n)=>e.fillText(t,96,78+n*116))});function dt(e){let t={tFace:{value:ut()},uHalves:{value:new g(1,1,.5)},uSnap:e.snapping};return{material:new T({toneMapped:!1,side:2,uniforms:t,vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 vUv; uniform sampler2D tFace; uniform vec3 uHalves; uniform float uSnap;
      void main(){
        vec2 uv = vUv; if(!gl_FrontFacing) uv.x = 1. - uv.x;
        vec2 t = texture2D(tFace, uv).rg; float k = mix(uHalves.y, uHalves.x, smoothstep(uHalves.z - .03, uHalves.z + .03, uv.y));
        // 沒亮的那一截不是全黑：管子兩頭還有一點點光，板子本身看得出是綠的
        vec3 c = vec3(.004, .02, .011) + vec3(.05, .62, .3)*k*(.55 + .45*sin(uv.y*3.14159)) + vec3(1.25, 2.9, 1.95)*k*t.r + vec3(.16, 2.7, 1.12)*k*t.g + (1. - k)*vec3(.03, .05, .04)*(t.r + t.g);
        gl_FragColor = vec4(c, uSnap > .5 ? 0. : 1.);
      }`}),halves:t.uHalves.value}}var en=(e,t)=>k(1024,236,n=>{n.fillStyle=`#4a2f1c`,n.fillRect(0,0,1024,236);let r=j(8);for(let e=0;e<90;e++)n.fillStyle=r.chance(.5)?`rgba(20,10,4,.16)`:`rgba(170,110,60,.08)`,n.fillRect(0,r.range(0,236),1024,r.range(1,5));n.strokeStyle=`#b98f4e`,n.lineWidth=7,n.strokeRect(13,13,998,210),n.fillStyle=`#f0d9a0`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`700 150px ${lt}`,[...e].forEach((e,t,r)=>n.fillText(e,512+(t-(r.length-1)/2)*164,122)),n.fillStyle=`#e8c98a`,n.font=`700 30px ${lt}`,n.fillText(t,78,200)}),Z={basin:{size:1.36,fat:1.5,leg:.8,tail:.95,fur:`#b5713a`,bib:`#d3ab7a`,sock:`#e8dcc8`,proud:.35,tabby:1},tri:{size:.96,fat:1.04,leg:.88,tail:1,fur:`#cfc3b2`,bib:`#e6dfd2`,patch:`#2a211c`,rump:`#a8602c`,proud:.8},suit:{size:1.02,fat:1.08,leg:.88,tail:1.04,fur:`#17161a`,bib:`#e9e6df`,sock:`#e9e6df`,proud:1},sis:{size:.92,fat:1.02,leg:.88,tail:1.05,fur:`#3a2a20`,bib:`#5a4030`,patch:`#8a5426`,proud:.65},sister:{size:.84,fat:1,leg:.88,tail:1.05,fur:`#46321f`,bib:`#6e4c30`,patch:`#2a1e18`,proud:.75},towel:{size:1.08,fat:1.26,leg:.82,tail:1.05,brush:2,fur:`#d6cbbb`,bib:`#ece6da`,sock:`#efe9de`,patch:`#5a483c`,proud:.2},plain1:{size:.95,fat:1.05,leg:.88,tail:1,fur:`#6e4a2c`,bib:`#a98458`,proud:.55,tabby:.9},plain2:{size:1.04,fat:1.14,leg:.86,tail:.9,fur:`#d8d2c6`,patch:`#8a5a30`,proud:.4},plain3:{size:.9,fat:.96,leg:.95,tail:1.1,fur:`#3b3a3d`,proud:.9},plain4:{size:.98,fat:1.1,leg:.87,tail:.6,fur:`#a07a4a`,bib:`#cdb48c`,proud:.5,tabby:.7},kitten:{size:.6,fat:1.34,leg:.82,tail:.77,fur:`#6f5c45`,bib:`#b9a484`,proud:.55,young:1,ears:1.2,tabby:1}},tn=81,nn=class{coat;at=new g;way=new g(0,0,1);stance=`walk`;pace=0;turn=0;nod=0;eyes=0;seen=1;carry=0;stoop=0;wade=!1;mouth=new g;throat=new g;step=0;seed;tones;sitK=0;lickK=0;pushK=0;hangK=0;flopK=0;turnK=0;nodK=0;stoopK=0;time=0;constructor(e,t){this.coat=e,this.seed=t,this.step=j(t).next();let n=new s(e.fur);this.tones={fur:n,bib:new s(e.bib??e.fur),sock:new s(e.sock??e.fur),patch:new s(e.patch??e.fur),rump:new s(e.rump??e.patch??e.fur)}}snap(){this.blend(9)}blend(e){let t=(t,n,r)=>a(t,+!!n,r,e),n=this.stance;this.sitK=t(this.sitK,n===`sit`||n===`lick`||n===`push`,5),this.lickK=t(this.lickK,n===`lick`,6),this.pushK=t(this.pushK,n===`push`,7),this.hangK=t(this.hangK,n===`hang`,8),this.flopK=t(this.flopK,n===`flop`,5),this.turnK=a(this.turnK,this.turn,7,e),this.nodK=a(this.nodK,this.nod,6,e),this.stoopK=a(this.stoopK,this.stoop,6,e)}pose(e,t,n,r){this.time+=e,this.blend(e);let{coat:i,time:a,seed:o,sitK:s,lickK:c,pushK:l,hangK:u,flopK:p,turnK:m}=this,{leg:h,fat:g}=i,_=this.stance===`walk`?this.pace:0,y=.2*h;this.step+=_*e/(y*1.55);let b=v(_/.12),ee=Math.sin(a*2.1+o)*.0022,x=n*tn*4,S=x,w=(e,n,r,a,o,s,c=1)=>{t[x]=e[0],t[x+1]=e[1],t[x+2]=n[0],t[x+3]=n[1],t[x+4]=r,t[x+5]=a,t[x+6]=o,t[x+7]=c,t[x+8]=s.r,t[x+9]=s.g,t[x+10]=s.b,t[x+11]=s===this.tones.fur?i.tabby??0:0,x+=12},T=(e,t,n)=>[f(e[0],t[0],n),f(e[1],t[1],n)],{fur:E,bib:D,sock:O,patch:k,rump:te}=this.tones,A=.225*h,j=Math.sin(this.step*Math.PI*4)*.004*b*(1-this.carry*.8),M=T([-.165,A+j],[-.075,.082],s),N=T([0,A-.012*g-j*.5],[-.02,.145],s),P=T([.155,A+.004-j],[.055,.215],s);M=T(T(M,[-.06,.1],u),[-.15,.055],p),N=T(T(N,[0,.13],u),[0,.06],p),P=T(T(P,[.05,.185],u),[.14,.052],p);let[ne,F,I]=[.064*f(1,g,.7)+ee,.061*g+ee,.06*f(1,g,.45)];w(M,N,ne,F,.03,E,-1),w(N,P,F,I,.03,E,-1),w([N[0]-.03,N[1]-.018*g],[P[0],P[1]-.016],F*.86,I*.86,.03,D,-1),i.patch&&(w([N[0]+.012,N[1]+.022],[P[0]-.03,P[1]+.02],F*.72,I*.7,0,k,-2),w([M[0]-.02,M[1]+.02],[M[0]+.012,M[1]-.006],ne*.5,ne*.62,0,te,-2)),w([P[0]-.012,P[1]+.02],[P[0]-.02,P[1]+(.03+.017*Math.sin((this.step+.1)*Math.PI*2)*b)],.034,.027,.03,E);let re=f(.082+this.carry*.03,.105,s),L=[P[0]+f(.115,.045,s),P[1]+re+Math.sin(a*.7+o)*.003];L=T(L,[P[0]+.142,P[1]-.004],this.stoopK);let R=Math.sin(a*7.4)*.5+.5;L=T(L,[P[0]+.062,P[1]+.012+R*.03],c),L=T(L,[P[0]+.1,P[1]+.03],l*.6),L=T(T(L,[P[0]+.03,P[1]+.09],u),[P[0]+.105,.05],p);let ie=this.nodK*.9+this.stoopK*.2+c*(1.1-R*.5)+l*.55;L[0]+=this.nodK*.012,L[1]-=this.nodK*.045,w(P,T(P,L,.72),I*.78,.04,.03,E,-1);let[ae,oe]=[Math.cos(ie),Math.sin(ie)],z=1+(i.young??0)*.3,B=(e,t)=>{let[n,r]=T(e,t,m).map(e=>e*z),[i,a]=[f(ae,1,m),f(oe,0,m)];return[L[0]+n*i+r*a,L[1]-n*a+r*i]};w(B([-.012,.002],[-.014,0]),B([.01,0],[.014,0]),.046*z,.044*z,.02,E,-1),w(B([.022,-.013],[-.008,-.018]),B([.0435,-.0185],[.008,-.018]),.027*z,.0175*z,.014,i.bib?D:E,-1);let se=Math.max(0,d(a*.8,o)-.55)*.05,V=i.ears??1,H=z*f(1,V,.5),U=(e,t,n,r,i)=>w(B(e,t),B(T(e,n,V),T(t,r,V)),i*H,.0036*z,.007,E);U([-.0145,.017],[-.025,.018],[-.0265-se,.075],[-.0405-se,.07],.0305),U([.0025,.021],[.025,.018],[-5e-4,.0725],[.0405+se,.07],.0262);let W=(e,t)=>{let n=((this.step+e)%1+1)%1,r=n<.66?.5-n/.66:-.5+(n-.66)/.33999999999999997,i=n<.66?0:Math.sin((n-.66)/.33999999999999997*Math.PI);return{x:t+r*y*b,y:i*.034*b}},G=(e,t,n,r,i)=>{let[a,o]=[t[0]-e[0],t[1]-e[1]],s=v(Math.hypot(a,o),1e-4,n+r-1e-4),c=(n*n-r*r+s*s)/(2*s),l=Math.sqrt(Math.max(0,n*n-c*c))*i;return[e[0]+(a*c-o*l)/s,e[1]+(o*c+a*l)/s]};for(let[e,t]of[.25,.75].entries()){let n=W(t,P[0]+.004),r=[n.x+(e?.012:-.008)*(1-b),n.y+.012];r=T(r,[P[0]+.036+e*.02,.012],s);let i=C(0,1,(a*.9+.2)%1.6)*(1-C(1.1,1.6,(a*.9+.2)%1.6));e||(r=T(r,[P[0]+.13+i*.045,.075-i*.012],l)),r=T(T(r,[P[0]+.03+e*.018,P[1]-.1],u),[P[0]+.12+e*.03,.014],p);let o=[P[0]-.004,P[1]-.03],[c,d]=[.098*h,.112*h],f=G(o,[r[0],r[1]+.006],c,d,-1);w(o,f,.031,.02,.02,E),w(f,r,.019,.0145,.01,e?E:O),w([r[0]-.002,r[1]],[r[0]+.017,r[1]-.002],.0145,.0125,.008,O)}for(let[e,t]of[0,.5].entries()){let n=W(t,M[0]-.012),r=[n.x+(e?.02:-.014)*(1-b),n.y+.012];r=T(r,[.045+e*.018,.013],s),r=T(T(r,[M[0]+.07+e*.02,M[1]-.045],u),[M[0]+.05+e*.03,.014],p);let i=T([r[0]-.036,r[1]+.062*h],[r[0]-.075,r[1]+.006],Math.max(s,p,u)),a=[M[0]+.004,M[1]-.012],o=G(a,i,.094*h,.1*h,1);w(a,o,.053*f(1,g,.4),.034,.03,E),w(o,i,.03,.0165,.016,E),w(i,r,.0155,.0145,.01,O)}let ce=.27*i.tail,K=[M[0]-f(.045,.06,s),M[1]+f(.03,-.03,s)],q=f(f(2.75,1.75,i.proud),3.5,Math.max(s,p));q=f(q,4.3,u);for(let e=0;e<4;e++){q+=f(f(.34,-.12,i.proud),.34,s)+Math.sin(a*1.7+o-e*.8)*.12;let t=[K[0]+ce/4*Math.cos(q),K[1]+ce/4*Math.sin(q)],n=i.brush?1+(i.brush-1)*[.45,1,1,.62][e]:1,r=i.brush?1+(i.brush-1)*[1,1,.62,.2][e]:1;w(K,t,(.0165-e*.0012)*n,(.0155-e*.0012)*r,.012,e===3?k:E),K=t}for(;x<S+324;)t[x++]=0;let J=B([.062,-.03],[0,-.03]);this.mouth.copy(this.way).multiplyScalar(J[0]*i.size*r),this.mouth.y=J[1]*i.size*r,this.mouth.add(this.at);let[Y,X]=T(P,L,.5);return this.throat.copy(this.way).multiplyScalar((Y+.052)*i.size*r),this.throat.y=(X-.03)*i.size*r,this.throat.add(this.at),B([.012,.004],[0,.004])}},rn=`
uniform sampler2D tParts; flat varying int vRow; varying vec2 vP;
/** 離輪廓多遠（裡面是負的）；grad 往外指，tone 是那裡的毛色和虎斑多明顯，flow 是毛往哪裡長，spot 是最近的花塊：顏色、離它的邊多遠 */
float body(out vec2 grad, out vec4 tone, out vec2 flow, out vec4 spot){
  float d = 1e3, sum = 1e-6; grad = vec2(0., 1.); tone = vec4(0.); flow = vec2(0.); spot = vec4(0., 0., 0., 1.);
  for(int i = 0; i < 27; i++){
    vec4 A = texelFetch(tParts, ivec2(i*3, vRow), 0), B = texelFetch(tParts, ivec2(i*3 + 1, vRow), 0); if(B.x <= 0.) break;
    // 兩頭粗細不一樣的棒子，邊是兩個圓的切線，耳朵才會是寬寬的三角形
    vec2 pa = vP - A.xy, ba = A.zw - A.xy; float l2 = max(dot(ba, ba), 1e-8), rr = B.x - B.y;
    float h = clamp((dot(pa, ba) - abs(pa.x*ba.y - pa.y*ba.x)*rr/sqrt(max(l2 - rr*rr, 1e-9)))/l2, 0., 1.); vec2 q = pa - ba*h;
    float l = length(q), e = l - mix(B.x, B.y, h);
    if(abs(B.w) > 1.5){ if(e < spot.w) spot = vec4(texelFetch(tParts, ivec2(i*3 + 2, vRow), 0).rgb, e); continue; }
    float k = B.z, m = clamp(.5 + .5*(d - e)/k, 0., 1.);
    d = mix(d, e, m) - k*m*(1. - m); grad = mix(grad, q/max(l, 1e-5), m);
    float w = exp(-max(e + .012, 0.)*190.); tone += texelFetch(tParts, ivec2(i*3 + 2, vRow), 0)*w; flow += ba*(B.w*w/sqrt(l2)); sum += w;
  }
  tone /= sum; grad = normalize(grad + 1e-5); flow = normalize(flow + 1e-5);
  return d;
}
float body(out vec2 grad, out vec3 tone){ vec4 t, s; vec2 f; float d = body(grad, t, f, s); tone = mix(t.rgb, s.rgb, smoothstep(.003, -.003, s.w - .006)); return d; }
`,an=`
attribute vec3 aAt; attribute vec4 aWay, aFace; uniform float uSize; flat varying int vRow; varying vec2 vP; varying vec3 vW, vF, vN; varying vec4 vFace; flat varying float vThick, vFluff;
void main(){
  vRow = gl_InstanceID; float k = aWay.w; vec3 way = aWay.xyz, to = normalize(vec3(cameraPosition.x - aAt.x, 0., cameraPosition.z - aAt.z));
  // 薄片一直貼著牠走的方向，斜斜看過去會變扁，所以照斜的程度拉寬
  float aside = dot(way, to), slant = sqrt(max(1. - aside*aside, .2));
  vP = vec2(position.x*.42, position.y*.27 + .2); vF = way; vN = normalize(to - way*dot(to, way)); vFace = aFace;
  vW = aAt + way*vP.x*k/slant + vec3(0., vP.y*k, 0.);
  gl_Position = k > 0. ? projectionMatrix*viewMatrix*vec4(vW, 1.) : vec4(2., 2., 2., 1.); vThick = 0.; vFluff = aFace.w > 1.5 ? 1.9 : 1.;
  // 正要走進鐵門的：畫在原來的地方，深度往鏡頭這邊移半個身體，鼓起來的那一面才不會先被鐵門擋掉
  if(mod(aFace.w, 2.) > .5 && k > 0.){ vThick = .052*k; vec3 v = normalize(cameraPosition - vW); vec4 near_ = projectionMatrix*viewMatrix*vec4(vW + v*vThick/max(dot(v, vN), .3), 1.); gl_Position.z = near_.z/near_.w*gl_Position.w; }
}
`,on=class{mesh;cats=[];scale;beat;data;map;at;way;face;constructor(e,t,n={value:0},r=.55){this.cats=e,this.scale=r,this.beat=n;let a=e.length;this.data=new Float32Array(a*tn*4);let s=this.map=M(new y(this.data,tn,a,o,D));s.minFilter=s.magFilter=u;let c=new b;c.setAttribute(`position`,new h(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),c.setIndex([0,1,2,0,2,3]),this.at=new S(new Float32Array(a*3),3),this.way=new S(new Float32Array(a*4),4),this.face=new S(new Float32Array(a*4),4),c.setAttribute(`aAt`,this.at),c.setAttribute(`aWay`,this.way),c.setAttribute(`aFace`,this.face),c.instanceCount=a;let l=new T({toneMapped:!1,side:2,uniforms:{...t,tParts:{value:s},uDoor:{value:J},uBeat:this.beat},vertexShader:an,fragmentShader:`${N} ${X} ${rn} varying vec3 vW, vF, vN; varying vec4 vFace; flat varying float vThick, vFluff; uniform float uDoor, uBeat;
        void main(){
          vec2 grad, flow; vec4 skin, spot; float d = body(grad, skin, flow, spot);
          // 輪廓上的毛：從皮膚那一點長出來，順著毛的方向倒。同一根毛上每一點都對到同一個毛根，才會是一撮一撮，不是撕破的紙邊
          vec2 rim = vec2(-grad.y, grad.x), root = vP - (grad + rim*dot(flow, rim)*1.7)*d;
          d -= ((soft(root*390./vFluff) - .5)*.0062 + (soft(root*1050.) - .5)*.0034)*vFluff;
          float a = clamp(.5 - d/fwidth(vP.y), 0., 1.); if(a < .06) discard;
          // 身上的毛：順著長的方向糊成一絲一絲，細的一層、一撮一撮的一層。步子要比毛還小，不然會變成一排一排織出來的；
          // 遠到一個像素裝好幾根的時候收掉，不然會浮出一條一條的斜紋
          float far = fwidth(vP.y), thin = 1. - smoothstep(.0011, .0031, far), lock = 1. - smoothstep(.003, .0087, far), hair = 0., fur = .5;
          if(lock > 0.){
            float lean = (soft(vP*46. + 7.) - .5)*.9, a1 = 0., a2 = 0.; vec2 along = (flow*cos(lean) + vec2(-flow.y, flow.x)*sin(lean))*.0021;
            for(int i = -3; i < 4; i++){ vec2 p = vP + along*float(i); a1 += soft(p*420.); a2 += soft(p*150. + 31.); }
            hair = (a1/7. - .5)*thin; fur = clamp(.5 + (smoothstep(.32, .68, a1/7.) - .5)*.75*thin + (smoothstep(.3, .7, a2/7.) - .5)*.7*lock, 0., 1.);
          }
          // 花塊的邊歪歪的，毛從那裡一根一根伸過來
          float blot = smoothstep(.004, -.004, spot.w - .006 + (soft(vP*17. + 5.) - .5)*.06 + hair*.03); skin = mix(skin, vec4(spot.rgb, 0.), blot);
          // 虎斑：身體上一道一道直的，腳上一圈一圈，有些地方會斷掉
          vec2 q = vP + flow*hair*.03;
          float band = smoothstep(.25, .75, mix(sin(q.y*190. + soft(q*30.)*2.6), sin(q.x*150. + soft(q*vec2(11., 22.))*5.), smoothstep(.35, .7, abs(flow.x))) + .5 - .9*soft(q*vec2(21., 15.) + vec2(9., 0.)));
          vec3 tone = skin.rgb*(1. - .62*skin.a*band*(.6 + .4*fur));
          float t = clamp(-d/.036, 0., 1.), z = sqrt(max(0., 1. - (1. - t)*(1. - t)));
          vec3 n = normalize(vF*grad.x*(1. - z) + vec3(0., grad.y*(1. - z), 0.) + vN*max(z, .05)), v = normalize(cameraPosition - vW), dif, spe;
          // 鐵門切在哪裡：看的是鼓起來的那一面走到哪裡，切口就是一道弧，跟真的身體插進水裡一樣
          float wet = 0.;
          if(vThick > 0.){
            float at = vW.x + v.x/max(dot(v, vN), .3)*z*vThick, edge_ = uDoor + .0035*sin(vW.y*150. - uBeat*21.) - at;
            a *= clamp(edge_/fwidth(at) + .5, 0., 1.); if(a < .06) discard; wet = exp(-max(edge_, 0.)/.013);
          }
          lit(vW, n, v, .7, dif, spe);
          // 背後的燈從毛的邊緣透過來
          vec3 back = vec3(0.); float edge = pow(1. - z, 2.);
          for(int i = 0; i < LAMP; i++){ vec3 l = uLamp[i].xyz - vW; float d2 = dot(l, l); l /= sqrt(d2); back += uTone[i]/(d2 + uLamp[i].w)*pow(max(dot(l, -v), 0.), 3.)*max(dot(n, l) + .6, 0.); }
          vec3 l = vec3(uNeon.x, clamp(vW.y, uNeon.y, uNeon.z), uNeon.w) - vW; float d2 = dot(l, l); l /= sqrt(d2); back += uNeonTone/(d2 + .02)*(.25 + .75*max(dot(l, -v), 0.))*max(dot(n, l) + .3, 0.);
          // 顏色照自己多亮再壓一次：逆光的橘貓才會暗下去，不會變成一塊紅布
          vec3 c = (tone*dot(tone, vec3(.3, .59, .11))*.62 + .0035)*mix(.62, 1.25, fur)*dif + back*edge*(.3 + tone)*mix(.75, 1.3, fur) + around(vW, -v, 5.)*edge*.05;
          // 碰到鐵門的那兩三公分，跟水紋一起亮
          c += (uNeonTone*2.6 + uTone[2]*.08)*wet*(.86 + .14*sin(vW.y*150. - uBeat*21. + 1.6));
          // 眼睛：瞳孔是一條線，光從那一條縫裡反射出來
          vec2 e = vP - vFace.xy; float gap = .0195, slit = vFace.z;
          if(slit > .01){ e.x = abs(e.x) - gap; float w = .0019, h = .0125; float s = length(vec2(e.x/w, e.y/h)); c += vec3(3.4, 3., .9)*slit*smoothstep(1.25, .6, s) + vec3(.22, .17, .03)*slit*smoothstep(1.2, .7, length(vec2(e.x/.0095, e.y/.0115))); }
          gl_FragColor = vec4(min(haze(c, vW), vec3(24.)), a);
        }`});Object.assign(l,{alphaToCoverage:!0,transparent:!1,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201}),this.mesh=new i(c,l),this.mesh.frustumCulled=!1}update(e,t){let{cats:n,data:r,scale:i,at:a,way:o,face:s}=this;n.forEach((t,n)=>{let c=t.seen>.01?t.coat.size*i:0,l=t.pose(e,r,n,i);a.setXYZ(n,t.at.x,t.at.y,t.at.z),o.setXYZW(n,t.way.x,t.way.y,t.way.z,c),s.setXYZW(n,l[0],l[1],t.eyes,+!!t.wade+(t.coat.brush?2:0))}),this.map.needsUpdate=a.needsUpdate=o.needsUpdate=s.needsUpdate=!0}},sn={size:2.6,fat:1.28,leg:.84,tail:1.1,fur:`#26221f`,bib:`#3a342f`,proud:.5,brush:2.4},Q=[`basin`,`suit`,`sis`,`sister`,`tri`,`plain1`,`towel`,`plain2`,`plain3`,`plain4`,`kitten`],$=Object.fromEntries(Q.map((e,t)=>[e,t])),cn=G.z1-.62,ln=cn-.8,un=cn-.62,dn=-.9,er=G.top+.022,tr=1.262,nr=-2.62,rr=(e,t,n)=>{t.at.set(H.left-.067+n*.0024,er-.4*C(.16,-.1,e),G.z0+e),t.way.set(0,0,1)},ir=(e,t,n)=>{let r=H.left+.1+e;t.at.set(r,H.soil,dn+n*.0024+.035*Math.sin(e*5+t.coat.size*9)*C(J-.2,J-.5,r)),t.way.set(1,0,0)},[ar,or,sr]=[.21,-.23,-.47],cr=-.13,lr=e=>e-G.z0,ur=e=>e-H.left-.1,dr=4,ei=new g,ti=class{prowl;lord=new nn(sn,77);cats;through=null;touch;s;goal;v;gone=new Set;past=new Set;state=0;clock=0;path=rr;solo=!1;home=0;near=0;taken=0;constructor(e,t={touch:[],beat:{value:0}}){this.cats=Q.map((e,t)=>new nn(Z[e],11+t*7)),this.prowl=new on([this.lord,...this.cats],e,t.beat),this.touch=t.touch,this.s=Q.map(()=>-9),this.goal=Q.map(()=>-9),this.v=Q.map(()=>0),this.kitten.carry=1,this.go(0)}clockwork=0;get kitten(){return this.cats[$.kitten]}get pushed(){return this.state===4&&this.clock>.55}queue(e){let t=lr(e);return this.cats.map((e,n)=>n?t-=.18*(this.cats[n-1].coat.size+e.coat.size)*.5+.075:t)}go(e){if(e===this.state&&e)return;let t=this.state,{cats:n,s:r,goal:i}=this;if(e===4.5){t===4&&!this.taken&&(this.taken=this.clock);return}this.state=e,this.clock=0,this.solo&&(this.s[$.kitten]=this.goal[$.kitten]=this.home),this.solo=!1,e===6&&(this.near=0),this.lord.seen=+(e===1);let a=e>=2;for(let e of n)e.seen=+!!a,e.turn=e.eyes=e.nod=0;if(e<4&&(this.taken=0),e===1&&this.lord.at.set(H.right+.055,.642,nr),!a)return;this.path=e>=6?ir:rr;let o=this.queue(cn),s=lr(ln)-.105*Z.tri.size-o[$.tri],c=e=>e.forEach((e,t)=>r[t]=e),l=e=>e.forEach((e,t)=>i[t]=e);if(e===2)c(this.queue(cn-.72)),l(o);else if(e===3)t!==2&&c(o),l(o);else if(e===4)t!==2&&t!==3&&c(o),l(o.map((e,t)=>t>=$.tri?e+s:e));else if(e===5)t!==4&&c(o),l(r.slice());else if(e===6){let e=.1;n.forEach((t,a)=>{r[a]=a?e-=.15*(n[a-1].coat.size+t.coat.size)*.5+.09:e,i[a]=9}),i[$.kitten]=ur(J+.06),this.gone.clear(),this.past.clear()}else e===7&&(t!==6&&(r[$.kitten]=ur(J+.06)),n.forEach((e,t)=>t!==$.kitten&&(e.seen=0)),i[$.kitten]=9);for(let e of n)e.snap()}chase(e){this.near=e,e>=1&&this.state===6&&(this.s[$.kitten]=Math.max(this.s[$.kitten],this.goal[$.kitten]))}parade(e){if(e===this.solo)return;this.solo=e;let t=$.kitten;e&&(this.kitten.seen=1,this.home=this.goal[t],this.s[t]=lr(un)-.3,this.goal[t]=lr(un),this.path=rr)}update(e,t){let{cats:n,s:r,goal:i,v:o,state:s,prowl:c,lord:l}=this;this.clock+=e,this.clockwork+=e;let u=this.clock;if(s===1){let t=.44*(1-C(2.5,2.9,u)*(1-C(5.2,5.7,u)));l.stance=t>.04?`walk`:`stand`,l.pace=t/(sn.size*c.scale),l.at.z+=t*e,l.at.y=tr-.62*(1-C(0,1.15,u)),l.turn=C(2.8,3.4,u)*(1-C(4.7,5.2,u)),l.nod=.12+l.turn*.4,l.eyes=C(3.1,3.5,u)*(1-C(4.6,4.9,u)),l.at.z>1.2&&(l.seen=0)}let{basin:d,suit:p,tri:m,plain1:h,towel:g,kitten:_}=$;this.prowl.beat.value+=e;let y=s===6&&this.near>0?(i[_]-r[_])/Math.max(.2,(1-this.near)*dr-.45):0,b=0;for(s>=2&&n.forEach((n,l)=>{if(n.wade=s>=6,this.solo&&l!==_)return void(n.seen=0);s<6&&!this.solo&&(n.seen=1);let u=n.coat.size*c.scale,d=s>=6?this.slant(n,t):1;s===6&&l===_&&(i[l]=ur(J-cr*u/d));let p=i[l]-r[l],m=s===6?Math.min(.9,Math.max(y,l===_?.26:.36)):s===7?.3:l===_?.15:.32;if(o[l]=a(o[l],v(p*3.2,0,m),7,e),r[l]+=o[l]*e,this.path(r[l],n,l),n.pace=o[l]/u,n.stance=o[l]<.02?l%3==1||n.stance===`sit`?`sit`:`stand`:`walk`,s<6)return;let h=(J-n.at.x)*d/u;h<ar&&!this.gone.has(l)&&(this.gone.add(l),this.through?.(n.at.z,n.at.y+.26*u,n.coat.size)),h<or&&!this.past.has(l)&&(this.past.add(l),this.through?.(n.at.z,n.at.y+.2*u,n.coat.size*.45)),h<sr&&(n.seen=0);let g=C(ar+.02,ar-.05,h)*C(sr,sr+.06,h);if(g>0&&b<this.touch.length){let[e,t]=[C(.06,.13,h),C(or+.05,or-.02,h)];this.touch[b++].set(n.at.z,n.at.y+(.2*n.coat.leg+.07*e+.09*t)*u,g,f(.06*n.coat.fat,.014,t)*u)}});b<this.touch.length;)this.touch[b++].z=0;if(!this.solo&&s>=2&&s<=4&&(n[d].nod=s===2?C(1.4,2,u):.85),s===3&&o[p]<.05&&(n[p].stance=`lick`,u>2.6&&(n[g].stance=`flop`)),this.solo||s!==4&&s!==5||this.pot(s===5?9:u,e),s===5)for(let[e,t]of n.entries()){let n=u-e*.07;t.turn=C(0,.28,n),t.eyes=C(.35,.8,n),e===m&&this.taken||(t.stance=e%3==1?`sit`:`stand`)}s>=6&&this.taken&&this.carry(n[h],n[m]),c.mesh.visible=s>0,c.mesh.visible&&c.update(e,t)}slant(e,t){let[n,r]=[t.position.x-e.at.x,t.position.z-e.at.z],i=(e.way.x*n+e.way.z*r)/Math.max(1e-4,Math.hypot(n,r));return Math.sqrt(Math.max(.2,1-i*i))}pot(e,t){let{cats:n,s:r,v:i}=this,{tri:o,plain1:s,towel:c}=$,l=n[o];if(this.state===4&&!this.taken&&e>9&&(this.taken=e),!this.taken){let t=i[o]<.05&&e>.2;t&&(l.stance=e<1.3?`push`:`sit`),l.nod=t&&e>1.3?.9:0,n[c].stance=`flop`;return}let u=n[s],d=this.state===5?9:e-this.taken,f=r[o]-.155*(u.coat.size+l.coat.size)*.5;d<.7?(r[s]=a(r[s],f,6,t),this.goal[s]=r[s],u.stance=`walk`,u.pace=.7,l.stance=`sit`,u.nod=C(.35,.65,d)):(u.nod=0,u.carry=1,this.carry(u,l,C(.7,1,d)))}carry(e,t,n=1){let r=t.coat.size*this.prowl.scale;t.stance=`hang`,ei.copy(e.mouth).addScaledVector(e.way,-.052*r),ei.y-=.235*r,n>=1?t.at.copy(ei):t.at.lerp(ei,n),t.way.copy(e.way),t.seen=e.seen}},ni=[{coat:sn,size:.42},{coat:Z.suit,size:.33},{coat:Z.basin,size:.36},{coat:Z.kitten,size:.26}],ri=ni.length,[ii,ai,oi]=[.13,-.138,.17],si=.4,[ci,li]=[new g(-1,0,0),new g(0,1,0)],ui=new g,di=class{mesh;who=0;k=0;stare=0;sniff=0;shade=0;cats=ni.map(({coat:e},t)=>new nn(e,31+t*9));data=new Float32Array(324*ri);map;u={tParts:{value:null},uAt:{value:new g},uWay:{value:new g},uUp:{value:new g},uSize:{value:1},uWho:{value:0},uHeld:{value:new F(0,0,0,0)},uBell:{value:new F(0,0,0,0)}};was=0;lights;constructor(e){this.lights=e;let t=this.map=M(new y(this.data,81,ri,o,D));t.minFilter=t.magFilter=u,this.u.tParts.value=t,this.mesh=new i(new m(2,2),new T({depthWrite:!1,colorWrite:!1,vertexShader:`void main(){ gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`void main(){ gl_FragColor = vec4(0.); }`})),this.mesh.customDepthMaterial=new T({side:2,uniforms:this.u,vertexShader:`${rn} uniform vec3 uAt, uWay, uUp; uniform float uSize, uWho;
        void main(){ vRow = int(uWho + .5); vP = vec2(position.x*.54 - .02, position.y*.3 + .2); gl_Position = projectionMatrix*viewMatrix*vec4(uAt + (uWay*vP.x + uUp*vP.y)*uSize, 1.); }`,fragmentShader:`${rn} uniform vec4 uHeld, uBell; uniform float uSize;
        void main(){
          vec2 g; vec3 tone; float d = body(g, tone);
          if(uHeld.z > 0.){ vec2 q = abs(vP - uHeld.xy) - uHeld.zw; d = min(d, length(max(q, 0.)) + min(max(q.x, q.y), 0.)); }
          if(uBell.z > 0.) d = min(d, length(vP - uBell.xy) - uBell.z);
          // 燈不是一個點，影子的邊要有一點糊：靠近邊的地方一點有、一點沒有
          vec3 h = fract(vec3(gl_FragCoord.xyx)*.1031); h += dot(h, h.yzx + 33.33);
          if(d + (fract((h.x + h.y)*h.z) - .5)*.0055/uSize > 0.) discard; gl_FragColor = vec4(1.);
        }`}),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.visible=!1}clear(){this.k=this.stare=this.sniff=0,this.who=0}update(e){let{u:t,lights:n,who:r,k:i}=this,o=i>0&&i<1&&r<ri;if(this.mesh.visible=o,!o){this.shade=a(this.shade,0,6,e),this.was=i;return}let s=this.cats[r],{size:c}=ni[r],[l,u]=[oi+.36*c,-oi-.56*c],d=f(l,u,i);ui.set(d,ai,ii).addScaledVector(n.dir,si);let p=e>0?Math.max(0,(i-this.was)*(l-u)/e):0;this.was=i,s.way.set(1,0,0),s.pace=p/c,s.stance=p>.02?`walk`:`stand`,s.stoop=1-this.stare*.75,s.turn=this.stare,s.nod=this.sniff*(.86+.14*Math.sin(this.time*17))*(1-this.stare),s.carry=+(r===3),s.pose(e,this.data,r,1),this.time+=e,this.map.needsUpdate=!0,t.uAt.value.copy(ui),t.uWay.value.copy(ci),t.uUp.value.copy(li),t.uSize.value=c,t.uWho.value=r;let m=s.coat.size;r===3?t.uHeld.value.set(s.mouth.x/m+.075,s.mouth.y/m-.028,.088,.034):t.uHeld.value.z=0,r===0?t.uBell.value.set(s.throat.x/m+Math.sin(this.time*7)*.012,s.throat.y/m-.05,.017,0):t.uBell.value.z=0,this.shade=a(this.shade,C(.25,.07,Math.abs(d+c*.1))*v(c*2.3),9,e)}time=0};export{r as A,it as C,t as D,N as E,n as O,ot as S,et as T,en as _,ln as a,le as b,U as c,X as d,H as f,at as g,dt as h,ti as i,ie as k,W as l,ce as m,ri as n,un as o,G as p,dn as r,K as s,di as t,q as u,ct as v,tt as w,rt as x,st as y};