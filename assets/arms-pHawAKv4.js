const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./button-CyeEIkJA.js","./index-DLrc6Ixa.js","./rolldown-runtime-P3Pd_6ND.js","./font-haB_mbSy.js","./font-DCVWfCmt.css","./index-CJhNeZ2C.css"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{t}from"./_rolldown_dynamic_import_helper-CIAwlR2T.js";import{Bi as n,Ci as r,Di as i,Es as a,Fr as o,Hr as s,Ir as c,Lr as l,Si as u,Zi as d,ei as f,kl as p,na as m,rr as h,vc as g,ws as _,ya as v,zr as y}from"./index-DLrc6Ixa.js";var b={smooth:0,wood:1,cord:2,wound:3,metal:4,paint:5,cotton:6,grit:7,shell:8,relief:9},x=1024,S={cap:[0,0,512,512],token:[0,512,512,512],liner:[520,0,330,330],stamp:[520,340,256,92],stain:[896,0,96,1024]},C=[.8,.8];function w(e,t,n){let[r,i,a,o]=S[e];return[(r+1+t*(a-2))/x,(i+1+(1-n)*(o-2))/x]}var T=`"Palm Round", "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`,E=`彈珠汽水冰涼再來一瓶樂遊場代幣紅豆牛奶`;async function D(){await document.fonts?.load(`40px "Palm Round"`,E).catch(()=>[]);let e=document.createElement(`canvas`);e.width=e.height=x;let t=e.getContext(`2d`),n=p(41);t.textAlign=`center`,t.textBaseline=`middle`;let r=(e,n)=>{let[r,i,a,o]=S[e];t.save(),t.beginPath(),t.rect(r,i,a,o),t.clip(),t.translate(r+a/2,i+o/2),n(a,o),t.restore()},i=(e,n,r)=>{t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fill()},a=(e,n,r,i,a)=>{t.font=`${a}px ${T}`,[...e].forEach((a,o)=>{t.save(),t.rotate(r+(o-(e.length-1)/2)*i),t.translate(0,-n),t.fillText(a,0,0),t.restore()})};r(`cap`,()=>{t.fillStyle=`#efe3c8`,i(0,0,196),t.lineWidth=7,t.strokeStyle=`#efe3c8`,t.beginPath(),t.arc(0,0,214,0,Math.PI*2),t.stroke(),t.fillStyle=`#2f7f86`,i(0,-62,58),t.fillStyle=`#efe3c8`,t.beginPath(),t.ellipse(-20,-84,17,10,-.6,0,Math.PI*2),t.fill(),t.fillStyle=`#2f7f86`;for(let[e,t,n]of[[78,-96,13],[98,-58,8],[-84,-48,10],[-70,-104,7]])i(e,t,n);t.fillStyle=`#a5331f`,t.font=`74px ${T}`,t.fillText(`彈珠汽水`,0,48),t.font=`34px ${T}`,t.fillText(`冰 涼`,0,118)}),r(`liner`,()=>{t.fillStyle=`#7b2a22`,t.font=`66px ${T}`,t.fillText(`再來`,0,-34),t.fillText(`一瓶`,0,42)}),r(`token`,()=>{t.fillStyle=t.strokeStyle=`#000`,t.lineWidth=9,t.beginPath(),t.arc(0,0,150,0,Math.PI*2),t.stroke();for(let e=0;e<44;e++){let t=e/44*Math.PI*2;i(Math.cos(t)*236,Math.sin(t)*236,6)}t.font=`176px ${T}`,t.fillText(`樂`,0,6),a(`遊樂場`,192,0,.42,56),t.save(),t.rotate(Math.PI),a(`代幣`,192,0,.42,56),t.restore()}),r(`stamp`,()=>{t.fillStyle=`#3f3118`,t.font=`64px ${T}`,t.fillText(`2B`,-52,2),t.fillRect(20,-24,84,8),t.fillRect(20,-4,84,8),t.fillRect(20,16,84,8)}),r(`stain`,(e,r)=>{let i=t.createLinearGradient(0,-r/2,0,r*.13);i.addColorStop(0,`rgba(112,44,46,.5)`),i.addColorStop(.75,`rgba(126,56,54,.4)`),i.addColorStop(1,`rgba(120,48,46,.5)`),t.fillStyle=i,t.beginPath(),t.moveTo(-e/2,-r/2),t.lineTo(e/2,-r/2);for(let i=24;i>=0;i--)t.lineTo(-e/2+i/24*e,r*.11+Math.sin(i*.7)*9+n.range(-4,4));t.fill();for(let i=0;i<110;i++)t.fillStyle=`rgba(92,30,34,${n.range(.04,.16)})`,t.beginPath(),t.ellipse(n.range(-e/2,e/2),n.range(-r/2,r*.09),n.range(1,4),n.range(6,52),0,0,Math.PI*2),t.fill();t.fillStyle=`rgba(74,36,20,.62)`,t.font=`46px ${T}`,[...`紅豆牛奶冰`].forEach((e,n)=>t.fillText(e,0,-330+n*62))});let o=new l(e);return o.colorSpace=d,o.flipY=!1,o.anisotropy=4,o}var O=null,k=[`cord`,`wound`,`shell`],A=class{low;tones;pos=[];nor=[];col=[];mat=[];grain=[];uv=[];idx=[];constructor(e=!1,t={}){this.low=e,this.tones=t}n(e,t){return this.low?t:e}tone(e,t){return this.tones[e]??t}skin(e,t,n,r,i={}){let a=e+1,o=[];for(let r=0;r<=t;r++)for(let i=0;i<=e;i++){let a=new v;n(i/e,r/t,a),o.push(a)}let s=[],c=(e,t)=>o[e].distanceToSquared(o[t])<1e-8;for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=n*a+t;c(e,e+1)||s.push(e,e+1,e+a+1),c(e+a,e+a+1)||s.push(e,e+a+1,e+a)}let l=function(e,t){let n=e.map(()=>new v),[r,i]=[new v,new v];for(let a=0;a<t.length;a+=3){let[o,s,c]=[e[t[a]],e[t[a+1]],e[t[a+2]]];r.subVectors(s,o).cross(i.subVectors(c,o));for(let e=0;e<3;e++)n[t[a+e]].add(r)}return n}(o,s),u=e=>{let t=new v;for(let n of e)t.add(l[n]);for(let n of e)l[n].copy(t)};for(let n=0;n<=t;n++)c(n*a,n*a+(e>>1))&&c(n*a,n*a+1)?u(Array.from({length:a},(e,t)=>n*a+t)):i.wrap&&u([n*a,n*a+e]);let d=k.includes(r.kind);this.put(o,l,s,r,i,d?n=>[n%a/e,i.along?i.along(Math.floor(n/a)/t):o[n].y,0]:void 0)}spin(e,t,n,r={}){this.skin(t,e.length-1,(t,n,i)=>{let a=Math.round(n*(e.length-1)),[o,s]=e[a],c=t*Math.PI*2,l=o*(r.swell?.(c,a)??1);i.set(Math.cos(c)*l,s,-Math.sin(c)*l)},n,{...r,wrap:!0})}loft(e,t,n,r,i={}){this.skin(t,e-1,(t,r,i)=>n(t*Math.PI*2,Math.round(r*(e-1)),i),r,{...i,wrap:!0})}wrap(e,t,n,r,i,a,o=n-r){let s=Math.round((t-e)/r),c=[[o,e]];if(this.low)c.push([n-r*.2,e+r*.4],[n-r*.2,t-r*.4]);else for(let t=0;t<s;t++)c.push([n,e+(t+.5)*r]),t<s-1&&c.push([n-r*.2,e+(t+1)*r]);c.push([o,e+s*r]),this.spin(c.map(([t,n])=>[t,n-e]),i,{kind:`wound`,tint:a,rough:.86,w:r},{at:[0,e,0]})}tube(e,t,n,r,i,a={}){let o=new y(e.map(e=>new v(...e)),a.closed??!1),s=o.computeFrenetFrames(n,a.closed??!1),c=Array.from({length:n+1},(e,t)=>o.getPointAt(t/n)),l=o.getLength(),[u,d]=a.flat??[1,1];this.skin(r,n,(e,r,i)=>{let o=Math.round(r*n),l=e*Math.PI*2,f=t*(!a.closed&&(o===0||o===n)?+(a.taper===!1):1);i.copy(c[o]).addScaledVector(s.normals[o],Math.cos(l)*f*u).addScaledVector(s.binormals[o],Math.sin(l)*f*d)},i,{...a,wrap:!0,along:e=>e*l})}flat(e,t,n,r,i={}){let a=new m(e,n),o=a.getAttribute(`position`),s=Array.from({length:o.count},(e,n)=>new v(o.getX(n),o.getY(n),t)),c=[...a.getIndex().array];if(i.back)for(let e=0;e<c.length;e+=3)[c[e+1],c[e+2]]=[c[e+2],c[e+1]];this.put(s,s.map(()=>new v(0,0,i.back?-1:1)),c,r,i),a.dispose()}fluff(e,t,n,r,i=7){let a=p(i),[o,s,c,l]=[new v,new v,new v,new v],u=[],d=[];for(let n=0;n<e;n++){r(a,o,s),s.normalize(),l.set(a.range(-1,1),a.range(-1,1),a.range(-1,1)),c.crossVectors(s,l).normalize().multiplyScalar(.055);let e=o.clone().addScaledVector(s,t*a.range(.35,1)).addScaledVector(l,t*.45);u.push(o.clone().sub(c),o.clone().add(c),e);for(let e=0;e<3;e++)d.push(s.clone())}this.put(u,d,u.map((e,t)=>t),{kind:`cotton`,tint:n,rough:1},{})}put(e,t,r,i,a,o){let c=this.pos.length/3,l=new u().compose(new v(...a.at??[0,0,0]),new n().setFromEuler(new f(...a.turn??[0,0,0])),new v(1,1,1)),d=new s,p=new v,m=[`cord`,`wound`].includes(i.kind)?(i.w??1)/1e3:i.w??1;e.forEach((e,n)=>{d.set(typeof i.tint==`string`?i.tint:i.tint(e.x,e.y,e.z));let r=o?.(n)??(a.axis===`x`?[e.y,e.x,e.z]:a.axis===`z`?[e.x,e.z,e.y]:[e.x,e.y,e.z]);this.grain.push(o?r[0]:r[0]/1e3,r[1]/1e3,r[2]/1e3),p.copy(e).applyMatrix4(l),this.pos.push(p.x/1e3,p.y/1e3,p.z/1e3),this.uv.push(...a.print?.(p.x,p.y,p.z)??C),p.copy(t[n]).transformDirection(l),this.nor.push(p.x,p.y,p.z),this.col.push(d.r,d.g,d.b),this.mat.push(b[i.kind],i.rough,i.metal??0,m)});for(let e of r)this.idx.push(c+e)}get triangles(){return this.idx.length/3}done(){let e=new c,t=(t,n,r)=>e.setAttribute(t,new o(new Float32Array(n),r));return t(`position`,this.pos,3),t(`normal`,this.nor,3),t(`color`,this.col,3),t(`stuff`,this.mat,4),t(`grain`,this.grain,3),t(`print`,this.uv,2),e.setIndex(this.idx),e.computeBoundingBox(),e.computeBoundingSphere(),e}},j=(e,t,n)=>`#${new s(e).lerp(new s(t),Math.min(1,Math.max(0,n))).getHexString()}`,M=e({makeArm:()=>P}),N=new Map;async function P(e,n={}){let[o,s]=await Promise.all([function(e,n,r){let i=`${e}:${n?`low`:`high`}:${r??``}`,o=N.get(i);if(!o){if(!_(e))return Promise.reject(Error(`沒有這把武器的模型：${e}`));(o=t(Object.assign({"./make/bamboorod.ts":()=>g(()=>import(`./bamboorod-EVz1KmTv.js`),[],import.meta.url),"./make/button.ts":()=>g(()=>import(`./button-CyeEIkJA.js`),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url),"./make/cap.ts":()=>g(()=>import(`./cap-CN77tVz8.js`),[],import.meta.url),"./make/needle.ts":()=>g(()=>import(`./needle-CLD6VT6S.js`),[],import.meta.url),"./make/papersaber.ts":()=>g(()=>import(`./papersaber-DJ9CrJAL.js`),[],import.meta.url),"./make/peanut.ts":()=>g(()=>import(`./peanut-eK3Br8_q.js`),[],import.meta.url),"./make/pencil.ts":()=>g(()=>import(`./pencil-D5JjUgCy.js`),[],import.meta.url),"./make/pick.ts":()=>g(()=>import(`./pick-ruyxnqUp.js`),[],import.meta.url),"./make/popsicle.ts":()=>g(()=>import(`./popsicle-BnDXailM.js`),[],import.meta.url),"./make/skewer.ts":()=>g(()=>import(`./skewer-7JCRLDvS.js`),[],import.meta.url),"./make/swab.ts":()=>g(()=>import(`./swab-DiBQYOXp.js`),[],import.meta.url),"./make/token.ts":()=>g(()=>import(`./token-C4JqjrPi.js`),[],import.meta.url),"./make/woodsword.ts":()=>g(()=>import(`./woodsword-BsDVmiAx.js`),[],import.meta.url)}),`./make/${e}.ts`,3).then(e=>{let t=new A(n,a(r)?.tones);return e.default(t),t.done()})).catch(()=>N.delete(i)),N.set(i,o)}return o}(e,n.low??!1,n.paint??null),((O??=D().then(e=>{let t=new i({vertexColors:!0,roughness:1,metalness:1,side:2,envMapIntensity:1});return t.name=`arms`,t.userData.print=e,t.onBeforeCompile=t=>{t.uniforms.uPrint={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 stuff; attribute vec3 grain; attribute vec2 print; varying vec4 vStuff; varying vec3 vGrain; varying vec2 vPrint;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vStuff = stuff; vGrain = grain; vPrint = print;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec4 vStuff; varying vec3 vGrain; varying vec2 vPrint; uniform sampler2D uPrint; ${h}`).replace(`#include <color_fragment>`,`#include <color_fragment>
          int what = int(vStuff.x + .5);
          float rough0 = vStuff.y, metal0 = vStuff.z, high = 0.;
          vec3 g = vGrain;
          vec4 mark = texture2D(uPrint, vPrint);
          // 一個像素比紋路還大時，紋路收掉，遠看才不會閃
          float far = length(fwidth(vViewPosition));
          float fine = 1. - smoothstep(.00006, .0004, far), mid = 1. - smoothstep(.0002, .0012, far);
          if(what == ${b.wood}){
            float wave = grit(g*vec3(330., 24., 330.));
            float line = grit(vec3(g.xz*2600. + wave*7., g.y*110.));
            float band = grit(vec3(g.xz*760. + wave*3., g.y*30. + 4.));
            float pore = smoothstep(.7, .95, grit(vec3(g.xz*5200., g.y*420.)))*fine;
            diffuseColor.rgb *= mix(1., mix(.74, 1.17, line*.5*fine + band*.5 + .25*(1. - fine)), mid)*(1. - pore*.35);
            high = (line*.00005 - pore*.00004)*fine;
            rough0 += (band - .5)*.12;
          } else if(what == ${b.cord}){
            // x 是繞一圈的 0–1，y 是沿著線走多遠，w 是擰一圈多長
            float ply = abs(sin(3.14159265*(g.x*3. + g.y/vStuff.w)));
            float hair = grit(vec3(g.x*60., g.y*9000., 2.));
            diffuseColor.rgb *= mix(1., mix(.42, 1.12, sqrt(ply)), mid)*mix(1., mix(.86, 1.1, hair), fine);
            high = ply*.00009*mid;
          } else if(what == ${b.wound}){
            float turn = abs(sin(3.14159265*g.y/vStuff.w));
            float ply = abs(sin(3.14159265*(g.x*26. + g.y/vStuff.w*1.5)));
            diffuseColor.rgb *= mix(1., mix(.34, 1.06, pow(turn, .6)), mid)*mix(1., mix(.78, 1.08, ply), fine);
            high = (turn*.00012 + ply*.00004*fine)*mid;
          } else if(what == ${b.metal} || what == ${b.relief}){
            float rub = grit(vec3(g.x*2400., g.y*120., g.z*2400.)), smear = grit(g*170. + 3.);
            if(what == ${b.relief}){
              high = mark.a*.00022;
              // 凹下去的地方卡著灰，凸起來的被手磨亮；鍍的金色掉了，露出底下的白鐵
              float worn = smoothstep(.56, .72, grit(g*150. + 11.)*.55 + grit(g*520.)*.45 + mark.a*.1 + vStuff.w);
              diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .39, .35), worn*.8);
              diffuseColor.rgb *= mix(.62, 1.1, max(mark.a, smear*.55));
              rough0 += (1. - mark.a)*.14;
              mark.a = 0.;
            }
            diffuseColor.rgb *= mix(.86, 1.06, smear);
            rough0 += (smear - .4)*.22 + (rub - .5)*(what == ${b.relief} ? 0. : .12)*fine;
          } else if(what == ${b.paint}){
            // w 是這裡磨掉多少；metal0 是底下是鐵（1）還是木頭（0）
            float chip = grit(g*430.)*.62 + grit(g*1500. + 6.)*.38;
            float bare = smoothstep(0., .05, chip - 1. + vStuff.w);
            diffuseColor.rgb = mix(diffuseColor.rgb, mark.rgb, mark.a);
            mark.a = 0.;
            diffuseColor.rgb *= mix(.93, 1.04, grit(g*240. + 2.));
            diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.6, .43, .25), vec3(.46, .45, .43), metal0), bare);
            rough0 = mix(rough0 + grit(g*300.)*.12, .46, bare);
            metal0 *= bare;
            high = -bare*.00003;
          } else if(what == ${b.cotton}){
            float wool = grit(g*vec3(900., 2100., 900.) + grit(g*400.)*3.), lump = grit(g*330.);
            float graze = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition)));
            diffuseColor.rgb *= mix(.8, 1.04, wool*.5*fine + lump*.5 + .25*(1. - fine))*(1. + graze*graze*.35);
            high = lump*.00042 + wool*.00012*fine;
          } else if(what == ${b.grit}){
            // 紙、軟木、橡皮擦：w 越大顆粒越粗
            float a = grit(g*900./vStuff.w), b = grit(g*3100./vStuff.w + 5.), pit = smoothstep(.66, .82, grit(g*1300./vStuff.w + 9.));
            diffuseColor.rgb *= mix(.86, 1.08, a*.6 + b*.4*fine)*(1. - pit*.42*step(1.5, vStuff.w));
            high = (a*.00006 + b*.00003*fine - pit*.00012*step(1.5, vStuff.w))*vStuff.w*mid;
          } else if(what == ${b.shell}){
            // 花生殼：直的粗脈，中間連著一格一格的網
            float t = g.x*6.2831853;
            float rib = pow(abs(cos(t*5. + sin(g.y*420.)*.16)), 5.), net = pow(abs(cos(g.y*760. + sin(t*5.)*1.1)), 6.)*.6;
            float vein = max(rib, net);
            diffuseColor.rgb *= mix(.6, 1.1, vein)*mix(.84, 1.1, grit(vec3(t*4., g.y*900., 1.)));
            high = vein*.00042 + grit(vec3(t*9., g.y*2600., 4.))*.00006*fine;
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, mark.rgb, mark.a);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(rough0, .06, 1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metal0;`).replace(`#include <normal_fragment_maps>`,`// 棉絮薄到透光，看到背面也要一樣亮
          if(what == ${b.cotton} && !gl_FrontFacing) normal = -normal;
          normal = gritBump(normal, high, 1.);`)},t.customProgramCacheKey=()=>`arms`,t})).catch(()=>O=null),O)]),c=new r(o,s);return c.name=`arm:${e}`,c.castShadow=c.receiveShadow=!0,c}export{w as i,P as n,j as r,M as t};