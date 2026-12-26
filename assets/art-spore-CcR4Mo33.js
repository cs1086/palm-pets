import{Ei as ai,Fr as P,Hr as e,Ii as r,Li as i,Nn as a,Nr as o,Pr as s,Ri as c,Ro as l,Sr as u,Uo as d,Ur as f,Vo as p,Wo as m,ar as h,co as g,dr as _,ir as M,oi as t,qr as C,yi as x,zo as S}from"./index-Esx9rKDF.js";import{b}from"./duel-CgbR0p6l.js";import{B as ee,C as w,E,G,J,K as te,L as ne,R as re,T as ie,X,Z as ae,_ as k,a as oe,c as se,d as ce,f as le,g as A,h as ue,l as de,o as et,p as j,q as tt,v,w as N,y}from"./arts-DRelg2b9.js";var F=Math.PI*2,nt=new i(0,1,0),[I,L,R,z,rt]=[0,1,2,3,4].map(()=>new i),B=[new c,new c],it=new e,[V,H]=[new t,new t],U=.028,at=34,ot=[e=>{let t=e*2.5;return[.0058*Math.sin(t),.0014-.0074*(1-Math.cos(t))*(t<1.57?1:.86+.14*Math.exp(-(t-1.57)*6))]},e=>{let t=e*1.7;return[.0098*Math.sin(t)**.94,.0014-.0101*(1-Math.cos(t))]},e=>{let t=e*1.22;return[.0152*Math.sin(t),.0014-.0131*(1-Math.cos(t))-.0012*(1-Math.exp(-((e/.2)**2)))]}];function st(e,t){let[n,r]=[e(Math.max(0,t-.01)),e(Math.min(1,t+.01))],[i,a]=[r[0]-n[0],r[1]-n[1]],o=Math.hypot(i,a)||1;return[-a/o,i/o]}var W=e=>p(.0014,16e-5,e**.6),T=[{x:0,z:0,size:1.08,lean:[.1,-.12],turn:.4},{x:-.0105,z:.0045,size:.72,lean:[-.5,.12],turn:2.1},{x:.0102,z:.0052,size:.6,lean:[.52,.2],turn:4},{x:.0035,z:-.0112,size:.8,lean:[.26,-.5],turn:5.2},{x:-.0068,z:-.0088,size:.5,lean:[-.4,-.52],turn:1.2}],ct=[1,3,5],lt=`
attribute vec3 aBell, aEgg, aEggN; attribute vec4 aKind;
attribute vec4 aState; // 傘張開幾成、頂端往旁邊彎多少（公尺）、長高幾成
varying vec4 vCap; varying vec3 vFlesh;
vec3 capN;
vec3 capAt(){
  float o = aState.x, e = 1. - o, high = ${U}*aState.w;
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
`,ut=class{mesh;top=new i;root=new i;grown=T.map(()=>0);open=T.map(()=>0);sag=0;state;swing=T.map(()=>[0,0,0,0]);seat=new i;was=new i;speed=new i;host=null;constructor(e,t){let{asset:n,rest:r}=t.actor.model,i=n.fur.getAttribute(`position`),s=p(r.spine.z,r.chest.z,.42);this.seat.set(0,0,s);for(let e=0;e<i.count;e++)Math.abs(i.getX(e))<.004&&Math.abs(i.getZ(e)-s)<.006&&(this.seat.y=Math.max(this.seat.y,i.getY(e)));let c=e.keep(function(e){let[t,n,r,i,a,o,s]=[[],[],[],[],[],[],[]],[c,l,u]=e?[24,7,2]:[68,15,5],d=(e,s,c,l,u,d=0,f=!1)=>{let[m,h]=[1+(.035*Math.sin(3*c+1)+.022*Math.sin(7*c+2.2))*s**3,(7e-4*Math.sin(2*c+.6)+3e-4*Math.sin(5*c))*s**3],[g,_]=[Math.cos(c),Math.sin(c)];for(let[e,i]of[r,n,t].entries()){let[t,n]=l(ot[e]),r=e/2;i.push(g*t*p(1,m,r),n+h*r,_*t*p(1,m,r))}for(let[e,t]of[[0,a],[2,i]]){let[n,r]=u(ot[e]);f?t.push(-_,0,g):t.push(g*n,r,_*n)}o.push(e,s,c,d)},f=(e,t,n,r=!1)=>{for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=e+i*(t+1)+n,o=a+t+1;s.push(...r?[a,o,a+1,a+1,o,o+1]:[a,a+1,o,a+1,o+1,o])}},[g,_]=e?[6,5]:[12,11];for(let e=0;e<=_;e++)for(let s=0;s<=g;s++){let[c,l]=[e/_,s/g*F],u=(p(.0021,.0014,m(0,.35,c))+6e-4*Math.exp(-((c/.08)**2)))*(1+.05*Math.sin(l*3+c*5));for(let e of[r,n,t])e.push(Math.cos(l)*u,0,Math.sin(l)*u);for(let e of[a,i])e.push(Math.cos(l),0,Math.sin(l));o.push(0,c,l,0)}f(0,g,_,!0);let P=t.length/3;for(let e=0;e<=l;e++)for(let t=0;t<=c;t++)d(1,e/l,t/c*F,t=>t(e/l),t=>st(t,e/l));f(P,c,l);let C=(e,t,n=0)=>{let[r,i]=e(t),[a,o]=st(e,t),s=W(t)+n;return[Math.max(8e-4,r-a*s),i-o*s]};P=t.length/3;for(let e=0;e<=u;e++)for(let t=0;t<=c;t++){let n=1-e/u*.94;d(2,n,t/c*F,e=>C(e,n),e=>st(e,n).map(e=>-e))}f(P,c,u);let[x,b]=e?[18,3]:[68,6],ee=[7e-4,.0017,.0027];for(let e=0;e<x;e++){let n=(e+.5)/x*F,r=e%2?.6:.14;P=t.length/3;for(let t=0;t<=b;t++)for(let i of[0,1]){let a=t/b,o=p(r,.985,a),s=Math.sin(Math.PI*S(.06+a*.94))**.6*(e%2?.6:1);d(3,o,n,e=>C(e,o,i*s*ee[ot.indexOf(e)]),()=>[0,0],i,!0)}f(P,1,b)}let w=new h;for(let[e,s,c]of[[`position`,t,3],[`aBell`,n,3],[`aEgg`,r,3],[`normal`,i,3],[`aEggN`,a,3],[`aKind`,o,4]])w.setAttribute(e,new M(new Float32Array(s),c));return w.setIndex(s),w}(e.low));this.state=new o(new Float32Array(T.length*4),4),this.state.setUsage(u),c.setAttribute(`aState`,this.state);let l=e.keep(new C({side:2,roughness:.4,envMapIntensity:.8}));l.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${lt}`).replace(`#include <beginnormal_vertex>`,`vec3 transformed = capAt(); vec3 objectNormal = capN;`).replace(`#include <begin_vertex>`,`vCap = aKind; vFlesh = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          ${a}
          varying vec4 vCap; varying vec3 vFlesh; vec3 capThrough; float capHeight;`).replace(`#include <color_fragment>`,`
          float s = vCap.y, pleat = .5 + .5*cos(vCap.z*${at}.);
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
          #include <opaque_fragment>`)},l.customProgramCacheKey=()=>`duel-mushroom`,this.mesh=e.add(new P(c,l,T.length)),this.mesh.frustumCulled=!1;for(let[e,t]of T.entries())V.setFromUnitVectors(nt,I.set(Math.sin(t.lean[0]),1,Math.sin(t.lean[1])).normalize()).multiply(H.setFromAxisAngle(nt,t.turn)),this.mesh.setMatrixAt(e,it.compose(L.set(t.x,-.0035,t.z),V,I.setScalar(t.size)));this.mesh.onBeforeRender=()=>this.follow()}follow(){let{host:e,mesh:t}=this;if(!e)return;let{anim:n,model:r}=e.actor,{rig:i}=n;i.follow(`spine`,this.seat,I),i.follow(`chest`,this.seat,L),this.root.copy(I).lerp(L,.42),r.group.localToWorld(this.root),r.group.getWorldQuaternion(H),V.copy(i.rot.spine).slerp(i.rot.chest,.42).premultiply(H),R.copy(nt).applyQuaternion(V),z.copy(R).lerp(nt,.45).normalize(),V.premultiply(H.setFromUnitVectors(R,z)),t.matrixWorld.compose(this.root,V,I.setScalar(e.size));let[a,,o,s]=[this.state.getY(0),0,this.state.getZ(0),this.state.getW(0)];t.getMatrixAt(0,it),this.top.set(a,U*s,o).applyMatrix4(it).applyMatrix4(t.matrixWorld)}push(e,t){for(let[n,r]of this.swing.entries()){let i=1+.4*Math.sin(n*7);r[2]+=e*i,r[3]+=t*i}}wear(e,t,n){this.host=e,this.mesh.count=t,this.mesh.visible=this.grown[0]>.01,this.was.copy(this.root),this.follow();let r=S(n,.001,.034);R.copy(this.root).sub(this.was).divideScalar(r),(R.length()>1.6||n<=0)&&R.copy(this.speed),z.copy(R).sub(this.speed),this.speed.copy(R),H.setFromRotationMatrix(it.extractRotation(this.mesh.matrixWorld)).invert(),z.applyQuaternion(H),this.push(S(-z.x*.16,-.16,.16),S(-z.z*.16,-.16,.16));for(let[e,t]of this.swing.entries()){let n=640/T[e].size;for(let e=0;e<3;e++)for(let e of[0,1])t[e+2]+=(-n*t[e]-9*t[e+2])*(r/3),t[e]=S(t[e]+t[e+2]*(r/3),-.011,.011);let{lean:i}=T[e],a=this.grown[e];this.state.setXYZW(e,this.open[e],(t[0]-i[0]*.0052)*a,(t[1]-i[1]*.0052+.012*this.sag)*a,a)}this.state.needsUpdate=!0}still(){this.host=null,this.mesh.visible=!1,this.sag=0,this.grown.fill(0),this.open.fill(0);for(let e of this.swing)e.fill(0);this.speed.set(0,0,0)}},dt=.92,K=`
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
`,en={transparent:!0,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201},tn=`
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5453); }
float cloud(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
`,nn=`
vec3 shaftAt(vec2 q){
  vec3 foot = uBeamAt.xyz - uBeamWay.xyz*(uBeamAt.y/max(uBeamWay.y, .1)), p = foot + uBeamWay.xyz*(q.y*.86 - .03);
  return p + normalize(cross(uBeamWay.xyz, cameraPosition - p))*q.x*uBeamAt.w*2.1;
}
`,rn=`
${tn}
uniform vec4 uShaft, uFlow;
float rays(vec3 q){
  float x = q.x, t = uFlow.y;
  float ray = cloud(vec2(x*3.4 + 3., q.y*.5 - t*.03))*.62 + cloud(vec2(x*9. + 8., q.y*.8 + t*.05))*.38;
  float dust = .8 + .4*cloud(vec2(x*5. + t*.12, q.y*9. + t*.2));
  return exp(-x*x*4.4)*(1. - x*x)*smoothstep(.16, .8, ray)*dust*smoothstep(1., .55, q.y)*smoothstep(-.002, .05, q.z);
}
`,an=5,on=class{path=Array.from({length:33},()=>new i(0,-9,0));flow=new c(-1,0,.016,0);beamAt=new c(0,-9,0,.03);beamWay=new c(0,1,0,0);blow=new c(0,0,0,0);shaft=new c(0,0,0,0);parts;pixel={value:.001};kit;constructor(e){this.kit=e;let t={uPath:{value:this.path},uFlow:{value:this.flow},uBeamAt:{value:this.beamAt},uBeamWay:{value:this.beamWay},uBlow:{value:this.blow},uShaft:{value:this.shaft},uFocus:e.motes.focus,uPixel:this.pixel},n=d(71),r=e.rich<1,i=e.low?2400:r?3200:8200,a=r?6:9,c=new s;c.setAttribute(`position`,new M(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),c.setIndex([0,1,2,0,2,3]);let[l,u]=[new Float32Array(i*4),new Float32Array(i*4)],p=()=>(n.next()+n.next()+n.next()-1.5)/1.5;for(let t=0;t<i;t++){l.set([dt*n.next()**1.15,t%a,n.next(),n.next()],t*4);let r=e.low&&t%an===1?.0012:n.chance(.16)?.0085:.0021;u.set([p()*r,p()*r,p()*r,n.next()],t*4)}c.setAttribute(`aSpore`,new o(l,4)),c.setAttribute(`aStray`,new o(u,4)),c.instanceCount=i,e.keep(c);let m=n=>e.keep(new x({...en,depthWrite:n===1,side:2,defines:e.low?{WHOLE:``}:{},uniforms:{...t,uPart:{value:n}},vertexShader:`
        ${K}
        attribute vec4 aSpore, aStray; uniform vec4 uShaft; uniform float uFocus, uPixel, uPart; varying vec2 vUv; varying vec3 vLit;
        #ifdef WHOLE
          varying vec3 vAt;
          ${nn}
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
            // 沒有另外畫煙：每 ${an} 顆拿一顆放大變淡，合起來就是河面上那層光
            bool haze = gl_InstanceID % ${an} == 1;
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
          ${rn}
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
        }`})),g=t=>{for(let n of t)n.frustumCulled=!1,e.add(n);return t},_=new f(c,m(0));if(_.renderOrder=11.1,e.low){this.parts=g([_]);return}let P=new f(c,m(1));P.renderOrder=11.2;let C=r?90:170,S=new s,[b,ee]=[[],[]];for(let e=0;e<=C;e++)b.push(-1,e/C,0,1,e/C,0),e<C&&ee.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);S.setAttribute(`position`,new M(new Float32Array(b),3)),S.setIndex(ee),S.setAttribute(`aThread`,new o(new Float32Array(Array.from({length:a},(e,t)=>[t,n.range(.0011,.0026)]).flat()),2)),S.instanceCount=a,e.keep(S);let w=new f(S,e.keep(new x({...en,depthWrite:!1,side:2,uniforms:t,vertexShader:`
        ${K}
        attribute vec2 aThread; varying vec4 vAt; varying float vEnds;
        void main(){
          float s = mix(max(uFlow.x - ${dt}, 0.), clamp(uFlow.x, 0., 1.), position.y);
          vec4 a = viewMatrix*vec4(strandAt(s, aThread.x, uFlow.y), 1.), b = viewMatrix*vec4(strandAt(s + .008, aThread.x, uFlow.y), 1.);
          vec2 d = normalize(b.xy/-b.z - a.xy/-a.z + vec2(1e-6, 0.));
          float ends = smoothstep(0., .06, position.y)*smoothstep(1., .9, position.y)*smoothstep(1., .94, s);
          vAt = vec4(position.x, s*46. - uFlow.y*1.2, aThread.x*7., inBeam((vec4(a.xyz, 1.)*viewMatrix).xyz + cameraPosition));
          vEnds = ends*uFlow.w;
          if(uBlow.w > 0.) vEnds *= smoothstep(.12, 0., uBlow.w);
          a.xy += vec2(-d.y, d.x)*position.x*aThread.y*(1. + 1.2*smoothstep(0., .3, s));
          gl_Position = projectionMatrix*a;
        }`,fragmentShader:`
        ${tn}
        varying vec4 vAt; varying float vEnds;
        void main(){
          float n = cloud(vec2(vAt.y, vAt.z))*.6 + cloud(vec2(vAt.y*2.7, vAt.z + vAt.x))*.4, beam = clamp(vAt.w, 0., 1.);
          float a = exp(-vAt.x*vAt.x*4.2)*(1. - vAt.x*vAt.x)*smoothstep(.12, .85, n)*vEnds;
          if(a < .002) discard;
          // 光束外面淡淡一絲綠，進了光束才亮起來
          gl_FragColor = vec4((vec3(.5, .66, .25)*.03 + vec3(1., .82, .5)*.13*beam)*a, 0.);
        }`})));w.renderOrder=11;let E=e.keep(new h);E.setAttribute(`position`,new M(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),E.setIndex([0,1,2,0,2,3]);let G=new f(E,e.keep(new x({...en,depthWrite:!1,side:2,uniforms:t,vertexShader:`
        uniform vec4 uBeamAt, uBeamWay; varying vec3 vAt;
        ${nn}
        void main(){
          vec3 p = shaftAt(position.xy);
          vAt = vec3(position.xy, p.y);
          gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.);
        }`,fragmentShader:`
        ${rn}
        varying vec3 vAt;
        void main(){
          float a = rays(vAt);
          if(a < .002) discard;
          gl_FragColor = vec4(vec3(1., .87, .6)*a*uShaft.x, 0.);
        }`})));G.renderOrder=10.9;let J=new f(E,e.keep(new x({...en,blendSrc:208,blendDst:201,depthWrite:!1,side:2,uniforms:t,vertexShader:`
        uniform vec4 uBeamAt, uBeamWay; varying vec2 vAt;
        void main(){
          vec3 foot = uBeamAt.xyz - uBeamWay.xyz*(uBeamAt.y/max(uBeamWay.y, .1));
          vec2 along = normalize(uBeamWay.xz + vec2(1e-5, 0.)), q = vec2(position.x, position.y*2. - 1.);
          // 斜斜照下來，影子拉長成橢圓
          vec2 at = foot.xz + (along*q.y/max(uBeamWay.y, .3) + vec2(-along.y, along.x)*q.x)*uBeamAt.w*2.3;
          vAt = q;
          gl_Position = projectionMatrix*viewMatrix*vec4(at.x, .0012, at.y, 1.);
        }`,fragmentShader:`
        ${tn}
        uniform vec4 uShaft; varying vec2 vAt;
        void main(){
          float r = dot(vAt, vAt);
          if(r > 1.) discard;
          float leaf = smoothstep(.3, .62, cloud(vAt*3.1 + 5.)*.65 + cloud(vAt*7. + 2.)*.35);
          gl_FragColor = vec4(vec3(1., .92, .74)*exp(-r*3.4)*(1. - r)*(.25 + .75*leaf)*uShaft.y, 0.);
        }`})));J.renderOrder=4,this.parts=g([P,_,w,G,J])}show(){let{camera:e,stage:t}=this.kit;this.pixel.value=2*Math.tan(e.fov*Math.PI/360)/t.inner.y;let[n,r]=[this.flow.w>0&&this.flow.x>0,this.shaft.x>5e-4];for(let[e,t]of this.parts.entries())t.visible=e<3?n:r}still(){this.flow.set(-1,0,.016,0),this.shaft.set(0,0,0,0),this.blow.set(0,0,0,0);for(let e of this.parts)e.visible=!1}};function sn(e,t,n){let r=S(t)*30,i=Math.min(Math.floor(r),29),a=r-i,[o,s,c,l]=[e[i],e[i+1],e[i+2],e[i+3]];for(let e of[`x`,`y`,`z`])n[e]=.5*(2*s[e]+(c[e]-o[e])*a+(2*o[e]-5*s[e]+4*c[e]-l[e])*a*a+(3*s[e]-o[e]-3*c[e]+l[e])*a**3);return n}var cn=class{mesh;at=new i;film=new c(0,0,0,0);host=null;side=1;r=0;constructor(e){let t=e.clear({shell:!0,tint:new _(.96,1,.95),bend:.02,milk:0,gloss:900,cover:.06,declare:`uniform vec4 uFilm;`,uniforms:{uFilm:{value:this.film}},move:`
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
void main(){`),this.mesh=e.add(new f(e.keep(new ai(1,e.low?20:40,e.low?14:28)),t)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.onBeforeRender=()=>this.follow()}follow(){let{host:e,mesh:t,side:n,r}=this;if(!e)return;let{anim:i,model:a}=e.actor,{nose:o}=a.asset.header.landmarks;i.rig.follow(`head`,I.set(.0014*n,o[1]*.01-.0021,o[2]*.01-4e-4),I),a.group.localToWorld(I),a.group.getWorldQuaternion(H),L.set(.62*n,-.16,.76).applyQuaternion(i.rig.rot.head).applyQuaternion(H),L.y-=.2,L.normalize(),this.at.copy(I).addScaledVector(L,r*1.04),t.matrixWorld.compose(this.at,V.setFromUnitVectors(nt,L),R.setScalar(r))}blow(e,t,n,r,i=.02){this.host=e,this.side=t,this.r=n*e.size,this.film.set(r,i,0,0),this.mesh.visible=n>6e-4,this.mesh.visible&&this.follow()}still(){this.host=null,this.mesh.visible=!1}},ln=new _(`#d3e59a`),un=new _(`#fff0cb`),dn=new _(`#ffe2b8`),er=new _(`#e9f4ee`),tr=[new _(`#d9b48a`),new _(`#f3e6d2`),new _(`#a9744a`)],[q,D,Y,nr,rr,ir,O,Z,Q,$]=[.1,1.1,1.32,1.45,1.83,1.84,2.16,2.42,2.84,2.98],ar=[1,2,3],or=[.0105,.0125,.0148],sr=[.0145,.018,.022],cr=e=>e>=Q;function lr(e,{x:t,y:n,z:r},i=0){let a=l(e.shown.yaw,e.yaw),[o,s]=[t-e.shown.x,r-e.shown.z];return[e.x+o*Math.cos(a)+s*Math.sin(a),n,e.z+s*Math.cos(a)-o*Math.sin(a),i]}function ur(e){return e.ends(B,0),[lr(e,e.anim.headWorld,.021*e.size),...B.map(t=>lr(e,t,t.w))]}var dr=g({py:-.4,pz:-.5,p0:-.86,p1:.28,p2:.26,p3:.2,p4:.1,short:.14,flat:.35,handDown:0,hx:1.35,hy:-.9,hz:1.2,curl:.7,hp:1.1,fz:1.7,spread:.5,tail:-.5,earBack:-.3,earFold:0,breathRate:1,breath:2.8}),ei=g({py:-.1,pz:-.35,p0:-1.02,p1:.02,p2:.04,p3:.12,p4:.24,handDown:0,hx:1.6,hy:1.3,hz:1.9,curl:0,hp:0,fz:1.5,spread:.55,tail:-.8,earBack:0,lid:0,jaw:.24,breath:0}),ti=g({py:0,p0:-.1,p1:.1,p2:.08,p3:.06,p4:.06,short:.06,flat:.8,handDown:0,hx:1.5,hy:.4,hz:1.7,curl:.4,hp:1.1,earBack:.7,earFold:.4,jaw:.16,breathRate:1,breath:3}),ni=g({py:.1,pz:-.2,p0:.12,p1:.16,p2:.05,p3:-.2,p4:-.24,short:.14,spread:.36,fz:.4,earBack:.8,breath:.6}),ri=[1,-1].map(e=>g({py:-.3,p0:-.14,p1:.2,p2:.08,p3:-.2,p4:-.2,y1:.42*e,y2:.5*e,y3:.5*e,y4:.4*e,r4:-.24*e,short:.1,spread:.2,fz:.5,earBack:.4,breathRate:3})),ii=g({py:-.5,pz:-.3,p0:-.7,p1:.16,p2:.06,p3:-.1,p4:-.1,short:.1,handDown:0,hx:.9,hy:.6,hz:1.8,curl:0,hp:.5,fz:.9,spread:.3,tail:-.6,earBack:.5,breathRate:3,breath:1.4});function n(e,t){e.voice(`spore-pop`,.39,()=>{let[e,t]=[N(e=>96+210*Math.exp(-e/.028)),k(900)];return v(.24,n=>e(n)*A(n,.004,.05)+t(y())*A(n,.003,.03)*1.6)}),e.voice(`spore-open`,.13,()=>{let e=0,[t,n]=[j(520,160),j(1180,260)];return v(.4,(r,i)=>{e+=(34+80*i*i+8*Math.sin(r*40))/24e3;let a=+(e>=1);return e%=1,(t(a)+n(a)*.4)*Math.sin(Math.PI*i)**.8})}),e.voice(`spore-sift`,.17,()=>{let[e,t]=[k(7200),k(2600)],n=Array.from({length:16},(e,t)=>({at:.08+t*.075+.02*Math.sin(t*5),hz:2100*[1,1.125,1.25,1.5,1.667][t*3%5]*(t%3?1:2),k:.1+.08*Math.sin(t*2.3)}));return v(1.5,(r,i)=>{let a=y(),o=(e(a)-t(a))*(.35+.25*Math.sin(r*23)*Math.sin(r*7))*Math.sin(Math.PI*i)**.8;return n.reduce((e,t)=>r>t.at&&r<t.at+.5?e+Math.sin(F*t.hz*(r-t.at))*A(r-t.at,.004,.11)*t.k:e,o)})}),e.voice(`spore-yawn`,.24,()=>{let e=e=>e<.18?620+900*e:780-620*(e-.18),[t,n,r,i,a]=[N(e),N(t=>2*e(t)),w(900,220),w(1700,400),k(3400)];return v(.72,(e,o)=>{let s=t(e)+.34*n(e),c=a(y())*.8,l=o<.24?.35*Math.sin(o/.24*Math.PI):Math.sin((o-.24)/.76*Math.PI)**.7;return(s*.5+r(s)*1.4+i(s)*.6+c)*l*(.9+.1*Math.sin(e*38))})}),e.voice(`spore-snore`,.2,()=>{let e=0,[t,n,r,i,a]=[j(340,90),j(820,180),j(1650,420),k(2600),N(e=>1250+500*Math.max(0,e-.24))];return v(.5,o=>{e+=(46+10*Math.sin(o*9))/24e3;let s=+(e>=1);return e%=1,(t(s)*36+n(s)*12+r(s)*2.4)*(o<.22?Math.sin(o/.22*Math.PI):0)+(o>.25?(a(o)*.22+i(y())*.3)*Math.sin((o-.25)/.25*Math.PI):0)})}),e.voice(`spore-film`,.35,()=>{let[e,t]=[N(e=>1500-900*Math.min(1,e/.02)),k(6e3)];return v(.09,n=>e(n)*A(n,6e-4,.012)+t(y())*A(n,3e-4,.004)*1.4+(ue(.02)?.2:0)*A(n-.02,.002,.02))});let n=new ut(e,t),a=new on(e),o=new cn(e),{path:s}=a,c=null,l=null,u=0,d=-9,[f,h,g]=[new i,new i,new i],_=new r,M=new i,P=t=>Math.max(t.h,t.w/e.camera.aspect);function C(t,n,r,i){let a=P(n);if(I.set(r.x*a,r.y*a,-(n.near??.2)),i){let[e,t,r]=[Math.sin(n.az),Math.cos(n.az),-Math.sin(n.el)*I.y];I.set(n.x+t*I.x+e*r,n.y+Math.cos(n.el)*I.y,n.z-e*I.x+t*r)}else I.applyMatrix4(e.camera.matrixWorld);e.ink.write({id:t.id,level:t.level,x:I.x,y:I.y,z:I.z,size:r.size*a,tint:ln,done:S((t.t-oe-.03)/.44),gone:X(t.t,et-.02,et+.2)})}function x(t){e.sound(`spore-film`,t);let{x:n,y:r,z:i}=o.at;for(let t=0;t<Math.round(22*Math.max(.5,e.rich));t++){let[a,s]=[Math.random()*F,Math.acos(Math.random()*2-1)-Math.PI/2],[c,l,u]=[Math.sin(a)*Math.cos(s),Math.sin(s),Math.cos(a)*Math.cos(s)],d=o.mesh.matrixWorld.getMaxScaleOnAxis(),f=.1+.32*Math.random();e.motes.add({kind:t%2?`chip`:`spark`,x:n+c*d,y:r+l*d,z:i+u*d,vx:c*f,vy:l*f+.12,vz:u*f,life:.22+.2*Math.random(),size:t%2?4e-4+5e-4*Math.random():5e-4,color:er,power:t%2?.8:.9,opacity:t%2?.8:0,fall:3.4,drag:2.2,spin:6})}}let nt=(e,t,n,r)=>{let i=(e-t)/n;if(i<=0)return 0;let a=i%1;return r*(.55+.45*Math.min(1,i/1.6))*p(i<1?0:.42,1,a<.62?m(0,.62,a):1-m(.62,1,a)*(i<1?.55:1))};return{linger:1.7,play(t){let{me:r,you:i,t:u,dir:d,view:w,level:k}=t,[A,ue]=[t.out===`dodge`,t.out===`block`],j=A&&u>t.land[0]+.11&&u<Z,v=tt([0,1],[nr,.24],[rr,1])(t),[N,y]=[Math.sin(d),Math.cos(d)],[z,B]=t.from[t.i],[it,V]=t.from[t.j],H=ct[k-1],U=(e,t)=>Math.sin(t-e.yaw)>0?1:-1,[at,ot]=[t.to[t.j][0]-t.to[t.i][0],t.to[t.j][1]-t.to[t.i][1]],st=Math.atan2(at,ot),W=st+w*(A?t.tall?p(2.62,2.8,m(Q,Q+.3,u)):1.2:t.tall?.42:.9);for(let[e,r]of T.entries()){let i=q+e*.055;n.grown[e]=e<ct[t.level-1]?.42*ae(t.t,i,i+.16)+.58*X(t.t,i+.06,i+.34):0,n.open[e]=X(t.t,i+.14,i+.62)*(.72+.28*r.size)+.02*Math.sin(t.t*5+e)}let lt=ce(t,e,{tint:ln,ownOmen:!0,glow:.0046,dark:.86,el:.1}),ut=d+w*2.35+Math.PI-w*.55,dt=d+w*2.35+Math.PI,K=[Math.sin(dt)*.36-N*.42,Math.cos(dt)*.36-y*.42],en=Math.atan2(K[0],K[1]);if(u<.5){let i=X(u,q+.02,q+.16)*(1-X(u,oe-.12,oe));r.pose=u<.36?E.stand:b.ready,r.gaze.lerpVectors(I.set(z+N*.3,.05,B+y*.3),e.camera.position,i),r.yaw+=.5*w*i,r.lift=.005*G(u,q,q+.12),r.anim.signal.sniff=i,e.moonlight(.9,ut),e.dim(.8);let{root:a}=n,o=r.anim.headWorld,s=r.size,c=t.tall?.58:.4;e.film(`back`,{x:p(a.x,o.x,c),y:a.y+(t.tall?.004:.003)*s,z:p(a.z,o.z,c),az:d+w*p(2.05,1.95,X(u,0,oe)),el:.1,w:(t.tall?.106:.2)*s,h:(t.tall?.088:.112)*s,near:.22,ease:7,deep:.045,focus:n.top})}else if(u<1.1){r.pose=b.ready,r.gaze.copy(e.camera.position);let n=.5-.12*J(u,oe+.1,oe+.2,et-.1,et);r.wink=[n,n],e.moonlight(.9,de(e,r.shown.yaw)+Math.PI-.5);let i=de(e,r.shown.yaw),{word:a,...o}=se(t,r,i,{tall:ie.tall(t.id),el:.1}),s=t.tall?{take:o,word:a}:le(r,{...o,word:a},1.5),c=t.tall?0:.014*r.size;s.take.y+=c;let[d,f]=[(r.actor.model.rest.head.z+.0155)*r.size,.0238*r.size*Math.sign(Math.sin(i-r.yaw))],p=r.anim.headWorld,[m,h]=[z+N*d+y*f-p.x,B+y*d-N*f-p.z],{take:g}=s;g.x+=m,g.z+=h,e.film(`reveal`,g);let _=P(g);l={x:((s.word.x+m-g.x)*Math.cos(i)-(s.word.z+h-g.z)*Math.sin(i))/_,y:(s.word.y+c-g.y)/_,size:s.word.size/_},C(t,g,l,!0)}t.once(`pop`,u>q,()=>{e.sound(`spore-pop`,1),n.push(.1,-.1);let{x:t,y:r,z:i}=n.root;for(let n=0;n<12;n++)e.motes.add({kind:`fluff`,x:t,y:r,z:i,vx:(Math.random()-.5)*.3,vy:.2+.3*Math.random(),vz:(Math.random()-.5)*.3,life:.7+.5*Math.random(),size:.004+.003*Math.random(),color:tr[n%3],power:.8,opacity:1,fall:.7,drag:3,spin:5});e.motes.add({kind:`soft`,x:t,y:r+.004,z:i,vy:.05,life:.6,size:.014,grow:2.2,color:ln,power:.16,opacity:.1})});for(let n=1;n<H;n++)t.once(`pop${n}`,u>q+n*.055,()=>e.sound(`spore-pop`,.5));t.once(`open`,u>q+.16,()=>e.sound(`spore-open`,1)),u>=1.1&&(r.x=z,r.z=B,r.pose=u<Y+.1?ni:u<O?E.stand:ri[w>0?0:1],r.tempo=3,r.gaze.copy(i.anim.headWorld),r.anim.signal.happy=.4),t.once(`shake`,u>D,()=>{r.anim.play(`shake`,.42,1.5),e.sound(`spore-sift`,1);for(let t=0;t<6;t++)e.motes.add({kind:`soft`,x:n.top.x,y:n.top.y-.006,z:n.top.z,vx:(Math.random()-.5)*.1,vy:.02,vz:(Math.random()-.5)*.1,life:.9,size:.006,grow:3,color:ln,power:.14,opacity:.03,drag:2})}),u>D&&u<D+.36&&n.push(.05*Math.sin((u-D)*F*11),.012*Math.sin(u*60)),ne(i,f),h.copy(i.anim.headWorld);let tn=(v-D-.04)*1.32;u>D&&function(e,t,n,r,i,a){let[o,s]=[Math.sin(t.dir),Math.cos(t.dir)],[c,l]=[Math.sin(a.az),Math.cos(a.az)],u=t.you.size,d=(e,n)=>{let c=t.dir+Math.PI-t.view*p(.2,a.turns*F+.1,e),l=p(.062,.044,e)*u,d=Math.cos(c-a.az);n.set(r.x+Math.sin(c)*l,Math.max(.012,r.y+(.004-(d>0?.037:.034)*d)*u),r.z+Math.cos(c)*l);let f=S((e*a.turns-a.turns+.3)/.3);return f>0?n.lerp(rt.copy(i).add(R.set(-o*.012,-.004,-s*.012)),f*f*(3-2*f)*.94):n};d(0,L),e[1].copy(n).setY(n.y-.005),e[2].set(n.x+c*.016,n.y-.012,n.z+l*.016);let f=I.set(n.x+c*.026-o*.006,n.y+.006,n.z+l*.026-s*.006);for(let t=0;t<8;t++){let n=t/8,i=1-n,[c,l,u,d]=[i*i*i,3*i*i*n,3*i*n*n,n*n*n],p=.006*Math.sin(a.t*1.7+t*1.3)*Math.sin(Math.PI*n);e[3+t].set(c*f.x+l*(f.x-o*.012)+u*(r.x-o*.1)+d*L.x+s*p,c*f.y+l*(f.y+a.apex)+u*(r.y+a.apex)+d*L.y+p,c*f.z+l*(f.z-s*.012)+u*(r.z-s*.1)+d*L.z-o*p)}for(let t=0;t<20;t++)d((t+1)/20,e[11+t]);e[31].copy(i),e[32].copy(i).add(I.copy(r).sub(i).multiplyScalar(.4)),e[0].copy(e[1]).multiplyScalar(2).sub(e[2])}(s,t,n.top,h,f,{apex:t.tall?.15:.07,turns:ar[k-1],t:v,az:d+w*2.35}),sn(s,Math.min(tn,1),g),!c&&u>=Y+.05&&(sn(s,.27,L),c={x:L.x-K[0]*L.y,z:L.z-K[1]*L.y});let nn=X(u,D,nr)*(j?.12:u<Z?1:.26),{flow:rn,beamAt:an,beamWay:on,shaft:cn,blow:er}=a;if(rn.set(tn,v*2.2,sr[k-1]*(e.low?.7:1),(u>D?.9+.1*k:0)*(1-.85*X(u,O,Z))*(u<Z)),c&&(I.set(K[0],1,K[1]).normalize(),an.set(c.x,0,c.z,.036),on.set(I.x,I.y,I.z,nn)),cn.set(c?(e.low?.2:.27)*nn:0,c?2.4*nn:0,u<Y?0:p(.09,.012,X(u,rr,O)),0),A&&u>t.land[0]&&er.set(-N*(t.gap+.05),.044,-y*(t.gap+.05),u-t.land[0]),a.show(),u>=1.1&&u<Z&&(i.x=it,i.z=V,A?function(t){let n=t.you,i=t.land[0],a=X(u,nr+.05,i-.02)*(1-X(u,i,i+.03)),s=u>i+.2;if(n.pose=u<i?b.rear:s?b.ready:E.brace,n.tempo=u<i?2:5,n.gaze.copy(s?r.anim.headWorld:g),n.gazeWeight=1-a,n.wink=u<i+.16?[+(a>.1||u>i),+(a>.1||u>i)]:[0,0],n.anim.nuzzle.x=-.55*a+.5*J(u,i,i+.04,i+.1,i+.3),n.anim.signal.sniff=a,n.anim.talk=.6*a+J(u,i,i+.02,i+.08,i+.2),n.pitch=.2*J(u,i,i+.04,i+.1,i+.32),t.once(`sneeze`,u>i,()=>{e.sound(`sneeze`,1),e.sound(`gust`,.7),e.shake(.5),e.kick(60,it-N*.04,V-y*.04,d+Math.PI,.6,.3,.6)}),u>i-.04){r.pose=b.plop,r.yaw=d+w*.3,r.tempo=7,r.gaze.set(z+N*.2,.075,B+y*.2);let n=Math.max(J(u,i+.08,i+.12,i+.17,i+.22),.8*X(u,i+.28,Z));r.wink=[n,n],r.anim.signal.sleepy=n,r.anim.signal.sniff=1,r.blown=J(u,i+.06,i+.12,i+.2,i+.42),r.anim.nuzzle.x=-.2*J(u,i+.06,i+.12,i+.16,i+.3),t.once(`mine`,u>i+.17,()=>{r.anim.play(`yawn`,.46,1.3),e.sound(`spore-yawn`,1)})}o.blow(r,U(r,d+w*2.4),0,u)}(t):ue?function(t){let n=t.you,i=u>t.land[0]+.08,a=X(u,t.land[0]+.2,Z);n.pose=b.rear,n.tempo=2.6,n.gaze.copy(u<ir?g:r.anim.headWorld);let s=X(u,Y,nr)*(i?1-X(u,t.land[0]+.08,t.land[0]+.2):1);n.anim.signal.cheeks=i?0:X(u,Y,nr);let[,c,l]=re(n,f,`R`);n.hands(s,[.62,c-.25,l+.35,!0]),n.anim.signal.shiver=s*X(u,nr,t.land[0])*.9,n.puff=.3*s,n.wink=i?[a*.95,a*.6]:[0,0],n.anim.talk=.9*J(u,t.land[0]+.06,t.land[0]+.1,t.land[0]+.2,t.land[0]+.34),t.once(`gasp`,i,()=>e.sound(`gasp`,1)),n.roll=.07*Math.sin((u-t.land[0])*8)*a*w,o.blow(n,U(n,d+w*2.4),0,u)}(t):function(t){let n=t.you,r=Math.max(.5*X(u,nr,ir),X(u,ir+.2,O));n.pose=u<ir?b.rear:u<O?b.plop:dr,n.tempo=1.7,n.gaze.copy(g),n.gazeWeight=1-X(u,ir,O),n.anim.signal.sniff=1-r,n.anim.signal.sleepy=r,n.wink=[r,r],t.once(`yawn`,u>ir,()=>{n.anim.play(`yawn`,.62,1.25),e.sound(`spore-yawn`,1)}),n.anim.nuzzle.x=.5*X(u,O-.1,O+.1),n.roll=.09*Math.sin((u-ir)*6)*X(u,ir,O)*w;let i=U(n,d+w*2.4);o.blow(n,i,nt(u,O+.02,.5,or[t.level-1]),u),t.once(`snore`,u>O,()=>e.sound(`spore-snore`,.9))}(t)),u>=Z&&(A?function(t,i){let a=t.you,s=cr(u);ee(t,`me`,1),ee(t,`you`,1);let c=U(r,i);if(r.yaw=st+w*(t.tall?1.4:.42),r.tempo=4,a.yaw=st+Math.PI-w*(t.tall?-.3:.3),a.tempo=3,a.gaze.copy(o.at),s){let t=u-Q,n=X(u,Q+.1,$+.1);r.pose=ei,a.pose=E.frozen;let i=1-te(u,Q,Q+.24);a.x=p(a.x,_.x,i),a.z=p(a.z,_.y,i),r.puff=.8*(1-n),r.lift=.014*G(u,Q,Q+.13),a.lift=.02*G(u,Q,Q+.15),a.puff=.5*(1-n),r.wink=[0,0],r.anim.nuzzle.y=.5*Math.sin(t*40)*(1-n),r.gaze.lerpVectors(a.anim.headWorld,e.camera.position,X(u,$+.08,$+.16)),a.gaze.copy(r.anim.headWorld),o.blow(r,c,0,u)}else{let e=(u-Z)*7;r.pose=dr,r.wink=[1,1],r.anim.signal.sleepy=1,r.anim.nuzzle.x=.02+.08*Math.sin(e),r.gazeWeight=0,o.blow(r,c,or[t.level-1]*p(.7,1.15,X(u,Z,Q-.06)),u,.02);let n=p(t.tall?.3:.6,1,te(u,Z,Q-.05)),i=or[t.level-1]*r.size-.001,[s,,l]=lr(r,o.at),[d,,m]=lr(a,f);a.x=_.x=p(a.x,s-(d-a.x)-Math.sin(a.yaw)*i,n),a.z=_.y=p(a.z,l-(m-a.z)-Math.cos(a.yaw)*i,n),a.pose=b.ready,a.anim.signal.sniff=1,a.anim.nuzzle.x=-.12}t.once(`burst`,s,()=>{o.blow(r,c,or[t.level-1]*1.15,u),x(1),n.push(.12,.06);for(let e of[r,a])e.anim.play(`startle`,.3,1.3);e.sound(`squeak`,.9),e.sound(`chatter`,.5)})}:function(t,a){ee(t,`me`,1),ee(t,`you`,1);let[s,c]=[i,r],l=or[t.level-1]*(ue?.62:1),d=cr(u);s.yaw=a+w*.35,s.tempo=4;let f=U(s,a);if(!d)s.pose=dr,s.wink=[1,1],s.anim.signal.sleepy=1,s.anim.nuzzle.x=.06+.1*Math.sin((u-Z)*7),s.roll=.05*Math.sin((u-Z)*7)*w,s.gazeWeight=0,o.blow(s,f,l*p(.62,1.15,X(u,Z,Q-.02))*(1-.35*J(u,Z+.08,Z+.18,Z+.2,Z+.3)),u,.02+.03*X(u,Q-.12,Q));else if(u<$){let t=u-Q;s.pose=ei,s.puff=.7*(1-X(u,Q+.06,$)),s.lift=.013*G(u,Q,Q+.12),s.wink=[0,0],s.anim.nuzzle.y=.5*Math.sin(t*42),s.gaze.copy(e.camera.position).setY(.07),o.blow(s,f,0,u)}else{let e=te(u,$,$+.2);s.pose=ti,s.wink=[1,1],s.anim.signal.sleepy=1,s.gazeWeight=0,s.roll=w*2.3*e,s.lift=.006*G(u,$,$+.14),s.legs(e,[.9,.7,.6],[.9,.4,.9]),o.blow(s,f,l*.9*X(u,$+.12,t.seconds-.02),u)}t.once(`burst`,d,()=>{o.blow(s,f,l*1.15,u),x(1),s.anim.play(`startle`,.3,1.2),e.sound(`squeak`,.8)}),t.once(`flop`,u>$+.08,()=>{e.sound(`plop`,.8),e.sound(`spore-snore`,1),e.kick(40,s.shown.x,s.shown.z,0,.3,.3),e.dent(s.shown.x,s.shown.z,.026,.5,s.yaw,.7)});let m=t.still?1:S((u-Z+.06)/($-Z));if(c.yaw=a+w-w*F*1.2*(1-m*(2-m)),c.tempo=3.4,u<$-.12&&!t.still)c.pose=ri[w>0?0:1];else{let t=U(c,a),r=.5+.5*Math.sin((u-$)*26),i=[3.2,2.9+.9*r,-.5-.8*r,!0],o=[1.3,-2.6,1.6,!0];c.pose=ii,c.hands(1,t>0?i:o,t>0?o:i),c.gaze.lerpVectors(n.top,e.camera.position,X(u,$+.16,$+.24)),c.gazeWeight=1,c.anim.nuzzle.z=-.16*t}t.once(`try`,u>Z+.1,()=>e.sound(`squeak`,.5)),t.once(`try2`,u>$+.06,()=>e.sound(`squeak`,.6))})(t,W),u>=1.1){if(e.dim(u<Y?.8:u<Z?1:.85),e.moonlight(u<Y?.95:u<Z?.55:.7,u<Y?ut:j?d+w*.62+Math.PI+w*.6:en),u>=Y&&u<Z&&e.alone(.55),u<Y)e.lamp(n.top.x+Math.sin(ut)*.05,n.top.y+.01,n.top.z+Math.cos(ut)*.05,un,.006);else if(j){let t=r.anim.headWorld;e.lamp(t.x+Math.sin(d+w*1.1)*.08,t.y+.035,t.z+Math.cos(d+w*1.1)*.08,un,.0062)}else if(u<Z){let[t,n]=[i.anim.headWorld,A?0:X(u,rr,O)];sn(s,.3,I).lerp(L.set(t.x+Math.sin(d+w*2.75)*.075,t.y+.02,t.z+Math.cos(d+w*2.75)*.075),n),e.lamp(I.x,I.y,I.z,un,p(.013,.0068,n))}else{let t=(A?r:i).anim.headWorld,n=cr(u)?.05:.015;e.lamp(t.x+Math.sin(W-w*.28)*.1,t.y+n,t.z+Math.cos(W-w*.28)*.1,dn,.013)}}if(lt>=1){if(u<Y){let{x:i,y:a,z:o}=n.top,s=r.size,c=d+w*2.3,f=t.tall||!l?0:.018*s*Math.sign(l.x),p={x:i+Math.cos(c)*f,y:a-.004*s,z:o-Math.sin(c)*f,az:c,el:-.3,w:(t.tall?.052:.1)*s,h:.052*s,near:.17,ease:10,deep:.024,focus:n.top};e.film(`gills`,p),l&&C(t,p,t.tall?{...l,y:.24}:l,u<et+.02)}else if(j){let n=r.anim.headWorld,i=r.size;e.film(`caught`,{x:n.x,y:n.y+(t.tall?.012:.006)*i,z:n.z,az:d+w*.62,el:.03,w:(t.tall?.088:.17)*i,h:(t.tall?.12:.092)*i,near:.22,ease:7,deep:.05,focus:n})}else if(u<Z){let r=A?0:X(u,rr,O+.1);M.set((z+it)/2,.06,(B+V)/2);let a=i.anim.headWorld,o=[i,[n.top.x,n.top.y-.012,n.top.z,.024],[z,.03,B,.03],[a.x,a.y,a.z,.036]];sn(s,.2,L),r<.02?e.frame(`river`,[...o,[L.x,L.y+.012,L.z,.012]],{az:d+w*(t.tall?2.35:1.95),el:.08,pad:.02,ease:6,deep:.16,focus:M}):e.film(`river`,{x:a.x-N*.004,y:a.y+.002,z:a.z-y*.004,az:d+w*(t.tall?2.5:2.4),el:.07,w:(t.tall?.125:.26)*i.size,h:(t.tall?.15:.125)*i.size,ease:7,deep:.05,focus:a})}else{let a=r.anim.headWorld;M.set((t.to[0][0]+t.to[1][0])/2,.05,(t.to[0][1]+t.to[1][1])/2);let[o,s]=[t.to[t.i][0],t.to[t.i][1]];if(A&&t.tall)e.frame(`home`,[...ur(r),...ur(i),lr(r,n.top,.013)],{az:W,el:.2,pad:-.04,ease:9,deep:.2,focus:a});else if(A){let t=p(.36,.6,X(u,Q-.05,Q+.07)),n=p(.066,.062,X(u,Q,Q+.2))+.034*G(u,Q-.03,Q+.13);e.film(`home`,{x:o+at*t,y:n,z:s+ot*t,az:W,el:.075,w:.28,h:.125,near:.36,ease:14,deep:.09,focus:a})}else e.frame(`home`,[[t.to[t.j][0],.032,t.to[t.j][1],.044*i.size],[t.to[t.j][0],(t.tall?.086:.106)*i.size,t.to[t.j][1],.013],[t.to[t.j][0]+Math.sin(W)*.062*i.size,.012,t.to[t.j][1]+Math.cos(W)*.062*i.size,.02],[o,.045,s,.05*r.size],[o,.1*r.size,s,.02]],{az:W,el:t.tall?.26:.14,pad:.02,ease:6,deep:.15,focus:M})}}n.wear(r,H,t.dt)},after(t,r,i){let s=S(r-u,0,.05);u=r;let c=Math.min(i,9);for(let e of T.keys())e<ct[t.level-1]&&(n.grown[e]=Math.min(n.grown[e],S(c/.3)));t.once(`gone`,c<.3,()=>e.sound(`spore-pop`,.5)),n.wear(t.me,ct[t.level-1],s),a.shaft.multiplyScalar(Math.exp(-5*s)),a.flow.w=0,a.show();let l=t.you;if(t.out===`dodge`)return o.still(),i>.02;let f=Math.hypot(l.shown.vx,l.shown.vz)>.24||l.shown.lift>.012;f&&r-d>.3&&o.mesh.visible&&x(.7),f&&(d=r);let p=r-d,m=i<.16;m||(l.wink=[1,1],l.anim.signal.sleepy=1,f||(l.anim.nuzzle.x+=.16+.1*Math.sin(r*5))),t.once(`wake`,m,()=>{o.mesh.visible&&x(.9),l.anim.play(`startle`,.3,1)});let h=Math.sin(e.lens.angle-l.yaw)>0?1:-1;o.blow(l,h,m||p<.35?0:nt(p,.35,1.1,or[t.level-1]*(t.out===`block`?.55:.85)),r);for(let n=0;n<6;n++)t.once(`snore${n}`,r>.5+n*1.1&&!m&&p>.5,()=>e.sound(`spore-snore`,.7));return i>.02},rest(){n.still(),a.still(),o.still(),c=l=null,u=0,d=-9}}}export{n as default};