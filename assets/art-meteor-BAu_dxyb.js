import{$i as o,Ci as g,Di as rn,Dl as r,Fi as i,Fr as a,Hr as e,Ir as s,Li as c,ba as l,ci as u,da as d,kl as f,mi as p,oa as m,pi as h,ps as t,rr as _,va as v,wl as y,ya as b}from"./index-Ddn9FWqb.js";import{b as x}from"./show-6Mg1D6v4.js";import{t as S}from"./sim-BDhqnDfS.js";import{B,C,D as ee,F as T,J,K as te,L,N,V as ne,Y,Z,_ as j,d as re,g as M,h as O,o as ie,q as ae,v as P,w as F,z as oe}from"./arts-COpEBkoR.js";import{r as I}from"./duel-67Pr-IAB.js";import{n as se,t as ce}from"./room-BRR5j7Wt.js";var D=new e(`#ffb06a`),le=new e(`#dbe7ff`),ue=new e(`#e9e5de`),R=new e(`#6d655f`),de=[.05,.057,.066],et=[.017,.022,.028],tt=[0,2,6],nt=[.027,.032,.039],[rt,it,at,z]=[1.17,1.34,1.85,2.13],ot=1.2,w=Math.atan2(-.72,.34),st=Math.PI*2,[V,H,U]=[new b,new b,new b],W=[new l(0,0,0,0),new l(0,0,0,0)],G=_.split(`vec3 gritBump`)[0],ct=t({py:-.5,pz:-.1,p0:-.36,p1:.2,p2:.12,p3:-.02,p4:.02,short:.1,handDown:0,hx:1,hy:.4,hz:2,curl:.8,hp:.6,fz:1,spread:.42,tail:-.9,earBack:.35,lid:.12,breathRate:1.6,breath:1.7}),lt={...x.leap,earBack:.7,jaw:0,curl:0,tail:.4},ut={...x.leap,earBack:1,curl:.85,jaw:.1,tail:.5},K={transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},q=Math.tan(34*Math.PI/180),dt=1.1,E=class{group;u={tWay:{value:null},uLit:{value:new l(1,0,1,0)},uLook:{value:new l(0,0,0,0)},uDrag:{value:new b(0,1,0)},uPixel:{value:1}};constructor(e,t,n){this.group=e.add(new u),this.u.tWay.value=t;let r=new g(e.keep(new m(dt,40,24)),e.keep(new o({side:1,toneMapped:!1,uniforms:this.u,vertexShader:`varying vec3 vD, vW; void main(){ vD = position; vW = mat3(modelMatrix)*position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform sampler2D tWay; uniform vec4 uLit, uLook; uniform vec3 uDrag; varying vec3 vD, vW;
        ${G}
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
          vec2 p = vec2(-d.x, d.y)/max(1. + d.z, .05)/${q.toFixed(5)};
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
        }`})));r.frustumCulled=!1;let i=Math.min(n.length/8,e.low?1100:3200),[l,d]=[new Float32Array(i*3),new Float32Array(i*4)],f=new DataView(n.buffer,n.byteOffset);for(let e=0;e<i;e++){let[t,r]=[0,2].map(t=>(f.getUint16(e*8+t,!0)/65535*2.1-1.05)*q),i=1.08/(1+t*t+r*r);l.set([-2*t*i,2*r*i,(1-t*t-r*r)*i],e*3),d.set([n[e*8+5]/255,n[e*8+6]/255,n[e*8+7]/255,2**(-n[e*8+4]/20)],e*4)}let p=e.keep(new s);p.setAttribute(`position`,new a(l,3)),p.setAttribute(`aStar`,new a(d,4));let h=new c(p,e.keep(new o({...K,uniforms:this.u,vertexShader:`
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
        }`})));h.frustumCulled=!1,h.renderOrder=4,this.group.add(r,h)}show(e,t,n,r,i,a){let{group:o,u:s}=this;o.visible=!0,o.position.copy(e.camera.position),o.rotation.set(-r,n,0,`YXZ`),s.uLook.value.set(n,0,0,0),s.uLit.value.set(i,t,a,0),s.uDrag.value.set(0,1,0),s.uPixel.value=e.stage.inner.y/e.stage.height||1,e.alone(1)}rush(e,t,n,r,i){this.u.uLit.value.w=1,this.u.uDrag.value.set(t[0],t[1],e),this.u.uLook.value.set(this.u.uLook.value.x,n,r,i)}},k=8,X=class{mesh;head=Array.from({length:k},()=>new l(0,0,0,0));tail=Array.from({length:k},()=>new l(0,0,0,0));kind=Array.from({length:k},()=>new l(0,0,0,0));time={value:0};constructor(e){let t=e.keep(new p),n=new Float32Array(174),r=[];for(let e=0;e<=28;e++){let t=(e/28)**1.7;n.set([-1,t,0,1,t,0],e*6),e<28&&r.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2)}t.setAttribute(`position`,new a(n,3)),t.setAttribute(`aId`,new h(Float32Array.from({length:k},(e,t)=>t),1)),t.setIndex(r),t.instanceCount=k,this.mesh=e.add(new g(t,e.keep(new o({...K,side:2,uniforms:{uHead:{value:this.head},uTail:{value:this.tail},uKind:{value:this.kind},uTime:this.time},vertexShader:`
        attribute float aId; uniform vec4 uHead[${k}], uTail[${k}], uKind[${k}];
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
        ${G}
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
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}put(e,t,n,r,i,a=0,o=0){this.head[e].set(t.x,t.y,t.z,r),this.tail[e].set(n.x,n.y,n.z,i),this.kind[e].set(a,e*.618%1,o,0),this.mesh.visible=!0}tick(e){this.time.value=e;for(let e of this.tail)e.w=0;this.mesh.visible=!1}},en=class{mesh;tint={value:new l(0,0,0,0)};ray={value:new v(1,1)};constructor(e){this.mesh=e.add(new g(e.keep(new i(2,2)),e.keep(new o({...K,uniforms:{uTint:this.tint,uRay:this.ray},vertexShader:`uniform vec4 uTint; varying vec2 vP; void main(){ vP = position.xy; vec4 at = viewMatrix*vec4(modelMatrix[3].xyz, 1.); at.xy += position.xy*uTint.w; at.xyz *= .97; gl_Position = projectionMatrix*at; }`,fragmentShader:`
        uniform vec4 uTint; uniform vec2 uRay; varying vec2 vP;
        float beam(vec2 p, float thin, float reach){ return exp(-abs(p.y)*thin/(1. - .6*min(abs(p.x), 1.)))*exp(-abs(p.x)*reach); }
        void main(){
          float r = length(vP); if(r > 1.) discard;
          vec2 q = vec2(vP.x + vP.y, vP.y - vP.x)*.7071;
          float rays = beam(vP, 70., 3.)*1.2 + beam(vP.yx, 70., 3.) + (beam(q, 90., 8.) + beam(q.yx, 90., 8.))*.4;
          float a = exp(-r*r*300.)*3.2 + (exp(-r*9.)*.4 + exp(-r*3.4)*.05)*uRay.y + rays*uRay.x;
          gl_FragColor = vec4(uTint.rgb*a*smoothstep(1., .6, r), 1.);
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=13}put(e,t,n,r,i,a=1){this.mesh.visible=n>.01,this.mesh.position.set(e.x,e.y,e.z),this.tint.value.set(t.r*n,t.g*n,t.b*n,r),this.ray.value.set(i,a)}hide(){this.mesh.visible=!1}},tn=46,nn=class{mesh;u={uTip:{value:new l(0,0,0,1)},uAxis:{value:new b(0,1,0)},uTime:{value:0},uHeat:{value:0}};constructor(e){let t=e.keep(new p),n=[],r=[];for(let e=0;e<=14;e++)n.push(-1,e/14,0,1,e/14,0),e<14&&r.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);let i=f(5);t.setAttribute(`position`,new a(new Float32Array(n),3)),t.setAttribute(`aSeed`,new h(Float32Array.from({length:184},(e,t)=>t%4?i.next():(t/4+i.next())/tn),4)),t.setIndex(r),t.instanceCount=e.low?24:tn,this.mesh=e.add(new g(t,e.keep(new o({...K,side:2,uniforms:this.u,vertexShader:`
        attribute vec4 aSeed; uniform vec4 uTip; uniform vec3 uAxis; uniform float uTime; varying vec4 vP; varying float vFade;
        ${G}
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
        ${G}
        void main(){
          float s = clamp(vP.y, 0., 1.), wisp = grit(vec3(vP.x*1.1 + vP.w, vP.z*38. - uTime*24., vP.w));
          float k = (exp(-vP.x*vP.x*5.) - .007)*smoothstep(.12, .7, wisp)*smoothstep(0., .3, s)*pow(1. - s, .8);
          vec3 c = mix(vec3(1., .7, .34), vec3(1., .36, .07), smoothstep(.03, .1, vP.z));
          c = mix(c, vec3(.85, .13, .07), smoothstep(.09, .22, vP.z));
          gl_FragColor = vec4(c*k*vFade*uHeat*mix(2.6, 1.5, smoothstep(.03, .14, vP.z)), 1.);
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=11}put(e,t,n,r,i){this.mesh.visible=!0,this.u.uTip.value.set(e.x,e.y,e.z,n),this.u.uAxis.value.set(t.x,t.y,t.z),this.u.uTime.value=i,this.u.uHeat.value=r}};async function n(e){e.voice(`meteor-launch`,.15,F(.8,[`pad`,0,1,.85],[`husk`,24,.29],[`air`,35,.78,.72])),e.voice(`meteor-ting`,.082,F(1.3,[`coin`,0,.55,.76],[`bell`,17,.73,.79],[`air`,79,.21,.65])),e.voice(`meteor-plunge`,.134,F(1,[`air`,0,.18,.66],[`sand`,163,.17,.62],[`air`,326,.46,.63],[`sand`,560,.45,.65],[`air`,688,.95,.66])),e.voice(`meteor-strike`,.16,()=>{let e=C(e=>136+60*Math.exp(-e/.045)),[t,n,r]=[M(330),M(2250),M(700)];return j(1.6,(i,a)=>{let o=P(),s=Math.sin(Math.PI*Math.min(1,i/.75))**1.5;return e(i)*O(i,.002,.09)*1.2+o*O(i,4e-4,.012)*.8+t(o)*O(i,.002,.13)*3.2+(n(o)-r(o))*(.5*s+.12*(1-a)**2)})}),e.voice(`meteor-tsss`,.16,()=>{let[e,t]=[M(1660),M(405)];return j(.6,(n,r)=>{let i=P();return(e(i)-t(i))*(O(n,.004,.1)+.5*Math.sin(Math.PI*Math.min(1,r*1.6))*(.7+.3*Math.sin(n*210)))})}),e.voice(`meteor-phoo`,.16,()=>{let[e,t]=[M(2100),M(420)];return j(.3,(n,r)=>{let i=P();return(e(i)-t(i))*Math.sin(Math.PI*r)**.8})});let t=`./assets/duel/arts/art-meteor/`,[n,i]=await Promise.all([new d().loadAsync(`${t}sky.webp`),fetch(`${t}stars.bin`).then(e=>e.arrayBuffer())]);e.keep(n);let o=new E(e,n,new Uint8Array(i)),c=new X(e),u=new nn(e),p=new I,m=new en(e),h={uRim:{value:new l(.05,0,.02,0)},uWave:{value:new l(0,0,.03,0)},uSide:{value:new v(0,1)}},K=function(e,t){let[n,r]=e.low?[40,84]:[104,168],i=[],o=[];for(let e=0;e<=n;e++)for(let t=0;t<=r;t++){let a=.56*(e/n)**1.2,s=t/r*st;if(i.push(Math.sin(s)*a,0,Math.cos(s)*a),e<n&&t<r){let[n,i]=[e*(r+1)+t,(e+1)*(r+1)+t];o.push(n,i,i+1,n,i+1,n+1)}}let c=e.keep(new s);c.setAttribute(`position`,new a(new Float32Array(i),3)),c.setAttribute(`normal`,new a(Float32Array.from(i,(e,t)=>+(t%3==1)),3)),c.setIndex(o);let l=e.keep(new rn({roughness:.95,envMapIntensity:.9}));l.onBeforeCompile=n=>{Object.assign(n.uniforms,t,{uPet:{value:e.arena.spheres}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
      uniform vec4 uRim, uWave; uniform vec2 uSide; varying vec3 vDune; varying vec3 vOwn;
      ${G}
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
        totalEmissiveRadiance += vec3(1., .3, .06)*uRim.w*inner*smoothstep(.4, .8, mid*.6 + fine*.4)*1.6;`)},l.customProgramCacheKey=()=>`duel-dune`;let u=e.add(new g(c,l));return u.frustumCulled=!1,u.receiveShadow=!0,u}(e,h),q=f(23),dt=Array.from({length:6},(e,t)=>({x:q.range(-.42,.42),high:q.range(.55,1.05),late:.02+.055*t+q.range(0,.03),long:q.range(.16,.3),size:q.range(.16,.3)}));function k(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}function tn(e,t,n,r){let i=r=>{let i=e*Math.sin(r)+t*Math.cos(r);return Math.min(n,Math.sqrt(Math.max(0,i*i+(S-.02)**2-e*e-t*t))-i)};return r.reduce((e,t)=>i(t)>i(e)+.015?t:e)}let an=(t,n,r,i,a,o,s,c,l,u,d,f=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:d*(.75+Math.random()*.5),size:s,grow:f,color:c,power:l,opacity:u,drag:2.4,spin:.8-Math.random()*1.6}),on=(e,t=!1)=>{e.ends(W,0);let{x:n,y:r,z:i,w:a}=W[1],[o,s]=t?[0,.86]:L(e)?[.88,.52]:[.7,.58];return{x:n-Math.sin(e.shown.yaw)*a*o,y:r+a*s,z:i-Math.cos(e.shown.yaw)*a*o}},A=0;function sn(t,n,r,i=!1){for(A+=t.dt*34*r*(.4+.6*e.rich);A>1;A--){let e=on(n,i);an(e.x+(Math.random()-.5)*.006,e.y+.016*n.size,e.z+(Math.random()-.5)*.006,(Math.random()-.5)*.03,.17+Math.random()*.1,(Math.random()-.5)*.03,.004*n.size,R,.24,.55,.75,3.6)}}function cn(e){let{me:t,t:n,view:r}=e,i=w+Math.PI,[a,o]=[Math.sin(i),Math.cos(i)],s=i+.6*r,c=Math.sin(n*71)*.0011+Math.sin(n*47)*8e-4;t.x=c,t.z=0,t.lift=ot+c,t.yaw=s,t.pitch=.5599999999999999,t.roll=(-.1+.02*Math.sin(n*39))*r,t.pose=ut,t.tempo=40,t.blown=1;let l=[1.4,.3,5.4],u=[1.3,.2,-.4];return r>0?t.hands(1,l,u):t.hands(1,u,l),t.legs(1,[.5,.1+.1*Math.sin(n*60),-2.6],[.6,.3+.1*Math.sin(n*53),-2]),t.anim.signal.cheeks=.55+.45*Math.sin(n*74),t.anim.talk=.36+.3*Math.sin(n*91),t.anim.nuzzle.z=.05*Math.sin(n*66),t.wink=[.3+.14*Math.sin(n*58),.36+.14*Math.sin(n*63)],t.gaze.set(a*.25,ot+.027*t.size,o*.25),t.gazeWeight=2.86,[Math.sin(s)*Math.cos(.72),-Math.sin(.72),Math.cos(s)*Math.cos(.72)]}return{linger:1.7,play(t){p.back();let{me:n,you:i,t:a,dir:s,view:l,level:d,tall:f}=t,g=d-1,_=t.land[1],v=t.out===`dodge`,S=J([0,1],[rt+.022,.26],[rt+.095,1.7],[it,1],[_+.045,.06],[_+.12,.42],[_+.32,1])(t),C=re(t,e,{tint:le,glow:.005,dark:.74,ownOmen:!0,el:-.02});c.tick(S),o.group.visible=u.mesh.visible=K.visible=!1,m.hide();let[j,M]=t.from[t.i],[O,P]=[Math.sin(s),Math.cos(s)],[F,I]=t.to[t.i],[R,W]=[n.grow,i.grow];if(a<rt&&(n.pose=Z(a,.28,.42)>.5?x.coil:ee.stand,n.tempo=3,n.gaze.set(n.shown.x+O*.06,.6,n.shown.z+P*.06),n.anim.nuzzle.x=-.34),C<1){i.gaze.set(i.shown.x-O*.05,.5,i.shown.z-P*.05),i.anim.nuzzle.x=-.2*Z(a,.25,.45),a>=.5&&f&&(i.x+=O*.1,i.z+=P*.1,p.hide(i)),a<.5&&e.frame(`omen`,[n],{az:s+l*.85,el:-.02,pad:f?.1:.32,up:f?-.1:-.04,ease:5,deep:.06});return}if(t.once(`pin`,!0,()=>n.aside(0,0,!0)),n.pinned=!0,i.pinned=a<z,a<it){let r=Math.max(0,S-rt),c=.23*R,u=R>1?tn(j,M,c,[.95,1.4,.5,2].map(e=>s+l*e)):s+l*.95;r>0&&(n.tempo=9,n.pose=lt,n.lift=2.1*r+16*r*r,n.pitch=-1.3*Z(r,0,.03),n.blown=-.8,n.hands(1,[.75,.5,5.2],[.95,.8,4.6]),n.legs(1,[.45,.1,-2.4],[.55,.3,-1.7]),n.gaze.set(j+O*.3,9,M+P*.3)),o.show(e,a,u+Math.PI,.72,Z(a,ie,ie+.1),.6),e.dim(.5);let d=Math.min(.62,n.lift),m=R>1?Math.min(c,se(j,M,u)-.04):c,h={x:j+Math.sin(u)*m,y:.014,z:M+Math.cos(u)*m},_=Math.min(1.28,2*Math.atan(Math.tan(f?.53:.39)*c/m));k(`leap`,h,{x:j,y:.104*R+Math.max(0,d-.07*R)*.8,z:M},_,{ease:26,deep:9,focus:{x:j,y:.05+d,z:M}}),e.lamp(j+Math.sin(u)*.11,.09+d*.7,M+Math.cos(u)*.11,le,.014),i.x=i.z=0,p.hide(i),i.yaw=w,i.pose=x.rear,i.tempo=8,t.once(`launch`,r>0,()=>{e.sound(`meteor-launch`,1),e.shake(.9),e.jolt(.35+.15*g),e.kick(420,j,M,0,.75,.75);for(let t=0;t<16;t++)e.crown(36,j,M,.012+.0016*t,.3+.11*t+t%3*.1,1.05-.05*t);e.dust(9,j,M,0,.42,.2),e.dent(j,M,.034,1,0,1);for(let t=0;t<16*e.rich+4;t++){let e=t*2.4;an(j+Math.sin(e)*.012,.008+.012*t,M+Math.cos(e)*.012,Math.sin(e)*.22,.3+.1*t,Math.cos(e)*.22,.011,ue,.1,.3,.5)}});return}if(a<at){let n=w+Math.PI,s=f?.5:.34,u=it+.1,d=y((a-u-.05)/(at-u-.05))**1.5,p=Z(d,.35,.6),h=.2*(W-1);i.x=Math.sin(w)*h,i.z=Math.cos(w)*h,i.yaw=w+.12*l,i.pose=x.rear,i.tempo=5,i.pitch=-.1*p,i.blown=.6*p,i.anim.signal.shiver=p,cn(t);let _=.3+.045*(W-1);U.set(Math.sin(n)*_,f?.022:.026,Math.cos(n)*_),V.set(U.x-Math.sin(n)*Math.cos(s),U.y+Math.sin(s),U.z-Math.cos(n)*Math.cos(s)),k(`sky`,U,V,f?1.12:.8,{ease:30,deep:30,focus:V}),o.show(e,a,w,f?.62:.5,r(.75,1,Z(a,it,it+.2)),1);let v=(e,t,n,r)=>{let i=w-e;return r.set(U.x+Math.sin(i)*Math.cos(t)*n,U.y+Math.sin(t)*n,U.z+Math.cos(i)*Math.cos(t)*n)},[S,B,C,ee]=f?[.21,.9,-.04,.4+.08*(W-1)]:[.56,.62,-.05,.3+.08*(W-1)],T=r(.98,.55,d),J=v(r(S,C,d),r(B,ee,d),T,H),te=v(S+(S-C)*.2,B+(B-ee)*.2,.98,new b);i.gaze.copy(J),i.anim.nuzzle.x=-.3*(1-d*.6);let L=Y(a,u-.05,u+.03,u+.05,u+.22),N=Z(a,u-.05,u+.08);m.put(J,a<u+.12?le:D,.7*N+1.5*L+.9*d,T*r(.2,.3,d)*(.6+.6*N),.2*N+1.1*L+.35*d),d>.002&&c.put(1,J,V.copy(te).sub(J),nt[g]*T*r(.34,1.15,d),1.5*Z(a,u+.04,u+.12));for(let[e,t]of dt.entries()){if(e>=tt[g])break;let n=y((a-u-.04-t.late)/.3);if(n<=0||n>=1)continue;let[r,i]=[t.x*(f?.6:1.4)+.2-.34*n,t.high*(f?1:.7)-.36*n],o=v(r,i,1,new b);c.put(2+e,o,v(r+t.long*.9,i+t.long,1,new b).sub(o),nt[g]*t.size,.9*Math.sin(Math.PI*n),0,.5)}e.moonlight(1,w-.95),e.dim(r(.8,.3,d)),e.lamp(i.x+Math.sin(w-.4)*.12*W,r(.2,.14,d)*W,i.z+Math.cos(w-.4)*.12*W,D,(.002+.14*d)*W*W),t.once(`ting`,a>u-.03,()=>e.sound(`meteor-ting`,1)),t.once(`plunge`,a>u+.12,()=>e.sound(`meteor-plunge`,1)),t.once(`gulp`,d>.4,()=>e.sound(`gasp`,.8)),a<u+.12&&e.hush();return}if(a<z){let i=(a-at)/(z-at),s=w+Math.PI,[d,p]=[Math.sin(s),Math.cos(s)],[h,_,v]=cn(t),y=.2*r(.2,1,n.size)*(L(n)?1.12:1)*r(1.04,.96,i),b=ot+.027*n.size;U.set(d*y,b+.02,p*y),V.set(0,b+(f?.012:.004),0),k(`dive`,U,V,f?.94:.6,{ease:24,deep:9,focus:n.shown.lift>.5?n.anim.headWorld:V,roll:.42*l}),o.show(e,a,w,.62,.95,.4),o.rush(7,[.45*l,.9],.3*l,.3,.5);let x=.092*n.size*(L(n)?1.15:1);H.set(n.shown.x+h*x,b+_*x,v*x),u.put(H,{x:-h,y:-_,z:-v},n.size*(L(n)?1.14:1),1,a),m.put(H,D,.8,.07*n.size,0,1.6);let S=on(n);c.put(1,{x:S.x,y:S.y,z:S.z},{x:-h*.6,y:-_*.6,z:-v*.6},nt[g]*n.size,.7),e.moonlight(1,w+1.2*l),e.dim(.4),e.lamp(h*.1+d*.05,b+_*.1,v*.1+p*.05,D,.012*(.9+.1*Math.sin(a*83))),t.once(`ember${Math.floor(i*9)}`,!0,()=>{for(let t=0;t<7*e.rich+2;t++){let t=Math.random()*st;e.motes.add({kind:`spark`,x:h*.06+p*Math.sin(t)*.034,y:b+_*.06+Math.cos(t)*.034,z:v*.06-d*Math.sin(t)*.034,vx:-h*1.7,vy:-_*1.7,vz:-v*1.7,life:.14+Math.random()*.12,size:.0011,color:D,power:5,fall:0,drag:0})}});return}let G=Math.atan2(F-t.from[t.j][0],I-t.from[t.j][1]);if(a<_-.018){let o=y((a-z)/(_-.018-z)),s=t.still?r(1,.8,o):r(1.35,.3,o**1.15);t.once(`back`,!0,()=>{i.place(...t.from[t.j],e.arena.ground),i.grow=W}),U.set(F+Math.sin(G)*s*.34,s,I+Math.cos(G)*s*.34),V.set(r(F,t.from[t.j][0],.5),0,r(I,t.from[t.j][1],.5)),k(`down`,U,V,f?1.12:.9,{ease:40,deep:9,focus:V});let c=new b().subVectors(V,U).normalize(),l=new b(-Math.sin(G),0,-Math.cos(G));l.addScaledVector(c,-l.dot(c)).normalize(),H.copy(U).addScaledVector(c,.2).addScaledVector(l,(f?-.05:-.035)-(t.still?.02:0)),n.x=H.x,n.z=H.z,n.lift=H.y-.027*n.size,n.yaw=G+Math.PI,n.pitch=1.05,n.pose=ut,n.tempo=40,n.blown=1,n.hands(1,[.3,-.2,5.4],[1.6,.8,-.6]),n.legs(1,[.8,.1+.1*Math.sin(a*60),-2.4],[.9,.3+.1*Math.sin(a*53),-1.8]),n.gazeWeight=0,i.pose=x.rear,i.tempo=6,i.gaze.copy(n.anim.headWorld),i.anim.talk=.6,u.put(V.copy(H).addScaledVector(c,-.02*n.size),l.copy(c).negate(),n.size*1.05,.9,a),e.dim(r(.62,.1,o)),e.alone(1),e.lamp(H.x+c.x*.22,H.y+c.y*.22,H.z+c.z*.22,D,r(.05,.12,o)),t.once(`eek`,a>z+.05,()=>e.sound(`squeal`,.7));return}let q=S-_,E=_+.34,X=de[g]*r(.8,1,n.size)*(v?.8:1),[en,nn]=ce(W,t.from[t.j],F,I),[rn,A]=ce(W,t.to[t.j],F,I),ln=(a<E?f?[.55,.75,.95,1.15]:[1.35,1.75,1]:v?f?[2.3,2.6,2,1.7]:[1.35,1.75,1]:f?R>1?[2.4,2.65,2.9,2.15]:[2.72,2.95,3.1,2.5]:[1.95,2.2,1.65]).map(e=>s+l*e),un=a<E?tn((F+en)/2,(I+nn)/2,.36,ln):tn((F+rn)/2,(I+A)/2,.36,ln);ne(t,`me`,1),K.visible=!0,K.position.set(F,0,I);let dn=Z(q,0,.03),Q=Math.max(0,q);h.uRim.value.set(X*r(.4,1,ae(q,0,.08)),.0095*r(.85,1.25,g/2)*dn,X*.3,Math.exp(-Q*2.6)*dn),h.uWave.value.set(.02+1.05*Q,et[g]*dn*Math.exp(-Q*3.4),.016+.07*Q,Q),h.uSide.value.set(Math.sin(un),Math.cos(un)),v||function(t,n,r,i){let{me:a,t:o,view:s}=t,[l,u,d]=t.to[t.i],f=r+.34,p=r+.6,m=r+.8,h=Z(o,m,m+.07),g=Z(o,p,p+.1),_=Z(o,t.seconds-.04,t.seconds+.06);a.x=l,a.z=u,a.yaw=d+(o<f?.3:(t.tall?1.7:.9)*g)*s*(1-_),a.tempo=o<r+.05?16:4.5,a.pose=h>.3?x.plop:ct;let v=Y(n,r-.02,r,r+.12,r+.4);a.lift=-.004*a.size*v+.018*te(o,m-.1,m+.05);let y=1-Z(o,m-.1,m),[b,S]=[Math.sin(a.shown.yaw),Math.cos(a.shown.yaw)],B=s>0?`R`:`L`,C=B===`R`?1:-1;V.set(l+b*.045*a.size+S*C*.012,.003,u+S*.045*a.size-b*C*.012);let ee=oe(a,V,B),T=[2.8,.4,-.6];B===`R`?a.hands(y,ee,T):a.hands(y,T,ee);let J=on(a),L=g*(1-h);if(U.copy(e.camera.position),o<f){let e=Z(o,r+.2,r+.34);a.anim.overlay.nod=.5*(1-e)-.12*e,a.gaze.copy(U)}else a.gaze.set(t.you.shown.x,.06,t.you.shown.z).lerp(V.set(l+Math.sin(i)*.2,.09,u+Math.cos(i)*.2),g),a.anim.overlay.nod=-.1*(1-g);a.gazeWeight=1,a.anim.signal.sniff=+(o>p-.1&&h<.5),a.wink=h>.5?[1,1]:L>.3?[0,0]:[.28,.28],a.anim.talk=h>.5?.7:.55*L;let N=1-h;if(N>.02&&o>r+.12){let e=.8+.2*Math.sin(o*53)*Math.sin(o*31);c.put(0,J,{x:-b*.008,y:.04*a.size*e*N,z:-S*.008},.0076*a.size,1.3*N,1)}sn(t,a,o<m?1:.4),t.once(`sniff`,o>p,()=>e.sound(`squeak`,.5)),t.once(`tsss`,o>m+.05,()=>{e.sound(`meteor-tsss`,1),e.sound(`plop`,.8),e.shake(.25),e.dent(J.x,J.z,.018,.7,a.shown.yaw,.9),e.kick(30,J.x,J.z,0,.3,.3);for(let t=0;t<12*e.rich+5;t++){let e=t*2.4;an(J.x+Math.sin(e)*.012,.008,J.z+Math.cos(e)*.012,Math.sin(e)*.24,.12+Math.random()*.2,Math.cos(e)*.24,.0062,ue,.36,.55,.7)}})}(t,S,_,un),t.out===`hit`?B(t,e,S,_+.05,{k:1,style:`flung`,high:.06+.012*g,up:t.seconds+.3}):t.out===`block`?T(t,e,S,_+.05):(N(t,e,S,_),function(t,n){let{me:r,you:i,t:a}=t,[o,s,l]=t.to[t.i],u=n+.72,d=Z(a,u,u+.05),f=Z(a,t.seconds-.1,t.seconds);r.x=o,r.z=s,r.yaw=l,r.pose=x.dive,r.tempo=a<n+.05?16:6,r.buried=!0,r.pitch=(Math.PI/2+.12*Math.sin(a*17)*(1-.7*d))*(1-f),r.roll=.1*Math.sin(a*13+1)*(1-f),r.lift=.012*r.size*(1-f);let p=a*25,m=Math.sin(p);r.legs(1-f,[.8,.4+m,-2.4],[.8,.4-m,-2.4]),r.gazeWeight=0;let h=on(r,!0),g=.8+.2*Math.sin(a*53)*Math.sin(a*31);if(d<.98&&a>n+.12){let e=Y(a,u-.06,u,u+.04,u+.1),[t,n]=[o-i.shown.x,s-i.shown.z],l=Math.max(.01,Math.hypot(t,n));c.put(0,h,{x:t/l*.05*e,y:.052*r.size*g*(1-d),z:n/l*.05*e},.0095*r.size,1.5*(1-d),1)}sn(t,r,d?1.2:.3,!0);let _=Z(a,n+.4,n+.62),[v,y]=[o-i.x,s-i.z],b=Math.max(.01,Math.hypot(v,y)),S=Math.max(0,b-(.072*r.size+.05*i.size))*_*(1-f);if(i.x+=v/b*S,i.z+=y/b*S,i.yaw=Math.atan2(v,y),_>.05){i.pose=x.rear,i.tempo=4,i.gaze.set(h.x,h.y+.02,h.z),i.anim.nuzzle.z=.22*Math.sin(a*9)*(1-Z(a,u-.18,u-.1));let e=Y(a,u-.16,u-.03,u-.02,u+.03);i.anim.signal.cheeks=e,i.anim.talk=.35*Y(a,u-.02,u,u+.08,u+.14),i.anim.overlay.nod=-.2*e+.12*Y(a,u-.02,u,u+.06,u+.2)}t.once(`phoo`,a>u-.05,()=>{e.sound(`meteor-phoo`,1);let[t,n]=[i.anim.mouthWorld,i.anim.headForward];for(let e=0;e<7;e++)an(t.x,t.y,t.z,n.x*(.5+Math.random()*.4),.05+Math.random()*.05,n.z*(.5+Math.random()*.4),.003,ue,.3,.26,.28)})}(t,_));let er=Math.exp(-Math.max(0,a-_)*7);e.lamp(F,.05+.1*er,I,D,.0042*(.85+.15*Math.sin(a*47))*(1-.6*Z(a,E,t.seconds))+.06*er),e.dim(.5*(1-Z(a,E+.1,t.seconds))),t.once(`strike`,a>=_-.018,()=>{e.motes.sweep(),e.sound(`meteor-strike`,1),e.shake(1.2),e.jolt(.75+.12*g),e.arena.excite=1,e.stain(`burn`,F,I,X*.9,.55),e.dent(F,I,X*.95,1.4);for(let t=0;t<12;t++)e.crown(24+8*g,F,I,X*(.6+.04*t),(.35+.1*t)*(1+.13*g),1.15-.05*t);e.kick(200+60*g,F,I,0,1.1,1),e.dust(9,F,I,0,.55,.24),e.ring(F,I,D,{speed:1.5,far:.6,power:2.2,wide:.05,push:1});for(let t=0;t<34*e.rich+8;t++){let n=t*2.4+(Math.cos(t*2.4-un)>.15?Math.PI:0),r=.3+Math.random()*.9;e.motes.add({kind:`spark`,x:F,y:.012,z:I,vx:Math.sin(n)*r,vy:.5+Math.random()*1.2,vz:Math.cos(n)*r,life:.5+Math.random()*.5,size:.0011,color:D,power:6,fall:2.6,drag:.6})}});let tr=Math.floor(Q*34);if(t.once(`spray${tr}`,tr>0&&tr<11,()=>{let t=.02+1.05*Q;for(let n=0;n<14;n++){let r=n/14*st+tr,[i,a]=[F+Math.sin(r)*t,I+Math.cos(r)*t];Math.hypot(i,a)<.36-.02&&e.kick(7+2*g,i,a,r,.55,.42,.7)}}),a<E){let t=Math.exp(-Math.max(0,a-_)*9);c.put(1,{x:F,y:.05,z:I},V.set(Math.sin(G)*.5,1.5,Math.cos(G)*.5),nt[g]*(.8+1.4*(1-t)),1.5*t),m.put({x:F,y:.05,z:I},D,7*Math.exp(-Math.max(0,a-_)*26),.3,.3,6);let n=[[F,.05*R,I,.06*R],[en,.05*W,nn,.05*W]];e.frame(`crash`,n,{az:un,el:.1,pad:f?.02:.16,up:f?-.12:-.08,ease:5,deep:.16});return}t.once(`clear`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep();for(let t=0;t<20*e.rich+6;t++){let e=t*2.4,n=.12+t%4*.05,[r,i]=[F+Math.sin(e)*n,I+Math.cos(e)*n];Math.hypot(r-U.x,i-U.z)>.1&&an(r,.012+t%3*.012,i,Math.sin(e)*.16,.05,Math.cos(e)*.16,.026,ue,.16,.3,.9,2.2)}});let nr=n.anim.headWorld,$=on(n,v),rr=v?[[$.x,$.y+.025*R,$.z,.018*R],[F,.02*R,I,(L(n)?.046:.035)*R]]:[[F,.05*n.size,I,(L(n)?.062:.05)*n.size*(f?r(1,1.1,R-1):1)],[$.x,$.y+.014,$.z,f?.008:.02]],ir=v?[[i.shown.x,.055*i.size,i.shown.z,(L(i)?.07:.052)*i.size]]:[[r(F,rn,f?.88:.96),.03*W+(t.out===`block`?.06*(W-1):0)+i.shown.lift*(f?.8:.95),r(I,A,f?.88:.96),(f?L(i)?.052:.038:.046)*i.size]];e.frame(`end`,[...rr,...ir],{az:un,el:f?.33+.2*(R-1):.16,pad:f?.03:.12,ease:6,deep:.16,focus:v?{x:$.x,y:$.y,z:$.z}:nr})},after(t,n,r){return p.back(),c.tick(n),K.visible=n<.9,h.uRim.value.y*=1-Math.min(1,t.dt*3.4),h.uRim.value.w=0,h.uWave.value.y=0,r>.8&&sn(t,t.me,.3),t.once(`cool${Math.floor(n*5)}`,!0,()=>e.fade(`burn`,.9)),!0},rest(){p.back(),o.group.visible=u.mesh.visible=K.visible=c.mesh.visible=!1,m.hide(),A=0}}}export{n as default};