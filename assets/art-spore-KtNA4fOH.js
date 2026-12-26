import{Ao as m,Eo as g,Fi as ai,Hr as r,Ii as i,Kr as a,Li as o,Mr as s,Nn as c,Nr as l,Oo as u,Pr as d,Ti as f,To as p,Vr as e,Ya as h,ai as t,jo as _,or as j,pr as N,sr as ee,vi as b,wr as x}from"./index-DGSfdHyC.js";import{p as S}from"./duel-DfNAiQpP.js";import{B as te,C,E,G,J,K as ne,L as re,R as ie,T as ae,X,Z as oe,_ as O,g as k,h as A,i as se,l as ce,o as le,p as ue,q as de,r as et,s as tt,u as nt,v,w,y}from"./arts-DWOzeBm9.js";var P=Math.PI*2,F=new i(0,1,0),[I,L,R,z,rt]=[0,1,2,3,4].map(()=>new i),B=[new o,new o],it=new e,[V,H]=[new t,new t],U=.028,at=34,ot=[e=>{let t=e*2.5;return[.0058*Math.sin(t),.0014-.0074*(1-Math.cos(t))*(t<1.57?1:.86+.14*Math.exp(-(t-1.57)*6))]},e=>{let t=e*1.7;return[.0098*Math.sin(t)**.94,.0014-.0101*(1-Math.cos(t))]},e=>{let t=e*1.22;return[.0152*Math.sin(t),.0014-.0131*(1-Math.cos(t))-.0012*(1-Math.exp(-((e/.2)**2)))]}];function st(e,t){let[n,r]=[e(Math.max(0,t-.01)),e(Math.min(1,t+.01))],[i,a]=[r[0]-n[0],r[1]-n[1]],o=Math.hypot(i,a)||1;return[-a/o,i/o]}var W=e=>u(.0014,16e-5,e**.6),T=[{x:0,z:0,size:1.08,lean:[.1,-.12],turn:.4},{x:-.0105,z:.0045,size:.72,lean:[-.5,.12],turn:2.1},{x:.0102,z:.0052,size:.6,lean:[.52,.2],turn:4},{x:.0035,z:-.0112,size:.8,lean:[.26,-.5],turn:5.2},{x:-.0068,z:-.0088,size:.5,lean:[-.4,-.52],turn:1.2}],ct=[1,3,5],lt=`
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
`,ut=class{mesh;top=new i;root=new i;grown=T.map(()=>0);open=T.map(()=>0);sag=0;state;swing=T.map(()=>[0,0,0,0]);seat=new i;was=new i;speed=new i;host=null;constructor(e,t){let{asset:n,rest:r}=t.actor.model,i=n.fur.getAttribute(`position`),o=u(r.spine.z,r.chest.z,.42);this.seat.set(0,0,o);for(let e=0;e<i.count;e++)Math.abs(i.getX(e))<.004&&Math.abs(i.getZ(e)-o)<.006&&(this.seat.y=Math.max(this.seat.y,i.getY(e)));let l=e.keep(function(e){let[t,n,r,i,a,o,s]=[[],[],[],[],[],[],[]],[c,l,d]=e?[24,7,2]:[68,15,5],f=(e,s,c,l,d,f=0,p=!1)=>{let[m,h]=[1+(.035*Math.sin(3*c+1)+.022*Math.sin(7*c+2.2))*s**3,(7e-4*Math.sin(2*c+.6)+3e-4*Math.sin(5*c))*s**3],[g,_]=[Math.cos(c),Math.sin(c)];for(let[e,i]of[r,n,t].entries()){let[t,n]=l(ot[e]),r=e/2;i.push(g*t*u(1,m,r),n+h*r,_*t*u(1,m,r))}for(let[e,t]of[[0,a],[2,i]]){let[n,r]=d(ot[e]);p?t.push(-_,0,g):t.push(g*n,r,_*n)}o.push(e,s,c,f)},p=(e,t,n,r=!1)=>{for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=e+i*(t+1)+n,o=a+t+1;s.push(...r?[a,o,a+1,a+1,o,o+1]:[a,a+1,o,a+1,o+1,o])}},[m,h]=e?[6,5]:[12,11];for(let e=0;e<=h;e++)for(let s=0;s<=m;s++){let[c,l]=[e/h,s/m*P],d=(u(.0021,.0014,_(0,.35,c))+6e-4*Math.exp(-((c/.08)**2)))*(1+.05*Math.sin(l*3+c*5));for(let e of[r,n,t])e.push(Math.cos(l)*d,0,Math.sin(l)*d);for(let e of[a,i])e.push(Math.cos(l),0,Math.sin(l));o.push(0,c,l,0)}p(0,m,h,!0);let N=t.length/3;for(let e=0;e<=l;e++)for(let t=0;t<=c;t++)f(1,e/l,t/c*P,t=>t(e/l),t=>st(t,e/l));p(N,c,l);let b=(e,t,n=0)=>{let[r,i]=e(t),[a,o]=st(e,t),s=W(t)+n;return[Math.max(8e-4,r-a*s),i-o*s]};N=t.length/3;for(let e=0;e<=d;e++)for(let t=0;t<=c;t++){let n=1-e/d*.94;f(2,n,t/c*P,e=>b(e,n),e=>st(e,n).map(e=>-e))}p(N,c,d);let[x,S]=e?[18,3]:[68,6],te=[7e-4,.0017,.0027];for(let e=0;e<x;e++){let n=(e+.5)/x*P,r=e%2?.6:.14;N=t.length/3;for(let t=0;t<=S;t++)for(let i of[0,1]){let a=t/S,o=u(r,.985,a),s=Math.sin(Math.PI*g(.06+a*.94))**.6*(e%2?.6:1);f(3,o,n,e=>b(e,o,i*s*te[ot.indexOf(e)]),()=>[0,0],i,!0)}p(N,1,S)}let C=new ee;for(let[e,s,c]of[[`position`,t,3],[`aBell`,n,3],[`aEgg`,r,3],[`normal`,i,3],[`aEggN`,a,3],[`aKind`,o,4]])C.setAttribute(e,new j(new Float32Array(s),c));return C.setIndex(s),C}(e.low));this.state=new s(new Float32Array(T.length*4),4),this.state.setUsage(x),l.setAttribute(`aState`,this.state);let f=e.keep(new a({side:2,roughness:.4,envMapIntensity:.8}));f.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${lt}`).replace(`#include <beginnormal_vertex>`,`vec3 transformed = capAt(); vec3 objectNormal = capN;`).replace(`#include <begin_vertex>`,`vCap = aKind; vFlesh = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          ${c}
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
          #include <opaque_fragment>`)},f.customProgramCacheKey=()=>`duel-mushroom`,this.mesh=e.add(new d(l,f,T.length)),this.mesh.frustumCulled=!1;for(let[e,t]of T.entries())V.setFromUnitVectors(F,I.set(Math.sin(t.lean[0]),1,Math.sin(t.lean[1])).normalize()).multiply(H.setFromAxisAngle(F,t.turn)),this.mesh.setMatrixAt(e,it.compose(L.set(t.x,-.0035,t.z),V,I.setScalar(t.size)));this.mesh.onBeforeRender=()=>this.follow()}follow(){let{host:e,mesh:t}=this;if(!e)return;let{anim:n,model:r}=e.actor,{rig:i}=n;i.follow(`spine`,this.seat,I),i.follow(`chest`,this.seat,L),this.root.copy(I).lerp(L,.42),r.group.localToWorld(this.root),r.group.getWorldQuaternion(H),V.copy(i.rot.spine).slerp(i.rot.chest,.42).premultiply(H),R.copy(F).applyQuaternion(V),z.copy(R).lerp(F,.45).normalize(),V.premultiply(H.setFromUnitVectors(R,z)),t.matrixWorld.compose(this.root,V,I.setScalar(e.size));let[a,,o,s]=[this.state.getY(0),0,this.state.getZ(0),this.state.getW(0)];t.getMatrixAt(0,it),this.top.set(a,U*s,o).applyMatrix4(it).applyMatrix4(t.matrixWorld)}push(e,t){for(let[n,r]of this.swing.entries()){let i=1+.4*Math.sin(n*7);r[2]+=e*i,r[3]+=t*i}}wear(e,t,n){this.host=e,this.mesh.count=t,this.mesh.visible=this.grown[0]>.01,this.was.copy(this.root),this.follow();let r=g(n,.001,.034);R.copy(this.root).sub(this.was).divideScalar(r),(R.length()>1.6||n<=0)&&R.copy(this.speed),z.copy(R).sub(this.speed),this.speed.copy(R),H.setFromRotationMatrix(it.extractRotation(this.mesh.matrixWorld)).invert(),z.applyQuaternion(H),this.push(g(-z.x*.16,-.16,.16),g(-z.z*.16,-.16,.16));for(let[e,t]of this.swing.entries()){let n=640/T[e].size;for(let e=0;e<3;e++)for(let e of[0,1])t[e+2]+=(-n*t[e]-9*t[e+2])*(r/3),t[e]=g(t[e]+t[e+2]*(r/3),-.011,.011);let{lean:i}=T[e],a=this.grown[e];this.state.setXYZW(e,this.open[e],(t[0]-i[0]*.0052)*a,(t[1]-i[1]*.0052+.012*this.sag)*a,a)}this.state.needsUpdate=!0}still(){this.host=null,this.mesh.visible=!1,this.sag=0,this.grown.fill(0),this.open.fill(0);for(let e of this.swing)e.fill(0);this.speed.set(0,0,0)}},dt=.92,K=`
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
`,an=5,on=class{path=Array.from({length:33},()=>new i(0,-9,0));flow=new o(-1,0,.016,0);beamAt=new o(0,-9,0,.03);beamWay=new o(0,1,0,0);blow=new o(0,0,0,0);shaft=new o(0,0,0,0);parts;pixel={value:.001};kit;constructor(e){this.kit=e;let t={uPath:{value:this.path},uFlow:{value:this.flow},uBeamAt:{value:this.beamAt},uBeamWay:{value:this.beamWay},uBlow:{value:this.blow},uShaft:{value:this.shaft},uFocus:e.motes.focus,uPixel:this.pixel},n=m(71),i=e.rich<1,a=e.low?2400:i?3200:8200,o=i?6:9,c=new l;c.setAttribute(`position`,new j(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),c.setIndex([0,1,2,0,2,3]);let[u,d]=[new Float32Array(a*4),new Float32Array(a*4)],f=()=>(n.next()+n.next()+n.next()-1.5)/1.5;for(let t=0;t<a;t++){u.set([dt*n.next()**1.15,t%o,n.next(),n.next()],t*4);let r=e.low&&t%an===1?.0012:n.chance(.16)?.0085:.0021;d.set([f()*r,f()*r,f()*r,n.next()],t*4)}c.setAttribute(`aSpore`,new s(u,4)),c.setAttribute(`aStray`,new s(d,4)),c.instanceCount=a,e.keep(c);let p=n=>e.keep(new b({...en,depthWrite:n===1,side:2,defines:e.low?{WHOLE:``}:{},uniforms:{...t,uPart:{value:n}},vertexShader:`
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
        }`})),h=t=>{for(let n of t)n.frustumCulled=!1,e.add(n);return t},g=new r(c,p(0));if(g.renderOrder=11.1,e.low){this.parts=h([g]);return}let _=new r(c,p(1));_.renderOrder=11.2;let N=i?90:170,x=new l,[S,te]=[[],[]];for(let e=0;e<=N;e++)S.push(-1,e/N,0,1,e/N,0),e<N&&te.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);x.setAttribute(`position`,new j(new Float32Array(S),3)),x.setIndex(te),x.setAttribute(`aThread`,new s(new Float32Array(Array.from({length:o},(e,t)=>[t,n.range(.0011,.0026)]).flat()),2)),x.instanceCount=o,e.keep(x);let C=new r(x,e.keep(new b({...en,depthWrite:!1,side:2,uniforms:t,vertexShader:`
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
        }`})));C.renderOrder=11;let E=e.keep(new ee);E.setAttribute(`position`,new j(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),E.setIndex([0,1,2,0,2,3]);let G=new r(E,e.keep(new b({...en,depthWrite:!1,side:2,uniforms:t,vertexShader:`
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
        }`})));G.renderOrder=10.9;let J=new r(E,e.keep(new b({...en,blendSrc:208,blendDst:201,depthWrite:!1,side:2,uniforms:t,vertexShader:`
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
        }`})));J.renderOrder=4,this.parts=h([_,g,C,G,J])}show(){let{camera:e,stage:t}=this.kit;this.pixel.value=2*Math.tan(e.fov*Math.PI/360)/t.inner.y;let[n,r]=[this.flow.w>0&&this.flow.x>0,this.shaft.x>5e-4];for(let[e,t]of this.parts.entries())t.visible=e<3?n:r}still(){this.flow.set(-1,0,.016,0),this.shaft.set(0,0,0,0),this.blow.set(0,0,0,0);for(let e of this.parts)e.visible=!1}};function sn(e,t,n){let r=g(t)*30,i=Math.min(Math.floor(r),29),a=r-i,[o,s,c,l]=[e[i],e[i+1],e[i+2],e[i+3]];for(let e of[`x`,`y`,`z`])n[e]=.5*(2*s[e]+(c[e]-o[e])*a+(2*o[e]-5*s[e]+4*c[e]-l[e])*a*a+(3*s[e]-o[e]-3*c[e]+l[e])*a**3);return n}var cn=class{mesh;at=new i;film=new o(0,0,0,0);host=null;side=1;r=0;constructor(e){let t=e.clear({shell:!0,tint:new N(.96,1,.95),bend:.02,milk:0,gloss:900,cover:.06,declare:`uniform vec4 uFilm;`,uniforms:{uFilm:{value:this.film}},move:`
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
void main(){`),this.mesh=e.add(new r(e.keep(new f(1,e.low?20:40,e.low?14:28)),t)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.onBeforeRender=()=>this.follow()}follow(){let{host:e,mesh:t,side:n,r}=this;if(!e)return;let{anim:i,model:a}=e.actor,{nose:o}=a.asset.header.landmarks;i.rig.follow(`head`,I.set(.0014*n,o[1]*.01-.0021,o[2]*.01-4e-4),I),a.group.localToWorld(I),a.group.getWorldQuaternion(H),L.set(.62*n,-.16,.76).applyQuaternion(i.rig.rot.head).applyQuaternion(H),L.y-=.2,L.normalize(),this.at.copy(I).addScaledVector(L,r*1.04),t.matrixWorld.compose(this.at,V.setFromUnitVectors(F,L),R.setScalar(r))}blow(e,t,n,r,i=.02){this.host=e,this.side=t,this.r=n*e.size,this.film.set(r,i,0,0),this.mesh.visible=n>6e-4,this.mesh.visible&&this.follow()}still(){this.host=null,this.mesh.visible=!1}},ln=new N(`#d3e59a`),un=new N(`#fff0cb`),dn=new N(`#ffe2b8`),er=new N(`#e9f4ee`),tr=[new N(`#d9b48a`),new N(`#f3e6d2`),new N(`#a9744a`)],[q,M,Y,nr,rr,ir,D,Z,Q,$]=[.1,1.1,1.32,1.45,1.83,1.84,2.16,2.42,2.84,2.98],ar=[1,2,3],or=[.0105,.0125,.0148],sr=[.0145,.018,.022],cr=e=>e>=Q;function lr(e,{x:t,y:n,z:r},i=0){let a=p(e.shown.yaw,e.yaw),[o,s]=[t-e.shown.x,r-e.shown.z];return[e.x+o*Math.cos(a)+s*Math.sin(a),n,e.z+s*Math.cos(a)-o*Math.sin(a),i]}function ur(e){return e.ends(B,0),[lr(e,e.anim.headWorld,.021*e.size),...B.map(t=>lr(e,t,t.w))]}var dr=h({py:-.4,pz:-.5,p0:-.86,p1:.28,p2:.26,p3:.2,p4:.1,short:.14,flat:.35,handDown:0,hx:1.35,hy:-.9,hz:1.2,curl:.7,hp:1.1,fz:1.7,spread:.5,tail:-.5,earBack:-.3,earFold:0,breathRate:1,breath:2.8}),ei=h({py:-.1,pz:-.35,p0:-1.02,p1:.02,p2:.04,p3:.12,p4:.24,handDown:0,hx:1.6,hy:1.3,hz:1.9,curl:0,hp:0,fz:1.5,spread:.55,tail:-.8,earBack:0,lid:0,jaw:.24,breath:0}),ti=h({py:0,p0:-.1,p1:.1,p2:.08,p3:.06,p4:.06,short:.06,flat:.8,handDown:0,hx:1.5,hy:.4,hz:1.7,curl:.4,hp:1.1,earBack:.7,earFold:.4,jaw:.16,breathRate:1,breath:3}),ni=h({py:.1,pz:-.2,p0:.12,p1:.16,p2:.05,p3:-.2,p4:-.24,short:.14,spread:.36,fz:.4,earBack:.8,breath:.6}),ri=[1,-1].map(e=>h({py:-.3,p0:-.14,p1:.2,p2:.08,p3:-.2,p4:-.2,y1:.42*e,y2:.5*e,y3:.5*e,y4:.4*e,r4:-.24*e,short:.1,spread:.2,fz:.5,earBack:.4,breathRate:3})),ii=h({py:-.5,pz:-.3,p0:-.7,p1:.16,p2:.06,p3:-.1,p4:-.1,short:.1,handDown:0,hx:.9,hy:.6,hz:1.8,curl:0,hp:.5,fz:.9,spread:.3,tail:-.6,earBack:.5,breathRate:3,breath:1.4});function n(e,t){e.voice(`spore-pop`,.39,()=>{let[e,t]=[w(e=>96+210*Math.exp(-e/.028)),O(900)];return v(.24,n=>e(n)*k(n,.004,.05)+t(y())*k(n,.003,.03)*1.6)}),e.voice(`spore-open`,.13,()=>{let e=0,[t,n]=[ue(520,160),ue(1180,260)];return v(.4,(r,i)=>{e+=(34+80*i*i+8*Math.sin(r*40))/24e3;let a=+(e>=1);return e%=1,(t(a)+n(a)*.4)*Math.sin(Math.PI*i)**.8})}),e.voice(`spore-sift`,.17,()=>{let[e,t]=[O(7200),O(2600)],n=Array.from({length:16},(e,t)=>({at:.08+t*.075+.02*Math.sin(t*5),hz:2100*[1,1.125,1.25,1.5,1.667][t*3%5]*(t%3?1:2),k:.1+.08*Math.sin(t*2.3)}));return v(1.5,(r,i)=>{let a=y(),o=(e(a)-t(a))*(.35+.25*Math.sin(r*23)*Math.sin(r*7))*Math.sin(Math.PI*i)**.8;return n.reduce((e,t)=>r>t.at&&r<t.at+.5?e+Math.sin(P*t.hz*(r-t.at))*k(r-t.at,.004,.11)*t.k:e,o)})}),e.voice(`spore-yawn`,.24,()=>{let e=e=>e<.18?620+900*e:780-620*(e-.18),[t,n,r,i,a]=[w(e),w(t=>2*e(t)),C(900,220),C(1700,400),O(3400)];return v(.72,(e,o)=>{let s=t(e)+.34*n(e),c=a(y())*.8,l=o<.24?.35*Math.sin(o/.24*Math.PI):Math.sin((o-.24)/.76*Math.PI)**.7;return(s*.5+r(s)*1.4+i(s)*.6+c)*l*(.9+.1*Math.sin(e*38))})}),e.voice(`spore-snore`,.2,()=>{let e=0,[t,n,r,i,a]=[ue(340,90),ue(820,180),ue(1650,420),O(2600),w(e=>1250+500*Math.max(0,e-.24))];return v(.5,o=>{e+=(46+10*Math.sin(o*9))/24e3;let s=+(e>=1);return e%=1,(t(s)*36+n(s)*12+r(s)*2.4)*(o<.22?Math.sin(o/.22*Math.PI):0)+(o>.25?(a(o)*.22+i(y())*.3)*Math.sin((o-.25)/.25*Math.PI):0)})}),e.voice(`spore-film`,.35,()=>{let[e,t]=[w(e=>1500-900*Math.min(1,e/.02)),O(6e3)];return v(.09,n=>e(n)*k(n,6e-4,.012)+t(y())*k(n,3e-4,.004)*1.4+(A(.02)?.2:0)*k(n-.02,.002,.02))});let n=new ut(e,t),r=new on(e),a=new cn(e),{path:o}=r,s=null,c=null,l=0,d=-9,[f,p,m]=[new i,new i,new i],h=new ai,j=new i,N=t=>Math.max(t.h,t.w/e.camera.aspect);function ee(t,n,r,i){let a=N(n);if(I.set(r.x*a,r.y*a,-(n.near??.2)),i){let[e,t,r]=[Math.sin(n.az),Math.cos(n.az),-Math.sin(n.el)*I.y];I.set(n.x+t*I.x+e*r,n.y+Math.cos(n.el)*I.y,n.z-e*I.x+t*r)}else I.applyMatrix4(e.camera.matrixWorld);e.ink.write({id:t.id,level:t.level,x:I.x,y:I.y,z:I.z,size:r.size*a,tint:ln,done:g((t.t-et-.03)/.44),gone:X(t.t,se-.02,se+.2)})}function b(t){e.sound(`spore-film`,t);let{x:n,y:r,z:i}=a.at;for(let t=0;t<Math.round(22*Math.max(.5,e.rich));t++){let[o,s]=[Math.random()*P,Math.acos(Math.random()*2-1)-Math.PI/2],[c,l,u]=[Math.sin(o)*Math.cos(s),Math.sin(s),Math.cos(o)*Math.cos(s)],d=a.mesh.matrixWorld.getMaxScaleOnAxis(),f=.1+.32*Math.random();e.motes.add({kind:t%2?`chip`:`spark`,x:n+c*d,y:r+l*d,z:i+u*d,vx:c*f,vy:l*f+.12,vz:u*f,life:.22+.2*Math.random(),size:t%2?4e-4+5e-4*Math.random():5e-4,color:er,power:t%2?.8:.9,opacity:t%2?.8:0,fall:3.4,drag:2.2,spin:6})}}let x=(e,t,n,r)=>{let i=(e-t)/n;if(i<=0)return 0;let a=i%1;return r*(.55+.45*Math.min(1,i/1.6))*u(i<1?0:.42,1,a<.62?_(0,.62,a):1-_(.62,1,a)*(i<1?.55:1))};return{linger:1.7,play(t){let{me:i,you:l,t:d,dir:C,view:O,level:k}=t,[A,ue]=[t.out===`dodge`,t.out===`block`],v=A&&d>t.land[0]+.11&&d<Z,w=de([0,1],[nr,.24],[rr,1])(t),[y,F]=[Math.sin(C),Math.cos(C)],[z,B]=t.from[t.i],[it,V]=t.from[t.j],H=ct[k-1],U=(e,t)=>Math.sin(t-e.yaw)>0?1:-1,[at,ot]=[t.to[t.j][0]-t.to[t.i][0],t.to[t.j][1]-t.to[t.i][1]],st=Math.atan2(at,ot),W=st+O*(A?t.tall?u(2.62,2.8,_(Q,Q+.3,d)):1.2:t.tall?.42:.9);for(let[e,r]of T.entries()){let i=q+e*.055;n.grown[e]=e<ct[t.level-1]?.42*oe(t.t,i,i+.16)+.58*X(t.t,i+.06,i+.34):0,n.open[e]=X(t.t,i+.14,i+.62)*(.72+.28*r.size)+.02*Math.sin(t.t*5+e)}let lt=ce(t,e,{tint:ln,ownOmen:!0,glow:.0046,dark:.86,el:.1}),ut=C+O*2.35+Math.PI-O*.55,dt=C+O*2.35+Math.PI,K=[Math.sin(dt)*.36-y*.42,Math.cos(dt)*.36-F*.42],en=Math.atan2(K[0],K[1]);if(d<.5){let r=X(d,q+.02,q+.16)*(1-X(d,et-.12,et));i.pose=d<.36?E.stand:S.ready,i.gaze.lerpVectors(I.set(z+y*.3,.05,B+F*.3),e.camera.position,r),i.yaw+=.5*O*r,i.lift=.005*G(d,q,q+.12),i.anim.signal.sniff=r,e.moonlight(.9,ut),e.dim(.8);let{root:a}=n,o=i.anim.headWorld,s=i.size,c=t.tall?.58:.4;e.film(`back`,{x:u(a.x,o.x,c),y:a.y+(t.tall?.004:.003)*s,z:u(a.z,o.z,c),az:C+O*u(2.05,1.95,X(d,0,et)),el:.1,w:(t.tall?.106:.2)*s,h:(t.tall?.088:.112)*s,near:.22,ease:7,deep:.045,focus:n.top})}else if(d<1.1){i.pose=S.ready,i.gaze.copy(e.camera.position);let n=.5-.12*J(d,et+.1,et+.2,se-.1,se);i.wink=[n,n],e.moonlight(.9,tt(e,i.shown.yaw)+Math.PI-.5);let r=tt(e,i.shown.yaw),{word:a,...o}=le(t,i,r,{tall:ae.tall(t.id),el:.1}),s=t.tall?{take:o,word:a}:nt(i,{...o,word:a},1.5),l=t.tall?0:.014*i.size;s.take.y+=l;let[u,f]=[(i.actor.model.rest.head.z+.0155)*i.size,.0238*i.size*Math.sign(Math.sin(r-i.yaw))],p=i.anim.headWorld,[m,h]=[z+y*u+F*f-p.x,B+F*u-y*f-p.z],{take:g}=s;g.x+=m,g.z+=h,e.film(`reveal`,g);let _=N(g);c={x:((s.word.x+m-g.x)*Math.cos(r)-(s.word.z+h-g.z)*Math.sin(r))/_,y:(s.word.y+l-g.y)/_,size:s.word.size/_},ee(t,g,c,!0)}t.once(`pop`,d>q,()=>{e.sound(`spore-pop`,1),n.push(.1,-.1);let{x:t,y:r,z:i}=n.root;for(let n=0;n<12;n++)e.motes.add({kind:`fluff`,x:t,y:r,z:i,vx:(Math.random()-.5)*.3,vy:.2+.3*Math.random(),vz:(Math.random()-.5)*.3,life:.7+.5*Math.random(),size:.004+.003*Math.random(),color:tr[n%3],power:.8,opacity:1,fall:.7,drag:3,spin:5});e.motes.add({kind:`soft`,x:t,y:r+.004,z:i,vy:.05,life:.6,size:.014,grow:2.2,color:ln,power:.16,opacity:.1})});for(let n=1;n<H;n++)t.once(`pop${n}`,d>q+n*.055,()=>e.sound(`spore-pop`,.5));t.once(`open`,d>q+.16,()=>e.sound(`spore-open`,1)),d>=1.1&&(i.x=z,i.z=B,i.pose=d<Y+.1?ni:d<D?E.stand:ri[O>0?0:1],i.tempo=3,i.gaze.copy(l.anim.headWorld),i.anim.signal.happy=.4),t.once(`shake`,d>M,()=>{i.anim.play(`shake`,.42,1.5),e.sound(`spore-sift`,1);for(let t=0;t<6;t++)e.motes.add({kind:`soft`,x:n.top.x,y:n.top.y-.006,z:n.top.z,vx:(Math.random()-.5)*.1,vy:.02,vz:(Math.random()-.5)*.1,life:.9,size:.006,grow:3,color:ln,power:.14,opacity:.03,drag:2})}),d>M&&d<M+.36&&n.push(.05*Math.sin((d-M)*P*11),.012*Math.sin(d*60)),re(l,f),p.copy(l.anim.headWorld);let tn=(w-M-.04)*1.32;d>M&&function(e,t,n,r,i,a){let[o,s]=[Math.sin(t.dir),Math.cos(t.dir)],[c,l]=[Math.sin(a.az),Math.cos(a.az)],d=t.you.size,f=(e,n)=>{let c=t.dir+Math.PI-t.view*u(.2,a.turns*P+.1,e),l=u(.062,.044,e)*d,f=Math.cos(c-a.az);n.set(r.x+Math.sin(c)*l,Math.max(.012,r.y+(.004-(f>0?.037:.034)*f)*d),r.z+Math.cos(c)*l);let p=g((e*a.turns-a.turns+.3)/.3);return p>0?n.lerp(rt.copy(i).add(R.set(-o*.012,-.004,-s*.012)),p*p*(3-2*p)*.94):n};f(0,L),e[1].copy(n).setY(n.y-.005),e[2].set(n.x+c*.016,n.y-.012,n.z+l*.016);let p=I.set(n.x+c*.026-o*.006,n.y+.006,n.z+l*.026-s*.006);for(let t=0;t<8;t++){let n=t/8,i=1-n,[c,l,u,d]=[i*i*i,3*i*i*n,3*i*n*n,n*n*n],f=.006*Math.sin(a.t*1.7+t*1.3)*Math.sin(Math.PI*n);e[3+t].set(c*p.x+l*(p.x-o*.012)+u*(r.x-o*.1)+d*L.x+s*f,c*p.y+l*(p.y+a.apex)+u*(r.y+a.apex)+d*L.y+f,c*p.z+l*(p.z-s*.012)+u*(r.z-s*.1)+d*L.z-o*f)}for(let t=0;t<20;t++)f((t+1)/20,e[11+t]);e[31].copy(i),e[32].copy(i).add(I.copy(r).sub(i).multiplyScalar(.4)),e[0].copy(e[1]).multiplyScalar(2).sub(e[2])}(o,t,n.top,p,f,{apex:t.tall?.15:.07,turns:ar[k-1],t:w,az:C+O*2.35}),sn(o,Math.min(tn,1),m),!s&&d>=Y+.05&&(sn(o,.27,L),s={x:L.x-K[0]*L.y,z:L.z-K[1]*L.y});let nn=X(d,M,nr)*(v?.12:d<Z?1:.26),{flow:rn,beamAt:an,beamWay:on,shaft:cn,blow:er}=r;if(rn.set(tn,w*2.2,sr[k-1]*(e.low?.7:1),(d>M?.9+.1*k:0)*(1-.85*X(d,D,Z))*(d<Z)),s&&(I.set(K[0],1,K[1]).normalize(),an.set(s.x,0,s.z,.036),on.set(I.x,I.y,I.z,nn)),cn.set(s?(e.low?.2:.27)*nn:0,s?2.4*nn:0,d<Y?0:u(.09,.012,X(d,rr,D)),0),A&&d>t.land[0]&&er.set(-y*(t.gap+.05),.044,-F*(t.gap+.05),d-t.land[0]),r.show(),d>=1.1&&d<Z&&(l.x=it,l.z=V,A?function(t){let n=t.you,r=t.land[0],o=X(d,nr+.05,r-.02)*(1-X(d,r,r+.03)),s=d>r+.2;if(n.pose=d<r?S.rear:s?S.ready:E.brace,n.tempo=d<r?2:5,n.gaze.copy(s?i.anim.headWorld:m),n.gazeWeight=1-o,n.wink=d<r+.16?[+(o>.1||d>r),+(o>.1||d>r)]:[0,0],n.anim.nuzzle.x=-.55*o+.5*J(d,r,r+.04,r+.1,r+.3),n.anim.signal.sniff=o,n.anim.talk=.6*o+J(d,r,r+.02,r+.08,r+.2),n.pitch=.2*J(d,r,r+.04,r+.1,r+.32),t.once(`sneeze`,d>r,()=>{e.sound(`sneeze`,1),e.sound(`gust`,.7),e.shake(.5),e.kick(60,it-y*.04,V-F*.04,C+Math.PI,.6,.3,.6)}),d>r-.04){i.pose=S.plop,i.yaw=C+O*.3,i.tempo=7,i.gaze.set(z+y*.2,.075,B+F*.2);let n=Math.max(J(d,r+.08,r+.12,r+.17,r+.22),.8*X(d,r+.28,Z));i.wink=[n,n],i.anim.signal.sleepy=n,i.anim.signal.sniff=1,i.blown=J(d,r+.06,r+.12,r+.2,r+.42),i.anim.nuzzle.x=-.2*J(d,r+.06,r+.12,r+.16,r+.3),t.once(`mine`,d>r+.17,()=>{i.anim.play(`yawn`,.46,1.3),e.sound(`spore-yawn`,1)})}a.blow(i,U(i,C+O*2.4),0,d)}(t):ue?function(t){let n=t.you,r=d>t.land[0]+.08,o=X(d,t.land[0]+.2,Z);n.pose=S.rear,n.tempo=2.6,n.gaze.copy(d<ir?m:i.anim.headWorld);let s=X(d,Y,nr)*(r?1-X(d,t.land[0]+.08,t.land[0]+.2):1);n.anim.signal.cheeks=r?0:X(d,Y,nr);let[,c,l]=ie(n,f,`R`);n.hands(s,[.62,c-.25,l+.35,!0]),n.anim.signal.shiver=s*X(d,nr,t.land[0])*.9,n.puff=.3*s,n.wink=r?[o*.95,o*.6]:[0,0],n.anim.talk=.9*J(d,t.land[0]+.06,t.land[0]+.1,t.land[0]+.2,t.land[0]+.34),t.once(`gasp`,r,()=>e.sound(`gasp`,1)),n.roll=.07*Math.sin((d-t.land[0])*8)*o*O,a.blow(n,U(n,C+O*2.4),0,d)}(t):function(t){let n=t.you,r=Math.max(.5*X(d,nr,ir),X(d,ir+.2,D));n.pose=d<ir?S.rear:d<D?S.plop:dr,n.tempo=1.7,n.gaze.copy(m),n.gazeWeight=1-X(d,ir,D),n.anim.signal.sniff=1-r,n.anim.signal.sleepy=r,n.wink=[r,r],t.once(`yawn`,d>ir,()=>{n.anim.play(`yawn`,.62,1.25),e.sound(`spore-yawn`,1)}),n.anim.nuzzle.x=.5*X(d,D-.1,D+.1),n.roll=.09*Math.sin((d-ir)*6)*X(d,ir,D)*O;let i=U(n,C+O*2.4);a.blow(n,i,x(d,D+.02,.5,or[t.level-1]),d),t.once(`snore`,d>D,()=>e.sound(`spore-snore`,.9))}(t)),d>=Z&&(A?function(t,r){let o=t.you,s=cr(d);te(t,`me`,1),te(t,`you`,1);let c=U(i,r);if(i.yaw=st+O*(t.tall?1.4:.42),i.tempo=4,o.yaw=st+Math.PI-O*(t.tall?-.3:.3),o.tempo=3,o.gaze.copy(a.at),s){let t=d-Q,n=X(d,Q+.1,$+.1);i.pose=ei,o.pose=E.frozen;let r=1-ne(d,Q,Q+.24);o.x=u(o.x,h.x,r),o.z=u(o.z,h.y,r),i.puff=.8*(1-n),i.lift=.014*G(d,Q,Q+.13),o.lift=.02*G(d,Q,Q+.15),o.puff=.5*(1-n),i.wink=[0,0],i.anim.nuzzle.y=.5*Math.sin(t*40)*(1-n),i.gaze.lerpVectors(o.anim.headWorld,e.camera.position,X(d,$+.08,$+.16)),o.gaze.copy(i.anim.headWorld),a.blow(i,c,0,d)}else{let e=(d-Z)*7;i.pose=dr,i.wink=[1,1],i.anim.signal.sleepy=1,i.anim.nuzzle.x=.02+.08*Math.sin(e),i.gazeWeight=0,a.blow(i,c,or[t.level-1]*u(.7,1.15,X(d,Z,Q-.06)),d,.02);let n=u(t.tall?.3:.6,1,ne(d,Z,Q-.05)),r=or[t.level-1]*i.size-.001,[s,,l]=lr(i,a.at),[p,,m]=lr(o,f);o.x=h.x=u(o.x,s-(p-o.x)-Math.sin(o.yaw)*r,n),o.z=h.y=u(o.z,l-(m-o.z)-Math.cos(o.yaw)*r,n),o.pose=S.ready,o.anim.signal.sniff=1,o.anim.nuzzle.x=-.12}t.once(`burst`,s,()=>{a.blow(i,c,or[t.level-1]*1.15,d),b(1),n.push(.12,.06);for(let e of[i,o])e.anim.play(`startle`,.3,1.3);e.sound(`squeak`,.9),e.sound(`chatter`,.5)})}:function(t,r){te(t,`me`,1),te(t,`you`,1);let[o,s]=[l,i],c=or[t.level-1]*(ue?.62:1),f=cr(d);o.yaw=r+O*.35,o.tempo=4;let p=U(o,r);if(!f)o.pose=dr,o.wink=[1,1],o.anim.signal.sleepy=1,o.anim.nuzzle.x=.06+.1*Math.sin((d-Z)*7),o.roll=.05*Math.sin((d-Z)*7)*O,o.gazeWeight=0,a.blow(o,p,c*u(.62,1.15,X(d,Z,Q-.02))*(1-.35*J(d,Z+.08,Z+.18,Z+.2,Z+.3)),d,.02+.03*X(d,Q-.12,Q));else if(d<$){let t=d-Q;o.pose=ei,o.puff=.7*(1-X(d,Q+.06,$)),o.lift=.013*G(d,Q,Q+.12),o.wink=[0,0],o.anim.nuzzle.y=.5*Math.sin(t*42),o.gaze.copy(e.camera.position).setY(.07),a.blow(o,p,0,d)}else{let e=ne(d,$,$+.2);o.pose=ti,o.wink=[1,1],o.anim.signal.sleepy=1,o.gazeWeight=0,o.roll=O*2.3*e,o.lift=.006*G(d,$,$+.14),o.legs(e,[.9,.7,.6],[.9,.4,.9]),a.blow(o,p,c*.9*X(d,$+.12,t.seconds-.02),d)}t.once(`burst`,f,()=>{a.blow(o,p,c*1.15,d),b(1),o.anim.play(`startle`,.3,1.2),e.sound(`squeak`,.8)}),t.once(`flop`,d>$+.08,()=>{e.sound(`plop`,.8),e.sound(`spore-snore`,1),e.kick(40,o.shown.x,o.shown.z,0,.3,.3),e.dent(o.shown.x,o.shown.z,.026,.5,o.yaw,.7)});let m=t.still?1:g((d-Z+.06)/($-Z));if(s.yaw=r+O-O*P*1.2*(1-m*(2-m)),s.tempo=3.4,d<$-.12&&!t.still)s.pose=ri[O>0?0:1];else{let t=U(s,r),i=.5+.5*Math.sin((d-$)*26),a=[3.2,2.9+.9*i,-.5-.8*i,!0],o=[1.3,-2.6,1.6,!0];s.pose=ii,s.hands(1,t>0?a:o,t>0?o:a),s.gaze.lerpVectors(n.top,e.camera.position,X(d,$+.16,$+.24)),s.gazeWeight=1,s.anim.nuzzle.z=-.16*t}t.once(`try`,d>Z+.1,()=>e.sound(`squeak`,.5)),t.once(`try2`,d>$+.06,()=>e.sound(`squeak`,.6))})(t,W),d>=1.1){if(e.dim(d<Y?.8:d<Z?1:.85),e.moonlight(d<Y?.95:d<Z?.55:.7,d<Y?ut:v?C+O*.62+Math.PI+O*.6:en),d>=Y&&d<Z&&e.alone(.55),d<Y)e.lamp(n.top.x+Math.sin(ut)*.05,n.top.y+.01,n.top.z+Math.cos(ut)*.05,un,.006);else if(v){let t=i.anim.headWorld;e.lamp(t.x+Math.sin(C+O*1.1)*.08,t.y+.035,t.z+Math.cos(C+O*1.1)*.08,un,.0062)}else if(d<Z){let[t,n]=[l.anim.headWorld,A?0:X(d,rr,D)];sn(o,.3,I).lerp(L.set(t.x+Math.sin(C+O*2.75)*.075,t.y+.02,t.z+Math.cos(C+O*2.75)*.075),n),e.lamp(I.x,I.y,I.z,un,u(.013,.0068,n))}else{let t=(A?i:l).anim.headWorld,n=cr(d)?.05:.015;e.lamp(t.x+Math.sin(W-O*.28)*.1,t.y+n,t.z+Math.cos(W-O*.28)*.1,dn,.013)}}if(lt>=1){if(d<Y){let{x:r,y:a,z:o}=n.top,s=i.size,l=C+O*2.3,u=t.tall||!c?0:.018*s*Math.sign(c.x),f={x:r+Math.cos(l)*u,y:a-.004*s,z:o-Math.sin(l)*u,az:l,el:-.3,w:(t.tall?.052:.1)*s,h:.052*s,near:.17,ease:10,deep:.024,focus:n.top};e.film(`gills`,f),c&&ee(t,f,t.tall?{...c,y:.24}:c,d<se+.02)}else if(v){let n=i.anim.headWorld,r=i.size;e.film(`caught`,{x:n.x,y:n.y+(t.tall?.012:.006)*r,z:n.z,az:C+O*.62,el:.03,w:(t.tall?.088:.17)*r,h:(t.tall?.12:.092)*r,near:.22,ease:7,deep:.05,focus:n})}else if(d<Z){let r=A?0:X(d,rr,D+.1);j.set((z+it)/2,.06,(B+V)/2);let i=l.anim.headWorld,a=[l,[n.top.x,n.top.y-.012,n.top.z,.024],[z,.03,B,.03],[i.x,i.y,i.z,.036]];sn(o,.2,L),r<.02?e.frame(`river`,[...a,[L.x,L.y+.012,L.z,.012]],{az:C+O*(t.tall?2.35:1.95),el:.08,pad:.02,ease:6,deep:.16,focus:j}):e.film(`river`,{x:i.x-y*.004,y:i.y+.002,z:i.z-F*.004,az:C+O*(t.tall?2.5:2.4),el:.07,w:(t.tall?.125:.26)*l.size,h:(t.tall?.15:.125)*l.size,ease:7,deep:.05,focus:i})}else{let r=i.anim.headWorld;j.set((t.to[0][0]+t.to[1][0])/2,.05,(t.to[0][1]+t.to[1][1])/2);let[a,o]=[t.to[t.i][0],t.to[t.i][1]];if(A&&t.tall)e.frame(`home`,[...ur(i),...ur(l),lr(i,n.top,.013)],{az:W,el:.2,pad:-.04,ease:9,deep:.2,focus:r});else if(A){let t=u(.36,.6,X(d,Q-.05,Q+.07)),n=u(.066,.062,X(d,Q,Q+.2))+.034*G(d,Q-.03,Q+.13);e.film(`home`,{x:a+at*t,y:n,z:o+ot*t,az:W,el:.075,w:.28,h:.125,near:.36,ease:14,deep:.09,focus:r})}else e.frame(`home`,[[t.to[t.j][0],.032,t.to[t.j][1],.044*l.size],[t.to[t.j][0],(t.tall?.086:.106)*l.size,t.to[t.j][1],.013],[t.to[t.j][0]+Math.sin(W)*.062*l.size,.012,t.to[t.j][1]+Math.cos(W)*.062*l.size,.02],[a,.045,o,.05*i.size],[a,.1*i.size,o,.02]],{az:W,el:t.tall?.26:.14,pad:.02,ease:6,deep:.15,focus:j})}}n.wear(i,H,t.dt)},after(t,i,o){let s=g(i-l,0,.05);l=i;let c=Math.min(o,9);for(let e of T.keys())e<ct[t.level-1]&&(n.grown[e]=Math.min(n.grown[e],g(c/.3)));t.once(`gone`,c<.3,()=>e.sound(`spore-pop`,.5)),n.wear(t.me,ct[t.level-1],s),r.shaft.multiplyScalar(Math.exp(-5*s)),r.flow.w=0,r.show();let u=t.you;if(t.out===`dodge`)return a.still(),o>.02;let f=Math.hypot(u.shown.vx,u.shown.vz)>.24||u.shown.lift>.012;f&&i-d>.3&&a.mesh.visible&&b(.7),f&&(d=i);let p=i-d,m=o<.16;m||(u.wink=[1,1],u.anim.signal.sleepy=1,f||(u.anim.nuzzle.x+=.16+.1*Math.sin(i*5))),t.once(`wake`,m,()=>{a.mesh.visible&&b(.9),u.anim.play(`startle`,.3,1)});let h=Math.sin(e.lens.angle-u.yaw)>0?1:-1;a.blow(u,h,m||p<.35?0:x(p,.35,1.1,or[t.level-1]*(t.out===`block`?.55:.85)),i);for(let n=0;n<6;n++)t.once(`snore${n}`,i>.5+n*1.1&&!m&&p>.5,()=>e.sound(`spore-snore`,.7));return o>.02},rest(){n.still(),r.still(),a.still(),s=c=null,l=0,d=-9}}}export{n as default};