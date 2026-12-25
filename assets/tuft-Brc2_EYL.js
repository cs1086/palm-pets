import{Br as h,Co as T,Do as re,Eo as G,Fi as i,Ir as a,Jr as o,Lr as s,Ni as c,Oo as l,Pi as u,To as d,Wr as f,cr as p,di as m,er as e,gn as g,hi as _,ii as v,kr as y,mi as b,or as x,pi as S,pr as C,sr as w,vn as t,yr as E}from"./index-DvhZeniN.js";import{a as D,f as ee,h as te,m as ne,p as n}from"./shell-CKwG0sj2.js";var ie=.835,O=-2.1,k=2.16,A=[-1.31,1.2],j=.3,M={w:1.72,l:4.46},N=0,ae=1,P=2,F=3,I=4,L=5,R=6,oe=7,z=8,B=9,V=10,H=11,U=12,W=`#e2a20f`,se=new c(0,.7,0),r={door:[0,.25,1,.25],[B]:[0,0,1,.25],[V]:[0,.5,.5,.25],[H]:[.5,.5,.5,.25],[U]:[0,.75,1,.25]},ce=`
uniform sampler2D tText; uniform float uNight, uWink; uniform vec2 uScape;
float gCoat, gMirror; vec3 gGlow;
${n}
float inside(vec4 e){ return min(max(max(e.x, e.y), max(e.z, e.w)), 0.) + length(max(e + .035, 0.)) - .035; }`,le=`
  float kind = floor(vUv2.x + .5);
  vec3 q = vAt;
  float wide = abs(q.x);
  gCoat = 0.; gMirror = 0.; gGlow = vec3(0.);
  // 字在圖上的哪裡：車門上的照位置算，其他的跟著自己的貼圖座標
  vec2 at = vec2(clamp((vUv2.x - kind)/.4, 0., 1.), vUv2.y);
  vec2 door = vec2((q.x > 0. ? .1 - q.z : q.z + .72)/.82, (.84 - q.y)/.205);
  bool onDoor = kind < .5 && wide > .7 && door.x > 0. && door.x < 1. && door.y > 0. && door.y < 1.;
  vec4 cell = onDoor ? vec4(${r.door.join(`, `)}) : kind == ${B}. ? vec4(${r[B].join(`, `)}) : kind == ${V}. ? vec4(${r[V].join(`, `)}) : kind == ${H}. ? vec4(${r[H].join(`, `)}) : vec4(${r[U].join(`, `)});
  vec2 tu = cell.xy + (onDoor ? door : at)*cell.zw;
  vec3 ink = texture2D(tText, vec2(tu.x, 1. - tu.y)).rgb;
  float dust = smoothstep(.62, .16, q.y)*(.35 + .65*mCloud(q*vec3(2.2, 5., 2.2))) + .05;
  float px = fwidth(q.x) + fwidth(q.y) + fwidth(q.z);
  if(kind < 1.5){
    float glass = 9.;
    if(kind > .5){
      // 側面的窗：前後兩片，中間一根柱子，後面一小塊三角窗
      float h = (q.y - .915)/.43;
      float za = -1. + .64*h, zc = 1.42 - .58*h;
      glass = min(inside(vec4(za + .085 - q.z, q.z - .165, .955 - q.y, q.y - 1.312)), inside(vec4(.245 - q.z, q.z - zc + .2, .955 - q.y, q.y - 1.312)));
    } else {
      float hub = length(q.zy - vec2(q.z < 0. ? ${A[0].toFixed(2)} : ${A[1].toFixed(2)}, ${j.toFixed(2)}));
      if(wide > .6 && hub < .336) discard;
      float seam = 9.;
      if(wide > .7 && q.y > .25){
        seam = min(abs(q.z + .8), abs(q.z - .205));
        seam = min(seam, q.y > .64 ? abs(q.z - .999) : q.z < 1.2 ? abs(hub - .395) : 9.);
        if(q.z > -.8 && q.z < .86) seam = min(seam, abs(q.y - .268));
      } else if(q.y > .6){
        if(q.z < -1.03) seam = abs(wide - .655);
        if(wide < .655) seam = min(seam, abs(q.z + 1.03));
        if(q.z > 1.5) seam = min(seam, abs(wide - .64));
        if(wide < .64) seam = min(seam, abs(q.z - 1.5));
      }
      diffuseColor.rgb *= 1. - .82*(1. - smoothstep(.0024, .0034 + px, seam))*min(1., .006/max(px, .001));
      if(onDoor) diffuseColor.rgb *= ink;
    }
    if(glass < 0.) kind = ${P}.;
    else if(glass < .017) kind = ${F}.;
    else {
      diffuseColor.rgb = mix(diffuseColor.rgb*(.92 + .12*mNoise(q*1.7)), vec3(.27, .23, .17), dust*.62);
      rough = .36 + dust*.5; gCoat = 1. - dust;
    }
  }
  if(kind == ${P}.){
    // 玻璃後面暗暗的，看得到椅背和頭枕的影子
    float seat = smoothstep(.03, -.02, min(length((q.zy - vec2(-.12, 1.07))*vec2(1., .8)) - .1, length((q.zy - vec2(.78, 1.06))*vec2(1., .8)) - .11));
    // 從側面看得到對面那扇窗外的光，椅背與頭枕是擋在中間的黑影
    diffuseColor.rgb = mix(vec3(.02, .023, .022)*(1. + 1.4*smoothstep(1.3, .95, q.y)), mix(vec3(.028, .03, .029), vec3(.058, .064, .062), smoothstep(.95, 1.22, q.y))*(1. - .72*seat), step(.5, wide));
    rough = .06; gMirror = .07;
  } else if(kind == ${F}.){ diffuseColor.rgb = mix(vec3(.028), vec3(.2, .17, .13), dust*.45); rough = .62; gCoat = .35; }
  else if(kind == ${I}.){ diffuseColor.rgb = vec3(.16); rough = .2; gMirror = .62; }
  else if(kind == ${L}.){
    // 大燈：一條一條的直紋，後面是亮亮的反光碗
    diffuseColor.rgb = vec3(.34, .35, .34)*(.65 + .35*sin(q.x*420.)*min(1., .003/max(px, .0005))); rough = .1; gMirror = .22;
    gGlow = vec3(1., .93, .78)*(1.4 + .9*sin(q.x*420.)*min(1., .003/max(px, .0005)))*uWink;
  } else if(kind == ${R}.){
    diffuseColor.rgb = vColor.rgb*(.75 + .25*sin(q.x*300. + q.z*300.)*min(1., .003/max(px, .0005))); rough = .14; gMirror = .06;
    // 打招呼的時候只有橘色的方向燈會亮，煞車燈不亮
    gGlow = diffuseColor.rgb*step(.7, vColor.r)*step(vColor.b, .1)*1.9*uWink;
  } else if(kind == ${oe}.){
    vec2 d = q.zy - vec2(q.z < 0. ? ${A[0].toFixed(2)} : ${A[1].toFixed(2)}, ${j.toFixed(2)});
    float r = length(d), slot = smoothstep(.35, .55, cos(atan(d.y, d.x)*10.))*smoothstep(.095, .105, r)*smoothstep(.152, .142, r);
    diffuseColor.rgb = mix(vec3(.42, .42, .4), vec3(.03), slot)*(1. - dust*.35); rough = .34; gMirror = .3*(1. - slot);
  } else if(kind == ${z}.){ diffuseColor.rgb = vColor.rgb*(.8 + .5*mCloud(q*9.)); rough = .92; }
  else if(kind == ${B}. || kind == ${H}.){
    bool text = vUv2.y > -.5;
    vec3 c = text ? ink : vec3(1., .88, .56);
    diffuseColor.rgb = c*(kind == ${B}. ? .82 : .3); rough = .4; gCoat = .6;
    gGlow = kind == ${B}. ? c*c*mix(.12, .62, uNight) : ink*ink*mix(.7, 1.2, uNight);
  } else if(kind > 9.5){ diffuseColor.rgb = ink*(1. - dust*.35); rough = .5; gCoat = .4; }`,ue=`
  vec3 seen = scape(wr)*vColor.a;
  float fres = pow(1. - facing, 5.);
  outgoingLight += seen*(gMirror > 0. ? gMirror + (1. - gMirror)*fres : gCoat*(.04 + .8*fres)) + gGlow;`;function K(e,t,n,r,i,a,o){let s=new c(...o).normalize(),l=[[n,0,1],[r,1,1],[i,1,0],[a,0,0]].map(([n,r,i])=>e.vertex(new c(...n),s,t+r*.4,i,`#ffffff`,1));e.tri(l[0],l[1],l[2]),e.tri(l[0],l[2],l[3])}function de(e,t,n,r={}){let i=new g,a=function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=`"PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`;t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#ffffff`,t.fillRect(0,0,512,512),t.fillStyle=`#fff1c4`,t.fillRect(0,0,512,128),t.fillStyle=`#a5130c`,t.font=`900 100px ${n}`;for(let[e,n]of[...`計程車`].entries())t.fillText(n,118+e*138,68);t.fillStyle=`#5a120c`,t.font=`800 62px ${n}`,t.fillText(`金穗車行`,256,170),t.font=`600 25px ${n}`,t.fillText(`招手就停　慢慢開`,256,222),t.fillStyle=`#efeee8`,t.fillRect(0,256,256,128),t.strokeStyle=`#b9241a`,t.lineWidth=5,t.strokeRect(8,264,240,112),t.fillStyle=`#b9241a`,t.font=`800 74px "DIN Condensed", "Arial Narrow", "Roboto Condensed", sans-serif`,t.fillText(`T0-088`,128,324),t.fillStyle=`#140605`,t.fillRect(256,256,256,128),t.fillStyle=`#ff5a38`,t.font=`900 92px ${n}`,t.fillText(`空車`,384,324),t.fillStyle=`#1b4f96`,t.fillRect(0,384,512,128),t.fillStyle=`#f4f3ee`,t.font=`800 58px ${n}`,t.fillText(`計程車`,330,422),t.fillText(`招呼站`,330,480),t.beginPath(),t.moveTo(34,470);for(let[e,n]of[[34,446],[58,438],[78,414],[138,414],[160,438],[186,446],[186,470]])t.lineTo(e,n);t.closePath(),t.fill(),t.fillRect(94,400,30,12),t.fillStyle=`#1b4f96`,t.fillRect(84,420,24,17),t.fillRect(113,420,24,17);for(let e of[70,150])t.fillStyle=`#1b4f96`,t.beginPath(),t.arc(e,470,17,0,7),t.fill(),t.fillStyle=`#f4f3ee`,t.beginPath(),t.arc(e,470,11,0,7),t.fill();let r=new p(e);return r.colorSpace=S,r.minFilter=s,r.anisotropy=4,r}(),o={value:0},u={value:0},f=te(i,{rough:.5,head:ce,paint:le,late:ue,uniforms:{tText:{value:a},uNight:o,uWink:u,uScape:{value:r.scape??[.12,.1]}}}),m=new h(function(e){let t=new ee,n=(e,n,r,i,a=se,o=!1)=>t.sheet(e,n,i,o,[r,0],a),r=e=>(e(1),e(-1)),i=(e,t,n)=>T((n-Math.abs(e-t))/n),a=e=>(e<-1?d(.775,.9,l(-2.6,-.9,e)):e>1.36?d(.925,.9,(e-1.36)/.8):d(.9,.925,(e+1)/2.36))-.035*(1-Math.sqrt(1-i(e,O,.07)**2))-.02*(1-Math.sqrt(1-i(e,k,.05)**2)),o=e=>{let t=Math.max(i(e,O,.17),i(e,k,.15));return ie-.1*(1-Math.sqrt(1-t*t))-.02*(e/2.15)**2},s=e=>{let[t,n]=[o(e),a(e)];return[[t-.07,.185,.3],[t-.016,.245,.5],[t,.37,.72],[t+.004,.574,.9],[t-.004,.592,.9],[t-.02,n-.075,1],[t-.031,n-.022,1],[t-.052,n+.002,1],[t-.1,n+.011,1],[t*.62,n+.027,1],[t*.3,n+.035,1],[0,n+.037,1]]},u=[O,-2.088,-2.065,-2.0300000000000002,-1.985,-1.9300000000000002,-1.8,-1.55,-1.31,-1.07,-.8,-.45,0,.45,.8,1,1.2,1.4,1.6,1.8,2.0100000000000002,2.06,2.1100000000000003,2.14,k];r(e=>n(11,u.length-1,N,(t,n,r)=>{let i=u[Math.round(n*(u.length-1))],[a,o,c]=s(i)[Math.round(t*11)];return r.set(a*e,o,i),[W,c]}));for(let[e,t]of[[O,-1],[k,1]])n(10,4,N,(n,r,i)=>{let[s,c]=[o(e),a(e)],l=d(-s,s,n);return i.set(l,d(.2,c+.034*(1-(l/s)**2),r),e+t*.004),[W,.55+.4*r]});for(let e of A)r(r=>{n(14,1,z,(t,n,i)=>{let a=d(-.12,Math.PI+.12,t);return i.set(r*d(o(e)-.007,.5,n),j+Math.sin(a)*.342,e+Math.cos(a)*.342),[`#0c0b0a`,.12]},new c(r*.7,9,e)),n(14,1,z,(t,n,i)=>{let a=t*Math.PI*2;return i.set(r*.5,Math.max(.045,j+Math.sin(a)*.52*n),e+Math.cos(a)*.52*n),[`#070706`,.08]},new c(0,j,e)),t.sheet(18,5,(t,n,i)=>{let[a,s]=[d(-.13,Math.PI+.13,t),n*Math.PI*2],c=.34+Math.cos(s)*.009;return i.set(r*(o(e)+.001+Math.sin(s)*.007),j+Math.sin(a)*c,e+Math.cos(a)*c),[W,.75]},!1,[F,0],new c(r*.83,j,e));let i=(t,i,a,o)=>n(28,i.length-1,t,(t,n,s)=>{let[c,l]=i[Math.round(n*(i.length-1))],u=t*Math.PI*2;return s.set(r*(.742+l),j+Math.sin(u)*c,e+Math.cos(u)*c),[a,o]},new c(r*.72,j,e),!0);i(z,[[.18,-.085],[.272,-.083],[.294,-.062],[.3,-.02],[.3,.03],[.292,.062],[.262,.078],[.21,.076],[.192,.062]],`#1b1a19`,.5),i(oe,[[.194,.064],[.182,.05],[.165,.046],[.125,.057],[.085,.064],[.062,.066],[.056,.08],[.036,.088],[.001,.09]],`#ffffff`,.7)});let f=(e,r)=>{let[i,a,o]=[.849,.19,Math.abs(e)+.095],s=r<0?1.75:1.68,l=[];for(let e of[s,s+.1])l.push([i,e,1,0]);for(let e=0;e<=7;e++){let t=e/7*(Math.PI/2);l.push([i-a+Math.cos(t)*a,o-a+Math.sin(t)*a,Math.cos(t),Math.sin(t)])}for(let e of[.42,.2,0])l.push([e,o+.016*(1-(e/.65)**2),0,1]);let u=[...l,...l.slice(0,-1).reverse().map(([e,t,n,r])=>[-e,t,-n,r])],f=(e,t)=>n(u.length-1,t.length-1,e,(e,n,i)=>{let[a,o,s,c]=u[Math.round(e*(u.length-1))],[l,d,f]=t[Math.round(n*(t.length-1))];return i.set(a+s*l,d,(o+c*l)*r),[`#ffffff`,f]},new c(0,.45,0));f(F,[[-.09,.335,.3],[-.012,.342,.4],[.008,.365,.6],[.012,.44,.8],[.01,.522,.9],[-.006,.548,1],[-.09,.556,.7]]),f(I,[[.012,.442,.9],[.0185,.447,.9],[.0185,.466,1],[.012,.471,1]]),n(12,1,F,(e,t,n)=>{let i=d(-.72,.72,e);return n.set(i,d(.19,.37,t),(o-.1-.05*(i/.72)**4)*r),[`#ffffff`,.35]}),function(e,t,n,r,i){let[a,o]=[.165,.078];K(e,V,[t-i*a,n-o,r],[t+i*a,n-o,r],[t+i*a,n+o,r],[t-i*a,n+o,r],[0,0,i])}(t,0,.452,(o+.034)*r,r)};f(O,-1),f(k,1);let p=(e,t,r,i,a,o,s,l=`#ffffff`,u=.9)=>{let d=new c((t+r)/2,(i+a)/2,(o+s)/2),f=new c((r-t)/2,(a-i)/2,(s-o)/2);for(let t of[0,1,2])for(let r of[-1,1])n(1,1,e,(e,n,i)=>{let a=[0,0,0];return a[t]=r,a[(t+1)%3]=e*2-1,a[(t+2)%3]=n*2-1,i.set(d.x+a[0]*f.x,d.y+a[1]*f.y,d.z+a[2]*f.z),[l,u]},d)},m=(e,n,r,i=`#ffffff`,a=5)=>{let[o,s,l]=[new c,new c,new c];t.sheet(a,n.length-1,(e,t,a)=>{let c=Math.round(t*(n.length-1));o.subVectors(n[Math.min(n.length-1,c+1)],n[Math.max(0,c-1)]).normalize(),s.set(0,1,0),Math.abs(o.y)>.9&&s.set(1,0,0),s.cross(o).normalize(),l.crossVectors(o,s);let u=e*Math.PI*2;return a.copy(n[c]).addScaledVector(s,Math.cos(u)*r).addScaledVector(l,Math.sin(u)*r),[i,.9]},!0,[e,0])};p(F,-.365,.365,.585,.742,-2.109,-2.085,`#ffffff`,.35);for(let e=0;e<6;e++)p(e===0||e===5?I:F,-.365,.365,.586+e*.03,.594+e*.03,-2.121,-2.105);p(I,-.038,.038,.635,.692,-2.127,-2.1149999999999998),r(e=>{let[t,r]=[Math.min(e*.375,e*.665),Math.max(e*.375,e*.665)];p(I,t,r,.582,.746,-2.1109999999999998,-2.085),n(6,3,L,(e,n,i)=>{let[a,o]=[d(t+.01,r-.01,e),d(.592,.736,n)];return i.set(a,o,-2.1149999999999998-.016*(1-(e*2-1)**4)*(1-(n*2-1)**4)),[`#ffffff`,1]});let i=(t,r,i,a,s)=>n(6,1,R,(n,c,l)=>{let u=d(t,r,n**1.6);return l.set(e*(o(u)+.006),d(i,a,c),u+(t<0?-.004:.004)),[s,1]});i(O,-1.9000000000000001,.592,.732,`#f08a16`);for(let[t,n,r,i,a]of[[.335,.7,.6,.67,`#8c0f0a`],[.5,.7,.675,.785,`#8c0f0a`],[.335,.41,.675,.785,`#cfcdc4`],[.415,.495,.675,.785,`#f08a16`]])p(R,Math.min(e*t,e*n),Math.max(e*t,e*n),r,i,2.156,2.182,a,1);i(k,2,.6,.785,`#8c0f0a`)}),p(F,-.33,.33,.6,.785,k,2.172,`#ffffff`,.6),p(I,-.71,.71,.79,.799,k,2.176),p(I,-.07,.07,.7,.72,2.172,2.184),m(I,[new c(.5,.235,1.9),new c(.5,.232,2.2),new c(.5,.225,2.27)],.021);let[h,g,_]=[.905,.925,1.345],v=e=>d(.757,.603,e)+.014*Math.sin(Math.PI*e);r(e=>{n(12,8,ae,(t,n,r)=>{let i=d(.9,_,n),a=(i-.915)/.43;return r.set(e*v(n),i,d(-1+.64*a,1.42-.58*a,t)),[W,1]});let t=[];for(let n=0;n<=5;n++)t.push(new c(e*(v(n/5)+.004),d(h,_,n/5),d(-1.005,-.365,n/5)));for(let n=1;n<6;n++)t.push(new c(e*(v(1)+.008),_+.004,d(-.365,.845,n/6)));for(let n=5;n>=0;n--)t.push(new c(e*(v(n/5)+.004),d(g,_,n/5),d(1.425,.845,n/5)));m(F,t,.0075),p(F,Math.min(e*.836,e*.85),Math.max(e*.836,e*.85),.475,.515,-.94,.84);for(let t of[.04,.83])p(I,Math.min(e*.812,e*.838),Math.max(e*.812,e*.838),.762,.786,t-.06,t+.06);p(F,Math.min(e*.77,e*.83),Math.max(e*.77,e*.83),.955,.985,-.76,-.7),n(6,6,F,(t,n,r)=>{let[i,a]=[(t-.5)*2,(n-.5)*2],o=Math.sqrt(Math.max(0,1-i**4))*Math.sqrt(Math.max(0,1-a**4));return r.set(e*(.905+i*.085),.995+a*.052,-.73-.05*o),[`#ffffff`,1]},new c(e*.9,1,-.6)),n(1,1,I,(t,n,r)=>(r.set(e*(.905+(t-.5)*.155),.995+(n-.5)*.092,-.728),[`#ffffff`,1]),new c(e*.9,1,-.9))});let y=(e,t)=>.05*(1-Math.abs(e)**3)*t**4,b=(e,t,n)=>n.set(e*d(.735,.592,t),d(h,_,t)+y(e,t),d(-1,-.36,t)-.072*(1-e*e)*(1-.35*t)),x=(e,t,n)=>n.set(e*d(.735,.592,t),d(g,_+.003,t)+y(e,t),d(1.42,.84,t)+.05*(1-e*e));for(let e of[b,x]){n(10,5,P,(t,n,r)=>(e(t*2-1,n,r),[`#ffffff`,1]));let t=[],r=(n,r)=>t.push(e(n,r,new c).add(new c(0,.002,e===b?-.003:.003)));for(let e=0;e<=10;e++)r(-.97+e*.194,.035);for(let e=1;e<=4;e++)r(.97,.035+e*.235);for(let e=1;e<=10;e++)r(.97-e*.194,.975);for(let e=1;e<=4;e++)r(-.97,.975-e*.235);m(F,t,.0105)}n(10,1,F,(e,t,n)=>{let r=d(-.66,.66,e);return n.set(r,.938-t*.004,d(-1.02,-1.1,t)-.06*(1-(r/.735)**2)),[`#ffffff`,.6]},new c(0,0,-1));for(let e of[-.52,.06])m(F,[0,.33,.66,1].map(t=>b((e+t*.46)/.72,.05+t*.045,new c).add(new c(0,.012,-.012))),.006);n(12,8,N,(e,t,n)=>{let r=e*2-1;return n.set(r*.605,_+.05*(1-Math.abs(r)**3)+.012*Math.sin(t*Math.PI),d(-.365-.047*(1-r*r),.845+.05*(1-r*r),t)),[W,1]}),m(F,[new c(-.62,.95,-1.12),new c(-.66,1.3,-1.02),new c(-.7,1.72,-.9)],.0028,`#ffffff`,4);{let[e,n,r,i]=[1.408,.18,.105,-.05];p(F,-.2,.2,e-.018,e,i-.09,i+.09),t.sheet(24,7,(t,a,o)=>{let s=t*Math.PI*2,[c,l]=[Math.cos(s),Math.sin(s)],u=1/(Math.abs(c)**8+Math.abs(l)**8)**(1/8),d=a<.75?a/.75:1,f=a<.75?1:1-(a-.75)/.25*.999,p=(1-.1*d)*f*(a>.6&&a<.75?.985:1);return o.set(c*u*n*p,e+r*(d-.03*(1-f))+(a>=.75?.005*(1-f):0),i+l*u*.07*p),[`#ffffff`,1]},!0,[B,-1],new c(0,e+.05,i));for(let n of[-1,1])K(t,B,[-n*.155,e+.012,i+n*.0715],[n*.155,e+.012,i+n*.0715],[n*.146,e+r-.012,i+n*.0655],[-n*.146,e+r-.012,i+n*.0655],[0,.1,n])}{let e=b(-.42,.13,new c),n=new c(0,.56,-.83),r=(t,r)=>[e.x+t,e.y+r*.83+n.y*.004,e.z+r*.56+n.z*.004-(e.x+t)*.02];K(t,H,r(.085,0),r(-.085,0),r(-.085,.085),r(.085,.085),[0,.56,-.83])}if(e){let n=(t,n,r)=>{let[i,a]=[Math.cos(e.turn),Math.sin(e.turn)];return new c(e.x+t*i+r*a,n,e.z-t*a+r*i)};m(I,[n(0,0,0),n(0,1.2,0),n(0,2.42,0)],.024,`#ffffff`,8),t.sheet(14,3,(e,t,r)=>{let[i,a]=[[.17,0],[.16,.05],[.05,.075],[.02,.08]][Math.round(t*3)];return r.copy(n(Math.cos(e*6.2832)*i,a,Math.sin(e*6.2832)*i)),[`#8d8981`,.7]},!0,[z,0],new c(e.x,0,e.z));for(let e of[-1,1]){let r=(t,r,i=e*.03)=>n(e*t,r,i).toArray();K(t,U,r(-.4,2.12),r(.4,2.12),r(.4,2.32),r(-.4,2.32),n(0,0,e).sub(n(0,0,0)).toArray())}let r=[[-.4,2.12],[.4,2.12],[.4,2.32],[-.4,2.32],[-.4,2.12]];for(let e=0;e<4;e++)t.sheet(1,1,(t,i,a)=>{let[o,s]=[r[e],r[e+1]];return a.copy(n(d(o[0],s[0],t),d(o[1],s[1],t),(i-.5)*.06)),[`#ffffff`,.9]},!1,[I,0],n(0,2.22,0))}return t.build()}(r.sign??null),f);m.castShadow=m.receiveShadow=!0;let _=ne(2.5,5.3,.74),v=new y;v.add(m,_.mesh),v.position.copy(t),v.rotation.y=n;let b=t.clone().add(new c(0,1.1,0)),x=r.sign?new c(r.sign.x,0,r.sign.z).applyAxisAngle(new c(0,1,0),n).add(t):null,C=0,w=9,E=e=>l(0,.03,e)*l(.24,.13,e);return{group:v,hit:e=>D(e,t,n,[M.w+.1,1.55,M.l])||!!x&&D(e,x,n+r.sign.turn,[.9,2.45,.4]),hail:()=>void(w=0),update(t){w<1&&(w+=t,u.value=E(w)+E(w-.32)),(C-=t)>0||(C=1.2,e.ambient(b,i),o.value=e.lampK.value)},dispose(){m.geometry.dispose(),f.dispose(),a.dispose(),_.dispose()}}}var q=`
/** 風往東南吹。一道一道的陣風往前跑：x 是現在這裡被壓得多低（0–1），y 是細碎的抖動 */
const vec2 WIND = vec2(.84, .54);
vec2 windAt(vec2 p){
  vec2 q = vec2(dot(p, WIND), dot(p, vec2(-WIND.y, WIND.x)));
  float a = textureLod(tNoise, vec2(q.x*.0098 - uTime*.027, q.y*.0044 + uTime*.0016), 0.).r;
  float b = textureLod(tNoise, vec2(q.x*.029 - uTime*.088, q.y*.0125 + .37), 0.).g;
  float g = smoothstep(.36, .8, a*.64 + b*.36);
  // 火車帶過去的那一陣風：中心、強度、離鐵路多遠
  float train = uGust.w*exp(-pow((p.x - uGust.x)/uGust.y, 2.))*exp(-abs(p.y - uGust.z)*.085);
  // 手指撥過的那一叢（stir.ts）
  vec2 hand = p - uPoke.xy;
  g = clamp(g + train + uPoke.w*exp(-dot(hand, hand)*uPoke.z), 0., 1.7);
  return vec2(g, sin(uTime*5.1 + p.x*2.3 + p.y*1.7)*.5 + sin(uTime*7.7 + p.x*3.9 - p.y*2.9)*.5);
}`,J=`
uniform sampler2D tShade, tNoise; uniform vec4 uShadeBox, uShadowAt, uGust, uPoke; uniform vec3 uHaze, uHazeSun, uToSun, uSunC; uniform float uHazeK, uLamp, uTime, uFlick;
uniform vec4 uBulbAt[8]; uniform vec3 uBulbC[8];
${t}
/** 空氣：越遠越接近天邊的顏色，朝著太陽的那一邊更亮。藍光先被散射進來，所以遠的東西先變藍 */
vec3 thick(float l, float y){ return 1. - exp(-l*uHazeK*mix(1., .62, smoothstep(0., 260., y))*vec3(.74, .96, 1.36)); }
vec3 airy(vec3 c, vec3 p){
  vec3 d = p - cameraPosition;
  float l = length(d);
  return mix(c, mix(uHaze, uHazeSun, pow(max(dot(d/l, uToSun), 0.), 5.)*.8), thick(l, p.y));
}
/** x 照不照得到太陽、y 看得到多少天空；範圍外都是空地 */
vec2 shadeAt(vec2 p){
  vec2 q = (p - uShadeBox.xy)*uShadeBox.zw;
  vec2 e = smoothstep(vec2(0.), vec2(.03), q)*smoothstep(vec2(1.), vec2(.97), q);
  return mix(vec2(1.), textureLod(tShade, q, 0.).rg, e.x*e.y);
}
/** 雲的影子在遠處的田和山上慢慢走 */
float cloudAt(vec2 p){
  float n = textureLod(tNoise, p*.00115 + uTime*vec2(-.0011, -.0007), 0.).r;
  return 1. - smoothstep(.52, .7, n)*.62*smoothstep(52., 120., length(p - vec2(2., -30.)));
}
vec3 bulbsAt(vec3 p, vec3 n){
  vec3 sum = vec3(0.);
  if(uLamp < .02) return sum;
  for(int i = 0; i < 8; i++){
    vec3 d = uBulbAt[i].xyz - p;
    float l2 = dot(d, d), r = uBulbAt[i].w;
    if(l2 > r*r) continue;
    float f = 1. - l2*l2/(r*r*r*r);
    float face = clamp(dot(n, d)/sqrt(l2)*.8 + .2, 0., 1.);
    sum += uBulbC[i]*(face*f*f/(l2 + .35))*(i == 7 ? uFlick : 1.);
  }
  return sum;
}`,et=e.lights_fragment_begin.replace(`i < NUM_DIR_LIGHTS`,`i < 1`).replace(`directLight.color *= poolAt((vec4(geometryPosition, 0.)*viewMatrix).xyz + cameraPosition);`,`directLight.color *= sunK;`);function tt(e,t,n={}){let r=new f({roughness:t.rough??.9,metalness:t.metal??0,side:t.both?2:0});return t.both&&(r.shadowSide=2),r.onBeforeCompile=r=>{Object.assign(r.uniforms,e.uniforms,n),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorld, vFace; uniform sampler2D tNoise; uniform float uTime; uniform vec4 uGust, uPoke;
${q}
${t.pars??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 seat = instanceMatrix[3].xyz;
        #else
          vec3 seat = position;
        #endif
        ${t.vertex??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 airAt = vec4(transformed, 1.); vec3 airN = objectNormal;
        #ifdef USE_INSTANCING
          airAt = instanceMatrix*airAt; airN = mat3(instanceMatrix)*airN;
        #endif
        vWorld = (modelMatrix*airAt).xyz; vFace = normalize(mat3(modelMatrix)*airN);`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
        precision highp sampler2DArray;
        varying vec3 vWorld, vFace; float rough, open, gloss; vec3 glow;
        ${J}
        /** 沒有切線資料，用畫面上相鄰的點推出貼圖的方向 */
        vec3 lean(vec3 N, vec3 p, vec2 q, vec3 t){
          vec3 q0 = dFdx(p), q1 = dFdy(p); vec2 s0 = dFdx(q), s1 = dFdy(q);
          vec3 a = cross(q1, N), b = cross(N, q0);
          vec3 T = a*s0.x + b*s1.x, B = a*s0.y + b*s1.y;
          float det = max(dot(T, T), dot(B, B));
          float k = det == 0. ? 0. : inversesqrt(det);
          return normalize(T*(t.x*k) + B*(t.y*k) + N*max(t.z, .05));
        }
        ${t.fragPars??``}`).replace(`#include <color_fragment>`,`rough = roughness; open = 1.; gloss = 1.; glow = vec3(0.);
${t.color??``}
diffuseColor.a = 1.;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(rough, .04, 1.);`).replace(`#include <normal_fragment_maps>`,t.normal??``).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
        vec2 shade = shadeAt(vWorld.xz);
        // 影子圖只罩住身邊，再遠用俯視圖。俯視圖記的是地面，離地高的東西不能照抄
        float farK = smoothstep(.8, 1., length(vWorld.xz - uShadowAt.xz)/uShadowAt.w);
        float low = ${t.land?`1.`:`smoothstep(3.4, 1.2, vWorld.y)`};
        float sunK = mix(1., mix(1., shade.x, low), farK)*cloudAt(vWorld.xz);
        ${t.land?`sunK *= hedge;`:``}
        float skyK = open*mix(1., shade.y, low)${t.land?`*mix(1., hedge, .25)`:``};`).replace(`#include <lights_fragment_begin>`,et).replace(`#include <lights_fragment_maps>`,`{
        vec3 wn = inverseTransformDirection(normal, viewMatrix);
        vec3 seen = inverseTransformDirection(geometryViewDir, viewMatrix);
        irradiance = ambientAt(wn)*3.14159265*bounced(clamp(skyK, 0., 1.), diffuseColor.rgb) + bulbsAt(vWorld, wn)*min(1., open*1.3);
        radiance += ambientAt(reflect(-seen, wn))*clamp(skyK, 0., 1.);
      }`).replace(`#include <opaque_fragment>`,`
        ${t.thin?`
        #if NUM_DIR_LIGHTS > 0
          outgoingLight += diffuseColor.rgb*vec3(1.1, 1.08, .5)*directionalLights[0].color*clamp(-dot(normal, directionalLights[0].direction)*.85 + .15, 0., 1.)*${t.thin.toFixed(3)}*open*sunK;
        #endif`:``}
        // 草和土是一根一根、一粒一粒的，低角度逆光不會像一塊平板那樣整片泛白
        outgoingLight -= totalSpecular*(1. - gloss);
        outgoingLight = airy(outgoingLight + glow, vWorld);
        #include <opaque_fragment>`)},r.customProgramCacheKey=()=>`suburb:${t.key}`,r}var Y=1.0625,X=`
uniform sampler2D tSkyA, tSkyB; uniform vec3 uGainA, uGainB; uniform vec2 uTurn; uniform float uMix, uNight, uGlare;
vec3 decodeSky(vec3 t){ vec3 c = pow(t, vec3(2.2)); return c/max(1. - c, .06); }
vec3 skyAt(vec3 d){
  float turn = atan(d.x, d.z)/6.2831853;
  float v = (1. - asin(clamp(d.y, -.06, 1.))/1.5707963)/${Y.toFixed(4)};
  vec3 a = decodeSky(textureLod(tSkyA, vec2(turn + uTurn.x, v), 0.).rgb)*uGainA;
  vec3 b = decodeSky(textureLod(tSkyB, vec2(turn + uTurn.y, v), 0.).rgb)*uGainB;
  vec3 c = mix(a, b, uMix);
  // 太陽那一側照片亮過頭，整片沖成白的，看起來像陰天：亮的壓下來、顏色留住，跟拍照時用減光鏡一樣
  float l = dot(c, vec3(.2126, .7152, .0722)), k = 1./(1. + max(0., l*uGlare - .4)*.95);
  c = max(vec3(0.), mix(vec3(l), c, 1. + (1. - k)*.7))*k;
  // 夜空的照片是剛天黑時拍的，西邊還有晚霞；入夜以後換成算出來的，南邊的天腳帶一點城裡的光
  float y = max(d.y, 0.);
  vec3 dark = mix(vec3(.0165, .0268, .1018), vec3(.0088, .0171, .0786), smoothstep(.3, 1., y))*mix(.6, 1., smoothstep(0., .22, y)) + vec3(.034, .021, .014)*exp(-y*6.)*smoothstep(-.4, 1., d.z);
  return mix(c, dark, uNight);
}`;function nt(){let e=new Uint8Array(262144),t=re(23),n=e=>{let n=Float32Array.from({length:e*e},()=>t.next());return(t,r)=>{let[i,a]=[t/256*e,r/256*e],[o,s]=[Math.floor(i),Math.floor(a)],[c,u]=[l(0,1,i-o),l(0,1,a-s)],f=(t,r)=>n[(s+r)%e*e+(o+t)%e];return d(d(f(0,0),f(1,0),c),d(f(0,1),f(1,1),c),u)}},[r,i,o,c,u,f]=[n(5),n(11),n(23),n(9),n(19),n(41)],[p,h]=[n(47),n(96)];for(let n=0;n<256;n++)for(let a=0;a<256;a++){let s=(n*256+a)*4;e[s]=255*T((r(a,n)*.55+i(a,n)*.3+o(a,n)*.15-.5)*1.5+.5),e[s+1]=255*T((c(a,n)*.55+u(a,n)*.3+f(a,n)*.15-.5)*1.5+.5),e[s+2]=255*(p(a,n)*.6+h(a,n)*.4),e[s+3]=255*t.next()}let g=new E(e,256,256,v);return g.wrapS=g.wrapT=m,g.minFilter=s,g.magFilter=a,g.generateMipmaps=!0,g.anisotropy=4,g.needsUpdate=!0,g}var Z=e=>e.toFixed(3),rt=`
vec3 sheet(vec3 p, float k, vec2 wind, float far){
  float fine = 1. - smoothstep(16., 46., far);
  vec4 a = texture2D(tNoise, p.xz*.53), b = texture2D(tNoise, p.xz*.093);
  float lump = mix(.5, a.b*.6 + a.a*.4, fine);
  float row = mix(.5, .5 + .5*cos(p.x*20.944 + a.r*3.), fine*.6);
  float gap = smoothstep(.12, .62, lump*.7 + row*.3 + .12);
  vec3 c = mix(vec3(.30, .25, .075), vec3(.60, .44, .165), clamp(lump*.7 + b.g*.42, 0., 1.));
  c = ripen(c, clamp(k + (b.r - .5)*.3, 0., 1.))*mix(.42, 1., gap);
  // 斜斜看過去看到的是稻穗朝著人的那一面，不是頂上：越遠越往人這邊倒，才接得上近處一條一條的
  vec3 n = normalize(vec3((a.r - .5)*1.1 + wind.x*.25, 1., (a.g - .5)*1.1 + wind.x*.16) + normalize(vec3(cameraPosition.x - p.x, 0., cameraPosition.z - p.z))*1.4*smoothstep(4., 30., far));
  // 近的地方看得進行與行中間，那裡面是暗的
  float deep = 1. - smoothstep(12., 42., far);
  return paddy(c, n, p, .02 + (1. - gap)*.14 + deep*.2, mix(.5, 1., gap)*(1. - deep*.45), wind, 0.);
}`,it=`
vec3 paddy(vec3 c, vec3 n, vec3 p, float depth, float open, vec2 wind, float edge){
  float sun = cloudAt(p.xz), nl = dot(n, uToSun);
  vec3 seen = normalize(cameraPosition - p);
  float into = exp(-max(depth, 0.)*4.6/max(uToSun.y, .16));
  vec3 lit = uSunC*.3183*sun*into*(clamp(nl*.72 + .28, 0., 1.) + clamp(.5 - nl*.5, 0., 1.)*vec3(.72, .62, .22)*(.55 + 1.15*pow(max(dot(-seen, uToSun), 0.), 3.)));
  return c*(lit*(1. + (wind.x - .42)*.34) + ambientAt(n)*open) + ambientAt(vec3(0., 1., 0.))*open*.062;
}
vec3 ripen(vec3 c, float k){ return mix(c*vec3(.66, .92, .62), c*vec3(1.06, .98, .86), k); }`;function at(e,t,n,r={}){let[i,a,o]=[[],[],[]],s=e=>{let t=a.length;for(let[t,r,o]of e)i.push(t,n(r),r),a.push(o);o.push(t,t+1,t+2,t,t+2,t+3)};for(let[e,n,r,i]of t){let t=[[e,i],[n,i],[n,r],[e,r]];s(t.map(([e,t])=>[e,t,0])),t.forEach(([e,n],r)=>{let[i,a]=t[(r+1)%4];s([[e,n,1],[i,a,1],[i,a,0],[e,n,0]])})}let c=new w;c.setAttribute(`position`,new x(new Float32Array(i),3)),c.setAttribute(`drop`,new x(new Float32Array(a),1)),c.setIndex(o);let l=new h(c,new _({uniforms:e.uniforms,toneMapped:!1,vertexShader:`attribute float drop; varying vec3 vP; varying float vD; void main(){ vD = drop; vP = position + vec3(0., .66 - drop*1.1, 0.); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`,fragmentShader:`
      varying vec3 vP; varying float vD; ${J} ${q} ${it} ${rt} ${r.pars??``}
      void main(){
        ${r.cut??``}
        // 一塊一塊的田：每塊熟的程度不一樣，有的剛插秧，有的收割過了
        vec2 q = mat2(.985, -.174, .174, .985)*vP.xz;
        vec2 size = vec2(34., 62.);
        q.x += floor(q.y/size.y)*13.;
        vec2 id = floor(q/size), f = fract(q/size)*size;
        float h = fract(sin(dot(id, vec2(127.1, 311.7)))*43758.5453), h2 = fract(h*91.7);
        float far = length(vP - cameraPosition), plain = ${r.plain??`0.`};
        vec2 w = windAt(vP.xz);
        vec3 c;
        if(h < .66 || plain > .5) c = sheet(vP, mix(.25 + .75*h2, ${r.kind??`.6`}, plain), w, far);
        else {
          vec3 soil = h < .82 ? vec3(.10, .17, .045) : h < .93 ? vec3(.26, .20, .115) : vec3(.075, .12, .045);
          soil *= .7 + .6*texture2D(tNoise, vP.xz*.06).g;
          c = paddy(soil, vec3(0., 1., 0.), vP, 0., 1., vec2(.42, 0.), 0.);
        }
        float ridge = (1. - plain)*(1. - smoothstep(.5, 1.3, min(min(f.x, size.x - f.x), min(f.y, size.y - f.y))));
        c = mix(c, paddy(vec3(.09, .13, .04), vec3(0., 1., 0.), vP, .06, .8, vec2(.42, 0.), 0.), ridge);
        c *= 1. - .82*smoothstep(0., .5, vD);
        gl_FragColor = vec4(airy(c, vP), 1.);
      }`}));return l.frustumCulled=!1,l}function ot(e,t){let n=new w;n.setAttribute(`position`,new x(new Float32Array([t.x0,t.y,t.z1,t.x1,t.y,t.z1,t.x1,t.y,t.z0,t.x0,t.y,t.z0]),3)),n.setIndex([0,1,2,0,2,3]);let r=new h(n,new _({uniforms:e.uniforms,toneMapped:!1,vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }`,fragmentShader:`
      varying vec3 vP; uniform vec4 uDrop; ${J} ${X}
      void main(){
        vec3 seen = normalize(cameraPosition - vP);
        float far = length(cameraPosition - vP);
        // 靠著兩邊的牆流得慢一點
        float mid = 1. - pow(abs(vP.z - ${Z((t.z0+t.z1)/2)})/${Z((t.z1-t.z0)/2)}, 2.);
        float t = uTime*(.1 + .16*mid)*${Z(t.flow)};
        vec2 q = vP.xz*vec2(.24, .47);
        vec3 a = texture2D(tNoise, q + vec2(t, 0.)).rgb, b = texture2D(tNoise, q*2.3 + vec2(t*1.7, .3)).rgb, d = texture2D(tNoise, q*5.1 + vec2(t*2.3, .7)).rgb;
        float calm = 1./(1. + far*.05);
        vec3 n = normalize(vec3((a.r - .5)*.2 + (b.g - .5)*.15 + (d.b - .5)*.08, 1., (a.g - .5)*.22 + (b.r - .5)*.16 + (d.r - .5)*.09)*vec3(calm, 1., calm));
        // 手指點過的地方，水紋一圈一圈往外（stir.ts）
        if(uDrop.w > .004){
          vec2 to = vP.xz - uDrop.xy;
          float l = length(to), k = (l - uDrop.z)/(.035 + uDrop.z*.11);
          n = normalize(n + vec3(to.x, 0., to.y)/max(l, .01)*cos(k*2.4)*exp(-k*k*.16)*uDrop.w*.55);
        }
        vec2 shade = shadeAt(vP.xz);
        ${t.shade??``}
        // 橋底下是暗的
        float under = smoothstep(${Z(t.bridge.half+.7)}, ${Z(t.bridge.half-.2)}, abs(vP.x - ${Z(t.bridge.x)}));
        float sun = shade.x*(1. - under);
        vec3 r = reflect(-seen, n);
        r.y = abs(r.y);
        vec3 up = skyAt(r);
        // 低角度的倒影照到的是對岸：牆、草和稻子
        float side = r.z > 0. ? ${Z(t.z1)} - vP.z : vP.z - ${Z(t.z0)};
        float rise = r.y/max(abs(r.z), .05)*side;
        vec3 wall = mix(vec3(.17, .165, .14), r.z < 0. ? vec3(${t.far.map(Z).join()}) : vec3(${t.near.map(Z).join()}), smoothstep(${Z(t.curb-.04)}, ${Z(t.curb+.1)}, rise));
        vec3 e = ambientAt(vec3(0., .4, r.z > 0. ? -.9 : .9)) + uSunC*.3183*max(0., (r.z > 0. ? -uToSun.z : uToSun.z)*.7 + .2);
        up = mix(wall*e, up, smoothstep(${Z(t.top)}, ${Z(t.top+.45)}, rise + (a.b - .5)*.3));
        float fres = .03 + .97*pow(1. - max(dot(n, seen), 0.), 5.);
        // 水本身：帶泥的綠，淺的地方看得到底
        vec3 deep = mix(vec3(.052, .06, .026), vec3(.13, .115, .06), .35 + .5*(a.r - .3) + .3*(1. - mid));
        vec3 body = deep*(uSunC*.3183*sun*max(uToSun.y, 0.)*.9 + ambientAt(vec3(0., 1., 0.))*(.35 + .65*shade.y)*(1. - under*.8));
        vec3 h = normalize(seen + uToSun);
        vec3 glint = uSunC*sun*pow(max(dot(n, h), 0.), 420.)*2.2;
        vec3 c = mix(body, up*(1. - under*.85), fres) + min(glint, vec3(9.)) + bulbsAt(vP, reflect(-seen, n))*.05;
        gl_FragColor = vec4(airy(c, vP), 1.);
      }`}));return r.frustumCulled=!1,r}var Q=(e,t,n,r)=>{let i=Math.abs(G(e,t,n)*2-1);return 1-(Math.sqrt(i*i+r*r)-r)/(Math.sqrt(1+r*r)-r)};function st(e,t){let n=Math.hypot(e,t+30),r=Math.atan2(e,-(t+30)),i=.2+.8*l(-.55,.75,Math.cos(r)),a=e+(G(e*.0017+5,t*.0017,11)-.5)*380,o=t+(G(e*.0017,t*.0017+9,12)-.5)*380,s=G(a*75e-5+3,o*75e-5,13),c=Q(a*.0013,o*.0013,5,.34),u=Q(a*.0031+7,o*.0031,6,.26),d=Q(a*.0068,o*.0068+4,7,.22),f=l(560,1700,n),p=l(285,520,n)*(1-l(640,980,n)),m=(.4+.6*s)*(.3+.7*c)+(.32*u+.13*d)*(.35+.65*c),h=l(.3,.72,G(a*.0019,o*.0019,9))*(.35+.65*Q(a*.0042+2,o*.0042,8,.4))+.16*d;return Math.max(-8,(m*f*455+h*p*96)*i-7)}function ct(e,t,n=st){let{A:r,R:i,ang:a,rad:o}=function(e){let[t,n]={high:[380,44],low:[190,24],thin:[130,13]}[e];return{A:t,R:n,ang:e=>{let t=e*2-1;return Math.PI*(.62*t+.38*t**3)},rad:e=>270+1860*e**1.35}}(t),[s,l]=[[],[]];for(let e=0;e<=i;e++)for(let t=0;t<=r;t++){let[c,u]=[a(t/r),o(e/i)],[d,f]=[Math.sin(c)*u,-30-Math.cos(c)*u];if(s.push(d,e===i?-40:n(d,f),f),t<r&&e<i){let n=e*(r+1)+t;l.push(n,n+1,n+r+2,n,n+r+2,n+r+1)}}let u=new w;u.setAttribute(`position`,new x(new Float32Array(s),3)),u.setIndex(l),u.computeVertexNormals();let d=u.getAttribute(`normal`);for(let e=0;e<=i;e++){let[t,n]=[e*(r+1),e*(r+1)+r],i=new c(d.getX(t)+d.getX(n),d.getY(t)+d.getY(n),d.getZ(t)+d.getZ(n)).normalize();d.setXYZ(t,i.x,i.y,i.z),d.setXYZ(n,i.x,i.y,i.z)}let f=new h(u,new _({uniforms:e.uniforms,toneMapped:!1,vertexShader:`varying vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }`,fragmentShader:`
      varying vec3 vP, vN; ${J}
      /** 溝：一道一道順著坡往下切。稜上接近 1，溝底是 0 */
      float gully(vec2 q, float bend){ return abs(texture2D(tNoise, vec2(q.x*.0046 + bend, q.y*.0013)).r*2. - 1.); }
      void main(){
        vec3 n = normalize(vN);
        if(n.y < 0.) n = -n;
        // 人一直站在中間，貼圖繞著人捲一圈，坡面才不會被拉成一條一條
        vec2 o = vec2(vP.x, vP.z + 30.);
        float a = atan(o.x, -o.y), r = length(o);
        vec2 q = vec2(a*1000., vP.y*1.5 + r*.6);
        vec4 w = texture2D(tNoise, q*.0021), b = texture2D(tNoise, q*.0093 + vec2(.3, 0.)), d = texture2D(tNoise, q*.041);
        float g0 = gully(q - vec2(14., 0.), w.g*.42), g1 = gully(q + vec2(14., 0.), w.g*.42), g = smoothstep(0., .34, (g0 + g1)*.5);
        // 溝、坡、樹冠，三種大小的起伏
        float tilt = (g0 - g1)*1.05 + (w.r - .5)*.9 + (b.r - .5)*.9 + (d.r - .5)*.7;
        n = normalize(n + vec3(cos(a), 0., sin(a))*tilt + vec3(0., (w.g - .5)*.5 + (b.g - .5)*.7 + (d.g - .5)*.6, 0.));
        float deep = (.56 + .44*g)*(.62 + .38*smoothstep(.25, .62, b.g*.55 + d.g*.45));
        vec3 c = mix(vec3(.017, .036, .012), vec3(.064, .088, .024), clamp(b.r*.6 + w.r*.8 - .3, 0., 1.));
        // 崩塌過的坡：一小片一小片露出來的土
        c = mix(c, vec3(.16, .135, .095), smoothstep(.66, .74, w.g*.62 + b.r*.38)*smoothstep(.12, .4, 1. - normalize(vN).y)*.45);
        vec3 col = c*(uSunC*.3183*max(dot(n, uToSun), 0.)*deep*cloudAt(vP.xz*.55) + ambientAt(n)*(.4 + .6*deep));
        // 山比天邊近得多，中間隔的空氣沒那麼厚，顏色比天邊深；山腳再貼一層薄薄的水氣
        vec3 e = vP - cameraPosition;
        float l = length(e);
        vec3 haze = mix(uHaze, uHazeSun, pow(max(dot(e/l, uToSun), 0.), 5.)*.8)*.7;
        col = mix(col, haze, thick(l, vP.y));
        gl_FragColor = vec4(mix(col, haze*1.35, exp(-max(vP.y, 0.)*.03)*smoothstep(260., 760., l)*clamp(uHazeK*330., 0., .62)), 1.);
      }`}));return f.frustumCulled=!1,f}var lt=class{uniforms={uPoke:{value:new u(0,0,1,0)},uDrop:{value:new u(0,0,0,0)}};bent=9;wet=9;pace=.4;brush({x:e,z:t},n){this.uniforms.uPoke.value.set(e,t,1/(.28+n*.07)**2,0),this.bent=0}drop({x:e,z:t},n){this.uniforms.uDrop.value.set(e,t,0,0),this.pace=.32+n*.05,this.wet=0}update(e){this.bent+=e,this.wet+=e;let{bent:t,wet:n}=this,{uPoke:r,uDrop:i}=this.uniforms;r.value.w=t<3?1.5*Math.min(1,t/.08)*Math.exp(-t*1.7)*(.5+.5*Math.cos(t*7)):0,i.value.z=n*this.pace,i.value.w=n<3?Math.min(1,n/.05)*Math.exp(-n*1.4):0}},ut=.92,dt=[0,160,320].map(e=>[(e+4)/1024,(e+156)/1024]),en=[480,560].map(e=>[(e+6)/1024,(e+74)/1024]),tn=class{p=[];n=[];u=[];s=[];k=[];i=[];strip(e,t,n,r,i,a,o){let s=this.p.length/3,[u,f]=[new c,new c];e.forEach((c,p)=>{u.subVectors(e[Math.min(e.length-1,p+1)],e[Math.max(0,p-1)]).normalize(),f.crossVectors(n,u).normalize();let m=.16+.84*l(.12,.84,c.y/ut),h=t[p]<1e-4;for(let e of h?[0]:[-1,1])this.p.push(c.x+n.x*t[p]*e*.5,c.y+n.y*t[p]*e*.5,c.z+n.z*t[p]*e*.5),this.n.push(f.x,f.y,f.z),this.s.push(n.x,n.y,n.z),this.u.push(d(r[0],r[1],e*.5+.5),i[p]),this.k.push(a.r,a.g,a.b,m*(o>0?1:.92)*(o>0?1:-1));if(!p)return;let g=s+(p-1)*2;h?this.i.push(g,g+1,g+2):this.i.push(g,g+1,g+3,g,g+3,g+2)})}into(e){return e.setAttribute(`position`,new x(new Float32Array(this.p),3)),e.setAttribute(`normal`,new x(new Float32Array(this.n),3)),e.setAttribute(`side`,new x(new Float32Array(this.s),3)),e.setAttribute(`uv`,new x(new Float32Array(this.u),2)),e.setAttribute(`kind`,new x(new Float32Array(this.k),4)),e.setIndex(this.i),e}};function nn(e,t){let n=new tn,r=t?17:8,i=t?9:6,a=t?1:1.75,o=new C;for(let i=0;i<r;i++){let s=i*2.4+e.range(-.4,.4),l=new c(Math.cos(s),0,Math.sin(s)),u=i>r*.62,f=u?e.range(.5,.66):e.range(.12,.46),p=u?e.range(.24,.36):e.range(.34,.5),m=u?e.range(1.05,1.35):e.range(.95,1.25),h=u?e.range(.5,1.2):e.range(1.2,2.1),g=l.clone().multiplyScalar(.02+f*.07).setY(f),_=t?4:3,v=[g.clone()];for(let e=1;e<=_;e++){let t=m-h*((e-.5)/_)**1.5;g.addScaledVector(l,Math.cos(t)*p/_),g.y+=Math.sin(t)*p/_,v.push(g.clone())}let y=(t?[.6,1,.92,.6,0]:[.7,1,.75,0]).map(e=>e*.0125*a),b=!u&&e.chance(.4);o.set(b?`#c9a868`:u?`#dfe0a8`:`#d4d898`).multiplyScalar(e.range(.82,1.06)),n.strip(v,y,new c(-l.z,0,l.x),en[+!!e.chance(b?.9:.36)],v.map((e,t)=>d(.98,.02,t/_)),o,0)}for(let r=0;r<i;r++){let i=r*2.4+1+e.range(-.5,.5),s=new c(Math.cos(i),0,Math.sin(i)),l=e.range(.66,.8),u=e.range(.05,.13),f=s.clone().multiplyScalar(u).setY(l);o.set(`#cdb96c`).multiplyScalar(e.range(.8,1));let p=s.clone().multiplyScalar(.025);n.strip(t?[p,f.clone().lerp(p,.45).addScaledVector(s,-.008),f]:[p,f],(t?[1,.9,.6]:[1,.7]).map(e=>e*.005*a),new c(-s.z,0,s.x),en[1],t?[.95,.6,.3]:[.95,.3],o,0);let m=[f.clone()],h=f.clone(),g=t?4:2,_=e.range(.2,.25);for(let e=1;e<=g;e++){let t=d(.75,-1.45,T((e-.35)/(g*.62)));h.addScaledVector(s,Math.cos(t)*_/g),h.y+=Math.sin(t)*_/g,m.push(h.clone())}o.set(e.chance(.2)?`#e9dfae`:`#fff2d2`).multiplyScalar(e.range(.86,1.1));let v=dt[r%3],y=m.map((e,t)=>d(.01,.97,t/g)),b=new c(-s.z,0,s.x);if(n.strip(m,m.map(()=>.075*(t?1:1.2)),b,v,y,o,1),!t)continue;let x=m[g].clone().sub(m[1]).normalize();n.strip(m,m.map(()=>.07),new c().crossVectors(b,x).normalize(),v,y,o,1)}return n}function rn(e,t){e.colorSpace=S,t.colorSpace=``;for(let n of[e,t])n.flipY=!1,n.anisotropy=4,n.minFilter=s,n.needsUpdate=!0}var $=`${J}
${q}

vec3 paddy(vec3 c, vec3 n, vec3 p, float depth, float open, vec2 wind, float edge){
  vec2 shade = shadeAt(p.xz);
  float sun = shade.x*cloudAt(p.xz);
  float into = exp(-max(depth, 0.)*mix(4., 1.1, edge)/max(uToSun.y, .16));
  float nl = dot(n, uToSun);
  vec3 seen = normalize(cameraPosition - p);
  vec3 lit = uSunC*.3183*sun*into*(clamp(nl*.72 + .28, 0., 1.) + clamp(.5 - nl*.5, 0., 1.)*vec3(.72, .62, .22)*(.55 + 1.15*pow(max(dot(-seen, uToSun), 0.), 3.)));
  vec3 h = normalize(seen + uToSun);
  vec3 shine = uSunC*sun*into*pow(max(dot(n, h), 0.), 26.)*.035;
  vec3 sky = ambientAt(n)*open*(.3 + .7*shade.y);
  // 稻葉像上了蠟，會反一點天空的顏色；少了這個，太陽下就黃得像油漆
  vec3 wax = ambientAt(vec3(0., 1., 0.))*open*(.3 + .7*shade.y)*(.045 + .07*pow(1. - abs(dot(n, seen)), 3.));
  // 被風壓低的那一片，葉面與穗的側面朝上，會亮一道
  float wave = 1. + (wind.x - .42)*.34;
  return c*(lit*wave + sky + bulbsAt(p, n)*.3183*open) + shine + wax;
}
/** 熟到什麼程度：還沒全熟的田帶青 */
vec3 ripen(vec3 c, float k){ return mix(c*vec3(.66, .92, .62), c*vec3(1.06, .98, .86), k); }
const float TALL = ${ut.toFixed(2)};`;function an(e,t,n){let[r,i,a]=[[],[],[]],o=n===3?[0,.55,1]:[0,1];for(let{pts:n,edge:s,u:c}of e){let e=c,l=[];n.forEach(([c,u],d)=>{let[f,p]=[n[Math.max(0,d-1)],n[Math.min(n.length-1,d+1)]],m=Math.hypot(p[0]-f[0],p[1]-f[1])||1,[h,g]=[(p[0]-f[0])/m,(p[1]-f[1])/m];d&&(e+=Math.hypot(c-n[d-1][0],u-n[d-1][1])/1.2);let _=Math.min(.99,t(c,u))+s,v=o.map(t=>(r.push(c,t,u),i.push(e,h,g,_),r.length/3-1));if(d)for(let e=0;e<o.length-1;e++)a.push(l[e],v[e],v[e+1],l[e],v[e+1],l[e+1]);l=v})}let s=new w;return s.setAttribute(`position`,new x(new Float32Array(r),3)),s.setAttribute(`row`,new x(new Float32Array(i),4)),s.setIndex(a),s}function on(e){let t=`
    attribute vec4 seat; attribute vec3 side; attribute vec4 kind; uniform float uSlope;
    varying vec3 vP, vN, vS, vC; varying vec2 vU; varying vec4 vK; varying vec2 vW;
    ${$}
    void main(){
      float a = seat.z*6.2832, c = cos(a), s = sin(a);
      mat2 turn = mat2(c, -s, s, c);
      float tall = .9 + .2*fract(seat.z*37.7);
      vec3 p = position*vec3(1., tall, 1.);
      vec3 n = normal, sd = side;
      p.xz = turn*p.xz; n.xz = turn*n.xz; sd.xz = turn*sd.xz;
      vec2 wind = windAt(seat.xy);
      float ear = step(0., kind.a);
      float bend = p.y*p.y*(1. + .22*fract(seat.z*91.3));
      vec2 push = WIND*(.05 + wind.x*.21) + vec2(.7, -.5)*wind.y*(.014 + .018*wind.x);
      // 穗比葉子重，晃得慢、慢半拍
      push += ear*WIND.yx*vec2(1., -1.)*sin(uTime*2.6 + seat.z*40.)*.02*(1. + wind.x);
      p.xz += push*bend;
      p.y -= dot(push, push)*bend*1.1 + ear*wind.x*.02;
      vec2 at = seat.xy + p.xz;
      vP = vec3(at.x, p.y - uSlope*min(seat.y, 6.), at.y);
      vN = normalize(n + vec3(push.x, 0., push.y)*.8); vS = sd; vU = uv; vC = kind.rgb;
      vK = vec4(abs(kind.a), ear, seat.w, p.y); vW = wind;
      gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.);
    }`,n=`
    varying vec3 vP, vN, vS, vC; varying vec2 vU; varying vec4 vK; varying vec2 vW;
    uniform sampler2D tRice, tRiceN;
    ${$}
    void main(){
      vec4 t = texture2D(tRice, vU);
      if(t.a < .42 && vK.y > .5) discard;
      vec3 n = normalize(vN)*(gl_FrontFacing ? 1. : -1.);
      if(vK.y > .5){
        vec3 m = texture2D(tRiceN, vU).xyz*2. - 1.;
        n = normalize(n*max(m.z, .1) + normalize(vS)*m.x*1.3 + cross(n, normalize(vS))*m.y*.6);
      } else n = normalize(n + vec3(0., .35, 0.));
      float ripeK = fract(vK.z), edge = step(1., vK.z);
      vec3 c = ripen(t.rgb*vC, vK.y > .5 ? mix(.35, 1., ripeK) : ripeK*.9);
      vec3 col = paddy(c, n, vP, TALL - vK.w, vK.x, vW, edge*.8);
      gl_FragColor = vec4(airy(col, vP), 1.);
    }`;return new _({uniforms:e,vertexShader:t,fragmentShader:n,side:2,toneMapped:!1})}function sn(e){return new _({uniforms:e,side:2,toneMapped:!1,vertexShader:`
      attribute vec4 row; varying vec3 vP; varying vec2 vU, vW; varying vec2 vD; varying float vK, vY; uniform float uSlope;
      ${$}
      void main(){
        vec3 p = position;
        vec2 wind = windAt(p.xz);
        float y = p.y*1.02, bend = y*y;
        vec2 push = WIND*(.05 + wind.x*.21) + vec2(.7, -.5)*wind.y*.02;
        vU = vec2(row.x, p.y); vD = row.yz; vK = row.w; vW = wind; vY = y;
        p.xz += push*bend;
        vP = vec3(p.x, y - dot(push, push)*bend*1.1 - uSlope*min(position.z, 6.) - .02, p.z);
        gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.);
      }`,fragmentShader:`
      varying vec3 vP; varying vec2 vU, vW, vD; varying float vK, vY;
      uniform sampler2D tRow, tRowN; uniform float uReach, uThin, uDeep; uniform vec3 uEye;
      ${$}
      void main(){
        float far = length(vP.xz - uEye.xz);
        float dice = texture2D(tNoise, vP.xz*.9).b;
        // 近處由一叢一叢的接手
        if(far < uReach - 2.6 + dice*2.4) discard;
        // 只看得到邊的長條會縮成一條灰線，整片田就像梳子：不畫
        float k = fract(vK), edge = step(1., vK);
        if(abs(dot(vec2(-vD.y, vD.x), normalize(cameraPosition.xz - vP.xz))) < uThin*(1. - .5*edge)*(.5 + dice)) discard;
        vec4 t = texture2D(tRow, vU), q = texture2D(tRowN, vU);
        float cut = mix(.34, .2, smoothstep(10., 50., far));
        if(t.a < cut) discard;
        // 縮小的貼圖把空的地方（黑的）也平均進來了，除回去才是稻子本來的顏色
        vec3 row = t.rgb/max(t.a, .05), m = q.xyz/max(q.a, .05)*2. - 1.;
        vec3 side = vec3(vD.x, 0., vD.y), face = vec3(-vD.y, 0., vD.x);
        vec3 seen = cameraPosition - vP;
        // 稻穗是一粒一粒圓的，從哪邊看，看到的都是朝著自己的那一面；照長條的方向算，橫的直的一淡一深，田裡就會有格子
        vec3 front = normalize(mix(normalize(vec3(seen.x, 0., seen.z)), face*(dot(face, seen) > 0. ? 1. : -1.), edge*.5));
        vec3 n = normalize(side*m.x + front*max(m.z, .15) + vec3(0., m.y + .5, 0.));
        vec3 c = ripen(row*row*(.86 + .3*texture2D(tNoise, vP.xz*.11).g), k);
        // 一叢一叢的那邊看得到葉子跟葉子互相遮的陰影，接手的地方先暗一點，再慢慢亮起來
        c *= mix(.74, 1., smoothstep(uReach, uReach + 24., far));
        // 長條隔得比真的行距遠，照實往下暗，一排一排就像矮籬笆；真的田裡中間還有稻子，看得到的都是上層
        vec3 col = paddy(c, n, vP, (TALL - vY)*mix(uDeep, 1., edge), .16 + .8*smoothstep(.1, .78, vY), vW, edge*.8);
        gl_FragColor = vec4(airy(col, vP), 1.);
      }`})}function cn(e,t,n){let r=[],c=new b,l=re(31),u=e=>new _({side:2,toneMapped:!1,uniforms:{tRice:{value:t},tRiceN:{value:n}},vertexShader:`attribute vec3 side; attribute vec4 kind; varying vec3 vN, vS, vC; varying vec2 vU; varying float vK; void main(){ vN = mat3(modelMatrix)*normal; vS = mat3(modelMatrix)*side; vU = uv; vC = kind.rgb; vK = kind.a; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec3 vN, vS, vC; varying vec2 vU; varying float vK; uniform sampler2D tRice, tRiceN;
      void main(){ vec4 t = texture2D(tRice, vU); if(t.a < .42 && vK > 0.) discard;
        vec3 n = normalize(vN); if(n.z < 0.) n = -n;
        if(vK > 0.){ vec3 m = texture2D(tRiceN, vU).xyz*2. - 1.; n = normalize(n*max(m.z, .1) + normalize(vS)*m.x*1.3); }
        ${e} }`}),d=u(`gl_FragColor = vec4(sqrt(clamp(t.rgb*vC, 0., 1.)), 1.);`),f=u(`gl_FragColor = vec4(n*.5 + .5, 1.);`),p=[];for(let e=0;e<3;e++)for(let t=0;t<6;t++){let n=nn(l,!0).into(new w),[r,i,a,o]=[((t+e%2*.5)/6-.5)*1.2+l.range(-.03,.03),(e-1)*.14,l.range(.9,1.1),l.next()*6];for(let e of[-1.2,0,1.2]){let t=new h(n,d);t.position.set(r+e,0,i),t.rotation.y=o,t.scale.y=a,t.frustumCulled=!1,c.add(t),p.push(t)}}let g=new o(-.6,.6,1,0,.1,10);g.position.set(0,0,4),g.updateMatrixWorld();let[v,y,x,S]=[e.getRenderTarget(),e.getClearColor(new C),e.getClearAlpha(),e.shadowMap.autoUpdate];e.shadowMap.autoUpdate=!1;for(let t of[d,f]){let n=new i(1024,768,{samples:4,generateMipmaps:!0,minFilter:s,magFilter:a,wrapS:m,anisotropy:4});for(let e of p)e.material=t;e.setRenderTarget(n),e.setClearColor(t===d?new C(.62,.55,.34):new C(.5,.6,.9),0),e.clear(),e.render(c,g),r.push(n)}e.setRenderTarget(v),e.setClearColor(y,x),e.shadowMap.autoUpdate=S;for(let e of p)e.geometry.dispose();return d.dispose(),f.dispose(),r}export{q as _,an as a,de as b,lt as c,st as d,at as f,X as g,Y as h,cn as i,rt as l,J as m,nn as n,sn as o,ot as p,rn as r,on as s,$ as t,ct as u,tt as v,nt as y};