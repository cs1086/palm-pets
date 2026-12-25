const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./art-frost-B821K91b.js","./index-CR6U8fwP.js","./rolldown-runtime-P3Pd_6ND.js","./index-DPDgPvz8.css","./font-DYyktmoR.css","./duel-wqbXQW2X.js","./sim-Cl1MAKbh.js","./foes-BSnsGYgM.js","./spawn-B3O_0Jq9.js","./duel-D4xg9HL3.css","./art-seeds-hs2g4jTj.js","./form-lion-DXoMvBGq.js"])))=>i.map(i=>d[i]);
import{Aa as e,An as o,Bn as m,Da as ie,Ea as i,Ft as a,Kn as t,Mr as s,Nr as c,Nt as l,Oa as u,Ot as d,Pr as f,Pt as p,Qt as n,Rr as h,T,Ta as _,Tr as v,Ua as y,Un as b,Va as x,Vn as S,Wn as C,_r as w,bn as g,br as ee,cr,ja as E,mn as ne,pn as re,qi as r,qn as D,yr as ae,zn as oe}from"./index-CR6U8fwP.js";import{a as O,i as se,n as ce,r as k}from"./duel-wqbXQW2X.js";import{t as le}from"./sim-Cl1MAKbh.js";function ue(...e){let t=t=>{let n=0,r=1;for(let i=0;i<e.length&&e[i][0]<=t;i++)n+=(Math.min(t,e[i+1]?.[0]??1e9)-e[i][0])*e[i][1],r=e[i][1];return[n,r]};return e=>{let[n,r]=t(e.t);return e.pace(r),n}}var A=(e,t,n)=>E(t,n,e),j=(e,t,n)=>1-(1-i((e-t)/(n-t)))**2.6,de=(e,t,n)=>i((e-t)/(n-t))**1.8,M=(e,t,n)=>e<=t||e>=n?0:4*((e-t)/(n-t))*(1-(e-t)/(n-t)),N=(e,t,n,r,i)=>E(t,n,e)*(1-E(r,i,e)),et=(e,t,n)=>{let r=i((e-t)/(n-t));return r<=0?0:r>=1?1:1-Math.exp(-5.2*r)*Math.cos(9*r)},tt=Math.PI*2,P={stuff:r({py:-.2,pz:-.4,p0:-.78,p1:.3,p2:.28,p3:.2,p4:.34,short:.12,handDown:0,toMouth:1,curl:.7,hp:.5,fz:1.1,spread:.3,tail:-.6,earBack:.2,breathRate:3}),brace:r({py:-.42,pz:-.45,p0:.06,p1:.2,p2:.02,p3:-.24,p4:-.14,short:.12,spread:.46,fz:.2,earBack:.9,jaw:.5,breath:.4}),roar:r({py:.18,pz:.2,p0:-.4,p1:0,p2:-.06,p3:-.14,p4:-.12,short:0,spread:.3,fz:.6,earBack:.85,jaw:.4,breath:.3,tail:-.4}),inhale:r({py:-.1,pz:-.5,p0:-.62,p1:-.04,p2:.02,p3:.06,p4:.2,short:.02,handDown:0,hx:.9,hy:.8,hz:2.1,curl:.3,fz:.9,spread:.3,earBack:.6,breath:.2}),palm:r({py:.5,pz:.25,p0:-1.12,p1:0,p2:.04,p3:.14,p4:.34,handDown:0,hx:.7,hy:1,hz:3.4,curl:0,hp:-.5,fz:1.3,spread:.34,tail:-.9,earBack:.3,breath:.5}),proud:r({py:.62,pz:0,p0:-1.18,p1:-.06,p2:.02,p3:.12,p4:.2,handDown:0,hx:1.1,hy:.62,hz:1.7,curl:.6,hp:.6,fz:1,spread:.24,tail:-1,earBack:.1,breathRate:2.2,breath:1.5}),stand:r({py:.05,pz:.1,p0:-.3,p1:.04,p2:0,p3:-.02,p4:.06,short:.02,spread:.16,fz:.5,earBack:.1,breathRate:2.4,breath:1.4}),frozen:r({py:.5,pz:-.05,p0:-1.16,p1:.02,p2:.06,p3:.12,p4:.24,handDown:0,hx:1.35,hy:1.1,hz:2.2,curl:0,hp:0,fz:1,spread:.4,earBack:0,lid:0,jaw:.2,breath:0})};function F(e,t,n){let r=t===`me`?e.i:e.j,i=e[t],[a,o,s]=e.to[r];i.x=u(i.x,a,n),i.z=u(i.z,o,n),i.yaw+=_(i.yaw,s)*n}function nt(e,t,n){let r=e.from[e.j],i=e.from[e.i];e.me.x=u(i[0],r[0]-Math.sin(e.dir)*t,n),e.me.z=u(i[1],r[1]-Math.cos(e.dir)*t,n)}function rt(e,t,n=0){let[r,i]=e.from[e.i];return[r+Math.sin(e.dir)*t+Math.cos(e.dir)*n,i+Math.cos(e.dir)*t-Math.sin(e.dir)*n]}function it(e,t){let{model:n,anim:r}=e.actor;return r.rig.follow(`head`,t.fromArray(n.asset.header.landmarks.nose).multiplyScalar(.01),t),n.group.localToWorld(t)}var I=new c;function at(e,t,n){let{anim:r}=e;I.copy(t).sub(r.position);let[i,a]=[Math.sin(e.shown.yaw),Math.cos(e.shown.yaw)],o=e.actor.model.group.scale.x,[s,c,l]=[(I.x*a-I.z*i)/o,I.y/o,(I.x*i+I.z*a)/o],{chest:u}=r.rig.pos;return[(s-u.x)*100*(n===`R`?1:-1),(c-u.y)*100,(l-u.z)*100-.6]}function L(e,t,n,r=0){let{x:i,z:a}=t.shown;e.kick(150+260*n,i,a,r,.4+.6*n,.55+.8*n),e.dust(2+Math.round(n*3),i,a,r,.2+.2*n,.1+.12*n),e.dent(i,a,.03,.8*n+.25,t.shown.yaw,.62),e.arena.excite=Math.max(e.arena.excite,.4+.6*n),e.shake(.4+.7*n),e.sound(`thump`,.5+.5*n),e.sound(`slide`,.6+.4*n)}function ot(e,t,n,r,i){let a=Math.floor(i*9);e.once(`${r}-rut-${a}`,i>.02&&i<.98,()=>{let[e,r]=[Math.cos(n.shown.yaw),-Math.sin(n.shown.yaw)];for(let i of[1,-1]){let[a,o]=[n.shown.x+e*i*.014,n.shown.z+r*i*.014];t.dent(a,o,.008,.55,n.shown.yaw,.42),t.kick(9,a,o,n.shown.yaw,.35,.34,.9)}})}function st(e,t,n,r){let i=e.you;if(n<r-.2)return;F(e,`you`,j(n,r-.2,r+.26));let a=e.dir+Math.PI/2*e.side,o=.06*N(n,r-.2,r,r+.2,r+.6);i.x+=Math.sin(a)*o,i.z+=Math.cos(a)*o,i.lift=.03*M(n,r-.17,r+.13),i.roll=-.25*e.side*N(n,r-.2,r-.06,r,r+.2),i.pose=n<r+.16?O.coil:O.ready,i.tempo=2.8,e.once(`hop`,n>r-.17,()=>{t.kick(60,i.shown.x,i.shown.z,a+Math.PI,.5,.5,.9),t.sound(`step`,1)})}function ct(e,t,n,r){let i=e.you,a=j(n,r,r+.5);if(F(e,`you`,a),n>r-.26&&n<r+.5){i.pose=O.rear,i.tempo=3;let e=N(n,r-.05,r,r+.08,r+.35);i.hands(N(n,r-.24,r-.1,r+.25,r+.5),[.75,1.5-e*.5,3.4-e*1.1]),i.pitch=-.22*e}ot(e,t,i,`guard`,a),e.once(`blocked`,n>=r,()=>{t.sound(`thump`,.45),t.shake(.25),t.kick(40,i.shown.x,i.shown.z,e.dir,.4,.4,1.2)})}var lt=`./assets/duel/arts/title/`,R=.84,z=class{stage;mesh;pages=new Map;seal=null;used=!1;constructor(e){this.stage=e;let t=new ne;t.setAttribute(`position`,new re(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0,0,0,1,1,0,1,1,1,1,0,1,1]),3)),t.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);let n=new w({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{tInk:{value:null},tSeal:{value:null},uAt:{value:new c},uSize:{value:.01},uCount:{value:3},uDone:{value:0},uGone:{value:0},uLevel:{value:1},uHue:{value:new g},uView:{value:new s(1,1)},uTime:{value:0}},vertexShader:`
        uniform vec3 uAt; uniform float uSize, uCount, uTime;
        varying vec2 vUv; varying float vPart, vZ;
        void main(){
          vec4 mv = viewMatrix*vec4(uAt, 1.);
          float tall = (uCount - 1.)*${R} + 1.;
          vPart = position.z; vUv = position.xy;
          // 微微側著，像真的寫在牠旁邊的空氣上
          vec2 q = vPart < .5 ? (position.xy - .5)*vec2(1., tall) : vec2(.44, -tall*.5 + .02) + (position.xy - .5)*.3;
          mv.xyz += vec3(q.x*.97, q.y, q.x*.22)*uSize;
          vZ = -mv.z;
          gl_Position = projectionMatrix*mv;
        }`,fragmentShader:`
        precision highp sampler2D;
        uniform sampler2D tInk, tSeal, tDepth; uniform vec2 uView, uClip; uniform float uCount, uDone, uGone, uLevel, uTime; uniform vec3 uHue;
        varying vec2 vUv; varying float vPart, vZ;
        ${d}
        float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9, 78.2)))*43758.5); }
        float noise(vec2 p){
          vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
          return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
        }
        /** 第 k 個字、格子裡的位置（左上是 0）：x 墨、y 什麼時候刷到 */
        vec2 inkAt(float k, vec2 p, float lod){
          vec2 q = clamp(p, .012, .988);
          vec2 uv = vec2(q.x*.5, (k + q.y)/uCount);
          return vec2(textureLod(tInk, uv, lod).r, texture(tInk, uv + vec2(.5, 0.)).r);
        }
        void main(){
          vec3 c; float a;
          // 散掉的時候往上飄，像沙被風吹走
          float drift = noise(vUv*vec2(7., 26.) + 3.)*.7 + noise(vUv*vec2(31., 90.))*.3;
          float keep = 1. - smoothstep(drift - .12, drift + .12, uGone*1.24 - .12);
          if(vPart < .5){
            float tall = (uCount - 1.)*${R} + 1.;
            float y = (1. - vUv.y)*tall;
            float ink = 0., wet = 0., halo = 0.;
            // 上下兩個字的格子疊著一點，兩邊都要看
            for(float k = max(0., floor((y - 1.)/${R} + .001)); k <= min(uCount - 1., floor(y/${R})); k += 1.){
              vec2 p = vec2(vUv.x, y - k*${R});
              if(p.y < 0. || p.y > 1.) continue;
              vec2 s = inkAt(k, p, 0.);
              float t = (uDone*((uCount - 1.)*.62 + 1.08) - k*.62);
              float when = s.y*1.02;
              float on = smoothstep(when - .015, when + .035, t);
              ink = max(ink, s.x*on);
              wet = max(wet, s.x*on*smoothstep(.2, .0, t - when));
              halo = max(halo, inkAt(k, p, 4.).x*smoothstep(when - .1, when + .3, t));
            }
            ink *= keep;
            float body = smoothstep(.16, .62, ink);
            // 白墨，濕的地方亮、邊緣染到這一招的顏色
            c = mix(uHue*1.1 + .12, vec3(1.02, .985, .93), smoothstep(.3, .85, ink)) + wet*(uHue*.8 + .35);
            a = body*.97;
            float glow = halo*(1. - body)*.42*keep;
            c = mix(uHue*.9 + .05, c, a/max(a + glow, 1e-4));
            a += glow*(1. - a);
          } else {
            // 紅印：邊緣缺角，印泥不均勻
            vec2 p = vUv*2. - 1.;
            float edge = max(abs(p.x), abs(p.y)) + (noise(vUv*9.) - .5)*.16;
            float pad = smoothstep(.96, .88, edge)*(.72 + .28*noise(vUv*23.));
            vec2 q = clamp(vUv*1.24 - .12, 0., 1.);
            float word = smoothstep(.3, .6, texture(tSeal, vec2((uLevel - 1. + q.x)/3., 1. - q.y)).r);
            float stamp = smoothstep(.9, 1., uDone);
            c = mix(vec3(.5, .028, .02), vec3(.95, .87, .78), word);
            a = pad*stamp*keep;
          }
          // 牠的頭在前面就擋住
          float d = texture2D(tDepth, gl_FragCoord.xy/uView).r;
          float behind = uClip.x*uClip.y/(uClip.y - d*(uClip.y - uClip.x));
          a *= smoothstep(vZ - .006, vZ - .001, behind);
          if(a < .004) discard;
          gl_FragColor = vec4(develop(c)*uFade, a);
        }`});this.mesh=new D(t,n),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.layers.set(1),this.mesh.matrixAutoUpdate=!1,e.scene.add(this.mesh)}addTo(e){e.add(this.mesh),this.stage.post.overlay(this.mesh)}async load(e){let t=new v,n=async e=>{let n=await t.loadAsync(`${lt}${e}.webp`);return n.flipY=!1,n.minFilter=C,n.magFilter=b,n.anisotropy=4,this.stage.renderer.initTexture(n),n},[r]=await Promise.all([n(`seal`),...e.map(async e=>this.pages.set(e,await n(e)))]);this.seal=r,this.bind(e[0])}bind(e){let t=this.mesh.material.uniforms;t.tInk.value=this.pages.get(e)??null,t.tSeal.value=this.seal,t.uCount.value=[...x(e).name].length}write(e){if(!this.pages.has(e.id)||e.done<=0||e.gone>=1)return;this.bind(e.id);let t=this.mesh.material.uniforms;t.uAt.value.set(e.x,e.y,e.z),t.uSize.value=e.size,t.uDone.value=e.done,t.uGone.value=e.gone,t.uLevel.value=e.level,t.uHue.value.copy(e.tint),this.used=!0}static tall(e){return([...x(e).name].length-1)*R+1}step(){this.mesh.visible=this.used,this.used=!1,this.stage.renderer.getDrawingBufferSize(this.mesh.material.uniforms.uView.value)}warm(e){this.used=e,this.mesh.material.uniforms.uDone.value=0}dispose(){this.stage.post.drop(this.mesh),this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose();for(let e of this.pages.values())e.dispose();this.seal?.dispose()}},B=.5,V=1.1,H=new c,ut=new g(1,.96,.9),dt=new g;function U(e,t,n=.62){let r=e.lens.angle,i=e=>Math.abs(_(r,e))*.5+Math.abs(_(0,e))*.62,[a,o]=[t+n,t-n];return i(a)<i(o)?a:o}function W(e,t,n,r={}){H.copy(t.anim.headWorld);let i=Math.sin(t.shown.yaw-n)>=0?1:-1,[a,o]=[Math.cos(n),-Math.sin(n)],s=t.actor.model.group.scale.x,c=r.tall??3,l=r.word===!1,u=e.tall?Math.min(.0176,.084/c):Math.min(.0165,.062/c),[d,f]=l?[0,0]:e.tall?[.0052,.0185]:[.02,.001],[p,m]=e.tall?[.0252,.0435-u*c/2+.0185]:[.047,.003],h=H.y+f;return{x:H.x+a*i*d,y:h,z:H.z+o*i*d,az:n,el:r.el??.06,w:(e.tall?.073:.13)*s,h:Math.max(.066*s,u*c*1.08),near:.19,deep:.026,focus:{x:H.x,y:H.y,z:H.z},ease:5,word:{x:H.x+a*i*p-Math.sin(n)*.012,y:H.y+m,z:H.z+o*i*p-Math.cos(n)*.012,size:u}}}function en(e,t,n){let{me:r,you:a,t:o}=e,s=A(o,0,B*.8),c=i((o-B)/.6000000000000001),l=1-A(o,V,1.55);if(o<1.2000000000000002&&t.hush(),t.dim((n.dark??.82)*s*(.35+.65*l)),e.once(`omen`,!0,()=>{t.sound(`omen`,1);let[n,r]=e.from[e.i];t.float(300,n,r,.13,.055)}),e.once(`fall-sand`,o>1.1500000000000001,()=>t.drop()),r.float=r.puff=0,r.float=.9*s*l,r.puff=.26*s*l,o<1.25&&function(e,t,n){t<=0||(e.pose=O.coil,e.puff=.3*t,e.anim.nuzzle.x=-.18*t,e.anim.signal.shiver=.25*t*i(Math.sin(n*5)+.6))}(a,s,o),a.float=.35*s*l,o<.5){if(G=null,!n.ownOmen){let n=U(t,e.dir,1.05),[r,i]=e.from[e.i];t.film(`omen`,{x:r+Math.sin(e.dir)*.012,y:.034,z:i+Math.cos(e.dir)*.012,az:n,el:.17,w:e.tall?.145:.24,h:e.tall?.17:.115,ease:6.5,deep:.06})}return 0}let u=U(t,r.shown.yaw),d=W(e,r,u,{tall:z.tall(e.id),el:n.el});if(o<1.1){t.film(`reveal`,d),e.once(`brush`,!0,()=>t.sound(`brush`,1)),e.once(`glint`,o>.62,()=>t.sound(`glint`,.7));let i=N(o,.56,.7,1,V);if(n.glow!==0){let[e,r]=[Math.sin(u),Math.cos(u)];t.lamp(H.x+e*.055,H.y+.034,H.z+r*.055,dt.copy(n.tint).lerp(ut,.55),(n.glow??.0052)*(.5+.5*i))}r.tempo=3}return(G=o<1.1?d.word:G)&&t.ink.write({id:e.id,level:e.level,...G,tint:n.tint,done:i((o-B-.03)/.44),gone:A(o,1.08,1.36)}),c}var G=null,K=.95,q=.62;function tn(e,t,n=K){let{me:r,you:i,t:a}=e;F(e,`me`,A(a,.05,.6)),F(e,`you`,A(a,.05,.6));let o=A(a,.16,.42),s=A(a,n-.04,n+.26);if(a<1.05&&t.hush(),t.dim(.5*o),e.once(`omen`,a>.1,()=>t.sound(`omen`,.7)),r.yaw+=e.view*q*o*(1-s),i.pose=O.ready,i.gaze.copy(r.anim.headWorld),a>=.95)return!0;r.pose=O.pant,r.tempo=2.6,r.gaze.lerpVectors(i.anim.headWorld,t.camera.position,o),r.gazeWeight=1,r.anim.signal.sniff=0,e.once(`line`,a>.4,()=>t.say(e.i,...T[e.persona[0]]));let c=r.anim.headWorld,[l,u]=[Math.hypot(c.x-r.shown.x,c.z-r.shown.z),e.dir+e.view*q];return t.film(`glance`,{x:r.shown.x+Math.sin(u)*l,y:c.y+.003,z:r.shown.z+Math.cos(u)*l,az:e.dir+e.view*1.62,el:.09,w:e.tall?.088:.17,h:e.tall?.12:.086,near:.25-.03*A(a,0,K),ease:15,focus:c,deep:.03}),!1}var nn=e(4242),J=()=>nn.next()*2-1,rn=e=>nn.next()<e,Y=(e,t)=>{let n=new Float32Array(Math.round(e*k));for(let e=0;e<n.length;e++)n[e]=t(e/k,e/n.length);return n},X=e=>{let t=1-Math.exp(-2*Math.PI*e/k),n=0;return e=>n+=(e-n)*t},an=(e,t)=>{let n=Math.exp(-Math.PI*t/k),r=2*n*Math.cos(2*Math.PI*e/k),[i,a]=[0,0];return e=>{let t=(1-n)*e+r*i-n*n*a;return a=i,i=t,t}},Z=(e,t,n)=>e<0?0:e<t?e/t:Math.exp(-(e-t)/n),Q=e=>{let t=0;return n=>Math.sin(t+=2*Math.PI*e(n)/k)},on=(e,t,n=[[1,1,1],[2.02,.6,.7],[2.76,.42,.5],[4.1,.26,.32],[5.43,.16,.2]])=>Y(t,r=>n.reduce((n,[i,a,o])=>n+Math.sin(2*Math.PI*e*i*r+i)*a*Math.exp(-r/(t*.45*o)),0)*Math.min(1,r/.002)),sn=new t,$=new c,cn=new cr,ln=new t().makeScale(0,0,0),un=class{mesh;bits;flat;bounce;arena;dent;at=0;busy=!1;constructor(e,t,n,r,i={}){this.arena=e,this.flat=i.flat??.002,this.bounce=i.bounce??.34,this.dent=i.dent??.3,this.mesh=new S(t,n,r),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.bits=Array.from({length:r},()=>({on:!1,at:new c,v:new c,q:new cr,axis:new c(1,0,0),spin:0,size:1,shape:new c(1,1,1),hits:0,rest:0,held:!1,stay:0})),this.sweep()}take(e,t,n,r=0,i=0,a=0,o=1){let s=this.bits[this.at++%this.bits.length];return s.on=!0,s.at.set(e,t,n),s.v.set(r,i,a),s.axis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),s.q.setFromAxisAngle(s.axis,Math.random()*6),s.spin=18+Math.random()*26,s.size=o,s.shape.setScalar(1),s.hits=s.rest=s.stay=0,s.held=!1,this.busy=!0,s}step(e){if(!this.busy)return;this.busy=!1;let t=0;for(let[n,r]of this.bits.entries()){if(!r.on){this.mesh.setMatrixAt(n,ln);continue}t=n+1,this.busy||=r.held||r.rest<.6||r.stay>0;let i=r.size;if(!r.held){let t=this.flat*r.size;if(r.rest<=0){if(r.v.y-=9.8*e,r.at.addScaledVector(r.v,e),r.q.premultiply(cn.setFromAxisAngle(r.axis,r.spin*e)),r.at.y<t&&r.v.y<0){r.at.y=t;let e=-r.v.y;r.hits++===0&&e>.5&&(this.arena.scuffs.dent(r.at.x,r.at.z,.0042+.001*r.size,this.dent*Math.min(1.6,e),Math.atan2(r.v.x,r.v.z),.8),this.arena.grains.throw(3+Math.round(e*3),r.at.x,r.at.z,Math.atan2(r.v.x,r.v.z),1.4,.2,.28)),r.v.y=e*this.bounce,r.v.x*=.45,r.v.z*=.45,r.spin*=.5,r.v.y<.16&&(r.rest=.001)}}else{r.rest+=e;let t=1-Math.exp(-16*e);$.set(0,0,1).applyQuaternion(r.q);let a=Math.atan2($.x,$.z);if(r.q.slerp(cn.setFromAxisAngle($.set(0,1,0),a),t),r.stay&&r.rest>r.stay&&(i*=Math.max(0,1-(r.rest-r.stay)/.5)),i<=0){r.on=!1,this.mesh.setMatrixAt(n,ln);continue}}let a=Math.hypot(r.at.x,r.at.z);a>.345&&r.at.y<.04&&(r.at.x*=.345/a,r.at.z*=.345/a,r.v.x*=-.3,r.v.z*=-.3)}this.mesh.setMatrixAt(n,sn.compose(r.at,r.q,$.copy(r.shape).multiplyScalar(i)))}this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.visible=t>0}sweep(){this.at=0,this.busy=!1;for(let[e,t]of this.bits.entries())t.on=!1,this.mesh.setMatrixAt(e,ln);this.mesh.count=0,this.mesh.visible=!1}},dn=class extends ae{update(){}computeBoneTexture(){return super.computeBoneTexture(),this}},er=class{list=[];at=0;body;constructor(e,t){this.body=e;let{model:n}=e.actor;for(let e=0;e<t;e++){let e=new w({transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{uTint:{value:new g},uK:{value:0},uFat:{value:.0022},uBase:{value:new c}},vertexShader:`
          #include <common>
          #include <skinning_pars_vertex>
          uniform float uFat; varying vec3 vN, vV; varying float vY;
          void main(){
            #include <skinbase_vertex>
            // 骨頭的矩陣本來就是世界座標
            mat4 pull = skinWeight.x*boneMatX + skinWeight.y*boneMatY + skinWeight.z*boneMatZ + skinWeight.w*boneMatW;
            vec4 at = pull*vec4(position + normal*uFat, 1.);
            vec4 mv = viewMatrix*at;
            vN = mat3(viewMatrix)*mat3(pull)*normal; vV = -mv.xyz; vY = at.y;
            gl_Position = projectionMatrix*mv;
          }`,fragmentShader:`
          uniform vec3 uTint; uniform float uK; varying vec3 vN, vV; varying float vY;
          void main(){
            // 只留輪廓那一圈光，裡面是透的
            float rim = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.2);
            gl_FragColor = vec4(uTint*(rim*1.1 + .06)*uK*smoothstep(-.002, .008, vY), 1.);
          }`}),t=new dn(n.skeleton.bones,n.skeleton.boneInverses),r=new ee(n.asset.furLow,e);r.bindMode=`detached`,r.bind(t,n.pelt.bindMatrix),r.matrixAutoUpdate=!1,r.frustumCulled=!1,r.visible=!1,r.renderOrder=11,this.list.push({mesh:r,pose:t,age:9,life:.2})}}get meshes(){return this.list.map(e=>e.mesh)}leave(e,t=.24,n=1){let r=this.list[this.at++%this.list.length],{bones:i,boneMatrices:a}=this.body.actor.model.skeleton;r.pose.boneMatrices.set(a.subarray(0,i.length*16)),r.pose.boneTexture&&(r.pose.boneTexture.needsUpdate=!0),r.mesh.material.uniforms.uTint.value.copy(e).multiplyScalar(n),r.age=0,r.life=t}step(e){for(let t of this.list){t.age+=e;let n=Math.max(0,1-t.age/t.life);t.mesh.visible=n>0,t.mesh.material.uniforms.uK.value=n*n}}sweep(){for(let e of this.list)e.age=9,e.mesh.visible=!1}dispose(){for(let e of this.list)e.mesh.removeFromParent(),e.mesh.material.dispose(),e.pose.dispose()}},tr=`
varying vec3 vAt, vN, vRest; varying float vSeed;
uniform float uTime;
${n.split(`vec3 gritBump`)[0]}
`,nr=class{uniforms;stage;arena;borrow;constructor(e,t,n){this.stage=e,this.arena=t,this.borrow=n,this.uniforms={tBehind:{value:null},uView:{value:new f(0,0,0,0)},uTime:{value:0},tNight:t.night,uNight:t.glow,uKeyDir:{value:t.key.position.clone().normalize()},uKeyLit:{value:new c},uRimDir:{value:t.rim.position.clone().normalize()},uRimLit:{value:new c},uSpark:{value:p.at},uSparkLit:{value:p.color}}}step(e){let{uniforms:t,stage:n,arena:r}=this,{width:i,height:a}=n.renderer.domElement;t.tBehind.value=this.borrow(),t.uView.value.set(1/i,1/a,+!!t.tBehind.value,a/i),t.uTime.value+=e;let{key:o,rim:s}=r;t.uKeyLit.value.set(o.color.r,o.color.g,o.color.b).multiplyScalar(o.intensity),t.uRimLit.value.set(s.color.r,s.color.g,s.color.b).multiplyScalar(s.intensity)}};function rr(e,t={}){let n=!!t.shell,r=new w({side:t.side??0,transparent:n,depthWrite:!0,uniforms:{...e.uniforms,...t.uniforms,uClear:{value:new f(t.bend??.06,t.milk??.05,t.gloss??260,t.cover??.1)},uTint:{value:t.tint??new g(.8,.92,1)}},vertexShader:`${tr} ${t.declare??``}
      void main(){
        vec3 p = position, n = normal; vRest = position; vSeed = 0.;
        ${t.move??``}
        #ifdef USE_INSTANCING
          mat4 m = modelMatrix*instanceMatrix; vSeed = fract(float(gl_InstanceID)*.61803);
        #else
          mat4 m = modelMatrix;
        #endif
        mat3 k = mat3(m); vec4 w = m*vec4(p, 1.);
        vAt = w.xyz; vN = k*(n/max(vec3(dot(k[0], k[0]), dot(k[1], k[1]), dot(k[2], k[2])), 1e-9));
        gl_Position = projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`${tr} ${ce} ${t.declare??``}
      uniform sampler2D tBehind; uniform vec4 uView, uClear, uSpark; uniform vec3 uKeyDir, uKeyLit, uRimDir, uRimLit, uSparkLit, uTint;
      vec3 through(vec3 N, vec3 V, float bend){
        vec2 shift = (viewMatrix*vec4(N, 0.)).xy*bend*vec2(uView.w, 1.);
        // 三個顏色折得不一樣多，邊緣才有一點虹彩
        if(uView.z > .5){
          vec2 uv = gl_FragCoord.xy*uView.xy;
          return vec3(texture2D(tBehind, clamp(uv - shift*.95, .003, .997)).r, texture2D(tBehind, clamp(uv - shift, .003, .997)).g, texture2D(tBehind, clamp(uv - shift*1.06, .003, .997)).b);
        }
        return min(nightAt(refract(-V, N, .76)), vec3(4.));
      }
      float glint(vec3 N, vec3 V, vec3 L){ return pow(max(dot(N, normalize(L + V)), 0.), uClear.z)*(uClear.z + 8.)*.0016; }
      void main(){
        vec3 V = normalize(cameraPosition - vAt), N = normalize(vN);
        if(!gl_FrontFacing) N = -N;
        float milk = uClear.y, alpha = 1.; vec3 tint = uTint, extra = vec3(0.);
        ${t.paint??``}
        float nv = clamp(dot(N, V), 0., 1.), F = .03 + .97*pow(1. - nv, 5.);
        vec3 toLamp = uSpark.xyz - vAt; float d2 = dot(toLamp, toLamp); vec3 L = toLamp/sqrt(max(d2, 1e-8));
        vec3 lamp = min(uSparkLit/max(d2, 9e-4), vec3(2.6));
        // 裡面的白霧與裂紋吃得到燈
        vec3 fog = (uKeyLit*(.35 + .65*max(dot(N, uKeyDir), 0.))*.2 + uRimLit*max(dot(N, uRimDir), 0.)*.2 + lamp*.2*(.4 + .6*max(dot(N, L), 0.)) + .05)*vec3(.78, .9, 1.);
        vec3 body = mix(through(N, V, uClear.x)*tint, fog, clamp(milk, 0., 1.));
        vec3 shine = min(nightAt(reflect(-V, N)), vec3(9.))*F + uKeyLit*glint(N, V, uKeyDir) + uRimLit*glint(N, V, uRimDir) + lamp*glint(N, V, L)*.6 + extra;
        ${n?`
          float a = clamp(max(mix(uClear.w, .92, pow(1. - nv, 1.7)), milk), 0., 1.)*alpha;
          if(a < .004) discard;
          gl_FragColor = vec4(body*a + shine*alpha, a);`:`
          if(alpha < .5) discard;
          gl_FragColor = vec4(body + shine, 1.);`}
      }`});return n&&Object.assign(r,{blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201}),r}var ir={print:0,ring:1,flower:2,crack:3},ar=class{mesh;n;place;look;tint;age;life;at=0;live=0;time={value:0};constructor(e){this.n=e;let t=new m;t.setAttribute(`position`,new re(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),t.setIndex([0,2,1,0,3,2]);let n=n=>{let r=new Float32Array(e*4);return t.setAttribute(n,new oe(r,4).setUsage(o)),r};this.place=n(`aPlace`),this.look=n(`aLook`),this.tint=n(`aTint`),this.age=new Float32Array(e),this.life=new Float32Array(e),t.instanceCount=0;let r=new w({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uTime:this.time},blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`
        attribute vec4 aPlace, aLook, aTint;
        varying vec2 vP, vW; varying vec4 vLook, vTint;
        void main(){
          float s = sin(aPlace.z), c = cos(aPlace.z);
          vec2 q = position.xz*aPlace.w;
          // 橫的是左右、直的是前後
          vec3 w = vec3(aPlace.x + q.x*c + q.y*s, .0007, aPlace.y - q.x*s + q.y*c);
          vP = position.xz; vW = w.xz; vLook = aLook; vTint = aTint;
          gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.);
          gl_Position.z -= .00015*gl_Position.w;
        }`,fragmentShader:`
        uniform float uTime; varying vec2 vP, vW; varying vec4 vLook, vTint;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5453); }
        float blob(vec2 p, vec2 c, vec2 r){ vec2 d = (p - c)/r; return smoothstep(1.15, .35, length(d)); }
        float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
        void main(){
          float kind = floor(vLook.x + .5), u = vLook.y, seed = vLook.z, r = length(vP);
          if(r > 1.) discard;
          // 光是從一顆一顆沙縫裡透出來的，不是一張貼紙
          float grit = .45 + .85*hash(floor(vW/.0007));
          vec3 c = vTint.rgb; float a = 0.;
          if(kind == 0.){
            float pad = blob(vP, vec2(0., -.26), vec2(.44, .36)), toes = 0.;
            for(int i = 0; i < 4; i++){ float x = float(i) - 1.5; toes = max(toes, blob(vP, vec2(x*.34, .42 - x*x*.07), vec2(.15, .24))); }
            float heat = max(pad, toes)*(1. - .35*noise(vW*900.));
            // 剛踩下去是橘的，慢慢退成暗紅
            float cool = 1. - u;
            a = heat;
            c *= mix(vec3(1., .32, .2), vec3(1.), heat*cool*cool)*grit*pow(cool, 1.7)*smoothstep(0., .02, u);
          } else if(kind == 1.){
            float R = (1. - pow(1. - u, 2.4))*.94, x = (r - R)/.1;
            float line = exp(-x*x)*(.55 + .7*noise(vW*420.));
            // 圈裡留下一點一點的光
            vec2 cell = floor(vW/.0024); float dots = step(.8, hash(cell + seed*7.))*smoothstep(.62, .1, length(fract(vW/.0024) - .5));
            a = line + dots*step(r, R)*(.5 + .5*sin(uTime*7. + hash(cell)*40.))*1.3;
            c *= a*grit*pow(1. - u, 1.5)*smoothstep(1., .86, r);
          } else if(kind == 2.){
            float R = 1. - pow(1. - min(1., u*7.), 2.), t = atan(vP.y, vP.x), k = abs(mod(t, 1.0472) - .5236);
            vec2 q = r*vec2(cos(k), sin(k));
            float d = abs(q.y) - .02*(1.15 - r);
            for(int i = 0; i < 5; i++){
              float x = .16 + float(i)*.16 + .04*sin(seed*9. + float(i)*2.), len = (.42 - .3*x)*(.7 + .5*hash(vec2(float(i), seed)));
              vec2 e = q - vec2(x, 0.); float on = dot(e, vec2(.5, .866)), off = abs(dot(e, vec2(-.866, .5)));
              d = min(d, max(off - .014*(1. - on/len*.7), max(on - len, -on)));
            }
            // 中間是一片六角形的薄片
            float hex = max(q.x, dot(q, vec2(.5, .866))); d = min(d, abs(hex - .17) - .012);
            float line = smoothstep(.022, -.004, d)*smoothstep(R, R - .12, r), film = smoothstep(.2, .12, hex)*.3 + .1*smoothstep(R, 0., r);
            a = clamp(line + film*noise(vW*1500.), 0., 1.)*smoothstep(1., .82, u);
            float glint = pow(hash(floor(vW/.0006) + 3.), 24.)*(.5 + .5*sin(uTime*3. + hash(floor(vW/.0006))*50.));
            c *= a*(.55 + .6*hash(floor(vW/.0005))) + glint*2.2*a;
          } else {
            // 乾裂的地面：找最近的兩個格子，中間那條就是裂縫
            vec2 w = vW/.019 + (vec2(noise(vW*160.), noise(vW*160. + 9.)) - .5)*.5, i = floor(w), f = fract(w), near = vec2(0.); float best = 9., edge = 9.;
            for(int y = -1; y <= 1; y++) for(int x = -1; x <= 1; x++){ vec2 g = vec2(float(x), float(y)), o = g + vec2(hash(i + g), hash(i + g + 17.)) - f; float l = dot(o, o); if(l < best){ best = l; near = o; } }
            for(int y = -2; y <= 2; y++) for(int x = -2; x <= 2; x++){ vec2 g = vec2(float(x), float(y)), o = g + vec2(hash(i + g), hash(i + g + 17.)) - f; vec2 m = o - near; if(dot(m, m) > 1e-5) edge = min(edge, dot(.5*(near + o), normalize(m))); }
            float R = 1. - pow(1. - min(1., vLook.w/.9), 2.2), reach = smoothstep(R, R - .3, r + (noise(vW*90.) - .5)*.25), wide = .075*(1.1 - r)*reach;
            float slit = smoothstep(wide, wide*.25, edge)*step(.004, wide), halo = exp(-edge*9.)*reach*.16;
            float breath = .72 + .28*sin(uTime*2.6 + noise(vW*60.)*5.), fade = smoothstep(1., .55, u);
            a = slit*.9*fade;
            c = c*(slit*mix(1.15, .35, smoothstep(0., wide, edge)) + halo*grit)*breath*fade*(.35 + .9*noise(vW*130. + uTime*.4));
          }
          if(a < .003 && c.r + c.g + c.b < .003) discard;
          gl_FragColor = vec4(c, clamp(a, 0., 1.)*vTint.a);
        }`});this.mesh=new D(t,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}add(e){let t=this.at++%this.n,n=e.power??1;this.place.set([e.x,e.z,e.yaw??0,e.size],t*4),this.look.set([ir[e.kind],0,Math.random(),0],t*4),this.tint.set([e.color.r*n,e.color.g*n,e.color.b*n,e.opacity??0],t*4),this.age[t]=0,this.life[t]=e.life,this.live=Math.min(this.n,Math.max(this.live,t+1))}sweep(){this.live=this.at=0,this.life.fill(0),this.mesh.geometry.instanceCount=0,this.mesh.visible=!1}step(e){if(!this.live)return;this.time.value+=e;let t=0;for(let n=0;n<this.live;n++){if(this.life[n]<=0)continue;this.age[n]+=e;let r=this.age[n]/this.life[n];r>=1?(this.life[n]=0,this.place[n*4+3]=0):(t=n+1,this.look[n*4+1]=r,this.look[n*4+3]=this.age[n])}this.live=t,t||(this.at=0);let n=this.mesh.geometry;n.instanceCount=t,this.mesh.visible=t>0;for(let e of[`aPlace`,`aLook`,`aTint`])n.getAttribute(e).needsUpdate=!0}},or={soft:0,spark:1,chip:2,glow:3,fluff:4},sr=class{mesh;n;place;move;look;tint;own;at=0;live=0;focus={value:.3};constructor(e){this.n=e;let t=new m;t.setAttribute(`position`,new re(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=(n,r)=>{let i=new Float32Array(e*r),a=new oe(i,r);return a.setUsage(o),t.setAttribute(n,a),i};this.place=n(`aPlace`,4),this.move=n(`aMove`,4),this.look=n(`aLook`,4),this.tint=n(`aTint`,4),this.own=new Float32Array(e*8),t.instanceCount=0;let r=new w({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uFocus:this.focus},blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`
        attribute vec4 aPlace, aMove, aLook, aTint; uniform float uFocus;
        varying vec2 vUv; varying vec4 vLook, vTint; varying float vHigh;
        void main(){
          vec4 mv = viewMatrix*vec4(aPlace.xyz, 1.);
          vec2 q = position.xy;
          float kind = floor(aLook.x + .5);
          vec3 v = (viewMatrix*vec4(aMove.xyz, 0.)).xyz;
          float s = aPlace.w, dim = 1.;
          if(kind == 3.){
            // 對到焦的是針尖大的一點亮；離焦越遠暈得越大、越淡，和真的鏡頭一樣
            float blur = .0034*abs(-mv.z - uFocus)/uFocus, sharp = s*.28;
            s = sqrt(sharp*sharp + blur*blur)*step(1e-7, s);
            dim = 1.7*pow(sharp/max(s, 1e-7), 1.5);
          }
          if(kind == 1.){
            // 飛得越快尾巴越長
            float fast = length(v.xy);
            vec2 d = fast > .01 ? v.xy/fast : vec2(0., 1.);
            float len = s + min(fast*.022, s*9.);
            q = d*q.y*len + vec2(-d.y, d.x)*q.x*s*.55;
          } else {
            float a = aLook.z;
            float flip = kind == 2. ? .25 + .75*abs(cos(a*1.7)) : 1.;
            q = mat2(cos(a), sin(a), -sin(a), cos(a))*vec2(q.x*flip, q.y)*s;
          }
          mv.xy += q;
          vUv = position.xy; vLook = aLook; vTint = vec4(aTint.rgb*dim, aTint.a);
          vHigh = (vec4(mv.xyz, 1.)*viewMatrix).y + cameraPosition.y;
          gl_Position = projectionMatrix*mv;
        }`,fragmentShader:`
        varying vec2 vUv; varying vec4 vLook, vTint; varying float vHigh;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5453); }
        float cloud(vec2 p){
          vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
          return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
        }
        void main(){
          float kind = floor(vLook.x + .5), u = vLook.y, r = length(vUv), a = 0.;
          vec3 c = vTint.rgb;
          if(kind == 0.){
            // 一團霧：邊緣是碎的，越散越淡
            vec2 p = vUv*1.6 + vLook.w*17.;
            float n = cloud(p*1.7)*.6 + cloud(p*3.9 + 7.)*.3 + cloud(p*8.1)*.1;
            a = smoothstep(1., .15, r + (n - .5)*.95)*smoothstep(0., .12, u)*pow(1. - u, 1.4);
          } else if(kind == 1.){
            a = exp(-vUv.x*vUv.x*5.)*smoothstep(1., .1, abs(vUv.y - .1))*pow(1. - u, .7);
          } else if(kind == 2.){
            // 掰開的殼、樹皮：一頭尖、邊緣缺角
            vec2 p = vUv*vec2(1.5 + vLook.w, 1.); float t = atan(p.y, p.x), w = vLook.w*40.;
            float edge = length(p) + .16*sin(t*3. + w) + .1*sin(t*5. + w*1.7) + p.y*.18;
            a = smoothstep(.84, .72, edge)*smoothstep(1., .8, u);
            c *= .5 + .7*abs(cos(vLook.z*1.7)) + .25*p.x;
          } else if(kind == 3.){
            a = smoothstep(1., .82, r)*(.55 + .45*smoothstep(.4, .95, r))*smoothstep(0., .15, u)*smoothstep(1., .6, u);
          } else {
            float bend = vUv.x - (vUv.y*vUv.y - .4)*(vLook.w - .5)*1.3;
            a = smoothstep(.05*(1. - .8*abs(vUv.y)) + .016, 0., abs(bend))*smoothstep(1., .85, abs(vUv.y))*smoothstep(1., .7, u);
          }
          // 貼到沙面的地方淡掉，不要被地面切出一條直線
          a *= smoothstep(-.001, .009, vHigh);
          if(a < .003) discard;
          gl_FragColor = vec4(c*a, a*vTint.a);
        }`});this.mesh=new D(t,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}add(e){let t=this.at++%this.n,n=e.life;this.place.set([e.x,e.y,e.z,0],t*4),this.move.set([e.vx??0,e.vy??0,e.vz??0,0],t*4),this.look.set([or[e.kind],0,Math.random()*6.28,Math.random()],t*4);let r=e.power??1;this.tint.set([e.color.r*r,e.color.g*r,e.color.b*r,e.opacity??1],t*4),this.own.set([-(e.late??0),n,e.fall??0,e.drag??0,e.size,e.grow??1,e.spin??0,1],t*8),this.live=Math.min(this.n,Math.max(this.live,t+1))}sweep(){this.live=this.at=0,this.own.fill(0),this.mesh.geometry.instanceCount=0}step(e){let t=this.mesh.geometry;if(!this.live)return;let{place:n,move:r,look:i,own:a}=this,o=0;for(let t=0;t<this.live;t++){let s=t*8,c=t*4;if(a[s+1]<=0)continue;a[s]+=e;let[l,u]=[a[s],a[s+1]];if(l>=u){a[s+1]=0,n[c+3]=0;continue}if(o=t+1,l<0)continue;let d=Math.exp(-a[s+3]*e);r[c]*=d,r[c+1]=r[c+1]*d-a[s+2]*e,r[c+2]*=d;for(let t=0;t<3;t++)n[c+t]+=r[c+t]*e;n[c+1]<8e-4&&a[s+2]>0&&(n[c+1]=8e-4,r[c+1]*=-.3,r[c]*=.5,r[c+2]*=.5);let f=l/u;n[c+3]=a[s+4]*(1+(a[s+5]-1)*(1-(1-f)**2)),i[c+1]=f,i[c+2]+=a[s+6]*e}this.live=o,o||(this.at=0),t.instanceCount=o,this.mesh.visible=o>0;for(let e of[`aPlace`,`aMove`,`aLook`,`aTint`]){let n=t.getAttribute(e);n.clearUpdateRanges(),n.addUpdateRange(0,o*4),n.needsUpdate=!0}}},te=le-.015,lr=Math.tan(62*Math.PI/360),ur=[new f(0,0,0,0),new f(0,0,0,0)],dr=class{stage;arena;lens;scene;motes;ink;low;rich;sfx;trash=[];added=[];ghosts=new Map;solids=[];marks=null;panes;want={dim:0,lanterns:0,lamp:!1,hush:!1};rings=[0,1].map(()=>({t:9,speed:1,far:.5,k:1,color:new g,wide:.03}));ringAt=0;power=0;say;constructor(e,t,n,r,i){this.say=i,this.stage=e,this.arena=t,this.lens=n,this.sfx=r,this.scene=t.scene;let{name:a}=e.quality;this.low=a===`low`,this.rich=a===`high`?1:a===`mid`?.65:.35,this.panes=new nr(e,t,()=>this.behind),this.motes=new sr(a===`high`?460:a===`mid`?300:160),this.add(this.motes.mesh),this.ink=this.keep(new z(e)),this.ink.addTo(this.scene)}add(e){return e.visible=!1,this.scene.add(e),this.added.push(e),e}keep(e){return this.trash.push(e),e}solid(e,t,n,r={}){let i=new un(this.arena,e,t,n,r);return this.keep(i.mesh),this.add(i.mesh),this.solids.push(i),i}ghost(e){let t=this.ghosts.get(e);if(!t){t=this.keep(new er(e,this.low?2:4));for(let e of t.meshes)this.add(e);this.ghosts.set(e,t)}return t}marking(){this.marks??=new ar(this.low?24:48),this.marks.mesh.parent||(this.keep(this.marks.mesh.geometry),this.keep(this.marks.mesh.material),this.add(this.marks.mesh))}mark(e){this.marks?.add(e)}clear(e){return this.keep(rr(this.panes,e))}get behind(){return this.low?null:this.stage.post.half?.texture??null}film(e,t){this.lens.film(e,t)}frame(e,t,n){let r=t.flatMap(e=>e instanceof se?function(e){e.ends(ur,0);let t=e.anim.headWorld,n=e.actor.model.group.scale.x;return[[t.x,t.y+.004,t.z,.021*n],...ur.map(e=>[e.x,e.y,e.z,e.w])]}(e):[e]),{aspect:a}=this.arena.camera,{fov:o=a<.8?40:28,pad:s=.08,most:c=9,az:l,el:u,...d}=n,[f,p,m,h]=[Math.sin(l),Math.cos(l),Math.sin(u),Math.cos(u)],T=Math.tan(o*Math.PI/360),[_,v,y]=[0,1,2].map(e=>r.reduce((t,n)=>t+n[e],0)/r.length),b=.2,x=1;for(let e=0;e<9;e++){let t=T*a,[n,i,o,l]=[9,-9,9,-9];for(let[e,t,a,s]of r){let[r,c,u]=[e-_,t-v,a-y],d=Math.max(.04,b-(r*f+u*p)*h-c*m),T=r*p-u*f,x=c*h-(r*f+u*p)*m;n=Math.min(n,(T-s)/d),i=Math.max(i,(T+s)/d),o=Math.min(o,(x-s)/d),l=Math.max(l,(x+s)/d)}let[u,d]=[(n+i)/2*b,(o+l)/2*b];_+=p*u-f*m*d,y+=-f*u-p*m*d,v+=h*d,x=(l-o)/(2*T),b=Math.min(c,b*Math.max((i-n)/(2*t*(1-s)),(l-o)/(2*T*(1-s))));let S=_*f+y*p,C=Math.max(.12,-S+Math.sqrt(Math.max(0,S*S+te*te-_*_-y*y)));if(e<6&&b*h>C&&T<lr){let e=Math.min(lr/T,b*h/C);T*=e,b/=e}}let S=n.up??(a<.8?-.16*i((.8-x)/.45):0);this.lens.film(e,{x:_,y:v-S*2*b*T,z:y,az:l,el:u,w:2*b*T*a,h:2*b*T,near:b,...d})}get camera(){return this.arena.camera}shake(e){this.lens.shake(e)}dim(e){this.want.dim=Math.max(this.want.dim,e)}lanterns(e){let{arena:t,want:n}=this;t.lanterns.x<.01&&(t.lanterns.y=this.lens.angle+Math.PI),n.lanterns=Math.max(n.lanterns,e)}lamp(e,t,n,r,i,a=!1){a&&this.want.lamp||(this.want.lamp=!0,this.power=i,this.arena.shine(e,t,n,r,i))}float(e,t,n,r,i){this.arena.grains.float(Math.round(e*this.rich),t,n,r,i)}drop(){this.arena.grains.drop()}kick(e,t,n,r=0,i=.5,a=.5,o=Math.PI){this.arena.grains.throw(Math.round(e*this.rich),t,n,r,o,i,a)}dust(e,t,n,r=0,i=.2,a=.14){this.arena.dust.puff(e,t,n,r,i,a)}dent(e,t,n,r,i=0,a=1){this.arena.scuffs.dent(e,t,n,r,i,a)}stain(e,t,n,r,i=1){this.arena.scuffs.stain(e,t,n,r,i)}fade(e,t){this.arena.scuffs.fade(e,t)}ring(e,t,n,r={}){let i=this.ringAt++%2,a=this.rings[i];Object.assign(a,{t:0,speed:r.speed??.9,far:r.far??.45,k:r.push??1,wide:r.wide??.035}),a.color.copy(n).multiplyScalar(r.power??1),this.arena.waves[i].set(e,t,0,0)}sound(e,t=1){this.sfx.play(e,t,!0)}voice(e,t,n){this.sfx.add(e,t,n)}hush(){this.want.hush=!0}step(e,t){let{arena:n,want:r}=this,i=ie(n.dim,r.dim,r.dim>n.dim?13:7,e);if(n.dim=i<.003&&!r.dim?0:i,!r.lamp&&this.power>0){this.power=this.power<2e-4?0:this.power*Math.exp(-16*e);let{position:t,color:r}=n.lamp;n.shine(t.x,t.y,t.z,r,this.power)}let{lanterns:a}=n;a.x=r.lanterns?r.lanterns:a.x<.01?0:ie(a.x,0,4,e),this.sfx.hush(r.hush),r.dim=r.lanterns=0,r.lamp=r.hush=!1;for(let[e,r]of this.rings.entries()){let i=n.waves[e];if(r.t>5)continue;r.t+=t;let a=r.t*r.speed/r.far,o=Math.max(0,1-a)**1.5;i.z=r.far*(1-(1-Math.min(1,a))**1.6),i.w=o*r.k,n.wavesLit[e].set(r.color.r*o,r.color.g*o,r.color.b*o,r.wide),a>=1&&(r.t=9,i.w=0)}this.panes.step(t),this.motes.focus.value=this.stage.post.focus.distance,this.motes.step(t);for(let e of this.solids)e.step(t);this.marks?.step(t),this.ink.step();for(let e of this.ghosts.values())e.step(t)}sweep(){this.motes.sweep();for(let e of this.solids)e.sweep();this.marks?.sweep(),this.arena.grains.sweep(),this.arena.dust.sweep(),this.arena.scuffs.clean();for(let e of this.ghosts.values())e.sweep();for(let[e,t]of this.rings.entries())t.t=9,this.arena.waves[e].w=0;this.want.dim=this.want.lanterns=this.power=0,this.arena.dim=this.arena.lanterns.x=0,this.arena.shine(0,-9,0,ei,0),this.sfx.hush(!1),this.lens.release()}warm(e){for(let t of this.added){t.visible=e,e&&ti.set(t,t.position.y),t.position.y=e?-4:ti.get(t)??0,t.updateMatrixWorld(!0);let n=t.isMesh&&`count`in t?t:null;n&&e&&(n.count=Math.max(1,n.count))}this.ink.warm(e)}dispose(){this.sweep();for(let e of this.added)e.removeFromParent();for(let e of this.trash)e.dispose();this.motes.mesh.geometry.dispose(),this.motes.mesh.material.dispose()}},ei=new g(0,0,0),ti=new WeakMap;[0,1,2,3].map(()=>new c);var ni={street:`#ffb35a`,suburb:`#ffd27a`,forest:`#9fe08a`,beach:`#6fd3ff`,snow:`#c9ecff`},ri=e=>new g(ni[x(e).region??``]??`#fff0d0`);function ii(e,t){let n=ri(e);return{play(e){let{me:r,you:i}=e,a=e.land[1],o=ue([0,1],[a,.03],[a+.1,1])(e),s=en(e,t,{tint:n});if(r.pose=o<.5?P.stand:o<1.1?P.inhale:O.ready,s<1)return;let c=de(o,a-.34,a);o>a-.34?(r.pose=o<a+.12?O.leap:o<a+.5?P.proud:O.ready,r.lift=.03*N(o,a-.34,a-.2,a-.12,a)):r.pose=O.coil,nt(e,.085,c),o>a+.1&&F(e,`me`,A(o,a+.1,a+.55)),e.once(`go`,o>a-.32,()=>{t.sound(`gust`,.7),t.kick(120,r.shown.x,r.shown.z,e.dir+Math.PI,.6,.6,.8)}),function(e,t,n,r,i){if(e.out===`dodge`)return st(e,t,n,r);if(e.out===`block`)return ct(e,t,n,r);let a=i.style??(i.k>.5?`flung`:`slide`),o=e.you;if(n<r)return;o.tempo=2.6;let s=i.up??e.seconds-.08;if(a===`slide`){let i=j(n,r,r+.5);F(e,`you`,i),o.pose=n<r+.42?O.hurt:O.ready,o.pitch=-.4*N(n,r,r+.05,r+.14,r+.45),o.lift=.008*M(n,r,r+.2),ot(e,t,o,`slide`,i)}else if(a===`side`){F(e,`you`,j(n,r,r+.55));let a=A(n,r,r+.55);o.pose=a>.06&&a<.9?O.ball:O.ready,o.roll=e.side*tt*a,o.lift=(i.high??.03)*M(n,r,r+.3)+.004*Math.abs(Math.sin(a*tt)),o.legs(+(a>.04&&a<.86),[.5,.7,.6]),e.once(`fall`,n>r+.3,()=>L(t,o,i.k*.8,e.dir))}else{F(e,`you`,j(n,r,r+.525));let a=j(n,r,r+.42),c=A(n,Math.max(r+.42+.1,s-.34),s);o.pose=c>.7?O.ready:O.ball,o.pitch=-Math.PI*u(.94,1,c)*a,o.roll=e.side*Math.PI*c,o.yaw+=e.side*Math.PI*c,o.lift=(i.high??.055)*M(n,r,r+.42)+.012*M(n,r+.42,r+.42+.16),o.legs(c>.75?0:1,[.6,.6+.35*Math.sin(n*26),.5],[.6,.6+.35*Math.sin(n*26+2.4),.5]),e.once(`fall`,n>r+.42-.02,()=>L(t,o,i.k,e.dir))}e.once(`ouch`,!0,()=>t.sound(i.k>.45?`squeal`:`squeak`,.6+i.k*.4)),o.anim.talk=.9*N(n,r,r+.03,r+.16,r+.3)}(e,t,o,a,{k:.75}),function(e,t,n,r){let i=e.me;e.out!==`dodge`||n<r+.25||(i.pose=A(n,r+.45,r+.62)>.4?O.flop:O.ready,i.pitch=.4*N(n,r+.4,r+.52,r+.6,r+.85),i.gaze.copy(t.camera.position),i.tempo=3,e.once(`trip`,n>r+.55,()=>{L(t,i,.25,e.dir),t.sound(`squeak`,.7)}))}(e,t,o,a),e.once(`land`,o>=a&&e.out!==`dodge`,()=>{t.sound(`boom`,.9),t.shake(1),t.ring(i.shown.x,i.shown.z,n,{power:.5})}),t.frame(`hit`,[r,i],{az:e.dir+e.view*(e.tall?2.5:1.8),el:.13,ease:7,deep:.09}),t.dim(.5*(1-A(o,a,a+.4)))},rest(){}}}var ai={"form-ember":{root:[.05,.012,.006],tip:[.95,.2,.03],body:.72,mane:.85,glow:[2.3,.62,.09],coal:1,edge:[3,.9,.2],long:.12,ruff:.35,iris:[1.5,.42,.06],slit:.3},"form-tiger":{root:[.24,.13,.045],tip:[.52,.34,.14],body:.55,mane:.6,glow:[.05,.04,.02],edge:[1.2,.8,.3],long:.1,ruff:.4,spots:.86,iris:[.62,.52,.1],slit:.85},"form-tide":{root:[.02,.05,.09],tip:[.2,.55,.78],body:.6,mane:.7,glow:[.12,.85,1.6],edge:[.3,1.6,2.6],flow:.75,long:.05,iris:[.12,.85,1.4],slit:.1},"form-frost":{root:[.34,.42,.5],tip:[.95,.98,1],body:.8,mane:.86,glow:[.12,.18,.24],edge:[1.2,1.8,2.4],frost:1,long:.3,ruff:.8,iris:[.36,.72,1.1],slit:.1},"form-giant":{root:[.12,.1,.08],tip:[.95,.9,.72],body:.2,mane:.4,glow:[.3,.27,.18],edge:[1.4,1.3,.9],long:.2,ruff:.5,iris:[.9,.8,.45],slit:0}},oi=new c;function si(e,t){let n=ri(e),r=ai[e]??ai[`form-ember`],o=null,s=e=>{let n=e.me.centre(oi);t.sound(`poof`,1);let r=new g(`#b9b2a8`);for(let e=0;e<16*t.rich+4;e++)t.motes.add({kind:`soft`,x:n.x,y:n.y,z:n.z,vx:(Math.random()-.5)*.3,vy:Math.random()*.16,vz:(Math.random()-.5)*.3,life:.6+Math.random()*.4,size:.014,grow:2.6,color:r,power:.16,opacity:.5,drag:4})};return{play(a){let{me:s,t:c}=a;o=s,a.pace(1);let u=a.seconds,d=A(c,K,u-.95);if(l(s.actor.model,r,d,c,A(c,K+.2,u-.8)*1.3,1-A(c,u-1,u-.5),1+.3*(a.level-1)),!tn(a,t))return;s.pose=c<1.25?P.stand:c<u-.85?P.inhale:P.proud,s.float=.8*A(c,K,K+.3)*(1-A(c,u-.9,u-.7));let f=U(t,s.shown.yaw),{word:p,...m}=W(a,s,f,{tall:z.tall(e)});t.film(`change`,{...m,y:m.y-.006,w:m.w*1.25,h:m.h*1.25,ease:4,deep:.05}),a.once(`brush`,!0,()=>t.sound(`brush`,1)),t.ink.write({id:e,level:a.level,...p,tint:n,done:i((c-K-.1)/.5),gone:A(c,u-.85,u-.5)}),t.dim(.72);let h=s.centre(oi);t.lamp(h.x+Math.sin(f)*.03,h.y+.05,h.z+Math.cos(f)*.03,n,.006*d),a.once(`burst`,c>u-.85,()=>{t.sound(`boom`,.8),t.shake(.7),t.ring(h.x,h.z,n,{power:.7}),t.kick(200,h.x,h.z,0,.6,.7)})},during(e){o=e.body,l(e.body.actor.model,r,1,e.t+3,1,0,1+.3*(e.level-1))},back(e){e.pace(1);let{me:n}=e;F(e,`me`,A(e.t,0,.4)),F(e,`you`,A(e.t,0,.4)),e.once(`poof`,e.t>.28,()=>s(e)),e.t>.28?a(n.actor.model):l(n.actor.model,r,1,e.t+9,1-i(e.t/.28)),n.pose=e.t<.3?O.coil:O.ready,n.gaze.copy(t.camera.position),n.anim.signal.groom=e.t>.5?.8*(1-A(e.t,1,1.2)):0},rest(){o&&a(o.actor.model),o=null}}}var ci=Object.assign({"./art-frost.ts":()=>h(()=>import(`./art-frost-B821K91b.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url),"./art-seeds.ts":()=>h(()=>import(`./art-seeds-hs2g4jTj.js`),__vite__mapDeps([10,1,2,3,4,5,6,7,8,9]),import.meta.url),"./form-lion.ts":()=>h(()=>import(`./form-lion-DXoMvBGq.js`),__vite__mapDeps([11,1,2,3,4,5,6,7,8,9]),import.meta.url)}),li=new g,ui=class e{kit;bodies;pieces=new Map;spells;now=null;later=[];faded=new Set;constructor(e,t,n){this.kit=e,this.bodies=t;let r=n.beats.at(-1);this.spells=n.beats.flatMap((e,t)=>{if(e.act!==`form`)return[];let i=n.beats.slice(t).find(t=>t.act===`revert`&&t.who===e.who);return[{who:e.who,id:e.art,level:e.level,from:e.t+e.dur,to:i?.t??r.t+(r.who===e.who?.05:2.4),cutShort:!i}]})}static async load({fight:t,bodies:n,stage:r,arena:i,lens:a,sfx:o,say:s,alive:c}){let l=new dr(r,i,a,o,s);l.voice(`omen`,.6,()=>{let e=Q(e=>47+22*Math.exp(-e/.09)),t=X(170);return Y(1.15,(n,r)=>e(n)*Z(n,.012,.34)+t(J())*1.5*Math.sin(Math.PI*Math.min(1,r*1.2))**2*.55)}),l.voice(`brush`,.2,()=>{let e=X(5200),t=X(1100),n=[0,.1,.17,.26,.33,.41];return Y(.6,r=>{let i=J(),a=n.reduce((e,t,n)=>e+(r>t&&r<t+.1?Math.sin((r-t)/.1*Math.PI)**1.4*(.6+.1*n):0),0);return(e(i)-t(i))*a})}),l.voice(`glint`,.13,()=>on(3120,.5,[[1,1,.6],[1.51,.5,.4],[2.3,.3,.3]])),l.voice(`poof`,.36,()=>{let e=X(1500),t=Q(e=>240-150*Math.min(1,e/.12));return Y(.3,n=>e(J())*Z(n,.006,.075)*1.6+t(n)*Z(n,.004,.045)*.6)}),l.voice(`boom`,.95,()=>{let e=Q(e=>38+84*Math.exp(-e/.035)),t=X(700),n=X(3600);return Y(.62,r=>e(r)*Z(r,.002,.15)+t(J())*Z(r,.001,.05)*1.3+n(J())*Z(r,.02,.13)*.24)}),l.voice(`gust`,.3,()=>{let e=X(1900),t=X(260);return Y(.7,(n,r)=>{let i=J();return(e(i)-t(i))*Math.sin(Math.PI*r)**1.6})});let u=new e(l,n,t);try{let e=new Map;for(let n of t.beats)(n.act===`art`||n.act===`form`)&&e.set(`${n.who}:${n.art}`,n);let n=[...new Set([...e.values()].map(e=>e.art))];if(await Promise.all([n.length?l.ink.load(n):null,...[...e].map(async([e,t])=>{let n=t.art,r=ci[`./${n}.ts`];u.pieces.set(e,r?await(await r()).default(l):y(n)?si(n,l):ii(n,l))})]),!c())throw Error(`left`);return l.warm(!0),await r.renderer.compileAsync(i.scene,i.camera),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(()=>e()))),l.warm(!1),u}catch(e){if(u.dispose(),c())throw e;return null}}play(e,t){let n=this.pieces.get(`${e.who}:${e.art}`);n&&(this.now?.cast!==t&&(this.leave(e.t),e.act!==`revert`&&(this.stop(n),n.rest()),t.view=this.kit.lens.side(t.dir),this.now={piece:n,cast:t}),e.act===`revert`?n.back(t):n.play(t))}leave(e,t=0){let{now:n}=this;n&&(this.now=null,this.kit.lens.release(),this.kit.drop(),n.piece.after&&this.later.push({...n,end:e,until:e+t}))}stop(e){let t=this.later.findIndex(t=>t.piece===e);t>=0&&this.later.splice(t,1)}over(e,t,n,r){for(let i of this.spells){if(e<i.from||this.faded.has(i))continue;let a=this.pieces.get(`${i.who}:${i.id}`);if(!a)continue;let o=i.to-e;o>0?a.during({id:i.id,level:i.level,body:this.bodies[i.who],foe:this.bodies[+!i.who],t:e-i.from,left:o,dt:t,still:r,acting:n.who===i.who,u:n.dur?(e-n.t)/n.dur:1}):i.cutShort&&(this.faded.add(i),a.rest(),this.kit.sound(`poof`,.8))}for(let t of[...this.later]){let n=e-t.end;t.until>e&&t.piece.after(t.cast,n,t.until-e)||(this.later.splice(this.later.indexOf(t),1),t.piece.rest())}}step(e,t){let{arena:n}=this.kit,r=n.dim;if(this.kit.step(e,t),n.dim!==r)for(let{actor:e}of this.bodies)e.model.whiskers.light(li.copy(n.level).multiplyScalar(1-.6*n.dim),n.key.position),e.model.setCatchlight(li.copy(n.catchlight).multiplyScalar(1+.55*n.dim),1)}skip(){this.now=null,this.later.length=0;for(let e of this.spells)this.faded.add(e);for(let e of this.pieces.values())e.rest();this.kit.sweep()}dispose(){for(let e of this.pieces.values())e.rest();this.kit.dispose()}};export{N as A,it as C,M as D,L as E,et as M,j as O,ct as S,F as T,ui as Troupe,z as _,Y as a,nt as b,Q as c,V as d,q as f,en as g,tn as h,X as i,A as j,ue as k,K as l,U as m,rn as n,J as o,W as p,Z as r,an as s,on as t,B as u,P as v,at as w,st as x,rt as y};