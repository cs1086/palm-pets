import{$t as e,Gr as t,Kn as n,Si as r,Tr as i,ai as a,fi as o,ii as s,li as c,na as l,ta as u,vr as d,yr as ee}from"./index-D19H7DYw.js";import{i as te}from"./set-ml3sTAXd.js";var f=[`index-finger`,`middle-finger`,`ring-finger`,`pinky-finger`],p=[`thumb`,...f],ne={"index-finger":[.16,.3,.2,.07],"middle-finger":[.2,.36,.22,.01],"ring-finger":[.24,.4,.24,-.05],"pinky-finger":[.26,.42,.26,-.13]},re={thumb:[.66,1.25],"index-finger":[.53,1.05],"middle-finger":[.55,1.1],"ring-finger":[.52,1.05],"pinky-finger":[.42,.85]},m=new s().set(0,0,1,-.009,1,0,0,-.039,0,1,0,-.056,0,0,0,1),h=new s().makeScale(-1,1,1),[g,ie,ae]=[new u(1,0,0),new u(0,1,0),new u(0,0,1)];async function _(_){let v=await e(`${te}hand.bin`),y=v.geometry(v.header.mesh),{side:b}=_,oe=m.clone().invert(),x=v.header.joints.map(e=>new s().fromArray(e.bind).multiply(oe)).map(e=>b>0?e:e.premultiply(h).multiply(h)),S=x.map(e=>e.clone().invert()),C=new Map(v.header.joints.map((e,t)=>[e.name,t])),w=new o,T=v.header.joints.map(()=>new o);v.header.joints.forEach((e,t)=>{let n=C.get(function(e){if(e===`wrist`)return null;if(e.endsWith(`-metacarpal`))return`wrist`;let t=e.startsWith(`thumb`)?`thumb`:e.split(`-`).slice(0,2).join(`-`),n=e.slice(t.length+1);return n===`phalanx-proximal`?`${t}-metacarpal`:n===`phalanx-intermediate`?`${t}-phalanx-proximal`:n===`phalanx-distal`?t===`thumb`?`thumb-phalanx-proximal`:`${t}-phalanx-intermediate`:`${t}-phalanx-distal`}(e.name)??``),r=S[t].clone();n===void 0?w.add(T[t]):(r.premultiply(S[n].clone().invert()),T[n].add(T[t])),r.decompose(T[t].position,T[t].quaternion,T[t].scale)});let E=new r,D=(e,t,n=0)=>{let r=C.get(e);r!==void 0&&T[r].quaternion.multiply(E.setFromAxisAngle(g,-t)).multiply(E.setFromAxisAngle(ie,n*b))},O=_.curl??1;for(let e of f){let[t,n,r,i]=ne[e];D(`${e}-phalanx-proximal`,t*O,-i),D(`${e}-phalanx-intermediate`,n*O),D(`${e}-phalanx-distal`,r*O)}D(`pinky-finger-metacarpal`,.08),D(`thumb-phalanx-proximal`,.1,.05),D(`thumb-phalanx-distal`,.16);let k=y.getAttribute(`position`),A=y.getAttribute(`normal`),j=y.getAttribute(`skinIndex`),M=y.getAttribute(`skinWeight`),N=k.count,[P,F,I,L]=[new Float32Array(N*3),new Float32Array(N*3),new Float32Array(N*3),new Float32Array(N*3)],[R,z,se,ce]=[new u,new u,new u,new u],[B,V]=[new u,new u],H={palm:[]};for(let e of p)H[e]=[];for(let e=0;e<N;e++){R.fromBufferAttribute(k,e).applyMatrix4(m),z.set(A.getZ(e),A.getX(e),A.getY(e)).normalize(),b<0&&(R.x*=-1,z.x*=-1),I.set([R.x*100,R.y*100,R.z*100],e*3),L.set([z.x,z.y,z.z],e*3);let t=0;for(let n=1;n<4;n++)M.getComponent(e,n)>M.getComponent(e,t)&&(t=n);let n=v.header.joints[j.getComponent(e,t)].name,r=p.find(e=>n.startsWith(e)&&(e===`thumb`||!n.endsWith(`metacarpal`)));r?H[r].push(e):R.z<-.01&&H.palm.push(e)}let U=x.map(()=>new s),W=()=>{w.updateMatrixWorld(!0),T.forEach((e,t)=>U[t].multiplyMatrices(e.matrixWorld,x[t]))},G=e=>{R.fromArray(I,e*3).multiplyScalar(.01),z.fromArray(L,e*3),B.set(0,0,0),V.set(0,0,0);for(let t=0;t<4;t++){let n=M.getComponent(e,t);if(!n)continue;let r=U[j.getComponent(e,t)];B.addScaledVector(se.copy(R).applyMatrix4(r),n),V.addScaledVector(ce.copy(z).transformDirection(r),n)}},K=new a;K.scale.setScalar(_.scale);let q=_.tip.clone().sub(_.wrist);K.rotation.set(Math.atan2(q.y,Math.hypot(q.x,q.z)),Math.atan2(-q.x,-q.z),0,`YXZ`);let J=e=>{let t=1;for(let n of e)G(n),B.applyMatrix4(K.matrix),t=Math.min(t,B.y-_.ground.height(B.x,B.z));return t};W(),K.updateMatrix();let le=new u().setFromMatrixPosition(T[C.get(`middle-finger-tip`)].matrixWorld).applyMatrix4(K.matrix);K.position.copy(_.tip).sub(le),K.updateMatrix(),K.position.y-=J(H.palm)+.0018,K.updateMatrix();for(let e of p){let t=T[C.get(e===`thumb`?`thumb-metacarpal`:`${e}-phalanx-proximal`)],n=t.quaternion.clone(),[r,i]=[-.6,.9];for(let a=0;a<9;a++){let a=(r+i)/2;e===`thumb`?t.quaternion.setFromAxisAngle(ae,a*b).multiply(n):t.quaternion.copy(n).multiply(E.setFromAxisAngle(g,-a)),W(),J(H[e])>-8e-4?r=a:i=a}}for(let e=0;e<N;e++)G(e),P.set([B.x,B.y,B.z],e*3),V.normalize(),F.set([V.x,V.y,V.z],e*3);let Y=new ee;Y.setAttribute(`position`,new d(P,3)),Y.setAttribute(`normal`,new d(F,3)),Y.setAttribute(`aRest`,new d(I,3)),Y.setAttribute(`aRestN`,new d(L,3));let X=Array.from(y.getIndex().array);if(b<0)for(let e=0;e<X.length;e+=3)[X[e+1],X[e+2]]=[X[e+2],X[e+1]];Y.setIndex(X);let Z=[],Q=[],$=[],ue=[],de=(e,t)=>new u().setFromMatrixColumn(e,t).normalize();for(let e of p){let t=S[C.get(`${e}-tip`)],[n,r]=re[e],i=new u().setFromMatrixPosition(t).multiplyScalar(100),a=de(t,0),o=de(t,1),s=o.clone().cross(a),c=0;for(let t of H[e])c=Math.max(c,R.fromArray(I,t*3).sub(i).dot(s));i.addScaledVector(s,c-(e===`thumb`?.16:.27)),Z.push(new l(i.x,i.y,i.z,r)),Q.push(o),$.push(new l(a.x,a.y,a.z,n));for(let t of e===`thumb`?[`phalanx-distal`,`phalanx-proximal`]:[`phalanx-distal`,`phalanx-intermediate`,`phalanx-proximal`]){let n=new u().setFromMatrixPosition(S[C.get(`${e}-${t}`)]).multiplyScalar(100);ue.push(new l(n.x,n.y,n.z,t===`phalanx-proximal`&&e!==`thumb`?1.15:.72))}}K.geometry=Y,K.material=function(e,t,r,a,o){let s=new c({color:new i(e.tone),roughness:.5});return s.onBeforeCompile=i=>{Object.assign(i.uniforms,{uTip:{value:t},uUp:{value:r},uSide:{value:a},uKnuckle:{value:o},uOld:{value:e.old},uRed:{value:e.red??.4}}),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aRest, aRestN; varying vec3 vRest, vRestN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRest = aRest; vRestN = aRestN;`),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vRest, vRestN; uniform vec4 uTip[5], uSide[5], uKnuckle[14]; uniform vec3 uUp[5]; uniform float uOld, uRed;
      ${n}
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
        #include <opaque_fragment>`)},s.customProgramCacheKey=()=>`quest:hand`,s}(_,Z,Q,$,ue),K.castShadow=K.receiveShadow=!0;let et=new t;return et.add(K),{group:et,wrist:K.position.clone(),dir:_.tip.clone().sub(K.position).normalize()}}export{_ as t};