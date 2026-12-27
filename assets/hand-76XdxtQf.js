import{Ai as e,Ca as t,Ei as n,Gr as r,Ni as i,Rr as a,Sa as o,Ti as s,Ui as c,di as l,hr as u,or as ee,zr as te}from"./index-B1Od-C7X.js";import{i as ne}from"./set-CC63K7Tg.js";var d=[`index-finger`,`middle-finger`,`ring-finger`,`pinky-finger`],f=[`thumb`,...d],re={"index-finger":[.16,.3,.2,.07],"middle-finger":[.2,.36,.22,.01],"ring-finger":[.24,.4,.24,-.05],"pinky-finger":[.26,.42,.26,-.13]},ie={thumb:[.66,1.25],"index-finger":[.53,1.05],"middle-finger":[.55,1.1],"ring-finger":[.52,1.05],"pinky-finger":[.42,.85]},p=new s().set(0,0,1,-.009,1,0,0,-.039,0,1,0,-.056,0,0,0,1),m=new s().makeScale(-1,1,1),[h,ae,oe]=[new o(1,0,0),new o(0,1,0),new o(0,0,1)];async function g(g){let _=await u(`${ne}hand.bin`),v=_.geometry(_.header.mesh),{side:y}=g,se=p.clone().invert(),b=_.header.joints.map(e=>new s().fromArray(e.bind).multiply(se)).map(e=>y>0?e:e.premultiply(m).multiply(m)),x=b.map(e=>e.clone().invert()),S=new Map(_.header.joints.map((e,t)=>[e.name,t])),C=new i,w=_.header.joints.map(()=>new i);_.header.joints.forEach((e,t)=>{let n=S.get(function(e){if(e===`wrist`)return null;if(e.endsWith(`-metacarpal`))return`wrist`;let t=e.startsWith(`thumb`)?`thumb`:e.split(`-`).slice(0,2).join(`-`),n=e.slice(t.length+1);return n===`phalanx-proximal`?`${t}-metacarpal`:n===`phalanx-intermediate`?`${t}-phalanx-proximal`:n===`phalanx-distal`?t===`thumb`?`thumb-phalanx-proximal`:`${t}-phalanx-intermediate`:`${t}-phalanx-distal`}(e.name)??``),r=x[t].clone();n===void 0?C.add(w[t]):(r.premultiply(x[n].clone().invert()),w[n].add(w[t])),r.decompose(w[t].position,w[t].quaternion,w[t].scale)});let T=new c,E=(e,t,n=0)=>{let r=S.get(e);r!==void 0&&w[r].quaternion.multiply(T.setFromAxisAngle(h,-t)).multiply(T.setFromAxisAngle(ae,n*y))},D=g.curl??1;for(let e of d){let[t,n,r,i]=re[e];E(`${e}-phalanx-proximal`,t*D,-i),E(`${e}-phalanx-intermediate`,n*D),E(`${e}-phalanx-distal`,r*D)}E(`pinky-finger-metacarpal`,.08),E(`thumb-phalanx-proximal`,.1,.05),E(`thumb-phalanx-distal`,.16);let O=v.getAttribute(`position`),k=v.getAttribute(`normal`),A=v.getAttribute(`skinIndex`),j=v.getAttribute(`skinWeight`),M=O.count,[N,P,F,I]=[new Float32Array(M*3),new Float32Array(M*3),new Float32Array(M*3),new Float32Array(M*3)],[L,R,ce,le]=[new o,new o,new o,new o],[z,B]=[new o,new o],V={palm:[]};for(let e of f)V[e]=[];for(let e=0;e<M;e++){L.fromBufferAttribute(O,e).applyMatrix4(p),R.set(k.getZ(e),k.getX(e),k.getY(e)).normalize(),y<0&&(L.x*=-1,R.x*=-1),F.set([L.x*100,L.y*100,L.z*100],e*3),I.set([R.x,R.y,R.z],e*3);let t=0;for(let n=1;n<4;n++)j.getComponent(e,n)>j.getComponent(e,t)&&(t=n);let n=_.header.joints[A.getComponent(e,t)].name,r=f.find(e=>n.startsWith(e)&&(e===`thumb`||!n.endsWith(`metacarpal`)));r?V[r].push(e):L.z<-.01&&V.palm.push(e)}let H=b.map(()=>new s),U=()=>{C.updateMatrixWorld(!0),w.forEach((e,t)=>H[t].multiplyMatrices(e.matrixWorld,b[t]))},W=e=>{L.fromArray(F,e*3).multiplyScalar(.01),R.fromArray(I,e*3),z.set(0,0,0),B.set(0,0,0);for(let t=0;t<4;t++){let n=j.getComponent(e,t);if(!n)continue;let r=H[A.getComponent(e,t)];z.addScaledVector(ce.copy(L).applyMatrix4(r),n),B.addScaledVector(le.copy(R).transformDirection(r),n)}},G=new n;G.scale.setScalar(g.scale);let K=g.tip.clone().sub(g.wrist);G.rotation.set(Math.atan2(K.y,Math.hypot(K.x,K.z)),Math.atan2(-K.x,-K.z),0,`YXZ`);let q=e=>{let t=1;for(let n of e)W(n),z.applyMatrix4(G.matrix),t=Math.min(t,z.y-g.ground.height(z.x,z.z));return t};U(),G.updateMatrix();let ue=new o().setFromMatrixPosition(w[S.get(`middle-finger-tip`)].matrixWorld).applyMatrix4(G.matrix);G.position.copy(g.tip).sub(ue),G.updateMatrix(),G.position.y-=q(V.palm)+.0018,G.updateMatrix();for(let e of f){let t=w[S.get(e===`thumb`?`thumb-metacarpal`:`${e}-phalanx-proximal`)],n=t.quaternion.clone(),[r,i]=[-.6,.9];for(let a=0;a<9;a++){let a=(r+i)/2;e===`thumb`?t.quaternion.setFromAxisAngle(oe,a*y).multiply(n):t.quaternion.copy(n).multiply(T.setFromAxisAngle(h,-a)),U(),q(V[e])>-8e-4?r=a:i=a}}for(let e=0;e<M;e++)W(e),N.set([z.x,z.y,z.z],e*3),B.normalize(),P.set([B.x,B.y,B.z],e*3);let J=new te;J.setAttribute(`position`,new a(N,3)),J.setAttribute(`normal`,new a(P,3)),J.setAttribute(`aRest`,new a(F,3)),J.setAttribute(`aRestN`,new a(I,3));let Y=Array.from(v.getIndex().array);if(y<0)for(let e=0;e<Y.length;e+=3)[Y[e+1],Y[e+2]]=[Y[e+2],Y[e+1]];J.setIndex(Y);let X=[],Z=[],Q=[],$=[],de=(e,t)=>new o().setFromMatrixColumn(e,t).normalize();for(let e of f){let n=x[S.get(`${e}-tip`)],[r,i]=ie[e],a=new o().setFromMatrixPosition(n).multiplyScalar(100),s=de(n,0),c=de(n,1),l=c.clone().cross(s),u=0;for(let t of V[e])u=Math.max(u,L.fromArray(F,t*3).sub(a).dot(l));a.addScaledVector(l,u-(e===`thumb`?.16:.27)),X.push(new t(a.x,a.y,a.z,i)),Z.push(c),Q.push(new t(s.x,s.y,s.z,r));for(let n of e===`thumb`?[`phalanx-distal`,`phalanx-proximal`]:[`phalanx-distal`,`phalanx-intermediate`,`phalanx-proximal`]){let r=new o().setFromMatrixPosition(x[S.get(`${e}-${n}`)]).multiplyScalar(100);$.push(new t(r.x,r.y,r.z,n===`phalanx-proximal`&&e!==`thumb`?1.15:.72))}}G.geometry=J,G.material=function(t,n,i,a,o){let s=new e({color:new r(t.tone),roughness:.5});return s.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTip:{value:n},uUp:{value:i},uSide:{value:a},uKnuckle:{value:o},uOld:{value:t.old},uRed:{value:t.red??.4}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aRest, aRestN; varying vec3 vRest, vRestN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRest = aRest; vRestN = aRestN;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vRest, vRestN; uniform vec4 uTip[5], uSide[5], uKnuckle[14]; uniform vec3 uUp[5]; uniform float uOld, uRed;
      ${ee}
      float gNail, gRim, gLines, gVein, gNailTip;`).replace(`#include <map_fragment>`,`
        if(vRest.z > 1.6) discard;
        vec3 rn = normalize(vRestN);
        float backside = smoothstep(-.15, .55, rn.y);
        gNail = 0.; gRim = 0.; gNailTip = 0.;
        for(int i = 0; i < 5; i++){
          vec3 d = vRest - uTip[i].xyz;
          vec3 fwd = normalize(cross(uUp[i], uSide[i].xyz));
          float v = -dot(d, fwd)/uTip[i].w, u = dot(d, uSide[i].xyz)/uSide[i].w;
          float face = dot(rn, uUp[i]);
          if(dot(d, d) > 5. || face < .1) continue;
          // 指甲是圓角的長方形，根部有一道弧
          float e = pow(abs(u), 3.) + pow(abs(v - .5)*2., v > .5 ? 2.6 : 5.);
          float in1 = smoothstep(1., .86, e)*smoothstep(.12, .3, face);
          gNail = max(gNail, in1);
          gRim = max(gRim, smoothstep(.72, 1., e)*smoothstep(1.7, 1.05, e)*smoothstep(.12, .3, face));
          gNailTip = max(gNailTip, in1*smoothstep(.15, .07, v - u*u*.05));
        }
        float joint = 0.;
        for(int i = 0; i < 14; i++){
          float r = distance(vRest, uKnuckle[i].xyz);
          joint = max(joint, smoothstep(uKnuckle[i].w*1.9, uKnuckle[i].w*.7, r));
        }
        joint *= backside;
        float blotch = grit(vRest*1.1)*.6 + grit(vRest*2.9)*.4;
        float tip = smoothstep(-14.5, -18.2, vRest.z);
        vec3 tone = diffuseColor.rgb;
        vec3 flush = tone*vec3(1.12, .74, .68);
        tone = mix(flush, tone, smoothstep(-.3, .35, rn.y));
        tone = mix(tone, flush, clamp((joint*.8 + tip*.7 + (blotch - .45)*.8)*uRed, 0., .85));
        // 老人家的手背：青色的血管、幾塊老人斑
        gVein = pow(1. - abs(grit(vec3(vRest.x*.95, 3.7, vRest.z*.3))*2. - 1.), 7.)*backside*smoothstep(-9.5, -7., vRest.z)*uOld;
        tone = mix(tone, tone*vec3(.74, .84, .86), gVein*.75);
        float spots = smoothstep(.70, .78, grit(vRest*2.7 + 8.))*backside*smoothstep(-11.5, -8., vRest.z)*uOld;
        tone = mix(tone, tone*vec3(.74, .62, .52), spots*.6);
        // 橫的細紋：關節上最深
        float fine = grit(vec3(vRest.x*1.6, vRest.y*1.6, vRest.z*15.));
        gLines = fine*(.35 + 1.5*joint*(.5 + uOld)) + grit(vRest*26.)*.24 + grit(vec3(vRest.x*9., vRest.y*9., vRest.z*2.2))*(.12 + .8*uOld*backside);
        tone *= mix(1., .74 + .5*fine, joint*(.35 + .6*uOld));
        tone *= mix(.93, 1.06, blotch);
        vec3 nail = mix(tone*vec3(1.16, .93, .9) + .03, vec3(.80, .74, .66), gNailTip*.8);
        tone = mix(tone, nail, gNail);
        tone *= 1. - gRim*(1. - gNail)*.24;
        diffuseColor.rgb = tone;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(roughness + .1*uOld, .26, gNail);`).replace(`#include <normal_fragment_maps>`,`normal = gritBump(normal, gLines*.00026*(1. - gNail) + gVein*.0007 + gNail*.00022 - gRim*.00016, 1.);`).replace(`#include <opaque_fragment>`,`
        #if NUM_DIR_LIGHTS > 0
        {
          // 光鑽進皮膚再出來：明暗交界偏紅
          float nl = dot(normal, directionalLights[0].direction);
          vec3 wrap = vec3(.28, .13, .09);
          vec3 soft = max(vec3(0.), (nl + wrap)/(1. + wrap)) - max(0., nl);
          outgoingLight += diffuseColor.rgb*directionalLights[0].color*soft*.3183*.7;
        }
        #endif
        #include <opaque_fragment>`)},s.customProgramCacheKey=()=>`quest:hand`,s}(g,X,Z,Q,$),G.castShadow=G.receiveShadow=!0;let et=new l;return et.add(G),{group:et,wrist:G.position.clone(),dir:g.tip.clone().sub(G.position).normalize()}}export{g as t};