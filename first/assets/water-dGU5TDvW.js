import{Bn as e,Ei as l,Ki as n,Xr as r,gr as i,qi as a,tn as o,vr as s}from"./index-BJEouhH7.js";import{h}from"./duel-g6OrAfTD.js";import{t}from"./sim-BJB_J90y.js";var u=10,d=.0014,f=new n,p=class{mesh;kit;rings=Array.from({length:u},()=>new a(0,0,9,0));at=0;u;constructor(f,p=new s(.012,.017,.028),m=.3){this.kit=f;let{arena:c}=f;this.u={uPool:{value:new a(0,0,0,0)},uRing:{value:this.rings},uTime:{value:0},uSky:{value:p},uMud:{value:m},uMoon:{value:new a(0,-1,0,1)},uMoonLit:{value:0},uGlow:{value:new n},uPet:{value:c.spheres},tNight:c.night,uNight:c.glow,uSpark:{value:o.at},uSparkLit:{value:o.color},uKeyDir:{value:c.key.position.clone().normalize()},uKeyLit:{value:new n},uRimDir:{value:c.rim.position.clone().normalize()},uRimLit:{value:new n}},this.mesh=new r(f.keep(new i(t-.004,64).rotateX(-Math.PI/2)),f.keep(new l({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:this.u,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec3 vAt; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vAt = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
        varying vec3 vAt; uniform float uTime, uMud, uMoonLit;
        uniform vec4 uMoon, uPool, uRing[${u}], uPet[6], uSpark; uniform vec3 uSky, uGlow, uSparkLit, uKeyDir, uKeyLit, uRimDir, uRimLit;
        ${h} ${e.split(`vec3 gritBump`)[0]}
        float glint(vec3 N, vec3 V, vec3 L){ float h = max(dot(N, normalize(L + V)), 0.); return pow(h, 420.)*.7 + pow(h, 70.)*.05; }
        void main(){
          vec2 p = vAt.xz;
          // 沿著沙面的高低漫開，邊緣彎彎曲曲
          float far = length(p - uPool.xy) + (grit(vec3(p*34., 1.)) - .5)*.075 + (grit(vec3(p*130., 3.)) - .5)*.016;
          float wet = smoothstep(uPool.z, uPool.z - .009, far)*uPool.w;
          if(wet < .01) discard;
          vec2 slope = vec2(grit(vec3(p*120., uTime*1.1)) - .5, grit(vec3(p*120. + 40., uTime*1.1)) - .5)*.05;
          float crest = 0.;
          for(int i = 0; i < ${u}; i++){
            vec4 r = uRing[i]; if(r.w <= 0.) continue;
            vec2 d = p - r.xy; float l = length(d), x = (l - r.z*.24)/.0062;
            crest += exp(-x*x*.2)*r.w*exp(-r.z*1.5);
            slope += d/max(l, 1e-4)*sin(x*2.2)*exp(-x*x*.16)*r.w*exp(-r.z*2.6);
          }
          // 水的邊緣被表面張力拉起來，會亮一條細線
          float lip = smoothstep(.0, .009, uPool.z - far)*smoothstep(.02, .009, uPool.z - far);
          slope += normalize(p - uPool.xy + 1e-5)*lip*.34;
          vec3 N = normalize(vec3(-slope.x, 1., -slope.y)), V = normalize(cameraPosition - vAt);
          float nv = clamp(dot(N, V), 0., 1.), F = mix(.07, .16, uMud) + .84*pow(1. - nv, 4.2);
          vec3 R = reflect(-V, N); float m = dot(R, uMoon.xyz); R.y = max(abs(R.y), .015); R = normalize(R);
          vec3 sky = min(nightAt(R), vec3(5.)) + uSky*(.35 + .65*R.y);
          // 月亮的倒影：漣漪一來就碎成一片一片
          sky += uMoonLit*vec3(1., .9, .68)*(smoothstep(uMoon.w, uMoon.w + (1. - uMoon.w)*.3, m)*(5.4 - 1.5*grit(vec3(R.xz*60., 8.))) + .5*exp((m - 1.)*260.));
          // 兩隻的倒影：身體各三顆球，朝光的那一側亮一點
          for(int i = 0; i < 6; i++){
            vec3 o = uPet[i].xyz - vAt; float b = dot(o, R), c = dot(o, o) - b*b, r = uPet[i].w*1.12;
            if(b < 0. || c > r*r) continue;
            vec3 n = normalize(R*(b - sqrt(r*r - c)) - o);
            vec3 coat = vec3(.075, .05, .034)*(uKeyLit*max(dot(n, uKeyDir), 0.)*.32 + uRimLit*max(dot(n, uRimDir), 0.)*.3 + .16);
            sky = mix(sky, coat, smoothstep(r*r, r*r*.72, c));
          }
          vec3 to = uSpark.xyz - vAt; float d2 = dot(to, to);
          vec3 lamp = min(uSparkLit/max(d2, 6e-4), vec3(3.));
          vec3 c = sky*F + (uKeyLit*glint(N, V, uKeyDir) + uRimLit*glint(N, V, uRimDir) + lamp*glint(N, V, to/sqrt(max(d2, 1e-8))))*1.4 + (lamp*.004 + (uKeyLit*.004 + uRimLit*.002)*uMud)*vec3(.8, .82, .66)*(1. - F);
          // 海自己會亮：浪頭和水邊的浮游生物被攪動了，一點一點地發光
          if(uGlow.b > 0.){
            float speck = pow(gritHash(floor(vec3(p*1500., uTime*.7))), 9.), swirl = grit(vec3(p*46. + vec2(uTime*.2, 0.), uTime*.35));
            float stir = crest*2.6 + lip*.8 + .05*smoothstep(.5, .8, swirl);
            c += uGlow*stir*(.32 + .7*swirl + 3.2*speck);
          }
          // 泡在水裡的沙深一點，斜著看就只看得到倒影
          float a = mix(uMud, .95, F);
          gl_FragColor = vec4(c*wet, a*wet);
        }`}))),this.mesh.position.y=d,this.mesh.renderOrder=5,f.add(this.mesh)}flood(e,l,n,r=1){this.u.uPool.value.set(e,l,n,r),this.mesh.visible=n>.004&&r>.01}moon(e,l,n,r){if(this.u.uMoonLit.value=r,r<=0)return;let i=this.kit.camera.position;f.set(e-i.x,i.y-d,l-i.z),this.u.uMoon.value.set(0,0,0,Math.cos(n/f.length())),f.normalize(),this.u.uMoon.value.x=f.x,this.u.uMoon.value.y=f.y,this.u.uMoon.value.z=f.z}glow(e,l){this.u.uGlow.value.set(e.r,e.g,e.b).multiplyScalar(l)}ripple(e,l,n=1){this.rings[this.at++%u].set(e,l,0,n*.42)}step(e){if(!this.mesh.visible)return;this.u.uTime.value+=e;for(let l of this.rings)l.w>0&&(l.z+=e)>2.4&&(l.w=0);let{key:l,rim:n}=this.kit.arena;this.u.uKeyDir.value.copy(l.position).normalize(),this.u.uKeyLit.value.set(l.color.r,l.color.g,l.color.b).multiplyScalar(l.intensity),this.u.uRimLit.value.set(n.color.r,n.color.g,n.color.b).multiplyScalar(n.intensity)}sweep(){this.flood(0,0,0,0),this.u.uMoonLit.value=0,this.u.uGlow.value.set(0,0,0);for(let e of this.rings)e.w=0}};export{p as n,d as t};