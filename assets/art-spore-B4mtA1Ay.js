import{Ai as d,Al as f,Ca as $,Dl as r,Ei as i,El as a,Gr as o,Ml as s,Nl as c,Rr as l,Sa as u,Ti as e,Ui as t,_i as p,gi as m,gs as h,la as g,na as _,ni as v,or as y,vi as S,xa as x,zr as ee}from"./index-DLGCHhqw.js";import{b}from"./show-DO2624Lg.js";import{D as C,E as te,J as ne,K,Q as re,R as ie,T,V as ae,Y,Z,a as oe,c as se,d as ce,f as le,l as ue,o as de,q as et,w,z as tt}from"./arts-CKmjIjum.js";var k=Math.PI*2,A=new u(0,1,0),[j,M,N,P,nt]=[0,1,2,3,4].map(()=>new u),rt=[new $,new $],F=new e,[I,L]=[new t,new t],R=.028,z=34,B=[e=>{let t=e*2.5;return[.0058*Math.sin(t),.0014-.0074*(1-Math.cos(t))*(t<1.57?1:.86+.14*Math.exp(-(t-1.57)*6))]},e=>{let t=e*1.7;return[.0098*Math.sin(t)**.94,.0014-.0101*(1-Math.cos(t))]},e=>{let t=e*1.22;return[.0152*Math.sin(t),.0014-.0131*(1-Math.cos(t))-.0012*(1-Math.exp(-((e/.2)**2)))]}];function it(e,t){let[n,r]=[e(Math.max(0,t-.01)),e(Math.min(1,t+.01))],[i,a]=[r[0]-n[0],r[1]-n[1]],o=Math.hypot(i,a)||1;return[-a/o,i/o]}var at=e=>f(.0014,16e-5,e**.6),V=[{x:0,z:0,size:1.08,lean:[.1,-.12],turn:.4},{x:-.0105,z:.0045,size:.72,lean:[-.5,.12],turn:2.1},{x:.0102,z:.0052,size:.6,lean:[.52,.2],turn:4},{x:.0035,z:-.0112,size:.8,lean:[.26,-.5],turn:5.2},{x:-.0068,z:-.0088,size:.5,lean:[-.4,-.52],turn:1.2}],ot=[1,3,5],st=`
attribute vec3 aBell, aEgg, aEggN; attribute vec4 aKind;
attribute vec4 aState; // 傘張開幾成、頂端往旁邊彎多少（公尺）、長高幾成
varying vec4 vCap; varying vec3 vFlesh;
vec3 capN;
vec3 capAt(){
  float o = aState.x, e = 1. - o, high = ${R}*aState.w;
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
`,H=class{mesh;top=new u;root=new u;grown=V.map(()=>0);open=V.map(()=>0);sag=0;state;swing=V.map(()=>[0,0,0,0]);seat=new u;was=new u;speed=new u;host=null;constructor(e,t){let{asset:n,rest:i}=t.actor.model,a=n.fur.getAttribute(`position`),o=f(i.spine.z,i.chest.z,.42);this.seat.set(0,0,o);for(let e=0;e<a.count;e++)Math.abs(a.getX(e))<.004&&Math.abs(a.getZ(e)-o)<.006&&(this.seat.y=Math.max(this.seat.y,a.getY(e)));let s=e.keep(function(e){let[t,n,i,a,o,s,u]=[[],[],[],[],[],[],[]],[d,p,m]=e?[24,7,2]:[68,15,5],h=(e,r,c,l,u,d=0,p=!1)=>{let[m,h]=[1+(.035*Math.sin(3*c+1)+.022*Math.sin(7*c+2.2))*r**3,(7e-4*Math.sin(2*c+.6)+3e-4*Math.sin(5*c))*r**3],[g,_]=[Math.cos(c),Math.sin(c)];for(let[e,r]of[i,n,t].entries()){let[t,n]=l(B[e]),i=e/2;r.push(g*t*f(1,m,i),n+h*i,_*t*f(1,m,i))}for(let[e,t]of[[0,o],[2,a]]){let[n,r]=u(B[e]);p?t.push(-_,0,g):t.push(g*n,r,_*n)}s.push(e,r,c,d)},g=(e,t,n,r=!1)=>{for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=e+i*(t+1)+n,o=a+t+1;u.push(...r?[a,o,a+1,a+1,o,o+1]:[a,a+1,o,a+1,o+1,o])}},[_,v]=e?[6,5]:[12,11];for(let e=0;e<=v;e++)for(let r=0;r<=_;r++){let[l,u]=[e/v,r/_*k],d=(f(.0021,.0014,c(0,.35,l))+6e-4*Math.exp(-((l/.08)**2)))*(1+.05*Math.sin(u*3+l*5));for(let e of[i,n,t])e.push(Math.cos(u)*d,0,Math.sin(u)*d);for(let e of[o,a])e.push(Math.cos(u),0,Math.sin(u));s.push(0,l,u,0)}g(0,_,v,!0);let y=t.length/3;for(let e=0;e<=p;e++)for(let t=0;t<=d;t++)h(1,e/p,t/d*k,t=>t(e/p),t=>it(t,e/p));g(y,d,p);let S=(e,t,n=0)=>{let[r,i]=e(t),[a,o]=it(e,t),s=at(t)+n;return[Math.max(8e-4,r-a*s),i-o*s]};y=t.length/3;for(let e=0;e<=m;e++)for(let t=0;t<=d;t++){let n=1-e/m*.94;h(2,n,t/d*k,e=>S(e,n),e=>it(e,n).map(e=>-e))}g(y,d,m);let[x,b]=e?[18,3]:[68,6],C=[7e-4,.0017,.0027];for(let e=0;e<x;e++){let n=(e+.5)/x*k,i=e%2?.6:.14;y=t.length/3;for(let t=0;t<=b;t++)for(let a of[0,1]){let o=t/b,s=f(i,.985,o),c=Math.sin(Math.PI*r(.06+o*.94))**.6*(e%2?.6:1);h(3,s,n,e=>S(e,s,a*c*C[B.indexOf(e)]),()=>[0,0],a,!0)}g(y,1,b)}let te=new ee;for(let[e,r,c]of[[`position`,t,3],[`aBell`,n,3],[`aEgg`,i,3],[`normal`,a,3],[`aEggN`,o,3],[`aKind`,s,4]])te.setAttribute(e,new l(new Float32Array(r),c));return te.setIndex(u),te}(e.low));this.state=new m(new Float32Array(V.length*4),4),this.state.setUsage(v),s.setAttribute(`aState`,this.state);let u=e.keep(new d({side:2,roughness:.4,envMapIntensity:.8}));u.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${st}`).replace(`#include <beginnormal_vertex>`,`vec3 transformed = capAt(); vec3 objectNormal = capN;`).replace(`#include <begin_vertex>`,`vCap = aKind; vFlesh = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          ${y}
          varying vec4 vCap; varying vec3 vFlesh; vec3 capThrough; float capHeight;`).replace(`#include <color_fragment>`,`
          float s = vCap.y, pleat = .5 + .5*cos(vCap.z*${z}.);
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
          #include <opaque_fragment>`)},u.customProgramCacheKey=()=>`duel-mushroom`,this.mesh=e.add(new S(s,u,V.length)),this.mesh.frustumCulled=!1;for(let[e,t]of V.entries())I.setFromUnitVectors(A,j.set(Math.sin(t.lean[0]),1,Math.sin(t.lean[1])).normalize()).multiply(L.setFromAxisAngle(A,t.turn)),this.mesh.setMatrixAt(e,F.compose(M.set(t.x,-.0035,t.z),I,j.setScalar(t.size)));this.mesh.onBeforeRender=()=>this.follow()}follow(){let{host:e,mesh:t}=this;if(!e)return;let{anim:n,model:r}=e.actor,{rig:i}=n;i.follow(`spine`,this.seat,j),i.follow(`chest`,this.seat,M),this.root.copy(j).lerp(M,.42),r.group.localToWorld(this.root),r.group.getWorldQuaternion(L),I.copy(i.rot.spine).slerp(i.rot.chest,.42).premultiply(L),N.copy(A).applyQuaternion(I),P.copy(N).lerp(A,.45).normalize(),I.premultiply(L.setFromUnitVectors(N,P)),t.matrixWorld.compose(this.root,I,j.setScalar(e.size));let[a,,o,s]=[this.state.getY(0),0,this.state.getZ(0),this.state.getW(0)];t.getMatrixAt(0,F),this.top.set(a,R*s,o).applyMatrix4(F).applyMatrix4(t.matrixWorld)}push(e,t){for(let[n,r]of this.swing.entries()){let i=1+.4*Math.sin(n*7);r[2]+=e*i,r[3]+=t*i}}wear(e,t,n){this.host=e,this.mesh.count=t,this.mesh.visible=this.grown[0]>.01,this.was.copy(this.root),this.follow();let i=r(n,.001,.034);N.copy(this.root).sub(this.was).divideScalar(i),(N.length()>1.6||n<=0)&&N.copy(this.speed),P.copy(N).sub(this.speed),this.speed.copy(N),L.setFromRotationMatrix(F.extractRotation(this.mesh.matrixWorld)).invert(),P.applyQuaternion(L),this.push(r(-P.x*.16,-.16,.16),r(-P.z*.16,-.16,.16));for(let[e,t]of this.swing.entries()){let n=640/V[e].size;for(let e=0;e<3;e++)for(let e of[0,1])t[e+2]+=(-n*t[e]-9*t[e+2])*(i/3),t[e]=r(t[e]+t[e+2]*(i/3),-.011,.011);let{lean:a}=V[e],o=this.grown[e];this.state.setXYZW(e,this.open[e],(t[0]-a[0]*.0052)*o,(t[1]-a[1]*.0052+.012*this.sag)*o,o)}this.state.needsUpdate=!0}still(){this.host=null,this.mesh.visible=!1,this.sag=0,this.grown.fill(0),this.open.fill(0);for(let e of this.swing)e.fill(0);this.speed.set(0,0,0)}},ct=.92,lt=`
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
`,U={transparent:!0,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201},W=`
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5453); }
float cloud(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
`,ut=`
vec3 shaftAt(vec2 q){
  vec3 foot = uBeamAt.xyz - uBeamWay.xyz*(uBeamAt.y/max(uBeamWay.y, .1)), p = foot + uBeamWay.xyz*(q.y*.86 - .03);
  return p + normalize(cross(uBeamWay.xyz, cameraPosition - p))*q.x*uBeamAt.w*2.1;
}
`,dt=`
${W}
uniform vec4 uShaft, uFlow;
float rays(vec3 q){
  float x = q.x, t = uFlow.y;
  float ray = cloud(vec2(x*3.4 + 3., q.y*.5 - t*.03))*.62 + cloud(vec2(x*9. + 8., q.y*.8 + t*.05))*.38;
  float dust = .8 + .4*cloud(vec2(x*5. + t*.12, q.y*9. + t*.2));
  return exp(-x*x*4.4)*(1. - x*x)*smoothstep(.16, .8, ray)*dust*smoothstep(1., .55, q.y)*smoothstep(-.002, .05, q.z);
}
`,en=5,tn=class{path=Array.from({length:33},()=>new u(0,-9,0));flow=new $(-1,0,.016,0);beamAt=new $(0,-9,0,.03);beamWay=new $(0,1,0,0);blow=new $(0,0,0,0);shaft=new $(0,0,0,0);parts;pixel={value:.001};kit;constructor(e){this.kit=e;let t={uPath:{value:this.path},uFlow:{value:this.flow},uBeamAt:{value:this.beamAt},uBeamWay:{value:this.beamWay},uBlow:{value:this.blow},uShaft:{value:this.shaft},uFocus:e.motes.focus,uPixel:this.pixel},n=s(71),r=e.rich<1,a=e.low?2400:r?3200:8200,o=r?6:9,c=new p;c.setAttribute(`position`,new l(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),c.setIndex([0,1,2,0,2,3]);let[u,d]=[new Float32Array(a*4),new Float32Array(a*4)],f=()=>(n.next()+n.next()+n.next()-1.5)/1.5;for(let t=0;t<a;t++){u.set([ct*n.next()**1.15,t%o,n.next(),n.next()],t*4);let r=e.low&&t%en===1?.0012:n.chance(.16)?.0085:.0021;d.set([f()*r,f()*r,f()*r,n.next()],t*4)}c.setAttribute(`aSpore`,new m(u,4)),c.setAttribute(`aStray`,new m(d,4)),c.instanceCount=a,e.keep(c);let h=n=>e.keep(new _({...U,depthWrite:n===1,side:2,defines:e.low?{WHOLE:``}:{},uniforms:{...t,uPart:{value:n}},vertexShader:`
        ${lt}
        attribute vec4 aSpore, aStray; uniform vec4 uShaft; uniform float uFocus, uPixel, uPart; varying vec2 vUv; varying vec3 vLit;
        #ifdef WHOLE
          varying vec3 vAt;
          ${ut}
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
            // 沒有另外畫煙：每 ${en} 顆拿一顆放大變淡，合起來就是河面上那層光
            bool haze = gl_InstanceID % ${en} == 1;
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
          ${dt}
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
        }`})),g=t=>{for(let n of t)n.frustumCulled=!1,e.add(n);return t},v=new i(c,h(0));if(v.renderOrder=11.1,e.low){this.parts=g([v]);return}let y=new i(c,h(1));y.renderOrder=11.2;let S=r?90:170,x=new p,[b,C]=[[],[]];for(let e=0;e<=S;e++)b.push(-1,e/S,0,1,e/S,0),e<S&&C.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);x.setAttribute(`position`,new l(new Float32Array(b),3)),x.setIndex(C),x.setAttribute(`aThread`,new m(new Float32Array(Array.from({length:o},(e,t)=>[t,n.range(.0011,.0026)]).flat()),2)),x.instanceCount=o,e.keep(x);let te=new i(x,e.keep(new _({...U,depthWrite:!1,side:2,uniforms:t,vertexShader:`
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
        ${W}
        varying vec4 vAt; varying float vEnds;
        void main(){
          float n = cloud(vec2(vAt.y, vAt.z))*.6 + cloud(vec2(vAt.y*2.7, vAt.z + vAt.x))*.4, beam = clamp(vAt.w, 0., 1.);
          float a = exp(-vAt.x*vAt.x*4.2)*(1. - vAt.x*vAt.x)*smoothstep(.12, .85, n)*vEnds;
          if(a < .002) discard;
          // 光束外面淡淡一絲綠，進了光束才亮起來
          gl_FragColor = vec4((vec3(.5, .66, .25)*.03 + vec3(1., .82, .5)*.13*beam)*a, 0.);
        }`})));te.renderOrder=11;let ne=e.keep(new ee);ne.setAttribute(`position`,new l(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),ne.setIndex([0,1,2,0,2,3]);let K=new i(ne,e.keep(new _({...U,depthWrite:!1,side:2,uniforms:t,vertexShader:`
        uniform vec4 uBeamAt, uBeamWay; varying vec3 vAt;
        ${ut}
        void main(){
          vec3 p = shaftAt(position.xy);
          vAt = vec3(position.xy, p.y);
          gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.);
        }`,fragmentShader:`
        ${dt}
        varying vec3 vAt;
        void main(){
          float a = rays(vAt);
          if(a < .002) discard;
          gl_FragColor = vec4(vec3(1., .87, .6)*a*uShaft.x, 0.);
        }`})));K.renderOrder=10.9;let re=new i(ne,e.keep(new _({...U,blendSrc:208,blendDst:201,depthWrite:!1,side:2,uniforms:t,vertexShader:`
        uniform vec4 uBeamAt, uBeamWay; varying vec2 vAt;
        void main(){
          vec3 foot = uBeamAt.xyz - uBeamWay.xyz*(uBeamAt.y/max(uBeamWay.y, .1));
          vec2 along = normalize(uBeamWay.xz + vec2(1e-5, 0.)), q = vec2(position.x, position.y*2. - 1.);
          // 斜斜照下來，影子拉長成橢圓
          vec2 at = foot.xz + (along*q.y/max(uBeamWay.y, .3) + vec2(-along.y, along.x)*q.x)*uBeamAt.w*2.3;
          vAt = q;
          gl_Position = projectionMatrix*viewMatrix*vec4(at.x, .0012, at.y, 1.);
        }`,fragmentShader:`
        ${W}
        uniform vec4 uShaft; varying vec2 vAt;
        void main(){
          float r = dot(vAt, vAt);
          if(r > 1.) discard;
          float leaf = smoothstep(.3, .62, cloud(vAt*3.1 + 5.)*.65 + cloud(vAt*7. + 2.)*.35);
          gl_FragColor = vec4(vec3(1., .92, .74)*exp(-r*3.4)*(1. - r)*(.25 + .75*leaf)*uShaft.y, 0.);
        }`})));re.renderOrder=4,this.parts=g([y,v,te,K,re])}show(){let{camera:e,stage:t}=this.kit;this.pixel.value=2*Math.tan(e.fov*Math.PI/360)/t.inner.y;let[n,r]=[this.flow.w>0&&this.flow.x>0,this.shaft.x>5e-4];for(let[e,t]of this.parts.entries())t.visible=e<3?n:r}still(){this.flow.set(-1,0,.016,0),this.shaft.set(0,0,0,0),this.blow.set(0,0,0,0);for(let e of this.parts)e.visible=!1}};function nn(e,t,n){let i=r(t)*30,a=Math.min(Math.floor(i),29),o=i-a,[s,c,l,u]=[e[a],e[a+1],e[a+2],e[a+3]];for(let e of[`x`,`y`,`z`])n[e]=.5*(2*c[e]+(l[e]-s[e])*o+(2*s[e]-5*c[e]+4*l[e]-u[e])*o*o+(3*c[e]-s[e]-3*l[e]+u[e])*o**3);return n}var rn=class{mesh;at=new u;film=new $(0,0,0,0);host=null;side=1;r=0;constructor(e){let t=e.clear({shell:!0,tint:new o(.96,1,.95),bend:.02,milk:0,gloss:900,cover:.06,declare:`uniform vec4 uFilm;`,uniforms:{uFilm:{value:this.film}},move:`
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
void main(){`),this.mesh=e.add(new i(e.keep(new g(1,e.low?20:40,e.low?14:28)),t)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.onBeforeRender=()=>this.follow()}follow(){let{host:e,mesh:t,side:n,r}=this;if(!e)return;let{anim:i,model:a}=e.actor,{nose:o}=a.asset.header.landmarks;i.rig.follow(`head`,j.set(.0014*n,o[1]*.01-.0021,o[2]*.01-4e-4),j),a.group.localToWorld(j),a.group.getWorldQuaternion(L),M.set(.62*n,-.16,.76).applyQuaternion(i.rig.rot.head).applyQuaternion(L),M.y-=.2,M.normalize(),this.at.copy(j).addScaledVector(M,r*1.04),t.matrixWorld.compose(this.at,I.setFromUnitVectors(A,M),N.setScalar(r))}blow(e,t,n,r,i=.02){this.host=e,this.side=t,this.r=n*e.size,this.film.set(r,i,0,0),this.mesh.visible=n>6e-4,this.mesh.visible&&this.follow()}still(){this.host=null,this.mesh.visible=!1}},an=new o(`#d3e59a`),on=new o(`#fff0cb`),sn=new o(`#ffe2b8`),cn=new o(`#e9f4ee`),ln=[new o(`#d9b48a`),new o(`#f3e6d2`),new o(`#a9744a`)],[G,O,q,un,dn,J,E,X,D,Q]=[.1,1.1,1.32,1.45,1.83,1.84,2.16,2.42,2.84,2.98],er=[1,2,3],tr=[.0105,.0125,.0148],nr=[.0145,.018,.022],rr=e=>e>=D;function ir(e,{x:t,y:n,z:r},i=0){let o=a(e.shown.yaw,e.yaw),[s,c]=[t-e.shown.x,r-e.shown.z];return[e.x+s*Math.cos(o)+c*Math.sin(o),n,e.z+c*Math.cos(o)-s*Math.sin(o),i]}function ar(e){return e.ends(rt,0),[ir(e,e.anim.headWorld,.021*e.size),...rt.map(t=>ir(e,t,t.w))]}var or=h({py:-.4,pz:-.5,p0:-.86,p1:.28,p2:.26,p3:.2,p4:.1,short:.14,flat:.35,handDown:0,hx:1.35,hy:-.9,hz:1.2,curl:.7,hp:1.1,fz:1.7,spread:.5,tail:-.5,earBack:-.3,earFold:0,breathRate:1,breath:2.8}),sr=h({py:-.1,pz:-.35,p0:-1.02,p1:.02,p2:.04,p3:.12,p4:.24,handDown:0,hx:1.6,hy:1.3,hz:1.9,curl:0,hp:0,fz:1.5,spread:.55,tail:-.8,earBack:0,lid:0,jaw:.24,breath:0}),cr=h({py:0,p0:-.1,p1:.1,p2:.08,p3:.06,p4:.06,short:.06,flat:.8,handDown:0,hx:1.5,hy:.4,hz:1.7,curl:.4,hp:1.1,earBack:.7,earFold:.4,jaw:.16,breathRate:1,breath:3}),lr=h({py:.1,pz:-.2,p0:.12,p1:.16,p2:.05,p3:-.2,p4:-.24,short:.14,spread:.36,fz:.4,earBack:.8,breath:.6}),ur=[1,-1].map(e=>h({py:-.3,p0:-.14,p1:.2,p2:.08,p3:-.2,p4:-.2,y1:.42*e,y2:.5*e,y3:.5*e,y4:.4*e,r4:-.24*e,short:.1,spread:.2,fz:.5,earBack:.4,breathRate:3})),dr=h({py:-.5,pz:-.3,p0:-.7,p1:.16,p2:.06,p3:-.1,p4:-.1,short:.1,handDown:0,hx:.9,hy:.6,hz:1.8,curl:0,hp:.5,fz:.9,spread:.3,tail:-.6,earBack:.5,breathRate:3,breath:1.4});function n(e,t){e.voice(`spore-pop`,.117,w(.24,[`pad`,0,.85,1.16],[`cork`,9,.63,.76])),e.voice(`spore-open`,.095,w(.4,[`pat`,0,.7,.79],[`air`,29,.72,1.07],[`drop`,83,.24,.83])),e.voice(`spore-sift`,.089,w(1.5,[`sand`,0,.59,.67],[`air`,33,.55,.79],[`husk`,209,.3,1.14],[`sand`,273,.69,.73],[`air`,364,.63,.75],[`sand`,564,.41,.95],[`air`,707,.37,.64],[`husk`,850,.24,.9],[`sand`,1032,.19,.76])),e.voice(`spore-yawn`,.096,T(.72,[`shirt`])),e.voice(`spore-snore`,.089,T(.5,[`paper`])),e.voice(`spore-film`,.076,T(.09,[`rice`]));let n=new H(e,t),i=new tn(e),a=new rn(e),{path:o}=i,s=null,l=null,d=0,p=-9,[m,h,g]=[new u,new u,new u],_=new x,v=new u,y=t=>Math.max(t.h,t.w/e.camera.aspect);function S(t,n,i,a){let o=y(n);if(j.set(i.x*o,i.y*o,-(n.near??.2)),a){let[e,t,r]=[Math.sin(n.az),Math.cos(n.az),-Math.sin(n.el)*j.y];j.set(n.x+t*j.x+e*r,n.y+Math.cos(n.el)*j.y,n.z-e*j.x+t*r)}else j.applyMatrix4(e.camera.matrixWorld);e.ink.write({id:t.id,level:t.level,x:j.x,y:j.y,z:j.z,size:i.size*o,tint:an,done:r((t.t-oe-.03)/.44),gone:Z(t.t,de-.02,de+.2)})}function ee(t){e.sound(`spore-film`,t);let{x:n,y:r,z:i}=a.at;for(let t=0;t<Math.round(22*Math.max(.5,e.rich));t++){let[o,s]=[Math.random()*k,Math.acos(Math.random()*2-1)-Math.PI/2],[c,l,u]=[Math.sin(o)*Math.cos(s),Math.sin(s),Math.cos(o)*Math.cos(s)],d=a.mesh.matrixWorld.getMaxScaleOnAxis(),f=.1+.32*Math.random();e.motes.add({kind:t%2?`chip`:`spark`,x:n+c*d,y:r+l*d,z:i+u*d,vx:c*f,vy:l*f+.12,vz:u*f,life:.22+.2*Math.random(),size:t%2?4e-4+5e-4*Math.random():5e-4,color:cn,power:t%2?.8:.9,opacity:t%2?.8:0,fall:3.4,drag:2.2,spin:6})}}let A=(e,t,n,r)=>{let i=(e-t)/n;if(i<=0)return 0;let a=i%1;return r*(.55+.45*Math.min(1,i/1.6))*f(i<1?0:.42,1,a<.62?c(0,.62,a):1-c(.62,1,a)*(i<1?.55:1))};return{linger:1.7,play(t){let{me:u,you:d,t:p,dir:x,view:T,level:w}=t,[P,rt]=[t.out===`dodge`,t.out===`block`],F=P&&p>t.land[0]+.11&&p<X,I=ne([0,1],[un,.24],[dn,1])(t),[L,R]=[Math.sin(x),Math.cos(x)],[z,B]=t.from[t.i],[it,at]=t.from[t.j],st=ot[w-1],H=(e,t)=>Math.sin(t-e.yaw)>0?1:-1,[ct,lt]=[t.to[t.j][0]-t.to[t.i][0],t.to[t.j][1]-t.to[t.i][1]],U=Math.atan2(ct,lt),W=U+T*(P?t.tall?f(2.62,2.8,c(D,D+.3,p)):1.2:t.tall?.42:.9);for(let[e,r]of V.entries()){let i=G+e*.055;n.grown[e]=e<ot[t.level-1]?.42*re(t.t,i,i+.16)+.58*Z(t.t,i+.06,i+.34):0,n.open[e]=Z(t.t,i+.14,i+.62)*(.72+.28*r.size)+.02*Math.sin(t.t*5+e)}let ut=ce(t,e,{tint:an,ownOmen:!0,glow:.0046,dark:.86,el:.1}),dt=x+T*2.35+Math.PI-T*.55,en=x+T*2.35+Math.PI,tn=[Math.sin(en)*.36-L*.42,Math.cos(en)*.36-R*.42],rn=Math.atan2(tn[0],tn[1]);if(p<.5){let r=Z(p,G+.02,G+.16)*(1-Z(p,oe-.12,oe));u.pose=p<.36?C.stand:b.ready,u.gaze.lerpVectors(j.set(z+L*.3,.05,B+R*.3),e.camera.position,r),u.yaw+=.5*T*r,u.lift=.005*K(p,G,G+.12),u.anim.signal.sniff=r,e.moonlight(.9,dt),e.dim(.8);let{root:i}=n,a=u.anim.headWorld,o=u.size,s=t.tall?.58:.4;e.film(`back`,{x:f(i.x,a.x,s),y:i.y+(t.tall?.004:.003)*o,z:f(i.z,a.z,s),az:x+T*f(2.05,1.95,Z(p,0,oe)),el:.1,w:(t.tall?.106:.2)*o,h:(t.tall?.088:.112)*o,near:.22,ease:7,deep:.045,focus:n.top})}else if(p<1.1){u.pose=b.ready,u.gaze.copy(e.camera.position);let n=.5-.12*Y(p,oe+.1,oe+.2,de-.1,de);u.wink=[n,n],e.moonlight(.9,ue(e,u.shown.yaw)+Math.PI-.5);let r=ue(e,u.shown.yaw),{word:i,...a}=se(t,u,r,{tall:te.tall(t.id),el:.1}),o=t.tall?{take:a,word:i}:le(u,{...a,word:i},1.5),s=t.tall?0:.014*u.size;o.take.y+=s;let[c,d]=[(u.actor.model.rest.head.z+.0155)*u.size,.0238*u.size*Math.sign(Math.sin(r-u.yaw))],f=u.anim.headWorld,[m,h]=[z+L*c+R*d-f.x,B+R*c-L*d-f.z],{take:g}=o;g.x+=m,g.z+=h,e.film(`reveal`,g);let _=y(g);l={x:((o.word.x+m-g.x)*Math.cos(r)-(o.word.z+h-g.z)*Math.sin(r))/_,y:(o.word.y+s-g.y)/_,size:o.word.size/_},S(t,g,l,!0)}t.once(`pop`,p>G,()=>{e.sound(`spore-pop`,1),n.push(.1,-.1);let{x:t,y:r,z:i}=n.root;for(let n=0;n<12;n++)e.motes.add({kind:`fluff`,x:t,y:r,z:i,vx:(Math.random()-.5)*.3,vy:.2+.3*Math.random(),vz:(Math.random()-.5)*.3,life:.7+.5*Math.random(),size:.004+.003*Math.random(),color:ln[n%3],power:.8,opacity:1,fall:.7,drag:3,spin:5});e.motes.add({kind:`soft`,x:t,y:r+.004,z:i,vy:.05,life:.6,size:.014,grow:2.2,color:an,power:.16,opacity:.1})});for(let n=1;n<st;n++)t.once(`pop${n}`,p>G+n*.055,()=>e.sound(`spore-pop`,.5));t.once(`open`,p>G+.16,()=>e.sound(`spore-open`,1)),p>=1.1&&(u.x=z,u.z=B,u.pose=p<q+.1?lr:p<E?C.stand:ur[T>0?0:1],u.tempo=3,u.gaze.copy(d.anim.headWorld),u.anim.signal.happy=.4),t.once(`shake`,p>O,()=>{u.anim.play(`shake`,.42,1.5),e.sound(`spore-sift`,1);for(let t=0;t<6;t++)e.motes.add({kind:`soft`,x:n.top.x,y:n.top.y-.006,z:n.top.z,vx:(Math.random()-.5)*.1,vy:.02,vz:(Math.random()-.5)*.1,life:.9,size:.006,grow:3,color:an,power:.14,opacity:.03,drag:2})}),p>O&&p<O+.36&&n.push(.05*Math.sin((p-O)*k*11),.012*Math.sin(p*60)),ie(d,m),h.copy(d.anim.headWorld);let cn=(I-O-.04)*1.32;p>O&&function(e,t,n,i,a,o){let[s,c]=[Math.sin(t.dir),Math.cos(t.dir)],[l,u]=[Math.sin(o.az),Math.cos(o.az)],d=t.you.size,p=(e,n)=>{let l=t.dir+Math.PI-t.view*f(.2,o.turns*k+.1,e),u=f(.062,.044,e)*d,p=Math.cos(l-o.az);n.set(i.x+Math.sin(l)*u,Math.max(.012,i.y+(.004-(p>0?.037:.034)*p)*d),i.z+Math.cos(l)*u);let m=r((e*o.turns-o.turns+.3)/.3);return m>0?n.lerp(nt.copy(a).add(N.set(-s*.012,-.004,-c*.012)),m*m*(3-2*m)*.94):n};p(0,M),e[1].copy(n).setY(n.y-.005),e[2].set(n.x+l*.016,n.y-.012,n.z+u*.016);let m=j.set(n.x+l*.026-s*.006,n.y+.006,n.z+u*.026-c*.006);for(let t=0;t<8;t++){let n=t/8,r=1-n,[a,l,u,d]=[r*r*r,3*r*r*n,3*r*n*n,n*n*n],f=.006*Math.sin(o.t*1.7+t*1.3)*Math.sin(Math.PI*n);e[3+t].set(a*m.x+l*(m.x-s*.012)+u*(i.x-s*.1)+d*M.x+c*f,a*m.y+l*(m.y+o.apex)+u*(i.y+o.apex)+d*M.y+f,a*m.z+l*(m.z-c*.012)+u*(i.z-c*.1)+d*M.z-s*f)}for(let t=0;t<20;t++)p((t+1)/20,e[11+t]);e[31].copy(a),e[32].copy(a).add(j.copy(i).sub(a).multiplyScalar(.4)),e[0].copy(e[1]).multiplyScalar(2).sub(e[2])}(o,t,n.top,h,m,{apex:t.tall?.15:.07,turns:er[w-1],t:I,az:x+T*2.35}),nn(o,Math.min(cn,1),g),!s&&p>=q+.05&&(nn(o,.27,M),s={x:M.x-tn[0]*M.y,z:M.z-tn[1]*M.y});let $=Z(p,O,un)*(F?.12:p<X?1:.26),{flow:ei,beamAt:ti,beamWay:ni,shaft:ri,blow:ii}=i;if(ei.set(cn,I*2.2,nr[w-1]*(e.low?.7:1),(p>O?.9+.1*w:0)*(1-.85*Z(p,E,X))*(p<X)),s&&(j.set(tn[0],1,tn[1]).normalize(),ti.set(s.x,0,s.z,.036),ni.set(j.x,j.y,j.z,$)),ri.set(s?(e.low?.2:.27)*$:0,s?2.4*$:0,p<q?0:f(.09,.012,Z(p,dn,E)),0),P&&p>t.land[0]&&ii.set(-L*(t.gap+.05),.044,-R*(t.gap+.05),p-t.land[0]),i.show(),p>=1.1&&p<X&&(d.x=it,d.z=at,P?function(t){let n=t.you,r=t.land[0],i=Z(p,un+.05,r-.02)*(1-Z(p,r,r+.03)),o=p>r+.2;if(n.pose=p<r?b.rear:o?b.ready:C.brace,n.tempo=p<r?2:5,n.gaze.copy(o?u.anim.headWorld:g),n.gazeWeight=1-i,n.wink=p<r+.16?[+(i>.1||p>r),+(i>.1||p>r)]:[0,0],n.anim.nuzzle.x=-.55*i+.5*Y(p,r,r+.04,r+.1,r+.3),n.anim.signal.sniff=i,n.anim.talk=.6*i+Y(p,r,r+.02,r+.08,r+.2),n.pitch=.2*Y(p,r,r+.04,r+.1,r+.32),t.once(`sneeze`,p>r,()=>{e.sound(`sneeze`,1),e.sound(`gust`,.7),e.shake(.5),e.kick(60,it-L*.04,at-R*.04,x+Math.PI,.6,.3,.6)}),p>r-.04){u.pose=b.plop,u.yaw=x+T*.3,u.tempo=7,u.gaze.set(z+L*.2,.075,B+R*.2);let n=Math.max(Y(p,r+.08,r+.12,r+.17,r+.22),.8*Z(p,r+.28,X));u.wink=[n,n],u.anim.signal.sleepy=n,u.anim.signal.sniff=1,u.blown=Y(p,r+.06,r+.12,r+.2,r+.42),u.anim.nuzzle.x=-.2*Y(p,r+.06,r+.12,r+.16,r+.3),t.once(`mine`,p>r+.17,()=>{u.anim.play(`yawn`,.46,1.3),e.sound(`spore-yawn`,1)})}a.blow(u,H(u,x+T*2.4),0,p)}(t):rt?function(t){let n=t.you,r=p>t.land[0]+.08,i=Z(p,t.land[0]+.2,X);n.pose=b.rear,n.tempo=2.6,n.gaze.copy(p<J?g:u.anim.headWorld);let o=Z(p,q,un)*(r?1-Z(p,t.land[0]+.08,t.land[0]+.2):1);n.anim.signal.cheeks=r?0:Z(p,q,un);let[,s,c]=tt(n,m,`R`);n.hands(o,[.62,s-.25,c+.35,!0]),n.anim.signal.shiver=o*Z(p,un,t.land[0])*.9,n.puff=.3*o,n.wink=r?[i*.95,i*.6]:[0,0],n.anim.talk=.9*Y(p,t.land[0]+.06,t.land[0]+.1,t.land[0]+.2,t.land[0]+.34),t.once(`gasp`,r,()=>e.sound(`gasp`,1)),n.roll=.07*Math.sin((p-t.land[0])*8)*i*T,a.blow(n,H(n,x+T*2.4),0,p)}(t):function(t){let n=t.you,r=Math.max(.5*Z(p,un,J),Z(p,J+.2,E));n.pose=p<J?b.rear:p<E?b.plop:or,n.tempo=1.7,n.gaze.copy(g),n.gazeWeight=1-Z(p,J,E),n.anim.signal.sniff=1-r,n.anim.signal.sleepy=r,n.wink=[r,r],t.once(`yawn`,p>J,()=>{n.anim.play(`yawn`,.62,1.25),e.sound(`spore-yawn`,1)}),n.anim.nuzzle.x=.5*Z(p,E-.1,E+.1),n.roll=.09*Math.sin((p-J)*6)*Z(p,J,E)*T;let i=H(n,x+T*2.4);a.blow(n,i,A(p,E+.02,.5,tr[t.level-1]),p),t.once(`snore`,p>E,()=>e.sound(`spore-snore`,.9))}(t)),p>=X&&(P?function(t,r){let i=t.you,o=rr(p);ae(t,`me`,1),ae(t,`you`,1);let s=H(u,r);if(u.yaw=U+T*(t.tall?1.4:.42),u.tempo=4,i.yaw=U+Math.PI-T*(t.tall?-.3:.3),i.tempo=3,i.gaze.copy(a.at),o){let t=p-D,n=Z(p,D+.1,Q+.1);u.pose=sr,i.pose=C.frozen;let r=1-et(p,D,D+.24);i.x=f(i.x,_.x,r),i.z=f(i.z,_.y,r),u.puff=.8*(1-n),u.lift=.014*K(p,D,D+.13),i.lift=.02*K(p,D,D+.15),i.puff=.5*(1-n),u.wink=[0,0],u.anim.nuzzle.y=.5*Math.sin(t*40)*(1-n),u.gaze.lerpVectors(i.anim.headWorld,e.camera.position,Z(p,Q+.08,Q+.16)),i.gaze.copy(u.anim.headWorld),a.blow(u,s,0,p)}else{let e=(p-X)*7;u.pose=or,u.wink=[1,1],u.anim.signal.sleepy=1,u.anim.nuzzle.x=.02+.08*Math.sin(e),u.gazeWeight=0,a.blow(u,s,tr[t.level-1]*f(.7,1.15,Z(p,X,D-.06)),p,.02);let n=f(t.tall?.3:.6,1,et(p,X,D-.05)),r=tr[t.level-1]*u.size-.001,[o,,c]=ir(u,a.at),[l,,d]=ir(i,m);i.x=_.x=f(i.x,o-(l-i.x)-Math.sin(i.yaw)*r,n),i.z=_.y=f(i.z,c-(d-i.z)-Math.cos(i.yaw)*r,n),i.pose=b.ready,i.anim.signal.sniff=1,i.anim.nuzzle.x=-.12}t.once(`burst`,o,()=>{a.blow(u,s,tr[t.level-1]*1.15,p),ee(1),n.push(.12,.06);for(let e of[u,i])e.anim.play(`startle`,.3,1.3);e.sound(`squeak`,.9),e.sound(`chatter`,.5)})}:function(t,i){ae(t,`me`,1),ae(t,`you`,1);let[o,s]=[d,u],c=tr[t.level-1]*(rt?.62:1),l=rr(p);o.yaw=i+T*.35,o.tempo=4;let m=H(o,i);if(!l)o.pose=or,o.wink=[1,1],o.anim.signal.sleepy=1,o.anim.nuzzle.x=.06+.1*Math.sin((p-X)*7),o.roll=.05*Math.sin((p-X)*7)*T,o.gazeWeight=0,a.blow(o,m,c*f(.62,1.15,Z(p,X,D-.02))*(1-.35*Y(p,X+.08,X+.18,X+.2,X+.3)),p,.02+.03*Z(p,D-.12,D));else if(p<Q){let t=p-D;o.pose=sr,o.puff=.7*(1-Z(p,D+.06,Q)),o.lift=.013*K(p,D,D+.12),o.wink=[0,0],o.anim.nuzzle.y=.5*Math.sin(t*42),o.gaze.copy(e.camera.position).setY(.07),a.blow(o,m,0,p)}else{let e=et(p,Q,Q+.2);o.pose=cr,o.wink=[1,1],o.anim.signal.sleepy=1,o.gazeWeight=0,o.roll=T*2.3*e,o.lift=.006*K(p,Q,Q+.14),o.legs(e,[.9,.7,.6],[.9,.4,.9]),a.blow(o,m,c*.9*Z(p,Q+.12,t.seconds-.02),p)}t.once(`burst`,l,()=>{a.blow(o,m,c*1.15,p),ee(1),o.anim.play(`startle`,.3,1.2),e.sound(`squeak`,.8)}),t.once(`flop`,p>Q+.08,()=>{e.sound(`plop`,.8),e.sound(`spore-snore`,1),e.kick(40,o.shown.x,o.shown.z,0,.3,.3),e.dent(o.shown.x,o.shown.z,.026,.5,o.yaw,.7)});let h=t.still?1:r((p-X+.06)/(Q-X));if(s.yaw=i+T-T*k*1.2*(1-h*(2-h)),s.tempo=3.4,p<Q-.12&&!t.still)s.pose=ur[T>0?0:1];else{let t=H(s,i),r=.5+.5*Math.sin((p-Q)*26),a=[3.2,2.9+.9*r,-.5-.8*r,!0],o=[1.3,-2.6,1.6,!0];s.pose=dr,s.hands(1,t>0?a:o,t>0?o:a),s.gaze.lerpVectors(n.top,e.camera.position,Z(p,Q+.16,Q+.24)),s.gazeWeight=1,s.anim.nuzzle.z=-.16*t}t.once(`try`,p>X+.1,()=>e.sound(`squeak`,.5)),t.once(`try2`,p>Q+.06,()=>e.sound(`squeak`,.6))})(t,W),p>=1.1){if(e.dim(p<q?.8:p<X?1:.85),e.moonlight(p<q?.95:p<X?.55:.7,p<q?dt:F?x+T*.62+Math.PI+T*.6:rn),p>=q&&p<X&&e.alone(.55),p<q)e.lamp(n.top.x+Math.sin(dt)*.05,n.top.y+.01,n.top.z+Math.cos(dt)*.05,on,.006);else if(F){let t=u.anim.headWorld;e.lamp(t.x+Math.sin(x+T*1.1)*.08,t.y+.035,t.z+Math.cos(x+T*1.1)*.08,on,.0062)}else if(p<X){let[t,n]=[d.anim.headWorld,P?0:Z(p,dn,E)];nn(o,.3,j).lerp(M.set(t.x+Math.sin(x+T*2.75)*.075,t.y+.02,t.z+Math.cos(x+T*2.75)*.075),n),e.lamp(j.x,j.y,j.z,on,f(.013,.0068,n))}else{let t=(P?u:d).anim.headWorld,n=rr(p)?.05:.015;e.lamp(t.x+Math.sin(W-T*.28)*.1,t.y+n,t.z+Math.cos(W-T*.28)*.1,sn,.013)}}if(ut>=1){if(p<q){let{x:r,y:i,z:a}=n.top,o=u.size,s=x+T*2.3,c=t.tall||!l?0:.018*o*Math.sign(l.x),d={x:r+Math.cos(s)*c,y:i-.004*o,z:a-Math.sin(s)*c,az:s,el:-.3,w:(t.tall?.052:.1)*o,h:.052*o,near:.17,ease:10,deep:.024,focus:n.top};e.film(`gills`,d),l&&S(t,d,t.tall?{...l,y:.24}:l,p<de+.02)}else if(F){let n=u.anim.headWorld,r=u.size;e.film(`caught`,{x:n.x,y:n.y+(t.tall?.012:.006)*r,z:n.z,az:x+T*.62,el:.03,w:(t.tall?.088:.17)*r,h:(t.tall?.12:.092)*r,near:.22,ease:7,deep:.05,focus:n})}else if(p<X){let r=P?0:Z(p,dn,E+.1);v.set((z+it)/2,.06,(B+at)/2);let i=d.anim.headWorld,a=[d,[n.top.x,n.top.y-.012,n.top.z,.024],[z,.03,B,.03],[i.x,i.y,i.z,.036]];nn(o,.2,M),r<.02?e.frame(`river`,[...a,[M.x,M.y+.012,M.z,.012]],{az:x+T*(t.tall?2.35:1.95),el:.08,pad:.02,ease:6,deep:.16,focus:v}):e.film(`river`,{x:i.x-L*.004,y:i.y+.002,z:i.z-R*.004,az:x+T*(t.tall?2.5:2.4),el:.07,w:(t.tall?.125:.26)*d.size,h:(t.tall?.15:.125)*d.size,ease:7,deep:.05,focus:i})}else{let r=u.anim.headWorld;v.set((t.to[0][0]+t.to[1][0])/2,.05,(t.to[0][1]+t.to[1][1])/2);let[i,a]=[t.to[t.i][0],t.to[t.i][1]];if(P&&t.tall)e.frame(`home`,[...ar(u),...ar(d),ir(u,n.top,.013)],{az:W,el:.2,pad:-.04,ease:9,deep:.2,focus:r});else if(P){let t=f(.36,.6,Z(p,D-.05,D+.07)),n=f(.066,.062,Z(p,D,D+.2))+.034*K(p,D-.03,D+.13);e.film(`home`,{x:i+ct*t,y:n,z:a+lt*t,az:W,el:.075,w:.28,h:.125,near:.36,ease:14,deep:.09,focus:r})}else e.frame(`home`,[[t.to[t.j][0],.032,t.to[t.j][1],.044*d.size],[t.to[t.j][0],(t.tall?.086:.106)*d.size,t.to[t.j][1],.013],[t.to[t.j][0]+Math.sin(W)*.062*d.size,.012,t.to[t.j][1]+Math.cos(W)*.062*d.size,.02],[i,.045,a,.05*u.size],[i,.1*u.size,a,.02]],{az:W,el:t.tall?.26:.14,pad:.02,ease:6,deep:.15,focus:v})}}n.wear(u,st,t.dt)},after(t,o,s){let c=r(o-d,0,.05);d=o;let l=Math.min(s,9);for(let e of V.keys())e<ot[t.level-1]&&(n.grown[e]=Math.min(n.grown[e],r(l/.3)));t.once(`gone`,l<.3,()=>e.sound(`spore-pop`,.5)),n.wear(t.me,ot[t.level-1],c),i.shaft.multiplyScalar(Math.exp(-5*c)),i.flow.w=0,i.show();let u=t.you;if(t.out===`dodge`)return a.still(),s>.02;let f=Math.hypot(u.shown.vx,u.shown.vz)>.24||u.shown.lift>.012;f&&o-p>.3&&a.mesh.visible&&ee(.7),f&&(p=o);let m=o-p,h=s<.16;h||(u.wink=[1,1],u.anim.signal.sleepy=1,f||(u.anim.nuzzle.x+=.16+.1*Math.sin(o*5))),t.once(`wake`,h,()=>{a.mesh.visible&&ee(.9),u.anim.play(`startle`,.3,1)});let g=Math.sin(e.lens.angle-u.yaw)>0?1:-1;a.blow(u,g,h||m<.35?0:A(m,.35,1.1,tr[t.level-1]*(t.out===`block`?.55:.85)),o);for(let n=0;n<6;n++)t.once(`snore${n}`,o>.5+n*1.1&&!h&&m>.5,()=>e.sound(`spore-snore`,.7));return s>.02},rest(){n.still(),i.still(),a.still(),s=l=null,d=0,p=-9}}}export{n as default};