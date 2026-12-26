import{Ai as g,Bi as j,Ci as O,Fo as r,Hi as i,Ln as a,Lo as o,Lr as s,Ni as c,No as l,Pr as u,Rr as d,Vi as f,Zr as p,ai as m,cr as h,hr as e,lr as _,no as t,qr as y,si as b}from"./index-ByRL2kbP.js";import{p as x}from"./duel-BxauwPSI.js";import{t as S}from"./sim-DYM_HcFW.js";import{B,E as ee,G as te,I,J,K,M as D,P as ne,R as re,X,_ as k,d as ie,g as A,m as ae,o as oe,q as se,v,w as M,y as N,z as ce}from"./arts-C6HCTtVi.js";import{t as P}from"./offstage-BMV1ZZhf.js";import{n as le,t as ue}from"./room-CfZ790Ox.js";var F=new e(`#ffb06a`),de=new e(`#dbe7ff`),et=new e(`#e9e5de`),w=new e(`#6d655f`),tt=[.05,.057,.066],nt=[.017,.022,.028],rt=[0,2,6],it=[.027,.032,.039],[at,ot,st,L]=[1.17,1.34,1.85,2.13],ct=1.2,R=Math.atan2(-.72,.34),lt=Math.PI*2,[z,C,V]=[new f,new f,new f],H=[new i(0,0,0,0),new i(0,0,0,0)],U=a.split(`vec3 gritBump`)[0],ut=t({py:-.5,pz:-.1,p0:-.36,p1:.2,p2:.12,p3:-.02,p4:.02,short:.1,handDown:0,hx:1,hy:.4,hz:2,curl:.8,hp:.6,fz:1,spread:.42,tail:-.9,earBack:.35,lid:.12,breathRate:1.6,breath:1.7}),dt={...x.leap,earBack:.7,jaw:0,curl:0,tail:.4},en={...x.leap,earBack:1,curl:.85,jaw:.1,tail:.5},W={transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},G=Math.tan(34*Math.PI/180),E=1.1,q=class{group;u={tWay:{value:null},uLit:{value:new i(1,0,1,0)},uLook:{value:new i(0,0,0,0)},uDrag:{value:new f(0,1,0)},uPixel:{value:1}};constructor(e,t,n){this.group=e.add(new u),this.u.tWay.value=t;let r=new y(e.keep(new g(E,40,24)),e.keep(new O({side:1,toneMapped:!1,uniforms:this.u,vertexShader:`varying vec3 vD, vW; void main(){ vD = position; vW = mat3(modelMatrix)*position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
        uniform sampler2D tWay; uniform vec4 uLit, uLook; uniform vec3 uDrag; varying vec3 vD, vW;
        ${U}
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
          vec2 p = vec2(-d.x, d.y)/max(1. + d.z, .05)/${G.toFixed(5)};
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
        }`})));r.frustumCulled=!1;let i=Math.min(n.length/8,e.low?1100:3200),[a,o]=[new Float32Array(i*3),new Float32Array(i*4)],s=new DataView(n.buffer,n.byteOffset);for(let e=0;e<i;e++){let[t,r]=[0,2].map(t=>(s.getUint16(e*8+t,!0)/65535*2.1-1.05)*G),i=1.08/(1+t*t+r*r);a.set([-2*t*i,2*r*i,(1-t*t-r*r)*i],e*3),o.set([n[e*8+5]/255,n[e*8+6]/255,n[e*8+7]/255,2**(-n[e*8+4]/20)],e*4)}let c=e.keep(new _);c.setAttribute(`position`,new h(a,3)),c.setAttribute(`aStar`,new h(o,4));let l=new b(c,e.keep(new O({...W,uniforms:this.u,vertexShader:`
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
        }`})));l.frustumCulled=!1,l.renderOrder=4,this.group.add(r,l)}show(e,t,n,r,i,a){let{group:o,u:s}=this;o.visible=!0,o.position.copy(e.camera.position),o.rotation.set(-r,n,0,`YXZ`),s.uLook.value.set(n,0,0,0),s.uLit.value.set(i,t,a,0),s.uDrag.value.set(0,1,0),s.uPixel.value=e.stage.inner.y/e.stage.height||1,e.alone(1)}rush(e,t,n,r,i){this.u.uLit.value.w=1,this.u.uDrag.value.set(t[0],t[1],e),this.u.uLook.value.set(this.u.uLook.value.x,n,r,i)}},T=8,tn=class{mesh;head=Array.from({length:T},()=>new i(0,0,0,0));tail=Array.from({length:T},()=>new i(0,0,0,0));kind=Array.from({length:T},()=>new i(0,0,0,0));time={value:0};constructor(e){let t=e.keep(new d),n=new Float32Array(174),r=[];for(let e=0;e<=28;e++){let t=(e/28)**1.7;n.set([-1,t,0,1,t,0],e*6),e<28&&r.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2)}t.setAttribute(`position`,new h(n,3)),t.setAttribute(`aId`,new s(Float32Array.from({length:T},(e,t)=>t),1)),t.setIndex(r),t.instanceCount=T,this.mesh=e.add(new y(t,e.keep(new O({...W,side:2,uniforms:{uHead:{value:this.head},uTail:{value:this.tail},uKind:{value:this.kind},uTime:this.time},vertexShader:`
        attribute float aId; uniform vec4 uHead[${T}], uTail[${T}], uKind[${T}];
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
        ${U}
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
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}put(e,t,n,r,i,a=0,o=0){this.head[e].set(t.x,t.y,t.z,r),this.tail[e].set(n.x,n.y,n.z,i),this.kind[e].set(a,e*.618%1,o,0),this.mesh.visible=!0}tick(e){this.time.value=e;for(let e of this.tail)e.w=0;this.mesh.visible=!1}},nn=class{mesh;tint={value:new i(0,0,0,0)};ray={value:new j(1,1)};constructor(e){this.mesh=e.add(new y(e.keep(new m(2,2)),e.keep(new O({...W,uniforms:{uTint:this.tint,uRay:this.ray},vertexShader:`uniform vec4 uTint; varying vec2 vP; void main(){ vP = position.xy; vec4 at = viewMatrix*vec4(modelMatrix[3].xyz, 1.); at.xy += position.xy*uTint.w; at.xyz *= .97; gl_Position = projectionMatrix*at; }`,fragmentShader:`
        uniform vec4 uTint; uniform vec2 uRay; varying vec2 vP;
        float beam(vec2 p, float thin, float reach){ return exp(-abs(p.y)*thin/(1. - .6*min(abs(p.x), 1.)))*exp(-abs(p.x)*reach); }
        void main(){
          float r = length(vP); if(r > 1.) discard;
          vec2 q = vec2(vP.x + vP.y, vP.y - vP.x)*.7071;
          float rays = beam(vP, 70., 3.)*1.2 + beam(vP.yx, 70., 3.) + (beam(q, 90., 8.) + beam(q.yx, 90., 8.))*.4;
          float a = exp(-r*r*300.)*3.2 + (exp(-r*9.)*.4 + exp(-r*3.4)*.05)*uRay.y + rays*uRay.x;
          gl_FragColor = vec4(uTint.rgb*a*smoothstep(1., .6, r), 1.);
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=13}put(e,t,n,r,i,a=1){this.mesh.visible=n>.01,this.mesh.position.set(e.x,e.y,e.z),this.tint.value.set(t.r*n,t.g*n,t.b*n,r),this.ray.value.set(i,a)}hide(){this.mesh.visible=!1}},Y=46,rn=class{mesh;u={uTip:{value:new i(0,0,0,1)},uAxis:{value:new f(0,1,0)},uTime:{value:0},uHeat:{value:0}};constructor(e){let t=e.keep(new d),n=[],r=[];for(let e=0;e<=14;e++)n.push(-1,e/14,0,1,e/14,0),e<14&&r.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);let i=o(5);t.setAttribute(`position`,new h(new Float32Array(n),3)),t.setAttribute(`aSeed`,new s(Float32Array.from({length:184},(e,t)=>t%4?i.next():(t/4+i.next())/Y),4)),t.setIndex(r),t.instanceCount=e.low?24:Y,this.mesh=e.add(new y(t,e.keep(new O({...W,side:2,uniforms:this.u,vertexShader:`
        attribute vec4 aSeed; uniform vec4 uTip; uniform vec3 uAxis; uniform float uTime; varying vec4 vP; varying float vFade;
        ${U}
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
        ${U}
        void main(){
          float s = clamp(vP.y, 0., 1.), wisp = grit(vec3(vP.x*1.1 + vP.w, vP.z*38. - uTime*24., vP.w));
          float k = (exp(-vP.x*vP.x*5.) - .007)*smoothstep(.12, .7, wisp)*smoothstep(0., .3, s)*pow(1. - s, .8);
          vec3 c = mix(vec3(1., .7, .34), vec3(1., .36, .07), smoothstep(.03, .1, vP.z));
          c = mix(c, vec3(.85, .13, .07), smoothstep(.09, .22, vP.z));
          gl_FragColor = vec4(c*k*vFade*uHeat*mix(2.6, 1.5, smoothstep(.03, .14, vP.z)), 1.);
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=11}put(e,t,n,r,i){this.mesh.visible=!0,this.u.uTip.value.set(e.x,e.y,e.z,n),this.u.uAxis.value.set(t.x,t.y,t.z),this.u.uTime.value=i,this.u.uHeat.value=r}};async function n(e){e.voice(`meteor-launch`,.49,()=>{let e=M(e=>46+90*Math.exp(-e/.04)),t=M(e=>260+1500*Math.min(1,e/.42)**1.6),[n,r]=[k(600),k(4200)];return v(.8,i=>e(i)*A(i,.002,.11)+n(N())*A(i,.001,.07)*2.4+(t(i)*.16+r(N())*.55)*A(i,.05,.16))}),e.voice(`meteor-ting`,.31,()=>ae(2350,1.3,[[1,1,1],[2.01,.42,.7],[3.02,.3,.45],[4.18,.16,.3]])),e.voice(`meteor-plunge`,.46,()=>{let e=M(e=>1750-1150*Math.min(1,e/.98)**1.3),[t,n,r]=[k(900),k(3600),k(240)];return v(1,(i,a)=>{let o=N(),s=.72+.28*Math.sin(lt*34*i);return(e(i)*.12*(1-a*.5)+(t(o)*1.5+n(o)*.5)*s*a**1.5+r(N())*3.6*a**2.4)*Math.min(1,(1-a)*60)})}),e.voice(`meteor-strike`,.51,()=>{let e=M(e=>30+84*Math.exp(-e/.045)),[t,n,r]=[k(330),k(5200),k(1300)];return v(1.6,(i,a)=>{let o=N(),s=Math.sin(Math.PI*Math.min(1,i/.75))**1.5;return e(i)*A(i,.001,.24)*1.2+o*A(i,4e-4,.012)*.8+t(o)*A(i,.002,.13)*3.2+(n(o)-r(o))*(.5*s+.12*(1-a)**2)})}),e.voice(`meteor-tsss`,.35,()=>{let[e,t]=[k(9e3),k(2600)];return v(.6,(n,r)=>{let i=N();return(e(i)-t(i))*(A(n,.004,.1)+.5*Math.sin(Math.PI*Math.min(1,r*1.6))*(.7+.3*Math.sin(n*210)))})}),e.voice(`meteor-phoo`,.31,()=>{let[e,t]=[k(2100),k(420)];return v(.3,(n,r)=>{let i=N();return(e(i)-t(i))*Math.sin(Math.PI*r)**.8})});let t=`./assets/duel/arts/art-meteor/`,[n,s]=await Promise.all([new c().loadAsync(`${t}sky.webp`),fetch(`${t}stars.bin`).then(e=>e.arrayBuffer())]);e.keep(n);let u=new q(e,n,new Uint8Array(s)),d=new tn(e),m=new rn(e),g=new P,b=new nn(e),W={uRim:{value:new i(.05,0,.02,0)},uWave:{value:new i(0,0,.03,0)},uSide:{value:new j(0,1)}},G=function(e,t){let[n,r]=e.low?[40,84]:[104,168],i=[],o=[];for(let e=0;e<=n;e++)for(let t=0;t<=r;t++){let a=.56*(e/n)**1.2,s=t/r*lt;if(i.push(Math.sin(s)*a,0,Math.cos(s)*a),e<n&&t<r){let[n,i]=[e*(r+1)+t,(e+1)*(r+1)+t];o.push(n,i,i+1,n,i+1,n+1)}}let s=e.keep(new _);s.setAttribute(`position`,new h(new Float32Array(i),3)),s.setAttribute(`normal`,new h(Float32Array.from(i,(e,t)=>+(t%3==1)),3)),s.setIndex(o);let c=e.keep(new p({roughness:.95,envMapIntensity:.9}));c.onBeforeCompile=n=>{Object.assign(n.uniforms,t,{uPet:{value:e.arena.spheres}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
      uniform vec4 uRim, uWave; uniform vec2 uSide; varying vec3 vDune; varying vec3 vOwn;
      ${U}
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
${a}`).replace(`#include <color_fragment>`,`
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
        totalEmissiveRadiance += vec3(1., .3, .06)*uRim.w*inner*smoothstep(.4, .8, mid*.6 + fine*.4)*1.6;`)},c.customProgramCacheKey=()=>`duel-dune`;let l=e.add(new y(s,c));return l.frustumCulled=!1,l.receiveShadow=!0,l}(e,W),E=o(23),T=Array.from({length:6},(e,t)=>({x:E.range(-.42,.42),high:E.range(.55,1.05),late:.02+.055*t+E.range(0,.03),long:E.range(.16,.3),size:E.range(.16,.3)}));function Y(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}function O(e,t,n,r){let i=r=>{let i=e*Math.sin(r)+t*Math.cos(r);return Math.min(n,Math.sqrt(Math.max(0,i*i+(S-.02)**2-e*e-t*t))-i)};return r.reduce((e,t)=>i(t)>i(e)+.015?t:e)}let an=(t,n,r,i,a,o,s,c,l,u,d,f=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:d*(.75+Math.random()*.5),size:s,grow:f,color:c,power:l,opacity:u,drag:2.4,spin:.8-Math.random()*1.6}),on=(e,t=!1)=>{e.ends(H,0);let{x:n,y:r,z:i,w:a}=H[1],[o,s]=t?[0,.86]:I(e)?[.88,.52]:[.7,.58];return{x:n-Math.sin(e.shown.yaw)*a*o,y:r+a*s,z:i-Math.cos(e.shown.yaw)*a*o}},Z=0;function sn(t,n,r,i=!1){for(Z+=t.dt*34*r*(.4+.6*e.rich);Z>1;Z--){let e=on(n,i);an(e.x+(Math.random()-.5)*.006,e.y+.016*n.size,e.z+(Math.random()-.5)*.006,(Math.random()-.5)*.03,.17+Math.random()*.1,(Math.random()-.5)*.03,.004*n.size,w,.24,.55,.75,3.6)}}function cn(e){let{me:t,t:n,view:r}=e,i=R+Math.PI,[a,o]=[Math.sin(i),Math.cos(i)],s=i+.6*r,c=Math.sin(n*71)*.0011+Math.sin(n*47)*8e-4;t.x=c,t.z=0,t.lift=ct+c,t.yaw=s,t.pitch=.5599999999999999,t.roll=(-.1+.02*Math.sin(n*39))*r,t.pose=en,t.tempo=40,t.blown=1;let l=[1.4,.3,5.4],u=[1.3,.2,-.4];return r>0?t.hands(1,l,u):t.hands(1,u,l),t.legs(1,[.5,.1+.1*Math.sin(n*60),-2.6],[.6,.3+.1*Math.sin(n*53),-2]),t.anim.signal.cheeks=.55+.45*Math.sin(n*74),t.anim.talk=.36+.3*Math.sin(n*91),t.anim.nuzzle.z=.05*Math.sin(n*66),t.wink=[.3+.14*Math.sin(n*58),.36+.14*Math.sin(n*63)],t.gaze.set(a*.25,ct+.027*t.size,o*.25),t.gazeWeight=2.86,[Math.sin(s)*Math.cos(.72),-Math.sin(.72),Math.cos(s)*Math.cos(.72)]}return{linger:1.7,play(t){g.back();let{me:n,you:i,t:a,dir:o,view:s,level:c,tall:p}=t,h=c-1,_=t.land[1],j=t.out===`dodge`,y=se([0,1],[at+.022,.26],[at+.095,1.7],[ot,1],[_+.045,.06],[_+.12,.42],[_+.32,1])(t),S=ie(t,e,{tint:de,glow:.005,dark:.74,ownOmen:!0,el:-.02});d.tick(y),u.group.visible=m.mesh.visible=G.visible=!1,b.hide();let[k,A]=t.from[t.i],[ae,v]=[Math.sin(o),Math.cos(o)],[M,N]=t.to[t.i],[P,w]=[n.grow,i.grow];if(a<at&&(n.pose=X(a,.28,.42)>.5?x.coil:ee.stand,n.tempo=3,n.gaze.set(n.shown.x+ae*.06,.6,n.shown.z+v*.06),n.anim.nuzzle.x=-.34),S<1){i.gaze.set(i.shown.x-ae*.05,.5,i.shown.z-v*.05),i.anim.nuzzle.x=-.2*X(a,.25,.45),a>=.5&&p&&(i.x+=ae*.1,i.z+=v*.1,g.hide(i)),a<.5&&e.frame(`omen`,[n],{az:o+s*.85,el:-.02,pad:p?.1:.32,up:p?-.1:-.04,ease:5,deep:.06});return}if(t.once(`pin`,!0,()=>n.aside(0,0,!0)),n.pinned=!0,i.pinned=a<L,a<ot){let r=Math.max(0,y-at),c=.23*P,l=P>1?O(k,A,c,[.95,1.4,.5,2].map(e=>o+s*e)):o+s*.95;r>0&&(n.tempo=9,n.pose=dt,n.lift=2.1*r+16*r*r,n.pitch=-1.3*X(r,0,.03),n.blown=-.8,n.hands(1,[.75,.5,5.2],[.95,.8,4.6]),n.legs(1,[.45,.1,-2.4],[.55,.3,-1.7]),n.gaze.set(k+ae*.3,9,A+v*.3)),u.show(e,a,l+Math.PI,.72,X(a,oe,oe+.1),.6),e.dim(.5);let d=Math.min(.62,n.lift),f=P>1?Math.min(c,le(k,A,l)-.04):c,m={x:k+Math.sin(l)*f,y:.014,z:A+Math.cos(l)*f},_=Math.min(1.28,2*Math.atan(Math.tan(p?.53:.39)*c/f));Y(`leap`,m,{x:k,y:.104*P+Math.max(0,d-.07*P)*.8,z:A},_,{ease:26,deep:9,focus:{x:k,y:.05+d,z:A}}),e.lamp(k+Math.sin(l)*.11,.09+d*.7,A+Math.cos(l)*.11,de,.014),i.x=i.z=0,g.hide(i),i.yaw=R,i.pose=x.rear,i.tempo=8,t.once(`launch`,r>0,()=>{e.sound(`meteor-launch`,1),e.shake(.9),e.jolt(.35+.15*h),e.kick(420,k,A,0,.75,.75);for(let t=0;t<16;t++)e.crown(36,k,A,.012+.0016*t,.3+.11*t+t%3*.1,1.05-.05*t);e.dust(9,k,A,0,.42,.2),e.dent(k,A,.034,1,0,1);for(let t=0;t<16*e.rich+4;t++){let e=t*2.4;an(k+Math.sin(e)*.012,.008+.012*t,A+Math.cos(e)*.012,Math.sin(e)*.22,.3+.1*t,Math.cos(e)*.22,.011,et,.1,.3,.5)}});return}if(a<st){let n=R+Math.PI,o=p?.5:.34,c=ot+.1,m=l((a-c-.05)/(st-c-.05))**1.5,g=X(m,.35,.6),_=.2*(w-1);i.x=Math.sin(R)*_,i.z=Math.cos(R)*_,i.yaw=R+.12*s,i.pose=x.rear,i.tempo=5,i.pitch=-.1*g,i.blown=.6*g,i.anim.signal.shiver=g,cn(t);let j=.3+.045*(w-1);V.set(Math.sin(n)*j,p?.022:.026,Math.cos(n)*j),z.set(V.x-Math.sin(n)*Math.cos(o),V.y+Math.sin(o),V.z-Math.cos(n)*Math.cos(o)),Y(`sky`,V,z,p?1.12:.8,{ease:30,deep:30,focus:z}),u.show(e,a,R,p?.62:.5,r(.75,1,X(a,ot,ot+.2)),1);let y=(e,t,n,r)=>{let i=R-e;return r.set(V.x+Math.sin(i)*Math.cos(t)*n,V.y+Math.sin(t)*n,V.z+Math.cos(i)*Math.cos(t)*n)},[S,B,ee,te]=p?[.21,.9,-.04,.4+.08*(w-1)]:[.56,.62,-.05,.3+.08*(w-1)],I=r(.98,.55,m),K=y(r(S,ee,m),r(B,te,m),I,C),D=y(S+(S-ee)*.2,B+(B-te)*.2,.98,new f);i.gaze.copy(K),i.anim.nuzzle.x=-.3*(1-m*.6);let ne=J(a,c-.05,c+.03,c+.05,c+.22),re=X(a,c-.05,c+.08);b.put(K,a<c+.12?de:F,.7*re+1.5*ne+.9*m,I*r(.2,.3,m)*(.6+.6*re),.2*re+1.1*ne+.35*m),m>.002&&d.put(1,K,z.copy(D).sub(K),it[h]*I*r(.34,1.15,m),1.5*X(a,c+.04,c+.12));for(let[e,t]of T.entries()){if(e>=rt[h])break;let n=l((a-c-.04-t.late)/.3);if(n<=0||n>=1)continue;let[r,i]=[t.x*(p?.6:1.4)+.2-.34*n,t.high*(p?1:.7)-.36*n],o=y(r,i,1,new f);d.put(2+e,o,y(r+t.long*.9,i+t.long,1,new f).sub(o),it[h]*t.size,.9*Math.sin(Math.PI*n),0,.5)}e.moonlight(1,R-.95),e.dim(r(.8,.3,m)),e.lamp(i.x+Math.sin(R-.4)*.12*w,r(.2,.14,m)*w,i.z+Math.cos(R-.4)*.12*w,F,(.002+.14*m)*w*w),t.once(`ting`,a>c-.03,()=>e.sound(`meteor-ting`,1)),t.once(`plunge`,a>c+.12,()=>e.sound(`meteor-plunge`,1)),t.once(`gulp`,m>.4,()=>e.sound(`gasp`,.8)),a<c+.12&&e.hush();return}if(a<L){let i=(a-st)/(L-st),o=R+Math.PI,[c,l]=[Math.sin(o),Math.cos(o)],[f,g,_]=cn(t),j=.2*r(.2,1,n.size)*(I(n)?1.12:1)*r(1.04,.96,i),y=ct+.027*n.size;V.set(c*j,y+.02,l*j),z.set(0,y+(p?.012:.004),0),Y(`dive`,V,z,p?.94:.6,{ease:24,deep:9,focus:n.shown.lift>.5?n.anim.headWorld:z,roll:.42*s}),u.show(e,a,R,.62,.95,.4),u.rush(7,[.45*s,.9],.3*s,.3,.5);let x=.092*n.size*(I(n)?1.15:1);C.set(n.shown.x+f*x,y+g*x,_*x),m.put(C,{x:-f,y:-g,z:-_},n.size*(I(n)?1.14:1),1,a),b.put(C,F,.8,.07*n.size,0,1.6);let S=on(n);d.put(1,{x:S.x,y:S.y,z:S.z},{x:-f*.6,y:-g*.6,z:-_*.6},it[h]*n.size,.7),e.moonlight(1,R+1.2*s),e.dim(.4),e.lamp(f*.1+c*.05,y+g*.1,_*.1+l*.05,F,.012*(.9+.1*Math.sin(a*83))),t.once(`ember${Math.floor(i*9)}`,!0,()=>{for(let t=0;t<7*e.rich+2;t++){let t=Math.random()*lt;e.motes.add({kind:`spark`,x:f*.06+l*Math.sin(t)*.034,y:y+g*.06+Math.cos(t)*.034,z:_*.06-c*Math.sin(t)*.034,vx:-f*1.7,vy:-g*1.7,vz:-_*1.7,life:.14+Math.random()*.12,size:.0011,color:F,power:5,fall:0,drag:0})}});return}let H=Math.atan2(M-t.from[t.j][0],N-t.from[t.j][1]);if(a<_-.018){let o=l((a-L)/(_-.018-L)),s=t.still?r(1,.8,o):r(1.35,.3,o**1.15);t.once(`back`,!0,()=>{i.place(...t.from[t.j],e.arena.ground),i.grow=w}),V.set(M+Math.sin(H)*s*.34,s,N+Math.cos(H)*s*.34),z.set(r(M,t.from[t.j][0],.5),0,r(N,t.from[t.j][1],.5)),Y(`down`,V,z,p?1.12:.9,{ease:40,deep:9,focus:z});let c=new f().subVectors(z,V).normalize(),u=new f(-Math.sin(H),0,-Math.cos(H));u.addScaledVector(c,-u.dot(c)).normalize(),C.copy(V).addScaledVector(c,.2).addScaledVector(u,(p?-.05:-.035)-(t.still?.02:0)),n.x=C.x,n.z=C.z,n.lift=C.y-.027*n.size,n.yaw=H+Math.PI,n.pitch=1.05,n.pose=en,n.tempo=40,n.blown=1,n.hands(1,[.3,-.2,5.4],[1.6,.8,-.6]),n.legs(1,[.8,.1+.1*Math.sin(a*60),-2.4],[.9,.3+.1*Math.sin(a*53),-1.8]),n.gazeWeight=0,i.pose=x.rear,i.tempo=6,i.gaze.copy(n.anim.headWorld),i.anim.talk=.6,m.put(z.copy(C).addScaledVector(c,-.02*n.size),u.copy(c).negate(),n.size*1.05,.9,a),e.dim(r(.62,.1,o)),e.alone(1),e.lamp(C.x+c.x*.22,C.y+c.y*.22,C.z+c.z*.22,F,r(.05,.12,o)),t.once(`eek`,a>L+.05,()=>e.sound(`squeal`,.7));return}let U=y-_,E=_+.34,q=tt[h]*r(.8,1,n.size)*(j?.8:1),[tn,nn]=ue(w,t.from[t.j],M,N),[rn,Z]=ue(w,t.to[t.j],M,N),ln=(a<E?p?[.55,.75,.95,1.15]:[1.35,1.75,1]:j?p?[2.3,2.6,2,1.7]:[1.35,1.75,1]:p?P>1?[2.4,2.65,2.9,2.15]:[2.72,2.95,3.1,2.5]:[1.95,2.2,1.65]).map(e=>o+s*e),un=a<E?O((M+tn)/2,(N+nn)/2,.36,ln):O((M+rn)/2,(N+Z)/2,.36,ln);B(t,`me`,1),G.visible=!0,G.position.set(M,0,N);let dn=X(U,0,.03),Q=Math.max(0,U);W.uRim.value.set(q*r(.4,1,K(U,0,.08)),.0095*r(.85,1.25,h/2)*dn,q*.3,Math.exp(-Q*2.6)*dn),W.uWave.value.set(.02+1.05*Q,nt[h]*dn*Math.exp(-Q*3.4),.016+.07*Q,Q),W.uSide.value.set(Math.sin(un),Math.cos(un)),j||function(t,n,r,i){let{me:a,t:o,view:s}=t,[c,l,u]=t.to[t.i],f=r+.34,p=r+.6,m=r+.8,h=X(o,m,m+.07),g=X(o,p,p+.1),_=X(o,t.seconds-.04,t.seconds+.06);a.x=c,a.z=l,a.yaw=u+(o<f?.3:(t.tall?1.7:.9)*g)*s*(1-_),a.tempo=o<r+.05?16:4.5,a.pose=h>.3?x.plop:ut;let j=J(n,r-.02,r,r+.12,r+.4);a.lift=-.004*a.size*j+.018*te(o,m-.1,m+.05);let y=1-X(o,m-.1,m),[b,S]=[Math.sin(a.shown.yaw),Math.cos(a.shown.yaw)],B=s>0?`R`:`L`,ee=B===`R`?1:-1;z.set(c+b*.045*a.size+S*ee*.012,.003,l+S*.045*a.size-b*ee*.012);let I=re(a,z,B),K=[2.8,.4,-.6];B===`R`?a.hands(y,I,K):a.hands(y,K,I);let D=on(a),ne=g*(1-h);if(V.copy(e.camera.position),o<f){let e=X(o,r+.2,r+.34);a.anim.overlay.nod=.5*(1-e)-.12*e,a.gaze.copy(V)}else a.gaze.set(t.you.shown.x,.06,t.you.shown.z).lerp(z.set(c+Math.sin(i)*.2,.09,l+Math.cos(i)*.2),g),a.anim.overlay.nod=-.1*(1-g);a.gazeWeight=1,a.anim.signal.sniff=+(o>p-.1&&h<.5),a.wink=h>.5?[1,1]:ne>.3?[0,0]:[.28,.28],a.anim.talk=h>.5?.7:.55*ne;let k=1-h;if(k>.02&&o>r+.12){let e=.8+.2*Math.sin(o*53)*Math.sin(o*31);d.put(0,D,{x:-b*.008,y:.04*a.size*e*k,z:-S*.008},.0076*a.size,1.3*k,1)}sn(t,a,o<m?1:.4),t.once(`sniff`,o>p,()=>e.sound(`squeak`,.5)),t.once(`tsss`,o>m+.05,()=>{e.sound(`meteor-tsss`,1),e.sound(`plop`,.8),e.shake(.25),e.dent(D.x,D.z,.018,.7,a.shown.yaw,.9),e.kick(30,D.x,D.z,0,.3,.3);for(let t=0;t<12*e.rich+5;t++){let e=t*2.4;an(D.x+Math.sin(e)*.012,.008,D.z+Math.cos(e)*.012,Math.sin(e)*.24,.12+Math.random()*.2,Math.cos(e)*.24,.0062,et,.36,.55,.7)}})}(t,y,_,un),t.out===`hit`?ce(t,e,y,_+.05,{k:1,style:`flung`,high:.06+.012*h,up:t.seconds+.3}):t.out===`block`?ne(t,e,y,_+.05):(D(t,e,y,_),function(t,n){let{me:r,you:i,t:a}=t,[o,s,c]=t.to[t.i],l=n+.72,u=X(a,l,l+.05),f=X(a,t.seconds-.1,t.seconds);r.x=o,r.z=s,r.yaw=c,r.pose=x.dive,r.tempo=a<n+.05?16:6,r.buried=!0,r.pitch=(Math.PI/2+.12*Math.sin(a*17)*(1-.7*u))*(1-f),r.roll=.1*Math.sin(a*13+1)*(1-f),r.lift=.012*r.size*(1-f);let p=a*25,m=Math.sin(p);r.legs(1-f,[.8,.4+m,-2.4],[.8,.4-m,-2.4]),r.gazeWeight=0;let h=on(r,!0),g=.8+.2*Math.sin(a*53)*Math.sin(a*31);if(u<.98&&a>n+.12){let e=J(a,l-.06,l,l+.04,l+.1),[t,n]=[o-i.shown.x,s-i.shown.z],c=Math.max(.01,Math.hypot(t,n));d.put(0,h,{x:t/c*.05*e,y:.052*r.size*g*(1-u),z:n/c*.05*e},.0095*r.size,1.5*(1-u),1)}sn(t,r,u?1.2:.3,!0);let _=X(a,n+.4,n+.62),[j,y]=[o-i.x,s-i.z],b=Math.max(.01,Math.hypot(j,y)),S=Math.max(0,b-(.072*r.size+.05*i.size))*_*(1-f);if(i.x+=j/b*S,i.z+=y/b*S,i.yaw=Math.atan2(j,y),_>.05){i.pose=x.rear,i.tempo=4,i.gaze.set(h.x,h.y+.02,h.z),i.anim.nuzzle.z=.22*Math.sin(a*9)*(1-X(a,l-.18,l-.1));let e=J(a,l-.16,l-.03,l-.02,l+.03);i.anim.signal.cheeks=e,i.anim.talk=.35*J(a,l-.02,l,l+.08,l+.14),i.anim.overlay.nod=-.2*e+.12*J(a,l-.02,l,l+.06,l+.2)}t.once(`phoo`,a>l-.05,()=>{e.sound(`meteor-phoo`,1);let[t,n]=[i.anim.mouthWorld,i.anim.headForward];for(let e=0;e<7;e++)an(t.x,t.y,t.z,n.x*(.5+Math.random()*.4),.05+Math.random()*.05,n.z*(.5+Math.random()*.4),.003,et,.3,.26,.28)})}(t,_));let er=Math.exp(-Math.max(0,a-_)*7);e.lamp(M,.05+.1*er,N,F,.0042*(.85+.15*Math.sin(a*47))*(1-.6*X(a,E,t.seconds))+.06*er),e.dim(.5*(1-X(a,E+.1,t.seconds))),t.once(`strike`,a>=_-.018,()=>{e.motes.sweep(),e.sound(`meteor-strike`,1),e.shake(1.2),e.jolt(.75+.12*h),e.arena.excite=1,e.stain(`burn`,M,N,q*.9,.55),e.dent(M,N,q*.95,1.4);for(let t=0;t<12;t++)e.crown(24+8*h,M,N,q*(.6+.04*t),(.35+.1*t)*(1+.13*h),1.15-.05*t);e.kick(200+60*h,M,N,0,1.1,1),e.dust(9,M,N,0,.55,.24),e.ring(M,N,F,{speed:1.5,far:.6,power:2.2,wide:.05,push:1});for(let t=0;t<34*e.rich+8;t++){let n=t*2.4+(Math.cos(t*2.4-un)>.15?Math.PI:0),r=.3+Math.random()*.9;e.motes.add({kind:`spark`,x:M,y:.012,z:N,vx:Math.sin(n)*r,vy:.5+Math.random()*1.2,vz:Math.cos(n)*r,life:.5+Math.random()*.5,size:.0011,color:F,power:6,fall:2.6,drag:.6})}});let tr=Math.floor(Q*34);if(t.once(`spray${tr}`,tr>0&&tr<11,()=>{let t=.02+1.05*Q;for(let n=0;n<14;n++){let r=n/14*lt+tr,[i,a]=[M+Math.sin(r)*t,N+Math.cos(r)*t];Math.hypot(i,a)<.36-.02&&e.kick(7+2*h,i,a,r,.55,.42,.7)}}),a<E){let t=Math.exp(-Math.max(0,a-_)*9);d.put(1,{x:M,y:.05,z:N},z.set(Math.sin(H)*.5,1.5,Math.cos(H)*.5),it[h]*(.8+1.4*(1-t)),1.5*t),b.put({x:M,y:.05,z:N},F,7*Math.exp(-Math.max(0,a-_)*26),.3,.3,6);let n=[[M,.05*P,N,.06*P],[tn,.05*w,nn,.05*w]];e.frame(`crash`,n,{az:un,el:.1,pad:p?.02:.16,up:p?-.12:-.08,ease:5,deep:.16});return}t.once(`clear`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep();for(let t=0;t<20*e.rich+6;t++){let e=t*2.4,n=.12+t%4*.05,[r,i]=[M+Math.sin(e)*n,N+Math.cos(e)*n];Math.hypot(r-V.x,i-V.z)>.1&&an(r,.012+t%3*.012,i,Math.sin(e)*.16,.05,Math.cos(e)*.16,.026,et,.16,.3,.9,2.2)}});let nr=n.anim.headWorld,$=on(n,j),rr=j?[[$.x,$.y+.025*P,$.z,.018*P],[M,.02*P,N,(I(n)?.046:.035)*P]]:[[M,.05*n.size,N,(I(n)?.062:.05)*n.size*(p?r(1,1.1,P-1):1)],[$.x,$.y+.014,$.z,p?.008:.02]],ir=j?[[i.shown.x,.055*i.size,i.shown.z,(I(i)?.07:.052)*i.size]]:[[r(M,rn,p?.88:.96),.03*w+(t.out===`block`?.06*(w-1):0)+i.shown.lift*(p?.8:.95),r(N,Z,p?.88:.96),(p?I(i)?.052:.038:.046)*i.size]];e.frame(`end`,[...rr,...ir],{az:un,el:p?.33+.2*(P-1):.16,pad:p?.03:.12,ease:6,deep:.16,focus:j?{x:$.x,y:$.y,z:$.z}:nr})},after(t,n,r){return g.back(),d.tick(n),G.visible=n<.9,W.uRim.value.y*=1-Math.min(1,t.dt*3.4),W.uRim.value.w=0,W.uWave.value.y=0,r>.8&&sn(t,t.me,.3),t.once(`cool${Math.floor(n*5)}`,!0,()=>e.fade(`burn`,.9)),!0},rest(){g.back(),u.group.visible=m.mesh.visible=G.visible=d.mesh.visible=!1,b.hide(),Z=0}}}export{n as default};