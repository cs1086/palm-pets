import{Ai as o,Al as m,Bi as nn,Ca as r,Dl as i,Ei as a,Gr as e,Ml as s,Ri as c,Rr as l,Sa as u,_i as d,di as f,gi as p,gs as t,la as h,ma as g,na as j,or as v,xa as y,zr as b}from"./index-DLGCHhqw.js";import{b as x}from"./show-DO2624Lg.js";import{t as S}from"./sim-CBiB0A1k.js";import{B,C,D as ee,F as T,J,K as te,L,N,V as ne,Y,Z,_,d as re,g as M,h as O,o as ie,q as ae,v as P,w as F,z as oe}from"./arts-CKmjIjum.js";import{r as I}from"./duel-BxiIx9M5.js";import{n as se,t as ce}from"./room-DBKebsre.js";var D=new e(`#ffb06a`),le=new e(`#dbe7ff`),ue=new e(`#e9e5de`),R=new e(`#6d655f`),de=[.05,.057,.066],et=[.017,.022,.028],tt=[0,2,6],nt=[.027,.032,.039],[rt,it,at,z]=[1.17,1.34,1.85,2.13],ot=1.2,w=Math.atan2(-.72,.34),st=Math.PI*2,[V,H,U]=[new u,new u,new u],W=[new r(0,0,0,0),new r(0,0,0,0)],G=v.split(`vec3 gritBump`)[0],ct=t({py:-.5,pz:-.1,p0:-.36,p1:.2,p2:.12,p3:-.02,p4:.02,short:.1,handDown:0,hx:1,hy:.4,hz:2,curl:.8,hp:.6,fz:1,spread:.42,tail:-.9,earBack:.35,lid:.12,breathRate:1.6,breath:1.7}),lt={...x.leap,earBack:.7,jaw:0,curl:0,tail:.4},ut={...x.leap,earBack:1,curl:.85,jaw:.1,tail:.5},K={transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},q=Math.tan(34*Math.PI/180),E=1.1,k=class{group;u={tWay:{value:null},uLit:{value:new r(1,0,1,0)},uLook:{value:new r(0,0,0,0)},uDrag:{value:new u(0,1,0)},uPixel:{value:1}};constructor(e,t,n){this.group=e.add(new f),this.u.tWay.value=t;let r=new a(e.keep(new h(E,40,24)),e.keep(new j({side:1,toneMapped:!1,uniforms:this.u,vertexShader:`varying vec3 vD, vW; void main(){ vD = position; vW = mat3(modelMatrix)*position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`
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
        }`})));r.frustumCulled=!1;let i=Math.min(n.length/8,e.low?1100:3200),[o,s]=[new Float32Array(i*3),new Float32Array(i*4)],c=new DataView(n.buffer,n.byteOffset);for(let e=0;e<i;e++){let[t,r]=[0,2].map(t=>(c.getUint16(e*8+t,!0)/65535*2.1-1.05)*q),i=1.08/(1+t*t+r*r);o.set([-2*t*i,2*r*i,(1-t*t-r*r)*i],e*3),s.set([n[e*8+5]/255,n[e*8+6]/255,n[e*8+7]/255,2**(-n[e*8+4]/20)],e*4)}let u=e.keep(new b);u.setAttribute(`position`,new l(o,3)),u.setAttribute(`aStar`,new l(s,4));let d=new nn(u,e.keep(new j({...K,uniforms:this.u,vertexShader:`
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
        }`})));d.frustumCulled=!1,d.renderOrder=4,this.group.add(r,d)}show(e,t,n,r,i,a){let{group:o,u:s}=this;o.visible=!0,o.position.copy(e.camera.position),o.rotation.set(-r,n,0,`YXZ`),s.uLook.value.set(n,0,0,0),s.uLit.value.set(i,t,a,0),s.uDrag.value.set(0,1,0),s.uPixel.value=e.stage.inner.y/e.stage.height||1,e.alone(1)}rush(e,t,n,r,i){this.u.uLit.value.w=1,this.u.uDrag.value.set(t[0],t[1],e),this.u.uLook.value.set(this.u.uLook.value.x,n,r,i)}},X=8,dt=class{mesh;head=Array.from({length:X},()=>new r(0,0,0,0));tail=Array.from({length:X},()=>new r(0,0,0,0));kind=Array.from({length:X},()=>new r(0,0,0,0));time={value:0};constructor(e){let t=e.keep(new d),n=new Float32Array(174),r=[];for(let e=0;e<=28;e++){let t=(e/28)**1.7;n.set([-1,t,0,1,t,0],e*6),e<28&&r.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2)}t.setAttribute(`position`,new l(n,3)),t.setAttribute(`aId`,new p(Float32Array.from({length:X},(e,t)=>t),1)),t.setIndex(r),t.instanceCount=X,this.mesh=e.add(new a(t,e.keep(new j({...K,side:2,uniforms:{uHead:{value:this.head},uTail:{value:this.tail},uKind:{value:this.kind},uTime:this.time},vertexShader:`
        attribute float aId; uniform vec4 uHead[${X}], uTail[${X}], uKind[${X}];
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
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}put(e,t,n,r,i,a=0,o=0){this.head[e].set(t.x,t.y,t.z,r),this.tail[e].set(n.x,n.y,n.z,i),this.kind[e].set(a,e*.618%1,o,0),this.mesh.visible=!0}tick(e){this.time.value=e;for(let e of this.tail)e.w=0;this.mesh.visible=!1}},en=class{mesh;tint={value:new r(0,0,0,0)};ray={value:new y(1,1)};constructor(e){this.mesh=e.add(new a(e.keep(new c(2,2)),e.keep(new j({...K,uniforms:{uTint:this.tint,uRay:this.ray},vertexShader:`uniform vec4 uTint; varying vec2 vP; void main(){ vP = position.xy; vec4 at = viewMatrix*vec4(modelMatrix[3].xyz, 1.); at.xy += position.xy*uTint.w; at.xyz *= .97; gl_Position = projectionMatrix*at; }`,fragmentShader:`
        uniform vec4 uTint; uniform vec2 uRay; varying vec2 vP;
        float beam(vec2 p, float thin, float reach){ return exp(-abs(p.y)*thin/(1. - .6*min(abs(p.x), 1.)))*exp(-abs(p.x)*reach); }
        void main(){
          float r = length(vP); if(r > 1.) discard;
          vec2 q = vec2(vP.x + vP.y, vP.y - vP.x)*.7071;
          float rays = beam(vP, 70., 3.)*1.2 + beam(vP.yx, 70., 3.) + (beam(q, 90., 8.) + beam(q.yx, 90., 8.))*.4;
          float a = exp(-r*r*300.)*3.2 + (exp(-r*9.)*.4 + exp(-r*3.4)*.05)*uRay.y + rays*uRay.x;
          gl_FragColor = vec4(uTint.rgb*a*smoothstep(1., .6, r), 1.);
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=13}put(e,t,n,r,i,a=1){this.mesh.visible=n>.01,this.mesh.position.set(e.x,e.y,e.z),this.tint.value.set(t.r*n,t.g*n,t.b*n,r),this.ray.value.set(i,a)}hide(){this.mesh.visible=!1}},A=46,tn=class{mesh;u={uTip:{value:new r(0,0,0,1)},uAxis:{value:new u(0,1,0)},uTime:{value:0},uHeat:{value:0}};constructor(e){let t=e.keep(new d),n=[],r=[];for(let e=0;e<=14;e++)n.push(-1,e/14,0,1,e/14,0),e<14&&r.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);let i=s(5);t.setAttribute(`position`,new l(new Float32Array(n),3)),t.setAttribute(`aSeed`,new p(Float32Array.from({length:184},(e,t)=>t%4?i.next():(t/4+i.next())/A),4)),t.setIndex(r),t.instanceCount=e.low?24:A,this.mesh=e.add(new a(t,e.keep(new j({...K,side:2,uniforms:this.u,vertexShader:`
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
        }`})))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=11}put(e,t,n,r,i){this.mesh.visible=!0,this.u.uTip.value.set(e.x,e.y,e.z,n),this.u.uAxis.value.set(t.x,t.y,t.z),this.u.uTime.value=i,this.u.uHeat.value=r}};async function n(e){e.voice(`meteor-launch`,.15,F(.8,[`pad`,0,1,.85],[`husk`,24,.29],[`air`,35,.78,.72])),e.voice(`meteor-ting`,.082,F(1.3,[`coin`,0,.55,.76],[`bell`,17,.73,.79],[`air`,79,.21,.65])),e.voice(`meteor-plunge`,.134,F(1,[`air`,0,.18,.66],[`sand`,163,.17,.62],[`air`,326,.46,.63],[`sand`,560,.45,.65],[`air`,688,.95,.66])),e.voice(`meteor-strike`,.16,()=>{let e=C(e=>136+60*Math.exp(-e/.045)),[t,n,r]=[M(330),M(2250),M(700)];return _(1.6,(i,a)=>{let o=P(),s=Math.sin(Math.PI*Math.min(1,i/.75))**1.5;return e(i)*O(i,.002,.09)*1.2+o*O(i,4e-4,.012)*.8+t(o)*O(i,.002,.13)*3.2+(n(o)-r(o))*(.5*s+.12*(1-a)**2)})}),e.voice(`meteor-tsss`,.16,()=>{let[e,t]=[M(1660),M(405)];return _(.6,(n,r)=>{let i=P();return(e(i)-t(i))*(O(n,.004,.1)+.5*Math.sin(Math.PI*Math.min(1,r*1.6))*(.7+.3*Math.sin(n*210)))})}),e.voice(`meteor-phoo`,.16,()=>{let[e,t]=[M(2100),M(420)];return _(.3,(n,r)=>{let i=P();return(e(i)-t(i))*Math.sin(Math.PI*r)**.8})});let t=`./assets/duel/arts/art-meteor/`,[n,c]=await Promise.all([new g().loadAsync(`${t}sky.webp`),fetch(`${t}stars.bin`).then(e=>e.arrayBuffer())]);e.keep(n);let d=new k(e,n,new Uint8Array(c)),f=new dt(e),p=new tn(e),h=new I,j=new en(e),K={uRim:{value:new r(.05,0,.02,0)},uWave:{value:new r(0,0,.03,0)},uSide:{value:new y(0,1)}},q=function(e,t){let[n,r]=e.low?[40,84]:[104,168],i=[],s=[];for(let e=0;e<=n;e++)for(let t=0;t<=r;t++){let a=.56*(e/n)**1.2,o=t/r*st;if(i.push(Math.sin(o)*a,0,Math.cos(o)*a),e<n&&t<r){let[n,i]=[e*(r+1)+t,(e+1)*(r+1)+t];s.push(n,i,i+1,n,i+1,n+1)}}let c=e.keep(new b);c.setAttribute(`position`,new l(new Float32Array(i),3)),c.setAttribute(`normal`,new l(Float32Array.from(i,(e,t)=>+(t%3==1)),3)),c.setIndex(s);let u=e.keep(new o({roughness:.95,envMapIntensity:.9}));u.onBeforeCompile=n=>{Object.assign(n.uniforms,t,{uPet:{value:e.arena.spheres}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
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
${v}`).replace(`#include <color_fragment>`,`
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
        totalEmissiveRadiance += vec3(1., .3, .06)*uRim.w*inner*smoothstep(.4, .8, mid*.6 + fine*.4)*1.6;`)},u.customProgramCacheKey=()=>`duel-dune`;let d=e.add(new a(c,u));return d.frustumCulled=!1,d.receiveShadow=!0,d}(e,K),E=s(23),X=Array.from({length:6},(e,t)=>({x:E.range(-.42,.42),high:E.range(.55,1.05),late:.02+.055*t+E.range(0,.03),long:E.range(.16,.3),size:E.range(.16,.3)}));function A(t,n,r,i,a={}){let[o,s,c]=[n.x-r.x,n.y-r.y,n.z-r.z],l=Math.hypot(o,s,c);e.film(t,{x:r.x,y:r.y,z:r.z,az:Math.atan2(o,c),el:Math.asin(s/l),w:.01,h:2*l*Math.tan(i/2),near:l,...a})}function nn(e,t,n,r){let i=r=>{let i=e*Math.sin(r)+t*Math.cos(r);return Math.min(n,Math.sqrt(Math.max(0,i*i+(S-.02)**2-e*e-t*t))-i)};return r.reduce((e,t)=>i(t)>i(e)+.015?t:e)}let rn=(t,n,r,i,a,o,s,c,l,u,d,f=3)=>e.motes.add({kind:`soft`,x:t,y:n,z:r,vx:i,vy:a,vz:o,life:d*(.75+Math.random()*.5),size:s,grow:f,color:c,power:l,opacity:u,drag:2.4,spin:.8-Math.random()*1.6}),an=(e,t=!1)=>{e.ends(W,0);let{x:n,y:r,z:i,w:a}=W[1],[o,s]=t?[0,.86]:L(e)?[.88,.52]:[.7,.58];return{x:n-Math.sin(e.shown.yaw)*a*o,y:r+a*s,z:i-Math.cos(e.shown.yaw)*a*o}},on=0;function sn(t,n,r,i=!1){for(on+=t.dt*34*r*(.4+.6*e.rich);on>1;on--){let e=an(n,i);rn(e.x+(Math.random()-.5)*.006,e.y+.016*n.size,e.z+(Math.random()-.5)*.006,(Math.random()-.5)*.03,.17+Math.random()*.1,(Math.random()-.5)*.03,.004*n.size,R,.24,.55,.75,3.6)}}function cn(e){let{me:t,t:n,view:r}=e,i=w+Math.PI,[a,o]=[Math.sin(i),Math.cos(i)],s=i+.6*r,c=Math.sin(n*71)*.0011+Math.sin(n*47)*8e-4;t.x=c,t.z=0,t.lift=ot+c,t.yaw=s,t.pitch=.5599999999999999,t.roll=(-.1+.02*Math.sin(n*39))*r,t.pose=ut,t.tempo=40,t.blown=1;let l=[1.4,.3,5.4],u=[1.3,.2,-.4];return r>0?t.hands(1,l,u):t.hands(1,u,l),t.legs(1,[.5,.1+.1*Math.sin(n*60),-2.6],[.6,.3+.1*Math.sin(n*53),-2]),t.anim.signal.cheeks=.55+.45*Math.sin(n*74),t.anim.talk=.36+.3*Math.sin(n*91),t.anim.nuzzle.z=.05*Math.sin(n*66),t.wink=[.3+.14*Math.sin(n*58),.36+.14*Math.sin(n*63)],t.gaze.set(a*.25,ot+.027*t.size,o*.25),t.gazeWeight=2.86,[Math.sin(s)*Math.cos(.72),-Math.sin(.72),Math.cos(s)*Math.cos(.72)]}return{linger:1.7,play(t){h.back();let{me:n,you:r,t:a,dir:o,view:s,level:c,tall:l}=t,g=c-1,v=t.land[1],y=t.out===`dodge`,b=J([0,1],[rt+.022,.26],[rt+.095,1.7],[it,1],[v+.045,.06],[v+.12,.42],[v+.32,1])(t),S=re(t,e,{tint:le,glow:.005,dark:.74,ownOmen:!0,el:-.02});f.tick(b),d.group.visible=p.mesh.visible=q.visible=!1,j.hide();let[C,_]=t.from[t.i],[M,O]=[Math.sin(o),Math.cos(o)],[P,F]=t.to[t.i],[I,R]=[n.grow,r.grow];if(a<rt&&(n.pose=Z(a,.28,.42)>.5?x.coil:ee.stand,n.tempo=3,n.gaze.set(n.shown.x+M*.06,.6,n.shown.z+O*.06),n.anim.nuzzle.x=-.34),S<1){r.gaze.set(r.shown.x-M*.05,.5,r.shown.z-O*.05),r.anim.nuzzle.x=-.2*Z(a,.25,.45),a>=.5&&l&&(r.x+=M*.1,r.z+=O*.1,h.hide(r)),a<.5&&e.frame(`omen`,[n],{az:o+s*.85,el:-.02,pad:l?.1:.32,up:l?-.1:-.04,ease:5,deep:.06});return}if(t.once(`pin`,!0,()=>n.aside(0,0,!0)),n.pinned=!0,r.pinned=a<z,a<it){let i=Math.max(0,b-rt),c=.23*I,u=I>1?nn(C,_,c,[.95,1.4,.5,2].map(e=>o+s*e)):o+s*.95;i>0&&(n.tempo=9,n.pose=lt,n.lift=2.1*i+16*i*i,n.pitch=-1.3*Z(i,0,.03),n.blown=-.8,n.hands(1,[.75,.5,5.2],[.95,.8,4.6]),n.legs(1,[.45,.1,-2.4],[.55,.3,-1.7]),n.gaze.set(C+M*.3,9,_+O*.3)),d.show(e,a,u+Math.PI,.72,Z(a,ie,ie+.1),.6),e.dim(.5);let f=Math.min(.62,n.lift),p=I>1?Math.min(c,se(C,_,u)-.04):c,m={x:C+Math.sin(u)*p,y:.014,z:_+Math.cos(u)*p},j=Math.min(1.28,2*Math.atan(Math.tan(l?.53:.39)*c/p));A(`leap`,m,{x:C,y:.104*I+Math.max(0,f-.07*I)*.8,z:_},j,{ease:26,deep:9,focus:{x:C,y:.05+f,z:_}}),e.lamp(C+Math.sin(u)*.11,.09+f*.7,_+Math.cos(u)*.11,le,.014),r.x=r.z=0,h.hide(r),r.yaw=w,r.pose=x.rear,r.tempo=8,t.once(`launch`,i>0,()=>{e.sound(`meteor-launch`,1),e.shake(.9),e.jolt(.35+.15*g),e.kick(420,C,_,0,.75,.75);for(let t=0;t<16;t++)e.crown(36,C,_,.012+.0016*t,.3+.11*t+t%3*.1,1.05-.05*t);e.dust(9,C,_,0,.42,.2),e.dent(C,_,.034,1,0,1);for(let t=0;t<16*e.rich+4;t++){let e=t*2.4;rn(C+Math.sin(e)*.012,.008+.012*t,_+Math.cos(e)*.012,Math.sin(e)*.22,.3+.1*t,Math.cos(e)*.22,.011,ue,.1,.3,.5)}});return}if(a<at){let n=w+Math.PI,o=l?.5:.34,c=it+.1,p=i((a-c-.05)/(at-c-.05))**1.5,h=Z(p,.35,.6),v=.2*(R-1);r.x=Math.sin(w)*v,r.z=Math.cos(w)*v,r.yaw=w+.12*s,r.pose=x.rear,r.tempo=5,r.pitch=-.1*h,r.blown=.6*h,r.anim.signal.shiver=h,cn(t);let y=.3+.045*(R-1);U.set(Math.sin(n)*y,l?.022:.026,Math.cos(n)*y),V.set(U.x-Math.sin(n)*Math.cos(o),U.y+Math.sin(o),U.z-Math.cos(n)*Math.cos(o)),A(`sky`,U,V,l?1.12:.8,{ease:30,deep:30,focus:V}),d.show(e,a,w,l?.62:.5,m(.75,1,Z(a,it,it+.2)),1);let b=(e,t,n,r)=>{let i=w-e;return r.set(U.x+Math.sin(i)*Math.cos(t)*n,U.y+Math.sin(t)*n,U.z+Math.cos(i)*Math.cos(t)*n)},[S,B,C,ee]=l?[.21,.9,-.04,.4+.08*(R-1)]:[.56,.62,-.05,.3+.08*(R-1)],T=m(.98,.55,p),J=b(m(S,C,p),m(B,ee,p),T,H),te=b(S+(S-C)*.2,B+(B-ee)*.2,.98,new u);r.gaze.copy(J),r.anim.nuzzle.x=-.3*(1-p*.6);let L=Y(a,c-.05,c+.03,c+.05,c+.22),N=Z(a,c-.05,c+.08);j.put(J,a<c+.12?le:D,.7*N+1.5*L+.9*p,T*m(.2,.3,p)*(.6+.6*N),.2*N+1.1*L+.35*p),p>.002&&f.put(1,J,V.copy(te).sub(J),nt[g]*T*m(.34,1.15,p),1.5*Z(a,c+.04,c+.12));for(let[e,t]of X.entries()){if(e>=tt[g])break;let n=i((a-c-.04-t.late)/.3);if(n<=0||n>=1)continue;let[r,o]=[t.x*(l?.6:1.4)+.2-.34*n,t.high*(l?1:.7)-.36*n],s=b(r,o,1,new u);f.put(2+e,s,b(r+t.long*.9,o+t.long,1,new u).sub(s),nt[g]*t.size,.9*Math.sin(Math.PI*n),0,.5)}e.moonlight(1,w-.95),e.dim(m(.8,.3,p)),e.lamp(r.x+Math.sin(w-.4)*.12*R,m(.2,.14,p)*R,r.z+Math.cos(w-.4)*.12*R,D,(.002+.14*p)*R*R),t.once(`ting`,a>c-.03,()=>e.sound(`meteor-ting`,1)),t.once(`plunge`,a>c+.12,()=>e.sound(`meteor-plunge`,1)),t.once(`gulp`,p>.4,()=>e.sound(`gasp`,.8)),a<c+.12&&e.hush();return}if(a<z){let r=(a-at)/(z-at),i=w+Math.PI,[o,c]=[Math.sin(i),Math.cos(i)],[u,h,v]=cn(t),y=.2*m(.2,1,n.size)*(L(n)?1.12:1)*m(1.04,.96,r),b=ot+.027*n.size;U.set(o*y,b+.02,c*y),V.set(0,b+(l?.012:.004),0),A(`dive`,U,V,l?.94:.6,{ease:24,deep:9,focus:n.shown.lift>.5?n.anim.headWorld:V,roll:.42*s}),d.show(e,a,w,.62,.95,.4),d.rush(7,[.45*s,.9],.3*s,.3,.5);let x=.092*n.size*(L(n)?1.15:1);H.set(n.shown.x+u*x,b+h*x,v*x),p.put(H,{x:-u,y:-h,z:-v},n.size*(L(n)?1.14:1),1,a),j.put(H,D,.8,.07*n.size,0,1.6);let S=an(n);f.put(1,{x:S.x,y:S.y,z:S.z},{x:-u*.6,y:-h*.6,z:-v*.6},nt[g]*n.size,.7),e.moonlight(1,w+1.2*s),e.dim(.4),e.lamp(u*.1+o*.05,b+h*.1,v*.1+c*.05,D,.012*(.9+.1*Math.sin(a*83))),t.once(`ember${Math.floor(r*9)}`,!0,()=>{for(let t=0;t<7*e.rich+2;t++){let t=Math.random()*st;e.motes.add({kind:`spark`,x:u*.06+c*Math.sin(t)*.034,y:b+h*.06+Math.cos(t)*.034,z:v*.06-o*Math.sin(t)*.034,vx:-u*1.7,vy:-h*1.7,vz:-v*1.7,life:.14+Math.random()*.12,size:.0011,color:D,power:5,fall:0,drag:0})}});return}let W=Math.atan2(P-t.from[t.j][0],F-t.from[t.j][1]);if(a<v-.018){let o=i((a-z)/(v-.018-z)),s=t.still?m(1,.8,o):m(1.35,.3,o**1.15);t.once(`back`,!0,()=>{r.place(...t.from[t.j],e.arena.ground),r.grow=R}),U.set(P+Math.sin(W)*s*.34,s,F+Math.cos(W)*s*.34),V.set(m(P,t.from[t.j][0],.5),0,m(F,t.from[t.j][1],.5)),A(`down`,U,V,l?1.12:.9,{ease:40,deep:9,focus:V});let c=new u().subVectors(V,U).normalize(),d=new u(-Math.sin(W),0,-Math.cos(W));d.addScaledVector(c,-d.dot(c)).normalize(),H.copy(U).addScaledVector(c,.2).addScaledVector(d,(l?-.05:-.035)-(t.still?.02:0)),n.x=H.x,n.z=H.z,n.lift=H.y-.027*n.size,n.yaw=W+Math.PI,n.pitch=1.05,n.pose=ut,n.tempo=40,n.blown=1,n.hands(1,[.3,-.2,5.4],[1.6,.8,-.6]),n.legs(1,[.8,.1+.1*Math.sin(a*60),-2.4],[.9,.3+.1*Math.sin(a*53),-1.8]),n.gazeWeight=0,r.pose=x.rear,r.tempo=6,r.gaze.copy(n.anim.headWorld),r.anim.talk=.6,p.put(V.copy(H).addScaledVector(c,-.02*n.size),d.copy(c).negate(),n.size*1.05,.9,a),e.dim(m(.62,.1,o)),e.alone(1),e.lamp(H.x+c.x*.22,H.y+c.y*.22,H.z+c.z*.22,D,m(.05,.12,o)),t.once(`eek`,a>z+.05,()=>e.sound(`squeal`,.7));return}let G=b-v,E=v+.34,k=de[g]*m(.8,1,n.size)*(y?.8:1),[dt,en]=ce(R,t.from[t.j],P,F),[tn,on]=ce(R,t.to[t.j],P,F),ln=(a<E?l?[.55,.75,.95,1.15]:[1.35,1.75,1]:y?l?[2.3,2.6,2,1.7]:[1.35,1.75,1]:l?I>1?[2.4,2.65,2.9,2.15]:[2.72,2.95,3.1,2.5]:[1.95,2.2,1.65]).map(e=>o+s*e),un=a<E?nn((P+dt)/2,(F+en)/2,.36,ln):nn((P+tn)/2,(F+on)/2,.36,ln);ne(t,`me`,1),q.visible=!0,q.position.set(P,0,F);let dn=Z(G,0,.03),Q=Math.max(0,G);K.uRim.value.set(k*m(.4,1,ae(G,0,.08)),.0095*m(.85,1.25,g/2)*dn,k*.3,Math.exp(-Q*2.6)*dn),K.uWave.value.set(.02+1.05*Q,et[g]*dn*Math.exp(-Q*3.4),.016+.07*Q,Q),K.uSide.value.set(Math.sin(un),Math.cos(un)),y||function(t,n,r,i){let{me:a,t:o,view:s}=t,[c,l,u]=t.to[t.i],d=r+.34,p=r+.6,m=r+.8,h=Z(o,m,m+.07),g=Z(o,p,p+.1),j=Z(o,t.seconds-.04,t.seconds+.06);a.x=c,a.z=l,a.yaw=u+(o<d?.3:(t.tall?1.7:.9)*g)*s*(1-j),a.tempo=o<r+.05?16:4.5,a.pose=h>.3?x.plop:ct;let v=Y(n,r-.02,r,r+.12,r+.4);a.lift=-.004*a.size*v+.018*te(o,m-.1,m+.05);let y=1-Z(o,m-.1,m),[b,S]=[Math.sin(a.shown.yaw),Math.cos(a.shown.yaw)],B=s>0?`R`:`L`,C=B===`R`?1:-1;V.set(c+b*.045*a.size+S*C*.012,.003,l+S*.045*a.size-b*C*.012);let ee=oe(a,V,B),T=[2.8,.4,-.6];B===`R`?a.hands(y,ee,T):a.hands(y,T,ee);let J=an(a),L=g*(1-h);if(U.copy(e.camera.position),o<d){let e=Z(o,r+.2,r+.34);a.anim.overlay.nod=.5*(1-e)-.12*e,a.gaze.copy(U)}else a.gaze.set(t.you.shown.x,.06,t.you.shown.z).lerp(V.set(c+Math.sin(i)*.2,.09,l+Math.cos(i)*.2),g),a.anim.overlay.nod=-.1*(1-g);a.gazeWeight=1,a.anim.signal.sniff=+(o>p-.1&&h<.5),a.wink=h>.5?[1,1]:L>.3?[0,0]:[.28,.28],a.anim.talk=h>.5?.7:.55*L;let N=1-h;if(N>.02&&o>r+.12){let e=.8+.2*Math.sin(o*53)*Math.sin(o*31);f.put(0,J,{x:-b*.008,y:.04*a.size*e*N,z:-S*.008},.0076*a.size,1.3*N,1)}sn(t,a,o<m?1:.4),t.once(`sniff`,o>p,()=>e.sound(`squeak`,.5)),t.once(`tsss`,o>m+.05,()=>{e.sound(`meteor-tsss`,1),e.sound(`plop`,.8),e.shake(.25),e.dent(J.x,J.z,.018,.7,a.shown.yaw,.9),e.kick(30,J.x,J.z,0,.3,.3);for(let t=0;t<12*e.rich+5;t++){let e=t*2.4;rn(J.x+Math.sin(e)*.012,.008,J.z+Math.cos(e)*.012,Math.sin(e)*.24,.12+Math.random()*.2,Math.cos(e)*.24,.0062,ue,.36,.55,.7)}})}(t,b,v,un),t.out===`hit`?B(t,e,b,v+.05,{k:1,style:`flung`,high:.06+.012*g,up:t.seconds+.3}):t.out===`block`?T(t,e,b,v+.05):(N(t,e,b,v),function(t,n){let{me:r,you:i,t:a}=t,[o,s,c]=t.to[t.i],l=n+.72,u=Z(a,l,l+.05),d=Z(a,t.seconds-.1,t.seconds);r.x=o,r.z=s,r.yaw=c,r.pose=x.dive,r.tempo=a<n+.05?16:6,r.buried=!0,r.pitch=(Math.PI/2+.12*Math.sin(a*17)*(1-.7*u))*(1-d),r.roll=.1*Math.sin(a*13+1)*(1-d),r.lift=.012*r.size*(1-d);let p=a*25,m=Math.sin(p);r.legs(1-d,[.8,.4+m,-2.4],[.8,.4-m,-2.4]),r.gazeWeight=0;let h=an(r,!0),g=.8+.2*Math.sin(a*53)*Math.sin(a*31);if(u<.98&&a>n+.12){let e=Y(a,l-.06,l,l+.04,l+.1),[t,n]=[o-i.shown.x,s-i.shown.z],c=Math.max(.01,Math.hypot(t,n));f.put(0,h,{x:t/c*.05*e,y:.052*r.size*g*(1-u),z:n/c*.05*e},.0095*r.size,1.5*(1-u),1)}sn(t,r,u?1.2:.3,!0);let j=Z(a,n+.4,n+.62),[v,y]=[o-i.x,s-i.z],b=Math.max(.01,Math.hypot(v,y)),S=Math.max(0,b-(.072*r.size+.05*i.size))*j*(1-d);if(i.x+=v/b*S,i.z+=y/b*S,i.yaw=Math.atan2(v,y),j>.05){i.pose=x.rear,i.tempo=4,i.gaze.set(h.x,h.y+.02,h.z),i.anim.nuzzle.z=.22*Math.sin(a*9)*(1-Z(a,l-.18,l-.1));let e=Y(a,l-.16,l-.03,l-.02,l+.03);i.anim.signal.cheeks=e,i.anim.talk=.35*Y(a,l-.02,l,l+.08,l+.14),i.anim.overlay.nod=-.2*e+.12*Y(a,l-.02,l,l+.06,l+.2)}t.once(`phoo`,a>l-.05,()=>{e.sound(`meteor-phoo`,1);let[t,n]=[i.anim.mouthWorld,i.anim.headForward];for(let e=0;e<7;e++)rn(t.x,t.y,t.z,n.x*(.5+Math.random()*.4),.05+Math.random()*.05,n.z*(.5+Math.random()*.4),.003,ue,.3,.26,.28)})}(t,v));let er=Math.exp(-Math.max(0,a-v)*7);e.lamp(P,.05+.1*er,F,D,.0042*(.85+.15*Math.sin(a*47))*(1-.6*Z(a,E,t.seconds))+.06*er),e.dim(.5*(1-Z(a,E+.1,t.seconds))),t.once(`strike`,a>=v-.018,()=>{e.motes.sweep(),e.sound(`meteor-strike`,1),e.shake(1.2),e.jolt(.75+.12*g),e.arena.excite=1,e.stain(`burn`,P,F,k*.9,.55),e.dent(P,F,k*.95,1.4);for(let t=0;t<12;t++)e.crown(24+8*g,P,F,k*(.6+.04*t),(.35+.1*t)*(1+.13*g),1.15-.05*t);e.kick(200+60*g,P,F,0,1.1,1),e.dust(9,P,F,0,.55,.24),e.ring(P,F,D,{speed:1.5,far:.6,power:2.2,wide:.05,push:1});for(let t=0;t<34*e.rich+8;t++){let n=t*2.4+(Math.cos(t*2.4-un)>.15?Math.PI:0),r=.3+Math.random()*.9;e.motes.add({kind:`spark`,x:P,y:.012,z:F,vx:Math.sin(n)*r,vy:.5+Math.random()*1.2,vz:Math.cos(n)*r,life:.5+Math.random()*.5,size:.0011,color:D,power:6,fall:2.6,drag:.6})}});let tr=Math.floor(Q*34);if(t.once(`spray${tr}`,tr>0&&tr<11,()=>{let t=.02+1.05*Q;for(let n=0;n<14;n++){let r=n/14*st+tr,[i,a]=[P+Math.sin(r)*t,F+Math.cos(r)*t];Math.hypot(i,a)<.36-.02&&e.kick(7+2*g,i,a,r,.55,.42,.7)}}),a<E){let t=Math.exp(-Math.max(0,a-v)*9);f.put(1,{x:P,y:.05,z:F},V.set(Math.sin(W)*.5,1.5,Math.cos(W)*.5),nt[g]*(.8+1.4*(1-t)),1.5*t),j.put({x:P,y:.05,z:F},D,7*Math.exp(-Math.max(0,a-v)*26),.3,.3,6);let n=[[P,.05*I,F,.06*I],[dt,.05*R,en,.05*R]];e.frame(`crash`,n,{az:un,el:.1,pad:l?.02:.16,up:l?-.12:-.08,ease:5,deep:.16});return}t.once(`clear`,!0,()=>{e.motes.sweep(),e.arena.dust.sweep();for(let t=0;t<20*e.rich+6;t++){let e=t*2.4,n=.12+t%4*.05,[r,i]=[P+Math.sin(e)*n,F+Math.cos(e)*n];Math.hypot(r-U.x,i-U.z)>.1&&rn(r,.012+t%3*.012,i,Math.sin(e)*.16,.05,Math.cos(e)*.16,.026,ue,.16,.3,.9,2.2)}});let nr=n.anim.headWorld,$=an(n,y),rr=y?[[$.x,$.y+.025*I,$.z,.018*I],[P,.02*I,F,(L(n)?.046:.035)*I]]:[[P,.05*n.size,F,(L(n)?.062:.05)*n.size*(l?m(1,1.1,I-1):1)],[$.x,$.y+.014,$.z,l?.008:.02]],ir=y?[[r.shown.x,.055*r.size,r.shown.z,(L(r)?.07:.052)*r.size]]:[[m(P,tn,l?.88:.96),.03*R+(t.out===`block`?.06*(R-1):0)+r.shown.lift*(l?.8:.95),m(F,on,l?.88:.96),(l?L(r)?.052:.038:.046)*r.size]];e.frame(`end`,[...rr,...ir],{az:un,el:l?.33+.2*(I-1):.16,pad:l?.03:.12,ease:6,deep:.16,focus:y?{x:$.x,y:$.y,z:$.z}:nr})},after(t,n,r){return h.back(),f.tick(n),q.visible=n<.9,K.uRim.value.y*=1-Math.min(1,t.dt*3.4),K.uRim.value.w=0,K.uWave.value.y=0,r>.8&&sn(t,t.me,.3),t.once(`cool${Math.floor(n*5)}`,!0,()=>e.fade(`burn`,.9)),!0},rest(){h.back(),d.group.visible=p.mesh.visible=q.visible=f.mesh.visible=!1,j.hide(),on=0}}}export{n as default};