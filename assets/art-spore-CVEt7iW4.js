import{$i as r,$r as d,Al as dr,Bi as e,Ci as i,Cl as a,Di as o,Dl as s,Fr as c,Hr as l,Ir as u,Si as t,ba as f,hi as p,kl as m,mi as h,oa as g,pi as _,ps as v,rr as y,va as b,wl as x,ya as S}from"./index-BTD6eOCh.js";import{b as C}from"./show-BV5-avDc.js";import{D,E as ee,J as te,K,Q as ne,R as re,T as E,V as ie,Y,Z,a as ae,c as oe,d as se,f as ce,l as le,o as ue,q as de,w,z as et}from"./arts-nRY23z_3.js";var A=Math.PI*2,j=new S(0,1,0),[M,N,P,F,tt]=[0,1,2,3,4].map(()=>new S),nt=[new f,new f],I=new t,[L,R]=[new e,new e],z=.028,B=34,rt=[e=>{let t=e*2.5;return[.0058*Math.sin(t),.0014-.0074*(1-Math.cos(t))*(t<1.57?1:.86+.14*Math.exp(-(t-1.57)*6))]},e=>{let t=e*1.7;return[.0098*Math.sin(t)**.94,.0014-.0101*(1-Math.cos(t))]},e=>{let t=e*1.22;return[.0152*Math.sin(t),.0014-.0131*(1-Math.cos(t))-.0012*(1-Math.exp(-((e/.2)**2)))]}];function it(e,t){let[n,r]=[e(Math.max(0,t-.01)),e(Math.min(1,t+.01))],[i,a]=[r[0]-n[0],r[1]-n[1]],o=Math.hypot(i,a)||1;return[-a/o,i/o]}var at=e=>s(.0014,16e-5,e**.6),V=[{x:0,z:0,size:1.08,lean:[.1,-.12],turn:.4},{x:-.0105,z:.0045,size:.72,lean:[-.5,.12],turn:2.1},{x:.0102,z:.0052,size:.6,lean:[.52,.2],turn:4},{x:.0035,z:-.0112,size:.8,lean:[.26,-.5],turn:5.2},{x:-.0068,z:-.0088,size:.5,lean:[-.4,-.52],turn:1.2}],ot=[1,3,5],H=`
attribute vec3 aBell, aEgg, aEggN; attribute vec4 aKind;
attribute vec4 aState; // 傘張開幾成、頂端往旁邊彎多少（公尺）、長高幾成
varying vec4 vCap; varying vec3 vFlesh;
vec3 capN;
vec3 capAt(){
  float o = aState.x, e = 1. - o, high = ${z}*aState.w;
  bool stem = aKind.x < .5;
  float up = stem ? aKind.y : 1.;
  vec3 p = (aEgg*e*e + aBell*2.*o*e + position*o*o)*mix(.62, 1., aState.w);
  capN = normalize(mix(aEggN, normal, o));
  // 莖是彎的，越上面彎越多；傘跟著莖頂的方向歪
  vec2 lean = 2.*aState.yz/max(high, .006)*up;
  p.xz += lean*p.y;
  p.y += high*up - dot(lean, p.xz)*(stem ? 0. : 1.);
  p.xz += aState.yz*up*up;
  capN = normalize(capN + vec3(lean*capN.y, -dot(lean, capN.xz)).xzy);
  return p;
}
`,st=class{mesh;top=new S;root=new S;grown=V.map(()=>0);open=V.map(()=>0);sag=0;state;swing=V.map(()=>[0,0,0,0]);seat=new S;was=new S;speed=new S;host=null;constructor(e,t){let{asset:n,rest:r}=t.actor.model,i=n.fur.getAttribute(`position`),a=s(r.spine.z,r.chest.z,.42);this.seat.set(0,0,a);for(let e=0;e<i.count;e++)Math.abs(i.getX(e))<.004&&Math.abs(i.getZ(e)-a)<.006&&(this.seat.y=Math.max(this.seat.y,i.getY(e)));let l=e.keep(function(e){let[t,n,r,i,a,o,l]=[[],[],[],[],[],[],[]],[d,f,p]=e?[24,7,2]:[68,15,5],m=(e,c,l,u,d,f=0,p=!1)=>{let[m,h]=[1+(.035*Math.sin(3*l+1)+.022*Math.sin(7*l+2.2))*c**3,(7e-4*Math.sin(2*l+.6)+3e-4*Math.sin(5*l))*c**3],[g,_]=[Math.cos(l),Math.sin(l)];for(let[e,i]of[r,n,t].entries()){let[t,n]=u(rt[e]),r=e/2;i.push(g*t*s(1,m,r),n+h*r,_*t*s(1,m,r))}for(let[e,t]of[[0,a],[2,i]]){let[n,r]=d(rt[e]);p?t.push(-_,0,g):t.push(g*n,r,_*n)}o.push(e,c,l,f)},h=(e,t,n,r=!1)=>{for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=e+i*(t+1)+n,o=a+t+1;l.push(...r?[a,o,a+1,a+1,o,o+1]:[a,a+1,o,a+1,o+1,o])}},[g,_]=e?[6,5]:[12,11];for(let e=0;e<=_;e++)for(let c=0;c<=g;c++){let[l,u]=[e/_,c/g*A],d=(s(.0021,.0014,dr(0,.35,l))+6e-4*Math.exp(-((l/.08)**2)))*(1+.05*Math.sin(u*3+l*5));for(let e of[r,n,t])e.push(Math.cos(u)*d,0,Math.sin(u)*d);for(let e of[a,i])e.push(Math.cos(u),0,Math.sin(u));o.push(0,l,u,0)}h(0,g,_,!0);let v=t.length/3;for(let e=0;e<=f;e++)for(let t=0;t<=d;t++)m(1,e/f,t/d*A,t=>t(e/f),t=>it(t,e/f));h(v,d,f);let y=(e,t,n=0)=>{let[r,i]=e(t),[a,o]=it(e,t),s=at(t)+n;return[Math.max(8e-4,r-a*s),i-o*s]};v=t.length/3;for(let e=0;e<=p;e++)for(let t=0;t<=d;t++){let n=1-e/p*.94;m(2,n,t/d*A,e=>y(e,n),e=>it(e,n).map(e=>-e))}h(v,d,p);let[b,S]=e?[18,3]:[68,6],C=[7e-4,.0017,.0027];for(let e=0;e<b;e++){let n=(e+.5)/b*A,r=e%2?.6:.14;v=t.length/3;for(let t=0;t<=S;t++)for(let i of[0,1]){let a=t/S,o=s(r,.985,a),c=Math.sin(Math.PI*x(.06+a*.94))**.6*(e%2?.6:1);m(3,o,n,e=>y(e,o,i*c*C[rt.indexOf(e)]),()=>[0,0],i,!0)}h(v,1,S)}let D=new u;for(let[e,s,l]of[[`position`,t,3],[`aBell`,n,3],[`aEgg`,r,3],[`normal`,i,3],[`aEggN`,a,3],[`aKind`,o,4]])D.setAttribute(e,new c(new Float32Array(s),l));return D.setIndex(l),D}(e.low));this.state=new _(new Float32Array(V.length*4),4),this.state.setUsage(d),l.setAttribute(`aState`,this.state);let f=e.keep(new o({side:2,roughness:.4,envMapIntensity:.8}));f.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${H}`).replace(`#include <beginnormal_vertex>`,`vec3 transformed = capAt(); vec3 objectNormal = capN;`).replace(`#include <begin_vertex>`,`vCap = aKind; vFlesh = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          ${y}
          varying vec4 vCap; varying vec3 vFlesh; vec3 capThrough; float capHeight;`).replace(`#include <color_fragment>`,`
          float s = vCap.y, pleat = .5 + .5*cos(vCap.z*${B}.);
          if(vCap.x < .5){
            // 莖：直的細絲，底下帶一點褐色
            float silk = grit(vec3(cos(vCap.z)*7., s*4., sin(vCap.z)*7.))*.6 + grit(vec3(cos(vCap.z)*19., s*7., sin(vCap.z)*19.))*.4;
            diffuseColor.rgb = mix(vec3(.42, .23, .1), vec3(.84, .7, .48), smoothstep(.02, .5, s))*(.72 + .42*silk);
            capThrough = vec3(1., .68, .34)*.42*(.6 + .6*silk);
            capHeight = silk*.0001;
          } else if(vCap.x < 1.5){
            // 傘面：頂端栗色、往邊緣變蜂蜜色再變淡。越靠近邊緣肉越薄，看得到底下一片一片的菌褶
            float edge = smoothstep(.26, .8, s), mottle = grit(vFlesh*420.)*.6 + grit(vFlesh*1100.)*.4;
            vec3 c = mix(vec3(.13, .042, .012), vec3(.47, .2, .052), smoothstep(.02, .46, s + (mottle - .5)*.16));
            c = mix(c, vec3(.78, .53, .26), smoothstep(.42, 1., s + (mottle - .5)*.12));
            diffuseColor.rgb = c*mix(1., mix(.5, 1.1, pleat), edge)*(.84 + .3*mottle);
            // 剛冒出來的傘上有一層亮亮的細粉，雨一淋就掉光
            float mica = step(.9, grit(vFlesh*2600.))*smoothstep(.75, .1, s);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .56, .36), mica*.55);
            capThrough = mix(vec3(.42, .08, .008)*.4, vec3(1., .5, .15), smoothstep(.12, .88, s))*mix(1., mix(.2, 1.25, pleat*pleat), edge);
            capHeight = (pleat*edge*.9 + mottle*.35 + mica*.5)*.00022;
          } else {
            diffuseColor.rgb = vec3(.74, .53, .32)*(vCap.x > 2.5 ? mix(.62, 1., vCap.w) : .5);
            capThrough = vec3(1., .56, .24)*(vCap.x > 2.5 ? .55 : .8*(.3 + .7*pleat));
            capHeight = 0.;
          }`).replace(`#include <roughnessmap_fragment>`,`
          // 傘頂是濕的，邊緣乾一點
          float roughnessFactor = vCap.x > .5 && vCap.x < 1.5 ? mix(.24, .5, smoothstep(.1, .9, vCap.y)) : .72;`).replace(`#include <normal_fragment_maps>`,`normal = gritBump(normal, capHeight, 1.);`).replace(`#include <opaque_fragment>`,`
          #if NUM_DIR_LIGHTS > 1
          {
            // 背後的光從傘裡透過來
            vec3 lit = directionalLights[0].color*clamp(.22 - dot(normal, directionalLights[0].direction)*.78, 0., 1.) + directionalLights[1].color*clamp(.22 - dot(normal, directionalLights[1].direction)*.78, 0., 1.);
            #if NUM_POINT_LIGHTS > 0
              vec3 to = pointLights[0].position + vViewPosition;
              float far = dot(to, to);
              lit += pointLights[0].color*clamp(.22 - dot(normal, to)/sqrt(far)*.78, 0., 1.)/max(far, 6e-4);
            #endif
            outgoingLight += lit*capThrough*RECIPROCAL_PI;
          }
          #endif
          #include <opaque_fragment>`)},f.customProgramCacheKey=()=>`duel-mushroom`,this.mesh=e.add(new p(l,f,V.length)),this.mesh.frustumCulled=!1;for(let[e,t]of V.entries())L.setFromUnitVectors(j,M.set(Math.sin(t.lean[0]),1,Math.sin(t.lean[1])).normalize()).multiply(R.setFromAxisAngle(j,t.turn)),this.mesh.setMatrixAt(e,I.compose(N.set(t.x,-.0035,t.z),L,M.setScalar(t.size)));this.mesh.onBeforeRender=()=>this.follow()}follow(){let{host:e,mesh:t}=this;if(!e)return;let{anim:n,model:r}=e.actor,{rig:i}=n;i.follow(`spine`,this.seat,M),i.follow(`chest`,this.seat,N),this.root.copy(M).lerp(N,.42),r.group.localToWorld(this.root),r.group.getWorldQuaternion(R),L.copy(i.rot.spine).slerp(i.rot.chest,.42).premultiply(R),P.copy(j).applyQuaternion(L),F.copy(P).lerp(j,.45).normalize(),L.premultiply(R.setFromUnitVectors(P,F)),t.matrixWorld.compose(this.root,L,M.setScalar(e.size));let[a,,o,s]=[this.state.getY(0),0,this.state.getZ(0),this.state.getW(0)];t.getMatrixAt(0,I),this.top.set(a,z*s,o).applyMatrix4(I).applyMatrix4(t.matrixWorld)}push(e,t){for(let[n,r]of this.swing.entries()){let i=1+.4*Math.sin(n*7);r[2]+=e*i,r[3]+=t*i}}wear(e,t,n){this.host=e,this.mesh.count=t,this.mesh.visible=this.grown[0]>.01,this.was.copy(this.root),this.follow();let r=x(n,.001,.034);P.copy(this.root).sub(this.was).divideScalar(r),(P.length()>1.6||n<=0)&&P.copy(this.speed),F.copy(P).sub(this.speed),this.speed.copy(P),R.setFromRotationMatrix(I.extractRotation(this.mesh.matrixWorld)).invert(),F.applyQuaternion(R),this.push(x(-F.x*.16,-.16,.16),x(-F.z*.16,-.16,.16));for(let[e,t]of this.swing.entries()){let n=640/V[e].size;for(let e=0;e<3;e++)for(let e of[0,1])t[e+2]+=(-n*t[e]-9*t[e+2])*(r/3),t[e]=x(t[e]+t[e+2]*(r/3),-.011,.011);let{lean:i}=V[e],a=this.grown[e];this.state.setXYZW(e,this.open[e],(t[0]-i[0]*.0052)*a,(t[1]-i[1]*.0052+.012*this.sag)*a,a)}this.state.needsUpdate=!0}still(){this.host=null,this.mesh.visible=!1,this.sag=0,this.grown.fill(0),this.open.fill(0);for(let e of this.swing)e.fill(0);this.speed.set(0,0,0)}},ct=.92,lt=`
uniform vec3 uPath[33];
uniform vec4 uFlow;    // 最前面走到哪裡、時間、多寬（公尺）、多亮
uniform vec4 uBeamAt;  // 光束中間的一點、半徑
uniform vec4 uBeamWay; // 光從哪裡來、多亮
uniform vec4 uBlow;    // 被一口氣吹回去：往哪邊飛多遠、過了幾秒
vec3 onPath(float s){
  float x = clamp(s, 0., 1.)*30.;
  int i = int(min(floor(x), 29.));
  float f = x - float(i), g = f*f;
  vec3 a = uPath[i], b = uPath[i + 1], c = uPath[i + 2], d = uPath[i + 3];
  return .5*(2.*b + (c - a)*f + (2.*a - 5.*b + 4.*c - d)*g + (3.*b - a - 3.*c + d)*g*f);
}
/** 河多寬：剛出來細細的，中間散開，繞著頭的時候收緊，最後鑽進鼻子 */
float wideAt(float s){ return uFlow.z*(.14 + .86*smoothstep(0., .26, s))*(1. - .7*smoothstep(.34, .55, s))*(1. - .85*smoothstep(.9, 1., s)); }
/** 第 k 絲走到 s 的時候在哪裡。每一絲繞著中線打轉，像煙一樣互相纏 */
vec3 strandAt(float s, float k, float t){
  vec3 a = vec3(s*8.6 + k*2.4 - t*.7, s*7.1 + k*4.1 + t*.5, s*7.9 + k*1.3 - t*.6);
  float wide = wideAt(s);
  return onPath(s) + wide*sin(a + .9*sin(a.zxy*1.63 + k*5.)) + .24*wide*sin(s*37. + k*vec3(3.1, 7.7, 5.3) + t*vec3(1.9, -2.3, 1.6));
}
/** 在光束裡幾成 */
float inBeam(vec3 p){
  vec3 d = p - uBeamAt.xyz;
  d -= uBeamWay.xyz*dot(d, uBeamWay.xyz);
  return exp(-dot(d, d)/(uBeamAt.w*uBeamAt.w))*uBeamWay.w;
}
`,U={transparent:!0,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201},ut=`
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5453); }
float cloud(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
`,dt=`
vec3 shaftAt(vec2 q){
  vec3 foot = uBeamAt.xyz - uBeamWay.xyz*(uBeamAt.y/max(uBeamWay.y, .1)), p = foot + uBeamWay.xyz*(q.y*.86 - .03);
  return p + normalize(cross(uBeamWay.xyz, cameraPosition - p))*q.x*uBeamAt.w*2.1;
}
`,en=`
${ut}
uniform vec4 uShaft, uFlow;
float rays(vec3 q){
  float x = q.x, t = uFlow.y;
  float ray = cloud(vec2(x*3.4 + 3., q.y*.5 - t*.03))*.62 + cloud(vec2(x*9. + 8., q.y*.8 + t*.05))*.38;
  float dust = .8 + .4*cloud(vec2(x*5. + t*.12, q.y*9. + t*.2));
  return exp(-x*x*4.4)*(1. - x*x)*smoothstep(.16, .8, ray)*dust*smoothstep(1., .55, q.y)*smoothstep(-.002, .05, q.z);
}
`,W=5,tn=class{path=Array.from({length:33},()=>new S(0,-9,0));flow=new f(-1,0,.016,0);beamAt=new f(0,-9,0,.03);beamWay=new f(0,1,0,0);blow=new f(0,0,0,0);shaft=new f(0,0,0,0);parts;pixel={value:.001};kit;constructor(e){this.kit=e;let t={uPath:{value:this.path},uFlow:{value:this.flow},uBeamAt:{value:this.beamAt},uBeamWay:{value:this.beamWay},uBlow:{value:this.blow},uShaft:{value:this.shaft},uFocus:e.motes.focus,uPixel:this.pixel},n=m(71),a=e.rich<1,o=e.low?2400:a?3200:8200,s=a?6:9,l=new h;l.setAttribute(`position`,new c(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),l.setIndex([0,1,2,0,2,3]);let[d,f]=[new Float32Array(o*4),new Float32Array(o*4)],p=()=>(n.next()+n.next()+n.next()-1.5)/1.5;for(let t=0;t<o;t++){d.set([ct*n.next()**1.15,t%s,n.next(),n.next()],t*4);let r=e.low&&t%W===1?.0012:n.chance(.16)?.0085:.0021;f.set([p()*r,p()*r,p()*r,n.next()],t*4)}l.setAttribute(`aSpore`,new _(d,4)),l.setAttribute(`aStray`,new _(f,4)),l.instanceCount=o,e.keep(l);let g=n=>e.keep(new r({...U,depthWrite:n===1,side:2,defines:e.low?{WHOLE:``}:{},uniforms:{...t,uPart:{value:n}},vertexShader:`
        ${lt}
        attribute vec4 aSpore, aStray; uniform vec4 uShaft; uniform float uFocus, uPixel, uPart; varying vec2 vUv; varying vec3 vLit;
        #ifdef WHOLE
          varying vec3 vAt;
          ${dt}
        #endif
        void main(){
          float t = uFlow.y, s = (uFlow.x - aSpore.x)*(.93 + .14*aSpore.z);
          gl_Position = vec4(2., 2., 2., 1.); vUv = position.xy; vLit = vec3(0.);
          #ifdef WHOLE
            vAt = vec3(0., 0., -9.);
            if(gl_InstanceID == 0){
              vec2 q = vec2(position.x, position.y*.5 + .5);
              vec3 p = shaftAt(q);
              vAt = vec3(q, p.y);
              if(uShaft.x > 0.) gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.);
              return;
            }
            // 沒有另外畫煙：每 ${W} 顆拿一顆放大變淡，合起來就是河面上那層光
            bool haze = gl_InstanceID % ${W} == 1;
            if(haze) vAt.z = -19.;
          #endif
          if(s <= 0. || s >= 1. || uFlow.w <= 0.) return;
          vec3 p = strandAt(s, aSpore.y, t);
          // 剛出來的時候在傘底下圍成一圈
          p.xz += vec2(cos(aSpore.w*6.2832), sin(aSpore.w*6.2832))*(.006 + .007*aStray.w)*uFlow.z*62.*smoothstep(.09, 0., s);
          p += aStray.xyz*(.2 + .8*smoothstep(0., .22, s))*(1. - .4*smoothstep(.4, .7, s)) + .0018*sin(t*vec3(2.1, 1.7, 2.6)*(.5 + aSpore.w) + aSpore.z*40.);
          float fade = smoothstep(0., .03, s)*smoothstep(1., .965, s);
          if(uBlow.w > 0.){
            // 被一口氣吹散：越前面的飛越快，一路打轉、慢下來、往下沉
            float gone = max(0., uBlow.w - .1*(1. - s)), run = 1. - exp(-3.4*gone);
            p += uBlow.xyz*run*(.35 + 1.1*aSpore.z*aSpore.z) + run*(aStray.yzx*9. + .03*sin(aSpore.w*40. + gone*vec3(9., 7., 8.)));
            p.y = max(p.y - .05*gone*gone, .002);
            fade *= smoothstep(1.15, .35, gone);
          }
          vec4 mv = viewMatrix*vec4(p, 1.);
          float far = -mv.z;
          if(far < .06) return;
          float size = .00021*(.7 + 1.5*aSpore.w*aSpore.w*aSpore.w);
          #ifdef WHOLE
            // 顆數少，一顆就大一點，整條河才一樣亮
            size *= 1.7;
          #endif
          float sharp = max(size, far*uPixel*.62);
          // 離焦越遠暈得越大、越淡，跟真的鏡頭一樣。清楚的自己寫深度，後製才不會把它跟背景一起糊掉
          float blur = .0034*max(0., abs(far - uFocus) - uShaft.z)/uFocus, r = sqrt(sharp*sharp + blur*blur);
          #ifndef WHOLE
            bool crisp = blur < sharp*1.5;
            if(crisp != (uPart > .5)) return;
          #endif
          float beam = inBeam(p), turn = .5 + .5*sin(t*(5. + 9.*aStray.w) + aSpore.w*60.);
          // 孢子一邊飄一邊翻，正好對著光的那一下會閃
          float lit = (.42 + .75*beam)*(.45 + 1.1*turn*turn*turn) + 4.2*beam*pow(turn, 24.);
          vLit = mix(vec3(.62, .78, .3), vec3(1., .84, .5), clamp(beam*1.4, 0., 1.))*lit*fade*uFlow.w*pow(size/r, 1.6);
          #ifdef WHOLE
            if(haze){
              r = .0032 + .0026*aSpore.w;
              vLit = mix(vec3(.5, .66, .26), vec3(1., .82, .5), beam)*(.034 + .05*beam)*fade*uFlow.w;
            }
          #endif
          mv.xy += position.xy*r;
          gl_Position = projectionMatrix*mv;
        }`,fragmentShader:`
        varying vec2 vUv; varying vec3 vLit; uniform float uPart;
        #ifdef WHOLE
          varying vec3 vAt;
          ${en}
        #endif
        void main(){
          #ifdef WHOLE
            if(vAt.z > -5.){
              gl_FragColor = vec4(vec3(1., .87, .6)*rays(vAt)*uShaft.x, 0.);
              return;
            }
          #endif
          float r = dot(vUv, vUv);
          if(r > 1. || vLit.g < .004) discard;
          #ifdef WHOLE
            if(vAt.z < -15.){
              gl_FragColor = vec4(vLit*(1. - r)*(1. - r), 0.);
              return;
            }
          #endif
          gl_FragColor = vec4(vLit*(uPart > .5 ? 1.25*(1. - .7*r) : smoothstep(1., .8, r)*(.6 + .5*r)), 0.);
        }`})),v=t=>{for(let n of t)n.frustumCulled=!1,e.add(n);return t},y=new i(l,g(0));if(y.renderOrder=11.1,e.low){this.parts=v([y]);return}let b=new i(l,g(1));b.renderOrder=11.2;let x=a?90:170,S=new h,[C,D]=[[],[]];for(let e=0;e<=x;e++)C.push(-1,e/x,0,1,e/x,0),e<x&&D.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);S.setAttribute(`position`,new c(new Float32Array(C),3)),S.setIndex(D),S.setAttribute(`aThread`,new _(new Float32Array(Array.from({length:s},(e,t)=>[t,n.range(.0011,.0026)]).flat()),2)),S.instanceCount=s,e.keep(S);let ee=new i(S,e.keep(new r({...U,depthWrite:!1,side:2,uniforms:t,vertexShader:`
        ${lt}
        attribute vec2 aThread; varying vec4 vAt; varying float vEnds;
        void main(){
          float s = mix(max(uFlow.x - ${ct}, 0.), clamp(uFlow.x, 0., 1.), position.y);
          vec4 a = viewMatrix*vec4(strandAt(s, aThread.x, uFlow.y), 1.), b = viewMatrix*vec4(strandAt(s + .008, aThread.x, uFlow.y), 1.);
          vec2 d = normalize(b.xy/-b.z - a.xy/-a.z + vec2(1e-6, 0.));
          float ends = smoothstep(0., .06, position.y)*smoothstep(1., .9, position.y)*smoothstep(1., .94, s);
          vAt = vec4(position.x, s*46. - uFlow.y*1.2, aThread.x*7., inBeam((vec4(a.xyz, 1.)*viewMatrix).xyz + cameraPosition));
          vEnds = ends*uFlow.w;
          if(uBlow.w > 0.) vEnds *= smoothstep(.12, 0., uBlow.w);
          a.xy += vec2(-d.y, d.x)*position.x*aThread.y*(1. + 1.2*smoothstep(0., .3, s));
          gl_Position = projectionMatrix*a;
        }`,fragmentShader:`
        ${ut}
        varying vec4 vAt; varying float vEnds;
        void main(){
          float n = cloud(vec2(vAt.y, vAt.z))*.6 + cloud(vec2(vAt.y*2.7, vAt.z + vAt.x))*.4, beam = clamp(vAt.w, 0., 1.);
          float a = exp(-vAt.x*vAt.x*4.2)*(1. - vAt.x*vAt.x)*smoothstep(.12, .85, n)*vEnds;
          if(a < .002) discard;
          // 光束外面淡淡一絲綠，進了光束才亮起來
          gl_FragColor = vec4((vec3(.5, .66, .25)*.03 + vec3(1., .82, .5)*.13*beam)*a, 0.);
        }`})));ee.renderOrder=11;let te=e.keep(new u);te.setAttribute(`position`,new c(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),te.setIndex([0,1,2,0,2,3]);let K=new i(te,e.keep(new r({...U,depthWrite:!1,side:2,uniforms:t,vertexShader:`
        uniform vec4 uBeamAt, uBeamWay; varying vec3 vAt;
        ${dt}
        void main(){
          vec3 p = shaftAt(position.xy);
          vAt = vec3(position.xy, p.y);
          gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.);
        }`,fragmentShader:`
        ${en}
        varying vec3 vAt;
        void main(){
          float a = rays(vAt);
          if(a < .002) discard;
          gl_FragColor = vec4(vec3(1., .87, .6)*a*uShaft.x, 0.);
        }`})));K.renderOrder=10.9;let ne=new i(te,e.keep(new r({...U,blendSrc:208,blendDst:201,depthWrite:!1,side:2,uniforms:t,vertexShader:`
        uniform vec4 uBeamAt, uBeamWay; varying vec2 vAt;
        void main(){
          vec3 foot = uBeamAt.xyz - uBeamWay.xyz*(uBeamAt.y/max(uBeamWay.y, .1));
          vec2 along = normalize(uBeamWay.xz + vec2(1e-5, 0.)), q = vec2(position.x, position.y*2. - 1.);
          // 斜斜照下來，影子拉長成橢圓
          vec2 at = foot.xz + (along*q.y/max(uBeamWay.y, .3) + vec2(-along.y, along.x)*q.x)*uBeamAt.w*2.3;
          vAt = q;
          gl_Position = projectionMatrix*viewMatrix*vec4(at.x, .0012, at.y, 1.);
        }`,fragmentShader:`
        ${ut}
        uniform vec4 uShaft; varying vec2 vAt;
        void main(){
          float r = dot(vAt, vAt);
          if(r > 1.) discard;
          float leaf = smoothstep(.3, .62, cloud(vAt*3.1 + 5.)*.65 + cloud(vAt*7. + 2.)*.35);
          gl_FragColor = vec4(vec3(1., .92, .74)*exp(-r*3.4)*(1. - r)*(.25 + .75*leaf)*uShaft.y, 0.);
        }`})));ne.renderOrder=4,this.parts=v([b,y,ee,K,ne])}show(){let{camera:e,stage:t}=this.kit;this.pixel.value=2*Math.tan(e.fov*Math.PI/360)/t.inner.y;let[n,r]=[this.flow.w>0&&this.flow.x>0,this.shaft.x>5e-4];for(let[e,t]of this.parts.entries())t.visible=e<3?n:r}still(){this.flow.set(-1,0,.016,0),this.shaft.set(0,0,0,0),this.blow.set(0,0,0,0);for(let e of this.parts)e.visible=!1}};function nn(e,t,n){let r=x(t)*30,i=Math.min(Math.floor(r),29),a=r-i,[o,s,c,l]=[e[i],e[i+1],e[i+2],e[i+3]];for(let e of[`x`,`y`,`z`])n[e]=.5*(2*s[e]+(c[e]-o[e])*a+(2*o[e]-5*s[e]+4*c[e]-l[e])*a*a+(3*s[e]-o[e]-3*c[e]+l[e])*a**3);return n}var rn=class{mesh;at=new S;film=new f(0,0,0,0);host=null;side=1;r=0;constructor(e){let t=e.clear({shell:!0,tint:new l(.96,1,.95),bend:.02,milk:0,gloss:900,cover:.06,declare:`uniform vec4 uFilm;`,uniforms:{uFilm:{value:this.film}},move:`
        // 底下收成一個小嘴接著鼻孔，整顆軟軟地晃
        float neck = smoothstep(-.45, -1., p.y);
        p.xz *= 1. - .7*neck;
        p.y -= .1*neck;
        float soft = uFilm.y*(sin(uFilm.x*21. + p.y*2.6 + p.x*1.7)*.6 + sin(uFilm.x*15. + p.z*3.)*.4);
        p += normal*soft;
        n = normalize(n + vec3(p.x, 0., p.z)*neck*.8);`,paint:`
        // 膜很薄：上面薄、下面厚，顏色一圈一圈慢慢流。背面那一層也會反光，而且上下顛倒
        float face = clamp(dot(N, V), 0., 1.), rim = pow(1. - face, 2.4);
        float thick = .5 - .2*vRest.y + .13*sin(vRest.x*4. + uFilm.x*1.1 + 1.7*sin(vRest.y*3.7 - uFilm.x*.8 + vRest.z*2.));
        vec3 hue = .5 + .5*cos(6.2831853*(thick*sqrt(1. - (1. - face*face)*.56)*vec3(3.1, 3.75, 4.5)));
        vec3 back = normalize(-V - 2.*face*N + 4.*face*face*V);
        extra = (hue*(.05 + 1.5*rim) + .02)*(nightAt(reflect(-V, N))*.35 + uKeyLit*.05 + lamp0(vAt)*.12) + min(nightAt(back), vec3(7.))*.045 + uKeyLit*glint(-N, V, uKeyDir)*.3;
        // 斜著看的地方照出來的是暗暗的夜空，擋掉後面的亮光；反射掉的顏色就透不過來。在沙子和白毛前面才看得出那一圈
        float edge = pow(1. - face, 1.8);
        tint *= 1. - edge*(.55 + .4*hue);
        alpha = .62 + .34*edge;`});t.fragmentShader=t.fragmentShader.replace(`void main(){`,`vec3 lamp0(vec3 at){ vec3 d = uSpark.xyz - at; return min(uSparkLit/max(dot(d, d), 9e-4), vec3(2.6)); }
void main(){`),this.mesh=e.add(new i(e.keep(new g(1,e.low?20:40,e.low?14:28)),t)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.onBeforeRender=()=>this.follow()}follow(){let{host:e,mesh:t,side:n,r}=this;if(!e)return;let{anim:i,model:a}=e.actor,{nose:o}=a.asset.header.landmarks;i.rig.follow(`head`,M.set(.0014*n,o[1]*.01-.0021,o[2]*.01-4e-4),M),a.group.localToWorld(M),a.group.getWorldQuaternion(R),N.set(.62*n,-.16,.76).applyQuaternion(i.rig.rot.head).applyQuaternion(R),N.y-=.2,N.normalize(),this.at.copy(M).addScaledVector(N,r*1.04),t.matrixWorld.compose(this.at,L.setFromUnitVectors(j,N),P.setScalar(r))}blow(e,t,n,r,i=.02){this.host=e,this.side=t,this.r=n*e.size,this.film.set(r,i,0,0),this.mesh.visible=n>6e-4,this.mesh.visible&&this.follow()}still(){this.host=null,this.mesh.visible=!1}},an=new l(`#d3e59a`),on=new l(`#fff0cb`),sn=new l(`#ffe2b8`),cn=new l(`#e9f4ee`),ln=[new l(`#d9b48a`),new l(`#f3e6d2`),new l(`#a9744a`)],[G,T,q,J,un,k,X,O,Q,$]=[.1,1.1,1.32,1.45,1.83,1.84,2.16,2.42,2.84,2.98],dn=[1,2,3],er=[.0105,.0125,.0148],tr=[.0145,.018,.022],nr=e=>e>=Q;function rr(e,{x:t,y:n,z:r},i=0){let o=a(e.shown.yaw,e.yaw),[s,c]=[t-e.shown.x,r-e.shown.z];return[e.x+s*Math.cos(o)+c*Math.sin(o),n,e.z+c*Math.cos(o)-s*Math.sin(o),i]}function ir(e){return e.ends(nt,0),[rr(e,e.anim.headWorld,.021*e.size),...nt.map(t=>rr(e,t,t.w))]}var ar=v({py:-.4,pz:-.5,p0:-.86,p1:.28,p2:.26,p3:.2,p4:.1,short:.14,flat:.35,handDown:0,hx:1.35,hy:-.9,hz:1.2,curl:.7,hp:1.1,fz:1.7,spread:.5,tail:-.5,earBack:-.3,earFold:0,breathRate:1,breath:2.8}),or=v({py:-.1,pz:-.35,p0:-1.02,p1:.02,p2:.04,p3:.12,p4:.24,handDown:0,hx:1.6,hy:1.3,hz:1.9,curl:0,hp:0,fz:1.5,spread:.55,tail:-.8,earBack:0,lid:0,jaw:.24,breath:0}),sr=v({py:0,p0:-.1,p1:.1,p2:.08,p3:.06,p4:.06,short:.06,flat:.8,handDown:0,hx:1.5,hy:.4,hz:1.7,curl:.4,hp:1.1,earBack:.7,earFold:.4,jaw:.16,breathRate:1,breath:3}),cr=v({py:.1,pz:-.2,p0:.12,p1:.16,p2:.05,p3:-.2,p4:-.24,short:.14,spread:.36,fz:.4,earBack:.8,breath:.6}),lr=[1,-1].map(e=>v({py:-.3,p0:-.14,p1:.2,p2:.08,p3:-.2,p4:-.2,y1:.42*e,y2:.5*e,y3:.5*e,y4:.4*e,r4:-.24*e,short:.1,spread:.2,fz:.5,earBack:.4,breathRate:3})),ur=v({py:-.5,pz:-.3,p0:-.7,p1:.16,p2:.06,p3:-.1,p4:-.1,short:.1,handDown:0,hx:.9,hy:.6,hz:1.8,curl:0,hp:.5,fz:.9,spread:.3,tail:-.6,earBack:.5,breathRate:3,breath:1.4});function n(e,t){e.voice(`spore-pop`,.117,w(.24,[`pad`,0,.85,1.16],[`cork`,9,.63,.76])),e.voice(`spore-open`,.095,w(.4,[`pat`,0,.7,.79],[`air`,29,.72,1.07],[`drop`,83,.24,.83])),e.voice(`spore-sift`,.089,w(1.5,[`sand`,0,.59,.67],[`air`,33,.55,.79],[`husk`,209,.3,1.14],[`sand`,273,.69,.73],[`air`,364,.63,.75],[`sand`,564,.41,.95],[`air`,707,.37,.64],[`husk`,850,.24,.9],[`sand`,1032,.19,.76])),e.voice(`spore-yawn`,.096,E(.72,[`shirt`])),e.voice(`spore-snore`,.089,E(.5,[`paper`])),e.voice(`spore-film`,.076,E(.09,[`rice`]));let n=new st(e,t),r=new tn(e),i=new rn(e),{path:a}=r,o=null,c=null,l=0,u=-9,[d,f,p]=[new S,new S,new S],m=new b,h=new S,g=t=>Math.max(t.h,t.w/e.camera.aspect);function _(t,n,r,i){let a=g(n);if(M.set(r.x*a,r.y*a,-(n.near??.2)),i){let[e,t,r]=[Math.sin(n.az),Math.cos(n.az),-Math.sin(n.el)*M.y];M.set(n.x+t*M.x+e*r,n.y+Math.cos(n.el)*M.y,n.z-e*M.x+t*r)}else M.applyMatrix4(e.camera.matrixWorld);e.ink.write({id:t.id,level:t.level,x:M.x,y:M.y,z:M.z,size:r.size*a,tint:an,done:x((t.t-ae-.03)/.44),gone:Z(t.t,ue-.02,ue+.2)})}function v(t){e.sound(`spore-film`,t);let{x:n,y:r,z:a}=i.at;for(let t=0;t<Math.round(22*Math.max(.5,e.rich));t++){let[o,s]=[Math.random()*A,Math.acos(Math.random()*2-1)-Math.PI/2],[c,l,u]=[Math.sin(o)*Math.cos(s),Math.sin(s),Math.cos(o)*Math.cos(s)],d=i.mesh.matrixWorld.getMaxScaleOnAxis(),f=.1+.32*Math.random();e.motes.add({kind:t%2?`chip`:`spark`,x:n+c*d,y:r+l*d,z:a+u*d,vx:c*f,vy:l*f+.12,vz:u*f,life:.22+.2*Math.random(),size:t%2?4e-4+5e-4*Math.random():5e-4,color:cn,power:t%2?.8:.9,opacity:t%2?.8:0,fall:3.4,drag:2.2,spin:6})}}let y=(e,t,n,r)=>{let i=(e-t)/n;if(i<=0)return 0;let a=i%1;return r*(.55+.45*Math.min(1,i/1.6))*s(i<1?0:.42,1,a<.62?dr(0,.62,a):1-dr(.62,1,a)*(i<1?.55:1))};return{linger:1.7,play(t){let{me:l,you:u,t:b,dir:S,view:E,level:w}=t,[j,F]=[t.out===`dodge`,t.out===`block`],nt=j&&b>t.land[0]+.11&&b<O,I=te([0,1],[J,.24],[un,1])(t),[L,R]=[Math.sin(S),Math.cos(S)],[z,B]=t.from[t.i],[rt,it]=t.from[t.j],at=ot[w-1],H=(e,t)=>Math.sin(t-e.yaw)>0?1:-1,[st,ct]=[t.to[t.j][0]-t.to[t.i][0],t.to[t.j][1]-t.to[t.i][1]],lt=Math.atan2(st,ct),U=lt+E*(j?t.tall?s(2.62,2.8,dr(Q,Q+.3,b)):1.2:t.tall?.42:.9);for(let[e,r]of V.entries()){let i=G+e*.055;n.grown[e]=e<ot[t.level-1]?.42*ne(t.t,i,i+.16)+.58*Z(t.t,i+.06,i+.34):0,n.open[e]=Z(t.t,i+.14,i+.62)*(.72+.28*r.size)+.02*Math.sin(t.t*5+e)}let ut=se(t,e,{tint:an,ownOmen:!0,glow:.0046,dark:.86,el:.1}),dt=S+E*2.35+Math.PI-E*.55,en=S+E*2.35+Math.PI,W=[Math.sin(en)*.36-L*.42,Math.cos(en)*.36-R*.42],tn=Math.atan2(W[0],W[1]);if(b<.5){let r=Z(b,G+.02,G+.16)*(1-Z(b,ae-.12,ae));l.pose=b<.36?D.stand:C.ready,l.gaze.lerpVectors(M.set(z+L*.3,.05,B+R*.3),e.camera.position,r),l.yaw+=.5*E*r,l.lift=.005*K(b,G,G+.12),l.anim.signal.sniff=r,e.moonlight(.9,dt),e.dim(.8);let{root:i}=n,a=l.anim.headWorld,o=l.size,c=t.tall?.58:.4;e.film(`back`,{x:s(i.x,a.x,c),y:i.y+(t.tall?.004:.003)*o,z:s(i.z,a.z,c),az:S+E*s(2.05,1.95,Z(b,0,ae)),el:.1,w:(t.tall?.106:.2)*o,h:(t.tall?.088:.112)*o,near:.22,ease:7,deep:.045,focus:n.top})}else if(b<1.1){l.pose=C.ready,l.gaze.copy(e.camera.position);let n=.5-.12*Y(b,ae+.1,ae+.2,ue-.1,ue);l.wink=[n,n],e.moonlight(.9,le(e,l.shown.yaw)+Math.PI-.5);let r=le(e,l.shown.yaw),{word:i,...a}=oe(t,l,r,{tall:ee.tall(t.id),el:.1}),o=t.tall?{take:a,word:i}:ce(l,{...a,word:i},1.5),s=t.tall?0:.014*l.size;o.take.y+=s;let[u,d]=[(l.actor.model.rest.head.z+.0155)*l.size,.0238*l.size*Math.sign(Math.sin(r-l.yaw))],f=l.anim.headWorld,[p,m]=[z+L*u+R*d-f.x,B+R*u-L*d-f.z],{take:h}=o;h.x+=p,h.z+=m,e.film(`reveal`,h);let v=g(h);c={x:((o.word.x+p-h.x)*Math.cos(r)-(o.word.z+m-h.z)*Math.sin(r))/v,y:(o.word.y+s-h.y)/v,size:o.word.size/v},_(t,h,c,!0)}t.once(`pop`,b>G,()=>{e.sound(`spore-pop`,1),n.push(.1,-.1);let{x:t,y:r,z:i}=n.root;for(let n=0;n<12;n++)e.motes.add({kind:`fluff`,x:t,y:r,z:i,vx:(Math.random()-.5)*.3,vy:.2+.3*Math.random(),vz:(Math.random()-.5)*.3,life:.7+.5*Math.random(),size:.004+.003*Math.random(),color:ln[n%3],power:.8,opacity:1,fall:.7,drag:3,spin:5});e.motes.add({kind:`soft`,x:t,y:r+.004,z:i,vy:.05,life:.6,size:.014,grow:2.2,color:an,power:.16,opacity:.1})});for(let n=1;n<at;n++)t.once(`pop${n}`,b>G+n*.055,()=>e.sound(`spore-pop`,.5));t.once(`open`,b>G+.16,()=>e.sound(`spore-open`,1)),b>=1.1&&(l.x=z,l.z=B,l.pose=b<q+.1?cr:b<X?D.stand:lr[E>0?0:1],l.tempo=3,l.gaze.copy(u.anim.headWorld),l.anim.signal.happy=.4),t.once(`shake`,b>T,()=>{l.anim.play(`shake`,.42,1.5),e.sound(`spore-sift`,1);for(let t=0;t<6;t++)e.motes.add({kind:`soft`,x:n.top.x,y:n.top.y-.006,z:n.top.z,vx:(Math.random()-.5)*.1,vy:.02,vz:(Math.random()-.5)*.1,life:.9,size:.006,grow:3,color:an,power:.14,opacity:.03,drag:2})}),b>T&&b<T+.36&&n.push(.05*Math.sin((b-T)*A*11),.012*Math.sin(b*60)),re(u,d),f.copy(u.anim.headWorld);let rn=(I-T-.04)*1.32;b>T&&function(e,t,n,r,i,a){let[o,c]=[Math.sin(t.dir),Math.cos(t.dir)],[l,u]=[Math.sin(a.az),Math.cos(a.az)],d=t.you.size,f=(e,n)=>{let l=t.dir+Math.PI-t.view*s(.2,a.turns*A+.1,e),u=s(.062,.044,e)*d,f=Math.cos(l-a.az);n.set(r.x+Math.sin(l)*u,Math.max(.012,r.y+(.004-(f>0?.037:.034)*f)*d),r.z+Math.cos(l)*u);let p=x((e*a.turns-a.turns+.3)/.3);return p>0?n.lerp(tt.copy(i).add(P.set(-o*.012,-.004,-c*.012)),p*p*(3-2*p)*.94):n};f(0,N),e[1].copy(n).setY(n.y-.005),e[2].set(n.x+l*.016,n.y-.012,n.z+u*.016);let p=M.set(n.x+l*.026-o*.006,n.y+.006,n.z+u*.026-c*.006);for(let t=0;t<8;t++){let n=t/8,i=1-n,[s,l,u,d]=[i*i*i,3*i*i*n,3*i*n*n,n*n*n],f=.006*Math.sin(a.t*1.7+t*1.3)*Math.sin(Math.PI*n);e[3+t].set(s*p.x+l*(p.x-o*.012)+u*(r.x-o*.1)+d*N.x+c*f,s*p.y+l*(p.y+a.apex)+u*(r.y+a.apex)+d*N.y+f,s*p.z+l*(p.z-c*.012)+u*(r.z-c*.1)+d*N.z-o*f)}for(let t=0;t<20;t++)f((t+1)/20,e[11+t]);e[31].copy(i),e[32].copy(i).add(M.copy(r).sub(i).multiplyScalar(.4)),e[0].copy(e[1]).multiplyScalar(2).sub(e[2])}(a,t,n.top,f,d,{apex:t.tall?.15:.07,turns:dn[w-1],t:I,az:S+E*2.35}),nn(a,Math.min(rn,1),p),!o&&b>=q+.05&&(nn(a,.27,N),o={x:N.x-W[0]*N.y,z:N.z-W[1]*N.y});let cn=Z(b,T,J)*(nt?.12:b<O?1:.26),{flow:ei,beamAt:ti,beamWay:ni,shaft:ri,blow:ii}=r;if(ei.set(rn,I*2.2,tr[w-1]*(e.low?.7:1),(b>T?.9+.1*w:0)*(1-.85*Z(b,X,O))*(b<O)),o&&(M.set(W[0],1,W[1]).normalize(),ti.set(o.x,0,o.z,.036),ni.set(M.x,M.y,M.z,cn)),ri.set(o?(e.low?.2:.27)*cn:0,o?2.4*cn:0,b<q?0:s(.09,.012,Z(b,un,X)),0),j&&b>t.land[0]&&ii.set(-L*(t.gap+.05),.044,-R*(t.gap+.05),b-t.land[0]),r.show(),b>=1.1&&b<O&&(u.x=rt,u.z=it,j?function(t){let n=t.you,r=t.land[0],a=Z(b,J+.05,r-.02)*(1-Z(b,r,r+.03)),o=b>r+.2;if(n.pose=b<r?C.rear:o?C.ready:D.brace,n.tempo=b<r?2:5,n.gaze.copy(o?l.anim.headWorld:p),n.gazeWeight=1-a,n.wink=b<r+.16?[+(a>.1||b>r),+(a>.1||b>r)]:[0,0],n.anim.nuzzle.x=-.55*a+.5*Y(b,r,r+.04,r+.1,r+.3),n.anim.signal.sniff=a,n.anim.talk=.6*a+Y(b,r,r+.02,r+.08,r+.2),n.pitch=.2*Y(b,r,r+.04,r+.1,r+.32),t.once(`sneeze`,b>r,()=>{e.sound(`sneeze`,1),e.sound(`gust`,.7),e.shake(.5),e.kick(60,rt-L*.04,it-R*.04,S+Math.PI,.6,.3,.6)}),b>r-.04){l.pose=C.plop,l.yaw=S+E*.3,l.tempo=7,l.gaze.set(z+L*.2,.075,B+R*.2);let n=Math.max(Y(b,r+.08,r+.12,r+.17,r+.22),.8*Z(b,r+.28,O));l.wink=[n,n],l.anim.signal.sleepy=n,l.anim.signal.sniff=1,l.blown=Y(b,r+.06,r+.12,r+.2,r+.42),l.anim.nuzzle.x=-.2*Y(b,r+.06,r+.12,r+.16,r+.3),t.once(`mine`,b>r+.17,()=>{l.anim.play(`yawn`,.46,1.3),e.sound(`spore-yawn`,1)})}i.blow(l,H(l,S+E*2.4),0,b)}(t):F?function(t){let n=t.you,r=b>t.land[0]+.08,a=Z(b,t.land[0]+.2,O);n.pose=C.rear,n.tempo=2.6,n.gaze.copy(b<k?p:l.anim.headWorld);let o=Z(b,q,J)*(r?1-Z(b,t.land[0]+.08,t.land[0]+.2):1);n.anim.signal.cheeks=r?0:Z(b,q,J);let[,s,c]=et(n,d,`R`);n.hands(o,[.62,s-.25,c+.35,!0]),n.anim.signal.shiver=o*Z(b,J,t.land[0])*.9,n.puff=.3*o,n.wink=r?[a*.95,a*.6]:[0,0],n.anim.talk=.9*Y(b,t.land[0]+.06,t.land[0]+.1,t.land[0]+.2,t.land[0]+.34),t.once(`gasp`,r,()=>e.sound(`gasp`,1)),n.roll=.07*Math.sin((b-t.land[0])*8)*a*E,i.blow(n,H(n,S+E*2.4),0,b)}(t):function(t){let n=t.you,r=Math.max(.5*Z(b,J,k),Z(b,k+.2,X));n.pose=b<k?C.rear:b<X?C.plop:ar,n.tempo=1.7,n.gaze.copy(p),n.gazeWeight=1-Z(b,k,X),n.anim.signal.sniff=1-r,n.anim.signal.sleepy=r,n.wink=[r,r],t.once(`yawn`,b>k,()=>{n.anim.play(`yawn`,.62,1.25),e.sound(`spore-yawn`,1)}),n.anim.nuzzle.x=.5*Z(b,X-.1,X+.1),n.roll=.09*Math.sin((b-k)*6)*Z(b,k,X)*E;let a=H(n,S+E*2.4);i.blow(n,a,y(b,X+.02,.5,er[t.level-1]),b),t.once(`snore`,b>X,()=>e.sound(`spore-snore`,.9))}(t)),b>=O&&(j?function(t,r){let a=t.you,o=nr(b);ie(t,`me`,1),ie(t,`you`,1);let c=H(l,r);if(l.yaw=lt+E*(t.tall?1.4:.42),l.tempo=4,a.yaw=lt+Math.PI-E*(t.tall?-.3:.3),a.tempo=3,a.gaze.copy(i.at),o){let t=b-Q,n=Z(b,Q+.1,$+.1);l.pose=or,a.pose=D.frozen;let r=1-de(b,Q,Q+.24);a.x=s(a.x,m.x,r),a.z=s(a.z,m.y,r),l.puff=.8*(1-n),l.lift=.014*K(b,Q,Q+.13),a.lift=.02*K(b,Q,Q+.15),a.puff=.5*(1-n),l.wink=[0,0],l.anim.nuzzle.y=.5*Math.sin(t*40)*(1-n),l.gaze.lerpVectors(a.anim.headWorld,e.camera.position,Z(b,$+.08,$+.16)),a.gaze.copy(l.anim.headWorld),i.blow(l,c,0,b)}else{let e=(b-O)*7;l.pose=ar,l.wink=[1,1],l.anim.signal.sleepy=1,l.anim.nuzzle.x=.02+.08*Math.sin(e),l.gazeWeight=0,i.blow(l,c,er[t.level-1]*s(.7,1.15,Z(b,O,Q-.06)),b,.02);let n=s(t.tall?.3:.6,1,de(b,O,Q-.05)),r=er[t.level-1]*l.size-.001,[o,,u]=rr(l,i.at),[f,,p]=rr(a,d);a.x=m.x=s(a.x,o-(f-a.x)-Math.sin(a.yaw)*r,n),a.z=m.y=s(a.z,u-(p-a.z)-Math.cos(a.yaw)*r,n),a.pose=C.ready,a.anim.signal.sniff=1,a.anim.nuzzle.x=-.12}t.once(`burst`,o,()=>{i.blow(l,c,er[t.level-1]*1.15,b),v(1),n.push(.12,.06);for(let e of[l,a])e.anim.play(`startle`,.3,1.3);e.sound(`squeak`,.9),e.sound(`chatter`,.5)})}:function(t,r){ie(t,`me`,1),ie(t,`you`,1);let[a,o]=[u,l],c=er[t.level-1]*(F?.62:1),d=nr(b);a.yaw=r+E*.35,a.tempo=4;let f=H(a,r);if(!d)a.pose=ar,a.wink=[1,1],a.anim.signal.sleepy=1,a.anim.nuzzle.x=.06+.1*Math.sin((b-O)*7),a.roll=.05*Math.sin((b-O)*7)*E,a.gazeWeight=0,i.blow(a,f,c*s(.62,1.15,Z(b,O,Q-.02))*(1-.35*Y(b,O+.08,O+.18,O+.2,O+.3)),b,.02+.03*Z(b,Q-.12,Q));else if(b<$){let t=b-Q;a.pose=or,a.puff=.7*(1-Z(b,Q+.06,$)),a.lift=.013*K(b,Q,Q+.12),a.wink=[0,0],a.anim.nuzzle.y=.5*Math.sin(t*42),a.gaze.copy(e.camera.position).setY(.07),i.blow(a,f,0,b)}else{let e=de(b,$,$+.2);a.pose=sr,a.wink=[1,1],a.anim.signal.sleepy=1,a.gazeWeight=0,a.roll=E*2.3*e,a.lift=.006*K(b,$,$+.14),a.legs(e,[.9,.7,.6],[.9,.4,.9]),i.blow(a,f,c*.9*Z(b,$+.12,t.seconds-.02),b)}t.once(`burst`,d,()=>{i.blow(a,f,c*1.15,b),v(1),a.anim.play(`startle`,.3,1.2),e.sound(`squeak`,.8)}),t.once(`flop`,b>$+.08,()=>{e.sound(`plop`,.8),e.sound(`spore-snore`,1),e.kick(40,a.shown.x,a.shown.z,0,.3,.3),e.dent(a.shown.x,a.shown.z,.026,.5,a.yaw,.7)});let p=t.still?1:x((b-O+.06)/($-O));if(o.yaw=r+E-E*A*1.2*(1-p*(2-p)),o.tempo=3.4,b<$-.12&&!t.still)o.pose=lr[E>0?0:1];else{let t=H(o,r),i=.5+.5*Math.sin((b-$)*26),a=[3.2,2.9+.9*i,-.5-.8*i,!0],s=[1.3,-2.6,1.6,!0];o.pose=ur,o.hands(1,t>0?a:s,t>0?s:a),o.gaze.lerpVectors(n.top,e.camera.position,Z(b,$+.16,$+.24)),o.gazeWeight=1,o.anim.nuzzle.z=-.16*t}t.once(`try`,b>O+.1,()=>e.sound(`squeak`,.5)),t.once(`try2`,b>$+.06,()=>e.sound(`squeak`,.6))})(t,U),b>=1.1){if(e.dim(b<q?.8:b<O?1:.85),e.moonlight(b<q?.95:b<O?.55:.7,b<q?dt:nt?S+E*.62+Math.PI+E*.6:tn),b>=q&&b<O&&e.alone(.55),b<q)e.lamp(n.top.x+Math.sin(dt)*.05,n.top.y+.01,n.top.z+Math.cos(dt)*.05,on,.006);else if(nt){let t=l.anim.headWorld;e.lamp(t.x+Math.sin(S+E*1.1)*.08,t.y+.035,t.z+Math.cos(S+E*1.1)*.08,on,.0062)}else if(b<O){let[t,n]=[u.anim.headWorld,j?0:Z(b,un,X)];nn(a,.3,M).lerp(N.set(t.x+Math.sin(S+E*2.75)*.075,t.y+.02,t.z+Math.cos(S+E*2.75)*.075),n),e.lamp(M.x,M.y,M.z,on,s(.013,.0068,n))}else{let t=(j?l:u).anim.headWorld,n=nr(b)?.05:.015;e.lamp(t.x+Math.sin(U-E*.28)*.1,t.y+n,t.z+Math.cos(U-E*.28)*.1,sn,.013)}}if(ut>=1){if(b<q){let{x:r,y:i,z:a}=n.top,o=l.size,s=S+E*2.3,u=t.tall||!c?0:.018*o*Math.sign(c.x),d={x:r+Math.cos(s)*u,y:i-.004*o,z:a-Math.sin(s)*u,az:s,el:-.3,w:(t.tall?.052:.1)*o,h:.052*o,near:.17,ease:10,deep:.024,focus:n.top};e.film(`gills`,d),c&&_(t,d,t.tall?{...c,y:.24}:c,b<ue+.02)}else if(nt){let n=l.anim.headWorld,r=l.size;e.film(`caught`,{x:n.x,y:n.y+(t.tall?.012:.006)*r,z:n.z,az:S+E*.62,el:.03,w:(t.tall?.088:.17)*r,h:(t.tall?.12:.092)*r,near:.22,ease:7,deep:.05,focus:n})}else if(b<O){let r=j?0:Z(b,un,X+.1);h.set((z+rt)/2,.06,(B+it)/2);let i=u.anim.headWorld,o=[u,[n.top.x,n.top.y-.012,n.top.z,.024],[z,.03,B,.03],[i.x,i.y,i.z,.036]];nn(a,.2,N),r<.02?e.frame(`river`,[...o,[N.x,N.y+.012,N.z,.012]],{az:S+E*(t.tall?2.35:1.95),el:.08,pad:.02,ease:6,deep:.16,focus:h}):e.film(`river`,{x:i.x-L*.004,y:i.y+.002,z:i.z-R*.004,az:S+E*(t.tall?2.5:2.4),el:.07,w:(t.tall?.125:.26)*u.size,h:(t.tall?.15:.125)*u.size,ease:7,deep:.05,focus:i})}else{let r=l.anim.headWorld;h.set((t.to[0][0]+t.to[1][0])/2,.05,(t.to[0][1]+t.to[1][1])/2);let[i,a]=[t.to[t.i][0],t.to[t.i][1]];if(j&&t.tall)e.frame(`home`,[...ir(l),...ir(u),rr(l,n.top,.013)],{az:U,el:.2,pad:-.04,ease:9,deep:.2,focus:r});else if(j){let t=s(.36,.6,Z(b,Q-.05,Q+.07)),n=s(.066,.062,Z(b,Q,Q+.2))+.034*K(b,Q-.03,Q+.13);e.film(`home`,{x:i+st*t,y:n,z:a+ct*t,az:U,el:.075,w:.28,h:.125,near:.36,ease:14,deep:.09,focus:r})}else e.frame(`home`,[[t.to[t.j][0],.032,t.to[t.j][1],.044*u.size],[t.to[t.j][0],(t.tall?.086:.106)*u.size,t.to[t.j][1],.013],[t.to[t.j][0]+Math.sin(U)*.062*u.size,.012,t.to[t.j][1]+Math.cos(U)*.062*u.size,.02],[i,.045,a,.05*l.size],[i,.1*l.size,a,.02]],{az:U,el:t.tall?.26:.14,pad:.02,ease:6,deep:.15,focus:h})}}n.wear(l,at,t.dt)},after(t,a,o){let s=x(a-l,0,.05);l=a;let c=Math.min(o,9);for(let e of V.keys())e<ot[t.level-1]&&(n.grown[e]=Math.min(n.grown[e],x(c/.3)));t.once(`gone`,c<.3,()=>e.sound(`spore-pop`,.5)),n.wear(t.me,ot[t.level-1],s),r.shaft.multiplyScalar(Math.exp(-5*s)),r.flow.w=0,r.show();let d=t.you;if(t.out===`dodge`)return i.still(),o>.02;let f=Math.hypot(d.shown.vx,d.shown.vz)>.24||d.shown.lift>.012;f&&a-u>.3&&i.mesh.visible&&v(.7),f&&(u=a);let p=a-u,m=o<.16;m||(d.wink=[1,1],d.anim.signal.sleepy=1,f||(d.anim.nuzzle.x+=.16+.1*Math.sin(a*5))),t.once(`wake`,m,()=>{i.mesh.visible&&v(.9),d.anim.play(`startle`,.3,1)});let h=Math.sin(e.lens.angle-d.yaw)>0?1:-1;i.blow(d,h,m||p<.35?0:y(p,.35,1.1,er[t.level-1]*(t.out===`block`?.55:.85)),a);for(let n=0;n<6;n++)t.once(`snore${n}`,a>.5+n*1.1&&!m&&p>.5,()=>e.sound(`spore-snore`,.7));return o>.02},rest(){n.still(),r.still(),i.still(),o=c=null,l=0,u=-9}}}export{n as default};