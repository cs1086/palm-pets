import{Ar as e,Di as t,Gn as n,Hr as r,Js as i,Qn as a,Vr as o,Ys as s,Zr as c,fr as l,nr as u,tr as d}from"./index-BBvz8zty.js";import{i as f,n as p,r as m,t as h}from"./pick-XvtYozFV.js";var g={leaf:0,drop:1,lump:2,puff:3},_={leaf:[4,6.5],drop:[1.4,1.8],lump:[1.8,3],puff:[.9,1.6]},v=4.9,y=.72,b=99,x=160;function S(e,t,n){if(e===`puff`)return b;let r=Math.max(0,t);if(e!==`leaf`)return(n+Math.sqrt(n*n+4*v*r))/(2*v);let i=r/y+.3;for(let e=0;e<6;e++){let e=(1-Math.exp(-3*i))/3,t=r+n*e-y*(i-e),a=n*Math.exp(-3*i)-y*(1-Math.exp(-3*i));i=Math.max(.05,i-t/Math.min(a,-.1))}return i}var C=class{mesh;light;ground;data;next=0;now=0;until=-1;constructor(i,a,s,u=10){this.light=i,this.ground=a;let d=new r;d.setAttribute(`position`,new l(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),d.setIndex([0,1,2,0,2,3]),this.data=[`aFrom`,`aGo`,`aLook`,`aInk`].map(t=>{let n=new o(new Float32Array(640),4);return n.setUsage(e),d.setAttribute(t,n),n});for(let e=0;e<x;e++)this.data[0].setW(e,1e9);d.instanceCount=x;let f=n(new t({transparent:!0,depthWrite:!1,side:2,toneMapped:!1,uniforms:{uNow:{value:0},uSize:{value:s}},vertexShader:`
attribute vec4 aFrom, aGo, aLook, aInk; uniform float uNow; uniform vec2 uSize;
varying vec2 vAt; varying vec4 vInk; varying float vKind, vSeed;
void main(){
  float t = uNow - aFrom.w, size = aLook.x, seed = aLook.y, age = t/aLook.z;
  vKind = aGo.w; vSeed = seed; vAt = position.xy; vInk = aInk;
  // 碰到地以後就停在那裡
  float s = min(t, aLook.w), rest = t - s;
  vec3 p = aFrom.xyz, v = aGo.xyz;
  vec3 X = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), Y = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  float tall = 1.;
  if(vKind < .5){
    float soft = (1. - exp(-3.*s))/3.;
    p += v*soft; p.y -= ${y.toFixed(2)}*(s - soft);
    p.xz += vec2(sin(s*2.1 + seed*30.) - sin(seed*30.), cos(s*1.7 + seed*50.) - cos(seed*50.))*.13;
    float a = s*(1.4 + 1.6*seed) + seed*40., b = sin(s*(2.3 + seed) + seed*9.)*1.15*smoothstep(.3, 0., rest);
    X = vec3(cos(a), 0., sin(a)); Y = vec3(-sin(a)*cos(b), sin(b), cos(a)*cos(b));
    vInk.rgb *= .62 + .5*cos(b);
    size *= smoothstep(1., .88, age);
    p.y += .006;
  } else if(vKind < 1.5){
    p += v*s; p.y -= ${v.toFixed(1)}*s*s;
    if(rest > 0.){
      // 打在地上，攤成薄薄的一小片就不見
      float k = rest/.14;
      X = vec3(1., 0., 0.); Y = vec3(0., 0., 1.); size *= 1.4 + 2.6*k; vInk.a *= max(0., 1. - k)*.7; p.y += .006;
    } else {
      // 掉得快，看到的是一道短短的線
      vec3 fly = v - vec3(0., ${(v*2).toFixed(1)}*s, 0.); float fast = length(fly);
      Y = fly/max(fast, .01); X = normalize(cross(Y, p - cameraPosition) + 1e-5);
      tall = 1. + fast*.012/size;
    }
  } else if(vKind < 2.5){
    p += v*s; p.y -= ${v.toFixed(1)}*s*s;
    float a = seed*6.28 + s*(seed - .5)*18.; vec3 q = X; X = X*cos(a) + Y*sin(a); Y = Y*cos(a) - q*sin(a);
    size *= smoothstep(1., .8, age); p.y += size*.4;
  } else {
    // 細粉衝出去馬上慢下來，散開、變淡
    float soft = (1. - exp(-3.4*s))/3.4, a = seed*6.28 + s*.3; vec3 q = X;
    p += v*soft + vec3((seed - .5)*.12, .03, .05)*s;
    X = X*cos(a) + Y*sin(a); Y = Y*cos(a) - q*sin(a);
    size *= .45 + 1.35*sqrt(clamp(age, 0., 1.)); vInk.a *= smoothstep(0., .06, age)*pow(clamp(1. - age, 0., 1.), 1.4);
  }
  // 遠到不滿一個像素的留一個像素，改成變淡
  float px = 1.1*dot(p - cameraPosition, -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]))/(projectionMatrix[1][1]*uSize.y*.5);
  if(vKind > .5 && size < px){ vInk.a *= size/px; tall *= size/px; size = px; }
  p += X*position.x*size + Y*position.y*size*tall;
  gl_Position = t < 0. || age > 1. ? vec4(2., 2., 2., 1.) : projectionMatrix*viewMatrix*vec4(p, 1.);
}`,fragmentShader:`
varying vec2 vAt; varying vec4 vInk; varying float vKind, vSeed;
void main(){
  vec3 c = vInk.rgb; float a = 1., r = length(vAt);
  if(vKind < .5){
    // 葉子：中間寬、兩頭尖，一條細細的葉脈
    float w = .5*pow(max(1. - vAt.y*vAt.y, 0.), .8)*(1. - .28*vAt.y), e = max(fwidth(vAt.x), 1e-4);
    a = 1. - smoothstep(-e, e, abs(vAt.x) - w);
    c *= 1. + .3*(1. - smoothstep(.02, .02 + e*1.5, abs(vAt.x)));
    c *= gl_FrontFacing ? 1. : .78;
  } else if(vKind < 1.5){
    a = smoothstep(1., .3, r); c *= 1. + 1.4*smoothstep(.55, 0., length(vAt - vec2(0., .4)));
  } else if(vKind < 2.5){
    float g = atan(vAt.y, vAt.x), k = r*(1.14 + .15*sin(g*3. + vSeed*20.) + .09*sin(g*5. + vSeed*50.)), e = max(fwidth(k), 1e-4);
    a = 1. - smoothstep(1. - e*1.5, 1., k);
    c *= .72 + .42*sqrt(max(1. - r*r, 0.)) + .14*sin(vAt.x*3. + vSeed*17.);
  } else {
    a = pow(max(1. - r, 0.), 1.5)*(.7 + .3*sin(vAt.x*3.7 + vSeed*40.)*sin(vAt.y*4.6 + vSeed*70.));
  }
  a *= vInk.a;
  if(a < .004) discard;
  gl_FragColor = vec4(c, a);
}`}));this.mesh=new c(d,f),this.mesh.name=`碰掉的小東西`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=u}toss(e,t){let{light:n,data:[r,i,a,o]}=this,s=n.read(t.at),{color:c,intensity:l}=n.sun,u=[c.r,c.g,c.b].map((e,t)=>s.rgb[t]+e*l*s.sun*.42/Math.PI),d=([e,t])=>e+(t-e)*Math.random(),[f,p,m]=t.wide??[0,0,0],[h,v,y]=t.go??[0,0,0],C=t.stray??0,w=()=>Math.random()*2-1;for(let n=0;n<t.n;n++){let n=this.next;this.next=(n+1)%x;let[s,c,l]=[t.at.x+w()*f,t.at.y+w()*p,t.at.z+w()*m],[T,E,D]=[h+w()*C,v+w()*C,y+w()*C],O=this.now+d(t.late??[0,0]),k=d(t.life??_[e]),A=S(e,c-this.ground(s,l),E);A<b&&(A=S(e,c-this.ground(s+T*Math.min(A,e===`leaf`?.33:3),l+D*Math.min(A,e===`leaf`?.33:3)),E));let j=t.tone[Math.random()*t.tone.length|0],M=.82+Math.random()*.36;r.setXYZW(n,s,c,l,O),i.setXYZW(n,T,E,D,g[e]),a.setXYZW(n,d(t.size),Math.random(),k,A),o.setXYZW(n,j[0]*u[0]*M,j[1]*u[1]*M,j[2]*u[2]*M,t.thick??1),this.until=Math.max(this.until,O+k)}for(let e of this.data)e.needsUpdate=!0;this.mesh.visible=!0}update(e){this.now=e,this.mesh.material.uniforms.uNow.value=e,this.mesh.visible=e<this.until}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},w=24e3,T=(e,t,n)=>e<0?0:t.reduce((t,[r,i,a])=>t+Math.sin(2*Math.PI*r*n*e)*i*Math.exp(-e/a),0),E=[[112,.9,.055],[196,.6,.042],[338,.32,.026]],D=[[286,.7,.055],[612,.5,.034],[1040,.26,.02],[1630,.12,.012]],O=[[192,.85,.062],[398,.5,.044],[786,.24,.022]],k=[[1180,.5,.018],[1930,.4,.014],[3050,.22,.01]],A=[[612,.34,.6],[617,.2,.7],[1684,.3,.42],[2815,.16,.26],[4230,.07,.14]],j=[[2310,.4,.26],[3870,.24,.17],[5480,.1,.09]],M=(e,t)=>{let n=new Float32Array(Math.round(e*w));for(let e=0;e<n.length;e++)n[e]=t(e/w);return n},N=e=>e.next()*2-1,P=(e,t,n)=>{let r=a(t,.7,w);return t=>r(N(e))*(t<0?0:s(0,.0015,t)*Math.exp(-t/n))},F={bark(e){let[t,n]=[e.range(.92,1.08),P(e,620,.012)];return u(M(.3,e=>T(e,E,t)*s(0,.003,e)+n(e)*.8),w,{peak:.26,maxPeak:.3,fadeInMs:2,fadeOutMs:20})},wood(e){let[t,n]=[e.range(.92,1.08),P(e,1500,.007)];return u(M(.24,e=>T(e,D,t)*s(0,.002,e)+n(e)*.7),w,{peak:.2,maxPeak:.24,fadeInMs:2,fadeOutMs:18})},door(e){let[t,n,r,i]=[e.range(.95,1.05),P(e,980,.009),P(e,980,.009),e.range(.15,.18)];return u(M(.46,e=>T(e,O,t)*s(0,.002,e)+n(e)*.7+(T(e-i,O,t*1.01)+r(e-i)*.7)*.8),w,{peak:.24,maxPeak:.28,fadeInMs:2,fadeOutMs:24})},stone(e){let[t,n]=[e.range(.86,1.14),P(e,2300,.004)];return u(M(.12,e=>T(e,k,t)*s(0,.001,e)+n(e)*.6),w,{peak:.15,maxPeak:.18,fadeInMs:1.5,fadeOutMs:12})},metal(e){let[t,n]=[e.range(.96,1.04),P(e,2600,.004)];return u(M(1.5,e=>T(e,A,t)*s(0,.002,e)+n(e)*.4),w,{peak:.11,maxPeak:.13,fadeInMs:2,fadeOutMs:120})},leaf(e){let t=Array.from({length:12},(t,n)=>({at:.012+n/12*.3*e.range(.8,1.2),k:e.range(.4,1)*(1-n/16),d:e.range(.012,.03),f:a(e.range(1500,3400),.9,w)}));return u(M(.46,n=>{let r=N(e);return t.reduce((e,t)=>e+t.f(r)*t.k*s(t.at,t.at+.008,n)*Math.exp(-Math.max(0,n-t.at)/t.d),0)}),w,{peak:.12,maxPeak:.15,fadeInMs:6,fadeOutMs:40})},drip(e){let t=Array.from({length:9},()=>({at:e.range(.01,.95),k:e.range(.35,1),hz:e.range(820,1700)})).sort((e,t)=>e.at-t.at);return u(M(1.1,e=>t.reduce((t,n)=>{let r=e-n.at;return r<0?t:t+Math.sin(2*Math.PI*n.hz*(1+5*r)*r)*n.k*s(0,.002,r)*Math.exp(-r/.013)},0)),w,{peak:.075,maxPeak:.09,fadeInMs:4,fadeOutMs:30})},plop(e){let[t,n]=[e.range(230,290),a(e.range(1300,1700),.8,w)],r=0;return u(M(.42,i=>(r+=2*Math.PI*(t+420*s(.01,.11,i))/w,Math.sin(r)*s(0,.004,i)*Math.exp(-i/.05)+n(N(e))*1.6*s(.015,.05,i)*Math.exp(-Math.max(0,i-.05)/.09))),w,{peak:.18,maxPeak:.22,fadeInMs:2.5,fadeOutMs:40})},puff(e){let t=d(1100,w);return u(M(.26,n=>t(N(e))*s(0,.03,n)*s(.26,.06,n)),w,{peak:.07,maxPeak:.09,fadeInMs:8,fadeOutMs:40})},snow(e){let[t,n,r]=[d(1900,w),d(240,w),e.range(.2,.28)];return u(M(.5,i=>{let a=N(e);return t(a)*.35*s(0,.05,i)*s(r+.08,.06,i)+n(a)*2.2*s(r,r+.006,i)*Math.exp(-Math.max(0,i-r)/.035)}),w,{peak:.17,maxPeak:.2,fadeInMs:8,fadeOutMs:40})},ice(e){let[t,n]=[e.range(.9,1.12),e.range(.07,.12)];return u(M(.8,e=>T(e,j,t)*s(0,.0015,e)+T(e-n,j,t*1.18)*.45),w,{peak:.085,maxPeak:.1,fadeInMs:1.5,fadeOutMs:60})}};Object.keys(F);var I=class{sound;bank=new Map;turn=0;constructor(e){this.sound=e}play(e,t=1,n=0,r=1){if(!this.sound.ready)return;let a=`${e}${this.turn++%3}`,o=this.bank.get(a);o||this.bank.set(a,o=this.sound.buffer(((e,t)=>F[e](i(t)))(e,31+this.turn%3*17),w)),this.sound.play(o,r*(.95+Math.random()*.1),t,!1,n)}};function L({from:e,dir:t},{x:n,y:r,z:i,yaw:a,w:o,h:s,d:c}){let[l,u]=[Math.cos(a),Math.sin(a)],[d,f]=[e.x-n,e.z-i],[p,m]=[0,1/0];for(let[n,i,a,h]of[[d*l-f*u,t.x*l-t.z*u,-o/2,o/2],[e.y-r,t.y,0,s],[d*u+f*l,t.x*u+t.z*l,-c/2,c/2]]){if(Math.abs(i)<1e-9){if(n<a||n>h)return 1/0;continue}let[e,t]=[(a-n)/i,(h-n)/i];p=Math.max(p,Math.min(e,t)),m=Math.min(m,Math.max(e,t))}return m<p?1/0:p}var R=(e,t)=>`r`in t?m(e,t):L(e,t),z=4.3,B=1.15,V=3.4,H=7,U=class{host;things;react;far;said={cue:``,at:-99};now=0;constructor(e,t,n,r=26){this.host=e,this.things=t,this.react=n,this.far=r}look(e,t,n=this.host.region.ground){let r=p(this.host.walker.camera,e/innerWidth,t/innerHeight);return{ray:r,land:f(r,n,this.far)}}find(e,t){return function(e,t,n){let[r,i]=[null,n];for(let n of t){let t=R(e,n.is);t<i&&([r,i]=[n,t])}return r&&{thing:r,at:h(e,i),far:i}}(e,this.things,Math.min(t+.06,this.far))}touch(e){let{host:t}=this,{is:n,cue:r}=e.thing,{at:i}=t.walker,a=()=>this.react(e);if(Math.hypot(e.at.x-i.x,e.at.z-i.z)<=z)a(),t.walker.stay();else{let[r,o]=[i.x-e.at.x,i.z-e.at.z],s=Math.hypot(r,o)||1,c=Math.min(4,Math.max(B,(t.walker.camera.position.y-e.at.y)*V)),l=`r`in n?Math.max(c,n.r+c-Math.hypot(e.at.x-n.x,e.at.z-n.z)):c;t.walker.go(e.at.x+r/s*l,e.at.z+o/s*l,()=>{t.walker.glance(e.at),a()})||a()}return this.say(r)}say(e){let{said:t,now:n}=this;return e===t.cue&&n-t.at<H||(Object.assign(t,{cue:e,at:n}),e)}update(e){this.now=e}};export{I as n,C as r,U as t};