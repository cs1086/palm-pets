import{Ar as r,Cn as _,Cr as rn,Pa as e,Pr as i,Si as a,Sr as o,Ur as s,Vr as c,Xn as l,Zn as u,bi as d,do as f,ho as p,pi as m,po as h,ri as g,rr as t,ui as v,xi as y,yr as b}from"./index-CVPa8v1w.js";import{a as x}from"./duel-Bg6scU5d.js";import{t as S}from"./sim-CKqUGHdp.js";import{A,G as ee,I as te,J,K,L,M,P as O,R as ne,U as re,W as ie,a as k,d as C,i as j,m as ae,o as D,r as N,t as P,w as oe,y as se}from"./arts-FhQL5D80.js";import{n as ce,r as F,t as le}from"./room-BjNTMR-E.js";var I=new t(`#ffb06a`),ue=new t(`#dbe7ff`),de=new t(`#e9e5de`),E=new t(`#6d655f`),et=[.05,.057,.066],tt=[.017,.022,.028],nt=[0,2,6],rt=[.027,.032,.039],[it,at,ot,R]=[1.17,1.34,1.85,2.13],st=1.2,z=Math.atan2(-.72,.34),ct=Math.PI*2,[B,V,H]=[new y,new y,new y],U=[new a(0,0,0,0),new a(0,0,0,0)],W=_.split(`vec3 gritBump`)[0],lt=e({py:-.5,pz:-.1,p0:-.36,p1:.2,p2:.12,p3:-.02,p4:.02,short:.1,handDown:0,hx:1,hy:.4,hz:2,curl:.8,hp:.6,fz:1,spread:.42,tail:-.9,earBack:.35,lid:.12,breathRate:1.6,breath:1.7}),ut={...x.leap,earBack:.7,jaw:0,curl:0,tail:.4},dt={...x.leap,earBack:1,curl:.85,jaw:.1,tail:.5},G={transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},T=Math.tan(34*Math.PI/180),q=1.1,w=class{group;u={tWay:{value:null},uLit:{value:new a(1,0,1,0)},uLook:{value:new a(0,0,0,0)},uDrag:{value:new y(0,1,0)},uPixel:{value:1}};constructor(e,t,n){this.group=e.add(new b),this.u.tWay.value=t;let i=new r(e.keep(new v(q,40,24)),e.keep(new g({side:1,toneMapped:!1,uniforms:this.u,vertexShader:`varying vec3 vD, vW; void main(){ vD = position; vW = mat3(modelMatrix)*position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform sampler2D tWay; uniform vec4 uLit, uLook; uniform vec3 uDrag; varying vec3 vD, vW;
        ${W}
        /** 廟頂：屋脊中間平、兩端往上翹成燕尾，垂脊滑下來，簷角再翹一下 */
        float roof(float a, float at, float wide, float high){
          float x = abs(a - at)/wide;
          if(x > 1.) return 0.;
          // 屋脊上站著剪黏的龍和中間的寶珠
          if(x < .54) return high*(.8 + .2*pow(x/.54, 2.8) + .11*smoothstep(.05, .02, x) + .07*grit(vec3(x*44., at*9., 1.))*smoothstep(.44, .3, x)*smoothstep(.04, .1, x));
          float q = (x - .54)/.46;
          return high*(.76 - .44*pow(q, .62) + .1*pow(q, 7.));
        }
        float skyline(float a){
          float h = .045 + .05*grit(vec3(a*4.2 + 9., 1.5, 1.)) + .018*grit(vec3(a*31., 2.5, 1.)) + .008*grit(vec3(a*97., 3.5, 1.));
          h = max(h, roof(a, .25, .2, .135));
          h = max(h, roof(a, -.52, .17, .115));
          return max(h, roof(a, 1.02, .24, .13));
        }
        float puffs(vec2 p){ return grit(vec3(p, 1.5))*.56 + grit(vec3(p*2.3, 4.5))*.28 + grit(vec3(p*5.3, 8.5))*.16; }
        void main(){
          vec3 d = normalize(vD), o = normalize(vW);
          vec2 p = vec2(-d.x, d.y)/max(1. + d.z, .05)/${T.toFixed(5)};
          float high = o.y;
          vec3 way;
          if(uDrag.z > .5){ way = vec3(0.); for(int i = 0; i < 6; i++) way += texture2D(tWay, (p + uDrag.xy*uDrag.z*.011*(float(i) - 2.5))*.5 + .5).rgb/6.; }
          else way = texture2D(tWay, p*.5 + .5).rgb;
          // 天頂是很深的藍，越靠近地面越被燈火照成暖的
          vec3 c = mix(vec3(.011, .017, .036), vec3(.0022, .0048, .0145), smoothstep(0., .75, high));
          c += pow(way, vec3(2.75))*vec3(.8, .94, 1.24)*mix(.1, .3, smoothstep(.1, .55, high))*smoothstep(1., .8, length(p));
          c *= uLit.x;
          float a = atan(o.x, o.z) - uLook.x; a = atan(sin(a), cos(a));
          float rise = asin(clamp(high, -1., 1.));
          if(uLit.w < .5){
            float haze = grit(vec3(o.xz*3.2/max(high + .16, .1), 2.))*.6 + grit(vec3(o.xz*8./max(high + .16, .1), 5.))*.4;
            c += (vec3(.3, .11, .036)*exp(-max(high, 0.)*11.) + vec3(.05, .026, .026)*exp(-max(high, 0.)*4.)*smoothstep(.3, .75, haze))*uLit.z;
            float edge = rise - skyline(a);
            // 剪影裡面零零星星的燈火
            vec2 g = vec2(a, rise)*74., cell = floor(g);
            float home = step(.9, gritHash(vec3(cell, 3.)))*smoothstep(.34, .08, length(fract(g) - .5))*step(edge, -.012);
            c = mix(vec3(.0036, .0036, .0055) + vec3(1., .5, .17)*home*.75*uLit.z, c, smoothstep(-.0008, .0016, edge));
          } else {
            // 雲頂：地平線那邊是一團一團的雲頭，越近越快往後退
            float top = .01 + .06*puffs(vec2(a*6., 2.)), down = top - rise, far = max(down, 0.) + .07;
            // 往外散開的投影：一團雲在畫面上永遠是圓的，越近越大
            vec2 q = vec2(a/far*1.15, log(far)*2.4 - uLit.y*3.4);
            float n = puffs(q), lit = clamp(.4 + 2.5*(n - puffs(q + vec2(-.24, .34))), 0., 1.);
            vec3 cloud = mix(vec3(.006, .01, .024), vec3(.13, .165, .27), lit*smoothstep(.22, .7, n));
            // 牠燒起來的光照在雲上
            vec2 near = vec2(a - uLook.y, (rise + uLook.z)*1.5);
            cloud += vec3(1., .46, .16)*uLook.w*exp(-dot(near, near)*5.)*(.25 + lit)*smoothstep(.15, .7, n);
            c = mix(c, mix(vec3(.034, .044, .076), cloud, smoothstep(0., .1, down)), smoothstep(-.008, .008, down));
          }
          gl_FragColor = vec4(c, 1.);
        }`})));i.frustumCulled=!1;let a=Math.min(n.length/8,e.low?1100:3200),[o,c]=[new Float32Array(a*3),new Float32Array(a*4)],d=new DataView(n.buffer,n.byteOffset);for(let e=0;e<a;e++){let[t,r]=[0,2].map(t=>(d.getUint16(e*8+t,!0)/65535*2.1-1.05)*T),i=1.08/(1+t*t+r*r);o.set([-2*t*i,2*r*i,(1-t*t-r*r)*i],e*3),c.set([n[e*8+5]/255,n[e*8+6]/255,n[e*8+7]/255,2**(-n[e*8+4]/20)],e*4)}let f=e.keep(new u);f.setAttribute(`position`,new l(o,3)),f.setAttribute(`aStar`,new l(c,4));let p=new s(f,e.keep(new g({...G,uniforms:this.u,vertexShader:`
        attribute vec4 aStar; uniform vec4 uLit; uniform vec3 uDrag; uniform float uPixel; varying vec3 vLit; varying float vLong;
        void main(){
          vec3 o = normalize(mat3(modelMatrix)*position);
          gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.);
          float r = .62 + 2.3*pow(aStar.a, .46), seed = fract(position.x*917.7 + position.y*373.3);
          // 靠近地面的空氣晃得厲害，星星眨得比較明顯
          float blink = 1. + mix(.5, .16, smoothstep(.1, .7, o.y))*sin(uLit.y*(6. + 9.*seed) + seed*40.)*sin(uLit.y*(3.1 + 5.*seed));
          vLit = mix(vec3(1.), aStar.rgb, .75)*(.13 + 5.2*pow(aStar.a, .62))*blink*uLit.x*mix(smoothstep(.17, .26, o.y), smoothstep(.06, .12, o.y), uLit.w);
          vLong = 1. + uDrag.z;
          gl_PointSize = 2.*r*uPixel*vLong;
          vLit /= mix(1., vLong, .55);
        }`,fragmentShader:`
        uniform vec3 uDrag; varying vec3 vLit; varying float vLong;
        void main(){
          vec2 p = gl_PointCoord*2. - 1.; p.y = -p.y;
          float along = dot(p, uDrag.xy), across = dot(p, vec2(-uDrag.y, uDrag.x))*vLong;
          float k = exp(-(along*along + across*across)*3.4) - .034;
          if(k <= 0.) discard;
          gl_FragColor = vec4(vLit*k, 1.);
        }`})));p.frustumCulled=!1,p.renderOrder=4,this.group.add(i,p)}show(e,t,n,r,i,a){let{group:o,u:s}=this;o.visible=!0,o.position.copy(e.camera.position),o.rotation.set(-r,n,0,`YXZ`),s.uLook.value.set(n,0,0,0),s.uLit.value.set(i,t,a,0),s.uDrag.value.set(0,1,0),s.uPixel.value=e.stage.inner.y/e.stage.height||1,e.alone(1)}rush(e,t,n,r,i){this.u.uLit.value.w=1,this.u.uDrag.value.set(t[0],t[1],e),this.u.uLook.value.set(this.u.uLook.value.x,n,r,i)}},Y=8,en=class{mesh;head=Array.from({length:Y},()=>new a(0,0,0,0));tail=Array.from({length:Y},()=>new a(0,0,0,0));kind=Array.from({length:Y},()=>new a(0,0,0,0));time={value:0};constructor(e){let t=e.keep(new rn),n=new Float32Array(174),i=[];for(let e=0;e<=28;e++){let t=(e/28)**1.7;n.set([-1,t,0,1,t,0],e*6),e<28&&i.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2)}t.setAttribute(`position`,new l(n,3)),t.setAttribute(`aId`,new o(Float32Array.from({length:Y},(e,t)=>t),1)),t.setIndex(i),t.instanceCount=Y,this.mesh=e.add(new r(t,e.keep(new g({...G,side:2,uniforms:{uHead:{value:this.head},uTail:{value:this.tail},uKind:{value:this.kind},uTime:this.time},vertexShader:`
        attribute float aId; uniform vec4 uHead[${Y}], uTail[${Y}], uKind[${Y}];
        varying vec4 vP, vKind; varying vec2 vPower;
        void main(){
          int i = int(aId + .5);
          vec4 h = uHead[i], t = uTail[i]; vKind = uKind[i];
          float len = max(length(t.xyz), 1e-5), ahead = h.w*1.6;
          vec3 way = t.xyz/len, at = h.xyz + way*mix(-ahead, len, position.y);
          vec3 side = cross(way, cameraPosition - at);
          side = side/max(length(side), 1e-5);
          // x 橫的（1 是頭的半徑）、y 從頭往後幾個半徑、z 走到尾巴幾成
          vP = vec4(position.x*2.4, mix(-1.6, len/h.w, position.y), position.y, len/h.w);
          at += side*position.x*2.4*h.w;
          // 碰到地面的地方慢慢淡掉，不會切出一條線
          vPower = vec2(t.w, at.y/max(h.w*1.2, .012));
          // 火苗整片往鏡頭挪一點：根部那一圈光才不會被身體切出一條線
          vec4 p = viewMatrix*vec4(at, 1.);
          p.xyz *= 1. - vKind.x*min(.5, h.w*2.6/max(length(p.xyz), 1e-4));
          gl_Position = t.w > .001 ? projectionMatrix*p : vec4(2., 2., 2., 1.);
        }`,fragmentShader:`
        uniform float uTime; varying vec4 vP, vKind; varying vec2 vPower;
        ${W}
        void main(){
          // vKind：x 是火苗的程度（0 流星、1 火苗）、y 亂數、z 顏色偏冷幾成
          float s = clamp(vP.z, 0., 1.), y = vP.y, flame = vKind.x;
          float x = vP.x + flame*(grit(vec3(y*.9 - uTime*9., vKind.y, 1.)) - .5)*2.2*smoothstep(0., 1., s);
          float wide = mix(mix(1., .2, pow(s, .55)), mix(.95, .04, s)*(.75 + .5*smoothstep(0., .3, s)), flame);
          float front = y < 0. ? y*y*mix(1.1, .8, flame) : 0.;
          float q = x*x/(wide*wide) + front;
          // 往後流的一絲一絲
          float wisp = grit(vec3(x*2.6/wide + vKind.y*7., y*mix(.32, .9, flame) - uTime*mix(16., 11., flame), vKind.y*3.));
          float body = exp(-q*2.6)*mix(1., smoothstep(.12, .75, wisp)*1.5, smoothstep(.04, .5, s)*.8);
          float halo = exp(-q*.62)*.12;
          float fade = pow(1. - s, mix(1.5, .9, flame))*smoothstep(1.7, .8, abs(vP.x)/1.4)*smoothstep(-1.6, -.5, y);
          vec3 hot = mix(vec3(1., .95, .86), vec3(1., .6, .22), smoothstep(0., .1 + .1*flame, s));
          hot = mix(hot, vec3(.95, .27, .06), smoothstep(.1, .5, s));
          hot = mix(hot, vec3(.4, .1, .12), smoothstep(.45, 1., s));
          hot = mix(hot, mix(vec3(.9, .97, 1.), vec3(.35, .6, .95), smoothstep(0., .6, s)), vKind.z);
          float gain = mix(1. + 5.*exp(-max(y, 0.)*.34), 1.6, flame);
          vec3 c = hot*(body*gain + halo*(1. + 1.6*exp(-max(y, 0.)*.2)))*fade*vPower.x*smoothstep(0., 1., vPower.y);
          gl_FragColor = vec4(c, 1.);
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}put(e,t,n,r,i,a=0,o=0){this.head[e].set(t.x,t.y,t.z,r),this.tail[e].set(n.x,n.y,n.z,i),this.kind[e].set(a,e*.618%1,o,0),this.mesh.visible=!0}tick(e){this.time.value=e;for(let e of this.tail)e.w=0;this.mesh.visible=!1}},tn=class{mesh;tint={value:new a(0,0,0,0)};ray={value:new d(1,1)};constructor(e){this.mesh=e.add(new r(e.keep(new c(2,2)),e.keep(new g({...G,uniforms:{uTint:this.tint,uRay:this.ray},vertexShader:`uniform vec4 uTint; varying vec2 vP; void main(){ vP = position.xy; vec4 at = viewMatrix*vec4(modelMatrix[3].xyz, 1.); at.xy += position.xy*uTint.w; at.xyz *= .97; gl_Position = projectionMatrix*at; }`,fragmentShader:`
        uniform vec4 uTint; uniform vec2 uRay; varying vec2 vP;
        float beam(vec2 p, float thin, float reach){ return exp(-abs(p.y)*thin/(1. - .6*min(abs(p.x), 1.)))*exp(-abs(p.x)*reach); }
        void main(){
          float r = length(vP); if(r > 1.) discard;
          vec2 q = vec2(vP.x + vP.y, vP.y - vP.x)*.7071;
          float rays = beam(vP, 70., 3.)*1.2 + beam(vP.yx, 70., 3.) + (beam(q, 90., 8.) + beam(q.yx, 90., 8.))*.4;
          float a = exp(-r*r*300.)*3.2 + (exp(-r*9.)*.4 + exp(-r*3.4)*.05)*uRay.y + rays*uRay.x;
          gl_FragColor = vec4(uTint.rgb*a*smoothstep(1., .6, r), 1.);
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=13}put(e,t,n,r,i,a=1){this.mesh.visible=n>.01,this.mesh.position.set(e.x,e.y,e.z),this.tint.value.set(t.r*n,t.g*n,t.b*n,r),this.ray.value.set(i,a)}hide(){this.mesh.visible=!1}},X=46,nn=class{mesh;u={uTip:{value:new a(0,0,0,1)},uAxis:{value:new y(0,1,0)},uTime:{value:0},uHeat:{value:0}};constructor(e){let t=e.keep(new rn),n=[],i=[];for(let e=0;e<=14;e++)n.push(-1,e/14,0,1,e/14,0),e<14&&i.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);let a=p(5);t.setAttribute(`position`,new l(new Float32Array(n),3)),t.setAttribute(`aSeed`,new o(Float32Array.from({length:184},(e,t)=>t%4?a.next():(t/4+a.next())/X),4)),t.setIndex(i),t.instanceCount=e.low?24:X,this.mesh=e.add(new r(t,e.keep(new g({...G,side:2,uniforms:this.u,vertexShader:`
        attribute vec4 aSeed; uniform vec4 uTip; uniform vec3 uAxis; uniform float uTime; varying vec4 vP; varying float vFade;
        ${W}
        vec3 flow(float z, vec3 a, vec3 b, out vec3 away){
          // 繞著身體的位置會慢慢飄，外圍的半徑先撐開再收，火舌一條長一條短
          float turn = aSeed.x*6.2832 + 1.1*(grit(vec3(aSeed.x*30., z*7. - uTime*3., 1.5)) - .5) + z*2.2*(aSeed.y - .5);
          float wave = grit(vec3(aSeed.x*47., z*17. - uTime*11., 4.5)) - .5;
          away = cos(turn)*a + sin(turn)*b;
          return away*(.034*pow(1. - exp(-z*42.), .6)*(.92 + .3*aSeed.w) + wave*.02*smoothstep(0., .12, z) - .05*z*(.2 + aSeed.w));
        }
        void main(){
          vec3 a = normalize(cross(uAxis, abs(uAxis.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), b = cross(uAxis, a);
          float s = position.y, z = .03 + aSeed.y*.055 + s*(.05 + .17*aSeed.z), big = uTip.w;
          vec3 away, skip;
          vec3 at = uTip.xyz + big*(uAxis*z + flow(z, a, b, away)), next = uTip.xyz + big*(uAxis*(z + .004) + flow(z + .004, a, b, skip));
          vec3 look = normalize(cameraPosition - at), side = normalize(cross(next - at, look));
          at += side*position.x*big*(.0012 + .0044*aSeed.w)*pow(sin(3.1416*min(s*1.12 + .06, 1.)), .7);
          vP = vec4(position.x, s, z, aSeed.x*31. + aSeed.z*7.);
          vFade = smoothstep(.72, .2, dot(away, look))*(.45 + .75*aSeed.z);
          gl_Position = projectionMatrix*viewMatrix*vec4(at, 1.);
        }`,fragmentShader:`
        uniform float uTime, uHeat; varying vec4 vP; varying float vFade;
        ${W}
        void main(){
          float s = clamp(vP.y, 0., 1.), wisp = grit(vec3(vP.x*1.1 + vP.w, vP.z*38. - uTime*24., vP.w));
          float k = (exp(-vP.x*vP.x*5.) - .007)*smoothstep(.12, .7, wisp)*smoothstep(0., .3, s)*pow(1. - s, .8);
          vec3 c = mix(vec3(1., .7, .34), vec3(1., .36, .07), smoothstep(.03, .1, vP.z));
          c = mix(c, vec3(.85, .13, .07), smoothstep(.09, .22, vP.z));
          gl_FragColor = vec4(c*k*vFade*uHeat*mix(2.6, 1.5, smoothstep(.03, .14, vP.z)), 1.);
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=11}put(e,t,n,r,i){this.mesh.visible=!0,this.u.uTip.value.set(e.x,e.y,e.z,n),this.u.uAxis.value.set(t.x,t.y,t.z),this.u.uTime.value=i,this.u.uHeat.value=r}};async function n(e){e.voice(`meteor-launch`,.49,()=>{let e=C(e=>46+90*Math.exp(-e/.04)),t=C(e=>260+1500*Math.min(1,e/.42)**1.6),[n,r]=[j(600),j(4200)];return k(.8,i=>e(i)*N(i,.002,.11)+n(D())*N(i,.001,.07)*2.4+(t(i)*.16+r(D())*.55)*N(i,.05,.16))}),e.voice(`meteor-ting`,.31,()=>P(2350,1.3,[[1,1,1],[2.01,.42,.7],[3.02,.3,.45],[4.18,.16,.3]])),e.voice(`meteor-plunge`,.46,()=>{let e=C(e=>1750-1150*Math.min(1,e/.98)**1.3),[t,n,r]=[j(900),j(3600),j(240)];return k(1,(i,a)=>{let o=D(),s=.72+.28*Math.sin(ct*34*i);return(e(i)*.12*(1-a*.5)+(t(o)*1.5+n(o)*.5)*s*a**1.5+r(D())*3.6*a**2.4)*Math.min(1,(1-a)*60)})}),e.voice(`meteor-strike`,.51,()=>{let e=C(e=>30+84*Math.exp(-e/.045)),[t,n,r]=[j(330),j(5200),j(1300)];return k(1.6,(i,a)=>{let o=D(),s=Math.sin(Math.PI*Math.min(1,i/.75))**1.5;return e(i)*N(i,.001,.24)*1.2+o*N(i,4e-4,.012)*.8+t(o)*N(i,.002,.13)*3.2+(n(o)-r(o))*(.5*s+.12*(1-a)**2)})}),e.voice(`meteor-tsss`,.35,()=>{let[e,t]=[j(9e3),j(2600)];return k(.6,(n,r)=>{let i=D();return(e(i)-t(i))*(N(n,.004,.1)+.5*Math.sin(Math.PI*Math.min(1,r*1.6))*(.7+.3*Math.sin(n*210)))})}),e.voice(`meteor-phoo`,.31,()=>{let[e,t]=[j(2100),j(420)];return k(.3,(n,r)=>{let i=D();return(e(i)-t(i))*Math.sin(Math.PI*r)**.8})});let t=`./assets/duel/arts/art-meteor/`,[n,o]=await Promise.all([new m().loadAsync(`${t}sky.webp`),fetch(`${t}stars.bin`).then(e=>e.arrayBuffer())]);e.keep(n);let s=new w(e,n,new Uint8Array(o)),c=new en(e),g=new nn(e),v=new F,b=new tn(e),G={uRim:{value:new a(.05,0,.02,0)},uWave:{value:new a(0,0,.03,0)},uSide:{value:new d(0,1)}},T=function(e,t){let[n,a]=e.low?[40,84]:[104,168],o=[],s=[];for(let e=0;e<=n;e++)for(let t=0;t<=a;t++){let r=.56*(e/n)**1.2,i=t/a*ct;if(o.push(Math.sin(i)*r,0,Math.cos(i)*r),e<n&&t<a){let[n,r]=[e*(a+1)+t,(e+1)*(a+1)+t];s.push(n,r,r+1,n,r+1,n+1)}}let c=e.keep(new u);c.setAttribute(`position`,new l(new Float32Array(o),3)),c.setAttribute(`normal`,new l(Float32Array.from(o,(e,t)=>+(t%3==1)),3)),c.setIndex(s);let d=e.keep(new i({roughness:.95,envMapIntensity:.9}));d.onBeforeCompile=n=>{Object.assign(n.uniforms,t,{uPet:{value:e.arena.spheres}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
      uniform vec4 uRim, uWave; uniform vec2 uSide; varying vec3 vDune; varying vec3 vOwn;
      ${W}
      float duneAt(vec2 p, vec2 c){
        vec2 d = p - c; float r = max(length(d), 1e-4); vec2 n = d/r;
        float a = grit(vec3(n*2.2, 4.5)), lobe = grit(vec3(n*8.5, 7.5)), b = grit(vec3(p*150., 2.5)), k = grit(vec3(p*430., 6.5));
        // 坑緣：裡面陡、外面緩，一塊一塊不整齊
        float x = (r - uRim.x*(.92 + .16*a))/uRim.z;
        float h = uRim.y*exp(-x*x*(x < 0. ? 3.4 : .55))*(.66 + .4*lobe + .3*b + .12*k);
        // 浪的前面陡、後面緩
        float y = (r - uWave.x*(.94 + .12*a))/uWave.z;
        h += uWave.y*(y > 0. ? exp(-y*y*3.2) : exp(-y*y*.6))*(.62 + .4*lobe + .24*b + .1*k)*mix(1., .3, smoothstep(0., .85, dot(n, uSide)));
        return h*smoothstep(${S.toFixed(3)}, ${(S-.018).toFixed(3)}, length(p));
      }`).replace(`#include <beginnormal_vertex>`,`
        vec2 mid = modelMatrix[3].xz, here = mid + position.xz; float e = .0032;
        float h0 = duneAt(here, mid);
        vec3 objectNormal = normalize(vec3(h0 - duneAt(here + vec2(e, 0.), mid), e, h0 - duneAt(here + vec2(0., e), mid)));`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(position.x, h0, position.z); vOwn = vec3(position.xz, h0); vDune = vec3(here.x, h0, here.y);`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform vec4 uRim, uWave; uniform vec4 uPet[6]; varying vec3 vDune; varying vec3 vOwn;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${_}`).replace(`#include <color_fragment>`,`
        vec3 q = vDune;
        float big = grit(q*95.), mid = grit(q*310. + 5.), fine = grit(q*1250. + 2.), grain = grit(q*2600. + 8.);
        if(vOwn.z < .0005 + .0016*mid) discard;
        vec3 sand = mix(vec3(.26, .21, .155), vec3(.7, .6, .47), smoothstep(.1, .85, grain*.6 + fine*.4));
        sand = mix(sand, vec3(.76, .71, .63), smoothstep(.78, .86, grain));
        sand = mix(sand, vec3(.16, .13, .11), smoothstep(.8, .87, grit(q*2100. + 31.))*.7);
        diffuseColor.rgb *= sand*mix(.84, 1.12, big);
        float duneHeight = big*.0009 + mid*.0005 + fine*.0003 + grain*.00012;`).replace(`#include <normal_fragment_maps>`,`normal = gritBump(normal, duneHeight, 1.);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        float shade = 1.;
        for(int i = 0; i < 6; i++){
          vec3 d = uPet[i].xyz - vDune; float l2 = max(dot(d, d), 1e-5), r = uPet[i].w*1.1;
          shade *= 1. - clamp(d.y/sqrt(l2)*.65 + .35, 0., 1.)*min(1., r*r/l2)*.8;
        }
        reflectedLight.indirectDiffuse *= .15 + .85*shade;`).replace(`#include <emissivemap_fragment>`,`
        float inner = 1. - smoothstep(.7, 1.05, length(vOwn.xy)/max(uRim.x, .001));
        totalEmissiveRadiance += vec3(1., .3, .06)*uRim.w*inner*smoothstep(.4, .8, mid*.6 + fine*.4)*1.6;`)},d.customProgramCacheKey=()=>`duel-dune`;let f=e.add(new r(c,d));return f.frustumCulled=!1,f.receiveShadow=!0,f}(e,G),q=p(23),Y=Array.from({length:6},(e,t)=>({x:q.range(-.42,.42),high:q.range(.55,1.05),late:.02+.055*t+q.range(0,.03),long:q.range(.16,.3),size:q.range(.16,.3)}));function X(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}function rn(e,t,n,r){let i=r=>{let i=e*Math.sin(r)+t*Math.cos(r);return Math.min(n,Math.sqrt(Math.max(0,i*i+(S-.02)**2-e*e-t*t))-i)};return r.reduce((e,t)=>i(t)>i(e)+.015?t:e)}let an=(t,n,r,i,a,o,s,c,l,u,d,f=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:d*(.75+Math.random()*.5),size:s,grow:f,color:c,power:l,opacity:u,drag:2.4,spin:.8-Math.random()*1.6}),on=(e,t=!1)=>{e.ends(U,0);let{x:n,y:r,z:i,w:a}=U[1],[o,s]=t?[0,.86]:O(e)?[.88,.52]:[.7,.58];return{x:n-Math.sin(e.shown.yaw)*a*o,y:r+a*s,z:i-Math.cos(e.shown.yaw)*a*o}},Z=0;function sn(t,n,r,i=!1){for(Z+=t.dt*34*r*(.4+.6*e.rich);Z>1;Z--){let e=on(n,i);an(e.x+(Math.random()-.5)*.006,e.y+.016*n.size,e.z+(Math.random()-.5)*.006,(Math.random()-.5)*.03,.17+Math.random()*.1,(Math.random()-.5)*.03,.004*n.size,E,.24,.55,.75,3.6)}}function cn(e){let{me:t,t:n,view:r}=e,i=z+Math.PI,[a,o]=[Math.sin(i),Math.cos(i)],s=i+.6*r,c=Math.sin(n*71)*.0011+Math.sin(n*47)*8e-4;t.x=c,t.z=0,t.lift=st+c,t.yaw=s,t.pitch=.5599999999999999,t.roll=(-.1+.02*Math.sin(n*39))*r,t.pose=dt,t.tempo=40,t.blown=1;let l=[1.4,.3,5.4],u=[1.3,.2,-.4];return r>0?t.hands(1,l,u):t.hands(1,u,l),t.legs(1,[.5,.1+.1*Math.sin(n*60),-2.6],[.6,.3+.1*Math.sin(n*53),-2]),t.anim.signal.cheeks=.55+.45*Math.sin(n*74),t.anim.talk=.36+.3*Math.sin(n*91),t.anim.nuzzle.z=.05*Math.sin(n*66),t.wink=[.3+.14*Math.sin(n*58),.36+.14*Math.sin(n*63)],t.gaze.set(a*.25,st+.027*t.size,o*.25),t.gazeWeight=2.86,[Math.sin(s)*Math.cos(.72),-Math.sin(.72),Math.cos(s)*Math.cos(.72)]}return{linger:1.7,play(t){v.back();let{me:n,you:r,t:i,dir:a,view:o,level:l,tall:u}=t,d=l-1,p=t.land[1],m=t.out===`dodge`,_=ee([0,1],[it+.022,.26],[it+.095,1.7],[at,1],[p+.045,.06],[p+.12,.42],[p+.32,1])(t),S=se(t,e,{tint:ue,glow:.005,dark:.74,ownOmen:!0,el:-.02});c.tick(_),s.group.visible=g.mesh.visible=T.visible=!1,b.hide();let[k,C]=t.from[t.i],[j,D]=[Math.sin(a),Math.cos(a)],[N,P]=t.to[t.i],[F,E]=[n.grow,r.grow];if(i<it&&(n.pose=J(i,.28,.42)>.5?x.coil:oe.stand,n.tempo=3,n.gaze.set(n.shown.x+j*.06,.6,n.shown.z+D*.06),n.anim.nuzzle.x=-.34),S<1){r.gaze.set(r.shown.x-j*.05,.5,r.shown.z-D*.05),r.anim.nuzzle.x=-.2*J(i,.25,.45),i>=.5&&u&&(r.x+=j*.1,r.z+=D*.1,v.hide(r)),i<.5&&e.frame(`omen`,[n],{az:a+o*.85,el:-.02,pad:u?.1:.32,up:u?-.1:-.04,ease:5,deep:.06});return}if(t.once(`pin`,!0,()=>n.aside(0,0,!0)),n.pinned=!0,r.pinned=i<R,i<at){let c=Math.max(0,_-it),l=.23*F,f=F>1?rn(k,C,l,[.95,1.4,.5,2].map(e=>a+o*e)):a+o*.95;c>0&&(n.tempo=9,n.pose=ut,n.lift=2.1*c+16*c*c,n.pitch=-1.3*J(c,0,.03),n.blown=-.8,n.hands(1,[.75,.5,5.2],[.95,.8,4.6]),n.legs(1,[.45,.1,-2.4],[.55,.3,-1.7]),n.gaze.set(k+j*.3,9,C+D*.3)),s.show(e,i,f+Math.PI,.72,J(i,ae,ae+.1),.6),e.dim(.5);let p=Math.min(.62,n.lift),m=F>1?Math.min(l,ce(k,C,f)-.04):l,h={x:k+Math.sin(f)*m,y:.014,z:C+Math.cos(f)*m},g=Math.min(1.28,2*Math.atan(Math.tan(u?.53:.39)*l/m));X(`leap`,h,{x:k,y:.104*F+Math.max(0,p-.07*F)*.8,z:C},g,{ease:26,deep:9,focus:{x:k,y:.05+p,z:C}}),e.lamp(k+Math.sin(f)*.11,.09+p*.7,C+Math.cos(f)*.11,ue,.014),r.x=r.z=0,v.hide(r),r.yaw=z,r.pose=x.rear,r.tempo=8,t.once(`launch`,c>0,()=>{e.sound(`meteor-launch`,1),e.shake(.9),e.jolt(.35+.15*d),e.kick(420,k,C,0,.75,.75);for(let t=0;t<16;t++)e.crown(36,k,C,.012+.0016*t,.3+.11*t+t%3*.1,1.05-.05*t);e.dust(9,k,C,0,.42,.2),e.dent(k,C,.034,1,0,1);for(let t=0;t<16*e.rich+4;t++){let e=t*2.4;an(k+Math.sin(e)*.012,.008+.012*t,C+Math.cos(e)*.012,Math.sin(e)*.22,.3+.1*t,Math.cos(e)*.22,.011,de,.1,.3,.5)}});return}if(i<ot){let n=z+Math.PI,a=u?.5:.34,l=at+.1,p=f((i-l-.05)/(ot-l-.05))**1.5,m=J(p,.35,.6),g=.2*(E-1);r.x=Math.sin(z)*g,r.z=Math.cos(z)*g,r.yaw=z+.12*o,r.pose=x.rear,r.tempo=5,r.pitch=-.1*m,r.blown=.6*m,r.anim.signal.shiver=m,cn(t);let _=.3+.045*(E-1);H.set(Math.sin(n)*_,u?.022:.026,Math.cos(n)*_),B.set(H.x-Math.sin(n)*Math.cos(a),H.y+Math.sin(a),H.z-Math.cos(n)*Math.cos(a)),X(`sky`,H,B,u?1.12:.8,{ease:30,deep:30,focus:B}),s.show(e,i,z,u?.62:.5,h(.75,1,J(i,at,at+.2)),1);let v=(e,t,n,r)=>{let i=z-e;return r.set(H.x+Math.sin(i)*Math.cos(t)*n,H.y+Math.sin(t)*n,H.z+Math.cos(i)*Math.cos(t)*n)},[S,A,ee,te]=u?[.21,.9,-.04,.4+.08*(E-1)]:[.56,.62,-.05,.3+.08*(E-1)],L=h(.98,.55,p),M=v(h(S,ee,p),h(A,te,p),L,V),O=v(S+(S-ee)*.2,A+(A-te)*.2,.98,new y);r.gaze.copy(M),r.anim.nuzzle.x=-.3*(1-p*.6);let ne=K(i,l-.05,l+.03,l+.05,l+.22),re=J(i,l-.05,l+.08);b.put(M,i<l+.12?ue:I,.7*re+1.5*ne+.9*p,L*h(.2,.3,p)*(.6+.6*re),.2*re+1.1*ne+.35*p),p>.002&&c.put(1,M,B.copy(O).sub(M),rt[d]*L*h(.34,1.15,p),1.5*J(i,l+.04,l+.12));for(let[e,t]of Y.entries()){if(e>=nt[d])break;let n=f((i-l-.04-t.late)/.3);if(n<=0||n>=1)continue;let[r,a]=[t.x*(u?.6:1.4)+.2-.34*n,t.high*(u?1:.7)-.36*n],o=v(r,a,1,new y);c.put(2+e,o,v(r+t.long*.9,a+t.long,1,new y).sub(o),rt[d]*t.size,.9*Math.sin(Math.PI*n),0,.5)}e.moonlight(1,z-.95),e.dim(h(.8,.3,p)),e.lamp(r.x+Math.sin(z-.4)*.12*E,h(.2,.14,p)*E,r.z+Math.cos(z-.4)*.12*E,I,(.002+.14*p)*E*E),t.once(`ting`,i>l-.03,()=>e.sound(`meteor-ting`,1)),t.once(`plunge`,i>l+.12,()=>e.sound(`meteor-plunge`,1)),t.once(`gulp`,p>.4,()=>e.sound(`gasp`,.8)),i<l+.12&&e.hush();return}if(i<R){let r=(i-ot)/(R-ot),a=z+Math.PI,[l,f]=[Math.sin(a),Math.cos(a)],[p,m,_]=cn(t),v=.2*h(.2,1,n.size)*(O(n)?1.12:1)*h(1.04,.96,r),y=st+.027*n.size;H.set(l*v,y+.02,f*v),B.set(0,y+(u?.012:.004),0),X(`dive`,H,B,u?.94:.6,{ease:24,deep:9,focus:n.shown.lift>.5?n.anim.headWorld:B,roll:.42*o}),s.show(e,i,z,.62,.95,.4),s.rush(7,[.45*o,.9],.3*o,.3,.5);let x=.092*n.size*(O(n)?1.15:1);V.set(n.shown.x+p*x,y+m*x,_*x),g.put(V,{x:-p,y:-m,z:-_},n.size*(O(n)?1.14:1),1,i),b.put(V,I,.8,.07*n.size,0,1.6);let S=on(n);c.put(1,{x:S.x,y:S.y,z:S.z},{x:-p*.6,y:-m*.6,z:-_*.6},rt[d]*n.size,.7),e.moonlight(1,z+1.2*o),e.dim(.4),e.lamp(p*.1+l*.05,y+m*.1,_*.1+f*.05,I,.012*(.9+.1*Math.sin(i*83))),t.once(`ember${Math.floor(r*9)}`,!0,()=>{for(let t=0;t<7*e.rich+2;t++){let t=Math.random()*ct;e.motes.add({kind:`spark`,x:p*.06+f*Math.sin(t)*.034,y:y+m*.06+Math.cos(t)*.034,z:_*.06-l*Math.sin(t)*.034,vx:-p*1.7,vy:-m*1.7,vz:-_*1.7,life:.14+Math.random()*.12,size:.0011,color:I,power:5,fall:0,drag:0})}});return}let U=Math.atan2(N-t.from[t.j][0],P-t.from[t.j][1]);if(i<p-.018){let a=f((i-R)/(p-.018-R)),o=t.still?h(1,.8,a):h(1.35,.3,a**1.15);t.once(`back`,!0,()=>{r.place(...t.from[t.j],e.arena.ground),r.grow=E}),H.set(N+Math.sin(U)*o*.34,o,P+Math.cos(U)*o*.34),B.set(h(N,t.from[t.j][0],.5),0,h(P,t.from[t.j][1],.5)),X(`down`,H,B,u?1.12:.9,{ease:40,deep:9,focus:B});let s=new y().subVectors(B,H).normalize(),c=new y(-Math.sin(U),0,-Math.cos(U));c.addScaledVector(s,-c.dot(s)).normalize(),V.copy(H).addScaledVector(s,.2).addScaledVector(c,(u?-.05:-.035)-(t.still?.02:0)),n.x=V.x,n.z=V.z,n.lift=V.y-.027*n.size,n.yaw=U+Math.PI,n.pitch=1.05,n.pose=dt,n.tempo=40,n.blown=1,n.hands(1,[.3,-.2,5.4],[1.6,.8,-.6]),n.legs(1,[.8,.1+.1*Math.sin(i*60),-2.4],[.9,.3+.1*Math.sin(i*53),-1.8]),n.gazeWeight=0,r.pose=x.rear,r.tempo=6,r.gaze.copy(n.anim.headWorld),r.anim.talk=.6,g.put(B.copy(V).addScaledVector(s,-.02*n.size),c.copy(s).negate(),n.size*1.05,.9,i),e.dim(h(.62,.1,a)),e.alone(1),e.lamp(V.x+s.x*.22,V.y+s.y*.22,V.z+s.z*.22,I,h(.05,.12,a)),t.once(`eek`,i>R+.05,()=>e.sound(`squeal`,.7));return}let W=_-p,q=p+.34,w=et[d]*h(.8,1,n.size)*(m?.8:1),[en,tn]=le(E,t.from[t.j],N,P),[nn,Z]=le(E,t.to[t.j],N,P),ln=(i<q?u?[.55,.75,.95,1.15]:[1.35,1.75,1]:m?u?[2.3,2.6,2,1.7]:[1.35,1.75,1]:u?F>1?[2.4,2.65,2.9,2.15]:[2.72,2.95,3.1,2.5]:[1.95,2.2,1.65]).map(e=>a+o*e),un=i<q?rn((N+en)/2,(P+tn)/2,.36,ln):rn((N+nn)/2,(P+Z)/2,.36,ln);ne(t,`me`,1),T.visible=!0,T.position.set(N,0,P);let dn=J(W,0,.03),Q=Math.max(0,W);G.uRim.value.set(w*h(.4,1,ie(W,0,.08)),.0095*h(.85,1.25,d/2)*dn,w*.3,Math.exp(-Q*2.6)*dn),G.uWave.value.set(.02+1.05*Q,tt[d]*dn*Math.exp(-Q*3.4),.016+.07*Q,Q),G.uSide.value.set(Math.sin(un),Math.cos(un)),m||function(t,n,r,i){let{me:a,t:o,view:s}=t,[l,u,d]=t.to[t.i],f=r+.34,p=r+.6,m=r+.8,h=J(o,m,m+.07),g=J(o,p,p+.1),_=J(o,t.seconds-.04,t.seconds+.06);a.x=l,a.z=u,a.yaw=d+(o<f?.3:(t.tall?1.7:.9)*g)*s*(1-_),a.tempo=o<r+.05?16:4.5,a.pose=h>.3?x.plop:lt;let v=K(n,r-.02,r,r+.12,r+.4);a.lift=-.004*a.size*v+.018*re(o,m-.1,m+.05);let y=1-J(o,m-.1,m),[b,S]=[Math.sin(a.shown.yaw),Math.cos(a.shown.yaw)],A=s>0?`R`:`L`,ee=A===`R`?1:-1;B.set(l+b*.045*a.size+S*ee*.012,.003,u+S*.045*a.size-b*ee*.012);let L=te(a,B,A),M=[2.8,.4,-.6];A===`R`?a.hands(y,L,M):a.hands(y,M,L);let O=on(a),ne=g*(1-h);if(H.copy(e.camera.position),o<f){let e=J(o,r+.2,r+.34);a.anim.overlay.nod=.5*(1-e)-.12*e,a.gaze.copy(H)}else a.gaze.set(t.you.shown.x,.06,t.you.shown.z).lerp(B.set(l+Math.sin(i)*.2,.09,u+Math.cos(i)*.2),g),a.anim.overlay.nod=-.1*(1-g);a.gazeWeight=1,a.anim.signal.sniff=+(o>p-.1&&h<.5),a.wink=h>.5?[1,1]:ne>.3?[0,0]:[.28,.28],a.anim.talk=h>.5?.7:.55*ne;let ie=1-h;if(ie>.02&&o>r+.12){let e=.8+.2*Math.sin(o*53)*Math.sin(o*31);c.put(0,O,{x:-b*.008,y:.04*a.size*e*ie,z:-S*.008},.0076*a.size,1.3*ie,1)}sn(t,a,o<m?1:.4),t.once(`sniff`,o>p,()=>e.sound(`squeak`,.5)),t.once(`tsss`,o>m+.05,()=>{e.sound(`meteor-tsss`,1),e.sound(`plop`,.8),e.shake(.25),e.dent(O.x,O.z,.018,.7,a.shown.yaw,.9),e.kick(30,O.x,O.z,0,.3,.3);for(let t=0;t<12*e.rich+5;t++){let e=t*2.4;an(O.x+Math.sin(e)*.012,.008,O.z+Math.cos(e)*.012,Math.sin(e)*.24,.12+Math.random()*.2,Math.cos(e)*.24,.0062,de,.36,.55,.7)}})}(t,_,p,un),t.out===`hit`?L(t,e,_,p+.05,{k:1,style:`flung`,high:.06+.012*d,up:t.seconds+.3}):t.out===`block`?M(t,e,_,p+.05):(A(t,e,_,p),function(t,n){let{me:r,you:i,t:a}=t,[o,s,l]=t.to[t.i],u=n+.72,d=J(a,u,u+.05),f=J(a,t.seconds-.1,t.seconds);r.x=o,r.z=s,r.yaw=l,r.pose=x.dive,r.tempo=a<n+.05?16:6,r.buried=!0,r.pitch=(Math.PI/2+.12*Math.sin(a*17)*(1-.7*d))*(1-f),r.roll=.1*Math.sin(a*13+1)*(1-f),r.lift=.012*r.size*(1-f);let p=a*25,m=Math.sin(p);r.legs(1-f,[.8,.4+m,-2.4],[.8,.4-m,-2.4]),r.gazeWeight=0;let h=on(r,!0),g=.8+.2*Math.sin(a*53)*Math.sin(a*31);if(d<.98&&a>n+.12){let e=K(a,u-.06,u,u+.04,u+.1),[t,n]=[o-i.shown.x,s-i.shown.z],l=Math.max(.01,Math.hypot(t,n));c.put(0,h,{x:t/l*.05*e,y:.052*r.size*g*(1-d),z:n/l*.05*e},.0095*r.size,1.5*(1-d),1)}sn(t,r,d?1.2:.3,!0);let _=J(a,n+.4,n+.62),[v,y]=[o-i.x,s-i.z],b=Math.max(.01,Math.hypot(v,y)),S=Math.max(0,b-(.072*r.size+.05*i.size))*_*(1-f);if(i.x+=v/b*S,i.z+=y/b*S,i.yaw=Math.atan2(v,y),_>.05){i.pose=x.rear,i.tempo=4,i.gaze.set(h.x,h.y+.02,h.z),i.anim.nuzzle.z=.22*Math.sin(a*9)*(1-J(a,u-.18,u-.1));let e=K(a,u-.16,u-.03,u-.02,u+.03);i.anim.signal.cheeks=e,i.anim.talk=.35*K(a,u-.02,u,u+.08,u+.14),i.anim.overlay.nod=-.2*e+.12*K(a,u-.02,u,u+.06,u+.2)}t.once(`phoo`,a>u-.05,()=>{e.sound(`meteor-phoo`,1);let[t,n]=[i.anim.mouthWorld,i.anim.headForward];for(let e=0;e<7;e++)an(t.x,t.y,t.z,n.x*(.5+Math.random()*.4),.05+Math.random()*.05,n.z*(.5+Math.random()*.4),.003,de,.3,.26,.28)})}(t,p));let er=Math.exp(-Math.max(0,i-p)*7);e.lamp(N,.05+.1*er,P,I,.0042*(.85+.15*Math.sin(i*47))*(1-.6*J(i,q,t.seconds))+.06*er),e.dim(.5*(1-J(i,q+.1,t.seconds))),t.once(`strike`,i>=p-.018,()=>{e.motes.sweep(),e.sound(`meteor-strike`,1),e.shake(1.2),e.jolt(.75+.12*d),e.arena.excite=1,e.stain(`burn`,N,P,w*.9,.55),e.dent(N,P,w*.95,1.4);for(let t=0;t<12;t++)e.crown(24+8*d,N,P,w*(.6+.04*t),(.35+.1*t)*(1+.13*d),1.15-.05*t);e.kick(200+60*d,N,P,0,1.1,1),e.dust(9,N,P,0,.55,.24),e.ring(N,P,I,{speed:1.5,far:.6,power:2.2,wide:.05,push:1});for(let t=0;t<34*e.rich+8;t++){let n=t*2.4+(Math.cos(t*2.4-un)>.15?Math.PI:0),r=.3+Math.random()*.9;e.motes.add({kind:`spark`,x:N,y:.012,z:P,vx:Math.sin(n)*r,vy:.5+Math.random()*1.2,vz:Math.cos(n)*r,life:.5+Math.random()*.5,size:.0011,color:I,power:6,fall:2.6,drag:.6})}});let tr=Math.floor(Q*34);if(t.once(`spray${tr}`,tr>0&&tr<11,()=>{let t=.02+1.05*Q;for(let n=0;n<14;n++){let r=n/14*ct+tr,[i,a]=[N+Math.sin(r)*t,P+Math.cos(r)*t];Math.hypot(i,a)<.36-.02&&e.kick(7+2*d,i,a,r,.55,.42,.7)}}),i<q){let t=Math.exp(-Math.max(0,i-p)*9);c.put(1,{x:N,y:.05,z:P},B.set(Math.sin(U)*.5,1.5,Math.cos(U)*.5),rt[d]*(.8+1.4*(1-t)),1.5*t),b.put({x:N,y:.05,z:P},I,7*Math.exp(-Math.max(0,i-p)*26),.3,.3,6);let n=[[N,.05*F,P,.06*F],[en,.05*E,tn,.05*E]];e.frame(`crash`,n,{az:un,el:.1,pad:u?.02:.16,up:u?-.12:-.08,ease:5,deep:.16});return}t.once(`clear`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep();for(let t=0;t<20*e.rich+6;t++){let e=t*2.4,n=.12+t%4*.05,[r,i]=[N+Math.sin(e)*n,P+Math.cos(e)*n];Math.hypot(r-H.x,i-H.z)>.1&&an(r,.012+t%3*.012,i,Math.sin(e)*.16,.05,Math.cos(e)*.16,.026,de,.16,.3,.9,2.2)}});let nr=n.anim.headWorld,$=on(n,m),rr=m?[[$.x,$.y+.025*F,$.z,.018*F],[N,.02*F,P,(O(n)?.046:.035)*F]]:[[N,.05*n.size,P,(O(n)?.062:.05)*n.size*(u?h(1,1.1,F-1):1)],[$.x,$.y+.014,$.z,u?.008:.02]],ir=m?[[r.shown.x,.055*r.size,r.shown.z,(O(r)?.07:.052)*r.size]]:[[h(N,nn,u?.88:.96),.03*E+(t.out===`block`?.06*(E-1):0)+r.shown.lift*(u?.8:.95),h(P,Z,u?.88:.96),(u?O(r)?.052:.038:.046)*r.size]];e.frame(`end`,[...rr,...ir],{az:un,el:u?.33+.2*(F-1):.16,pad:u?.03:.12,ease:6,deep:.16,focus:m?{x:$.x,y:$.y,z:$.z}:nr})},after(t,n,r){return v.back(),c.tick(n),T.visible=n<.9,G.uRim.value.y*=1-Math.min(1,t.dt*3.4),G.uRim.value.w=0,G.uWave.value.y=0,r>.8&&sn(t,t.me,.3),t.once(`cool${Math.floor(n*5)}`,!0,()=>e.fade(`burn`,.9)),!0},rest(){v.back(),s.group.visible=g.mesh.visible=T.visible=c.mesh.visible=!1,b.hide(),Z=0}}}export{n as default};