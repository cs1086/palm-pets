import{Ai as E,Br as dr,Ca as ra,Ci as ro,Da as i,Dl as a,Ei as o,El as s,Gr as c,Jr as l,Ma as u,Ml as d,Oa as f,Pa as p,Ri as m,Rr as h,Sa as g,Si as _,Ti as v,Zi as ee,Zr as te,cr as ne,di,ea as y,gi as ie,hi as ae,jl as b,kl as x,na as S,or as oe,vi as se,wl as ce,xa as le,ya as ue,zr as de}from"./index-BcyblMQn.js";import{O as et,P as tt,T as nt,b as rt,d as C,g as it,l as at,m as ot,p as T,u as st,w,x as e}from"./story-lWgu7VaF.js";import{n as ct,s as lt}from"./base-BmIVam3u.js";import{a as ut,i as dt,n as en,o as tn,r as nn,t as rn}from"./grip-DgS19Txq.js";import{a as an,d as on,f as sn,l as cn,n as D,p as ln,r as un,s as dn,u as er}from"./things-BdiGiUjm.js";import{n as tr,t as nr}from"./scooter-DyMHt_t7.js";var O=-.78,rr=2.3,k={x0:-.23,x1:.23,z:-.7,deep:.46,gap:3},A={x0:1.47,x1:1.792},j=e=>k.z-e*k.gap,ir={az:-62,el:24},ar=[.5,1.15,1.8],or=-.5,M={Tile:0,Floor:1,Ceiling:2,Shop:3,Road:4,Across:5,Sky:6,Beam:7};function sr(){let e=[],t=[],n=[],r=[],i=new g;return{side:(a,o,s,c)=>{let l=e.length/3;i.set(...s).cross(new g(...c)).normalize();for(let[r,l]of[[0,0],[1,0],[1,1],[0,1]])e.push(o[0]+s[0]*r+c[0]*l,o[1]+s[1]*r+c[1]*l,o[2]+s[2]*r+c[2]*l),t.push(i.x,i.y,i.z),n.push(a);r.push(l,l+1,l+2,l,l+2,l+3)},done:()=>{let i=new de;return i.setAttribute(`position`,new h(new Float32Array(e),3)),i.setAttribute(`normal`,new h(new Float32Array(t),3)),i.setAttribute(`aKind`,new h(new Float32Array(n),1)),i.setIndex(r),i}}}var N=j(11)-2,cr=j(-3)+3,lr=-2.05,ur=-8.4,P=N-15,t=e=>e.toFixed(4),ei=`
uniform vec3 uSun, uSunTone, uSkyTone, uBounce, uPass; uniform float uTime;
const float X0 = ${t(k.x0)}, X1 = ${t(k.x1)}, FZ = ${t(k.z)}, DEEP = ${t(k.deep)}, GAP = ${t(k.gap)}, LOW = ${t(O)}, TOP = ${t(rr)}, BEAM = ${t(1.9599999999999997)}, WALLX = ${t(A.x1)};
/** 離最近的一台機車多遠：街上每一段都停一樣的位置 */
float parked(float z){ float u = mod(z - FZ, GAP); return min(abs(u - ${t(ar[0])}), min(abs(u - ${t(ar[1])}), abs(u - ${t(ar[2])}))); }
/** 太陽先經過一排機車：車身低、車頭高，車身底下是空的 */
float behind(vec3 p, float x, float top, float wide){
  float t = (p.x - x)/-uSun.x; if(t <= 0.) return 1.; vec3 c = p + uSun*t; float s = .012 + t*.02;
  return 1. - smoothstep(wide + s, wide - s, parked(c.z))*smoothstep(top + s, top - s, c.y)*smoothstep(-.65, -.58, c.y);
}
float bikes(vec3 p){ return p.y > .3 ? 1. : behind(p, ${t(-.62)}, -.03, .15)*behind(p, ${t(-1.3599999999999999)}, .2, .17); }
/** 從 z 往後 len 這一段有沒有碰到柱子，s 是影子的邊糊掉多少 */
float between(float z, float len, float s){
  float u = mod(z - (FZ - DEEP), GAP);
  return smoothstep(DEEP - s, DEEP + s, u)*(1. - smoothstep(GAP - len - s, GAP - len + s, u));
}
// 海報比磁磚往街上凸一點，影子要跨過柱角才不會在紙邊斷掉。
float passing(vec3 p){
  if(uPass.z <= .001) return 0.;
  float e = max(p.x - X0, 0.)/-uSun.x;
  vec3 c = p + uSun*(e + .12);
  return uPass.z*smoothstep(.17 + e*.05, .03, abs(c.z - uPass.x))*smoothstep(uPass.y + .07, uPass.y - .07, c.y);
}
float sunny(vec3 p){
  if(p.x < X0) return bikes(p)*(1. - .93*passing(p));
  float t = max(p.x - X1, 0.)/-uSun.x, e = (p.x - X0)/-uSun.x, s = .004 + t*.011;
  float k = between(p.z + uSun.z*t, uSun.z*(e - t), s)*smoothstep(BEAM + s, BEAM - s, p.y + uSun.y*e);
  if(k > .002) k *= bikes(p);
  return k*(1. - .93*passing(p));
}
/** 太陽以外的光：天光從左邊的街上來，越裡面越暗；地上有太陽的地方再彈一點上來 */
vec3 porch(vec3 p, vec3 n){
  float deep = max(p.x - X1, 0.), open = exp(-deep*.5);
  float side = max(dot(n, vec3(-.9, .42, 0.)), 0.);
  vec3 l = uSkyTone*(.3 + .12*n.y + 1.05*side)*open + uBounce*(.62 - .38*n.y + .3*max(-n.x, 0.))*(.45 + .55*open);
  float low = p.y - LOW, high = TOP - p.y;
  return l*mix(.5, 1., smoothstep(-.02, .42, low))*mix(.62, 1., smoothstep(0., .8, high))*(1. - .32*passing(p));
}
/** 小口磚：四公分半寬、九公分半高，直的貼。n 是磚邊的弧度，回傳 1 是磚、0 是縫 */
float bricks(vec2 p, out vec2 id, out vec2 n){
  const vec2 C = vec2(.046, .0955); vec2 q = p/C; id = floor(q); vec2 at = (fract(q) - .5)*C, d = C*.5 - .0021 - abs(at);
  // 斜著看的時候一個像素橫著蓋過好幾公分、直著只有幾公釐，所以兩個方向分開算；磚邊的弧度更細，更早收掉，不然會一閃一閃
  vec2 w = vec2(length(vec2(dFdx(p.x), dFdy(p.x))), length(vec2(dFdx(p.y), dFdy(p.y))))*.6 + 1e-5;
  n = sign(at)*smoothstep(vec2(.0042), vec2(0.), d)*(1. - smoothstep(vec2(.0009), vec2(.003), w));
  vec2 k = mix(smoothstep(-w, w, d), 1. - .0042/C, smoothstep(vec2(.1), vec2(.45), w/C));
  return k.x*k.y;
}
`,ti=`
varying vec3 vS, vN, vEye; varying float vKind;
uniform sampler2D tPlaster, tFloor; uniform vec3 uHaze; uniform float uWet, uFlip;
float smear(vec2 p){ return dot(texture2D(tPlaster, p).rgb, vec3(.333)); }
/** 對面的樓：一樓是騎樓的黑洞和鐵門，樓上一格一格的窗，有太陽的那一面是暖的 */
vec3 facade(vec2 p){
  float w = 4.6, col = floor(p.x/w), h = hash1(vec2(col, 3.)), x = fract(p.x/w), up = p.y - LOW;
  vec3 wall = mix(vec3(.5, .46, .4), mix(vec3(.4, .47, .44), vec3(.58, .43, .34), step(.6, h)), step(.35, h));
  float roof = 6.4 + 2.6*hash1(vec2(col, 9.));
  if(up > roof) return vec3(-1.);
  vec3 c = wall*(.86 + .3*smear(p*.23));
  if(up < 3.05){
    float post = smoothstep(.05, .044, min(x, 1. - x));
    vec3 inside = mix(vec3(.05, .055, .06), vec3(.16, .17, .17), step(.38, hash1(vec2(col, 5.)))*(.7 + .3*step(.5, fract(up*8.))));
    c = mix(inside, c, max(post, smoothstep(2.6, 2.66, up)));
    if(up > 2.62){ float k = hash1(vec2(col, 11.)); c = mix(k < .3 ? vec3(.62, .13, .1) : k < .55 ? vec3(.72, .56, .16) : k < .8 ? vec3(.12, .3, .24) : vec3(.68, .66, .6), c, step(.93, x) + step(x, .07)); }
  } else {
    vec2 g = vec2(x*3., (up - 3.05)/1.55), id = floor(g), q = abs(fract(g) - .5);
    float win = smoothstep(.37, .35, q.x)*smoothstep(.33, .31, q.y);
    vec3 glass = mix(vec3(.12, .15, .18), vec3(.5, .56, .6), hash1(id + col*7.)*.7)*(.7 + .3*step(.5, fract(g.x*1.)));
    c = mix(c, glass, win); c *= 1. - .35*smoothstep(.33, .39, q.y)*step(q.x, .4);
    // 冷氣與鐵窗
    c = mix(c, vec3(.55, .54, .5), step(.72, hash1(id*1.7 + col))*step(abs(fract(g.x) - .5), .2)*step(fract(g.y), .3)*step(.1, fract(g.y)));
  }
  return c;
}
void main(){
  vec3 p = vS, n = normalize(vN), eye = normalize(vEye); int kind = int(vKind + .5);
  // 倒過來的那一份，比地面低的東西會跑到地面上面來
  if(uFlip > .5 && p.y < LOW + .0005) discard;
  float far = length(vEye); vec3 c;
  if(kind == 6){
    float up = max(eye.y, 0.); c = mix(vec3(1.5, 1.22, .98), vec3(.62, .8, 1.1), smoothstep(.0, .55, up))*uHaze*1.1;
    gl_FragColor = vec4(min(c, vec3(30.)), 1.); return;
  }
  vec3 base; float gloss = 0., spec = 0.;
  if(kind == 0){
    vec2 uv = vec2(abs(n.x) > .5 ? p.z - FZ : p.x - X0, p.y - LOW), id, tilt; float k = bricks(uv, id, tilt);
    float h = hash1(id + floor(p.z/GAP)*17. + (p.x > 1. ? 41. : 0.));
    base = mix(vec3(.2, .3, .262), vec3(.255, .35, .3), h); base = mix(base, vec3(.32, .33, .27), step(.965, h));
    float dirt = smear(uv*.8); base *= .72 + .75*dirt;
    base = mix(vec3(.3, .285, .25)*(.6 + .6*dirt), base, k); gloss = k;
    // 靠近地面的地方潑過水、磨過鞋子
    base *= mix(.62, 1., smoothstep(.02, .5, p.y - LOW + .12*dirt));
    vec3 tx = abs(n.x) > .5 ? vec3(0., 0., 1.) : vec3(1., 0., 0.);
    n = normalize(n + (tx*tilt.x + vec3(0., 1., 0.)*tilt.y)*.55 + tx*(h - .5)*.05);
  } else if(kind == 2 || kind == 7){
    vec2 uv = kind == 2 || abs(n.y) > .5 ? p.xz : abs(n.x) > .5 ? p.zy : p.xy; float d = smear(uv*.35), e = smear(uv*1.7 + .3);
    base = mix(vec3(.6, .58, .52), vec3(.42, .39, .33), smoothstep(.52, .36, d)); base *= .8 + .45*e;
    if(kind == 2){ // 日光燈的燈座
      float z = abs(mod(p.z - FZ - .23, GAP) - GAP*.5), x = abs(p.x - .85);
      base = mix(base, vec3(.78), smoothstep(.075, .07, x)*smoothstep(.63, .62, z)); base *= 1. - .5*smoothstep(.1, .07, x)*smoothstep(.075, .09, x)*smoothstep(.66, .63, z);
    }
  } else if(kind == 3){
    // 一間一間的店：鐵捲門、門框、上面的招牌
    float bay = floor((p.z - FZ)/GAP), x = mod(p.z - FZ, GAP), up = p.y - LOW, h = hash1(vec2(bay, 2.)); float d = smear(p.zy*.4);
    vec3 paint = h < .3 ? vec3(.36, .42, .45) : h < .55 ? vec3(.3, .42, .36) : h < .78 ? vec3(.5, .47, .4) : vec3(.42, .24, .19);
    float slat = fract(up/.075); base = paint*(.8 + .5*d)*(.72 + .28*smoothstep(.0, .3, slat)); n = normalize(n + vec3(0., (slat - .5)*.9, 0.)*step(up, 2.05)); gloss = .35;
    float frame = max(smoothstep(.09, .08, x), smoothstep(GAP - DEEP - .09, GAP - DEEP - .08, x));
    base = mix(base, vec3(.3, .29, .27), frame);
    base *= mix(1., .45 + .5*d, smoothstep(.5, .05, up));
    if(up > 2.05){ float k = hash1(vec2(bay, 7.)); base = (k < .25 ? vec3(.55, .1, .08) : k < .5 ? vec3(.1, .26, .2) : k < .75 ? vec3(.64, .5, .14) : vec3(.62, .6, .55))*(.85 + .2*d)*mix(.4, 1., smoothstep(2.05, 2.1, up)*smoothstep(2.62, 2.58, up)); gloss = .5; n = normalize(vN); }
  } else if(kind == 4){
    float d = smear(p.xz*.7), e = smear(p.xz*3.1); base = vec3(.115, .115, .12)*(.5 + .9*e)*(.8 + .4*d); gloss = uWet*1.4;
    base = mix(base, vec3(.5, .47, .4), smoothstep(.07, .06, abs(p.x + 1.05))*.7*step(.35, d));
  } else {
    base = facade(p.zy); if(base.x < 0.){ discard; }
    vec3 l = uSkyTone*1.1 + uSunTone*.16; c = base*l;
    c = mix(c, uHaze, 1. - exp(-far/38.)); gl_FragColor = vec4(min(c, vec3(30.)), 1.); return;
  }
  vec3 q = p + normalize(vN)*.014;
  float sun = sunny(q)*max(dot(n, uSun), 0.);
  c = base*(porch(p, n) + uSunTone*sun);
  if(gloss > 0.){
    // 釉面和濕的地方會映出街上的天光
    vec3 r = reflect(eye, n); float fr = .04 + .9*pow(1. - max(dot(-eye, n), 0.), 5.);
    vec3 seen = mix(uBounce*.35, kind == 4 ? uHaze*1.2 : uSkyTone*2.4, smoothstep(.1, -.35, kind == 4 ? -1. : r.x))*exp(-max(p.x - X1, 0.)*.3);
    c += seen*fr*gloss + uSunTone*sunny(q)*pow(max(dot(r, uSun), 0.), 60.)*.9*gloss;
  }
  c = mix(c, uHaze, 1. - exp(-pow(far/34., 1.6)));
  gl_FragColor = vec4(min(c, vec3(30.)), 1.);
}
`,ni=`
varying vec3 vS, vN, vEye; uniform sampler2D tPlaster, tFloor; uniform vec3 uHaze; uniform float uWet; uniform vec4 uUnder;
float smear(vec2 p){ return dot(texture2D(tPlaster, p).rgb, vec3(.333)); }
void main(){
  vec3 p = vS, eye = normalize(vEye); float far = length(vEye);
  vec3 base = texture2D(tFloor, p.xz*1.15).rgb*vec3(.98, .92, .84);
  float d = smear(p.xz*.31 + .2), e = smear(p.xz*1.3), street = smoothstep(X0 - .035, X0 - .045, p.x);
  // 一塊一塊中間壓著的銅條
  vec2 g = abs(fract(vec2(p.x - .23, p.z - FZ)/vec2(.62, .75)) - .5)*vec2(.62, .75); float line = min(.31 - g.x, .375 - g.y), w = length(vec2(length(dFdx(p.xz)), length(dFdy(p.xz))))*.6 + 1e-5;
  base = mix(base, vec3(.42, .33, .18), smoothstep(.0022 + w, .0022 - w, line)*clamp(.0044/w, 0., 1.));
  if(street > 0.){
    // 柱子外面是一塊一塊的灰磚，跟磨石子中間隔著一條水泥
    vec2 q = p.xz/vec2(.2, .1); q.y += .5*mod(floor(q.x), 2.); vec2 at = (.5 - abs(fract(q) - .5))*vec2(.2, .1); float gap = min(at.x, at.y), h = hash1(floor(q));
    vec3 pave = mix(vec3(.2, .195, .185), vec3(.3, .28, .25), h)*(.6 + 1.1*smear(p.xz*.9)); pave = mix(pave, vec3(.2, .11, .08)*(.7 + .8*h), step(.86, h));
    pave *= mix(1., .45, smoothstep(.004 + w, .004 - w, gap)*clamp(.008/w, 0., 1.));
    pave = mix(vec3(.3, .29, .27)*(.7 + .7*e), pave, smoothstep(X0 - .15, X0 - .155, p.x)); base = mix(base, pave, street);
  }
  // 靠街的地方雨潑進來，裡面被人踩乾了一條路
  float wet = uWet*clamp(smoothstep(1.5, -.2, p.x + (d - .5)*3.4) + smoothstep(.54, .47, d)*.7, 0., 1.);
  float pool = uWet*smoothstep(.5, .44, d*.7 + e*.3 + p.x*.03);
  base *= mix(.86, .5, wet)*(.82 + .4*e);
  float k = sunny(p + vec3(0., .003, 0.));
  // 柱腳、牆腳
  float z = mod(p.z - (FZ - DEEP), GAP); vec2 near = vec2(max(max(X0 - p.x, p.x - X1), 0.), max(z - DEEP, 0.)*step(z, GAP*.5 + DEEP) + max(GAP - z, 0.)*step(GAP*.5 + DEEP, z));
  float foot = 1. - .55*exp(-length(near)/.09); foot *= 1. - .5*exp(-max(WALLX - p.x, 0.)/.16);
  // 停在旁邊的機車底下；放漿糊的那一台停得比較裡面
  vec2 bike = (p.xz - uUnder.xy)/uUnder.zw; foot *= 1. - .72*smoothstep(1.15, .35, length(bike));
  foot *= 1. - .74*smoothstep(1.2, .3, length(vec2((p.x - ${t(-.9)})/.86, parked(p.z)/.24)));
  vec3 c = base*(porch(vec3(p.x, LOW + .4, p.z), vec3(0., 1., 0.))*foot + uSunTone*uSun.y*k*mix(1., foot, .7));
  float cosv = max(-eye.y, 0.), fr = .035 + .965*pow(1. - cosv, 5.);
  float mirror = fr*mix(.35, 1., wet)*mix(.8, 1.15, pool)*(1. - .35*e); mirror = clamp(mirror, 0., .92);
  c *= 1. - mirror; float haze = 1. - exp(-pow(far/34., 1.6)); c = mix(c, uHaze, haze);
  gl_FragColor = vec4(min(c, vec3(30.)), mirror*(1. - haze));
}
`,ri=`
attribute float aKind; varying vec3 vS, vN, vEye; varying float vKind; uniform vec3 uOff; uniform float uFlip;
void main(){
  vS = position; vN = normal; vKind = aKind; vec3 w = position; if(uFlip > .5) w.y = 2.*${t(O)} - w.y; w += uOff;
  // 倒影裡的光跟真的那一邊一樣，所以視線也要照真的那一邊算
  vec3 cam = cameraPosition - uOff; if(uFlip > .5) cam.y = 2.*${t(O)} - cam.y; vEye = position - cam;
  gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.);
}`;function ii(e,t){if(e<k.x0)return 1;let[n,r]=[ir.az*Math.PI/180,ir.el*Math.PI/180],[i,a]=[-Math.sin(n)*Math.cos(r),Math.cos(n)*Math.cos(r)],[o,c]=[Math.max(e-k.x1,0)/i,(e-k.x0)/i],[l,u,f]=[t+a*o,a*(c-o),.07],p=((l-k.z+k.deep)%k.gap+k.gap)%k.gap;return s(d(k.deep-f,k.deep+f,p)*(1-d(k.gap-u-f,k.gap-u+f,p)))}var ai=[`尋鼠啟事`,`尋鼠啟事`,`協尋愛鼠`,`尋鼠`,`有看到牠嗎`,`請幫忙找牠`],oi=[`#f4b8c6`,`#f7e278`,`#bfe2a6`,`#b4d6ee`,`#f6c48a`],[F,I]=[256,362],[si,ci]=[8,5],li=58,ui=nn.length,L={w:.21,h:.297};function R(e,t,n,r,i,a,o=D,s=500,c=1.02){e.textAlign=`center`,e.textBaseline=`middle`;for(let l of t)e.save(),e.translate(n+i/2+a.range(-.03,.03)*i,r+a.range(-.05,.05)*i),e.rotate(a.range(-.07,.07)),e.font=`${s} ${(i*a.range(.92,1.07)).toFixed(1)}px ${o}`,e.fillText(l,0,0),e.restore(),n+=i*c}function z(e,t,n,r,i,a,o,s={}){let{cell:c=204,cols:l=5,zoom:u=1}=s,d=(c-2)/u,[f,p]=a>o?[d,d*o/a]:[d*a/o,d];e.save(),e.beginPath(),e.rect(r,i,a,o),e.clip(),s.flip&&(e.translate(2*r+a,0),e.scale(-1,1)),e.drawImage(t,n%l*c+(c-f)/2,Math.floor(n/l)*c+(c-p)*.5,f,p,r,i,a,o),s.mono&&(e.globalCompositeOperation=`saturation`,e.fillStyle=`#808080`,e.fillRect(r,i,a,o),e.globalCompositeOperation=`soft-light`,e.fillStyle=`#fff`,e.fillRect(r,i,a,o)),e.restore()}function re(e,t,n,r,i=44){e.save(),e.translate(t,n),e.rotate(r),e.fillStyle=`rgba(226,206,150,.62)`,e.fillRect(-i/2,-8,i,16),e.restore()}function ea(e,t,n=`#26231f`){let[r,i]=[I-li,F/8];e.strokeStyle=`rgba(40,36,30,.55)`,e.lineWidth=1,e.beginPath(),e.moveTo(0,r),e.lineTo(F,r);for(let t=1;t<8;t++)e.moveTo(t*i,r),e.lineTo(t*i,I);e.stroke(),e.fillStyle=n,e.font=`600 8.2px ${C}`,e.textAlign=`center`,e.textBaseline=`middle`;for(let n=0;n<8;n++)e.save(),e.translate((n+.5)*i,r+li/2),e.rotate(-Math.PI/2),e.fillText(tn(t),0,0),e.restore()}function ta(e,t,n,r,{small:i}){let a=b(r*53+11),o=ai[Math.floor(a.next()*ai.length)],[s,c]=[a.chance(.5),a.range(1,1.22)],l=(t,n,r,i=C,a=700)=>{e.textAlign=`center`,e.textBaseline=`middle`,e.font=`${a} ${r}px ${i}`,e.fillText(t,F/2,n)},u=(e,t,n)=>Math.min(t,n/[...e].length),d=t=>{e.fillStyle=t,e.fillRect(0,0,F,I)},f=[...o].join(o.length>4?``:` `);if(t.kind===`print`){d(`#f3f1ea`);let o=a.chance(.5);o?(e.fillStyle=a.chance(.6)?`#b3231b`:`#1d1b19`,e.fillRect(0,0,F,46),e.fillStyle=`#fff`):e.fillStyle=`#b3231b`,l(f,o?24:27,31,C,800),z(e,i,t.photo,52,54,152,126,{flip:s,zoom:c}),e.fillStyle=`#1f1c1a`,l(n,200,31,C,800),l(t.when,225,14,C,700),t.lines.forEach((e,t)=>l(e,249+t*21,u(e,17,236),C,500)),ea(e,r)}else if(t.kind===`hand`){if(d(`#f6f1e2`),a.chance(.5)){e.strokeStyle=`rgba(110,140,175,.4)`,e.lineWidth=1,e.beginPath();for(let t=40;t<I;t+=24)e.moveTo(0,t),e.lineTo(F,t);e.stroke()}let l=[`#24324f`,`#2a2624`,`#7c2620`][Math.floor(a.next()*3)];e.fillStyle=l;let f=Math.min(42,210/o.length);R(e,o,(F-o.length*f*1.06)/2,32,f,a,D,700,1.06),t.photo===void 0?(e.fillStyle=`rgba(150,130,95,.2)`,e.fillRect(66,62,124,108),e.fillStyle=l,R(e,`（照片掉了）`,78,118,16,a)):(e.save(),e.translate(F/2,117),e.rotate(a.range(-.07,.07)),e.fillStyle=`#fbfaf6`,e.fillRect(-68,-58,136,116),z(e,i,t.photo,-62,-52,124,104,{flip:s,zoom:c}),e.restore()),re(e,70,64,-.7),re(e,188,66,.6),e.fillStyle=l,R(e,n,24,199,32,a,D,700),R(e,t.when,24,228,Math.min(16.5,206/t.when.length),a),t.lines.forEach((t,n)=>R(e,t,24,254+n*23,u(t,19,204),a)),ut(r)?ea(e,r,l):R(e,tn(r),40,326,19,a,D,700,.72)}else if(t.kind===`copy`){d(`#dbdad4`),e.fillStyle=`#171615`,l(f,28,35,T,900),z(e,i,t.photo,28,56,200,142,{mono:!0,flip:s,zoom:c}),l(n,219,32,T,900),l(t.when,244,14,T,700),t.lines.forEach((e,t)=>l(e,265+t*20,17,T,700)),ea(e,r),e.fillStyle=`rgba(20,20,20,.4)`;for(let t=0;t<40;t++)e.fillRect(a.range(0,F),a.range(0,I),a.range(.6,2),a.range(.6,2));for(let t=0;t<3;t++)e.fillRect(a.range(0,F),0,.8,I)}else if(t.kind===`colour`){d(oi[r%oi.length]),e.fillStyle=a.chance(.5)?`#1f2a5c`:`#26201c`,R(e,o,(F-o.length*44)/2,34,Math.min(43,230/o.length),a,C,800,1.02);let l=a.chance(.5);z(e,i,t.photo,l?14:122,66,120,120,{flip:s,zoom:c});let[f,p]=[l?150:22,104];R(e,n,f,p,38,a,C,800),R(e,`不見了`,f+6,p+44,24,a,C,700),t.lines.forEach((t,n)=>R(e,t,20,214+n*27,u(t,25,200),a,D,700)),R(e,t.when,20,214+t.lines.length*27,Math.min(17,214/t.when.length),a,D,700),ea(e,r)}else if(t.kind===`red`){d(`#f4eee0`),e.strokeStyle=e.fillStyle=`#ad2a20`,e.lineWidth=5,e.strokeRect(9,9,F-18,I-18),e.lineWidth=1.4,e.strokeRect(16,16,F-32,I-32);let a=(t,n,r,i,a=700)=>{e.font=`${a} ${i}px ${T}`,e.textAlign=`center`,e.textBaseline=`middle`,[...t].forEach((t,a)=>e.fillText(t,n,r+a*i*1.16))};a(`尋鼠啟事`,212,50,40,900),z(e,i,t.photo,28,28,146,142,{flip:s,zoom:c*1.12}),e.fillStyle=`#221d1a`,a(n,160,196,32,900),t.lines.forEach((e,t)=>a(e,122-t*25,194,Math.min(20,128/[...e].length),600)),e.font=`700 13px ${T}`,e.textAlign=`left`,e.fillText(t.when,28,328),e.fillText(tn(r),142,328)}else d(`#fbfaf5`),z(e,i,t.photo,0,0,F,236,{flip:s,zoom:c}),e.fillStyle=`#1f1c1a`,e.textAlign=`left`,e.textBaseline=`middle`,e.font=`800 40px ${C}`,e.fillText(n,16,264),e.font=`600 14px ${C}`,e.fillText(`不見了`,104,256),e.fillText(t.when,104,274),t.lines.forEach((t,n)=>{e.font=`600 ${u(t,22,224)}px ${C}`,e.fillText(t,16,303+n*24)}),e.font=`700 17px ${C}`,e.fillText(tn(r),16,338)}var na=class{map;g;k;photos;wrote=[];constructor(e,t){this.k=t?.5:1,this.photos=e;let n=document.createElement(`canvas`);n.width=si*F*this.k,n.height=ci*I*this.k,this.g=n.getContext(`2d`),this.map=w(new dr(n)),Object.assign(this.map,{colorSpace:y,flipY:!1,minFilter:ro,magFilter:_,anisotropy:t?4:8})}*draw(e=()=>!1){let{g:t,k:n,wrote:r}=this,i=dt.filter(t=>!e(t)),a=!1;for(let[o,s]of nn.entries()){let c=e(s.name)?s.spare&&!e(s.spare)?s.spare:i.pop()??`小小`:s.name;r[o]!==c&&(r[o]=c,a=!0,t.save(),t.setTransform(n,0,0,n,o%si*F*n,Math.floor(o/si)*I*n),t.beginPath(),t.rect(0,0,F,I),t.clip(),ta(t,s,c,o,this.photos),t.restore(),yield)}a&&(this.map.needsUpdate=!0)}},n=e=>e.toFixed(4),ia=`
attribute vec4 aBill; varying vec2 vQ; varying vec3 vS, vN, vR, vEye; varying vec4 vBill; uniform vec3 uOff; uniform float uFlip, uTime;
float rnd(float k){ return fract(sin(aBill.z*917.3 + k*37.7)*4375.5); }
/** 四個角翹起來多高；膠黏得久了才會翹，新的服服貼貼 */
float lift(vec2 p){
  float h = 0.;
  for(int i = 0; i < 4; i++){
    float k = float(i), up = smoothstep(.42, 1., rnd(k))*smoothstep(.12, .6, aBill.y); if(up <= 0.) continue;
    vec2 c = vec2(i == 0 || i == 2 ? -1. : 1., i < 2 ? -1. : 1.)*vec2(${n(L.w/2)}, ${n(L.h/2)});
    float r = mix(.05, .115, rnd(k + 9.)), d = max(0., r - dot(abs(c - p), vec2(.8, .6)));
    h += up*(d*d/r)*(.55 + .06*sin(uTime*1.7 + k*2. + aBill.z*40.));
  }
  return h;
}
void main(){
  vec2 p = position.xy; vQ = vec2(p.x/${n(L.w)} + .5, .5 - p.y/${n(L.h)}); vBill = aBill;
  float bend = step(0., aBill.w), z = lift(p)*bend; vec2 e = vec2(.004, 0.);
  vec3 n = normalize(vec3((z - lift(p + e.xy)*bend)/e.x, (z - lift(p + e.yx)*bend)/e.x, 1.));
  mat3 m = mat3(instanceMatrix); vec3 s = (instanceMatrix*vec4(p, 0., 1.)).xyz, out1 = normalize(m[2]);
  vN = normalize(m*n); vR = normalize(m[0]);
  // 誰蓋住誰看先後順序，不看深度；只要離牆夠遠，不要陷進去（遠的地方深度分不細，要多一點）
  vec3 cam = cameraPosition - uOff; float far = distance(cam, s); s += out1*(z + .0016 + .00025*far);
  vS = s; if(uFlip > .5) cam.y = 2.*${n(O)} - cam.y; vEye = s - cam;
  vec3 w = s; if(uFlip > .5) w.y = 2.*${n(O)} - w.y;
  gl_Position = projectionMatrix*viewMatrix*vec4(w + uOff, 1.);
}`,aa=`
varying vec2 vQ; varying vec3 vS, vN, vR, vEye; varying vec4 vBill; uniform sampler2D tBills, tPlaster; uniform vec3 uHaze; uniform vec4 uCell;
float smear(vec2 p){ return dot(texture2D(tPlaster, p).rgb, vec3(.333)); }
void main(){
  vec2 q = vQ, size = vec2(${n(L.w)}, ${n(L.h)}); float age = vBill.y, seed = vBill.z;
  float fine = length(vec2(length(dFdx(q)), length(dFdy(q)))), w = fine*.16 + 1e-5;
  float rough = smear(q*.7 + seed*3.1), stain = smear(q*.21 + seed*5.7);
  // 離紙邊多遠（公尺，外面是負的）；舊的邊緣是毛的
  vec2 e = min(q, 1. - q)*size; float d = min(e.x, e.y) - (rough - .37)*.012*age;
  // 電話條：有些被撕走了
  float strip = floor(q.x*8.), gone = step(hash1(vec2(strip, seed*91.)), vBill.x < 0. ? 0. : age*.62)*step(${n(1-li/I)}, q.y)*step(0., q.y);
  float keep = smoothstep(-w, w, d)*(1. - gone);
  // 紙浮在牆上，旁邊有一圈軟軟的影子，往太陽的反方向偏
  vec2 away = q + vec2(-.018, -.012); vec2 o = max(-min(away, 1. - away), 0.)*size; float under = .55*exp(-dot(o, o)/.00003)*(1. - .7*gone);
  float a = max(keep, under); if(a < .004) discard;
  float cell = floor(abs(vBill.x) + .5); vec2 at = (vec2(mod(cell, uCell.x), floor(cell/uCell.x)) + clamp(q, .002, .998))*uCell.zw;
  // 淋過雨的，墨會暈開、會褪色；紙先變黃，再變灰
  vec3 c = texture2D(tBills, at, age*age*2.2).rgb;
  c = mix(c, vec3(dot(c, vec3(.3, .55, .15))) + vec3(.07, .055, .03), age*.42);
  c *= mix(vec3(1.), vec3(.86, .74, .53), age*(.45 + .5*smoothstep(.3, .45, rough)));
  float tide = smoothstep(.4, .36, stain)*age; c *= 1. - .16*tide; c *= 1. - .3*age*smoothstep(.012, 0., abs(stain - .39));
  // 刷漿糊留下的皺紋
  vec2 g = vec2(.012, 0.); float r0 = smear(q*.9 + seed); vec2 slope = vec2(smear(q*.9 + seed + g.xy) - r0, smear(q*.9 + seed + g.yx) - r0)*(.5 + 2.2*age)*smoothstep(.02, .004, fine);
  vec3 up = vec3(0., 1., 0.), n = normalize(normalize(vN) - vR*slope.x + up*slope.y);
  vec3 p = vS + normalize(vN)*.014; float sun = max(dot(n, uSun), 0.)*sunny(p);
  c *= porch(p, n) + uSunTone*sun;
  float far = length(vEye); c = mix(c, uHaze, 1. - exp(-pow(far/34., 1.6)));
  gl_FragColor = vec4(min(c*keep, vec3(30.))/a, a);
}
`;function oa(e,t,n,r=!1,i=si,a=ci){return it(new S({toneMapped:!1,depthWrite:!1,side:+!!r,uniforms:{...e,tBills:{value:n},tPlaster:{value:t},uFlip:{value:+!!r},uCell:{value:[i,a,1/i,1/a]}},vertexShader:ia,fragmentShader:st+ei+aa}))}var B=new g(1,0,0),V=new g(0,0,1),sa=e=>{let t=k.z-e*k.gap,n=t-k.deep,r=(e,t)=>new g(e,O,t);return{front:{at:r(k.x0,t),right:B,out:V,wide:k.x1-k.x0},walk:{at:r(k.x1,t),right:V.clone().negate(),out:B,wide:k.deep},back:{at:r(k.x1,n),right:B.clone().negate(),out:V.clone().negate(),wide:k.x1-k.x0},road:{at:r(k.x0,n),right:V,out:B.clone().negate(),wide:k.deep},pier:{at:r(A.x0,t),right:B,out:V,wide:A.x1-A.x0},side:{at:r(A.x0,n),right:V,out:B.clone().negate(),wide:k.deep},rear:{at:r(A.x1,n),right:B.clone().negate(),out:V.clone().negate(),wide:A.x1-A.x0}}};function ca(e,t,n,r=0,i=1){let{at:a,right:o,out:s}=e,c=new v,[l,u]=[Math.cos(r)*i,Math.sin(r)*i],d=new g(0,1,0),f=o.clone().multiplyScalar(l).addScaledVector(d,u),p=o.clone().multiplyScalar(-u).addScaledVector(d,l);return c.makeBasis(f,p,s).setPosition(a.clone().addScaledVector(o,t).addScaledVector(d,n))}function H(e,t,n,r=[]){let i=[],a=[],o=(t,o,s,c)=>{if(!((e,t)=>r.every(([n,r,i])=>Math.hypot(e-n,(t-r)*.8)>i))(t,o))return;a.length||(a=[...Array(ui).keys()].map(e=>[e,n.next()]).sort((e,t)=>e[1]-t[1]).map(([e])=>e));let l=a.pop();i.push({m:ca(e,t,o,c,n.range(.94,1.02)),look:[ut(l)?l:-l,s,n.next()]})},s=Math.max(1,Math.round(e.wide/.225));for(let r=0;r<6;r++)for(let i=0;i<s;i++)n.chance(t)&&o((i+.5)/s*e.wide+n.range(-.018,.018),.5+r*.272+n.range(-.05,.05),n.range(.35,1),n.range(-.09,.09));let c=Math.round(e.wide*15*t);for(let t=0;t<c;t++)o(n.range(.1,e.wide-.1),.62+(n.next()+n.next())*.6,n.range(0,.5)**1.3,n.range(-.13,.13));return i}function la(e,t,n,r,i=1){let a=new m(L.w*1.16,L.h*1.12,t?7:1,t?9:1);a.deleteAttribute(`uv`),a.deleteAttribute(`normal`);let o=new Float32Array(e.length*4);e.forEach((e,n)=>o.set([...e.look,t?1:-1],n*4)),a.setAttribute(`aBill`,new ie(o,4));let s=new se(a,n,e.length);if(e.forEach((e,t)=>s.setMatrixAt(t,e.m)),s.frustumCulled=!1,s.renderOrder=i,!r)return[s];let c=new se(a,r,0);return c.instanceMatrix=s.instanceMatrix,c.count=e.length,c.userData.shared=!0,c.frustumCulled=!1,c.renderOrder=i,[s,c]}var ua=(e,{big:t},n,r,i,a,o)=>{let[s,c]=a>o?[508,508*o/a]:[508*a/o,508];e.drawImage(t,n%2*512+(512-s)/2,Math.floor(n/2)*512+(512-c)/2,s,c,r,i,a,o)},da=(e,t,n,r,i=96)=>{e.save(),e.translate(t,n),e.rotate(r),e.fillStyle=`rgba(224,204,148,.6)`,e.fillRect(-i/2,-17,i,34),e.fillStyle=`rgba(255,250,225,.25)`,e.fillRect(-i/2,-17,i,6),e.restore()},[U,W]=[512,724],eo=class{map;g;photos;wrote=``;constructor(e){this.photos=e;let t=document.createElement(`canvas`);[t.width,t.height]=[U*2,W*2],this.g=t.getContext(`2d`),this.map=w(new dr(t)),Object.assign(this.map,{colorSpace:y,flipY:!1,minFilter:ro,magFilter:_,anisotropy:8})}*draw(e){let{g:t,photos:n}=this,r=[`糰子`,`元寶`,`平安`].map(e).join();if(r===this.wrote)return;this.wrote=r;let i=(e,n)=>{t.save(),t.setTransform(1,0,0,1,e%2*U,Math.floor(e/2)*W),t.beginPath(),t.rect(0,0,U,W),t.clip(),n(),t.restore()},a=(e,n,r,i=700)=>{t.textAlign=`center`,t.textBaseline=`middle`,t.font=`${i} ${r}px ${C}`,t.fillText(e,U/2,n)},o=(e,n)=>{let[r,i]=[8,W-116];t.strokeStyle=`rgba(40,36,30,.5)`,t.lineWidth=2,t.beginPath(),t.moveTo(0,i),t.lineTo(U,i);for(let e=1;e<r;e++)t.moveTo(e*U/r,i),t.lineTo(e*U/r,W);t.stroke(),t.fillStyle=n,t.font=`600 15px ${C}`,t.textAlign=`center`,t.textBaseline=`middle`;for(let n=0;n<r;n++)t.save(),t.translate((n+.5)*U/r,i+58),t.rotate(-Math.PI/2),t.fillText(e,0,0),t.restore()};i(0,()=>{t.fillStyle=`#f3f0e6`,t.fillRect(0,0,U,W),t.fillStyle=`#b3231b`,a(`尋　鼠　啟　事`,56,58,800),ua(t,n,2,76,104,360,300),t.fillStyle=`#211d1a`,a(e(`糰子`),455,78,800),a(`禮拜二　半夜`,526,38),a(`叫一聲會回頭`,576,30,500),o(`0000-228-117`,`#211d1a`)}),yield,i(1,()=>{let r=b(23);t.fillStyle=`#f7f1de`,t.fillRect(0,0,U,W),t.strokeStyle=`rgba(110,140,175,.42)`,t.lineWidth=2,t.beginPath();for(let e=96;e<W;e+=52)t.moveTo(0,e),t.lineTo(U,e);t.stroke(),t.fillStyle=`#26365a`,R(t,`尋鼠啟事`,58,62,92,r,D,700,1.08),t.save(),t.translate(264,272),t.rotate(-.035),t.fillStyle=`#fcfbf7`,t.fillRect(-150,-138,300,276),ua(t,n,3,-138,-126,276,238),t.restore(),da(t,130,146,-.7),da(t,404,142,.6),t.fillStyle=`#26365a`,R(t,e(`元寶`),46,460,82,r,D,700,1.08),R(t,`禮拜四　半夜`,236,470,43,r),R(t,`門窗都有鎖。`,50,552,54,r),R(t,`0000-841-306`,60,652,47,r,D,700,.66)}),yield,i(2,()=>{let e=b(5);t.fillStyle=`#fbf7ea`,t.fillRect(0,0,U,W),t.fillStyle=`#d2452f`,R(t,`找老鼠`,78,74,112,e,D,700,1.08);let n=(n,r,i)=>{t.strokeStyle=n,t.lineCap=t.lineJoin=`round`;for(let n=0;n<4;n++)t.save(),t.translate(e.range(-2.4,2.4),e.range(-2.4,2.4)),t.globalAlpha=.5,t.lineWidth=r*e.range(.6,1),t.beginPath(),i(t),t.stroke(),t.restore()},r=e=>{e.moveTo(120,330),e.bezierCurveTo(100,210,220,176,300,200),e.bezierCurveTo(410,214,436,316,398,382),e.bezierCurveTo(360,452,210,452,154,416),e.bezierCurveTo(126,396,124,366,120,330)};t.save(),t.beginPath(),r(t),t.clip(),t.fillStyle=`#d9a866`,t.globalAlpha=.55,t.fillRect(0,0,U,W),n(`#b98142`,7,e=>{for(let t=0;t<26;t++)e.moveTo(80+t*15,180),e.lineTo(30+t*15,460)}),t.restore(),n(`#7a4a1e`,7,r),n(`#7a4a1e`,6,t=>{t.moveTo(196,208),t.bezierCurveTo(176,160,236,150,232,196),t.moveTo(318,204),t.bezierCurveTo(322,152,376,170,356,218);for(let n of[190,236,300,346])t.moveTo(n,432),t.lineTo(n+e.range(-6,6),478);t.moveTo(404,372),t.bezierCurveTo(456,352,436,300,480,296)}),t.fillStyle=`#1f1a17`;for(let e of[226,306])t.beginPath(),t.arc(e,296,11,0,7),t.fill();n(`#1f1a17`,5,e=>(e.moveTo(240,346),e.quadraticCurveTo(266,372,294,344))),n(`#1f1a17`,3,e=>{for(let t of[-1,1])for(let n of[-10,2,14])e.moveTo(266+t*66,330+n*.6),e.lineTo(266+t*128,326+n*1.6)}),t.fillStyle=`#2b4b8f`,R(t,`蔥花`,60,538,74,e,D,700,1.1),t.fillStyle=`#2a2624`,R(t,`半夜十二點`,236,536,42,e),R(t,`我在睡覺。`,62,612,46,e),R(t,`０三之二號`,62,680,40,e)}),yield,i(3,()=>{let r=b(31);t.fillStyle=`#f8f5ec`,t.fillRect(0,0,U,W),t.fillStyle=`#232020`,R(t,`尋鼠啟事`,86,52,76,r,D,700,1.1),ua(t,n,0,72,100,368,250),da(t,88,106,-.6,84),da(t,424,106,.6,84),R(t,e(`平安`),42,404,82,r,D,700,1.08),R(t,`昨天半夜不見`,234,410,39,r,D,500,1.04),R(t,`很會咬籠子。`,46,486,47,r),R(t,`咬到一半會去喝水。`,46,550,45,r),o(`0000-011-041`,`#232020`)}),yield,this.map.needsUpdate=!0}},G={x:0,y:.3,z:k.z},[to,no]=[32,44],r=e=>e.toFixed(4),io=`
uniform sampler2D tStuck; uniform vec4 uBub[12], uCorner; uniform vec3 uTile; uniform float uTime;
const vec2 SIZE = vec2(${r(L.w)}, ${r(L.h)});
float stuck(vec2 p){ return texture2D(tStuck, p/SIZE + .5).r; }
/** 紙離柱子多高（公尺）：還沒貼到的地方鬆鬆的，氣泡是一顆一顆的小丘，角會翹起來，底下還有一塊凸起來的磁磚 */
float high(vec2 p){
  float loose = 1. - stuck(p), wave = sin(p.x*31. + 1.3*sin(p.y*17. + uTime*.4))*sin(p.y*23. + .7)*.5 + .5;
  float h = loose*(.0012 + .0044*wave);
  for(int i = 0; i < 12; i++){ vec4 b = uBub[i]; if(b.w <= 0.) continue; vec2 d = (p - b.xy)/b.z; float k = max(0., 1. - dot(d, d)); h += b.w*k*k*(3. - 2.*k); }
  vec2 s = SIZE*.5;
  vec4 far = vec4(dot(abs(vec2(-s.x, s.y) - p), vec2(.8, .6)), dot(abs(s - p), vec2(.8, .6)), dot(abs(-s - p), vec2(.8, .6)), dot(abs(vec2(s.x, -s.y) - p), vec2(.8, .6)));
  vec4 k = max(vec4(.075) - far, 0.); h += dot(uCorner, k*k)*7.;
  vec2 t = abs(p - uTile.xy) - vec2(.0205, .0452); h += uTile.z*.0026*smoothstep(.004, -.003, max(t.x, t.y));
  return h;
}
`,ao=`
${io}
varying vec2 vP; varying vec3 vS, vEye; uniform vec3 uOff, uAt;
void main(){
  vP = position.xy; vec2 s = SIZE*.5; vS = uAt + vec3(vP, .0015 + high(clamp(vP, -s, s))); vEye = vS - (cameraPosition - uOff);
  gl_Position = projectionMatrix*viewMatrix*vec4(vS + uOff, 1.);
}`,oo=`
${io.replace(`uniform float uTime;`,``)}
varying vec2 vP; varying vec3 vS, vEye; uniform sampler2D tMap, tPlaster; uniform vec3 uHaze, uAt;
float smear(vec2 p){ return dot(texture2D(tPlaster, p).rgb, vec3(.333)); }
void main(){
  vec2 s = SIZE*.5, e = s - abs(vP); float w = length(vec2(length(dFdx(vP)), length(dFdy(vP))))*.5 + 1e-6, keep = smoothstep(-w, w, min(e.x, e.y));
  vec2 p = clamp(vP, -s, s); float on = stuck(p), h = high(p);
  // 紙邊的影子：翹得越高，影子越寬、越淡
  vec2 o = max(-(s - abs(vP + vec2(-.5, .45)*(.002 + h))), 0.); float under = .5*exp(-dot(o, o)/(.000012 + h*h*.6));
  float a = max(keep, under); if(a < .004) discard;
  const vec2 g = vec2(.0014, 0.); vec2 slope = vec2(high(p + g.xy) - high(p - g.xy), high(p + g.yx) - high(p - g.yx))/(2.*g.x);
  // 貼服貼了，看得到底下磁磚的縫
  vec2 id, tilt; float tile = bricks(vec2(uAt.x + p.x - X0, uAt.y + p.y - LOW), id, tilt);
  float flat1 = on*smoothstep(.0012, .0002, h);
  vec2 fibre = (vec2(smear(p*5.1 + .2), smear(p*5.1 + .7)) - .37)*.1;
  vec3 n = normalize(vec3(-slope + tilt*.42*flat1 + fibre, 1.)), eye = normalize(vEye);
  vec3 c = texture2D(tMap, vec2(p.x, -p.y)/SIZE + .5).rgb*vec3(.93, .915, .86);
  c *= mix(1., .7 + .3*tile, flat1); c *= mix(vec3(1.), vec3(.94, .95, .93), on);
  vec3 q = vS + vec3(0., 0., .014); float sun = sunny(q);
  vec3 l = porch(q, n) + uSunTone*max(dot(n, uSun), 0.)*sun;
  vec3 r = reflect(eye, n); c = c*l + (uSunTone*sun*pow(max(dot(r, uSun), 0.), 18.)*.07 + uSkyTone*.05*max(-r.x, 0.))*on;
  gl_FragColor = vec4(min(c*keep, vec3(30.))/a, a);
}
`,so=class{mesh;corner=[1,1,1,1];bubbles=[];tile=1;odd=new g(.0435,-.0385,1);wrote=``;grid=new Uint8Array(to*no);stuck;canvas;photos;spots=Array.from({length:12},()=>new ra);bends=new ra(1,1,1,1);constructor(e,t,n){this.photos=n,this.canvas=document.createElement(`canvas`),[this.canvas.width,this.canvas.height]=[768,1060];let r=w(new dr(this.canvas));Object.assign(r,{colorSpace:y,flipY:!1,minFilter:ro,magFilter:_,anisotropy:8}),this.stuck=w(new te(this.grid,to,no,ee,ue)),this.stuck.minFilter=this.stuck.magFilter=_,this.mesh=new o(new m(L.w*1.2,L.h*1.14,40,56),it(new S({toneMapped:!1,depthWrite:!1,uniforms:{...e,tMap:{value:r},tPlaster:{value:t},tStuck:{value:this.stuck},uBub:{value:this.spots},uCorner:{value:this.bends},uTile:{value:this.odd},uAt:{value:new g(G.x,G.y,G.z)}},vertexShader:ao,fragmentShader:st+ei+oo}))),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1.3}draw(e){let t=e(`小豆`);if(t===this.wrote)return;this.wrote=t;let n=this.canvas.getContext(`2d`),[r,i]=[768,1060];cn(n,r,i,t),n.save(),n.translate(604,262),n.rotate(.05),n.fillStyle=`#fbfaf5`,n.fillRect(-122,-122,244,244),ua(n,this.photos,1,-112,-112,224,210),n.restore(),da(n,508,158,-.7),da(n,700,156,.6),this.mesh.material.uniforms.tMap.value.needsUpdate=!0}place(){let e=b(27);this.each((e,t)=>d(.055,0,Math.hypot(e*.7,t-L.h*.44))*200),this.corner.fill(1),this.bends.set(1,1,1,1),this.bubbles.length=0;for(let[t,n,r]of[[-.052,.082,1],[.05,.062,1.2],[-.012,.018,1.35],[-.066,-.03,.9],[.008,-.072,1.15],[-.045,-.105,.85],[.066,.006,.75],[.012,.108,.8],[.07,-.112,.9]])this.bubbles.push({x:t+e.range(-.004,.004),y:n+e.range(-.004,.004),r:.0145*r,h:.0036*r})}finish(){this.grid.fill(255),this.stuck.needsUpdate=!0,this.corner.fill(0),this.bubbles.length=0}press(e,t,n,r=1){this.each((i,a,o)=>Math.max(o,Math.min(255,o+255*r*d(n,n*.45,Math.hypot(i-e,a-t)))))}hold(e,t,n,r){let i=-1;for(let[a,[o,s]]of[[-1,1],[1,1],[-1,-1],[1,-1]].entries())this.corner[a]&&(this.corner[a]=Math.max(0,this.corner[a]-r*d(n,n*.45,Math.hypot(e-o*L.w/2,t-s*L.h/2))),this.corner[a]||(i=a));return i}get done(){let e=0;for(let t of this.grid)e+=t;return e/255/this.grid.length}each(e){for(let t=0;t<no;t++)for(let n=0;n<to;n++)this.grid[t*to+n]=e(((n+.5)/to-.5)*L.w,((t+.5)/no-.5)*L.h,this.grid[t*to+n]);this.stuck.needsUpdate=!0}update(e){this.spots.forEach((e,t)=>{let n=this.bubbles[t];n?e.set(n.x,n.y,n.r,n.h):e.w=0});let t=[this.bends.x,this.bends.y,this.bends.z,this.bends.w].map((t,n)=>a(t,s(this.corner[n]),9,e));this.bends.set(t[0],t[1],t[2],t[3]),this.odd.z=a(this.odd.z,this.tile,9,e)}},K=[[-.568,.01],[-.54,.055],[-.48,.105],[-.33,.142],[-.13,.15],[.01,.142],[.17,.12],[.285,.075],[.315,.012]],co=e=>{let t=0;for(;t<K.length-2&&e>K[t+1][0];)t++;let n=e=>{let[t,n]=[K[Math.max(0,e-1)],K[Math.min(K.length-1,e+1)]];return(n[1]-t[1])/(n[0]-t[0])},[[r,i],[a,o]]=[K[t],K[t+1]],c=a-r,l=s((e-r)/c),[u,d]=[l*l,l*l*l];return(2*d-3*u+1)*i+(d-2*u+l)*c*n(t)+(3*u-2*d)*o+(d-u)*c*n(t+1)},lo=(e,t)=>(e>.08?.16*(e-.08):e<-.1?.045*(e+.1):0)+(e=>-.017*d(.082,.02,e)+.0042*Math.exp(-(((e-.09)/.014)**2)))(Math.hypot(e,t))-.006*(t/.15)**2;function uo(e,t,n){let r=[],i=[],a=[],[o,s]=[K[0][0],K[K.length-1][0]],c=0;for(let a=0;a<=e;a++){let l=o+(s-o)*a/e,u=co(l),d=Math.min(.045,u*.85),f=u-d,p=lo(l,f)-Math.max(0,.05-u)*.5,m=[];for(let e of[-1,1]){let r=[[e*u*.98,p-.088,d*1.6+.045]];for(let t=n;t>0;t--){let i=t/n*1.72;r.push([e*(f+d*Math.sin(i)),p-d+d*Math.cos(i),d*i])}if(e<0){m.push(...r);for(let e=0;e<=t;e++){let n=e/t*2*f-f;m.push([n,lo(l,n)-Math.max(0,.05-u)*.5,Math.abs(n)-f])}}else m.push(...r.reverse())}c=m.length;for(let[e,t,n]of m)r.push(l,t,e),i.push(l,n)}for(let t=0;t<e;t++)for(let e=0;e<c-1;e++){let n=t*c+e;a.push(n,n+1,n+c,n+1,n+c+1,n+c)}let l=new de;return l.setAttribute(`position`,new h(new Float32Array(r),3)),l.setAttribute(`uv`,new h(new Float32Array(i),2)),l.setIndex(a),l.computeVertexNormals(),l}var es=[[[`#c8965f`,`#dcb485`,`#ecd8b9`,`#ab733f`]],[[`#1b1a1b`,`#2d2a2a`,`#3b3635`],[`#f1eee6`,`#dcd6ca`,`#c9c1b2`]],[[`#d07f34`,`#e39d55`,`#b9672a`],[`#1d1a1a`,`#332d2c`],[`#f3efe6`,`#ddd6c8`]],[[`#141316`,`#232026`,`#38323a`,`#0e0d10`]],[[`#7f858c`,`#9ba2a9`,`#62686f`,`#b3b8bd`]],[[`#f4f1ea`,`#dfd9cc`,`#cbc3b4`,`#fffdf6`]],[[`#8b7359`,`#5c4936`,`#a99072`,`#3f3226`]],[[`#dcc7a6`,`#a98e6c`,`#efe0c6`,`#5e4c3d`]]],ts=es.length,ns=.21,rs=e=>(.34+.66*d(.016,.062,e))*d(.1,.078,e);function*is(e,t,n,r,i,a){let o=t/ns,s=Array.from({length:7},(e,t)=>({x:r.range(-.07,.07),z:r.range(-.07,.07),k:t%n.length})),c=(e,t)=>{if(n.length<2)return n[0];let r=s[0];for(let n of s)Math.hypot(n.x-e,n.z-t)<Math.hypot(r.x-e,r.z-t)&&(r=n);return n[r.k]};e.save(),e.translate(t/2,t/2),e.scale(o,o),e.lineCap=`round`;let l=()=>{for(;;){let e=.1*Math.sqrt(r.next());if(r.next()<rs(e))return[e,r.range(0,Math.PI*2)]}};for(let t=0;t<300;t++){let[t,n]=l(),[i,o,s]=[Math.cos(n)*t,Math.sin(n)*t,r.range(.005,.014)],u=r.pick(c(i,o)),d=e.createRadialGradient(i,o,0,i,o,s);d.addColorStop(0,u),d.addColorStop(1,`${u}00`),e.globalAlpha=a,e.fillStyle=d,e.fillRect(i-s,o-s,2*s,2*s)}yield;for(let t=0;t<i;t++){let n=t>i*.88,[a,s]=l(),[u,d]=[Math.cos(s)*a,Math.sin(s)*a],f=r.range(.007,.023),p=s+Math.PI/2+r.range(-.7,.95),m=r.range(-.7,.7),[h,g]=[Math.cos(p)*f/2,Math.sin(p)*f/2];e.strokeStyle=r.pick(c(u+r.range(-.012,.012),d+r.range(-.012,.012))),e.globalAlpha=n?r.range(.4,.7):r.range(.1,.32),e.lineWidth=Math.max(17e-5,(n?.9:1.15)/o),e.beginPath(),e.moveTo(u-h,d-g),e.quadraticCurveTo(u-g*m,d+h*m,u+h,d+g),e.stroke(),t%200==199&&(yield)}e.restore()}var as=e=>{let t=w(new dr(e));return Object.assign(t,{colorSpace:y,flipY:!1,premultiplyAlpha:!0,anisotropy:8}),t},os=(e,t)=>{let n=document.createElement(`canvas`);return[n.width,n.height]=[e,t],n},ss=`outgoingLight = mix(outgoingLight, uHaze, 1. - exp(-pow(length(vViewPosition)/34., 1.6)));`;function cs(e,t){return e.onBeforeCompile=e=>{e.uniforms.uHaze=t,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uHaze;`).replace(`#include <opaque_fragment>`,`${ss}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`arcade-hazy`,e}function ls(e,t,n,r,i){let a=new E({color:e,roughness:.5,envMapIntensity:.9}),o={uHaze:r,uBalls:i,tHair:{value:t},uCells:{value:new le(...n)}};return a.onBeforeCompile=e=>{Object.assign(e.uniforms,o),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      varying vec3 vPad, vAt; varying vec2 vCut; varying float vCat;
      #ifdef USE_INSTANCING
      attribute float aCat;
      #endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vPad = position; vCut = uv; vCat = 0.; vec4 pad = vec4(position, 1.);
      #ifdef USE_INSTANCING
      pad = instanceMatrix*pad; vCat = aCat;
      #endif
      vAt = (modelMatrix*pad).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vPad, vAt; varying vec2 vCut; varying float vCat; uniform vec3 uHaze; uniform vec4 uBalls[6]; uniform sampler2D tHair; uniform vec2 uCells;
      ${oe}
      float under(vec3 p){ float k = 1.; for(int i = 0; i < 6; i++){ vec3 d = uBalls[i].xyz - p; float l2 = max(dot(d, d), 1e-6); k *= 1. - clamp(d.y/sqrt(l2), 0., 1.)*min(1., uBalls[i].w*uBalls[i].w/l2)*.9; } return k; }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float ring = length(vPad.xz), cat = floor(vCat + .5);
        vec2 cell = (vec2(mod(cat, uCells.x), floor(cat/uCells.x)) + clamp(vPad.xz/${ns} + .5, .004, .996))/uCells;
        vec4 hair = texture2D(tHair, cell)*step(ring, .104)*step(-.03, vPad.y);
        // 三層都斜著取，看不出一格一格；很淡，遠遠的只覺得舊，不會變成迷彩
        const mat3 SKEW = mat3(.36, .48, -.8, -.8, .6, 0., .48, .64, .6); vec3 lie = SKEW*vPad;
        float dust = grit(lie*19.)*.5 + grit(lie.yzx*47. + 4.)*.3 + grit(lie.zxy*113. + 9.)*.2, tiny = clamp(1.6 - length(fwidth(vPad))*1000., 0., 1.);
        diffuseColor.rgb = diffuseColor.rgb*(.88 + .24*dust) + vec3(.0085, .0076, .0063)*smoothstep(.48, .78, dust);
        // 坐久了，窩裡的皮磨得比較亮、比較黑
        float worn = smoothstep(.1, .03, ring); diffuseColor.rgb *= 1. - .2*worn;
        float seam = abs(vCut.y - .012), sew = smoothstep(.0016, .0006, seam)*step(.35, fract(vCut.x*150.));
        diffuseColor.rgb *= 1. - .55*smoothstep(.0045, .001, seam); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.3, .28, .25), sew*.55);
        diffuseColor.rgb = diffuseColor.rgb*(1. - hair.a) + hair.rgb;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(mix(.45, .55, dust) - .1*worn, .96, hair.a);`).replace(`#include <normal_fragment_maps>`,`
        float grain = (abs(grit(vPad*620.) - .5)*.62 + grit(vPad*1500. + 9.)*.38)*tiny;
        normal = gritBump(normal, grain*.00042*(1. - hair.a) + dot(hair.rgb, vec3(.0011))*tiny - smoothstep(.004, .0012, seam)*.0007*tiny, 1.);`).replace(`#include <opaque_fragment>`,`outgoingLight *= mix(under(vAt), 1., .08); ${ss}
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>`arcade-vinyl`,a}var q={x:0,z:j(0)+ar[0]},J=`#232226`,us={"-1:0":[`#d9d5ca`,J,6],"-1:1":[`#2b3f58`,J,4],"-1:2":[`#7a2620`,J,0],"0:0":[`#dcd8cc`,J,0],"0:1":[`#365a55`,`#7d5f45`,3],"0:2":[`#8c2a22`,J,5],"1:0":[`#c6c9c8`,J,2],"1:1":[`#31445c`,`#5b4436`,1],"1:2":[`#e6e2d6`,J,4],"2:0":[`#5d6a4c`,J,6],"2:1":[`#262729`,J,0],"2:2":[`#d2b25a`,`#6e5441`,3]};function*ds(e,t){let n=new di,r=function(){let e=[];for(let t=-1;t<=8;t++)for(let[n,r]of ar.entries()){let i=b(t*37+n*11+400),[a,o,s]=us[`${t}:${n}`]??[i.pick([`#d9d5ca`,`#2b3f58`,`#7a2620`,`#c6c9c8`,`#262729`,`#365a55`,`#8a8f92`]),i.pick([J,J,`#5b4436`]),Math.floor(i.next()*ts)];t===0&&n===0?e.unshift({...q,turn:0,paint:a,pad:o,cat:s}):e.push({x:or+i.range(-.06,.06),z:j(t)+r+i.range(-.03,.03),turn:i.range(-.08,.08),paint:a,pad:o,cat:s})}return e}(),i={value:Array.from({length:6},()=>new ra(0,-9,0,0))},a=new v,s=new c,u=(e,t)=>{t.forEach((t,n)=>e.setMatrixAt(n,a.makeRotationY(t.turn).setPosition(t.x,0,t.z))),e.frustumCulled=!1,n.add(e)},d={vertexColors:!0},f={paint:cs(new E({...d,roughness:.26,metalness:.08,envMapIntensity:1.2}),e),plastic:cs(new E({...d,roughness:.52}),e),rubber:cs(new E({...d,roughness:.88}),e),steel:cs(new E({...d,roughness:.24,metalness:.92,envMapIntensity:1.3}),e),metal:cs(new E({...d,roughness:.46,metalness:.6}),e)},p=e=>e.z>j(2);for(let e of[!0,!1]){let n=r.filter(t=>p(t)===e),i=new tr({},!1);nr({detail:+!t,b:{merge(t,n,r,a,o,s){let c=e?n:s;a!==`#1f1e1f`&&c.getIndex().count&&i.merge(t,c,r,a,o)},at(){return this},flat(){}}},-.45,O,0,-Math.PI/2,`#ffffff`,11),yield;for(let t of i.meshes(f,()=>e)){let r=new se(t.geometry,t.material,n.length);r.castShadow=e,r.receiveShadow=e,t.material===f.paint&&n.forEach((e,t)=>r.setColorAt(t,s.set(e.paint))),u(r,n)}yield}let m=t?192:352,_=os(m*4,m*2),ee=_.getContext(`2d`);for(let[e,t]of es.entries())ee.save(),ee.translate(e%4*m,Math.floor(e/4)*m),yield*is(ee,m,t,b(e*13+3),1500,.12),ee.restore();let te=os(t?512:1024,t?512:1024);yield*is(te.getContext(`2d`),te.width,es[0],b(77),9e3,.05);let ne=r.slice(1),y=new se(uo(34,12,4),ls(`#ffffff`,as(_),[4,2],e,i),ne.length);y.geometry.setAttribute(`aCat`,new ie(new Float32Array(ne.map(e=>e.cat)),1)),ne.forEach((e,t)=>y.setColorAt(t,s.set(e.pad))),u(y,ne),yield;let ae=new o(uo(96,30,8),ls(r[0].pad,as(te),[1,1],e,i));ae.castShadow=ae.receiveShadow=!0;let S=new o(function(e,t){let n=[],r=[],i=[],a=[],o=[],s=es[0][0].map(e=>new c(e));for(let c=0;c<t;c++){let t=x(.02,.096,Math.sqrt(e.next())),c=e.range(0,Math.PI*2),l=e.range(.007,.024),u=c+Math.PI/2+e.range(-.7,.9),d=e.range(-1.1,1.1),f=e.range(8e-4,.0052),p=e.range(16e-5,25e-5),m=e.pick(s),[h,g]=[Math.cos(c)*t,Math.sin(c)*t],_=n.length/3;for(let t=0;t<=6;t++){let s=t/6,c=u+d*(s-.5),v=p*(1-.6*s*s),ee=lo(h,g)+3e-4+f*Math.sin(s*Math.PI*e.range(.86,.94))+s*f*.3;for(let e of[-1,1]){n.push(h-Math.sin(c)*v*e,ee,g+Math.cos(c)*v*e),i.push(0,1,0),a.push(e,s);let t=.8+.3*s;r.push(m.r*t,m.g*t,m.b*t)}t<6&&o.push(_+t*2,_+t*2+1,_+t*2+3,_+t*2,_+t*2+3,_+t*2+2),h+=Math.cos(c)*l/6,g+=Math.sin(c)*l/6}}let l=new de;return l.setAttribute(`position`,new h(new Float32Array(n),3)),l.setAttribute(`normal`,new h(new Float32Array(i),3)),l.setAttribute(`color`,new h(new Float32Array(r),3)),l.setAttribute(`uv`,new h(new Float32Array(a),2)),l.setIndex(o),l}(b(9),t?200:640),function(){let e=it(new E({vertexColors:!0,roughness:.85,side:2,envMapIntensity:.6}));return e.depthWrite=!1,e.defines={...e.defines,USE_UV:``},e.onBeforeCompile=e=>void(e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.a *= (1. - vUv.x*vUv.x)*smoothstep(1., .55, vUv.y)*.72;`)),e.customProgramCacheKey=()=>`arcade-fluff`,e}());S.receiveShadow=!0;let oe=new di;return oe.position.set(q.x,0,q.z),oe.add(ae,S,function(){let e=new di,t=lt([[0,.001],[.041,.001],[.0435,.004],[.0525,.092],[.0555,.0945],[.056,.099],[.0535,.1005],[.0512,.096],[.0425,.007],[0,.006]],et(`#b9cdd0`,.38,0,{envMapIntensity:1}),56),n=lt([[0,.0795],[.018,.0815],[.034,.0785],[.047,.0805],[.0502,.0845]],et(`#efe8d8`,.24,0,{envMapIntensity:1.1}),40),r=new o(new l(.0506,.0478,.026,24,1,!0,-.2,1.15),et(`#ffffff`,.85,0,{map:nt(256,112,e=>{e.fillStyle=`#eadfbd`,e.fillRect(0,0,256,112),e.fillStyle=`#2c2723`,e.font=`700 78px ${D}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`漿　糊`,128,60)})}));r.position.y=.052,r.receiveShadow=!0;let i=et(`#b98a52`,.7),a=et(`#d9c9a4`,.9),[s,c]=[new g(-.012,.07,.006),new g(-.066,.186,.034)],u=et(`#a7abab`,.35,.9);return e.add(t,n,r,on(s,c,.0052,i,14),on(s.clone().lerp(c,.02),s.clone().lerp(c,.24),.0085,u,14),on(s.clone().lerp(c,-.12),s.clone().lerp(c,.04),.0095,a,14)),e.add(an([[0,.092,.0555],[.03,.074,.056],[.058,.05,.03],[.066,.043,0],[.058,.05,-.03],[.03,.074,-.056],[0,.092,-.0555]],.0013,u,40,6)),e.position.set(-.225,lo(-.225,.012),.012),e.rotation.set(0,-.5,-.03),e}()),n.add(oe),yield,{group:n,floor:{material:ae.material,uniforms:{uBalls:i,uWet:{value:0},uPuddle:{value:0},uRing:{value:0},uRingTime:{value:0}}}}}var ec={morning:e({key:`#ffdcb0`,keyK:3.4,az:ir.az,el:ir.el,rim:`#cfe0ff`,rimK:.7,raz:128,rel:34,sky:`#a3bde4`,skyK:.46,side:`#ffe6c4`,sideK:.22,saz:-90,floor:`#c9a27c`,floorK:.26,exposure:1,vignette:.3,saturation:1.03,bloom:.12,px:0,pz:0,pr:3,pd:0,back:1})},Y={x:0,y:-.004,z:.09},tc=[new g(0,0,0),new g(-.33,-.1,-.795),new g(-.465,-.25,-2.44),new g(-.57,-.385,-3.73)],nc={seat:0,pillar:0,back1:1,back2:2},rc={back1:[44,30],back2:[56,38],back3:[68,46],seats:[52,46]},ic=[34,28],ac={seat:[.6,3.4],pillar:[.7,3],back1:[3,8],back2:[4,10],back3:[2,16],old:[.3,2.6],potato:[.3,2.6],next:[.3,2.2],hollow:[.4,1.1],seats:[1.6,9]},oc=new Set([`hollow`,`seats`]),X={y:.55,x:.112,z:j(-1)},Z={x:A.x0+.16,y:.485,z:j(-1)},Q={x:A.x0,y:.5,z:j(-2)-k.deep+.23},$={x:-.5,y:.74,from:-1.45,to:1.45,secs:8.4,far:1.6,left:.3,el:18},sc=Math.PI/180,cc=(e,t)=>{let n=Math.min(tc.length-2,Math.max(0,Math.floor(e)));return t.lerpVectors(tc[n],tc[n+1],e-n)},lc=class e extends ct{zhen;glows=ec;marks={seat:{x:0,z:q.z,yaw:.35},palm:{x:Y.x,z:Y.z,yaw:-2.7}};shots={seat:{on:[-.06,.055,q.z],w:.36,h:.3,az:22,el:12,focus:`pet`,range:.14},pillar:{on:[G.x,G.y,G.z],w:.3,h:.42,az:3,el:-6,range:.3},back1:{on:[0,.17,-.04],w:.1,h:.36,az:8,el:0,range:.5},back2:{on:[0,.17,-.04],w:.1,h:.47,az:4,el:0,range:1.2},back3:{on:[0,.17,-.04],w:.1,h:.6,az:0,el:0,focus:[0,.17,-2.14],range:2.45},old:{on:[0,X.y,X.z],w:.46,h:.36,az:0,el:0,range:.12},potato:{on:[Z.x,Z.y,Z.z],w:.24,h:.33,az:-6,el:0,range:.12},next:{on:[Q.x,Q.y,Q.z],w:.3,h:.4,az:-104,el:0,range:.12},pet:{on:`pet`,w:.2,h:.19,az:-120,el:5},close:{on:`pet`,w:.115,h:.11,az:-150,el:6,push:.003},receipt:{on:[-.052,.1,-.02],w:.238,h:.27,az:-12,el:10,range:.09},hollow:{on:[q.x,-.004,q.z],w:.22,h:.2,az:16,el:38,range:.09,low:-.6},seats:{on:[0,0,0],w:.1,h:1,az:0,el:$.el,range:2.6,low:-.6}};back={glsl:`${st} vec3 backdrop(vec3 d){ return vec3(.8); }`,uniforms:{}};notice;slide=new g;maps;photos;hand;palm=new un(Y.x,Y.y,Y.z,void 0,`#d8d6d1`);rolling=new di;walls;stack;four;late;slip;slipK=0;slipPaper;walkers=[];stuck=0;walk=new ce(0);goal=0;waited=0;stride=0;led=!1;lens=34;lensTo=34;blur=[.6,3.4];drift=0;passing=-1;passed=0;frame=``;constructor(e,t,n,r,i){super(e,t,ec.morning),this.maps=n,this.photos=r,this.hand=i,Object.defineProperty(this,"framed",{get:()=>this.frame,set:e=>{let t=e===this.frame;this.frame=e,!t&&oc.has(e)&&this.arrive()}})}*build(){let{scene:e,maps:t,photos:n}=this,r=this.stage.quality.name===`low`;this.ease(`back`,()=>1,()=>{},1);let i=function(e,t){let n={uOff:{value:new g},uSun:{value:new g},uSunTone:{value:new c},uSkyTone:{value:new c},uBounce:{value:new c},uHaze:{value:new c},uPass:{value:new g(0,1.66,0)},uTime:{value:0},uWet:{value:1}},r={tPlaster:{value:e.plaster},tFloor:{value:e.floor}},i=e=>new S({toneMapped:!1,side:+!!e,uniforms:{...n,...r,uFlip:{value:+!!e}},vertexShader:ri,fragmentShader:st+ei+ti}),a=function(){let{side:e,done:t}=sr(),n=3.08,r=cr-N;for(let t=-3;t<=11;t++){let r=j(t),i=r-k.deep,{x0:a,x1:o}=k;e(M.Tile,[a,O,r],[o-a,0,0],[0,n,0]),e(M.Tile,[o,O,i],[a-o,0,0],[0,n,0]),e(M.Tile,[o,O,r],[0,0,-k.deep],[0,n,0]),e(M.Tile,[a,O,i],[0,0,k.deep],[0,n,0]),e(M.Tile,[A.x0,O,r],[A.x1-A.x0,0,0],[0,n,0]),e(M.Tile,[A.x1,O,i],[A.x0-A.x1,0,0],[0,n,0]),e(M.Tile,[A.x0,O,i],[0,0,k.deep],[0,n,0]);let[s,c]=[i+.1,r-.1];e(M.Beam,[o,1.9599999999999997,c],[A.x0-o,0,0],[0,.34,0]),e(M.Beam,[A.x0,1.9599999999999997,s],[o-A.x0,0,0],[0,.34,0]),e(M.Beam,[o,1.9599999999999997,s],[A.x0-o,0,0],[0,0,c-s])}e(M.Beam,[k.x1,1.9599999999999997,cr],[0,0,-r],[0,.34,0]),e(M.Beam,[k.x0,1.9599999999999997,N],[0,0,r],[0,1.4,0]),e(M.Beam,[k.x0,1.9599999999999997,N],[k.x1-k.x0,0,0],[0,0,r]),e(M.Ceiling,[k.x1,rr,N],[A.x1-k.x1,0,0],[0,0,r]),e(M.Shop,[A.x1,O,N],[0,0,r],[0,n,0]);let i=cr+12;e(M.Road,[ur,-.9,i],[6.3500000000000005,0,0],[0,0,P-i]),e(M.Road,[lr,-.9,i],[0,0,P-i],[0,.12,0]),e(M.Across,[ur,-.9,P],[0,0,i-P],[0,9.6,0]);let[a,o,s]=[-24.4,32,30];return e(M.Sky,[a,-1.78,P],[o,0,0],[0,s,0]),e(M.Sky,[a,-1.78,i+8],[0,s,0],[o,0,0]),e(M.Sky,[a,-1.78,P],[0,s,0],[0,0,i+8-P]),e(M.Sky,[a,-1.78+s,P],[0,0,i+8-P],[o,0,0]),t()}(),s=[new o(a,i(!1))];if(t){let e=new o(a,i(!0));e.userData.shared=!0,s.push(e)}let{side:l,done:u}=sr();l(M.Floor,[lr,O,cr],[A.x1-lr,0,0],[0,0,N-cr]);let d={value:[0,0,1,1]},f=new S({toneMapped:!1,transparent:!0,uniforms:{...n,...r,uFlip:{value:0},uUnder:d},vertexShader:ri,fragmentShader:st+ei+ni});Object.assign(f,{blending:5,blendSrc:201,blendDst:t?204:200,blendSrcAlpha:200,blendDstAlpha:201});let p=new o(u(),f);p.renderOrder=2,s.push(p);for(let e of s)e.frustumCulled=!1;return{meshes:s,uniforms:n,under:d}}({plaster:t.plaster.d,floor:t.terrazzo.d},!r);this.walls=i;let a=i.uniforms;a.uOff.value=this.slide,i.under.value=[-.4,q.z,.92,.25],e.add(...i.meshes),e.background=el,this.uniform(`wet`,a.uWet,2),yield,this.stack=new na(n,r),yield*this.stack.draw(),this.four=new eo(n),yield*this.four.draw(this.called);let s=t.plaster.d,l=oa(a,s,this.stack.map),u=r?void 0:oa(a,s,this.stack.map,!0),d=[],f=[];for(let e=-3;e<=11;e++){let t=sa(e),n=b(e*31+407),r=e<=0&&e>=-2?d:f,i=e>6?.8:1;if(e===1)f.push({m:ca(t.front,.352,1.1,-.03),look:[30,.32,.4]}),f.push(...H(t.pier,.22,n),...H(t.walk,1,n),...H(t.side,1,n),...H(t.road,1,n));else if(e>=0)e&&r.push(...H(t.front,i,n)),r.push(...H(t.walk,i,n),...H(t.side,i,n),...H(t.road,i,n)),r.push(...H(t.pier,i,n));else if(e===-1){let e=k.x1;r.push(...H(t.front,1,n,[[e-X.x,X.y-O,.15],[e+X.x,X.y-O,.15]]),...H(t.walk,1,n),...H(t.pier,1,n,[[Z.x-A.x0,Z.y-O,.14]]),...H(t.side,1,n))}else r.push(...H(t.walk,1,n),...H(t.back,1,n),...H(t.side,1,n,e===-2?[[.23,Q.y-O,.15]]:[]),...H(t.rear,1,n))}yield,e.add(...la(f,!1,l,u),...la(d,!r,l,u)),yield;let p=sa(1);this.late=la(H(p.front,1,b(88),[[.352,1.1,.13]]),!1,l,u);for(let e of this.late)e.visible=!1;let m=oa(a,s,this.four.map,!1,2,2),h=sa(-1),_=[{m:ca(h.front,k.x1-X.x,X.y-O,.035,1.03),look:[0,.86,.21]},{m:ca(h.front,k.x1+X.x,X.y-O-.012,-.045,1.03),look:[-1,.74,.63]},{m:ca(h.pier,Z.x-A.x0,Z.y-O,-.05,1.03),look:[-2,.3,.37]},{m:ca(sa(-2).side,.23,Q.y-O,.02,1.04),look:[3,0,.5]}];e.add(...this.late,...la(_,!0,m,void 0,1.2)),this.notice=new so(a,s,n),this.notice.draw(this.called),this.notice.mesh.visible=!1,e.add(this.notice.mesh),this.props.poster=e=>{let{notice:t}=this;e===1&&this.stuck!==1&&t.place(),e>=2&&t.finish(),this.stuck=e,t.mesh.visible=e>0},yield;let v=yield*ds(a.uHaze,r);this.rolling.add(v.group),this.floor=v.floor,e.add(this.rolling,this.palm.group),yield,this.zhen=this.addShade(`zhen`,new ot(rt(`down`),1.42,`#ffe9c9`)),this.zhen.want=0;for(let[e,[t,n,r]]of[[.72,-15,.34],[-3.6,-9,-.5],[1.05,-24,-.28]].entries()){let i=this.addShade(`walk${e}`,new ot(e===1?`coat`:`walker`,1.62,`#ffe2b8`));i.want=1,i.mesh.material.uniforms.uInk.value.set(`#6a625a`),i.mesh.material.uniforms.uGlow.value=.5,this.walkers.push({s:i,x:t,z:n,pace:r})}yield,this.slip=this.offer(),this.ease(`receipt`,()=>this.slipK,e=>void(this.slipK=e),5),e.add(this.slip),this.props.pass=e=>{e>this.passed&&(this.passing=0),this.passed=e},this.props[`pass!`]=e=>{this.passed=e,this.passing=-1};for(let e of[this.slip,this.palm.group,this.notice.mesh,...this.late,this.shades.zhen.mesh])e.userData.later=!0}offer(){let e=new di;return this.slipPaper=dn(er(`第二十三號`,[`茲收到`,`老鼠　一隻`,`辛苦了`],`您最後一次好好看著牠，是什麼時候？`,!0)),e.add(new o(sn(.15,.206,.0012),this.slipPaper),rn(this.hand,.075,.103,{skin:`#dba583`,coat:`#e2a72c`,size:.72})),e.rotation.set(-.07,.05,.02),e}static async load(t,n){let r=t.quality,i=async e=>{let t=await new ae().loadAsync(at+e);return await t.decode().catch(()=>{}),t},[a,o,s,c]=await Promise.all([ne(`./assets/quest/`,[`plaster`,`terrazzo`],r.name===`low`?4:8),i(`mice.webp`),i(`mice-big.webp`),en(`./assets/quest/hand.bin`)]);for(let e of Object.values(a))w(e.d),w(e.n);await p();let l=new e(t,n,a,{small:o,big:s},c);return await u(l.build()),await f(),l}heightAt(e,t){let n=this.palm.height(e,t)??Y.y;if(t>-.02)return n;let r=lo(e-q.x,t-q.z);return t<-.06?r:x(r,n,d(-.06,-.02,t))}pet=new g(0,0,q.z);contact(e,t){super.contact(e,t),!e&&t[1].y>-1&&this.pet.set(t[1].x,t[1].y,t[1].z)}between(e,t,n){let[r,i]=[this.wide(e),this.wide(t)];this.goal=x(nc[e]??3,nc[t]??3,n),this.lensTo=x(r,i,n),this.led=!0}wide(e){let[t,n]=rc[e]??ic;return x(t,n,s((this.stage.width/this.stage.height-.6)/.9))}arrive(){let e=this.frame;this.goal=nc[e]??3,this.walk.snap(this.goal),this.lens=this.lensTo=this.wide(e),[this.blur[0],this.blur[1]]=ac[e]??[.12,.36],this.waited=0,this.drift=0,this.move(0),this.compose()}light(e,t){super.light(e,t),t||(this.palm.snap(this.reach()),this.arrive(),i(this.stack.draw(e=>this.taken.has(tt(e)))),i(this.four.draw(this.called)),this.notice.draw(this.called))}reach(){return+(this.pet.z>-.12||this.stuck>=2&&this.frame!==`seat`)}move(e){let{walk:t,slide:n}=this,r=n.z,{x:i,y:o}=n;if(this.led?(t.x=a(t.x,this.goal,7,e),t.v=0):this.goal>t.x+1e-4&&t.x<.01&&this.pet.z<Y.z-.06&&this.waited<2.4?this.waited+=e:t.step(this.goal,.4,1,e),cc(t.x,n),e<=0)return;let c=s(Math.hypot(n.x-i,n.y-o,n.z-r)/e/.55);this.stride+=e*c*1.75,n.y-=Math.abs(Math.sin(this.stride*Math.PI))*.0065*d(.05,.6,c),n.x+=Math.sin(this.stride*Math.PI)*.004*d(.05,.6,c)}compose(){let{shots:e,slide:t,lens:n}=this,r=Math.tan(n*sc/2);for(let t of Object.values(e))t.fov=n;for(let t of[`back1`,`back2`,`back3`])e[t].h=.885*r;let i=[G.x+t.x,G.y+t.y,G.z+t.z];e.back1.focus=e.back2.focus=i;let a=(n,r,i,a)=>void(e[n].on=[r+t.x,i+t.y,a+t.z]);a(`old`,0,X.y,X.z),a(`potato`,Z.x,Z.y,Z.z),a(`next`,Q.x,Q.y,Q.z),a(`hollow`,q.x,-.004,q.z);let o=-Math.atan($.left*r*(this.stage.width/this.stage.height)),[c,l]=[$.el*sc,$.far];e.seats.az=o/sc;let u=x($.from,$.to,s(this.drift/$.secs));a(`seats`,$.x-Math.sin(o)*Math.cos(c)*l,$.y-Math.sin(c)*l,u-Math.cos(o)*Math.cos(c)*l),e.seats.h=2*l*r*.886}update(e,t){let{lights:n,slide:r,walls:i,stage:o,frame:s}=this,c=e*this.flow;this.led||(this.goal=nc[s]??3,this.lensTo=this.wide(s)),this.lens=a(this.lens,this.lensTo,this.led?9:1.7,e),s===`seats`&&(this.drift+=e),this.move(e),this.led=!1,this.compose();let l=s===`hollow`?r:null;n.focus.set(l?l.x:0,l?l.y:0,l?l.z+q.z:x(q.z+.02,Y.z-.04,d(-.15,.05,this.pet.z))),this.rolling.position.copy(r);for(let e of this.walkers)e.z+=e.pace*c,e.z>-6&&(e.z=-26),e.z<-30&&(e.z=-8),e.s.place(e.x+r.x,O+r.y+(e.x<-2.05?-.12:0)+Math.abs(Math.sin(this.time*5*Math.abs(e.pace)+e.x))*.016,e.z+r.z);let{zhen:u}=this;u.at.set(1.1+r.x,O+r.y,-.35+r.z),super.update(e,t),s===`seats`&&(u.mesh.visible=!1);let{now:f}=n,p=i.uniforms;p.uTime.value=this.time,p.uSun.value.copy(n.dir),p.uSunTone.value.copy(f.key).multiplyScalar(f.keyK/Math.PI),p.uSkyTone.value.copy(uc),p.uBounce.value.copy(dc),p.uHaze.value.copy(el);let m=ii(this.pet.x-r.x,this.pet.z-r.z);if(s!==`hollow`&&(n.key.intensity*=x(.06,1,m)),u.lit.copy(uc).multiplyScalar(.42).add(tl.copy(dc).multiplyScalar(.5)).add(tl.copy(p.uSunTone.value).multiplyScalar(.42*ii(1.1,-.35))),this.passing>=0){this.passing+=e;let t=this.passing/2.1;p.uPass.value.set(x(-4.22,-2.82,t),.72,d(0,.1,t)*d(1,.9,t)),t>=1&&(this.passing=-1)}else p.uPass.value.z=0;let h=oc.has(s);for(let e of this.late)e.visible=h;this.notice.update(e),this.palm.want=this.reach(),this.palm.update(e);let g=d(0,1,this.slipK);this.slip.visible=g>.01&&s===`receipt`,this.slip.position.set(-.05,.12-.3*(1-g)+Math.sin(this.time*1.3)*.0011,-.03),this.slip.visible&&ln(this.slipPaper,n,1.5);let[_,v]=ac[s]??[.12,.36];this.blur[0]=a(this.blur[0],_,2.4,e),this.blur[1]=a(this.blur[1],v,2.4,e),o.post.focus.near=this.blur[0],o.post.focus.far=this.blur[1]}dispose(){this.scene.traverse(e=>void(e.userData.shared&&e.material.dispose())),super.dispose()}},uc=new c(.62,.74,.92).multiplyScalar(.85),dc=new c(1,.82,.6).multiplyScalar(.35),el=new c(1.25,1.12,.98),tl=new c,nl=(e,t,n)=>{let r=(G.z+e.slide.z-t.z)/n.z;return r>0?{x:t.x+n.x*r-G.x-e.slide.x,y:t.y+n.y*r-G.y-e.slide.y}:null};export{lc as Arcade,G as n,L as r,nl as t};