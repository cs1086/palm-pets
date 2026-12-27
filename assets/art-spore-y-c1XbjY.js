import{Bc as l,Fi as g,Hi as ai,Ir as r,Kn as i,Lc as a,Lo as o,Nc as s,Pc as c,Si as e,Tr as u,Xr as d,Yr as f,Zr as p,ai as m,ea as h,ii as t,li as D,na as v,ta as y,vr as ee,yr as te,zc as ne}from"./index-D2bmMl1S.js";import{y as b}from"./duel-DvS2S-wC.js";import{B,C as S,E as C,G,J,K as re,L as ie,R as ae,T as oe,X,Z as se,_,a as ce,c as le,d as ue,f as de,g as O,h as et,l as tt,o as nt,p as k,q as rt,v as A,w,y as M}from"./arts-DKizJyQT.js";var N=Math.PI*2,P=new y(0,1,0),[F,I,L,R,it]=[0,1,2,3,4].map(()=>new y),z=[new v,new v],at=new t,[x,V]=[new e,new e],H=.028,ot=34,st=[e=>{let t=e*2.5;return[.0058*Math.sin(t),.0014-.0074*(1-Math.cos(t))*(t<1.57?1:.86+.14*Math.exp(-(t-1.57)*6))]},e=>{let t=e*1.7;return[.0098*Math.sin(t)**.94,.0014-.0101*(1-Math.cos(t))]},e=>{let t=e*1.22;return[.0152*Math.sin(t),.0014-.0131*(1-Math.cos(t))-.0012*(1-Math.exp(-((e/.2)**2)))]}];function ct(e,t){let[n,r]=[e(Math.max(0,t-.01)),e(Math.min(1,t+.01))],[i,a]=[r[0]-n[0],r[1]-n[1]],o=Math.hypot(i,a)||1;return[-a/o,i/o]}var U=e=>a(.0014,16e-5,e**.6),W=[{x:0,z:0,size:1.08,lean:[.1,-.12],turn:.4},{x:-.0105,z:.0045,size:.72,lean:[-.5,.12],turn:2.1},{x:.0102,z:.0052,size:.6,lean:[.52,.2],turn:4},{x:.0035,z:-.0112,size:.8,lean:[.26,-.5],turn:5.2},{x:-.0068,z:-.0088,size:.5,lean:[-.4,-.52],turn:1.2}],lt=[1,3,5],ut=`
attribute vec3 aBell, aEgg, aEggN; attribute vec4 aKind;
attribute vec4 aState; // 傘張開幾成、頂端往旁邊彎多少（公尺）、長高幾成
varying vec4 vCap; varying vec3 vFlesh;
vec3 capN;
vec3 capAt(){
  float o = aState.x, e = 1. - o, high = ${H}*aState.w;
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
`,dt=class{mesh;top=new y;root=new y;grown=W.map(()=>0);open=W.map(()=>0);sag=0;state;swing=W.map(()=>[0,0,0,0]);seat=new y;was=new y;speed=new y;host=null;constructor(e,t){let{asset:n,rest:o}=t.actor.model,s=n.fur.getAttribute(`position`),u=a(o.spine.z,o.chest.z,.42);this.seat.set(0,0,u);for(let e=0;e<s.count;e++)Math.abs(s.getX(e))<.004&&Math.abs(s.getZ(e)-u)<.006&&(this.seat.y=Math.max(this.seat.y,s.getY(e)));let d=e.keep(function(e){let[t,n,r,i,o,s,u]=[[],[],[],[],[],[],[]],[d,f,p]=e?[24,7,2]:[68,15,5],m=(e,c,l,u,d,f=0,p=!1)=>{let[m,h]=[1+(.035*Math.sin(3*l+1)+.022*Math.sin(7*l+2.2))*c**3,(7e-4*Math.sin(2*l+.6)+3e-4*Math.sin(5*l))*c**3],[g,D]=[Math.cos(l),Math.sin(l)];for(let[e,i]of[r,n,t].entries()){let[t,n]=u(st[e]),r=e/2;i.push(g*t*a(1,m,r),n+h*r,D*t*a(1,m,r))}for(let[e,t]of[[0,o],[2,i]]){let[n,r]=d(st[e]);p?t.push(-D,0,g):t.push(g*n,r,D*n)}s.push(e,c,l,f)},h=(e,t,n,r=!1)=>{for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=e+i*(t+1)+n,o=a+t+1;u.push(...r?[a,o,a+1,a+1,o,o+1]:[a,a+1,o,a+1,o+1,o])}},[g,D]=e?[6,5]:[12,11];for(let e=0;e<=D;e++)for(let c=0;c<=g;c++){let[u,d]=[e/D,c/g*N],f=(a(.0021,.0014,l(0,.35,u))+6e-4*Math.exp(-((u/.08)**2)))*(1+.05*Math.sin(d*3+u*5));for(let e of[r,n,t])e.push(Math.cos(d)*f,0,Math.sin(d)*f);for(let e of[o,i])e.push(Math.cos(d),0,Math.sin(d));s.push(0,u,d,0)}h(0,g,D,!0);let v=t.length/3;for(let e=0;e<=f;e++)for(let t=0;t<=d;t++)m(1,e/f,t/d*N,t=>t(e/f),t=>ct(t,e/f));h(v,d,f);let y=(e,t,n=0)=>{let[r,i]=e(t),[a,o]=ct(e,t),s=U(t)+n;return[Math.max(8e-4,r-a*s),i-o*s]};v=t.length/3;for(let e=0;e<=p;e++)for(let t=0;t<=d;t++){let n=1-e/p*.94;m(2,n,t/d*N,e=>y(e,n),e=>ct(e,n).map(e=>-e))}h(v,d,p);let[ne,b]=e?[18,3]:[68,6],B=[7e-4,.0017,.0027];for(let e=0;e<ne;e++){let n=(e+.5)/ne*N,r=e%2?.6:.14;v=t.length/3;for(let t=0;t<=b;t++)for(let i of[0,1]){let o=t/b,s=a(r,.985,o),l=Math.sin(Math.PI*c(.06+o*.94))**.6*(e%2?.6:1);m(3,s,n,e=>y(e,s,i*l*B[st.indexOf(e)]),()=>[0,0],i,!0)}h(v,1,b)}let S=new te;for(let[e,a,c]of[[`position`,t,3],[`aBell`,n,3],[`aEgg`,r,3],[`normal`,i,3],[`aEggN`,o,3],[`aKind`,s,4]])S.setAttribute(e,new ee(new Float32Array(a),c));return S.setIndex(u),S}(e.low));this.state=new f(new Float32Array(W.length*4),4),this.state.setUsage(r),d.setAttribute(`aState`,this.state);let m=e.keep(new D({side:2,roughness:.4,envMapIntensity:.8}));m.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${ut}`).replace(`#include <beginnormal_vertex>`,`vec3 transformed = capAt(); vec3 objectNormal = capN;`).replace(`#include <begin_vertex>`,`vCap = aKind; vFlesh = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          ${i}
          varying vec4 vCap; varying vec3 vFlesh; vec3 capThrough; float capHeight;`).replace(`#include <color_fragment>`,`
          float s = vCap.y, pleat = .5 + .5*cos(vCap.z*${ot}.);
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
          #include <opaque_fragment>`)},m.customProgramCacheKey=()=>`duel-mushroom`,this.mesh=e.add(new p(d,m,W.length)),this.mesh.frustumCulled=!1;for(let[e,t]of W.entries())x.setFromUnitVectors(P,F.set(Math.sin(t.lean[0]),1,Math.sin(t.lean[1])).normalize()).multiply(V.setFromAxisAngle(P,t.turn)),this.mesh.setMatrixAt(e,at.compose(I.set(t.x,-.0035,t.z),x,F.setScalar(t.size)));this.mesh.onBeforeRender=()=>this.follow()}follow(){let{host:e,mesh:t}=this;if(!e)return;let{anim:n,model:r}=e.actor,{rig:i}=n;i.follow(`spine`,this.seat,F),i.follow(`chest`,this.seat,I),this.root.copy(F).lerp(I,.42),r.group.localToWorld(this.root),r.group.getWorldQuaternion(V),x.copy(i.rot.spine).slerp(i.rot.chest,.42).premultiply(V),L.copy(P).applyQuaternion(x),R.copy(L).lerp(P,.45).normalize(),x.premultiply(V.setFromUnitVectors(L,R)),t.matrixWorld.compose(this.root,x,F.setScalar(e.size));let[a,,o,s]=[this.state.getY(0),0,this.state.getZ(0),this.state.getW(0)];t.getMatrixAt(0,at),this.top.set(a,H*s,o).applyMatrix4(at).applyMatrix4(t.matrixWorld)}push(e,t){for(let[n,r]of this.swing.entries()){let i=1+.4*Math.sin(n*7);r[2]+=e*i,r[3]+=t*i}}wear(e,t,n){this.host=e,this.mesh.count=t,this.mesh.visible=this.grown[0]>.01,this.was.copy(this.root),this.follow();let r=c(n,.001,.034);L.copy(this.root).sub(this.was).divideScalar(r),(L.length()>1.6||n<=0)&&L.copy(this.speed),R.copy(L).sub(this.speed),this.speed.copy(L),V.setFromRotationMatrix(at.extractRotation(this.mesh.matrixWorld)).invert(),R.applyQuaternion(V),this.push(c(-R.x*.16,-.16,.16),c(-R.z*.16,-.16,.16));for(let[e,t]of this.swing.entries()){let n=640/W[e].size;for(let e=0;e<3;e++)for(let e of[0,1])t[e+2]+=(-n*t[e]-9*t[e+2])*(r/3),t[e]=c(t[e]+t[e+2]*(r/3),-.011,.011);let{lean:i}=W[e],a=this.grown[e];this.state.setXYZW(e,this.open[e],(t[0]-i[0]*.0052)*a,(t[1]-i[1]*.0052+.012*this.sag)*a,a)}this.state.needsUpdate=!0}still(){this.host=null,this.mesh.visible=!1,this.sag=0,this.grown.fill(0),this.open.fill(0);for(let e of this.swing)e.fill(0);this.speed.set(0,0,0)}},en=.92,j=`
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
`,tn={transparent:!0,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201},nn=`
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5453); }
float cloud(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
`,rn=`
vec3 shaftAt(vec2 q){
  vec3 foot = uBeamAt.xyz - uBeamWay.xyz*(uBeamAt.y/max(uBeamWay.y, .1)), p = foot + uBeamWay.xyz*(q.y*.86 - .03);
  return p + normalize(cross(uBeamWay.xyz, cameraPosition - p))*q.x*uBeamAt.w*2.1;
}
`,an=`
${nn}
uniform vec4 uShaft, uFlow;
float rays(vec3 q){
  float x = q.x, t = uFlow.y;
  float ray = cloud(vec2(x*3.4 + 3., q.y*.5 - t*.03))*.62 + cloud(vec2(x*9. + 8., q.y*.8 + t*.05))*.38;
  float dust = .8 + .4*cloud(vec2(x*5. + t*.12, q.y*9. + t*.2));
  return exp(-x*x*4.4)*(1. - x*x)*smoothstep(.16, .8, ray)*dust*smoothstep(1., .55, q.y)*smoothstep(-.002, .05, q.z);
}
`,on=5,sn=class{path=Array.from({length:33},()=>new y(0,-9,0));flow=new v(-1,0,.016,0);beamAt=new v(0,-9,0,.03);beamWay=new v(0,1,0,0);blow=new v(0,0,0,0);shaft=new v(0,0,0,0);parts;pixel={value:.001};kit;constructor(e){this.kit=e;let t={uPath:{value:this.path},uFlow:{value:this.flow},uBeamAt:{value:this.beamAt},uBeamWay:{value:this.beamWay},uBlow:{value:this.blow},uShaft:{value:this.shaft},uFocus:e.motes.focus,uPixel:this.pixel},n=ne(71),r=e.rich<1,i=e.low?2400:r?3200:8200,a=r?6:9,o=new d;o.setAttribute(`position`,new ee(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]);let[s,c]=[new Float32Array(i*4),new Float32Array(i*4)],l=()=>(n.next()+n.next()+n.next()-1.5)/1.5;for(let t=0;t<i;t++){s.set([en*n.next()**1.15,t%a,n.next(),n.next()],t*4);let r=e.low&&t%on===1?.0012:n.chance(.16)?.0085:.0021;c.set([l()*r,l()*r,l()*r,n.next()],t*4)}o.setAttribute(`aSpore`,new f(s,4)),o.setAttribute(`aStray`,new f(c,4)),o.instanceCount=i,e.keep(o);let u=n=>e.keep(new g({...tn,depthWrite:n===1,side:2,defines:e.low?{WHOLE:``}:{},uniforms:{...t,uPart:{value:n}},vertexShader:`
        ${j}
        attribute vec4 aSpore, aStray; uniform vec4 uShaft; uniform float uFocus, uPixel, uPart; varying vec2 vUv; varying vec3 vLit;
        #ifdef WHOLE
          varying vec3 vAt;
          ${rn}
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
            // 沒有另外畫煙：每 ${on} 顆拿一顆放大變淡，合起來就是河面上那層光
            bool haze = gl_InstanceID % ${on} == 1;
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
          ${an}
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
        }`})),p=t=>{for(let n of t)n.frustumCulled=!1,e.add(n);return t},h=new m(o,u(0));if(h.renderOrder=11.1,e.low){this.parts=p([h]);return}let D=new m(o,u(1));D.renderOrder=11.2;let v=r?90:170,y=new d,[b,B]=[[],[]];for(let e=0;e<=v;e++)b.push(-1,e/v,0,1,e/v,0),e<v&&B.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);y.setAttribute(`position`,new ee(new Float32Array(b),3)),y.setIndex(B),y.setAttribute(`aThread`,new f(new Float32Array(Array.from({length:a},(e,t)=>[t,n.range(.0011,.0026)]).flat()),2)),y.instanceCount=a,e.keep(y);let S=new m(y,e.keep(new g({...tn,depthWrite:!1,side:2,uniforms:t,vertexShader:`
        ${j}
        attribute vec2 aThread; varying vec4 vAt; varying float vEnds;
        void main(){
          float s = mix(max(uFlow.x - ${en}, 0.), clamp(uFlow.x, 0., 1.), position.y);
          vec4 a = viewMatrix*vec4(strandAt(s, aThread.x, uFlow.y), 1.), b = viewMatrix*vec4(strandAt(s + .008, aThread.x, uFlow.y), 1.);
          vec2 d = normalize(b.xy/-b.z - a.xy/-a.z + vec2(1e-6, 0.));
          float ends = smoothstep(0., .06, position.y)*smoothstep(1., .9, position.y)*smoothstep(1., .94, s);
          vAt = vec4(position.x, s*46. - uFlow.y*1.2, aThread.x*7., inBeam((vec4(a.xyz, 1.)*viewMatrix).xyz + cameraPosition));
          vEnds = ends*uFlow.w;
          if(uBlow.w > 0.) vEnds *= smoothstep(.12, 0., uBlow.w);
          a.xy += vec2(-d.y, d.x)*position.x*aThread.y*(1. + 1.2*smoothstep(0., .3, s));
          gl_Position = projectionMatrix*a;
        }`,fragmentShader:`
        ${nn}
        varying vec4 vAt; varying float vEnds;
        void main(){
          float n = cloud(vec2(vAt.y, vAt.z))*.6 + cloud(vec2(vAt.y*2.7, vAt.z + vAt.x))*.4, beam = clamp(vAt.w, 0., 1.);
          float a = exp(-vAt.x*vAt.x*4.2)*(1. - vAt.x*vAt.x)*smoothstep(.12, .85, n)*vEnds;
          if(a < .002) discard;
          // 光束外面淡淡一絲綠，進了光束才亮起來
          gl_FragColor = vec4((vec3(.5, .66, .25)*.03 + vec3(1., .82, .5)*.13*beam)*a, 0.);
        }`})));S.renderOrder=11;let C=e.keep(new te);C.setAttribute(`position`,new ee(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),C.setIndex([0,1,2,0,2,3]);let G=new m(C,e.keep(new g({...tn,depthWrite:!1,side:2,uniforms:t,vertexShader:`
        uniform vec4 uBeamAt, uBeamWay; varying vec3 vAt;
        ${rn}
        void main(){
          vec3 p = shaftAt(position.xy);
          vAt = vec3(position.xy, p.y);
          gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.);
        }`,fragmentShader:`
        ${an}
        varying vec3 vAt;
        void main(){
          float a = rays(vAt);
          if(a < .002) discard;
          gl_FragColor = vec4(vec3(1., .87, .6)*a*uShaft.x, 0.);
        }`})));G.renderOrder=10.9;let J=new m(C,e.keep(new g({...tn,blendSrc:208,blendDst:201,depthWrite:!1,side:2,uniforms:t,vertexShader:`
        uniform vec4 uBeamAt, uBeamWay; varying vec2 vAt;
        void main(){
          vec3 foot = uBeamAt.xyz - uBeamWay.xyz*(uBeamAt.y/max(uBeamWay.y, .1));
          vec2 along = normalize(uBeamWay.xz + vec2(1e-5, 0.)), q = vec2(position.x, position.y*2. - 1.);
          // 斜斜照下來，影子拉長成橢圓
          vec2 at = foot.xz + (along*q.y/max(uBeamWay.y, .3) + vec2(-along.y, along.x)*q.x)*uBeamAt.w*2.3;
          vAt = q;
          gl_Position = projectionMatrix*viewMatrix*vec4(at.x, .0012, at.y, 1.);
        }`,fragmentShader:`
        ${nn}
        uniform vec4 uShaft; varying vec2 vAt;
        void main(){
          float r = dot(vAt, vAt);
          if(r > 1.) discard;
          float leaf = smoothstep(.3, .62, cloud(vAt*3.1 + 5.)*.65 + cloud(vAt*7. + 2.)*.35);
          gl_FragColor = vec4(vec3(1., .92, .74)*exp(-r*3.4)*(1. - r)*(.25 + .75*leaf)*uShaft.y, 0.);
        }`})));J.renderOrder=4,this.parts=p([D,h,S,G,J])}show(){let{camera:e,stage:t}=this.kit;this.pixel.value=2*Math.tan(e.fov*Math.PI/360)/t.inner.y;let[n,r]=[this.flow.w>0&&this.flow.x>0,this.shaft.x>5e-4];for(let[e,t]of this.parts.entries())t.visible=e<3?n:r}still(){this.flow.set(-1,0,.016,0),this.shaft.set(0,0,0,0),this.blow.set(0,0,0,0);for(let e of this.parts)e.visible=!1}};function cn(e,t,n){let r=c(t)*30,i=Math.min(Math.floor(r),29),a=r-i,[o,s,l,u]=[e[i],e[i+1],e[i+2],e[i+3]];for(let e of[`x`,`y`,`z`])n[e]=.5*(2*s[e]+(l[e]-o[e])*a+(2*o[e]-5*s[e]+4*l[e]-u[e])*a*a+(3*s[e]-o[e]-3*l[e]+u[e])*a**3);return n}var ln=class{mesh;at=new y;film=new v(0,0,0,0);host=null;side=1;r=0;constructor(e){let t=e.clear({shell:!0,tint:new u(.96,1,.95),bend:.02,milk:0,gloss:900,cover:.06,declare:`uniform vec4 uFilm;`,uniforms:{uFilm:{value:this.film}},move:`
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
void main(){`),this.mesh=e.add(new m(e.keep(new ai(1,e.low?20:40,e.low?14:28)),t)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.onBeforeRender=()=>this.follow()}follow(){let{host:e,mesh:t,side:n,r}=this;if(!e)return;let{anim:i,model:a}=e.actor,{nose:o}=a.asset.header.landmarks;i.rig.follow(`head`,F.set(.0014*n,o[1]*.01-.0021,o[2]*.01-4e-4),F),a.group.localToWorld(F),a.group.getWorldQuaternion(V),I.set(.62*n,-.16,.76).applyQuaternion(i.rig.rot.head).applyQuaternion(V),I.y-=.2,I.normalize(),this.at.copy(F).addScaledVector(I,r*1.04),t.matrixWorld.compose(this.at,x.setFromUnitVectors(P,I),L.setScalar(r))}blow(e,t,n,r,i=.02){this.host=e,this.side=t,this.r=n*e.size,this.film.set(r,i,0,0),this.mesh.visible=n>6e-4,this.mesh.visible&&this.follow()}still(){this.host=null,this.mesh.visible=!1}},un=new u(`#d3e59a`),dn=new u(`#fff0cb`),er=new u(`#ffe2b8`),tr=new u(`#e9f4ee`),nr=[new u(`#d9b48a`),new u(`#f3e6d2`),new u(`#a9744a`)],[K,q,T,rr,ir,Y,E,Z,Q,$]=[.1,1.1,1.32,1.45,1.83,1.84,2.16,2.42,2.84,2.98],ar=[1,2,3],or=[.0105,.0125,.0148],sr=[.0145,.018,.022],cr=e=>e>=Q;function lr(e,{x:t,y:n,z:r},i=0){let a=s(e.shown.yaw,e.yaw),[o,c]=[t-e.shown.x,r-e.shown.z];return[e.x+o*Math.cos(a)+c*Math.sin(a),n,e.z+c*Math.cos(a)-o*Math.sin(a),i]}function ur(e){return e.ends(z,0),[lr(e,e.anim.headWorld,.021*e.size),...z.map(t=>lr(e,t,t.w))]}var dr=o({py:-.4,pz:-.5,p0:-.86,p1:.28,p2:.26,p3:.2,p4:.1,short:.14,flat:.35,handDown:0,hx:1.35,hy:-.9,hz:1.2,curl:.7,hp:1.1,fz:1.7,spread:.5,tail:-.5,earBack:-.3,earFold:0,breathRate:1,breath:2.8}),ei=o({py:-.1,pz:-.35,p0:-1.02,p1:.02,p2:.04,p3:.12,p4:.24,handDown:0,hx:1.6,hy:1.3,hz:1.9,curl:0,hp:0,fz:1.5,spread:.55,tail:-.8,earBack:0,lid:0,jaw:.24,breath:0}),ti=o({py:0,p0:-.1,p1:.1,p2:.08,p3:.06,p4:.06,short:.06,flat:.8,handDown:0,hx:1.5,hy:.4,hz:1.7,curl:.4,hp:1.1,earBack:.7,earFold:.4,jaw:.16,breathRate:1,breath:3}),ni=o({py:.1,pz:-.2,p0:.12,p1:.16,p2:.05,p3:-.2,p4:-.24,short:.14,spread:.36,fz:.4,earBack:.8,breath:.6}),ri=[1,-1].map(e=>o({py:-.3,p0:-.14,p1:.2,p2:.08,p3:-.2,p4:-.2,y1:.42*e,y2:.5*e,y3:.5*e,y4:.4*e,r4:-.24*e,short:.1,spread:.2,fz:.5,earBack:.4,breathRate:3})),ii=o({py:-.5,pz:-.3,p0:-.7,p1:.16,p2:.06,p3:-.1,p4:-.1,short:.1,handDown:0,hx:.9,hy:.6,hz:1.8,curl:0,hp:.5,fz:.9,spread:.3,tail:-.6,earBack:.5,breathRate:3,breath:1.4});function n(e,t){e.voice(`spore-pop`,.39,()=>{let[e,t]=[w(e=>190+76*Math.exp(-e/.028)),_(900)];return A(.24,n=>e(n)*O(n,.004,.05)+t(M())*O(n,.003,.03)*1.6)}),e.voice(`spore-open`,.13,()=>{let e=0,[t,n]=[k(520,160),k(1180,260)];return A(.4,(r,i)=>{e+=(34+80*i*i+8*Math.sin(r*40))/24e3;let a=+(e>=1);return e%=1,(t(a)+n(a)*.4)*Math.sin(Math.PI*i)**.8})}),e.voice(`spore-sift`,.17,()=>{let[e,t]=[_(1820),_(510)],n=Array.from({length:16},(e,t)=>({at:.08+t*.075+.02*Math.sin(t*5),hz:842*[1,1.125,1.25,1.5,1.667][t*3%5]*(t%3?1:1.13),k:.1+.08*Math.sin(t*2.3)}));return A(1.5,(r,i)=>{let a=M(),o=(e(a)-t(a))*(.35+.25*Math.sin(r*23)*Math.sin(r*7))*Math.sin(Math.PI*i)**.8;return n.reduce((e,t)=>r>t.at&&r<t.at+.5?e+Math.sin(N*t.hz*(r-t.at))*O(r-t.at,.004,.11)*t.k:e,o)})}),e.voice(`spore-yawn`,.24,()=>{let e=e=>e<.18?470+365*e:536-217*(e-.18),[t,n,r,i,a]=[w(e),w(t=>2*e(t)),S(900,220),S(1700,400),_(3400)];return A(.72,(e,o)=>{let s=t(e)+.34*n(e),c=a(M())*.8,l=o<.24?.35*Math.sin(o/.24*Math.PI):Math.sin((o-.24)/.76*Math.PI)**.7;return(s*.5+r(s)*1.4+i(s)*.6+c)*l*(.9+.1*Math.sin(e*38))})}),e.voice(`spore-snore`,.2,()=>{let e=0,[t,n,r,i,a]=[k(340,90),k(820,180),k(1650,420),_(2600),w(e=>870+95*Math.max(0,e-.24))];return A(.5,o=>{e+=(46+10*Math.sin(o*9))/24e3;let s=+(e>=1);return e%=1,(t(s)*36+n(s)*12+r(s)*2.4)*(o<.22?Math.sin(o/.22*Math.PI):0)+(o>.25?(a(o)*.22+i(M())*.3)*Math.sin((o-.25)/.25*Math.PI):0)})}),e.voice(`spore-film`,.35,()=>{let[e,t]=[w(e=>905-165*Math.min(1,e/.02)),_(2350)];return A(.09,n=>e(n)*O(n,6e-4,.012)+t(M())*O(n,3e-4,.004)*1.4+(et(.02)?.2:0)*O(n-.02,.002,.02))});let n=new dt(e,t),r=new sn(e),i=new ln(e),{path:o}=r,s=null,u=null,d=0,f=-9,[p,m,g]=[new y,new y,new y],D=new h,v=new y,ee=t=>Math.max(t.h,t.w/e.camera.aspect);function te(t,n,r,i){let a=ee(n);if(F.set(r.x*a,r.y*a,-(n.near??.2)),i){let[e,t,r]=[Math.sin(n.az),Math.cos(n.az),-Math.sin(n.el)*F.y];F.set(n.x+t*F.x+e*r,n.y+Math.cos(n.el)*F.y,n.z-e*F.x+t*r)}else F.applyMatrix4(e.camera.matrixWorld);e.ink.write({id:t.id,level:t.level,x:F.x,y:F.y,z:F.z,size:r.size*a,tint:un,done:c((t.t-ce-.03)/.44),gone:X(t.t,nt-.02,nt+.2)})}function ne(t){e.sound(`spore-film`,t);let{x:n,y:r,z:a}=i.at;for(let t=0;t<Math.round(22*Math.max(.5,e.rich));t++){let[o,s]=[Math.random()*N,Math.acos(Math.random()*2-1)-Math.PI/2],[c,l,u]=[Math.sin(o)*Math.cos(s),Math.sin(s),Math.cos(o)*Math.cos(s)],d=i.mesh.matrixWorld.getMaxScaleOnAxis(),f=.1+.32*Math.random();e.motes.add({kind:t%2?`chip`:`spark`,x:n+c*d,y:r+l*d,z:a+u*d,vx:c*f,vy:l*f+.12,vz:u*f,life:.22+.2*Math.random(),size:t%2?4e-4+5e-4*Math.random():5e-4,color:tr,power:t%2?.8:.9,opacity:t%2?.8:0,fall:3.4,drag:2.2,spin:6})}}let P=(e,t,n,r)=>{let i=(e-t)/n;if(i<=0)return 0;let o=i%1;return r*(.55+.45*Math.min(1,i/1.6))*a(i<1?0:.42,1,o<.62?l(0,.62,o):1-l(.62,1,o)*(i<1?.55:1))};return{linger:1.7,play(t){let{me:d,you:f,t:h,dir:y,view:S,level:_}=t,[O,et]=[t.out===`dodge`,t.out===`block`],k=O&&h>t.land[0]+.11&&h<Z,A=rt([0,1],[rr,.24],[ir,1])(t),[w,M]=[Math.sin(y),Math.cos(y)],[R,z]=t.from[t.i],[at,x]=t.from[t.j],V=lt[_-1],H=(e,t)=>Math.sin(t-e.yaw)>0?1:-1,[ot,st]=[t.to[t.j][0]-t.to[t.i][0],t.to[t.j][1]-t.to[t.i][1]],ct=Math.atan2(ot,st),U=ct+S*(O?t.tall?a(2.62,2.8,l(Q,Q+.3,h)):1.2:t.tall?.42:.9);for(let[e,r]of W.entries()){let i=K+e*.055;n.grown[e]=e<lt[t.level-1]?.42*se(t.t,i,i+.16)+.58*X(t.t,i+.06,i+.34):0,n.open[e]=X(t.t,i+.14,i+.62)*(.72+.28*r.size)+.02*Math.sin(t.t*5+e)}let ut=ue(t,e,{tint:un,ownOmen:!0,glow:.0046,dark:.86,el:.1}),dt=y+S*2.35+Math.PI-S*.55,en=y+S*2.35+Math.PI,j=[Math.sin(en)*.36-w*.42,Math.cos(en)*.36-M*.42],tn=Math.atan2(j[0],j[1]);if(h<.5){let r=X(h,K+.02,K+.16)*(1-X(h,ce-.12,ce));d.pose=h<.36?C.stand:b.ready,d.gaze.lerpVectors(F.set(R+w*.3,.05,z+M*.3),e.camera.position,r),d.yaw+=.5*S*r,d.lift=.005*G(h,K,K+.12),d.anim.signal.sniff=r,e.moonlight(.9,dt),e.dim(.8);let{root:i}=n,o=d.anim.headWorld,s=d.size,c=t.tall?.58:.4;e.film(`back`,{x:a(i.x,o.x,c),y:i.y+(t.tall?.004:.003)*s,z:a(i.z,o.z,c),az:y+S*a(2.05,1.95,X(h,0,ce)),el:.1,w:(t.tall?.106:.2)*s,h:(t.tall?.088:.112)*s,near:.22,ease:7,deep:.045,focus:n.top})}else if(h<1.1){d.pose=b.ready,d.gaze.copy(e.camera.position);let n=.5-.12*J(h,ce+.1,ce+.2,nt-.1,nt);d.wink=[n,n],e.moonlight(.9,tt(e,d.shown.yaw)+Math.PI-.5);let r=tt(e,d.shown.yaw),{word:i,...a}=le(t,d,r,{tall:oe.tall(t.id),el:.1}),o=t.tall?{take:a,word:i}:de(d,{...a,word:i},1.5),s=t.tall?0:.014*d.size;o.take.y+=s;let[c,l]=[(d.actor.model.rest.head.z+.0155)*d.size,.0238*d.size*Math.sign(Math.sin(r-d.yaw))],f=d.anim.headWorld,[p,m]=[R+w*c+M*l-f.x,z+M*c-w*l-f.z],{take:g}=o;g.x+=p,g.z+=m,e.film(`reveal`,g);let D=ee(g);u={x:((o.word.x+p-g.x)*Math.cos(r)-(o.word.z+m-g.z)*Math.sin(r))/D,y:(o.word.y+s-g.y)/D,size:o.word.size/D},te(t,g,u,!0)}t.once(`pop`,h>K,()=>{e.sound(`spore-pop`,1),n.push(.1,-.1);let{x:t,y:r,z:i}=n.root;for(let n=0;n<12;n++)e.motes.add({kind:`fluff`,x:t,y:r,z:i,vx:(Math.random()-.5)*.3,vy:.2+.3*Math.random(),vz:(Math.random()-.5)*.3,life:.7+.5*Math.random(),size:.004+.003*Math.random(),color:nr[n%3],power:.8,opacity:1,fall:.7,drag:3,spin:5});e.motes.add({kind:`soft`,x:t,y:r+.004,z:i,vy:.05,life:.6,size:.014,grow:2.2,color:un,power:.16,opacity:.1})});for(let n=1;n<V;n++)t.once(`pop${n}`,h>K+n*.055,()=>e.sound(`spore-pop`,.5));t.once(`open`,h>K+.16,()=>e.sound(`spore-open`,1)),h>=1.1&&(d.x=R,d.z=z,d.pose=h<T+.1?ni:h<E?C.stand:ri[S>0?0:1],d.tempo=3,d.gaze.copy(f.anim.headWorld),d.anim.signal.happy=.4),t.once(`shake`,h>q,()=>{d.anim.play(`shake`,.42,1.5),e.sound(`spore-sift`,1);for(let t=0;t<6;t++)e.motes.add({kind:`soft`,x:n.top.x,y:n.top.y-.006,z:n.top.z,vx:(Math.random()-.5)*.1,vy:.02,vz:(Math.random()-.5)*.1,life:.9,size:.006,grow:3,color:un,power:.14,opacity:.03,drag:2})}),h>q&&h<q+.36&&n.push(.05*Math.sin((h-q)*N*11),.012*Math.sin(h*60)),ie(f,p),m.copy(f.anim.headWorld);let nn=(A-q-.04)*1.32;h>q&&function(e,t,n,r,i,o){let[s,l]=[Math.sin(t.dir),Math.cos(t.dir)],[u,d]=[Math.sin(o.az),Math.cos(o.az)],f=t.you.size,p=(e,n)=>{let u=t.dir+Math.PI-t.view*a(.2,o.turns*N+.1,e),d=a(.062,.044,e)*f,p=Math.cos(u-o.az);n.set(r.x+Math.sin(u)*d,Math.max(.012,r.y+(.004-(p>0?.037:.034)*p)*f),r.z+Math.cos(u)*d);let m=c((e*o.turns-o.turns+.3)/.3);return m>0?n.lerp(it.copy(i).add(L.set(-s*.012,-.004,-l*.012)),m*m*(3-2*m)*.94):n};p(0,I),e[1].copy(n).setY(n.y-.005),e[2].set(n.x+u*.016,n.y-.012,n.z+d*.016);let m=F.set(n.x+u*.026-s*.006,n.y+.006,n.z+d*.026-l*.006);for(let t=0;t<8;t++){let n=t/8,i=1-n,[a,c,u,d]=[i*i*i,3*i*i*n,3*i*n*n,n*n*n],f=.006*Math.sin(o.t*1.7+t*1.3)*Math.sin(Math.PI*n);e[3+t].set(a*m.x+c*(m.x-s*.012)+u*(r.x-s*.1)+d*I.x+l*f,a*m.y+c*(m.y+o.apex)+u*(r.y+o.apex)+d*I.y+f,a*m.z+c*(m.z-l*.012)+u*(r.z-l*.1)+d*I.z-s*f)}for(let t=0;t<20;t++)p((t+1)/20,e[11+t]);e[31].copy(i),e[32].copy(i).add(F.copy(r).sub(i).multiplyScalar(.4)),e[0].copy(e[1]).multiplyScalar(2).sub(e[2])}(o,t,n.top,m,p,{apex:t.tall?.15:.07,turns:ar[_-1],t:A,az:y+S*2.35}),cn(o,Math.min(nn,1),g),!s&&h>=T+.05&&(cn(o,.27,I),s={x:I.x-j[0]*I.y,z:I.z-j[1]*I.y});let rn=X(h,q,rr)*(k?.12:h<Z?1:.26),{flow:an,beamAt:on,beamWay:sn,shaft:ln,blow:tr}=r;if(an.set(nn,A*2.2,sr[_-1]*(e.low?.7:1),(h>q?.9+.1*_:0)*(1-.85*X(h,E,Z))*(h<Z)),s&&(F.set(j[0],1,j[1]).normalize(),on.set(s.x,0,s.z,.036),sn.set(F.x,F.y,F.z,rn)),ln.set(s?(e.low?.2:.27)*rn:0,s?2.4*rn:0,h<T?0:a(.09,.012,X(h,ir,E)),0),O&&h>t.land[0]&&tr.set(-w*(t.gap+.05),.044,-M*(t.gap+.05),h-t.land[0]),r.show(),h>=1.1&&h<Z&&(f.x=at,f.z=x,O?function(t){let n=t.you,r=t.land[0],a=X(h,rr+.05,r-.02)*(1-X(h,r,r+.03)),o=h>r+.2;if(n.pose=h<r?b.rear:o?b.ready:C.brace,n.tempo=h<r?2:5,n.gaze.copy(o?d.anim.headWorld:g),n.gazeWeight=1-a,n.wink=h<r+.16?[+(a>.1||h>r),+(a>.1||h>r)]:[0,0],n.anim.nuzzle.x=-.55*a+.5*J(h,r,r+.04,r+.1,r+.3),n.anim.signal.sniff=a,n.anim.talk=.6*a+J(h,r,r+.02,r+.08,r+.2),n.pitch=.2*J(h,r,r+.04,r+.1,r+.32),t.once(`sneeze`,h>r,()=>{e.sound(`sneeze`,1),e.sound(`gust`,.7),e.shake(.5),e.kick(60,at-w*.04,x-M*.04,y+Math.PI,.6,.3,.6)}),h>r-.04){d.pose=b.plop,d.yaw=y+S*.3,d.tempo=7,d.gaze.set(R+w*.2,.075,z+M*.2);let n=Math.max(J(h,r+.08,r+.12,r+.17,r+.22),.8*X(h,r+.28,Z));d.wink=[n,n],d.anim.signal.sleepy=n,d.anim.signal.sniff=1,d.blown=J(h,r+.06,r+.12,r+.2,r+.42),d.anim.nuzzle.x=-.2*J(h,r+.06,r+.12,r+.16,r+.3),t.once(`mine`,h>r+.17,()=>{d.anim.play(`yawn`,.46,1.3),e.sound(`spore-yawn`,1)})}i.blow(d,H(d,y+S*2.4),0,h)}(t):et?function(t){let n=t.you,r=h>t.land[0]+.08,a=X(h,t.land[0]+.2,Z);n.pose=b.rear,n.tempo=2.6,n.gaze.copy(h<Y?g:d.anim.headWorld);let o=X(h,T,rr)*(r?1-X(h,t.land[0]+.08,t.land[0]+.2):1);n.anim.signal.cheeks=r?0:X(h,T,rr);let[,s,c]=ae(n,p,`R`);n.hands(o,[.62,s-.25,c+.35,!0]),n.anim.signal.shiver=o*X(h,rr,t.land[0])*.9,n.puff=.3*o,n.wink=r?[a*.95,a*.6]:[0,0],n.anim.talk=.9*J(h,t.land[0]+.06,t.land[0]+.1,t.land[0]+.2,t.land[0]+.34),t.once(`gasp`,r,()=>e.sound(`gasp`,1)),n.roll=.07*Math.sin((h-t.land[0])*8)*a*S,i.blow(n,H(n,y+S*2.4),0,h)}(t):function(t){let n=t.you,r=Math.max(.5*X(h,rr,Y),X(h,Y+.2,E));n.pose=h<Y?b.rear:h<E?b.plop:dr,n.tempo=1.7,n.gaze.copy(g),n.gazeWeight=1-X(h,Y,E),n.anim.signal.sniff=1-r,n.anim.signal.sleepy=r,n.wink=[r,r],t.once(`yawn`,h>Y,()=>{n.anim.play(`yawn`,.62,1.25),e.sound(`spore-yawn`,1)}),n.anim.nuzzle.x=.5*X(h,E-.1,E+.1),n.roll=.09*Math.sin((h-Y)*6)*X(h,Y,E)*S;let a=H(n,y+S*2.4);i.blow(n,a,P(h,E+.02,.5,or[t.level-1]),h),t.once(`snore`,h>E,()=>e.sound(`spore-snore`,.9))}(t)),h>=Z&&(O?function(t,r){let o=t.you,s=cr(h);B(t,`me`,1),B(t,`you`,1);let c=H(d,r);if(d.yaw=ct+S*(t.tall?1.4:.42),d.tempo=4,o.yaw=ct+Math.PI-S*(t.tall?-.3:.3),o.tempo=3,o.gaze.copy(i.at),s){let t=h-Q,n=X(h,Q+.1,$+.1);d.pose=ei,o.pose=C.frozen;let r=1-re(h,Q,Q+.24);o.x=a(o.x,D.x,r),o.z=a(o.z,D.y,r),d.puff=.8*(1-n),d.lift=.014*G(h,Q,Q+.13),o.lift=.02*G(h,Q,Q+.15),o.puff=.5*(1-n),d.wink=[0,0],d.anim.nuzzle.y=.5*Math.sin(t*40)*(1-n),d.gaze.lerpVectors(o.anim.headWorld,e.camera.position,X(h,$+.08,$+.16)),o.gaze.copy(d.anim.headWorld),i.blow(d,c,0,h)}else{let e=(h-Z)*7;d.pose=dr,d.wink=[1,1],d.anim.signal.sleepy=1,d.anim.nuzzle.x=.02+.08*Math.sin(e),d.gazeWeight=0,i.blow(d,c,or[t.level-1]*a(.7,1.15,X(h,Z,Q-.06)),h,.02);let n=a(t.tall?.3:.6,1,re(h,Z,Q-.05)),r=or[t.level-1]*d.size-.001,[s,,l]=lr(d,i.at),[u,,f]=lr(o,p);o.x=D.x=a(o.x,s-(u-o.x)-Math.sin(o.yaw)*r,n),o.z=D.y=a(o.z,l-(f-o.z)-Math.cos(o.yaw)*r,n),o.pose=b.ready,o.anim.signal.sniff=1,o.anim.nuzzle.x=-.12}t.once(`burst`,s,()=>{i.blow(d,c,or[t.level-1]*1.15,h),ne(1),n.push(.12,.06);for(let e of[d,o])e.anim.play(`startle`,.3,1.3);e.sound(`squeak`,.9),e.sound(`chatter`,.5)})}:function(t,r){B(t,`me`,1),B(t,`you`,1);let[o,s]=[f,d],l=or[t.level-1]*(et?.62:1),u=cr(h);o.yaw=r+S*.35,o.tempo=4;let p=H(o,r);if(!u)o.pose=dr,o.wink=[1,1],o.anim.signal.sleepy=1,o.anim.nuzzle.x=.06+.1*Math.sin((h-Z)*7),o.roll=.05*Math.sin((h-Z)*7)*S,o.gazeWeight=0,i.blow(o,p,l*a(.62,1.15,X(h,Z,Q-.02))*(1-.35*J(h,Z+.08,Z+.18,Z+.2,Z+.3)),h,.02+.03*X(h,Q-.12,Q));else if(h<$){let t=h-Q;o.pose=ei,o.puff=.7*(1-X(h,Q+.06,$)),o.lift=.013*G(h,Q,Q+.12),o.wink=[0,0],o.anim.nuzzle.y=.5*Math.sin(t*42),o.gaze.copy(e.camera.position).setY(.07),i.blow(o,p,0,h)}else{let e=re(h,$,$+.2);o.pose=ti,o.wink=[1,1],o.anim.signal.sleepy=1,o.gazeWeight=0,o.roll=S*2.3*e,o.lift=.006*G(h,$,$+.14),o.legs(e,[.9,.7,.6],[.9,.4,.9]),i.blow(o,p,l*.9*X(h,$+.12,t.seconds-.02),h)}t.once(`burst`,u,()=>{i.blow(o,p,l*1.15,h),ne(1),o.anim.play(`startle`,.3,1.2),e.sound(`squeak`,.8)}),t.once(`flop`,h>$+.08,()=>{e.sound(`plop`,.8),e.sound(`spore-snore`,1),e.kick(40,o.shown.x,o.shown.z,0,.3,.3),e.dent(o.shown.x,o.shown.z,.026,.5,o.yaw,.7)});let m=t.still?1:c((h-Z+.06)/($-Z));if(s.yaw=r+S-S*N*1.2*(1-m*(2-m)),s.tempo=3.4,h<$-.12&&!t.still)s.pose=ri[S>0?0:1];else{let t=H(s,r),i=.5+.5*Math.sin((h-$)*26),a=[3.2,2.9+.9*i,-.5-.8*i,!0],o=[1.3,-2.6,1.6,!0];s.pose=ii,s.hands(1,t>0?a:o,t>0?o:a),s.gaze.lerpVectors(n.top,e.camera.position,X(h,$+.16,$+.24)),s.gazeWeight=1,s.anim.nuzzle.z=-.16*t}t.once(`try`,h>Z+.1,()=>e.sound(`squeak`,.5)),t.once(`try2`,h>$+.06,()=>e.sound(`squeak`,.6))})(t,U),h>=1.1){if(e.dim(h<T?.8:h<Z?1:.85),e.moonlight(h<T?.95:h<Z?.55:.7,h<T?dt:k?y+S*.62+Math.PI+S*.6:tn),h>=T&&h<Z&&e.alone(.55),h<T)e.lamp(n.top.x+Math.sin(dt)*.05,n.top.y+.01,n.top.z+Math.cos(dt)*.05,dn,.006);else if(k){let t=d.anim.headWorld;e.lamp(t.x+Math.sin(y+S*1.1)*.08,t.y+.035,t.z+Math.cos(y+S*1.1)*.08,dn,.0062)}else if(h<Z){let[t,n]=[f.anim.headWorld,O?0:X(h,ir,E)];cn(o,.3,F).lerp(I.set(t.x+Math.sin(y+S*2.75)*.075,t.y+.02,t.z+Math.cos(y+S*2.75)*.075),n),e.lamp(F.x,F.y,F.z,dn,a(.013,.0068,n))}else{let t=(O?d:f).anim.headWorld,n=cr(h)?.05:.015;e.lamp(t.x+Math.sin(U-S*.28)*.1,t.y+n,t.z+Math.cos(U-S*.28)*.1,er,.013)}}if(ut>=1){if(h<T){let{x:r,y:i,z:a}=n.top,o=d.size,s=y+S*2.3,c=t.tall||!u?0:.018*o*Math.sign(u.x),l={x:r+Math.cos(s)*c,y:i-.004*o,z:a-Math.sin(s)*c,az:s,el:-.3,w:(t.tall?.052:.1)*o,h:.052*o,near:.17,ease:10,deep:.024,focus:n.top};e.film(`gills`,l),u&&te(t,l,t.tall?{...u,y:.24}:u,h<nt+.02)}else if(k){let n=d.anim.headWorld,r=d.size;e.film(`caught`,{x:n.x,y:n.y+(t.tall?.012:.006)*r,z:n.z,az:y+S*.62,el:.03,w:(t.tall?.088:.17)*r,h:(t.tall?.12:.092)*r,near:.22,ease:7,deep:.05,focus:n})}else if(h<Z){let r=O?0:X(h,ir,E+.1);v.set((R+at)/2,.06,(z+x)/2);let i=f.anim.headWorld,a=[f,[n.top.x,n.top.y-.012,n.top.z,.024],[R,.03,z,.03],[i.x,i.y,i.z,.036]];cn(o,.2,I),r<.02?e.frame(`river`,[...a,[I.x,I.y+.012,I.z,.012]],{az:y+S*(t.tall?2.35:1.95),el:.08,pad:.02,ease:6,deep:.16,focus:v}):e.film(`river`,{x:i.x-w*.004,y:i.y+.002,z:i.z-M*.004,az:y+S*(t.tall?2.5:2.4),el:.07,w:(t.tall?.125:.26)*f.size,h:(t.tall?.15:.125)*f.size,ease:7,deep:.05,focus:i})}else{let r=d.anim.headWorld;v.set((t.to[0][0]+t.to[1][0])/2,.05,(t.to[0][1]+t.to[1][1])/2);let[i,o]=[t.to[t.i][0],t.to[t.i][1]];if(O&&t.tall)e.frame(`home`,[...ur(d),...ur(f),lr(d,n.top,.013)],{az:U,el:.2,pad:-.04,ease:9,deep:.2,focus:r});else if(O){let t=a(.36,.6,X(h,Q-.05,Q+.07)),n=a(.066,.062,X(h,Q,Q+.2))+.034*G(h,Q-.03,Q+.13);e.film(`home`,{x:i+ot*t,y:n,z:o+st*t,az:U,el:.075,w:.28,h:.125,near:.36,ease:14,deep:.09,focus:r})}else e.frame(`home`,[[t.to[t.j][0],.032,t.to[t.j][1],.044*f.size],[t.to[t.j][0],(t.tall?.086:.106)*f.size,t.to[t.j][1],.013],[t.to[t.j][0]+Math.sin(U)*.062*f.size,.012,t.to[t.j][1]+Math.cos(U)*.062*f.size,.02],[i,.045,o,.05*d.size],[i,.1*d.size,o,.02]],{az:U,el:t.tall?.26:.14,pad:.02,ease:6,deep:.15,focus:v})}}n.wear(d,V,t.dt)},after(t,a,o){let s=c(a-d,0,.05);d=a;let l=Math.min(o,9);for(let e of W.keys())e<lt[t.level-1]&&(n.grown[e]=Math.min(n.grown[e],c(l/.3)));t.once(`gone`,l<.3,()=>e.sound(`spore-pop`,.5)),n.wear(t.me,lt[t.level-1],s),r.shaft.multiplyScalar(Math.exp(-5*s)),r.flow.w=0,r.show();let u=t.you;if(t.out===`dodge`)return i.still(),o>.02;let p=Math.hypot(u.shown.vx,u.shown.vz)>.24||u.shown.lift>.012;p&&a-f>.3&&i.mesh.visible&&ne(.7),p&&(f=a);let m=a-f,h=o<.16;h||(u.wink=[1,1],u.anim.signal.sleepy=1,p||(u.anim.nuzzle.x+=.16+.1*Math.sin(a*5))),t.once(`wake`,h,()=>{i.mesh.visible&&ne(.9),u.anim.play(`startle`,.3,1)});let g=Math.sin(e.lens.angle-u.yaw)>0?1:-1;i.blow(u,g,h||m<.35?0:P(m,.35,1.1,or[t.level-1]*(t.out===`block`?.55:.85)),a);for(let n=0;n<6;n++)t.once(`snore${n}`,a>.5+n*1.1&&!h&&m>.5,()=>e.sound(`spore-snore`,.7));return o>.02},rest(){n.still(),r.still(),i.still(),s=u=null,d=0,f=-9}}}export{n as default};