import{$i as v,$r as de,Al as Y,Bi as dc,Br as i,Ci as a,Di as o,Dl as s,Ea as c,Fi as l,Fr as u,Gr as d,Hi as f,Hr as p,Ir as m,Jr as h,Li as g,Lr as _,Ni as e,Nr as y,Oa as b,Ol as x,Or as S,Qi as C,Qr as w,Sa as T,Si as E,Ti as D,Wi as O,Yi as k,Yr as A,Zi as j,ar as M,ba as ee,bi as N,ci,da as P,ei as ne,fa as re,fr as ie,gi as ae,hi as oe,jl as F,ka as se,kl as I,kr as ce,li as le,mi as ue,oa as L,oi as t,pi as et,va as tt,wi as R,wl as z,xa as B,ya as V,yi as nt,zr as rt}from"./index-Ddn9FWqb.js";import{c as it,n as at}from"./touch-DzbSg16G.js";import{n as ot}from"./hum-BzEWRYOz.js";import{t as st}from"./taxi-CX8OhWhH.js";import{t as ct}from"./landscape-CDM4iQqr.js";var lt=new p,H=new V,U=class{p=[];n=[];t=[];c=[];i=[];open=1;crude=!1;get triangles(){return this.i.length/3}vertex(e,t,n,r,i,a,o=0,s=0,c=0xffffff,l=this.open){return this.p.push(e,t,n),this.n.push(r,i,a),this.t.push(o,s),lt.set(c),this.c.push(lt.r,lt.g,lt.b,l),this.p.length/3-1}tone(e,t,n,r,i){this.c.splice(e*4,4,t,n,r,i)}tri(e,t,n){this.i.push(e,t,n)}sides(e){return this.crude?Math.max(3,Math.round(e*.6)):e}quad(e,t,n,r,i=0xffffff,a=[0,0,1,1],o=this.open){H.subVectors(t,e).cross(new V().subVectors(r,e)).normalize();let{x:s,y:c,z:l}=H,u=typeof o==`number`?[o,o,o,o]:o,d=[this.vertex(e.x,e.y,e.z,s,c,l,a[0],a[1],i,u[0]),this.vertex(t.x,t.y,t.z,s,c,l,a[2],a[1],i,u[1]),this.vertex(n.x,n.y,n.z,s,c,l,a[2],a[3],i,u[2]),this.vertex(r.x,r.y,r.z,s,c,l,a[0],a[3],i,u[3])];this.i.push(d[0],d[1],d[2],d[0],d[2],d[3])}add(e,t=new E,n=0xffffff,r=this.open){let i=this.p.length/3,[a,o,s]=[e.getAttribute(`position`),e.getAttribute(`normal`),e.getAttribute(`uv`)],c=new E().copy(t).invert().transpose();for(let e=0;e<a.count;e++)H.fromBufferAttribute(a,e).applyMatrix4(t),this.p.push(H.x,H.y,H.z),H.fromBufferAttribute(o,e).transformDirection(c),this.n.push(H.x,H.y,H.z),this.t.push(s?.getX(e)??0,s?.getY(e)??0),lt.set(n),this.c.push(lt.r,lt.g,lt.b,r);let l=t.determinant()<0,u=(e,t,n)=>l?this.i.push(e,n,t):this.i.push(e,t,n);if(e.index)for(let t=0;t<e.index.count;t+=3)u(i+e.index.getX(t),i+e.index.getX(t+1),i+e.index.getX(t+2));else for(let e=0;e<a.count;e+=3)u(i+e,i+e+1,i+e+2);return this}box(e,t,n,r,i=0xffffff,a=Math.min(t,n,r)*.08){return this.add(function(e,t,n,r){let i=new m,[a,o]=[[],[]],s=[e/2,t/2,n/2],c=Math.min(r,s[0]*.98,s[1]*.98,s[2]*.98),l=(e,t)=>e.map((e,n)=>e*(s[n]-(n===t?0:c))),d=e=>{let[t,n,r]=e.map(e=>new V(...e)),i=new V().subVectors(n,t).cross(new V().subVectors(r,t)).normalize(),s=e.reduce((e,t)=>e.add(new V(...t)),new V),c=i.dot(s)<0?[...e].reverse():e;i.dot(s)<0&&i.negate();for(let e=1;e<c.length-1;e++)for(let t of[c[0],c[e],c[e+1]])a.push(...t),o.push(i.x,i.y,i.z)};for(let e=0;e<3;e++)for(let t of[-1,1]){let[n,r]=[(e+1)%3,(e+2)%3];d([[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,a])=>{let o=[0,0,0];return o[e]=t,o[n]=i,o[r]=a,l(o,e)}))}if(c>1e-5){for(let e=0;e<3;e++)for(let t of[-1,1])for(let n of[-1,1]){let[r,i]=[(e+1)%3,(e+2)%3],a=(a,o)=>{let s=[0,0,0];return s[e]=a,s[r]=t,s[i]=n,l(s,o)};d([a(-1,r),a(1,r),a(1,i),a(-1,i)])}for(let e of[-1,1])for(let t of[-1,1])for(let n of[-1,1])d([l([e,t,n],0),l([e,t,n],1),l([e,t,n],2)])}return i.setAttribute(`position`,new u(new Float32Array(a),3)),i.setAttribute(`normal`,new u(new Float32Array(o),3)),i}(t,n,r,this.crude?0:a),e,i)}tube(e,t,n,r=0xffffff,i=!0){let a=this.sides(n),o=e.length,s=new V,c=new V(0,1,0),l=new V,u=[];for(let n=0;n<o;n++){s.subVectors(e[Math.min(o-1,n+1)],e[Math.max(0,n-1)]).normalize(),n===0&&c.set(+(Math.abs(s.y)>.9),Math.abs(s.y)>.9?0:1,0),c.addScaledVector(s,-c.dot(s)).normalize(),l.crossVectors(s,c);let i=typeof t==`number`?t:t(n/(o-1));u.push(this.p.length/3);for(let t=0;t<=a;t++){let o=t/a*Math.PI*2,[s,u]=[Math.cos(o),Math.sin(o)];H.set(0,0,0).addScaledVector(c,s).addScaledVector(l,u);let{x:d,y:f,z:p}=H;this.vertex(e[n].x+d*i,e[n].y+f*i,e[n].z+p*i,d,f,p,t/a,n,r)}}for(let e=0;e<o-1;e++)for(let t=0;t<a;t++){let[n,r]=[u[e]+t,u[e+1]+t];this.i.push(n,n+1,r,n+1,r+1,r)}if(i)for(let[t,n]of[[0,-1],[o-1,1]]){s.subVectors(e[Math.min(o-1,t+1)],e[Math.max(0,t-1)]).normalize().multiplyScalar(n);let i=this.vertex(e[t].x,e[t].y,e[t].z,s.x,s.y,s.z,.5,.5,r),c=this.p.length/3;for(let e=0;e<=a;e++){let n=(u[t]+e)*3;this.vertex(this.p[n],this.p[n+1],this.p[n+2],s.x,s.y,s.z,.5,.5,r)}for(let e=0;e<a;e++)n<0?this.i.push(i,c+e+1,c+e):this.i.push(i,c+e,c+e+1)}return this}geometry(){let e=new m;return e.setAttribute(`position`,new u(new Float32Array(this.p),3)),e.setAttribute(`normal`,new u(new Float32Array(this.n),3)),e.setAttribute(`uv`,new u(new Float32Array(this.t),2)),e.setAttribute(`tone`,new u(new Float32Array(this.c),4)),e.setIndex(this.i),e}mesh(e,t=!0){let n=new a(this.geometry(),e);return n.castShadow=t,n.receiveShadow=!0,n}},[ut,dt,en,tn]=[new t,new E,new V,new V],nn=1.3;function rn(e,t=10,n=20,r=1/0,i){let a=e.geometry,[o,s]=[a.getAttribute(`position`),a.index.array],c=s.length/3,l=e=>{let[r,i]=[Math.floor(o.getZ(e)/t)+64,Math.min(63,Math.max(0,Math.floor(o.getX(e)/n)+32))];return r*64+(r&1?63-i:i)},d=Int32Array.from({length:c},(e,t)=>l(s[t*3])),f=Uint32Array.from(d.keys()).sort((e,t)=>d[e]-d[t]||e-t),p=e.material.side===0&&c>300&&c<(i?12e4:6e4),m=p?c*3:0,h=o.count>65535?new Uint32Array(m+c*3):new Uint16Array(m+c*3),g=[],_=new Float32Array(p?c*4:0),v=(e,t,n,r,i)=>{H.fromBufferAttribute(o,n),en.fromBufferAttribute(o,r).sub(H).cross(tn.fromBufferAttribute(o,i).sub(H)).normalize(),e.set([en.x,en.y,en.z,en.dot(H)],t*4)};f.forEach((e,t)=>{t&&d[e]===d[f[t-1]]||g.push({start:m+t*3,end:0,a:t*3,b:0,box:new y,far:[]});let n=g[g.length-1];n.end=m+t*3+3,n.b=t*3+3;for(let r=0;r<3;r++)h[t*3+r]=h[m+t*3+r]=s[e*3+r],n.box.expandByPoint(H.fromBufferAttribute(o,s[e*3+r]));p&&v(_,t,s[e*3],s[e*3+1],s[e*3+2])});let b=p?i:void 0,x=new Float32Array(b?b.index.length/3*4:0),S=b?Uint8Array.from(f,e=>b.fine[e]):null;if(b)for(let e=0;e<b.index.length/3;e++){let[t,n,r]=[b.index[e*3],b.index[e*3+1],b.index[e*3+2]];v(x,e,t,n,r);let i=l(t),a=g.find(e=>d[f[(e.start-m)/3]]===i)??g[0];a.far.push(e);for(let e of[t,n,r])a.box.expandByPoint(H.fromBufferAttribute(o,e))}let C=new u(h,1);p&&C.setUsage(de),a.setIndex(C);let w=new V(1/0,0,0),T=({x:e,y:t,z:n})=>{if(Math.hypot(e-w.x,t-w.y,n-w.z)<nn)return;w.set(e,t,n);let r=0,i=b?.lots.map(t=>Math.hypot(e-t.x,n-t.z)>t.within);for(let a of g){if(a.a=r,i)for(let o of a.far){let a=o*4;!i[b.lot[o]]||x[a]*e+x[a+1]*t+x[a+2]*n<x[a+3]-nn||(h[r++]=b.index[o*3],h[r++]=b.index[o*3+1],h[r++]=b.index[o*3+2])}for(let o=a.start;o<a.end;o+=3){let a=(o-m)/3*4;i&&i[S[a/4]]||_[a]*e+_[a+1]*t+_[a+2]*n<_[a+3]-nn||(h[r++]=h[o],h[r++]=h[o+1],h[r++]=h[o+2])}a.b=r}C.clearUpdateRanges(),C.addUpdateRange(0,r),C.needsUpdate=!0},E=(e,t,n=1/0)=>{ut.setFromProjectionMatrix(dt.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let[r,i]=[1/0,0];H.setFromMatrixPosition(e.matrixWorld),p&&!t&&T(H);for(let e of g)if(ut.intersectsBox(e.box)&&e.box.distanceToPoint(H)<n){let[n,a]=t?[e.start,e.end]:[e.a,e.b];if(n>=a)continue;r=Math.min(r,n),i=Math.max(i,a)}r<i?a.setDrawRange(r,i-r):a.setDrawRange(0,-1)},D=()=>a.setDrawRange(m,c*3);return D(),e.onBeforeRender=(e,t,n)=>E(n,!1,r),e.onBeforeShadow=(e,t,n,r)=>E(r,!0),e.onAfterRender=e.onAfterShadow=D,e}function an(e){let t=new Map;for(let{geometry:n}of e)if(!t.has(n)){let e=[...new Set(Array.from(n.index.array))];t.set(n,{used:e,to:new Map(e.map((e,t)=>[e,t]))})}let n=e.reduce((e,n)=>e+t.get(n.geometry).used.length,0),[r,i,a,o,s]=[new Float32Array(n*3),new Int8Array(n*3),new Float32Array(n*2),new Float32Array(n*4),new Int16Array(n*4)],c=new Uint32Array(e.reduce((e,t)=>e+t.geometry.index.count,0)),[l,d,f]=[new dc,new V,new E],[p,h]=[0,0];for(let{geometry:n,matrix:u,tone:m}of e){let{used:e,to:g}=t.get(n),[_,v,y]=[n.getAttribute(`position`),n.getAttribute(`normal`),n.getAttribute(`uv`)];u.decompose(H,l,d),f.copy(u).invert().transpose();let b=[l.x,l.y,l.z,l.w].map(e=>Math.round(e*32767));for(let[t,n]of e.entries())H.fromBufferAttribute(_,n).applyMatrix4(u).toArray(r,(p+t)*3),H.fromBufferAttribute(v,n).transformDirection(f).multiplyScalar(127).round().toArray(i,(p+t)*3),a.set([y.getX(n),y.getY(n)],(p+t)*2),o.set(m,(p+t)*4),s.set(b,(p+t)*4);for(let e of n.index.array)c[h++]=g.get(e)+p;p+=e.length}let g=new m;return g.setAttribute(`position`,new u(r,3)),g.setAttribute(`normal`,new u(i,3,!0)),g.setAttribute(`uv`,new u(a,2)),g.setAttribute(`tone`,new u(o,4)),g.setAttribute(`spin`,new u(s,4,!0)),g.setIndex(new u(c,1)),g}var W=(e,t,n,r)=>x(e*n+r*1.7,t*n-r*.9,r+.37)*2-1,on=(e,t,n,r)=>1-Math.abs(W(e,t,n,r)),sn=(e,t,n)=>{let r=z(.5+.5*(e-t)/n);return s(t,e,r)+n*r*(1-r)};function cn(e){return e>-10?8-7*((e+10)/54)**2:8-26*((-10-e)/50)**2.2}var ln=e=>12.6+1.4*Math.sin(e*.083+1.1)+.7*Math.sin(e*.21),un=[[-33,20,-93,-61],[8,20,-61,-46],[4,32,36,54]],dn=[-38,13,50.4,54.3],er={low:5.4,mid:11,high:11},tr={x0:-37,x1:31.5,z0:-93,z1:53},nr={x:14,z:51,yaw:.27},rr={x:14.3,y:6.36,z:56.35,yaw:Math.PI/2+.03},ir={x0:-31,x1:.6,z0:42.6,z1:46.4,y:2.5,wall:{z0:46.4,z1:47.2,y:3.5}},G={x:-17.5,z:-82.5,r:2.35,base:9.3,lamp:24.2},ar=Math.atan2(4.3,4.1),or=[G.x+Math.sin(ar)*3.02,G.base+3.62,G.z+Math.cos(ar)*3.02],K={x:13.6,z:-10.2,yaw:-.52,length:6.6,beam:2.1,list:.3},q={path:[[7.4,-54.2],[3.6,-56.6],[-2.6,-58.9],[-9.4,-60.2],[-15.6,-59.6],[-20.5,-57.8]],floor:[1.25,1.2,1,.78,.2,-.7],half:[2.7,2.3,2.05,2.5,3,3.6],roof:[4.4,3.7,3.1,3.5,4.5,5.6]},J={x:-11.1,y:1.34,z:-61.9},sr={path:[[8.5,-44],[13.2,-51.5],[15.2,-58.5],[12.6,-65],[4.5,-71],[-5,-75.8],[-13,-78.2]],y:[1,2,3.9,5.9,7.7,8.9,9.3]},cr={path:[[14,51.5],[12.6,46.5],[9,40.5],[7.6,34.5],[8.6,28]],y:[6.25,5.2,2.95,1.45,.95]},lr={path:[[12.6,46.5],[6.5,44.8],[2.4,44.4],[2.2,39.5],[.6,35]],y:[5.2,3.1,2.5,1.55,.86]},ur=.66,dr=[{x:-5.3,z:30.6,rx:1.25,rz:.86,turn:.4,deep:.34},{x:-8.6,z:33.4,rx:.8,rz:.55,turn:-.5,deep:.22},{x:-2.7,z:33.8,rx:.62,rz:.5,turn:.9,deep:.18},{x:-7.4,z:27.9,rx:.5,rz:.72,turn:.2,deep:.2}];function ei(e,t,n){let[r,i]=[Math.cos(e.turn),Math.sin(e.turn)],[a,o]=[t-e.x,n-e.z],[s,c]=[(a*r+o*i)/e.rx,(-a*i+o*r)/e.rz],l=Math.atan2(c,s);return Math.hypot(s,c)*(1+.1*Math.sin(l*3+e.x)+.07*Math.sin(l*5+e.z*2))}var ti=[{x:-8,z:15.5,r:4,y:1.5},{x:-14,z:20.5,r:3.4,y:1.1},{x:-11.4,z:4.6,r:4.4,y:2.2},{x:-16.4,z:-7,r:5,y:2.9},{x:-24,z:11,r:3.8,y:1.3},{x:-28.5,z:-13,r:4.4,y:1.9},{x:-19.5,z:29,r:4,y:.9}],ni=[[5.6,-51.2],[-1,-51.9],[-8,-52.4],[-14,-54.2],[-17.4,-58],[-17.6,-63.5],[-21,-67.5],[-28,-67.2],[-36,-69.5],[-43,-75],[-46,-83],[-43,-92],[-34,-99],[-20,-103],[-4,-101],[12,-97],[30,-95],[70,-104],[90,-80],[70,-60],[30,-56],[14,-61],[8,-60.4],[6.6,-55.8]];function ri(e,t){let n=1e18,r=!1;for(let i=0,a=ni.length-1;i<ni.length;a=i++){let[o,s]=ni[i],[c,l]=ni[a],[u,d]=[c-o,l-s],f=z(((e-o)*u+(t-s)*d)/(u*u+d*d)),[p,m]=[e-o-u*f,t-s-d*f];n=Math.min(n,p*p+m*m),s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r?Math.sqrt(n):-Math.sqrt(n)}function ii(e,t,n){let r=1e18,i=0,a=0;for(let o=0;o<e.length-1;o++){let[s,c]=e[o],[l,u]=[e[o+1][0]-s,e[o+1][1]-c],d=z(((t-s)*l+(n-c)*u)/(l*l+u*u)),[f,p]=[t-s-l*d,n-c-u*d],m=f*f+p*p;m<r&&(r=m,i=o+d,a=Math.sign(l*p-u*f))}return{d:Math.sqrt(r),at:i,side:a}}var ai=(e,t)=>{let n=Math.min(e.length-2,Math.floor(t)),r=t-n;return s(e[n],e[n+1],r*r*(3-2*r))},oi=[],si={y:0,rock:0,grass:0,path:0};function te(e,t,n=!1){let r=cn(t)-e,i=0,a=0,o=0,c;if(r>0)c=r<12?-.06*r:-.72-.042*(r-12);else{let n=-r;c=.085*n-.062*sn(0,n-6.5,1.2)+.1*Math.exp(-(((n-7.4)/1.7)**2))+.05*Math.sin(t*.38+.6*Math.sin(t*.11))*Math.exp(-(((n-4.6)/2.6)**2));let i=n-ln(t),o=Y(35,22,t)*Y(-51,-38,t);if(i>-3&&o>0){let n=2.7+1.15*W(e*.5,t,.075,11),r=Y(-.8,6.6,i+1.3*W(e,t,.19,5)),s=o*(n*r-.9*Y(8,15,i)*r+.36*W(e,t,.24,7)*r);c+=s,a=Math.max(a,o*Y(1.5,9,i+3.4*W(e,t,.22,8)))}a=Math.max(a,Y(7,13,i)*(1-o))}let l=z((t+2.2*W(e,0,.09,3)-30.5)/22),u=6.3*s(l,l*l*(3-2*l),.55),d=2.5*Y(35.5,41.5,t)*Y(-3.4,.6,e),f=Y(9.6,3.2,e),p=s(u,d,f);if((p=Math.max(p,6.3*Y(50.6,54.2,t+.5*W(e,t,.6,13))))>0){let n=f*Y(49.5,51.5,t)*(1-Y(54,55,t));c=s(c,Math.max(0,c*.35),z(p/3))+p,e<4&&t>40&&(c=s(Math.min(c,s(2.5,6.4,Y(50,52,t))),c,Y(1,4,e))),a=Math.max(a,Y(.35,1.5,p+.5*W(e,t,.33,17))*(1-.9*f)),i=Math.max(i,n),i=Math.max(i,f*Y(.3,1.1,p)*.65*Y(5,1,e)*(1-Y(53.4,54.6,t)));let r=Y(53.2,54.6,t);if(r>0&&(c=s(c,6.3+.4*Math.max(0,t-63.4)*(.75+.5*x(e*.05,3,t*.06))+.5*Y(63,65,t)*W(e,t,.3,19),r)),t>54.6&&(a=1),e<-30){let n=Math.exp(-(((e+47)/11)**2)-((t-66)/20)**2);c+=6.8*n*Y(48.5,56,t);let r=Y(-52+3*W(e,t,.12,23),-62,e+.16*(t-60));r>0&&(c=s(c,-4,r**1.6),i=Math.max(i,Y(.45,.72,r)),a*=1-Y(.48,.75,r))}}if(e<9&&e>-18&&t>20&&t<46){let n=Math.hypot((e+4.2)/9.2,(t-31.4)/7.4)+.15*W(e,t,.33,21)+.05*W(e,t,1.1,22),o=Y(1.06,.8,n);if(i=Math.max(i,Y(1.2,1.02,n)*Y(-1.5,.5,r)),o>0){let n=.7+.15*W(e,t,.5,31)+.13*(on(e,t,.9,33)-.5)+.05*W(e,t,2.3,35)+.05*(on(e,t,1.9,37)-.55);for(let r of dr){let i=ei(r,e,t);i>1.7||(n=i<1?.7100000000000001-r.deep*(1-i**3)-.05*Y(1,.8,i):s(Math.max(n,.7100000000000001),n,Y(1.05,1.7,i)))}c=s(c,Math.max(n,c*.6+n*.4),o),i=Math.max(i,Y(.25,.7,o)),a*=1-o}}for(let n of ti){let r=Math.hypot(e-n.x,t-n.z)/n.r;if(r>1.7)continue;let a=r+.22*W(e,t,.42,41)+.1*W(e,t,1.3,42);if(a>1.35)continue;let o=s(-2.4,n.y-3,Y(1.3,.35,a))+.5*(on(e,t,.55,43)-.45)*Y(1.2,.6,a);o>c&&(c=o,i=1)}if(t<-42){let r=ri(e,t),o=s(2.5,13,Y(5,15,e)),l=Y(6,10.5,e),u=r+(l<1?(1-l)*(.9*W(e,t,.28,51)+.45*W(e,t,.8,52)):0)+(l>0?l*1.4*W(e,t,.12,53):0),d=z((u+.6)/o);if(d>0){let n=9.1-2*Y(-6,26,e)*Y(-95,-60,t)+.45*W(e,t,.11,55)+.7*Y(0,9,r)-.9*Y(-60,-52,t),o=s(1-(1-d)**1.8,d*d*(3-2*d),Y(4,14,e)),l=s(Math.min(c,1),n,o);l>c&&(c=l);let u=(1-Y(.93,1,d))*Y(10.2,5.8,e);i=Math.max(i*(1-d),u),a=Math.max(a,s(Y(.86,1,d+.12*W(e,t,.5,57)),Y(.04,.3,d),Y(6.4,9.6,e)))}if(!n&&t<-50&&t>-66&&e<12&&e>-26){let n=ii(q.path,e,t),r=ai(q.half,n.at),o=Y(r+1.75,r+.62,n.d);if(o>0){let l=ai(q.floor,n.at)+.07*W(e,t,.9,61)+.26*Y(r*.6,r,n.d)**2;c=s(c,Math.min(c,l),o),i=s(i,.25+.75*Y(.45,.8,n.d/r+.3*W(e,t,.7,63)),o),a*=1-o}}}t<-43&&(i=Math.max(i,Y(1,-7,e)*Y(-43,-48,t)*Y(3.2,1.2,c)));for(let n of[cr,lr,sr]){if(!(n===sr?t<-41&&e>-17&&e<20:t>26&&e>-3&&e<18))continue;let r=ii(n.path,e,t),a=Y(2.6,.85,r.d);if(a<=0)continue;c=s(c,ai(n.y,r.at),a);let l=Y(1.25,.45,r.d+.32*W(e,t,.8,71));o=Math.max(o,l),i*=1-a*.8}if(t<-70&&e<0){let n=Math.hypot(e-G.x,t-G.z),r=Y(9.5,5.5,n);c=s(c,G.base,r)}for(let r of oi){if(n&&r.id===`cave`)continue;let i=Math.hypot(e-r.x,t-r.z);i<r.r*1.9&&(c=s(c,r.y,Y(r.r*1.9,r.r,i)))}return si.y=c,si.rock=z(i),si.grass=z(a),si.path=z(o),si}var li={stop:[11,47.9,.86],dune:[25.4,1.2,.35],shore:[15.2,1.6,Math.PI/2],rocks:[-4.7,32.4,.25],boat:[15.55,-9.1,1.05],pier:[-27.4,43.9,Math.PI/2],lighthouse:[-14.2,-79.3,.9],cave:[-9.2,-60,1.45]};for(let[e,[t,n]]of Object.entries(li))e!==`pier`&&oi.push({id:e,x:t,z:n,r:1,y:te(t,n).y});var ui=(e,t)=>Math.min(...Object.values(li).map(([n,r])=>Math.hypot(e-n,t-r))),di=(e,t,n=0)=>e>ir.x0+n&&e<ir.x1+.5&&t>ir.z0+n&&t<ir.wall.z0-n*.4,ea=class{xs;zs;y;tag;constructor(e,t,n){this.xs=e,this.zs=t;let[r,i]=[e.length,t.length];this.y=new Float32Array(r*i),this.tag=new Float32Array(r*i*4);for(let a=0;a<i;a++)for(let o=0;o<r;o++){let[c,l]=[e[o],t[a]],u=te(c,l),d=a*r+o,f=n?Y(0,.7,Math.min(c-e[0],e[r-1]-c,l-t[0],t[i-1]-l)):1;this.y[d]=n&&f<1?s(n.height(c,l),u.y,f):u.y,this.tag.set([u.rock,u.grass,u.path,1],d*4)}}height(e,t){return this.blend(this.y,1,0,e,t)}cover(e,t,n){return this.blend(this.tag,4,n,e,t)}normal(e,t,n=this.y){let{xs:r,zs:i}=this,[a,o]=[r.length,i.length],[s,c,l,u]=[Math.max(0,e-1),Math.min(a-1,e+1),Math.max(0,t-1),Math.min(o-1,t+1)],d=(n[t*a+c]-n[t*a+s])/(r[c]-r[s]),f=(n[u*a+e]-n[l*a+e])/(i[u]-i[l]),p=Math.hypot(d,1,f);return[-d/p,1/p,-f/p]}look(e,t){let n=(t*this.xs.length+e)*4,[r,i,a,o]=this.tag.subarray(n,n+4),c=ia(this.xs[e],this.zs[t]);return[r,i,a,c<1?s(.09,Math.max(.5,o),c):o]}blend(e,t,n,r,i){let{xs:a,zs:o}=this,s=ra(a,r),c=ra(o,i),l=z((r-a[s])/(a[s+1]-a[s])),u=z((i-o[c])/(o[c+1]-o[c])),d=a.length,[f,p]=[(c*d+s)*t+n,d*t],[m,h,g,_]=[e[f],e[f+t],e[f+p],e[f+p+t]];return l+u<1?m+(h-m)*l+(g-m)*u:_+(g-_)*(1-l)+(h-_)*(1-u)}has(e,t){let{xs:n,zs:r}=this;return e>n[0]&&e<n[n.length-1]&&t>r[0]&&t<r[r.length-1]}},ta=class extends ea{reef;hole;whole;constructor(e,t=3){super(na(-20,33,-64,92,e),na(-96,56,-116,96,e));let[n,r,i,a]=[ra(this.xs,-12.4),ra(this.xs,2.6),ra(this.zs,24.6),ra(this.zs,38.1)];this.hole={i0:n,i1:r,j0:i,j1:a};let o=(e,n,r)=>Float32Array.from({length:(r-n)*t+1},(i,a)=>{let o=Math.min(r-1,n+Math.floor(a/t));return s(e[o],e[o+1],(a-(o-n)*t)/t)});this.reef=new ea(o(this.xs,n,r),o(this.zs,i,a),this),this.whole=this.y.slice();for(let[e,t]of this.zs.entries())if(t<-50&&t>-66)for(let[n,r]of this.xs.entries())r<12&&r>-26&&(this.whole[e*this.xs.length+n]=te(r,t,!0).y);this.open(this),this.open(this.reef)}open(e){let{xs:t,zs:n,y:r,tag:i}=e,a=t.length;for(let o=0;o<n.length;o++)for(let s=0;s<a;s++){let c=o*a+s;i[c*4+3]=this.bright(t[s],n[o],r[c],e===this&&this.seam(s,o)?this.whole:this.y)}}bright(e,t,n,r){let i=0;for(let a=0;a<8;a++){let[o,s]=[Math.cos(a*Math.PI/4),Math.sin(a*Math.PI/4)],c=0;for(let i of[.7,1.6,3.6,8])c=Math.max(c,(this.blend(r,1,0,e+o*i,t+s*i)-n)/i);i+=1-c/Math.hypot(1,c)}return(i/8)**1.2}crowd(e){let{xs:t,zs:n,tag:r}=this.reef;for(let{x:i,z:a,r:o}of e){let e=o*1.3+.12;for(let c=ra(n,a-e);c<n.length&&n[c]<a+e;c++)for(let l=ra(t,i-e);l<t.length&&t[l]<i+e;l++)r[(c*t.length+l)*4+3]*=s(.42,1,Y(o*.72,e,Math.hypot(t[l]-i,n[c]-a)))}}height(e,t){return this.reef?.has(e,t)?this.reef.height(e,t):super.height(e,t)}dug(e,t){let n=t*this.xs.length+e;return this.whole[n]-this.y[n]>1e-4}crown(e,t){let[n,r]=[this.xs[e],this.zs[t]],{rock:i,grass:a,path:o}=te(n,r,!0);return[i,a,o,this.bright(n,r,this.whole[t*this.xs.length+e],this.whole)]}seam(e,t){if(this.dug(e,t)||!(this.dug(e-1,t)||this.dug(e+1,t)||this.dug(e,t-1)||this.dug(e,t+1)))return!1;let n=ii(q.path,this.xs[e],this.zs[t]);return n.d>ai(q.half,n.at)}normal(e,t,n=this.seam(e,t)?this.whole:this.y){return super.normal(e,t,n)}top(e,t){let n=this.height(e,t);if(t>-49||t<-67||e>13||e<-27)return n;let r=this.blend(this.whole,1,0,e,t),i=ii(q.path,e,t);return i.d>ai(q.half,i.at)||r-ai(q.floor,i.at)>ai(q.roof,i.at)?r:n}ground(e,t){return di(e,t)?ir.y:this.height(e,t)}sky(e,t){let[n,r]=[ra(this.xs,e),ra(this.zs,t)];return this.tag[(r*this.xs.length+n)*4+3]}};function na(e,t,n,r,i){let a=[],o=Math.round((t-e)/i);for(let n=0;n<=o;n++)a.push(e+(t-e)*n/o);for(let e=t,n=i;e<r;)a.push(e+=n*=1.17);for(let t=e,r=i;t>n;)a.unshift(t-=r*=1.17);return Float32Array.from(a)}function ra(e,t){let n=0,r=e.length-2;for(;n<r;){let i=n+r+1>>1;e[i]<=t?n=i:r=i-1}return n}function ia(e,t){if(t>-50||t<-66||e>9||e<-23)return 1;let n=ii(q.path,e,t);if(n.d>ai(q.half,n.at)+.6)return 1;let r=Math.min(n.at-.75,(4.35-n.at)*1.1);return 1-Y(-.1,1.5,r)}var aa=e=>30.2+.9*Math.sin(e*.11+.8)-7.5*Y(-38,-47,e)+.4*Math.sin(e*.31);function oa(e,t,n){if(t<tr.x0||t>tr.x1||n<tr.z0||n>tr.z1)return!1;if(di(t,n))return di(t,n,.22);if(n>40&&t<.9)return!1;let r=e.height(t,n);if(Math.hypot(e.height(t+.45,n)-e.height(t-.45,n),e.height(t,n+.45)-e.height(t,n-.45))/.9>.95)return!1;if(n<-50&&n>-66&&t<8&&t>-26){let e=ii(q.path,t,n),i=ai(q.half,e.at);if(e.d<i+.4)return e.d<i-.45&&r>.42}return n<-61||n<-52&&t<6?t>17.5&&n<-61?!1:r>3&&ri(t,n)>(t<6?2.6:-6)&&t>-33&&n>-93:t>aa(n)-.55?!1:n>23&&n<43&&t<3.6?r>.42&&dr.every(e=>ei(e,t,n)>1.06)&&Math.hypot((t+4.2)/9.2,(n-31.4)/7.4)<.98:t-cn(n)>.05&&r>-.05}function sa(e,t,n,r){if(di(t,n))return`stone`;let i=te(t,n);if(i.path>.5)return n>26||n<-44?`dirt`:`sand`;if(i.rock>.5)return`stone`;if(i.grass>.5)return`grass`;let a=t-cn(n);return a<3.4||a<r||ia(t,n)<.99&&e.height(t,n)<.7?`wet`:`sand`}var n=(e,t,n,r,i,a)=>({id:e,name:t,x:n,z:r,reach:i,tags:a}),ca=[n(`stop`,`濱海公路旁`,13.6,50,3.6,[`high`,`view`]),n(`dune`,`沙丘`,25.6,2.6,3.4,[`high`,`view`,`shelter`]),n(`shore`,`浪邊`,14.6,1.6,3.4,[`water`,`view`]),n(`rocks`,`礁岩水窪`,-4.4,33.6,2.6,[`water`,`food`]),n(`boat`,`擱淺的漁船`,14.6,-8.2,4,[`dark`,`shelter`,`food`]),n(`pier`,`堤防`,-25.8,44.4,3,[`water`,`view`]),n(`lighthouse`,`燈塔下`,-13.2,-78.4,3.4,[`high`,`view`]),n(`cave`,`海蝕洞`,-7.6,-59.8,2.8,[`water`,`dark`,`shelter`])],la=e=>ca.map(t=>{let[n,r,i]=li[t.id];return{...t,perch:{x:n,y:e.ground(n,r),z:r,yaw:i}}}),ua=[{x:20.6,z:13.4,out:[19.7,13.1],kind:`sand`},{x:21.6,z:-13.2,out:[20.7,-12.9],kind:`sand`},{x:26.8,z:11.6,out:[26,11.1],kind:`leaf`},{x:17.6,z:41.2,out:[16.9,40.6],kind:`leaf`},{x:21.4,z:30.2,out:[20.6,29.7],kind:`leaf`},{x:1.3,z:28.4,out:[1.9,27.8],kind:`rock`},{x:-.6,z:36.4,out:[-.7,35.5],kind:`rock`},{x:15.7,z:-11.6,out:[16.7,-11.1],kind:`sand`},{x:17,z:-31,out:[16.2,-30.6],kind:`sand`},{x:1.4,z:-59.6,out:[1.2,-58.7],kind:`rock`},{x:7.6,z:-71.4,out:[7,-70.6],kind:`leaf`},{x:-7.6,z:-82.4,out:[-7.8,-81.5],kind:`leaf`}],da=[`day`,`late`,`sunset`,`dusk`,`dawn`,`night`],eo={day:.595,late:.596,sunset:.613,dusk:.606,dawn:.596,night:.6},to=[{h:0,sky:`night`,skyK:.05,skyTint:`#8fa9e6`,sun:`#a9c0f2`,sunK:.62,az:-146,el:15,exposure:1.42,tint:`#f7f8ff`,haze:.0042,lamp:1},{h:4.7,sky:`night`,skyK:.055,skyTint:`#93abe4`,sun:`#a9c0f2`,sunK:.5,az:-154,el:13,exposure:1.42,tint:`#f7f8ff`,haze:.005,lamp:.95},{h:5.6,sky:`dawn`,skyK:.2,skyTint:`#a9bdf0`,sun:`#ffc3a0`,sunK:.16,az:96,el:6,exposure:1.2,tint:`#f8f7ff`,haze:.006,lamp:.6},{h:6.6,sky:`dawn`,skyK:.66,skyTint:`#e9ecff`,sun:`#ffcf9c`,sunK:4.6,az:84,el:10,exposure:.84,tint:`#fffaf5`,haze:.0052,lamp:.06},{h:9,sky:`day`,skyK:.86,skyTint:`#ffffff`,sun:`#fff1da`,sunK:9.6,az:48,el:42,exposure:.5,tint:`#fdfdff`,haze:.0026,lamp:0},{h:12,sky:`day`,skyK:.95,skyTint:`#ffffff`,sun:`#fff6e8`,sunK:11.2,az:-12,el:54,exposure:.45,tint:`#ffffff`,haze:.0022,lamp:0},{h:15,sky:`day`,skyK:.9,skyTint:`#fffdf8`,sun:`#ffefd2`,sunK:10.4,az:-62,el:44,exposure:.5,tint:`#fffefb`,haze:.0024,lamp:0},{h:16.4,sky:`late`,skyK:.62,skyTint:`#fff8ee`,sun:`#ffdeb4`,sunK:8.8,az:-108,el:15,exposure:.66,tint:`#fffbf4`,haze:.0032,lamp:.02},{h:17.1,sky:`sunset`,skyK:.5,skyTint:`#fff0e2`,sun:`#ffca90`,sunK:6.2,az:-136,el:7.5,exposure:.84,tint:`#fffaf4`,haze:.0042,lamp:.25},{h:17.6,sky:`sunset`,skyK:.32,skyTint:`#ffd9c4`,sun:`#ffae70`,sunK:2.6,az:-146,el:3.6,exposure:1.02,tint:`#fff8f3`,haze:.0048,lamp:.6},{h:18.2,sky:`dusk`,skyK:.14,skyTint:`#b9bcf6`,sun:`#b7bff0`,sunK:.2,az:-148,el:15,exposure:1.2,tint:`#fbf8ff`,haze:.005,lamp:.95},{h:19.2,sky:`night`,skyK:.056,skyTint:`#8fa9e6`,sun:`#a9c0f2`,sunK:.55,az:-142,el:14,exposure:1.4,tint:`#f7f8ff`,haze:.0044,lamp:1},{h:24,sky:`night`,skyK:.05,skyTint:`#8fa9e6`,sun:`#a9c0f2`,sunK:.62,az:-146,el:15,exposure:1.42,tint:`#f7f8ff`,haze:.0042,lamp:1}],no=`
uniform sampler2D tSkyA, tSkyB; uniform vec3 uGainA, uGainB, uHazeC, uSunC; uniform vec4 uTurn; uniform vec3 uSunDir;
vec3 decodeSky(vec3 t){ vec3 c = pow(t, vec3(2.2)); return c/max(1. - c, .06); }
vec3 skyAt(vec3 d, float lod){
  float turn = atan(d.x, d.z)/6.2831853;
  float v = 1. - sqrt(clamp(asin(clamp(d.y, 0., 1.))/1.5707963, .0004, 1.));
  vec3 a = decodeSky(textureLod(tSkyA, vec2(turn + uTurn.x, v), lod).rgb)*uGainA;
  vec3 b = decodeSky(textureLod(tSkyB, vec2(turn + uTurn.y, v), lod).rgb)*uGainB;
  return mix(a, b, uTurn.z);
}
/** 遠處被水氣染上的顏色：那個方向的海平線，朝著太陽更亮一點 */
vec3 hazeAt(vec3 d){
  vec3 c = skyAt(normalize(vec3(d.x, .035, d.z)), 3.5);
  float g = pow(max(dot(normalize(d), uSunDir), 0.), 6.);
  return c*.92 + uSunC*g*.012;
}
`,ro=`
uniform vec4 uBeam; uniform vec3 uBeamAt; uniform float uLamp;
float beamAt(vec3 p){
  vec2 d = p.xz - uBeamAt.xz;
  float r = max(length(d), .01);
  float a = dot(d/r, uBeam.xy);
  float w = .0011;
  return exp(-(1. - abs(a))/w)*uBeam.z;
}
`,io=class{sun=new w;rim=new w;level=new p;catchlight=new p;lampK={value:0};spark=0;adapt=1;bright=1;get exposure(){return this.bright*this.adapt}tint=new p;toSun=new V(0,1,0);dome;uniforms;turn=.6;skies;pixels;grid;renderer;far=new w;hour=-1;stale=!0;pmrem=null;env=null;chore=null;sh=Array.from({length:9},()=>[0,0,0]);mean=new p;bounce=new p;constructor(e,t,n,r,i){this.skies=e,this.grid=t,this.renderer=n,this.pixels={};for(let t of da){let n=e[t];n.colorSpace=``,n.wrapS=k,n.flipY=!1,n.generateMipmaps=!0,n.minFilter=N,n.magFilter=nt,n.needsUpdate=!0,this.pixels[t]=ao(n.image)}let o=this.sun.shadow;this.sun.castShadow=!0,o.mapSize.set(r,r),o.camera.near=1,o.camera.far=74,o.bias=-6e-4,o.normalBias=.022,o.radius=r>1024?2.2:1.3,o.autoUpdate=!1;let s=o.camera;s.left=s.bottom=-15,s.right=s.top=15,s.updateProjectionMatrix(),this.far.castShadow=!0,this.far.shadow.mapSize.set(r,r),this.far.shadow.bias=-8e-4,this.far.shadow.normalBias=.1,this.far.shadow.radius=1.4;let c=this.far.shadow.camera;c.left=-74,c.right=74,c.bottom=-74,c.top=74,c.near=1,c.far=260,c.updateProjectionMatrix(),this.uniforms={tSkyA:{value:null},tSkyB:{value:null},uGainA:{value:new p},uGainB:{value:new p},uHazeC:{value:new p},uSunC:{value:new p},uTurn:{value:new ee(0,0,0,0)},uSunDir:{value:this.toSun},uHaze:{value:.003},uLamp:this.lampK,uBeam:{value:new ee(1,0,0,0)},uBeamAt:{value:new V(G.x,G.lamp,G.z)},tFar:{value:null},uFarAt:{value:new E},uFarOn:{value:0},uNearAt:{value:new ee(0,0,0,13)},uDay:{value:new p},uPierLamp:{value:new V(ir.x0+1.1,ir.y+3.05,ir.z0+.7)},uClock:{value:0}},this.dome=new a(new L(1,48,32),new v({side:1,depthWrite:!1,toneMapped:!1,uniforms:{...this.uniforms,...i.uniforms,uDisc:{value:1},uBake:{value:0},uGround:{value:new p}},vertexShader:`varying vec3 vD; void main(){ vD = mat3(modelMatrix)*position; gl_Position = (projectionMatrix*viewMatrix*vec4(cameraPosition + normalize(vD)*20., 1.)).xyww; gl_Position.z *= .999999; }`,fragmentShader:`
        precision highp float;
        ${i.glsl}
        uniform float uDisc, uBake; uniform vec3 uGround; varying vec3 vD;
        float hash2(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
        void main(){
          vec3 d = normalize(vD);
          if(uBake > .5){
            // 給環境光拍的時候，下半球一邊是海、一邊是沙
            vec3 c = d.y > 0. ? min(skyAt(d, 2.), vec3(12.)) : uGround*mix(vec3(.35, .6, .7), vec3(1.), smoothstep(-.4, .3, d.x));
            gl_FragColor = vec4(mix(uGround, c, smoothstep(-.02, .02, abs(d.y))), 1.);
            return;
          }
          if(d.y < -.0004){
            // 海平線以下、海面網格以外：直接算到天邊
            vec3 p = cameraPosition + d*(cameraPosition.y/-d.y);
            gl_FragColor = vec4(openSea(p, cameraPosition), 1.);
            return;
          }
          // 夜空的照片很暗，壓縮留下一格一格的色塊；夜裡本來就沒有細節，用糊一點的那一層
          vec3 c = skyAt(d, uTurn.w*3.4)*1.12;
          float near = dot(d, uSunDir);
          float night = smoothstep(.5, 1., uLamp);
          // 太陽本身在照片裡被壓掉了，補回來；夜裡換成月亮
          float disc = smoothstep(.99988, .99995, near);
          vec3 sunny = uSunC*(disc*22. + pow(max(near, 0.), 900.)*1.1 + pow(max(near, 0.), 60.)*.06);
          vec3 moon = vec3(1., .97, .9)*(smoothstep(.999925, .99996, near)*3.4*(.82 + .18*sin(d.x*900.)*sin(d.y*700. + 1.)) + pow(max(near, 0.), 1400.)*.4);
          c += mix(sunny, moon, night)*uDisc*smoothstep(-.002, .006, d.y);
          // 星星：格子裡隨機一顆，亮的少、暗的多
          if(night > .01){
            vec2 g = vec2(atan(d.x, d.z)*90., d.y*150.);
            vec2 id = floor(g), q = fract(g) - .5;
            float r = hash2(id), m = hash2(id + 7.);
            vec2 o = (vec2(hash2(id + 3.), hash2(id + 5.)) - .5)*.7;
            q.x *= sqrt(max(1. - d.y*d.y, .02))*150./90.*.62;
            float star = smoothstep(.09, .0, length(q - o))*step(.72, r)*pow(m, 9.)*(.75 + .25*sin(uClock*(2. + 5.*m) + r*60.));
            float band = exp(-pow((d.x*.55 + d.y*.6 - d.z*.42 - .35)*3.4, 2.));
            c += (vec3(.8, .9, 1.)*star*(1.3 + band*1.6) + vec3(.035, .04, .055)*band*(.55 + .45*sin(d.x*23. + sin(d.y*31.)*2.)*sin(d.z*19.))*.35)*night*smoothstep(.03, .22, d.y)*(1. - .8*smoothstep(.9, 1., near));
          }
          float hz = exp(-max(d.y, 0.)*26.);
          c = mix(c, hazeAt(d), hz*.5);
          // 天空很平滑，輕輕撒一點雜點，顏色才不會一階一階的
          c *= 1. + (hash2(gl_FragCoord.xy*.37) - .5)*.022;
          gl_FragColor = vec4(min(c, vec3(60.)), 1.);
        }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=5,this.dome.castShadow=this.dome.receiveShadow=!1}stir=!1;lively=!1;shotAt=new V(1e9,0,0);shotSun=new V;beat=0;follow(e,t){this.rim.position.copy(e).add(lo.set(-t.x*.6-t.z*.5,.7,-t.z*.6+t.x*.5).multiplyScalar(-3)).setY(e.y+2.4),this.rim.target.position.copy(e),this.rim.target.updateMatrixWorld();let{shadow:n,target:r}=this.sun,i=es.copy(e).addScaledVector(t,7).setY(e.y-1.2);if(i.distanceToSquared(this.shotAt)<1.2&&this.shotSun.distanceToSquared(this.toSun)<1e-7){!this.stir&&!this.lively?this.beat=0:this.beat++%(n.mapSize.x>1024?1:2)==0&&(n.needsUpdate=!0);return}this.shotAt.copy(i),this.shotSun.copy(this.toSun),n.needsUpdate=!0;let a=30/n.mapSize.x;lo.crossVectors(this.toSun,co).normalize(),uo.crossVectors(lo,this.toSun);let o=Math.round(i.dot(lo)/a)*a-i.dot(lo),s=Math.round(i.dot(uo)/a)*a-i.dot(uo);r.position.copy(i).addScaledVector(lo,o).addScaledVector(uo,s),this.sun.position.copy(r.position).addScaledVector(this.toSun,40),r.updateMatrixWorld(),this.uniforms.uNearAt.value.set(r.position.x,r.position.y,r.position.z,13.4)}spin(e,t){this.turn+=e*.42;let n=z((this.lampK.value-.35)/.4);this.uniforms.uBeam.value.set(Math.cos(this.turn),Math.sin(this.turn),n,0),this.uniforms.uClock.value=t}setHour(e,t=!1){if(!t&&Math.abs(e-this.hour)<.12)return!1;this.hour=e,this.stale=!0;let n=0;for(;n<to.length-2&&e>=to[n+1].h;)n++;let r=to[n],i=to[n+1],a=z((e-r.h)/(i.h-r.h)),o=e=>s(r[e],i[e],a),c=Math.abs(r.az-i.az)>90,l=(c?a<.5?r.az:i.az:s(r.az,i.az,a))*Math.PI/180,u=o(`el`)*Math.PI/180;this.toSun.set(Math.sin(l)*Math.cos(u),Math.sin(u),Math.cos(l)*Math.cos(u)),this.sun.color.set(r.sun).lerp(ts.set(i.sun),a),this.sun.intensity=o(`sunK`)*(c?Math.abs(a*2-1):1),this.bright=o(`exposure`),this.tint.set(r.tint).lerp(ts.set(i.tint),a),this.lampK.value=o(`lamp`);let d=this.uniforms;d.tSkyA.value=this.skies[r.sky],d.tSkyB.value=this.skies[i.sky],d.uGainA.value.set(r.skyTint).multiplyScalar(r.skyK),d.uGainB.value.set(i.skyTint).multiplyScalar(i.skyK);let f=l/(Math.PI*2);return d.uTurn.value.set(eo[r.sky]-f,eo[i.sky]-f,a,(r.sky===`night`?1-a:0)+(i.sky===`night`?a:0)),d.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity),d.uHaze.value=o(`haze`),this.gather(r,i,a),this.rim.color.copy(this.sun.color).lerp(ts.set(`#ffffff`),.4),this.rim.intensity=this.sun.intensity*.1+.42*this.lampK.value,this.catchlight.copy(this.mean).multiplyScalar(1.5).add(ts.set(`#cfe0ff`).multiplyScalar(.5*this.lampK.value)),!0}gather(e,t,n){let r=[12,32],i=this.sh;for(let e of i)e.fill(0);let a=new p,o=0;this.mean.setRGB(0,0,0);let s=(e,t,n,r,a)=>{let{x:o,y:s,z:c}=e,l=[.282095,.488603*s,.488603*c,.488603*o,1.092548*o*s,1.092548*s*c,.315392*(3*c*c-1),1.092548*o*c,.546274*(o*o-s*s)];for(let e=0;e<9;e++)i[e][0]+=t*l[e]*a,i[e][1]+=n*l[e]*a,i[e][2]+=r*l[e]*a};for(let i=0;i<r[0];i++){let c=(i+.5)/r[0]*(Math.PI/2),l=Math.cos(Math.PI/2-c)*(Math.PI/2/r[0])*(Math.PI*2/r[1]);for(let i=0;i<r[1];i++){let u=(i+.5)/r[1]*Math.PI*2;es.set(Math.sin(c)*Math.sin(u),Math.cos(c),Math.sin(c)*Math.cos(u)),this.sky(es,e,t,n,a),a.r=Math.min(a.r,8),a.g=Math.min(a.g,8),a.b=Math.min(a.b,8),s(es,a.r,a.g,a.b,l),this.mean.r+=a.r*l*es.y,this.mean.g+=a.g*l*es.y,this.mean.b+=a.b*l*es.y,o+=l*es.y}}this.mean.multiplyScalar(1/o);let c=Math.max(0,this.toSun.y)*this.sun.intensity*.3183;this.bounce.setRGB((this.mean.r+this.sun.color.r*c)*.3,(this.mean.g+this.sun.color.g*c)*.27,(this.mean.b+this.sun.color.b*c)*.215);for(let e=0;e<6;e++)for(let t=0;t<12;t++){let n=Math.PI/2+(e+.5)/6*(Math.PI/2),r=(t+.5)/12*Math.PI*2,i=Math.PI/2/6*Math.sin(n)*(Math.PI*2/12);s(es.set(Math.sin(n)*Math.sin(r),Math.cos(n),Math.sin(n)*Math.cos(r)),this.bounce.r,this.bounce.g,this.bounce.b,i)}this.dome.material.uniforms.uGround.value.copy(this.bounce),this.uniforms.uDay.value.copy(this.mean).add(ts.copy(this.sun.color).multiplyScalar(c))}sky(e,t,n,r,i){let a=this.uniforms,o=a.uTurn.value;i.setRGB(0,0,0);for(let[s,c,l,u]of[[t.sky,o.x,a.uGainA.value,1-r],[n.sky,o.y,a.uGainB.value,r]]){let t=Math.floor(((Math.atan2(e.x,e.z)/(Math.PI*2)+c)%1+1)%1*64),n=(Math.min(15,Math.floor((1-Math.sqrt(Math.asin(z(e.y,0,1))/(Math.PI/2)))*16))*64+t)*3;i.r+=this.pixels[s][n]*l.r*u,i.g+=this.pixels[s][n+1]*l.g*u,i.b+=this.pixels[s][n+2]*l.b*u}}rebuild(e){let{renderer:t}=this;this.stale=!1,this.pmrem??=new S(t);let n=new C,r=this.dome.material.uniforms,i=this.dome.parent;r.uBake.value=1,n.add(this.dome);let o=t.getRenderTarget(),s=this.pmrem.fromScene(n,0,.1,100);t.setRenderTarget(o),r.uBake.value=0,i?.add(this.dome),this.env?.dispose(),this.env=s,e.environment=s.texture;let{far:c}=this;c.position.copy(oo).addScaledVector(this.toSun,130),c.target.position.copy(oo),c.updateMatrixWorld(),c.target.updateMatrixWorld(),e.updateMatrixWorld();let{shadowMap:u}=t,d=u.autoUpdate;this.chore??={scene:new C,plate:new a(new l,new R),tiny:new B(1,1)};let{chore:f}=this;f.plate.frustumCulled=!1,f.plate.onBeforeRender=()=>{u.autoUpdate=!0,u.render([c],e,so),u.autoUpdate=d},f.scene.add(f.plate),t.setRenderTarget(f.tiny),t.render(f.scene,so),t.setRenderTarget(o);let p=c.shadow.map;this.uniforms.tFar.value=p?p.depthTexture??p.texture:null,this.uniforms.uFarAt.value.copy(c.shadow.matrix),this.uniforms.uFarOn.value=+!!p}openAt(e){let t=ia(e.x,e.z);return t>.98?this.grid.sky(e.x,e.z):s(.09,Math.max(.5,this.grid.sky(e.x,e.z)),t)}mouths(e){let t=1-ia(e.x,e.z);if(t<=0)return ns.setRGB(0,0,0);let n=(t,n,r,i,a)=>{lo.subVectors(t,e);let o=lo.lengthSq();return z((lo.x*n+lo.z*r)/Math.sqrt(o))*i/(Math.PI*(o+a))},[r,i]=[n(rs,-.939,.345,24,9)*.88,n(is,.846,.534,14,6)*.88],a=this.uniforms.uDay.value,o=this.lampK.value*(1-.45*this.spark)*.47*t/(1+((e.x-J.x)**2+(e.y-J.y)**2+(e.z-J.z)**2)*.035);return ns.setRGB(a.r*(.92*r+1.08*i),a.g*(r+i),a.b*(1.06*r+.88*i)).multiplyScalar(t*(1+1.6*z((this.lampK.value-.5)*2))),ns.add(ts.setRGB(o,o*.6,o*.3))}read(e){let t=ia(e.x,e.z),n=this.openAt(e),r=t<.5?0:1;if(this.toSun.y>.01)for(let t=1.2;t<60&&r>0;t*=1.25){let[n,i,a]=[e.x+this.toSun.x*t,e.y+this.toSun.y*t,e.z+this.toSun.z*t];if(i>26)break;(a<-50&&a>-66&&n<9&&n>-23?te(n,a,!0).y:this.grid.height(n,a))>i&&(r=0)}let i=this.lamps(e),a=this.mouths(e),[o,s,c]=this.sh[0],l=[o*.2821*n+i.x+a.r,s*.2821*n+i.y+a.g,c*.2821*n+i.z+a.b];return{rgb:l,level:l[0]*.21+l[1]*.72+l[2]*.07,sun:r}}lamps(e){let t=this.uniforms.uBeam.value,[n,r]=[e.x-G.x,e.z-G.z],i=Math.hypot(n,r)||1,a=Math.exp(-(1-Math.abs((n*t.x+r*t.y)/i))/.0016)*t.z*.2*(i>9),o=this.lampK.value*1.6/(1+e.distanceToSquared(this.uniforms.uPierLamp.value)*.62),s=this.lampK.value*.95/(1+((e.x-or[0])**2+(e.y-or[1])**2+(e.z-or[2])**2)*.75),c=1-ia(e.x,e.z),l=c>0?c*this.lampK.value*.66*(1-.8*this.spark)/(.5+((e.x-J.x)**2+(e.y-J.y)**2+(e.z-J.z)**2)*.62):0;return es.set(a*(1-c)+o+s+l,a*.94*(1-c)+o*.66+s*.6+l*.56,a*.8*(1-c)+o*.33+s*.27+l*.22)}ambient(e,t){let n=this.openAt(e);t.clear();for(let e=0;e<9;e++)t.c[e].set(this.sh[e][0],this.sh[e][1],this.sh[e][2]).multiplyScalar(n);t.c[0].addScaledVector(this.lamps(e),3.545);let r=this.mouths(e);t.c[0].addScaledVector(es.set(r.r,r.g,r.b),3.545),t.c[3].addScaledVector(es,-1.4),t.c[1].addScaledVector(es,.5)}dispose(){for(let e of Object.values(this.skies))e.dispose();this.env?.dispose(),this.pmrem?.dispose(),this.chore?.tiny.dispose(),this.chore?.plate.geometry.dispose(),this.chore?.plate.material.dispose(),this.dome.geometry.dispose(),this.dome.material.dispose(),this.sun.dispose(),this.sun.shadow.map?.dispose(),this.far.shadow.map?.dispose(),this.far.dispose()}};function ao(e){let t=document.createElement(`canvas`);t.width=64,t.height=16;let n=t.getContext(`2d`,{willReadFrequently:!0});n.drawImage(e,0,0,64,16);let r=n.getImageData(0,0,64,16).data,i=new Float32Array(3072);for(let e=0;e<1024;e++)for(let t=0;t<3;t++){let n=(r[e*4+t]/255)**2.2;i[e*3+t]=n/Math.max(1-n,.06)}return i}var oo=new V(-6,3,-22),so=new e,co=new V(0,1,0),lo=new V,uo=new V,es=new V,ts=new p,ns=new p,rs=new V(-19.6,2,-58.1),is=new V(6.6,2.7,-54.7),as=.4455,os=Math.sqrt(10/as),ss=e=>2*(Math.sqrt((Math.max(e,-9)+10)/as)-os),cs=(e,t)=>.5*Math.sin(.047*e+6.3*t)+.27*Math.sin(.113*e+17*t)+.1*Math.sin(.31*e+29*t),ls=(e,t)=>1+.2*Math.sin(.41*e+23*t)+.13*Math.sin(.97*e+51*t)+.05*Math.sin(2.3*e+77*t),us=6.9,ds=e=>e/(1+(e/us)**8)**.125,ec=e=>1.36*Math.sqrt(Math.max(e,.05)),tc=`
uniform vec4 uWave[8]; // 還有幾秒到岸、浪高、衝上來幾公尺、亂數
float shoreX(float z){ float k = (z + 10.)/54.; return z > -10. ? 8. - 7.*k*k : 8. - 26.*pow((-10. - z)/50., 2.2); }
float shoreSlope(float z){ return z > -10. ? -14.*(z + 10.)/2916. : 1.144*pow((-10. - z)/50., 1.2); }
float tripAt(float s){ return 2.*(sqrt((max(s, -9.) + 10.)/${as}) - ${os.toFixed(5)}); }
float paceAt(float s){ return sqrt(${as}*(max(s, -9.) + 10.)); }
vec2 lagAt(float z, float seed){
  vec3 a = vec3(.047, .113, .31)*z + vec3(6.3, 17., 29.)*seed;
  return vec2(dot(sin(a), vec3(.5, .27, .1)), dot(cos(a), vec3(.0235, .03051, .031)));
}
float lobeAt(float z, float seed){ return 1. + .2*sin(.41*z + 23.*seed) + .13*sin(.97*z + 51.*seed) + .05*sin(2.3*z + 77.*seed); }
float reachAt(float r){ float k = r/${us.toFixed(3)}; k *= k; k *= k; return r*inversesqrt(sqrt(sqrt(1. + k*k))); }
/** 水舌的前緣：圓圓的一瓣一瓣，瓣與瓣之間是往回縮的尖角。只會比算出來的短，不會更長 */
float tongueAt(float z, float seed){
  vec4 a = sin(vec4(1.7, 4.9, 13.7, 41.)*z + vec4(31., 57., 91., 17.)*seed + vec4(.9, 1.1, 1.3, 1.6)*sin(vec4(.71, 2.3, 5.9, 17.)*z + vec4(13., 7., 3., 11.)*seed));
  a = 1. - sqrt(a*a + .012);
  return dot(a*a, vec4(.24, .085, .034, .011));
}
float offshoreAt(vec2 p){
  float k = shoreX(p.y), s = k - p.x;
  for(int i = 0; i < 2; i++) s = mix(3., k, mix(1., .25, smoothstep(10., 100., s))) - p.x;
  return s;
}
struct Sea {
  float h;      // 水面高
  vec2 slope;   // 往 x、往 z 的斜率
  float roll;   // 正在翻滾的白沫
  float trail;  // 留在後面的白沫
  float lip;    // 浪頭快要碎、最薄最透光的地方
  float fresh;  // 剛碎開多久（給藍眼淚）
  float back;   // 離最近的浪頭多遠（往海的那邊是正的）
  float burst;  // 最近的那一道碎開了沒有
};
/** 同一道浪沿著海岸有的地方高、有的地方矮，浪頭才不會像用尺畫的 */
float crestAt(float z, float seed){
  return .82 + .13*sin(z*.085 + seed*40.) + .055*sin(z*.83 + seed*91. + 1.3*sin(z*.19 + seed*17.)) + .035*sin(z*1.9 + seed*57. + sin(z*.47));
}
/** 海面。s 是離岸多遠。 */
Sea seaAt(float s, float z){
  Sea o = Sea(0., vec2(0.), 0., 0., 0., 0., 99., 0.);
  float t = tripAt(s), v = paceAt(s), cap = .62*(.25 + .0455*max(s, 0.));
  float far = smoothstep(150., 60., s), bend = shoreSlope(z)*mix(1., .25, smoothstep(10., 100., s));
  float shoal = smoothstep(-2.4, .5, s);
  for(int i = 0; i < 8; i++){
    vec4 w = uWave[i];
    vec2 lag = lagAt(z, w.w);
    float th = t - w.x - lag.x, d = th*v;
    if(d < -14. || th > 11.) continue;
    float H = w.y*crestAt(z, w.w)*far;
    float k = H/cap, brk = smoothstep(.86, 1.3, k), steep = smoothstep(.3, 1.02, k);
    float h = min(H, cap);
    float wf = mix(4.8, .78, steep), wb = mix(5.8, 2.5, steep), wd = d < 0. ? wf : wb;
    float e = exp(-d*d/(wd*wd));
    float dh = -2.*d/(wd*wd)*h*e;
    o.h += (h*e - H*.13*smoothstep(4., 30., s))*shoal;
    // s 往海是正的：x 變大 s 就變小
    o.slope += dh*shoal*vec2(-1., bend - lag.y*v);
    float r = brk*smoothstep(-1.7*wf, -.55*wf, d)*smoothstep(1.25, .1, d);
    o.roll = max(o.roll, r);
    if(d > -.4) o.trail = max(o.trail, brk*exp(-th/2.9)*smoothstep(-.4, .5, d));
    o.lip = max(o.lip, steep*(1. - brk*.8)*exp(-pow((d + wf*.28)/(wf*.62), 2.)));
    if(d > -1.4) o.fresh = max(o.fresh, brk*exp(-max(th, 0.)/1.1));
    if(abs(d) < abs(o.back)){ o.back = d; o.burst = brk; }
  }
  return o;
}
struct Swash {
  float thick;  // 這裡的水有多厚
  float foam;   // 泡沫蓋住幾成
  float edge;   // 離水舌的前緣多遠（正的在水裡）
  float since;  // 水退掉幾秒了
  float rush;   // 正在往上衝 1、往下退 −1
  float fresh;
  float slide;  // 這片水從水線往上跑了多遠，泡沫的花紋跟著它走
  float seed;
  float tilt;   // 水舌前緣的水面有多斜
  float tall;   // 前緣那道水有多高
  float rim;    // 前緣那一圈泡沫堆得多厚
};
const Swash STILL = Swash(0., 0., -99., 99., 0., 0., 0., 0., 0., 0., 0.);
/** 衝上沙灘的那一層水。q 是離水線往岸上幾公尺。 */
Swash swashAt(float q, float z){
  Swash o = STILL;
  for(int i = 0; i < 8; i++){
    vec4 w = uWave[i];
    float tau = -(w.x + lagAt(z, w.w).x);
    if(tau <= 0. || tau > 26.) continue;
    float R = reachAt(w.z*lobeAt(z, w.w)), up = 1.36*sqrt(max(R, .05)), down = up*1.45;
    // 浪剛到水線的那半秒，這層水慢慢長出來。沿著海灘浪有先後，一瞬間整片冒出來的話，水面上會多一條直直的線
    float rise = clamp(tau/up, 0., 1.), fall = max(tau - up, 0.)/down, born = smoothstep(0., .45, tau);
    float X = fall > 0. ? R*(1. - fall*fall) : R*(1. - (1. - rise)*(1. - rise));
    X = max(X, -1.5);
    float rag = tongueAt(z, w.w)*min(R, 1.2), in_ = X - q - rag*mix(.5, 1.2, rise), q1 = q + rag*1.2;
    if(q1 < R && tau > up*(1. - sqrt(max(1. - q1/R, 0.)))) o.since = min(o.since, max(0., tau - up - down*sqrt(clamp(1. - q1/R, 0., 1.))));
    float ago = max(tau - up, 0.), turned = smoothstep(0., .4, fall), H = fall > 0. ? .005*max(1. - fall, 0.) : mix(.05, .005, smoothstep(0., .8, rise))*born;
    float wide = mix(mix(.26, .09, rise), .9, smoothstep(0., .3, fall));
    if(in_ > o.edge){ o.edge = in_; o.tall = fall > 0. ? .011*exp(-ago/1.1) : max(H, .011); }
    if(in_ <= 0. || fall >= 1.2){
      // 水退了：最高的那條線上留下一串泡泡，中間零零星星幾片，過幾秒就破光
      float d = R - q1, left = fall > 0. ? .74*exp(-ago/3. - (d - .03)*(d - .03)/.0016) : 0.;
      if(fall > 0. && d > 0.) left = max(left, .36*exp(-max(ago - down*sqrt(clamp(d/R, 0., 1.)), 0.)/1.5));
      if(left > o.foam){ o.foam = left; o.slide = R; o.seed = w.w; }
      continue;
    }
    // 往上衝的時候前緣是一道圓鼓鼓的邊，退的時候薄薄地滑下來；越靠近海越深
    float x = min(in_/wide, 1.), deep = 1. + 1.6*clamp(1. - q/(.6*R + .01), 0., 1.);
    float th = H*(1. - (1. - x)*(1. - x))*deep;
    if(th > o.thick){ o.thick = th; o.rush = fall > 0. ? -min(fall*2., 1.) : (1. - rise)*born; o.slide = X; o.seed = w.w; o.tilt = 2.*H*deep*(1. - x)/wide*(1. - turned); }
    if(in_ >= o.edge) o.rim = exp(-ago/1.1)*mix(1., .62, rise)*born;
    // 浪帶上來的整片都是泡沫，前緣那一圈的後面薄一點；往回流的時候越拉越稀，剩一條條、一點點
    float lull = in_ - .2, full = (mix(1., .8, rise) - .3*smoothstep(.6, 3.6, in_) - .2*exp(-lull*lull*39.))*mix(.84, 1., smoothstep(.45, .8, w.y))*born;
    o.foam = max(o.foam, mix(full, .62*pow(1. - min(fall*1.05, 1.), 1.4), turned));
    float hot = exp(-max(in_ - .03, 0.)/mix(.5, .13, max(rise*.7, min(fall*4., 1.))))*(1. - .75*min(fall*1.2, 1.));
    o.fresh = max(o.fresh, ((1. - rise*.6)*hot*step(fall, 0.) + hot*.25*exp(-fall*4.))*born);
  }
  return o;
}
/** 只有沙灘那一段、夠低的地方淹得到 */
Swash washAt(float q, float z, float ground){
  Swash o = STILL;
  float on = smoothstep(-53., -49., z)*(1. - smoothstep(35., 39., z))*smoothstep(1.02, .8, ground);
  if(on <= .001) return o;
  o = swashAt(q, z);
  o.thick *= on; o.foam *= on; o.fresh *= on; o.since += (1. - on)*60.;
  return o;
}
`,nc=class{uniform={value:Array.from({length:8},()=>new ee(99,0,0,0))};list=[];swell=1;r;count=0;constructor(e=5){this.r=I(e);let t=-15;for(let e=0;e<8;e++)this.list.push(this.next(t+=this.gap()));this.write()}gap(){return this.r.range(6,7.6)}next(e){let t=(.5+.5*Math.sin(this.count++*.93))**1.5,n=z(t*.82+this.r.range(0,.25));return{a:e,h:s(.42,.94,n)*this.swell,run:s(2.1,6.3,n**1.15)*this.r.range(.9,1.08),seed:this.r.next()}}update(e){for(let t of this.list)t.a-=e;for(;this.list[3].a<0&&this.list[4].a<3.2;)this.list.shift(),this.list.push(this.next(this.list[this.list.length-1].a+this.gap()));this.write()}write(){for(let[e,t]of this.list.entries())this.uniform.value[e].set(t.a,t.h,t.run,t.seed)}edge(e){let t=-1.5;for(let n of this.list){let r=-(n.a+cs(e,n.seed));if(r<=0)continue;let i=ds(n.run*ls(e,n.seed)),a=ec(i),o=r<a?i*(1-(1-r/a)**2):i*(1-((r-a)/(a*1.45))**2);t=Math.max(t,o)}return t}wash(e,t){let[n,r]=[0,0];for(let i of this.list){let a=-(i.a+cs(t,i.seed));if(a<=0||a>26)continue;let o=ds(i.run*ls(t,i.seed)),c=ec(o),l=z(a/c),u=Math.max(a-c,0),d=u/(c*1.45),f=Y(0,.45,a),p=Math.max(-1.5,d>0?o*(1-d*d):o*(1-(1-l)**2))-e;if(p<=0||d>=1.2){d>0&&(r=Math.max(r,.74*Math.exp(-u/3-(o-e-.03)**2/.0016))),d>0&&e<o&&(r=Math.max(r,.36*Math.exp(-Math.max(u-c*1.45*Math.sqrt(z(1-e/o)),0)/1.5)));continue}let m=d>0?.005*Math.max(1-d,0):s(.05,.005,Y(0,.8,l))*f,h=Math.min(p/s(s(.26,.09,l),.9,Y(0,.3,d)),1);n=Math.max(n,m*(1-(1-h)**2)*(1+1.6*z(1-e/(.6*o+.01))));let g=(s(1,.8,l)-.3*Y(.6,3.6,p)-.2*Math.exp(-((p-.2)**2)*39))*s(.84,1,Y(.45,.8,i.h))*f;r=Math.max(r,s(g,.62*(1-Math.min(d*1.05,1))**1.4,Y(0,.4,d)))}return{thick:n,foam:r}}hear(e){let[t,n,r]=[0,0,0];for(let i of this.list){let a=i.a+cs(e,i.seed),o=z((i.h-.35)/.6,.15,1),s=ss(Math.max(3,(i.h/.62/.95-.25)/.0455));if(a>0)t=Math.max(t,o*Y(s+.4,s-.7,a)*(.55+.45*Y(0,s*.5,a)));else{let[s,c]=[ec(ds(i.run*ls(e,i.seed))),-a];t=Math.max(t,o*.55*Math.exp(-c*1.6)),n=Math.max(n,o*Y(-.1,.3,c)*(1-Y(s*.45,s*1.05,c))),r=Math.max(r,o*Y(s*.5,s*1.1,c)*(1-Y(s*1.5,s*2.4,c)))}}return{roar:t,rush:n,fizz:r}}},rc=e=>Number.isInteger(e)?`${e}.`:e.toFixed(4),ic={x0:-64,z0:-118,w:97,d:196},ac=4;function oc(e,...t){let[n,r,i]=[ic.w*2,ic.d*2,e.image.data],a=new Float32Array(n*r).fill(8);for(let e of t)for(let[t,i]of e){let[e,o]=[Math.floor((t-ic.x0)*2),Math.floor((i-ic.z0)*2)];e>=0&&o>=0&&e<n&&o<r&&(a[o*n+e]=0)}for(let e=0;e<r;e++){let t=cn(ic.z0+(e+.5)/2);for(let r=0;r<n;r++)t-(ic.x0+(r+.5)/2)>1.5&&A.fromHalfFloat(i[(e*n+r)*2])>-.05&&(a[e*n+r]=0)}let o=(e,t,n)=>{a[t]+n<a[e]&&(a[e]=a[t]+n)};for(let e of[1,-1])for(let t=1;t<r-1;t++)for(let i=1;i<n-1;i++){let a=e>0?t*n+i:n*r-1-t*n-i;o(a,a-e,1),o(a,a-e*n,1),o(a,a-e*(n+1),1.414),o(a,a-e*(n-1),1.414)}for(let e=0;e<n*r;e++)i[e*2+1]=A.toHalfFloat(a[e]/2);e.needsUpdate=!0}var sc=`
uniform sampler2D tGround;
/** 地面多高、離浪打得到的石頭多遠 */
vec2 coastAt(vec2 p){ return texture2D(tGround, (p - vec2(${rc(ic.x0)}, ${rc(ic.z0)}))/vec2(${rc(ic.w)}, ${rc(ic.d)})).rg; }
float groundAt(vec2 p){ return coastAt(p).x; }
`,cc=e=>`
precision highp sampler2DShadow;
uniform sampler2DShadow tFar; uniform mat4 uFarAt; uniform vec4 uNearAt; uniform vec3 uPierLamp; uniform float uHaze, uClock; uniform sampler2D tPits;
${no}
${ro}
${tc}
${sc}

uniform sampler2D tMix, tRip; uniform vec3 uDay; uniform float uPixel, uSpark;
/** 頭上的天空看得到幾成：貼著石頭的水面與泡沫，有一半的天被石頭擋住 */
float gLee = 1.;
const vec4 CHOP[${e}] = vec4[${e}](${function(e){let t=I(77);return Array.from({length:e},(n,r)=>{let i=s(.35,1.25,r/11),a=t.range(-i,i)+.12,o=Math.PI*2/(9.5*.73**r);return[Math.cos(a)*o,Math.sin(a)*o,Math.sqrt(9.81*o)*t.range(.92,1.08),s(.05,.075,Math.sin(r/(e-1)*Math.PI))]})}(e).map(e=>`vec4(${e.map(rc).join()})`).join()});
/** 小浪的斜率。foot 是一個像素在水面上有多大；lost 是小到畫不出來的那些浪的亂度。 */
vec2 chopAt(vec2 p, float foot, float calm, out float lost){
  // 一陣一陣的風：海面上一片亮一片暗
  float gust = texture2D(tMix, p*.0067 + uClock*vec2(.0021, .0008)).b;
  float amp = calm*mix(.55, 1.25, gust);
  vec2 g = vec2(0.), drag = vec2(0.); lost = 0.;
  for(int i = 0; i < ${e}; i++){
    vec4 c = CHOP[i];
    float k = length(c.xy), keep = 1. - smoothstep(.7, 2.4, k*foot);
    float ph = dot(p + drag, c.xy) - c.z*uClock;
    float d = exp(sin(ph) - 1.)*cos(ph);
    g += c.xy/k*(c.w*keep*d*1.75);
    drag -= c.xy/(k*k)*d*.42*keep;
    lost += c.w*c.w*.42*(1. - keep*keep);
  }
  float near = 1. - smoothstep(.004, .03, foot);
  if(near > 0.){
    vec2 a = texture2D(tRip, p*.61 - uClock*vec2(.21, .05)).rg - .5, b = texture2D(tRip, vec2(p.y, -p.x)*.94 + vec2(p.x*.1, uClock*.23)).rg - .5;
    g += (a + vec2(-b.y, b.x))*.21*near;
  }
  lost = (lost + .0052*(1. - near))*amp*amp + .0004;
  return g*amp;
}
vec3 mirrorAt(vec3 view, vec3 n, float s2){
  vec3 r = reflect(-view, n);
  // 斜著看過去，看到的多半是朝著自己這一面的小浪，反射到的是比較高的天空
  r.y = abs(r.y) + sqrt(s2)*.55*(1. - view.y);
  return skyAt(normalize(r), clamp(1.2 + 2.2*log2(1. + sqrt(s2)*14.), 0., 6.));
}
float fresnelAt(float c, float s){ return .02 + .98*pow(1. - c, 5.*exp(-2.69*s))/(1. + 22.7*pow(s, 1.5)); }
/** 太陽（月亮）在水面上的碎光 */
float glintAt(vec3 view, vec3 n, float s2){
  vec3 h = normalize(view + uSunDir);
  float c = max(dot(n, h), .001), c2 = c*c;
  float D = exp((c2 - 1.)/(c2*s2))/(3.14159*s2*c2*c2);
  float F = .02 + .98*pow(1. - max(dot(view, h), 0.), 5.);
  return min(D*F/(4.*max(dot(n, view), .07)), 90.);
}
/** 泡沫的蕾絲：濃度多少就蓋住多少 */
float laceAt(vec2 p, float dense){
  float a = texture2D(tMix, p*.23).r, b = texture2D(tMix, vec2(p.y, -p.x)*.61 + .37).r;
  float v = a*.62 + b*.38;
  // 兩張加起來就不是均勻分布了，拉回來一點
  v = clamp((v - .5)*1.32 + .5, 0., 1.);
  float w = .05 + fwidth(v)*.8;
  return smoothstep(1. - dense - w, 1. - dense + w, v)*smoothstep(0., .06, dense);
}
vec3 foamLit(vec2 p, float thick, float sunny, vec3 n){
  vec2 toward = uSunDir.xz*.035/max(uSunDir.y, .25);
  float a = texture2D(tMix, p*.71).r, b = texture2D(tMix, p*.71 + toward*.71).r;
  float c = texture2D(tMix, p*1.9).a, d = texture2D(tMix, p*1.9 + toward*1.9).a;
  float relief = clamp(1. + ((a - b)*.42 + (c - d)*.75)*thick, .42, 1.55);
  vec3 sky = uDay - uSunC*max(uSunDir.y, 0.)*.3183;
  return (sky*gLee*(.62 + .38*n.y) + uSunC*(max(dot(n, uSunDir), 0.)*.78 + .13)*.3183*sunny*relief)*vec3(.86, .885, .89)*mix(1. - .17*thick, 1.02, smoothstep(.0, .55, a*.6 + c*.5));
}
struct Froth {
  float a;     // 蓋住多少
  vec3 c;      // 照到光的顏色
  float under; // 泡沫落在底下沙子上的影子
};
/** 貼近看的泡沫有多厚：大小兩張網疊在一起，0–1 大致均勻 */
float webAt(vec2 p){
  vec2 w = p + .012*sin(p.yx*vec2(19., 17.) + p*vec2(5., -7.));
  return clamp((texture2D(tMix, w*.6).r*.62 + texture2D(tMix, vec2(w.x*.8 - w.y*.6, w.x*.6 + w.y*.8)*1.5).r*.38 - .5)*1.25 + .5, 0., 1.);
}
/**
 * 白沫。p 是跟著水走的位置（公尺），dense 是蓋住幾成。
 * 水舌最前面那一圈堆得特別厚：rim 是多厚，core 是最白最密的那一道稜。pop 是水退了以後留在濕沙上、快要破光的。
 * 遠看是一片片蕾絲。走近了是一層半透明的膜，滿滿一顆顆的小泡泡：中間透得到底下的沙，泡泡之間的牆是白的。
 */
Froth foamAt(vec2 p, float dense, float rim, float core, float pop, float dist, float sunny, vec3 n){
  Froth o = Froth(0., vec3(0.), 0.);
  if(dense <= .004 && rim <= .004) return o;
  float near = 1. - smoothstep(5., 12., dist);
  if(near < 1.){ float k = max(dense, rim*.9); o.a = laceAt(p, k)*(.55 + .45*k); o.c = foamLit(p, 1., sunny, n); }
  if(near > 0.){
    float fine = 1. - smoothstep(2.2, 6.5, dist);
    // 往太陽那邊挪一點再看一次，就知道哪一面迎著光、影子落在哪裡
    float v = webAt(p), v2 = webAt(p + uSunDir.xz/max(uSunDir.y, .3)*.02), open = 1. - dense;
    vec2 bub = texture2D(tRip, vec2(p.x*.8 - p.y*.6, p.x*.6 + p.y*.8)*7.6).ba;
    float body = clamp((v - open + rim*.95 + (bub.x - .4)*.12*fine + .02)*1.9, 0., 1.);
    float a = mix(1. - pow(1. - body, 2.2), 1., core)*.96*mix(.84, 1., smoothstep(.35, .9, max(body*v, core)));
    float lift = (v - v2)*1.5*(.35 + .65*body), pale = mix(.74, 1.1, smoothstep(.15, .95, max(v, core*.9)));
    a *= 1. - smoothstep(.36, .74, bub.x)*mix(.4, 1., bub.y)*(1. - .3*body)*(1. - .55*core)*fine;
    pale *= mix(1., 1.07 - .22*smoothstep(.2, .7, bub.x), fine*(1. - .3*core));
    // 留在濕沙上的是一小堆一小堆還沒破的泡泡，中間透明，只看得到一圈亮邊
    if(pop > 0.) a = mix(a, smoothstep(.02, .14, body*1.1 - bub.y*.9)*(.14*smoothstep(.02, .1, bub.x) + .62*smoothstep(.02, .2, bub.x)*(1. - smoothstep(.3, .7, bub.x))), pop*fine);
    vec3 sky = uDay - uSunC*max(uSunDir.y, 0.)*.3183;
    vec3 col = (sky*gLee*(.62 + .38*n.y) + uSunC*(max(dot(n, uSunDir), 0.)*.78 + .13)*.3183*sunny*clamp(1. + lift, .42, 1.45))*vec3(.74, .76, .765)*pale;
    o.under = smoothstep(-.06, .22, v2 - open + rim*.9)*near*(1. - .7*pop);
    o.a = mix(o.a, a, near); o.c = mix(o.c, col, near);
  }
  return o;
}
/** 海面在水多淺的地方收邊。有的地方深、有的地方淺，水線才不會是一條直直的線 */
float hemAt(vec2 p){ return .008 + .05*texture2D(tMix, p*.37).b; }
/** 藍眼淚：很淡的藍，攪動得越厲害越亮 */
vec3 tearsAt(vec2 p, float stir){
  if(uLamp <= .72) return vec3(0.);
  float grain = texture2D(tMix, p*1.7 + uClock*.03).a, blot = texture2D(tMix, p*.13).b;
  float k = smoothstep(.72, 1., uLamp)*stir*(.40 + 1.0*smoothstep(.35, .7, blot) + uSpark*1.5)*(.3 + 1.25*smoothstep(.42, .85, grain));
  return vec3(.010, .125, .255)*k*.52;
}
vec3 bodyAt(float deep){ return uDay*mix(vec3(.030, .128, .118), vec3(.0065, .045, .063), smoothstep(.8, 8., deep)); }
/** 外海的湧浪拉出來的長條明暗 */
vec2 swellAt(vec2 p, float foot){ return vec2(.022, .008)*cos(p.x*.11 + sin(p.y*.021)*2.4 + uClock*.5)*(1. - smoothstep(6., 26., foot)); }
/** 網格以外、一直到海平線的海 */
vec3 openSea(vec3 p, vec3 eye){
  vec3 to = eye - p; float dist = length(to); vec3 view = to/dist;
  float foot = dist*uPixel/sqrt(max(view.y, .004));
  float lost; vec2 g = chopAt(p.xz, foot, 1., lost);
  g += swellAt(p.xz, foot);
  vec3 n = normalize(vec3(-g.x, 1., -g.y));
  float s2 = lost*2., s = sqrt(lost), c = max(dot(n, view), .015);
  float F = fresnelAt(c, s);
  vec3 col = mix(bodyAt(30.), mirrorAt(view, n, lost), F) + uSunC*glintAt(view, n, s2);
  return mix(hazeAt(-view), col, exp(-uHaze*dist*.8));
}

/** 礁岩上的水窪：離中心多遠，1 是岸邊（plan.ts 的 poolAt） */
const vec4 POOL[${dr.length}] = vec4[${dr.length}](${dr.map(e=>`vec4(${[e.x,e.z,e.rx,e.rz].map(e=>e.toFixed(3)).join()})`).join()});
const vec3 POOL_WAY[${dr.length}] = vec3[${dr.length}](${dr.map(e=>`vec3(${[Math.cos(e.turn),Math.sin(e.turn),e.deep].map(e=>e.toFixed(4)).join()})`).join()});
/**
 * 真的岩面掃描（build.mjs 的 pits）轉個角度、縮放 k 倍貼上去。q 是這一面的座標（公尺），a、b 是它的斜率，way 是轉的角度的 (cos, sin)。
 * 回傳 (兩個方向的坡度, 明暗)：明暗平均是 1，坑底與縫裡是暗的
 */
vec3 pitsAt(vec2 q, vec2 a, vec2 b, float k, vec2 way, float at){
  mat2 r = mat2(way, -way.y, way.x)*k; vec3 t = textureGrad(tPits, r*q + at*vec2(1., 1.7), r*a, r*b).xyz; vec2 n = t.xy*2. - 1.;
  n = vec2(-n.x, n.y)/sqrt(max(1. - dot(n, n), .08));
  return vec3(dot(n, way), dot(n, vec2(-way.y, way.x)), t.z*t.z*4.);
}
/**
 * 礁岩的起伏與深淺：腳邊看得到坑與細縫，離遠了換成大塊大塊的裂縫，都是同一張真的岩面。
 * which 是 0–1 的雜訊：兩種方向輪流鋪，一公尺一張的裂縫才不會排成一格一格
 */
vec3 crustAt(vec2 q, vec2 a, vec2 b, float which, float dist){
  float near = 1. - smoothstep(6., 11., dist), afar = smoothstep(5., 10., dist);
  vec3 mid_ = pitsAt(q, a, b, .27, vec2(.315, .949), .31), s = vec3(mid_.xy*.6, mix(1., mid_.z, .6));
  if(near > 0.){
    float turn = smoothstep(.44, .56, which); vec3 c = vec3(0.);
    if(turn < 1.) c += pitsAt(q, a, b, .86, vec2(.939, .343), .10)*(1. - turn);
    if(turn > 0.) c += pitsAt(q, a, b, .71, vec2(-.588, .809), .53)*turn;
    s.xy += c.xy*.85*near; s.z *= mix(1., c.z, near);
    // 蹲下來的時候一格貼圖比一個像素還大，再疊一層小的，細縫與麻點才是清楚的
    float fine = 1. - smoothstep(1.4, 3.4, dist);
    if(fine > 0.){ c = pitsAt(q, a, b, 3.3, vec2(.6, .8), .21); s.xy += c.xy*.5*fine; s.z *= mix(1., c.z, .6*fine); }
  }
  if(afar > 0.){ vec3 c = pitsAt(q, a, b, .083, vec2(.75, -.661), .77); s.xy += c.xy*.7*afar; s.z *= mix(1., c.z, .7*afar); }
  return s;
}
/** 這一點的石頭朝哪一面，就照那一面的方向貼：q 是座標、a 與 b 是斜率、face 是 0 側面（朝東西）、1 上面、2 側面（朝南北） */
struct Facet { vec2 q, a, b; int face; };
Facet facetOf(vec3 n, vec3 at){
  vec3 k = abs(n), x = dFdx(at), y = dFdy(at);
  if(k.y > .62*length(n)) return Facet(at.xz, x.xz, y.xz, 1);
  if(k.x > k.z) return Facet(vec2(at.z, -at.y), vec2(x.z, -x.y), vec2(y.z, -y.y), 0);
  return Facet(vec2(at.x, -at.y), vec2(x.x, -x.y), vec2(y.x, -y.y), 2);
}
/** 坡度換成法線要歪多少 */
vec3 dentOf(Facet f, vec2 s){ return f.face == 1 ? vec3(-s.x, 0., -s.y) : f.face == 0 ? vec3(0., s.y, -s.x) : vec3(-s.x, s.y, 0.); }
/** 曬乾的礁岩：凸的地方灰灰的，坑底與縫裡深、偏褐，有的地方一片鏽紅。k 是大塊的深淺。平均跟 rock 貼圖差不多深 */
vec3 crustOf(float shade, float rust, float k){ return mix(vec3(.020, .0165, .0135), vec3(.088, .081, .072), smoothstep(.25, 1.5, shade))*mix(vec3(1.), vec3(1.32, .95, .70), rust*.8)*mix(.82, 1.18, k)*mix(.55, 1., smoothstep(.2, .9, shade)); }
/** 礁岩平台的中間幾成。浪打得到的只有外面那一圈；浪頭比水窪的底還高，不擋的話海水會從水窪底下冒出來 */
float reefAt(vec2 p){ return smoothstep(.95, .75, length((p - vec2(-4.2, 31.4))/vec2(9.2, 7.4))); }
float bumpyAt(vec2 p){ return .055*smoothstep(.35, .75, texture2D(tMix, p*.83).b*.6 + texture2D(tMix, p*2.6 + .3).b*.4); }
/** 最近的那一個水窪。r 是離中心多遠，1 是岸邊；q 是把它拉成正圓以後的位置 */
struct Pool { vec4 at; vec3 way; vec2 q; float r; };
vec2 poolTurn(vec2 d, vec3 way){ return vec2(d.x*way.x + d.y*way.y, d.y*way.x - d.x*way.y); }
/** 岸邊不是正圓，照角度凹凸 */
float poolWarp(vec2 q, vec4 at){ float a = atan(q.y, q.x); return 1. + .1*sin(a*3. + at.x) + .07*sin(a*5. + at.y*2.); }
Pool poolNear(vec2 p){
  Pool o = Pool(vec4(0., 0., 1., 1.), vec3(1., 0., 0.), vec2(9.), 9.);
  if(p.x > -1. || p.x < -11. || p.y < 26. || p.y > 35.5) return o;
  float least = 1e9;
  for(int i = 0; i < ${dr.length}; i++){ vec2 d = p - POOL[i].xy; float l = dot(d, d); if(l < least){ least = l; o.at = POOL[i]; o.way = POOL_WAY[i]; } }
  o.q = poolTurn(p - o.at.xy, o.way)/o.at.zw; o.r = length(o.q)*poolWarp(o.q, o.at);
  return o;
}
/** 水窪在這一點有多深。照 plan.ts 挖下去的形狀直接算，不看網格，水線才是順順的彎，不是一段段折線。life.ts 的水面用同一份收邊 */
float poolBed(vec2 p){
  Pool o = poolNear(p); float r = o.r;
  if(r >= 1.) return 0.;
  float best = o.way.z*(1. - r*r*r) + .05*smoothstep(1., .8, r) - .05;
  // 岩石表面高高低低，水線才會彎彎曲曲
  return best > 0. ? max(best - bumpyAt(p), 0.) : 0.;
}
float poolDeep(vec3 p){ return p.y > ${(ur+.04).toFixed(3)} || p.y < .1 ? 0. : poolBed(p.xz); }
/** 整個海灣那一張影子。slack 大一點，就只算離得遠的東西擋住的 */
float farShade(vec3 p, vec3 n, float slack){
  vec3 c = (uFarAt*vec4(p + n*.14, 1.)).xyz;
  vec2 e = abs(c.xy - .5);
  float in_ = 1. - smoothstep(.47, .495, max(e.x, e.y));
  if(in_ <= 0. || c.z >= 1.) return 1.;
  float z = c.z - .0012 - slack, t = 1.15/float(textureSize(tFar, 0).x);
  float s = texture(tFar, vec3(c.xy + vec2(-t, -t*.4), z)) + texture(tFar, vec3(c.xy + vec2(t*.4, -t), z)) + texture(tFar, vec3(c.xy + vec2(t, t*.4), z)) + texture(tFar, vec3(c.xy + vec2(-t*.4, t), z));
  return mix(1., s*.25, in_);
}
float sunlitAt(vec3 p, vec3 n){
  float away = smoothstep(10.5, 13.2, distance(p, uNearAt.xyz));
  return farShade(p, n, .0125*(1. - away));
}
/** 泡在水裡：紅色先不見。deep 是離水面多深，view 是往眼睛的方向 */
vec3 drown(vec3 c, float deep, vec3 view){
  float slant = 1./sqrt(max(1. - (1. - view.y*view.y)*.5657, .2));
  return c*exp(-vec3(.60, .135, .118)*max(deep, 0.)*(slant + 1.1));
}
/** 水底的光網，平均是 1 */
float netAt(vec3 p, float deep){
  vec2 q = p.xz + uSunDir.xz*deep*.6;
  float a = texture2D(tMix, q*.27 + uClock*vec2(.022, .012)).g, b = texture2D(tMix, vec2(q.y, -q.x)*.33 - uClock*vec2(.016, -.019)).g;
  return mix(1., .28 + min(a, b)*7.2, smoothstep(.02, .3, deep)*exp(-deep*.22));
}
/** 洞裡的水光：外面的天光打在水面，晃到牆上與洞頂 */
vec3 caveLight(vec3 p, vec3 n){
  vec2 q = vec2(p.x*.8 + p.y*.55, p.z*.7 - p.y*.75);
  float a = texture2D(tMix, q*.37 + uClock*vec2(.031, .013)).g, b = texture2D(tMix, vec2(q.y, -q.x)*.46 - uClock*vec2(.017, -.028)).g;
  float net = pow(clamp(min(a, b)*6.4, 0., 2.4), 1.35)*(.35 + 1.1*smoothstep(.3, .7, texture2D(tMix, q*.05 + uClock*.006).b));
  float sea = smoothstep(1., -17., p.x), up = smoothstep(.75, -.2, n.y);
  return uDay*vec3(.62, .95, 1.)*(net*.21 + .05)*sea*sea*up*exp(-max(p.y, 0.)*.16) + vec3(.01, .11, .27)*net*uSpark*up*smoothstep(.7, 1., uLamp)*.5;
}
/** 兩頭洞口透進來的天光：把洞口當成一片會亮的板子 */
vec3 mouthLight(vec3 p, vec3 n){
  vec3 a = vec3(-19.6, 2., -58.1) - p, b = vec3(6.6, 2.7, -54.7) - p; float ra = dot(a, a), rb = dot(b, b); a /= sqrt(ra); b /= sqrt(rb);
  float ka = clamp(dot(a, vec3(-.939, 0., .345)), 0., 1.)*24./(3.1416*(ra + 9.)), kb = clamp(dot(b, vec3(.846, 0., .534)), 0., 1.)*14./(3.1416*(rb + 6.));
  // 光在濕濕的石頭之間彈來彈去，背光的那一面也不會全黑
  // 夜裡提燈的光照到牆上再彈回來，走遠幾步還看得到洞壁的樣子，不會一片死黑
  vec3 l = vec3(${[J.x,J.y,J.z].map(e=>e.toFixed(3)).join()}) - p;
  return uDay*(1. + 1.6*smoothstep(.5, 1., uLamp))*(vec3(.92, 1., 1.06)*ka*(max(dot(n, a), 0.)*1.25 + .55) + vec3(1.08, 1., .88)*kb*(max(dot(n, b), 0.)*1.25 + .55))
    + vec3(1., .60, .30)*uLamp*(1. - .45*uSpark)*(.7 + .3*n.y)*.68/(1. + dot(l, l)*.035);
}
/** 濕濕的石頭映著西邊的洞口 */
vec3 mouthMirror(vec3 p, vec3 view, vec3 n, float soft){
  vec3 r = reflect(-view, n), axis = vec3(-.939, 0., .345), c = vec3(-19.6, 2., -58.1);
  float k = dot(r, axis), t = dot(c - p, axis)/max(k, .02);
  if(k < .05 || t < 0.) return vec3(0.);
  vec3 h = p + r*t - c; float u = abs(dot(h, vec3(.345, 0., .939)))/2.8, v = abs(h.y)/2.2, w = .1 + soft*min(t*.09, 1.);
  return hazeAt(vec3(r.x, max(r.y, .03), r.z))*(1. - smoothstep(1. - w, 1. + w, u))*(1. - smoothstep(1. - w, 1. + w, v));
}
/** 在海蝕洞裡面幾成。洞裡與東邊洞口那一圈在山的影子裡，沒有外面那種亮亮的水氣，加上去會浮著一條條夕陽的顏色。從遠處看過來就照常 */
float denAt(vec3 p, float open){
  if(p.z > -44. || p.x > 17. || p.x < -23.) return 0.;
  float in_ = p.z < -51. && p.x < 9. ? 1. - smoothstep(.12, .62, open) : 0.;
  return max(in_, 1. - smoothstep(5., 10., distance(p, vec3(6.6, 2.7, -54.7))))*(1. - smoothstep(22., 60., distance(p, cameraPosition)));
}
/** 水氣。貼著水面的東西淡得慢一點，不然跟海面接不起來；往上要慢慢變，不然礁石半腰會多一條橫線 */
vec3 airAt(vec3 c, vec3 p){
  vec3 to = p - cameraPosition; float dist = length(to);
  return mix(hazeAt(to/dist), c, exp(-uHaze*dist*mix(.8, 1., smoothstep(0., 2.6, p.y))));
}
/** 夜裡的燈：堤防那一盞，加上燈塔掃過去的那一下 */
vec3 lampAt(vec3 p, vec3 n){
  if(uLamp <= 0.) return vec3(0.);
  vec3 d = uPierLamp - p; float r2 = dot(d, d);
  vec3 c = vec3(1., .66, .33)*(max(dot(n, d/sqrt(r2)), 0.)*.8 + .2)*9.5/(1. + r2*.62)*uLamp;
  // 燈塔門口的小燈
  d = vec3(${or.map(e=>e.toFixed(3)).join()}) - p; r2 = dot(d, d);
  c += vec3(1., .60, .27)*(max(dot(n, d/sqrt(r2)), 0.)*.8 + .2)*5.2/(1. + r2*.75)*uLamp;
  // 海蝕洞裡的提燈；整片海亮起來的時候它就暗下去
  d = vec3(${[J.x,J.y+.16,J.z].map(e=>e.toFixed(3)).join()}) - p; r2 = dot(d, d);
  if(r2 < 200.) c += vec3(1., .56, .22)*(max(dot(n, d/sqrt(r2)), 0.)*.8 + .2)*3.4/(.5 + r2*.62)*uLamp*(1. - .8*uSpark)*(.94 + .06*sin(uClock*7. + sin(uClock*13.)));
  vec3 b = uBeamAt - p; float r = length(b.xz);
  return c + vec3(1., .94, .8)*beamAt(p)*smoothstep(6., 14., r)*(max(dot(n, normalize(vec3(b.x, 0., b.z))), 0.)*.8 + .2)*5.5/(1. + r*.045);
}
`,lc={plain:0,rope:1,metal:2,crust:3,vein:4},uc=`
  vec2 wide_ = fwidth(vAt);
  if(uCoat == 4){
    if(vAt.y < 2.){
      // 中間一條，兩邊一根根斜斜往前分出去；細到不滿一個像素就淡掉
      float side = abs(vAt.x), s_ = (vAt.y - side*.7)*8. + .5, w_ = wide_.y*8. + wide_.x*5.6, rib = 1. - smoothstep(.05, .10 + w_, abs(fract(s_) - .5));
      albedo *= 1. + .34*rib*(1. - smoothstep(.25, .7, w_))*smoothstep(.5, .1, side) + .55*(1. - smoothstep(.006, .016 + wide_.x, side));
      // 葉脈之間鼓鼓的，加上一點斑
      albedo *= mix(.80, 1.12, smoothstep(.02, .3, abs(fract(s_) - .5)))*mix(.82, 1.14, texture2D(tMix, W.xz*2.3 + vAt*.4).a);
    }
  } else if(uCoat == 1) albedo *= mix(.6, 1.15, smoothstep(.25, .75, sin((vAt.x*6.2832 + vAt.y*5.)*3.)*.5 + .5));
  else if(uCoat == 2){
    // 兩個斜的方向各看一次：只看一個方向，剛好順著那個方向的門板會變成一條條橫的鏽
    float g = (texture2D(tMix, vec2(W.x + W.z, W.y)*.6).b + texture2D(tMix, vec2(W.x - W.z, W.y + 3.7)*.6).b)*.5, k = (texture2D(tMix, vec2(W.x - W.z, W.y)*2.3).a + texture2D(tMix, vec2(W.x + W.z, W.y - 1.3)*2.3).a)*.5;
    float rust = smoothstep(.6, .76, (g - .5)*1.05 + (k - .5)*.5 + .55);
    albedo = mix(albedo*mix(.82, 1.08, k), vec3(.17, .07, .03)*mix(.6, 1.6, k), rust*.72); gRough = mix(.46, .95, rust);
  } else if(uCoat == 3) albedo *= mix(.6, 1.25, texture2D(tMix, (W.xz + W.y)*9.).a);
`,r=`directLight.color *= poolAt(`,el=ce.lights_fragment_begin.replace(`i < NUM_DIR_LIGHTS`,`i < 1`).replace(r,`directLight.color *= gSun; ${r}`).replace(/directLight\.color \*= (\( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]+);/,`gNear = $1; directLight.color *= gNear;`);if(!el.includes(`*= gSun`)||!el.includes(`*= gNear`))throw Error(`光源片段改版了，影子接不上`);var tl=e=>e.quality===`low`?ce.shadowmap_pars_fragment.replace(/float phi = interleavedGradientNoise[^;]+;\s*shadow = \([\s\S]*?\) \* 0\.2;/,`
  shadow = (texture(shadowMap, vec3(shadowCoord.xy + vec2(-.9, -.35)*radius, shadowCoord.z)) + texture(shadowMap, vec3(shadowCoord.xy + vec2(.35, -.9)*radius, shadowCoord.z))
    + texture(shadowMap, vec3(shadowCoord.xy + vec2(.9, .35)*radius, shadowCoord.z)) + texture(shadowMap, vec3(shadowCoord.xy + vec2(-.35, .9)*radius, shadowCoord.z)))*.25;`):`#include <shadowmap_pars_fragment>`,nl=`
  { vec3 was = irradiance;
  #include <lights_fragment_maps>
  // 夜裡眼睛會適應，影子裡看得到一點東西，不是一片死黑
  irradiance = was + (irradiance - was)*gOpen*(1. + .75*smoothstep(.6, 1., uLamp)); }
  radiance *= gOpen*gOpen;
  irradiance += (lampAt(W, N)*mix(.4, 1., gOpen) + gGlow)*3.1416;
`,rl=`
  { vec3 view = normalize(cameraPosition - W);
    // 泡在水裡的石頭不會反光，會的話就像一堆碎玻璃
    if(gDeep > 0.) outgoingLight = drown(outgoingLight - totalSpecular*smoothstep(0., .05, gDeep), gDeep, view);
    gl_FragColor = vec4(mix(airAt(outgoingLight, W), outgoingLight, denAt(W, gOpen)), 1.); }
`;function X(e,t){let n=new o({roughness:t.rough??1,metalness:t.metal??0,side:t.both||t.leaf?2:0}),r=t.by??`uv`;(t.leaf||t.both||r===`scan`)&&(n.shadowSide=2),t.leaf&&t.maps&&(n.map=t.maps.d,n.alphaTest=.22,n.alphaToCoverage=!0,n.blending=5,n.blendSrc=201,n.blendDst=n.blendSrcAlpha=200,n.blendDstAlpha=201);let i={uRough:{value:t.rough??1},uRelief:{value:t.bump??1},uTile:{value:1/(t.scale??2)},uSway:{value:t.sway??0},uWithin:{value:t.within??0},uShine:{value:t.glow??0},uGrain:{value:t.grain??0},uShy:{value:t.shy??0},uMoss:{value:t.moss??1},uWash:{value:t.wash??[1,1,1,1]},uCoat:{value:lc[t.coat??`plain`]}};n.onBeforeCompile=n=>{Object.assign(n.uniforms,e.uniforms,i,t.uniforms,{tD:{value:t.maps?.d??null},tN:{value:t.maps?.n??null}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec4 tone; ${t.tinted?`attribute vec3 tint;`:``} ${t.spin?`attribute vec4 spin;`:``} varying vec3 W; centroid varying vec3 vFace; centroid varying vec4 vTone; varying vec2 vAt; uniform float uClock, uSway, uWithin;
        ${r===`scan`?`flat varying mat3 vTurn;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        ${t.sway?`{
          vec3 at = position; float k = position.y*position.y*uSway;
          #ifdef USE_INSTANCING
            at = (instanceMatrix*vec4(position, 1.)).xyz;
          #endif
          // 海風從海上往陸地吹（+x），一陣一陣的
          float gust = .55 + .45*sin(uClock*.63 - at.x*.10 + at.z*.05) + .25*sin(uClock*1.31 - at.x*.21 - at.z*.13);
          vec3 push_ = vec3(.62 + .42*sin(uClock*2.3 - at.x*.7 + at.z*.41), 0., .30*sin(uClock*1.9 + at.z*.8 + at.x*.33))*gust;
          push_ += vec3(.12*sin(uClock*6.1 + at.x*5. + at.y*4.), 0., .12*cos(uClock*5.3 + at.z*6.));
          push_.y = -dot(push_, push_)*.22;
          push_ *= k;
          #ifdef USE_INSTANCING
            // 換回自己的座標，不然轉過方向的草會往別的方向倒
            push_ = (push_*mat3(instanceMatrix))/dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz);
          #endif
          transformed += push_;
          #ifdef USE_INSTANCING
            if(uWithin > 0.) transformed *= smoothstep(uWithin, uWithin - 2.2, distance(cameraPosition.xz, instanceMatrix[3].xz));
          #endif
        }`:``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        { vec4 a = vec4(transformed, 1.); vec3 nn = objectNormal; mat3 turn = mat3(modelMatrix);
          #ifdef USE_INSTANCING
            a = instanceMatrix*a; nn = mat3(instanceMatrix)*nn; turn = turn*mat3(instanceMatrix);
          #endif
          W = (modelMatrix*a).xyz; vFace = normalize(mat3(modelMatrix)*nn); vTone = tone${t.tinted?`*vec4(tint, 1.)`:``}; vAt = uv;
          ${t.spin?`vec4 k = normalize(spin); vec3 k2 = k.xyz*2., kx = k.x*k2, ky = k.y*k2, kw = k.w*k2; float kz = k.z*k2.z; vTurn = mat3(1. - ky.y - kz, kx.y + kw.z, kx.z - kw.y, kx.y - kw.z, 1. - kx.x - kz, ky.z + kw.x, kx.z + kw.y, ky.z - kw.x, 1. - kx.x - ky.y);`:r===`scan`?`vTurn = mat3(normalize(turn[0]), normalize(turn[1]), normalize(turn[2]));`:``} }`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 W; centroid varying vec3 vFace; centroid varying vec4 vTone; varying vec2 vAt; uniform sampler2D tD, tN; uniform float uRough, uRelief, uTile, uShine, uGrain, uShy, uMoss; uniform vec4 uWash; uniform int uCoat;
        ${r===`scan`?`flat varying mat3 vTurn;`:``} 
        float gOpen, gSun, gDeep, gRough, gCover = 1., gNear = 1.; vec3 N, gGlow;
        ${e.common}`).replace(`#include <shadowmap_pars_fragment>`,tl(e)).replace(`#include <map_fragment>`,``).replace(`#include <alphatest_fragment>`,``).replace(`#include <color_fragment>`,`
        N = normalize(vFace)${t.both?`*(gl_FrontFacing ? 1. : -1.)`:``};${t.both&&t.sway?` N = normalize(N + vec3(0., .8, 0.));`:``} gOpen = vTone.a; gDeep = 0.; gGlow = vec3(0.); gRough = uRough;
        vec3 albedo = vTone.rgb;
        ${t.maps?r===`uv`?`
          vec4 tex = texture2D(tD, vAt); ${t.leaf?`
          // 一片葉子側著看只剩一條線，要淡掉，不然滿樹都是直直的刺
          vec3 card = cross(dFdx(W), dFdy(W)); float turned = abs(dot(card, cameraPosition - W))/max(length(card)*distance(cameraPosition, W), 1e-9);
          // 遠看一片葉子不滿一個像素，用蓋住幾成來表現，撒一點雜點把四格取樣的階梯化開；
          // 走近以後貼圖被放大，那樣會變成毛毛的雜點，改成照透明度切出一條乾淨的邊
          vec2 grid_ = fwidth(vAt)*vec2(textureSize(tD, 0)); float big = 1./max(max(grid_.x, grid_.y), 1e-4), crisp = smoothstep(.75, 1.5, big);
          float solid_ = tex.a;
          // 葉尖只有貼圖的一格寬，放大以後斜斜走會斷成一粒一粒的珠子；連旁邊四格一起平均，線才接得起來
          if(crisp > 0.){ vec2 h = .5/vec2(textureSize(tD, 0)); solid_ = mix(tex.a, (textureLod(tD, vAt + h, 0.).a + textureLod(tD, vAt - h, 0.).a + textureLod(tD, vAt + vec2(h.x, -h.y), 0.).a + textureLod(tD, vAt + vec2(-h.x, h.y), 0.).a)*.25, crisp); }
          float loose = clamp(tex.a*1.55 - .10 + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + vTone.a*311.)*43758.5453) - .5)*.25, 0., 1.);
          gCover = mix(loose, clamp((solid_ - .30)*max(big, 1.)*1.7 + .5, 0., 1.), crisp)*smoothstep(mix(.08, .16, crisp) + uShy, mix(.28, .34, crisp) + uShy, turned); if(gCover < .06) discard;`:``} albedo *= tex.rgb;
          { vec3 t = texture2D(tN, vAt).xyz; gRough *= t.b; vec2 b = (t.xy*2. - 1.)*vec2(1., -1.)*uRelief;
            vec3 q0 = dFdx(W), q1 = dFdy(W); vec2 s0 = dFdx(vAt), s1 = dFdy(vAt);
            vec3 q1p = cross(q1, N), q0p = cross(N, q0); vec3 T = q1p*s0.x + q0p*s1.x, B = q1p*s0.y + q0p*s1.y;
            float d_ = max(dot(T, T), dot(B, B)); float sc = d_ == 0. ? 0. : inversesqrt(d_);
            N = normalize(T*sc*b.x + B*sc*b.y + N*sqrt(max(.05, 1. - dot(b, b)))); }`:r===`scan`?`
          albedo *= texture2D(tD, vAt).rgb; albedo = mix(vec3(dot(albedo, vec3(.3, .6, .1))), albedo, uWash.a)*uWash.rgb; N = normalize(vTurn*(texture2D(tN, vAt).xyz*2. - 1.));
          ${t.grain?`{
            // 掃描的貼圖一公尺只有一兩百格，走近就糊了；疊一層真的岩面，坑與細縫都看得到，縮小以後自己會淡掉
            // 減過面的石頭，三角形其實很陡、法線卻抹得很平；照法線從上面貼下去會拉成一條一條的，像木頭。差太多的時候照三角形真正的方向（land.ts 也這樣）
            vec3 flat_ = cross(dFdx(W), dFdy(W)), a0 = abs(normalize(vFace)); flat_ = dot(flat_, flat_) > 0. ? abs(normalize(flat_)) : a0;
            Facet f = facetOf(mix(a0, flat_, max(smoothstep(.12, .28, abs(a0.y - flat_.y)), smoothstep(.26, .46, distance(a0, flat_)))), W); vec3 t = pitsAt(f.q, f.a, f.b, uGrain, vec2(.939, .343), .10); t.xy *= .6; t.z = mix(1., t.z, .8);
            float near = 1. - smoothstep(4., 9., distance(cameraPosition, W)); if(near > 0.){ vec3 c = pitsAt(f.q, f.a, f.b, 1.03, vec2(-.588, .809), .53); t.xy += c.xy*.6*near; t.z *= mix(1., c.z, .8*near); }
            albedo *= clamp(t.z, .3, 2.2); N = normalize(N + dentOf(f, t.xy)); }`:`{ float near = 1. - smoothstep(1.2, 4.5, distance(cameraPosition, W)); if(near > 0.){ vec2 q = (abs(vFace.y) > .6 ? W.xz : W.zy + W.x*.7)*1.7; float g = texture2D(tMix, q).a, h = texture2D(tMix, q*2.7 + .3).a; albedo *= mix(1., .62 + .5*g + .3*h, near*.8); N = normalize(N + (vec3(g, h, g*h) - vec3(.5, .5, .25))*near*.35); } }`}`:`{
          // 三面投影：每一面照自己的方向貼，交界處混在一起
          vec3 w = pow(abs(N), vec3(5.)); w /= w.x + w.y + w.z;
          vec3 q = W*uTile; vec2 ux = vec2(q.z, -q.y), uy = ${t.drape?`(W.xz + vAt)*uTile`:`q.xz`}, uz = vec2(q.x, -q.y);
          vec3 c = vec3(0.), nn = vec3(0.); float r = 0.;
          if(w.x > .02){ c += texture2D(tD, ux).rgb*w.x; vec3 t = texture2D(tN, ux).xyz; r += t.b*w.x; t.xy = (t.xy*2. - 1.)*uRelief; nn += vec3(0., t.y, t.x)*w.x; }
          if(w.y > .02){ c += texture2D(tD, uy).rgb*w.y; vec3 t = texture2D(tN, uy).xyz; r += t.b*w.y; t.xy = (t.xy*2. - 1.)*uRelief; nn += vec3(t.x, 0., -t.y)*w.y; }
          if(w.z > .02){ c += texture2D(tD, uz).rgb*w.z; vec3 t = texture2D(tN, uz).xyz; r += t.b*w.z; t.xy = (t.xy*2. - 1.)*uRelief; nn += vec3(t.x, t.y, 0.)*w.z; }
          albedo *= c; gRough *= r; N = normalize(N + nn); }`:uc}
        ${t.extra??``}
        { float s = offshoreAt(W.xz);
          if(W.y < 1.6 && s > -9.){
            // 水線往岸上兩公尺半就沒有湧浪了，不用算
            gDeep = (s > -2.5 ? seaAt(s, W.z).h : 0.) - W.y;
            ${t.tide?`{
              // 浪打過的地方是濕的；再往下長一層青苔與藤壺
              float ragged = texture2D(tMix, W.xz*.23 + W.y*.4).b, wet = smoothstep(.95, .35, W.y + ragged*.7 - .15);
              float moss = smoothstep(.45, .1, abs(W.y - .12 + ragged*.3 - .15))*smoothstep(.1, .7, N.y);
              albedo = mix(albedo, albedo*vec3(.55, .74, .34)*1.15, moss*.75*uMoss);
              albedo *= mix(1., ${t.cave?`.72`:`.48`}, wet); gRough = mix(gRough, .22 + .42*texture2D(tMix, W.xz*1.3 + W.y*1.9).a, wet*.85);
              ${t.cave?``:`// 水面下的石頭慢慢埋進海底的沙裡，不然隔著清水看得到一塊方方的底座
              float buried = smoothstep(-.10, -.45, W.y + (ragged - .5)*.6); albedo = mix(albedo, vec3(.111, .084, .050)*(.7 + .6*texture2D(tMix, W.xz*.61).a), buried); N = normalize(mix(N, vec3(0., 1., 0.), buried*.7));`} }`:`if(gDeep < .06){ albedo *= mix(.62, 1., smoothstep(-.35, -.75, gDeep)); gRough = mix(.4, gRough, smoothstep(-.3, -.7, gDeep)); }`}
          }
        }
        gGlow = vTone.rgb*uShine*uLamp;
        gSun = sunlitAt(W, normalize(vFace));
        if(gDeep > 0.) gSun *= netAt(W, gDeep);
        ${t.cave?`// 整面背對太陽的洞壁，只有幾粒凸起來的地方朝著它，影子又有誤差，會冒出一點一點的亮斑
        gSun *= smoothstep(0., .12, dot(normalize(vFace), uSunDir))*smoothstep(.08, .35, gOpen); gGlow += caveLight(W, N) + mouthLight(W, N)*(1. - smoothstep(.2, .8, gOpen)); gRough = mix(.42, gRough, smoothstep(.1, .4, gOpen)*.8 + .2);`:r===`scan`?`
        // 海蝕洞牆腳的石頭（rocks.ts 給的開闊程度特別低）：照不到天空，亮的是兩頭洞口透進來的光
        if(W.z < -50. && W.x > -23. && W.x < 9.){ float in_ = 1. - smoothstep(.2, .34, vTone.a); gGlow += (caveLight(W, N)*.6 + mouthLight(W, N)*1.25)*in_; }`:``}
        diffuseColor = vec4(albedo, 1.);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(gRough, .06, 1.);`).replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix*vec4(N, 0.)).xyz);`).replace(`#include <lights_fragment_begin>`,el).replace(`#include <lights_fragment_maps>`,nl).replace(`#include <opaque_fragment>`,`${t.leaf||t.thin?`
        ${t.leaf?`// 板子的法線不是葉子真正的方向，有一半背對著眼睛；太陽一低、逆著光看，反光會爆成一整片奶油色，所以不要反光
        outgoingLight -= totalSpecular;`:`// 葉脈與細毛把反光打散，太陽低的時候才不會整片發白
        outgoingLight -= totalSpecular*.55;`}
        // 逆光時葉子會透光
        ${t.leaf?``:`
        // 上面把法線往上扳過，直直站著、背對太陽的葉子兩面都算不到光，會黑成一條線。葉子真正朝的方向再看一次：不管照到哪一面，至少有正面的七成
        float real_ = abs(dot(normalize(vFace), uSunDir)), front_ = max(dot(N, uSunDir), 0.), through_ = max(.25*max(real_, .4) - .3183*front_, 0.);`}
        outgoingLight += albedo*uSunC*(gSun*gNear*${t.leaf?`max(dot(-N, uSunDir), 0.)*.24 + .052*gOpen`:`through_`})*mix(vec3(1.), ${t.leaf?`vec3(1., 1., .72)`:`vec3(1.05, 1.1, .5)`}, clamp((albedo.g - albedo.b)/max(albedo.g, .001)*1.4, 0., 1.));`:``}
        ${rl}${t.leaf?`
        gl_FragColor.a = gCover;`:``}`)};let a=`beach|${r}|${[t.maps,t.both,t.leaf,t.thin,t.tinted,t.sway,t.tide,t.cave,t.grain,t.spin,t.drape].map(e=>+!!e).join(``)}|${t.key??``}`;return n.customProgramCacheKey=()=>a,n}var{length:il,beam:al}=K,ol=e=>.7+.1*(1-e)**2+.56*e**3.2,sl=e=>.08*(1-e)**2+.62*Y(.62,1.04,e)**1.6,cl=e=>al/2*(e<.42?s(.8,1,Y(0,.42,e)):Math.max(.018,Math.max(0,1-((e-.42)/.58)**2.5)**.85));function ll(e,t,n,r,i=new V){let a=Y(.55,1,e),o=cl(e)*t**s(.5,.86,a),c=s(sl(e),ol(e),t**s(1.9,1.12,a)),l=(e-.5)*il+.5*a*a*t,u=Math.atan2(ol(e)-sl(e),cl(e))*t;return i.set(n*(o+Math.sin(u+.35)*r),c-Math.cos(u+.35)*r*.4,l)}var ul=[[.142,.262],[.31,.432],[.486,.598],[.644,.76],[.808,.924],[.974,1.092]],dl=new V,eu=class{near;far;put;count;own;reach;limit;sparse;ahead;at={x:1e9,z:1e9,yaw:0,wide:0};constructor(e,t,n,r,i,a=1/0,o,s=!1){this.count=e.length,this.own=t,this.reach=n,this.limit=a,this.sparse=o,this.ahead=s,this.put=new Float32Array(e.length*16),e.forEach((e,t)=>e.toArray(this.put,t*16));let c=({geometry:n,material:r})=>{let i=new oe(n,r,e.length);return e.forEach((e,t)=>i.setMatrixAt(t,e)),i.instanceMatrix.setUsage(de),n.setAttribute(t[0],new et(t[2].slice(),t[1]).setUsage(de)),i.computeBoundingSphere(),i.receiveShadow=!0,i.userData.later=!0,i};this.near=c(r),this.far=i?c(i):null}get meshes(){return this.far?[this.near,this.far]:[this.near]}update(e,t){let[n,r]=this.ahead&&t?[t.yaw,t.wide]:[this.at.yaw,Math.PI];if(!(Math.abs(Math.sin((n-this.at.yaw)/2))>.09||Math.abs(r-this.at.wide)>.02)&&Math.hypot(e.x-this.at.x,e.z-this.at.z)<1.3)return;Object.assign(this.at,{x:e.x,z:e.z,yaw:n,wide:r});let[i,a]=[-Math.sin(n),-Math.cos(n)],{put:o,own:[s,c,l],sparse:u}=this,d=[0,0];for(let t=0;t<this.count;t++){let[n,f]=[o[t*16+12]-e.x,o[t*16+14]-e.z],p=Math.hypot(n,f),m=p<this.reach?0:1;if(m&&r<2.6&&n*i+f*a<p*Math.cos(Math.min(r+.35+5/p,Math.PI)))continue;let h=m?this.far:this.near,g=u&&p>u.from;if(!h||p>this.limit||g&&t%3)continue;let _=d[m]++,v=h.instanceMatrix.array;if(v.set(o.subarray(t*16,t*16+16),_*16),g)for(let e=0;e<11;e++)v[_*16+e]*=e>3&&e<7?u.tall:u.wide;h.geometry.getAttribute(s).array.set(l.subarray(t*c,(t+1)*c),_*c)}for(let[e,t]of this.meshes.entries()){t.count=d[e],t.visible=d[e]>0;for(let[n,r]of[[t.instanceMatrix,16],[t.geometry.getAttribute(s),c]])n.clearUpdateRanges(),n.addUpdateRange(0,d[e]*r),n.needsUpdate=!0}}},Z=(e,t,n)=>new V(e,t,n),Q=(e,t,n,r=0,i=0,a=0,o=1)=>new E().compose(Z(e,t,n),new dc().setFromEuler(new ne(i,r,a,`YXZ`)),Z(o,o,o));function tu(e,t,...n){let r=n.map(e=>({at:e.getAttribute(`position`),used:new Set(e.index.array)})),i=new V;for(let n of t){let t=-1/0;for(let{at:a,used:o}of r){let r=1/0;for(let t of o)i.fromBufferAttribute(a,t).applyMatrix4(n),r=Math.min(r,i.y-e.height(i.x,i.z));t=Math.max(t,r)}n.elements[13]-=t+.012}}var nu=`{ vec4 g = texture2D(tMix, W.xz*.09), h = texture2D(tMix, vec2(W.x*.31, W.y*.05 + W.z*.05));
  albedo *= mix(.72, 1.28, g.b)*1.25; float runs = smoothstep(.55, .8, h.b)*(1. - abs(N.y)); albedo *= mix(vec3(1.), vec3(.55, .5, .42), runs*.7); }`;function ru(e,t,n,r,i,a=8,o=r){let s=new V().subVectors(n,t),c=s.length(),l=new dc().setFromUnitVectors(Z(0,1,0),s.normalize());e.add(new d(o,r,c,e.sides(a),1,e.crude),new E().compose(new V().addVectors(t,n).multiplyScalar(.5),l,Z(1,1,1)),i)}function iu(e,t,n){let[r,i,a]=[.52,.25,.36],o=(r,i,a,o,s,c,l=0,u=0)=>e.box(new E().multiplyMatrices(t,Q(r,i,a,0,u,l)),o,s,c,n,.003);for(let e of[-1,1])for(let t of[-1,1])o(e*(r-.015)/2,i/2,t*(a-.015)/2,.026,i,.026,-e*.06,t*.06);for(let[e,t,n]of[[.012,.024,.012],[i*.52,.014,.008],[i-.014,.03,.02]]){let s=.03*(1-e/i);for(let i of[-1,1])o(0,e,i*(a-s)/2,r-s,t,n),o(i*(r-s)/2,e,0,n,t,a-s)}for(let e=1;e<12;e++)for(let t of[-1,1])o((e/12-.5)*(r-.03),i/2,t*(a-.015)/2,.009,i-.03,.005,0,t*.06);for(let e=1;e<8;e++)for(let t of[-1,1])o(t*(r-.015)/2,i/2,(e/8-.5)*(a-.03),.005,i-.03,.009,-t*.06);for(let e=1;e<9;e++)o((e/9-.5)*(r-.03),.012,0,.012,.006,a-.03);for(let e=1;e<6;e++)o(0,.012,(e/6-.5)*(a-.03),r-.03,.006,.012)}function au(e){let[t,n]=[e.getAttribute(`position`),e.index.array],r=Float32Array.from({length:t.count*3},(e,n)=>t.getComponent(Math.floor(n/3),n%3)),i=function(e,t){let n=new Map,r=Array.from({length:e.length/3},(t,r)=>{let i=[0,1,2].map(t=>Math.round(e[r*3+t]*1e3)).join();return n.has(i)||n.set(i,r),n.get(i)}),i=e=>{for(;r[e]!==e;)e=r[e]=r[r[e]];return e};for(let e=0;e<t.length;e+=3)for(let n of[1,2])r[i(t[e+n])]=i(t[e]);return Array.from({length:t.length/3},(e,n)=>i(t[n*3]))}(r,n),a=new Map;for(let[e,t]of i.entries()){a.has(t)||a.set(t,new y);for(let i=0;i<3;i++)a.get(t).expandByPoint(Z(0,0,0).fromArray(r,n[e*3+i]*3))}let o=new V,s=i.flatMap((e,t)=>Math.max(...a.get(e).getSize(o).toArray())<.035?[]:[n[t*3],n[t*3+1],n[t*3+2]]);s.length&&e.setIndex(s)}var ou=(e,t,n,r=10)=>Array.from({length:r+1},(i,a)=>{let o=a/r;return new V().lerpVectors(e,t,o).setY(s(e.y,t.y,o)-n*4*o*(1-o))});function su(e,t,n,r,i,a,o,s,c){let l=I(c),u=[],d=a*18;for(let e=0;e<=d;e++){let a=e/18*6.2832,s=Math.floor(e/18),c=i*(1-s%4*.13)+l.range(-.008,.008);u.push(Z(t+Math.cos(a)*c,n+o*(.9+1.55*Math.floor(s/4))+.006*Math.sin(a*3+s),r+Math.sin(a)*c))}u.push(Z(t+i*1.5,n+o,r+.1),Z(t+i*2.1,n+o,r-.12),Z(t+i*2.9,n+o,r+.02)),e.tube(u,o,7,s)}var cu=(e,t,n)=>((x(e*.6,t*.6,n*.6)-.5)*.9+(x(e*1.7+9,t*1.5,n*1.7)-.5)*.42)*.62+Math.sin(t*3.1+x(e*.4,1,n*.4)*5)*.07;function lu(e,t){let[n,r]=[(te(e+.25,t,!0).y-te(e-.25,t,!0).y)*2,(te(e,t+.25,!0).y-te(e,t-.25,!0).y)*2];return{...te(e,t,!0),dx:n,dz:r,up:1/Math.hypot(n,1,r)}}var uu=.16;function du(e,t=!1){let n=e.onBeforeCompile,r=e.customProgramCacheKey();return e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.vertexShader=r.vertexShader.replace(`attribute vec4 tone;`,`attribute vec4 tone; attribute float cut; centroid varying float vCut;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vCut = cut;`),r.fragmentShader=r.fragmentShader.replace(`varying vec3 vFace;`,`varying vec3 vFace; centroid varying float vCut;`).replace(`N = `,`if(vCut${t?` + clamp((texture2D(tMix, vec2(W.z + W.x*.4, W.y)*.43).b - .5)*.3, -.07, .1)`:``} < 0.) discard; N = `)},e.customProgramCacheKey=()=>`${r}|cut${t?2:1}`,e}var ed=90,td=10,nd=class{meshes;at=new et(new Float32Array(360),4);how=new et(new Float32Array(360),4);ring=new et(new Float32Array(40),4);born=new Float64Array(ed).fill(-1e9);next=0;nextRing=0;left=!1;last=new V(1e9,0,0);grid;waves;constructor(e,t,n){this.grid=t,this.waves=n;for(let e of[this.at,this.how,this.ring])e.setUsage(de);let r=new m;r.setAttribute(`position`,new u(new Float32Array([-1,0,-1,-1,0,1,1,0,1,1,0,-1]),3)),r.setIndex([0,1,2,0,2,3]);let i=new ue;i.setAttribute(`position`,r.getAttribute(`position`)),i.setIndex(r.index),i.setAttribute(`at`,this.at),i.setAttribute(`how`,this.how);let o=new a(i,new v({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`${sc} attribute vec4 at, how; varying vec2 q; varying vec4 vHow; varying vec3 W; varying float vTurn;
        void main(){ q = position.xz; vHow = how; vTurn = at.w; vec2 p = q*vec2(.080, .165); float c = cos(at.w), s = sin(at.w);
          W = vec3(at.x + p.x*c + p.y*s, 0., at.z - p.x*s + p.y*c); W.y = groundAt(W.xz) + .010; gl_Position = projectionMatrix*viewMatrix*vec4(W, 1.); }`,fragmentShader:`precision highp float; varying vec2 q; varying vec4 vHow; varying vec3 W; varying float vTurn; ${e.common}
        // 鞋底：前掌寬、中間稍微收一點、後跟圓
        float sole(vec2 p){ p.x *= vHow.y; p.x += .07*smoothstep(-.4, .5, p.y) - .03; float w = .50 + .16*smoothstep(-.15, .45, p.y) - .06*exp(-pow((p.y + .1)/.28, 2.));
          return length(vec2(p.x/w, p.y > .28 ? (p.y - .28)/.58 : p.y < -.42 ? (p.y + .42)/.44 : 0.)); }
        // 乾沙是鬆的，壁會塌下來，看起來是一個淺淺的坑；濕沙才壓得出清楚的邊。周圍被擠出來的沙有的地方多、有的地方沒有
        float dent(vec2 p, vec2 n){ float d = sole(p) + n.x*.24 + n.y*.12, in_ = 1. - smoothstep(mix(.60, .74, vHow.z), mix(1.06, 1.02, vHow.z), d), rim = smoothstep(.88, 1.12, d)*(1. - smoothstep(1.12, 1.5, d));
          return -in_*(.75 + .4*smoothstep(-.2, .7, p.y)) + rim*(.10 + 1.1*max(n.x, 0.)) + mix(.05, .10, vHow.z)*in_*in_*sin(p.y*40.)*smoothstep(.15, .35, abs(p.y + .08)); }
        void main(){
          vec2 loose = vec2(texture2D(tMix, W.xz*1.7).b, texture2D(tMix, W.xz*4.3).a) - .5;
          float e = .045, h = dent(q, loose);
          vec2 g = vec2(dent(q + vec2(e, 0.), loose) - h, dent(q + vec2(0., e), loose) - h)/e*vec2(1., .46);
          float c = cos(vTurn), s = sin(vTurn); vec2 world = vec2(g.x*c + g.y*s, -g.x*s + g.y*c);
          float k = vHow.w, lit = clamp(-dot(world, uSunDir.xz)*.40*mix(1., .5, uSunDir.y), -.50, .34);
          // 坑底照得到的天少一點，也比旁邊的沙濕一點
          float m = 1. + (lit - .19*max(-h, 0.))*k;
          m = mix(m, 1., smoothstep(16., 26., distance(W, cameraPosition)));
          gl_FragColor = vec4(vec3(m)*mix(vec3(1.), vec3(.93, .95, 1.), max(-h, 0.)*k*.6), 1.);
        }`})),s=new ue;s.setAttribute(`position`,r.getAttribute(`position`)),s.setIndex(r.index),s.setAttribute(`at`,this.ring);let c=new a(s,new v({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`${sc} attribute vec4 at; varying vec2 q; varying float vT; varying vec3 W; uniform float uClock; void main(){ vec2 p = position.xz*.62; float c = cos(at.y), s = sin(at.y); q = vec2(p.x*c - p.y*s, p.x*s + p.y*c); vT = uClock - at.w; W = vec3(at.x + p.x, 0., at.z + p.y); W.y = groundAt(W.xz) + .016; gl_Position = projectionMatrix*viewMatrix*vec4(W, 1.); }`,fragmentShader:`precision highp float; varying vec2 q; varying float vT; varying vec3 W; ${e.common}
        void main(){ float r = length(q); if(vT > 3.5 || vT < 0. || r > .62) discard;
          // 踩下去擠到沙裡的水，亮的是一粒一粒的夜光蟲：腳印的形狀最亮，往外東一塊西一塊，很快就暗掉
          float big = texture2D(tMix, W.xz*.9).b - .5, small_ = texture2D(tMix, W.xz*2.9 + .3).a, e = length(q/vec2(.10, .19)) + big*1.5 + (small_ - .5)*.7;
          float come = smoothstep(r - .06, r + .10, vT*1.6), foot = (1. - smoothstep(.55, 1.35, e))*exp(-vT*.9), spill = exp(-max(e - .8, 0.)*1.5)*exp(-vT*1.9)*.55;
          float speck = .30 + 1.5*smoothstep(.45, .80, small_)*smoothstep(.30, .55, texture2D(tMix, W.zx*4.7).b);
          gl_FragColor = vec4(vec3(.012, .125, .31)*(foot + spill)*come*speck*smoothstep(.72, 1., uLamp)*.8*(1. - smoothstep(.36, .60, r)), 1.); }`}));this.meshes=[o,c];for(let e of this.meshes)e.frustumCulled=!1,e.renderOrder=6}update(e,t){let{last:n,grid:r}=this,[i,a]=[e.x-n.x,e.z-n.z],o=Math.hypot(i,a);if(o>3)n.set(e.x,0,e.z);else if(o>.6){let o=Math.atan2(i,a);this.left=!this.left;let s=this.left?-1:1,[c,l]=[e.x+Math.cos(o)*.1*s,e.z-Math.sin(o)*.1*s],u=sa(r,c,l,this.waves.edge(l));if(u===`sand`||u===`wet`){let e=+(u===`wet`),n=this.next++%ed,i=r.height(c,l);this.at.setXYZW(n,c,i,l,o+.12*s),this.how.setXYZW(n,i,s,e,1),this.born[n]=t,this.at.needsUpdate=this.how.needsUpdate=!0,e&&(this.ring.setXYZW(this.nextRing++%td,c,o+.12*s,l,t),this.ring.needsUpdate=!0)}n.set(e.x,0,e.z)}let s=!1;for(let e=0;e<Math.min(this.next,ed);e++){let n=this.how.getW(e);if(n<=0)continue;let[r,i]=[this.at.getX(e),this.at.getZ(e)],a=this.waves.edge(i)>r-cn(i)?Math.max(0,n-.045):t-this.born[e]>100?Math.max(0,n-.0015):n;a!==n&&(this.how.setW(e,a),s=!0)}s&&(this.how.needsUpdate=!0)}},rd=class{field;waves;gull=3+Math.random()*5;drip=2;constructor(e,t){this.field=new ct(e),this.waves=t}update(e,t,n,r){if(!this.field.tick())return;let i=z(n.z,-48,38),a=n.x-cn(i),o=Math.hypot(Math.max(0,a),n.z-i),s=Math.min(-1,-a),c=i-n.z,l=(s*Math.cos(r)-c*Math.sin(r))/Math.hypot(s,c),u=1/(1+(o/9)**1.5),d=1-ia(n.x,n.z),f=this.waves.hear(i),p=t>5.5&&t<18.5,m=.035+u*(.042+.034*f.roar+.02*f.rush);if(this.field.bed(`surf`,m*(p?1:.8)*(1-.46*d),l*.58,(1200+1800*u)*(1-.6*d),.24),p&&d<.3&&(this.field.preload(`gulls`),this.gull-=e,this.gull<0)){this.gull=13+Math.random()*23;let e=Math.random()<.55;this.field.play(`gulls`,e?.063:.09,l*.62,void 0,[e?4+Math.random()*.8:6.5+Math.random()*.6,2.2])}d>.35&&(this.field.preload(`drops`),this.drip-=e,this.drip<0&&(this.drip=2+Math.random()*5,this.field.play(`drops`,.07*d,Math.random()-.5,void 0,[Math.random()*4,.85])))}stop(){this.field.stop()}},id=un.map(e=>e.map(e=>e.toFixed(1))).map(([e,t,n,r])=>`min(min(p.x - (${e}), ${t} - p.x), min(p.y - (${n}), ${r} - p.y))`).reduce((e,t)=>`max(${e}, ${t})`);function ad(e,t,n=!1){let{maps:r}=e,i=new o({roughness:1});return i.onBeforeCompile=i=>{Object.assign(i.uniforms,e.uniforms,{tSandD:{value:r.sand.d},tSandN:{value:r.sand.n},tRockD:{value:r.rock.d},tTurfD:{value:r.turf.d},tTurfN:{value:r.turf.n},tWind:{value:t},uLawn:{value:er[e.quality]}}),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 tone; varying vec3 W; centroid varying vec3 vFace; centroid varying vec4 vTone;`).replace(`#include <project_vertex>`,`#include <project_vertex>
W = transformed; vFace = objectNormal; vTone = tone;`),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 W; centroid varying vec3 vFace; centroid varying vec4 vTone; // centroid：多重取樣的邊緣，像素中心會落在三角形外面，不加就會外插出離譜的比例
        uniform sampler2D tSandD, tSandN, tRockD, tTurfD, tTurfN, tWind; uniform float uLawn;
        float gOpen, gSun, gDeep, gRough, gShine, gFoam, gFresh, gNear = 1.; vec3 N, gGlow;
        ${e.common}
        /** 一粒一粒的沙：負的是深色的礦物、正的是貝殼屑。一格一粒；遠到不滿一個像素就淡掉，不然會閃 */
        float gritAt(vec2 p, float cell, float foot){
          vec2 c = p/cell, id = floor(c), f_ = c - id; id = mod(id, 512.);
          vec3 h = fract(id.xyx*vec3(.1031, .1030, .0973)); h += dot(h, h.yxz + 33.33); h = fract((h.xxy + h.yzz)*h.zyx);
          float k = h.z*2. - 1.;
          return k*abs(k)*(1. - smoothstep(.16, .44, length(f_ - .28 - h.xy*.44)))*(1. - smoothstep(.34, .95, foot/cell));
        }
        /** 藤壺：一格頂多一顆。六片殼板圍成的小火山，大小差很多，中間一個菱形的黑洞；朝太陽的一面亮、背太陽的一面暗，旁邊的石頭上有它的影子。sun 是太陽在這個平面上的方向。回傳 (蓋住幾成, 明暗, 影子) */
        vec3 shellAt(vec2 p, float cell, float foot, float many, vec2 sun){
          // 每一排往旁邊錯開的都不一樣，擠在一起的時候才看不出格子；越靠近格子邊的越小，不會被切掉一半
          vec2 c = p/cell; c.x += fract(sin(mod(floor(c.y), 512.)*12.9898)*43758.5453)*7.; vec2 id = floor(c), d = c - id - .5; id = mod(id, 512.);
          vec3 h = fract(id.xyx*vec3(.1031, .1030, .0973)); h += dot(h, h.yxz + 33.33); h = fract((h.xxy + h.yzz)*h.zyx);
          if(h.x > many) return vec3(0.);
          vec2 off = (fract(h.yz*7.13) - .5)*vec2(.42, .52); d -= off;
          float size = min(.14 + .27*h.z*h.z, .47 - max(abs(off.x), abs(off.y))), e = foot/cell, turn = h.y*6.2832, lit = dot(d, sun)/size, fade = 1. - smoothstep(.22, .55, e);
          float shadow = 1. - smoothstep(size*.75, size*1.25 + e, length(d + sun*size*.42));
          d = vec2(d.x*cos(turn) + d.y*sin(turn), d.y*cos(turn) - d.x*sin(turn))*vec2(1., 1.06 + .3*h.x);
          // rib：殼板上細細的直紋；seam：板子跟板子中間的縫；side：從開口的邊到底，斜斜的那一圈
          float r = length(d), way = atan(d.y, d.x), rib = sin(way*13. + h.z*50.), seam = abs(sin(way*3. + h.x*60.)), side = smoothstep(.2, .5, r/size);
          float edge = size*(1. + .04*sin(way*4. + h.x*60.) + .035*rib), gap = (abs(d.x) + abs(d.y)*1.75)/size;
          return vec3((1. - smoothstep(edge - .02, edge + .02 + e, r))*fade, (.50 + .42*h.y)*(1. + .95*lit*side)*(1. + .1*rib*side)*mix(.74, 1., smoothstep(0., .22 + e/size, seam))*mix(.26, 1., smoothstep(.30, .42 + e/size, gap))*mix(.66, 1., smoothstep(edge, edge*.8, r)), shadow*fade);
        }
        /** 高潮線上的碎屑，一格頂多一根。大多是乾掉的草梗與細枝：直的，中間折一下，兩頭是斷的；curl 那幾成是捲起來的海草，扁扁的一條，寬的窄的輪流轉過來。回傳 (蓋住幾成, 這一根的亂數, 貼著沙的影子, 這一點有多朝著太陽)；遠到看不出一根一根就換成平均 */
        vec4 litterAt(vec2 p, float cell, float foot, float many, float curl){
          vec2 c = p/cell, id = floor(c), d = c - id - .5; id = mod(id, 512.);
          vec3 h = fract(id.xyx*vec3(.1031, .1030, .0973)); h += dot(h, h.yxz + 33.33); h = fract((h.xxy + h.yzz)*h.zyx);
          float e = foot/cell, a = h.y*6.2832, reach = .13 + .27*h.z, w = fract(h.z*7.1), k1 = fract(h.z*13.7) - .5, k2 = fract(h.x*31.3) - .5; d -= (h.zx - .5)*.2;
          vec2 u = vec2(cos(a), sin(a)); float side = uSunDir.z*u.x - uSunDir.x*u.y; d = vec2(dot(d, u), d.y*u.x - d.x*u.y);
          float t = d.x/reach, t2 = t*t, wide;
          if(fract(h.x*57.7) < curl){ d.y += reach*((t2 - .35)*k1*1.5 + t*(t2 - .7)*k2*1.6); wide = (.012 + .03*w*w)*(.35 + .65*abs(sin(t*5. + a*5.))); }
          else { d.y += reach*((t2 - .35)*k1*.2 + max(t - k1, 0.)*k2*.9); wide = (.0055 + .013*w*w)*(1. - .25*t); }
          // 有一頭翹起來，那一頭的影子離得遠一點
          float soft = .004 + e, on = step(h.x, many)*step(t2, 1.), far_ = smoothstep(.1, .35, e);
          return vec4(mix(on*(1. - smoothstep(wide - soft*.5, wide + soft*.5, abs(d.y)))*min(1., 2.*wide/soft), many*.02, far_), fract(h.y*17.3),
            mix(on*(1. - smoothstep(wide*.6, wide + .02 + e, abs(d.y + side*(.008 + .03*w*(.5 + .5*t))))), many*.04, far_), clamp(d.y/wide, -1., 1.)*side*(1. - far_));
        }
        /** 碎屑裡的一小片：碎貝殼、木屑，有稜有角的。回傳 (蓋住幾成, 這一片的亂數) */
        vec2 crumbAt(vec2 p, float cell, float foot, float many){
          vec2 c = p/cell, id = floor(c), d = c - id - .5; id = mod(id, 512.);
          vec3 h = fract(id.xyx*vec3(.1031, .1030, .0973)); h += dot(h, h.yxz + 33.33); h = fract((h.xxy + h.yzz)*h.zyx);
          float e = foot/cell, a = h.y*6.2832, size = .07 + .17*fract(h.z*7.1), far_ = smoothstep(.2, .6, e); d -= (h.zx - .5)*.45;
          vec2 u = vec2(cos(a), sin(a)); d = vec2(dot(d, u), d.y*u.x - d.x*u.y);
          return vec2(mix(step(h.x, many)*(1. - smoothstep(size - e*.5, size + e*.5 + .03, max(max(abs(d.x), abs(d.y)/(.35 + .65*fract(h.x*31.3))), (d.x + d.y)*.9))), many*.05, far_), fract(h.y*17.3));
        }
        /** 碎屑一種兩色，cut 是兩色各佔幾成；朝太陽的那一邊亮、另一邊暗，旁邊的沙上有它的影子 */
        vec3 strew(vec3 on, vec4 l, vec3 one, vec3 two, float cut, float dark){
          return mix(on*(1. - l.z*dark), mix(two, one, step(cut, l.y))*(.75 + .5*fract(l.y*9.7))*(1. + .75*l.w), l.x);
        }
        /** 貼圖除以自己的平均，只留明暗的起伏 */
        vec3 grainOf(sampler2D t, vec2 q, vec2 a, vec2 b){ return clamp(textureGrad(t, q, a, b).rgb/max(textureLod(t, vec2(.5), 10.).rgb, vec3(.004)), .3, 2.4); }
        // 沙、石頭、草只算看得到的那幾種。分支裡面的貼圖要自己帶斜率，不然交界的像素會挑錯清晰度
        #define ON_P(t, k) textureGrad(t, p*(k), wx.xz*(k), wy.xz*(k))
        #define ON_R(t, k, o) textureGrad(t, ruv*(k) + (o), rx*(k), ry*(k))`).replace(`#include <shadowmap_pars_fragment>`,tl(e)).replace(`#include <map_fragment>`,``).replace(`#include <color_fragment>`,`
        vec3 face = normalize(vFace)${n?`*(gl_FrontFacing ? 1. : -1.)`:``}; N = face; gGlow = vec3(0.); gOpen = vTone.a${n?`*(gl_FrontFacing ? 1. : .3)`:``}; gDeep = 0.; gShine = 0.; gFoam = 0.; gFresh = 0.;
        vec2 p = W.xz; vec3 eye = cameraPosition - W; float dist = length(eye);
        vec4 m1 = texture2D(tMix, p*.029), m2 = texture2D(tMix, p*.137 + .31), m3 = texture2D(tMix, p*.61);
        float s = offshoreAt(p), q = -s;
        Sea e = Sea(0., vec2(0.), 0., 0., 0., 0., 99., 0.); Swash w = STILL;
        bool beach = p.y > -52. && p.y < 48.;
        if(W.y < 1.7 && s > -2.5){ e = seaAt(s, p.y); e.h -= 1.5*reefAt(p); }
        float ground = ${n?`max(groundAt(p), W.y)`:`groundAt(p)`};
        if(beach && q > -2.9 && q < 7.2) w = washAt(q, p.y, ground);
        vec2 dEdge = vec2(dFdx(w.edge), dFdy(w.edge));
        float top = max(e.h, ground + w.thick);
        gDeep = top - ground;
        // 水線以上那一層薄水由沙灘自己畫，水線以下是海面的網格（sea.ts）。這裡剛好是網格透明掉的那一份，中間才不會露出一條乾沙。
        // 網格浮在沙子上面一點，斜斜看過去會錯開，所以要拿視線穿過網格的那一點來算。浪的前面是一道坡，水面往岸上降，視線會早一點碰到
        vec2 rise = e.h > ground + w.thick ? e.slope : -face.xz/face.y, past = eye.xz*max(gDeep, w.thick + .006 + dist*.0009)/max(eye.y - dot(rise, eye.xz), .2); past /= max(length(past)/1.2, 1.);
        // 翻滾的浪頭高高低低，網格會比算出來的薄，多留一點給沙灘畫；兩邊疊到只是泡沫濃一點，露出乾沙就穿幫了
        float hem = hemAt(p + past), film = beach && q > -2.9 ? 1. - (1. - smoothstep(0., 1.1, q + past.x))*smoothstep(hem, hem + .016, gDeep + dot(rise + face.xz/face.y, past) - e.roll*.07 - e.lip*.04 - .002) : 0.;
        float pond = poolDeep(W); gDeep = max(gDeep, pond);
        if(pond > 0.) p += (texture2D(tRip, W.xz*.9 - uClock*vec2(.05, .02)).rg - .5)*pond*.05;
        if(gDeep > 0.) p += e.slope*min(gDeep, 1.2)*.35;
        // 隔著一層會動的水看下去，沙子跟著晃
        if(w.thick > .001) p += (texture2D(tRip, W.xz*1.1 - uClock*vec2(.16, .05)).rg - .5)*min(w.thick, .04)*1.3;
        // foot：一個像素在地上有多大
        float steep = 1. - face.y, close = 1. - smoothstep(1.6, 6.5, dist), foot = dist*uPixel/sqrt(max(eye.y/dist, .1));
        vec3 wx = dFdx(W), wy = dFdy(W), real_ = cross(wx, wy), a3 = abs(face);
        real_ = dot(real_, real_) > 0. ? normalize(real_) : face;
        // 手機的格子粗，崖邊的三角形其實很陡、法線卻抹得很平；照法線從上面貼下去會拉成一條一條的，所以差太多的時候照三角形真正的方向。崖角兩面朝的方向差很多，也一樣
        if(dist < 90.) a3 = mix(a3, abs(real_), max(smoothstep(.12, .28, abs(a3.y - abs(real_.y))), smoothstep(.26, .46, distance(a3, abs(real_)))));
        vec2 ruv, rx, ry;
        if(a3.y > .62){ ruv = p; rx = wx.xz; ry = wy.xz; }
        else if(a3.x > a3.z){ ruv = vec2(W.z, -W.y); rx = vec2(wx.z, -wx.y); ry = vec2(wy.z, -wy.y); }
        else { ruv = vec2(W.x, -W.y); rx = vec2(wx.x, -wx.y); ry = vec2(wy.x, -wy.y); }
        vec2 bump = vec2(0.); gRough = .9;
        bool sunk = gDeep > 3.4;
        // ---------- 礁岩：高的石頭先露出來，沙填在縫裡 ----------
        float kr = 0., wetRock = 0., pan = 0.; vec3 rock = vec3(0.), rn = vec3(.5, .5, .9);
        if(!sunk && (vTone.x > .004 || pond > 0.)){
          rock = ON_R(tRockD, .37, 0.).rgb;
          // 大塊的深淺只拿明暗來乘。乘顏色的話黃的更黃、黑的更黑，看起來像迷彩
          float lum = dot(rock, vec3(7.7)), big = dot(ON_R(tRockD, .083, .4).rgb, vec3(7.7)), coarse = clamp(lum*big, .35, 2.2);
          rock = mix(vec3(lum*.0433), rock, .55)*mix(.66, 1.3, smoothstep(.5, 1.5, big))*mix(.84, 1.15, smoothstep(.55, 1.5, lum))*vec3(1.14, 1.11, 1.06);
          float lean_ = 1. - abs(real_.y);
          // 起伏與深淺用真的岩面掃描；平台上連顏色都由它來，崖壁只借一半
          bool reef_ = beach && p.y > 18.; float h0 = .5, seep = 0.;
          vec3 bite = crustAt(ruv, rx, ry, m2.b*.6 + m3.b*.4, dist); h0 = clamp(bite.z*.5, 0., 1.);
          rn.xy += vec2(-bite.x, bite.y)*(reef_ ? .5 : .32);
          {
            float rust = smoothstep(.52, .70, ON_R(tMix, .31, .7).b*.6 + m3.b*.4), close_ = 1. - smoothstep(2., 6., dist);
            vec3 crust = crustOf(bite.z, reef_ ? rust : 0., m2.b)*mix(.75, 1.2, smoothstep(.5, 1.5, big));
            if(close_ > 0.) crust *= mix(1., clamp(dot(ON_R(tRockD, 1.93, 0.).rgb, vec3(7.7)), .3, 2.4), .25*close_);
            // 照不到太陽的崖壁看不出起伏，只剩照片上的斑點，近看像一片雜訊。那裡改成以掃描來的裂縫與凹洞為主
            float dull = reef_ ? 0. : smoothstep(.22, -.05, dot(face, uSunDir))*(1. - smoothstep(16., 45., dist));
            rock = mix(rock, vec3(.058, .050, .039)*mix(.72, 1.25, smoothstep(.5, 1.5, big)), dull*.72);
            rock = reef_ ? crust : rock*mix(vec3(1.), crust/vec3(.050, .045, .040), mix(.6, .85, dull));
          }
          // 越靠近水越黑
          float black = beach && p.y > 18. ? 1. : smoothstep(3.4, .6, W.y + (m2.b - .5)*.5), bank = smoothstep(49.8, 51.4, p.y)*smoothstep(.5, 1.7, W.y + (m2.b - .5)*1.6);
          rock *= mix(1.35, .92, black);
          // 高的地方曬乾了，留下一點鹽與藤壺
          float salt = smoothstep(.55, .8, m2.b + (m3.a - .5)*.35)*smoothstep(.6, .95, W.y)*(1. - smoothstep(1.6, 2.6, W.y));
          rock = mix(rock, vec3(.20, .185, .16)*(.6 + .8*m3.a), salt*.35);
          // 濕的地方黏著一粒粒藤壺
          if(reef_ && dist < 17.){
            // 藤壺擠成一叢一叢的，中間稀疏；離遠了只剩一片淡淡的灰白
            float clump = ON_R(tMix, 1.7, .4).b, colony = smoothstep(.50, .66, clump*.55 + m3.b*.45)*(1. - smoothstep(1., 1.25, W.y))*(1. - smoothstep(.3, .5, max(steep, lean_)));
            if(colony > 0.){
              vec2 at_ = ruv + vec2(0., m3.b*.035); vec3 b0 = shellAt(at_, .0135, foot, colony*.75, uSunDir.xz), b1 = shellAt(at_.yx*mat2(.8, .6, -.6, .8) + 3.3, .0085, foot, colony*.7, uSunDir.zx*mat2(.8, .6, -.6, .8));
              rock = mix(rock, vec3(.17, .158, .128), colony*.16*smoothstep(.002, .0055, foot))*(1. - .6*b1.z)*(1. - .6*b0.z);
              rn.xy = mix(rn.xy, vec2(.5), .7*max(b0.x, b1.x));
              rock = mix(rock, vec3(.19, .175, .142)*b1.y, b1.x*.8); rock = mix(rock, vec3(.23, .215, .175)*b0.y, b0.x*.9);
            }
            // 蹲下來看，補一層細顆粒
            float fine_ = 1. - smoothstep(1., 2.6, dist);
            if(fine_ > 0.) rock *= 1. + clamp(gritAt(ruv, .0032, foot)*.45 + gritAt(ruv.yx + 1.7, .0066, foot)*.35, -.45, .6)*fine_;
          }
          // 退潮留在凹處的一層水，平平的，映著天。旁邊一圈是濕的
          if(beach && p.y > 22. && W.y > .42 && W.y < 1.4 && pond <= 0. && dist < 60.){
            float hollow = (groundAt(p + vec2(.95, 0.)) + groundAt(p - vec2(.95, 0.)) + groundAt(p + vec2(0., .95)) + groundAt(p - vec2(0., .95)))*.25 - W.y;
            float level = hollow*6. + (m3.b - .5)*.55 + (m2.b - .5)*.5 - (h0 - .5)*.10;
            seep = smoothstep(.02, .28, level); pan = smoothstep(.27, .31, level)*(1. - smoothstep(.04, .09, steep));
          }
          // 裂縫：黑黑的細線，把平台切成一塊一塊
          if(steep < .3 && dist < 40.){ float v1 = ON_R(tMix, .105, .13).b, v2 = textureGrad(tMix, ruv.yx*.19 + .57, rx.yx*.19, ry.yx*.19).b, wide = .010 + dist*.0016;
            float crack = max(1. - smoothstep(0., wide, abs(v1 - .5)), .7*(1. - smoothstep(0., wide*.9, abs(v2 - .47))));
            rock *= 1. - .6*crack*smoothstep(.36, .58, m3.b)*(1. - smoothstep(.12, .3, steep))*(1. - smoothstep(20., 40., dist)); }
          // 高的崖壁：一層一層的岩層，再被直的裂縫切成一根一根。突出來的迎著光，縮進去的暗，平一點的地方長著草
          float up_ = smoothstep(1.8, 3.6, W.y)*smoothstep(.2, .45, steep)*(1. - bank);
          if(up_ > 0.){
            float band = texture2D(tMix, vec2(W.y*.31 + m2.b*.12, (W.x + W.z)*.028)).b, run_ = ruv.x + (m2.b - .5)*1.3 + W.y*.12;
            float c0 = texture2D(tMix, vec2(run_*.093, W.y*.021 + .3)).b, c1 = texture2D(tMix, vec2((run_ + .3)*.093, W.y*.021 + .3)).b, split = texture2D(tMix, vec2(run_*.24, W.y*.035 + .7)).b;
            rn.x += (c0 - c1)*up_*3.; rn.xy += vec2(-1., 1.)*pitsAt(ruv, rx, ry, .045, vec2(1., 0.), .15).xy*up_*.35;
            rock = mix(rock, rock*vec3(1.36, 1.27, 1.10)*mix(.66, 1.4, band)*mix(.45, 1.12, smoothstep(.24, .42, split))*mix(.70, 1.28, smoothstep(.25, .75, c0)), up_);
            rock = mix(rock, vec3(.075, .088, .034)*(.55 + .9*m3.a), up_*smoothstep(.56, .70, m2.b*.45 + band*.25 + c0*.3)*(1. - smoothstep(.45, .66, max(steep, lean_)))*.85);
          }
          // 公路下面的土坡是黃褐色的砂岩，一層一層的，濕的地方長著草與青苔，不像泡在海裡的礁石那麼黑
          if(bank > 0.){
            float lay = texture2D(tMix, vec2(W.y*.19 + m2.b*.14 + .2, W.x*.017)).b, split = texture2D(tMix, vec2(W.x*.31, W.y*.055 + .4)).b, live = smoothstep(.46, .62, m2.b*.5 + m3.b*.3 + m1.b*.2 + .1*(1. - steep));
            vec3 earth = mix(vec3(.125, .088, .052), vec3(.26, .205, .13), smoothstep(.30, .68, lay))*mix(.62, 1.22, coarse*.5)*mix(.55, 1., smoothstep(.30, .42, split));
            rock = mix(rock, mix(earth, vec3(.078, .105, .034)*(.55 + .9*m3.a), live*.85), bank);
          }
          float moss = smoothstep(.5, .16, abs(W.y - .3))*smoothstep(.45, .7, m2.b)*(1. - steep);
          rock = mix(rock, rock*vec3(.62, .84, .30)*1.5, moss*.8);
          float hr = dot(rock, vec3(2.4)) + (m2.b - .5)*.8;
          // 沙子堆不了那麼陡，陡的那幾面是石頭：照三角形真正的斜度，不照抹平過的法線，不然沙會順著崖腳爬上去。長草的陡坡是土，不是石頭
          // 只有崖腳才看，也就是三個角裡至少有一個是石頭；沙丘被風削過的那一面也有五十幾度，照樣是沙，不然會單獨冒出幾塊三角形的黑石頭
          kr = smoothstep(.42, .60, vTone.x + (hr - .5)*.34*smoothstep(0., .2, vTone.x) + max(max(smoothstep(.27, .44, steep), smoothstep(.20, .30, lean_)*max(smoothstep(.13, .25, steep), smoothstep(.02, .14, vTone.x))), smoothstep(.34, .50, lean_))*.9*(1. - smoothstep(.3, .6, vTone.y))*smoothstep(.0, .02, vTone.x));
          // 海蝕洞裡低的、平的地方積著浪帶進來的濕沙，礁岩一塊一塊露出來
          if(p.y < -51. && p.x < 9.) kr *= mix(1., smoothstep(.40, .56, m2.b*.62 + m3.b*.38 + steep*1.4), 1. - smoothstep(.2, .7, gOpen));
          wetRock = max(smoothstep(1.0, .42, W.y + (m3.b - .5)*.35), seep);
          rock *= mix(1., .62, wetRock)*mix(1., .7, pan);
          // 水窪邊上一圈，水剛退下去，石頭還是濕的，比外面深也比較平滑
          if(reef_ && pond <= 0. && W.y < 1.1){ float ring = 1. - smoothstep(1.02, 1.22, poolNear(W.xz).r + (m3.b - .5)*.22); rock *= mix(vec3(1.), vec3(.50, .47, .43), ring); wetRock = max(wetRock, ring*.35); rn.xy = mix(rn.xy, vec2(.5), ring*.3); }
          // 洞裡照不到太陽，石頭再乘這麼黑就只剩一片黑。東邊洞口那一段是乾的，跟兩旁的洞壁一樣偏褐，不是泡過海水的黑石頭
          if(p.y < -48.){
            vec2 out_ = p - vec2(6.6, -54.7); float run = dot(out_, vec2(.846, .534)), lane = smoothstep(4.6, 3.2, abs(dot(out_, vec2(.534, -.846))))*smoothstep(7., 3.5, run)*smoothstep(-9., -6., run)*smoothstep(5., 3.5, W.y);
            rock *= ${n?`!gl_FrontFacing ? vec3(.7) : `:``}max(p.y < -51. && p.x < 9. ? mix(2.2, 1., smoothstep(.2, .7, gOpen)) : 1., 1. + .8*lane)*mix(vec3(1.), vec3(1.12, 1., .86), lane); wetRock *= 1. - .8*lane;
          }
          if(pond > 0.){
            // 水窪底：粗沙、碎貝殼、幾顆小石子。泡在水裡的岩壁比旁邊曬乾的深，上面有暗紅色的石灰藻與褐綠色的藻。顏色都很淡，太花會像浮著一層油
            float bed = smoothstep(.07, .24, pond), algae = .6*(1. - .8*smoothstep(4., 14., dist));
            vec3 grit = texture2D(tSandD, W.xz*1.6).rgb; grit = mix(vec3(dot(grit, vec3(.3, .6, .1))), grit, .7)*vec3(.44, .41, .35)*mix(.5, 1.2, m3.a);
            grit *= 1. + clamp(gritAt(W.xz, .034, foot)*1.2 + gritAt(W.zx, .012, foot)*.7, -.65, .8);
            rock = mix(rock*vec3(.82, .79, .66), grit, bed*smoothstep(.34, .6, texture2D(tMix, W.xz*.8).b + bed*.2));
            rock = mix(rock, vec3(.115, .072, .066)*mix(.7, 1.3, m3.a), smoothstep(.58, .72, texture2D(tMix, W.xz*1.1 + .4).b)*algae);
            rock = mix(rock, vec3(.052, .056, .028)*mix(.6, 1.4, m3.a), smoothstep(.55, .74, texture2D(tMix, W.xz*.9 + .7).b)*algae);
            // 沒有浪的水窪，石頭上蓋著一層細細的泥與藻，裂縫與稜角都糊掉。不蓋的話，水底像一張揉過的錫箔紙
            rock = mix(rock, vec3(.058, .051, .034)*mix(.72, 1.22, m3.b), .55*smoothstep(.01, .10, pond));
          }
        }
        // ---------- 草坡。沙丘上的草是一叢一叢從沙裡長出來的，底下還是沙，不是草皮 ----------
        float dune = smoothstep(29., 24., p.y)*smoothstep(-47., -43., p.y), kg = 0., under_ = 0.; vec3 turf = vec3(0.), tn = vec3(.5, .5, .9);
        if(!sunk && vTone.y > .02 && kr < .995){
          float wood = smoothstep(1.5, 5., p.x - 30.2 - .9*sin(p.y*.11 + .8))*smoothstep(-44., -36., p.y)*smoothstep(66., 58., p.y);
          float grow = (vTone.y + (m2.b - .5)*.7 + (m3.b - .5)*.45)*mix(1., wood, dune); kg = smoothstep(.38, .62, grow)*(1. - vTone.z*.95);
          // 沙子留不在陡坡上，草沒蓋到的地方就是石頭
          kr = max(kr, smoothstep(.40, .56, steep)*(1. - kg));
          if(kg > .004 || (grow > .06 && dist < 16.)){
            // 兩種方向輪流鋪，兩公尺一張的花紋才不會排成一格一格；離遠了換成大塊大塊的深淺
            const mat2 other = mat2(.6, .8, -.8, .6); float blend = smoothstep(.40, .60, m2.b); tn = vec3(0.);
            if(blend < 1.){ turf += ON_R(tTurfD, .5, 0.).rgb*(1. - blend); tn += ON_R(tTurfN, .5, 0.).xyz*(1. - blend); }
            if(blend > 0.){ vec2 q2 = other*ruv*.46 + .37, a = other*rx*.46, b = other*ry*.46; turf += textureGrad(tTurfD, q2, a, b).rgb*blend; tn += textureGrad(tTurfN, q2, a, b).xyz*blend; }
            // 走近看，草皮的邊是一根一根的草葉，縫裡露出沙；離遠了貼圖糊成一片，自然就是柔和的邊
            float blade_ = dot(turf, vec3(3.6, 4.4, 1.)), near_ = 1. - smoothstep(7., 16., dist); kg = mix(kg, smoothstep(.42, .58, grow + (blade_/(1.05 + blade_) - .5)*1.1)*(1. - vTone.z*.95), near_);
            // 先露出沙的是草葉中間最暗的縫，所以每個沙洞外面都圍著一圈最暗的草色，像描了邊。草稀的地方光照得進去，縫沒有那麼暗；洞裡的沙反過來，被旁邊的草遮著，比外面暗
            under_ = near_*smoothstep(.08, .5, grow); turf *= 1. + near_*(1. - smoothstep(.5, 1., grow))*clamp(1.05/max(blade_, .25) - 1., 0., 1.8)*.85;
            float afar = smoothstep(9., 36., dist), dry_ = texture2D(tMix, p*.019 + .4).b*.6 + texture2D(tMix, vec2(p.y, -p.x)*.053).b*.4;
            // 一叢一叢的深淺，還有整片曬黃的，不然遠看像割過的草皮
            float tuft_ = texture2D(tMix, p*.21 + .6).a*.6 + m2.a*.4;
            turf = mix(turf, mix(vec3(.104, .122, .040), vec3(.160, .148, .060), smoothstep(.42, .66, m1.b*.55 + m2.b*.45))*mix(.66, 1.30, smoothstep(.34, .66, tuft_)), afar*.85); tn = mix(tn, vec3(.5, .5, .9), afar*.6);
            // 東一片西一片曬乾了的
            turf = mix(turf, turf*vec3(1.34, 1.06, 1.06), smoothstep(.48, .70, dry_)*.8)*(.72 + .5*m1.b);
            // 太陡的地方草抓不住，東一塊西一塊露出土
            float slip = smoothstep(.36, .62, steep + (m3.b - .5)*.5);
            if(slip > 0.){ vec3 soil = ON_R(tRockD, .41, 0.).rgb*vec3(3.5, 2.75, 1.9); turf = mix(turf, mix(soil, soil*vec3(.75, .95, .5), smoothstep(.45, .7, m3.b)), slip*.8); tn = mix(tn, vec3(.5, .5, .9), slip*.7); }
            // 身邊那一圈立著短草，草底下照得到的光少一點
            float lush = (1. - smoothstep(uLawn - 2.2, uLawn, length(eye.xz)))*smoothstep(.45, .6, vTone.y)*(1. - smoothstep(.12, .24, vTone.z))*(1. - smoothstep(.32, .42, steep))*smoothstep(-.6, .4, ${id});
            turf *= 1. - .24*lush;
            // 防風林底下積著一層褐色的針葉，照不到太陽的草又稀又暗
            if(wood > 0.) turf = mix(turf*mix(vec3(1.), vec3(.66, .50, .52), wood), mix(vec3(.150, .098, .056), vec3(.062, .045, .03), m3.a)*(.65 + .7*ON_P(tMix, .9).b), wood*smoothstep(.25, .5, m2.b + .2));
          }
        }
        // ---------- 沙 ----------
        float dirt = vTone.z*(1. - kr)*smoothstep(.2, .7, vTone.y + .25)*(p.y > 26. || p.y < -44. ? 1. : 0.);
        vec3 sand = vec3(0.);
        if(sunk) sand = mix(textureLod(tSandD, vec2(.5), 10.).rgb*vec3(.72, .64, .55), textureLod(tRockD, vec2(.5), 10.).rgb, smoothstep(.3, .7, vTone.x));
        else if(kr < .995 && kg*(1. - dirt) < .995){
          const mat2 tilt = mat2(.8, .6, -.6, .8), tilt2 = mat2(.6, .8, -.8, .6);
          float blend = smoothstep(.35, .65, m2.b); vec3 sn = vec3(0.);
          if(blend < 1.){ sand += ON_P(tSandD, .47).rgb*(1. - blend); sn += ON_P(tSandN, .47).xyz*(1. - blend); }
          if(blend > 0.){ vec2 q2 = tilt*p*.31, a = tilt*wx.xz*.31, b = tilt*wy.xz*.31; sand += textureGrad(tSandD, q2, a, b).rgb*blend; sn += textureGrad(tSandN, q2, a, b).xyz*blend; }
          bump = (sn.xy*2. - 1.)*.8;
          if(close > 0.){
            vec2 q2 = tilt2*p*2.3, a = tilt2*wx.xz*2.3, b = tilt2*wy.xz*2.3;
            // 蹲下來看，沙的顏色很均勻，看得到的是一粒一粒
            sand = mix(sand, textureLod(tSandD, vec2(.5), 10.).rgb, close*.42);
            sand *= mix(vec3(1.), pow(grainOf(tSandD, q2, a, b), vec3(1.5)), close*.8); bump += (textureGrad(tSandN, q2, a, b).xy*2. - 1.)*close*.7;
            sand *= 1. + clamp(gritAt(p, .0017, foot)*.65 + gritAt(tilt*p, .0028, foot)*.5 + gritAt(tilt2*p, .0052, foot)*.26, -.55, .7)*close;
          }
          float dry = smoothstep(3.4, 5.6, q + (m2.b - .5)*2.4 + (m3.b - .5)*.5);
          if(!beach) dry = smoothstep(.75, 1.35, W.y + (m2.b - .5)*.5);
          // 風紋：只有乾的、平的沙面上有，被踩過的小路上沒有。紋路跟風垂直，海風往東吹，就是南北向
          float combed = dry*smoothstep(.30, .52, m1.b + (m2.b - .5)*.45)*(1. - vTone.z)*(1. - smoothstep(.035, .10, steep))*(beach ? 1. : 0.);
          if(combed > 0.){
            vec2 wind = (textureGrad(tWind, (p.yx + vec2(m2.b, m1.b)*1.1)*.40, wx.zx*.40, wy.zx*.40).yx*2. - 1.)*-1.9;
            // 真的風紋大約三十度。太陽一低，照得到與照不到的兩面差太多，會變成斑馬紋，那時候淺一點；深淺一片一片不一樣
            bump += wind*combed*mix(.24, .62, smoothstep(.12, .5, uSunDir.y))*(.55 + .75*m3.b);
            // 溝裡積著比較深的細砂
            sand *= mix(1., 1.06 - .24*clamp(1. - length(wind)*1.5, 0., 1.)*m2.b, combed);
          }
          // 風貼著地把乾沙吹成一縷一縷的，一陣一陣地往陸地跑
          float open_ = dry*smoothstep(5.5, 10., q)*smoothstep(4., 11., dist)*(1. - smoothstep(60., 110., dist));
          if(open_ > 0.){
            float gust = smoothstep(.45, .8, textureLod(tMix, p*.021 - vec2(uClock*.045, 0.), 0.).b);
            float wisp = smoothstep(.52, .86, textureGrad(tMix, vec2(p.x*.055 - uClock*.42, p.y*.34 + .25*sin(p.x*.22 - uClock*.7)), wx.xz*vec2(.055, .34), wy.xz*vec2(.055, .34)).b);
            float blown = wisp*gust*open_;
            sand = mix(sand, sand*1.16 + .012, blown*.75); bump *= 1. - blown*.5;
          }
          sand = mix(vec3(dot(sand, vec3(.3, .6, .1))), sand, .82)*vec3(1.74, 1.60, 1.48);
          // 踩出來的小路：沙比較鬆、比較亮
          sand *= (.86 + .3*m1.b)*(1. + .1*vTone.z);
          // 岬角上面不是沙灘，是曬乾的褐土；踩出來的小路淺一點
          if(p.y < -50.) sand *= mix(vec3(1.), mix(vec3(.50, .47, .40), vec3(.82, .78, .72), vTone.z), smoothstep(2.4, 4.4, W.y));
          // 濕的沙：顏色變深、變飽和
          float recent = exp(-w.since/15.), damp = max(1. - dry, recent*.95);
          sand = mix(sand, pow(sand, vec3(1.1, 1.08, 1.04))*vec3(.46, .465, .47), damp);
          gRough = mix(mix(.78, .96, dry), .52, damp);
          // 太陽一低，一點點起伏就拉出長長的影子，會看起來像揉過的黏土
          bump *= mix(1., .45, damp)*mix(.5, 1., smoothstep(.12, .5, uSunDir.y));
          // 水深的地方由海面的網格畫，這裡慢慢淡掉，不然水底會多一條直線
          gShine = max(exp(-w.since/3.1)*smoothstep(-.4, .1, q + 1.), w.thick > 0. ? smoothstep(-2.8, -1.4, q) : 0.)*smoothstep(9., 0., w.since);
          // 高潮線：浪留下來的一條海草屑與碎貝殼，一堆一堆的，中間常常斷掉；再上去是前幾天的，淡一點
          float tide = q - 6.6 - sin(p.y*.27)*.5 - (m2.b - .5)*1.7;
          if(beach && tide > -1. && tide < 3.4){
            float older = tide - 2.1 - (m1.b - .5)*1.4, heap = (exp(-tide*tide*7.) + .4*exp(-older*older*4.))*smoothstep(.36, .64, m2.r*.5 + m3.b*.5);
            // 最密的地方是一團濕濕的碎末，再來是碎貝殼與木屑，最上面才是一根一根的
            float mat_ = smoothstep(.45, .95, heap + (m3.b - .5)*.5 + (m3.a - .5)*.7);
            sand *= (1. - .14*heap)*mix(vec3(1.), vec3(.62, .58, .54), mat_*.75);
            vec2 crumb = crumbAt(p*mat2(.6, .8, -.8, .6) + 3.1, .017, foot, heap*.75);
            sand = mix(sand, crumb.y > .82 ? vec3(.62, .56, .47) : crumb.y > .4 ? vec3(.11, .075, .042) : vec3(.26, .19, .115), crumb.x*.85);
            sand = strew(sand, litterAt(p*mat2(.8, .6, -.6, .8) + 7.3, .06, foot, heap*1.1, .1), vec3(.360, .285, .180), vec3(.085, .058, .032), .45, .32);
            sand = strew(sand, litterAt(p*mat2(.96, -.28, .28, .96) + 1.7, .115, foot, heap, .12), vec3(.300, .225, .130), vec3(.105, .070, .036), .5, .36);
            sand = strew(sand, litterAt(p, .2, foot, heap*.9, .5), vec3(.040, .030, .017), vec3(.115, .072, .034), .4, .4);
          }
          sand = mix(sand, sand*vec3(.74, .72, .60), dune*smoothstep(.3, .9, vTone.y)*smoothstep(.4, .65, m3.b)*.7);
        }
        // ---------- 混在一起 ----------
        vec3 albedo = mix(sand*(1. - .34*under_), turf, kg);
        bump = mix(bump, (tn.xy*2. - 1.)*.9, kg); gRough = mix(gRough, .95, kg);
        pan *= kr;
        albedo = mix(albedo, rock, kr); bump = mix(bump, (rn.xy*2. - 1.)*mix(.8, 1.3, smoothstep(.12, .5, uSunDir.y))*(1. - .62*smoothstep(0., .08, pond)), kr)*(1. - pan); gRough = mix(mix(gRough, mix(rn.z, .34, wetRock*.8), kr), .05, pan);
        gShine *= 1. - kr*.75;
        // 踩出來的土
        albedo = mix(albedo, sand*vec3(.74, .66, .56), dirt*.8);
        if(gDeep > .3) gRough = 1.;
        // 法線：把貼圖的凹凸放到地面的斜面上
        { vec3 T = normalize(vec3(face.y, -face.x, 0.)), B = normalize(cross(T, face));
          if(a3.y <= .62 && kr > .5){ T = a3.x > a3.z ? vec3(0., 0., 1.) : vec3(1., 0., 0.); B = vec3(0., -1., 0.); }
          bump *= 1. - gShine*.9;
          // 貼圖的上面是 −B 的方向
          N = normalize(face + T*bump.x - B*bump.y);
          // 積水的表面是平的，風吹得起一點點皺紋
          if(pan > 0.){ vec2 rp = texture2D(tRip, W.xz*1.3 + uClock*vec2(.05, .03)).rg - .5; N = normalize(mix(N, vec3(rp.x*.05, 1., rp.y*.05), pan)); } }
        gSun = sunlitAt(W, face);
        ${n?``:`
        // 擱淺的船：船底跟沙只差幾公分的那一圈，影子圖分不出來，會漏一條亮的，船看起來像浮著。照船身的形狀（boat.ts）自己算。
        // hull：船的座標，x 往翹起來的那一邊，y 往船頭；gap：離船碰到沙的地方多遠
        vec2 hull = vec2(dot(W.xz - vec2(${K.x}, ${K.z}), vec2(${Math.cos(K.yaw).toFixed(3)}, ${(-Math.sin(K.yaw)).toFixed(3)})), dot(W.xz - vec2(${K.x}, ${K.z}), vec2(${Math.sin(K.yaw).toFixed(3)}, ${Math.cos(K.yaw).toFixed(3)})));
        if(abs(hull.x) < 1.8 && abs(hull.y) < 3.3){
          float b1 = max(hull.y + 1.1, 0.), b2 = max(hull.y + .9, 0.), gap = hull.x - .52 + .075*b1*b1, near = .05 + .042*b2*b2;
          float under = smoothstep(-.13, -.08, gap)*(1. - smoothstep(1.5, 2., hull.y));
          gSun *= 1. - under*(1. - smoothstep(near, near*1.9 + .03, gap))*smoothstep(-.2, .3, -dot(uSunDir.xz, vec2(${Math.cos(K.yaw).toFixed(3)}, ${(-Math.sin(K.yaw)).toFixed(3)})));
          gOpen *= 1. - .6*under*exp(-max(gap, 0.)/.16);
          // 船裡面也積著沙，掉了木板的洞看得進去。四面都是船殼，天光只從上面進來；不暗下來的話，像是看穿到船的另一邊
          float in_ = min(hull.x + .96 - .10*b2*b2, -gap);
          gOpen *= mix(1., mix(.26, .58, smoothstep(.05, .6, in_)), smoothstep(0., .05, in_)*(1. - smoothstep(1.1, 1.5, hull.y)));
        }`}
        if(gDeep > .012) gSun *= mix(1., netAt(W, gDeep), pond > 0. ? .32 : 1.);
        float indoors = p.y < -51. && p.x < 9. ? 1. - smoothstep(.12, .62, gOpen) : 0.;
        if(indoors > 0.){ gGlow += (caveLight(W, N)*.6 + mouthLight(W, N)*1.25)*indoors; gRough = mix(gRough, .42, indoors*(1. - kr*.5)); }
        diffuseColor = vec4(albedo, 1.);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(gRough, .06, 1.);`).replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix*vec4(N, 0.)).xyz);`).replace(`#include <lights_fragment_begin>`,el).replace(`#include <lights_fragment_maps>`,nl).replace(`#include <opaque_fragment>`,`{
        vec3 view = eye/dist;
        // 泡在水裡的東西不會反光。水窪的水有一點濁，越深越看不清楚底
        if(gDeep > .012) outgoingLight = drown(outgoingLight - totalSpecular*smoothstep(0., .05, gDeep), gDeep, view);
        if(pond > 0.) outgoingLight = mix(uDay*gOpen*vec3(.030, .034, .024), outgoingLight, exp(-pond*1.1/max(view.y, .3)));
        if(film > 0. && (gShine > .004 || w.foam > .004)){
          gShine *= film;
          // 泡沫的花紋黏在水上，跟著水舌一起上來、一起退下去；有的地方濃，有的地方是清水
          // 退下去的時候被拖長，往海裡流
          float wet = step(.0002, w.thick), lit_ = gSun*gNear; gLee = gOpen;
          vec2 fp = vec2((q - w.slide)*mix(1., .7, max(-w.rush, 0.)), W.z) + w.seed*vec2(37., 19.);
          vec4 blot = texture2D(tMix, fp*vec2(.19, .13));
          float some = smoothstep(.28, .64, blot.b), back = smoothstep(0., .8, -w.rush), dense = min(w.foam*mix(mix(.84, .5, back), mix(1.06, 1.15, back), some), .97);
          // 前緣那一圈堆得最厚，有的地方寬、有的地方只剩一線
          float det = wx.x*wy.z - wx.z*wy.x; vec2 lean = abs(det) > 1e-10 ? vec2(wy.z*dEdge.x - wx.z*dEdge.y, wx.x*dEdge.y - wy.x*dEdge.x)/det : vec2(-1., 0.);
          lean /= max(length(lean), 1.);
          float broad = mix(.03, .095, smoothstep(.30, .70, texture2D(tMix, vec2(W.z*.83, w.seed*7. + .3)).b)), far_ = max(w.edge, 0.)/broad;
          // brim：最外面那一個像素蓋住幾成，邊緣才不會一格一格的
          float brim = clamp(w.edge/max(abs(dEdge.x) + abs(dEdge.y), 1e-5), 0., 1.);
          float rim = brim*w.rim*exp(-far_*sqrt(far_)), ridge_ = max(far_ - .5, 0.), core = w.rim*smoothstep(.05, .5, far_)*exp(-ridge_*ridge_*1.6);
          Froth fr = foamAt(fp, dense, rim, core, step(w.edge, 0.), dist, lit_, normalize(vec3(0., 1., 0.) - vec3(lean.x, 0., lean.y)*rim*.5));
          if(w.edge > 0.) fr.a *= mix(1., brim, smoothstep(.1, .4, w.rim));
          // 往上衝的水裡都是細泡泡，有一點混濁
          float milk = clamp(w.rush*1.5, 0., 1.)*(1. - exp(-w.thick*34.))*.24*film;
          // 前緣那一圈是鼓的：貼著沙的那一面暗，往上轉亮
          fr.c *= mix(1., mix(.7, 1.06, smoothstep(0., .32, far_)), min(rim*2.2, 1.));
          outgoingLight *= 1. - fr.under*.38*lit_*film;
          if(milk > .002) outgoingLight = mix(outgoingLight, foamLit(fp, .3, lit_, vec3(0., 1., 0.))*vec3(.80, .78, .70), milk);
          // 水面：前緣是一道圓邊，後面平平的，像鏡子一樣映著天空
          vec2 rp = texture2D(tRip, W.xz*.8 + uClock*.12).rg - .5;
          vec3 n = normalize(face + vec3(bump.x, 0., bump.y)*.10*(1. - .8*wet) + vec3(rp.x, 0., rp.y)*(.10 + .25*max(w.rush, 0.))*wet - vec3(lean.x, 0., lean.y)*w.tilt);
          float F = fresnelAt(max(dot(n, view), .02), .05)*gShine;
          vec3 up = mirrorAt(view, n, .0016)*gOpen + uSunC*min(glintAt(view, n, .004), 26.)*lit_*.8;
          outgoingLight = outgoingLight*(1. - F*.9) + up*F;
          float white = fr.a*film;
          outgoingLight = mix(outgoingLight, fr.c, white);
          outgoingLight += tearsAt(W.xz, w.fresh*film*mix(.3, 1., white));
        }
        // 洞裡的地面是濕的，映著洞口那一塊亮光
        if(indoors > 0.){ vec3 n = normalize(face + vec3(bump.x, 0., bump.y)*.22); outgoingLight += mouthMirror(W, view, n, .5)*fresnelAt(max(dot(n, view), .02), .16)*indoors*.8; }
        // 水舌前緣貼著地的一道影子，那道水才有厚度
        if(w.tall > .001 && w.edge < 0.) outgoingLight *= 1. - .5*film*smoothstep(.001, .01, w.tall)*exp(w.edge/(.004 + w.tall*.5));
        gl_FragColor = vec4(mix(airAt(outgoingLight, W), outgoingLight, denAt(W, gOpen)), 1.); }`)},i.customProgramCacheKey=()=>n?`beach-roof`:`beach-land`,i}var od={z:-71,y:-.5},$=(e,t,n)=>new V(e,t,n),sd=$(0,1,0),cd=(e,t)=>Math.max(e,t)+1.2*Math.log1p(Math.exp(-Math.abs(e-t)/1.2)),ld={start:[[`happy`,`你聞到了嗎？鹹鹹的。`],[`calm`,`那邊白白尖尖的，是燈塔。`],[`happy`,`好大一碗水喔。`],[`calm`,`風把我的鬍鬚都往後吹了。`]],stroll:[[`calm`,`沙子好細，掉進指縫裡癢癢的。`],[`happy`,`我想在這裡挖一個洞，再挖一個。`],[`calm`,`浪好像在數數，一、二、三。`],[`happy`,`太陽曬得背暖暖的。`],[`calm`,`你走慢一點，我在看。`],[`whisper`,`噓，聽，遠遠有船的聲音。`],[`happy`,`我的耳朵裡都是風。`],[`calm`,`這裡的味道跟家裡的木屑差好多。`]],night:[[`whisper`,`你看海，好像有一點點藍。`],[`whisper`,`燈塔在找誰嗎？`],[`calm`,`晚上的沙子涼涼的。`],[`whisper`,`星星掉到水裡了。`]],sea:[[`scared`,`水來了水來了，你抱緊我。`],[`happy`,`牠又退回去了，嘿嘿。`],[`happy`,`再靠近一點點，一點點就好。`],[`calm`,`泡泡破掉的聲音好好聽。`]],lighthouse:[[`proud`,`我如果站到那上面，一定看得到家。`],[`calm`,`它白白的，好像牛奶盒。`]],boat:[[`calm`,`那艘船有眼睛，它在看哪裡？`],[`calm`,`船睡著了，我們小聲一點。`]],rocks:[[`calm`,`石頭黑黑的，摸起來一定很粗。`],[`happy`,`水窪裡有東西在動。`]],pool:[[`whisper`,`有小魚。你看牠的影子。`],[`happy`,`那顆星星是活的耶。`]],pier:[[`calm`,`那些大石頭有四隻腳。`],[`calm`,`這條繩子比我粗好多。`]],cave:[[`whisper`,`裡面有聲音，是海在打呼。`],[`calm`,`牆壁上有光在游泳。`]],dune:[[`happy`,`草一直在跟我們揮手。`],[`calm`,`沙子自己在走路。`]],flower:[[`happy`,`紫色的小喇叭。`],[`calm`,`那個葉子長得像馬蹄。`]],gull:[[`scared`,`那隻鳥很大，我先躲進你手心。`],[`calm`,`海鳥飛得好慢，好像掛在天上。`]]};function ud(e,t){let n=I(e),r=Float32Array.from({length:t*t},()=>n.next()),i=e=>e*e*(3-2*e);return(e,n)=>{let[a,o]=[e*t,n*t],[s,c]=[Math.floor(a),Math.floor(o)],[l,u]=[i(a-s),i(o-c)],d=(e,n)=>r[((c+n)%t+t)%t*t+((s+e)%t+t)%t];return(d(0,0)*(1-l)+d(1,0)*l)*(1-u)+(d(0,1)*(1-l)+d(1,1)*l)*u}}function dd(e,t,n,r){let i=I(e),a=Array.from({length:t*t},()=>{let[e,t,a,o,s,c]=[i.range(.1,.9),i.range(.1,.9),i.range(n,r),i.range(.45,1),i.range(.7,1),i.range(0,3.14)];return{x:e,y:t,k:o,ax:Math.cos(c)/s/a,ay:Math.sin(c)/s/a,bx:-Math.sin(c)/a,by:Math.cos(c)/a}});return(e,n)=>{let[r,i]=[e*t,n*t],[o,s]=[Math.floor(r),Math.floor(i)],c=0;for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let l=a[((s+e)%t+t)%t*t+((o+n)%t+t)%t],[u,d]=[o+n+l.x-r,s+e+l.y-i],f=1-(u*l.ax+d*l.ay)**2-(u*l.bx+d*l.by)**2;f*l.k>c&&(c=f*l.k)}return c}}function ef(e,t,n){let r=new h(e,t,t,f);return r.wrapS=r.wrapT=k,r.magFilter=nt,r.minFilter=N,r.generateMipmaps=!0,r.anisotropy=n,r.needsUpdate=!0,r}function*tf(e,t){let n=t?512:256,[r,i,a,o]=[ud(3,5),ud(4,5),ud(5,13),ud(6,13)],[s,c,l]=[dd(41,6,.5,1),dd(42,13,.4,.95),dd(43,27,.3,.8)],[u,d,f,p,m,h]=[ud(11,4),ud(12,9),ud(13,19),ud(14,41),ud(15,83),ud(16,31)],g=new Float32Array(n*n),_=new Float32Array(n*n),v=new Float32Array(n*n);for(let e=0;e<n*n;e++){let[t,y]=[e%n,Math.floor(e/n)];!t&&y%16==0&&(yield);let[b,x]=[t/n,y/n],S=b+(r(b,x)-.5)*.12+(a(b,x)-.5)*.05,C=x+(i(b,x)-.5)*.12+(o(b,x)-.5)*.05,w=u(b,x)*.5+d(b,x)*.27+f(b,x)*.15+p(b,x)*.08;_[e]=w,v[e]=m(b,x)*.5+h(b,x)*.5,g[e]=(u(b,x)*.5+d(b,x)*.32+f(b,x)*.18)*.9-s(S,C)*.8-c(S,C)*.5-l(S,C)*.3}yield;let y=I(21),b=Array.from({length:15},()=>{let[e,t]=[Math.round(y.range(-6.4,6.4)),Math.round(y.range(-6.4,6.4))],n=Math.max(1,Math.hypot(e,t));return{kx:e,ky:t,ph:y.range(0,6.28),a:.62/n**1.25}}),x=new Float32Array(65536),S=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++)for(let n of b){let r=Math.cos((n.kx*t+n.ky*e)/256*6.2832+n.ph)*n.a;x[e*256+t]+=r*n.kx,S[e*256+t]+=r*n.ky}yield;let C=new Float32Array(n*n),w=n*2,T=(e,t)=>(e%t+t)%t;for(let e=0;e<w;e++)for(let t=0;t<w;t++){let[r,i]=[t/w*256,e/w*256],[a,o]=[Math.floor(r),Math.floor(i)],[s,c]=[r-a,i-o],[l,u,d,f]=[a,(a+1)%256,o*256,(o+1)%256*256],p=e=>(e[d+l]*(1-s)+e[d+u]*s)*(1-c)+(e[f+l]*(1-s)+e[f+u]*s)*c,m=T((t/w+p(x)*.0205)*n,n),h=T((e/w+p(S)*.0205)*n,n),[g,_]=[Math.floor(m),Math.floor(h)],[v,y]=[m-g,h-_],[b,E,D]=[(g+1)%n,_*n,(_+1)%n*n];C[E+g]+=(1-v)*(1-y),C[E+b]+=v*(1-y),C[D+g]+=(1-v)*y,C[D+b]+=v*y}yield;let E=function(e){let t=Array.from(e.keys()).sort((t,n)=>e[t]-e[n]),n=new Float32Array(e.length);for(let e=0;e<t.length;e++)n[t[e]]=e/t.length;return n}(g);yield;let D=new Uint8Array(n*n*4);for(let e=0;e<n*n;e++){let[t,r]=[e%n,Math.floor(e/n)],i=(C[e]*2+C[r*n+(t+1)%n]+C[(r+1)%n*n+t]+C[r*n+(t+n-1)%n]+C[(r+n-1)%n*n+t])/6/4;D[e*4]=E[e]*255,D[e*4+1]=z(i/5)*255,D[e*4+2]=z((_[e]-.5)*1.5+.5)*255,D[e*4+3]=z((v[e]-.5)*1.4+.5)*255}yield;let O=new Uint8Array(262144),k=Array.from({length:46},(e,t)=>{let n=3*1.055**t,r=y.range(-1.25,1.25);return{kx:Math.round(Math.cos(r)*n),ky:Math.round(Math.sin(r)*n),ph:y.range(0,6.28),a:y.range(.6,1.2)/n**1.12}}),A=Float32Array.from({length:256},(e,t)=>Math.cos(t/256*Math.PI*2)),j=function(){let e=[[13,.62,1],[24,.8,.66],[47,.96,.4]].map(([e,t,n],r)=>{let i=I(31+r);return{n:e,tall:n,dots:Array.from({length:e*e},()=>({x:i.range(.25,.75),y:i.range(.25,.75),r:i.chance(t)?i.range(.36,.72):0,id:i.next()}))}});return(t,n)=>{let[r,i,a]=[0,0,.5];for(let{n:o,tall:s,dots:c}of e){let[e,l]=[t*o,n*o],[u,d]=[Math.floor(e),Math.floor(l)];for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let f=c[(d+t+o)%o*o+(u+n+o)%o],p=1-((u+n+f.x-e)**2+(d+t+f.y-l)**2)/(f.r*f.r||1e-6);if(p<=0)continue;let m=Math.sqrt(p)*s*(.55+.45*f.r/.72);m>r&&([r,i,a]=[m,p,f.id])}}return[i,a]}}();for(let e=0;e<65536;e++){let[t,n]=[e%256,Math.floor(e/256)];!t&&n%16==0&&(yield);let[r,i]=[0,0];for(let e of k){let a=A[e.kx*t+e.ky*n+(e.ph/6.2832*256|0)&255]*e.a;r+=a*e.kx,i+=a*e.ky}let a=e*4;O[a]=z(r*.085+.5)*255,O[a+1]=z(i*.085+.5)*255;let[o,s]=j(t/256,n/256);O[a+2]=o*255,O[a+3]=s*255}return{mix:ef(D,n,e),rip:ef(O,256,e)}}var nf=[[[.2,.175,.085],[.36,.32,.17]],[[.12,.135,.052],[.215,.235,.095]],[[.27,.215,.12],[.46,.385,.24]],[[.095,.115,.047],[.17,.2,.09]]],rf=[[[.05,.072,.022],[.135,.175,.055]],[[.06,.08,.024],[.18,.195,.068]],[[.042,.062,.021],[.105,.145,.05]],[[.13,.115,.055],[.3,.255,.135]]],af=[[[.07,.094,.026],[.18,.21,.062]],[[.082,.104,.03],[.235,.24,.085]],[[.058,.082,.024],[.135,.175,.05]],[[.15,.128,.06],[.36,.31,.165]],[[.11,.108,.042],[.29,.265,.115]]],of=[76,84,62];function sf(e,t,n,r){let i=t>>1,a=new Uint8Array(i*i*4);for(let o=0;o<i;o++)for(let s=0;s<i;s++){let[c,l,u,d,f]=[0,0,0,0,0];for(let n=0;n<4;n++){let r=((o*2+(n>>1))*t+s*2+(n&1))*4,i=e[r+3];c+=e[r]*i,l+=e[r+1]*i,u+=e[r+2]*i,d+=i,f=Math.max(f,i)}let p=(o*i+s)*4;d<8?(a.set(n(s/i,o/i),p),a[p+3]=d/4):(a[p]=c/d,a[p+1]=l/d,a[p+2]=u/d,a[p+3]=d/4+(f-d/4)*r)}return a}function cf(e,t,n=()=>of,r=.3){let i=[{data:new Uint8Array(e.getImageData(0,0,t,t).data),width:t,height:t}];for(let e=t;e>1;e>>=1)i.push({data:sf(i[i.length-1].data,e,n,r),width:e>>1,height:e>>1});for(let e=0,r=i[0].data;e<r.length;e+=4)r[e+3]<8&&r.set(n(e/4%t/t,Math.floor(e/4/t)/t),e);let a=new h(i[0].data,t,t,f);return a.mipmaps=i,a.colorSpace=j,a.anisotropy=4,a.generateMipmaps=!1,a.minFilter=N,a.magFilter=nt,a.needsUpdate=!0,a}function lf(e){let t=document.createElement(`canvas`);return t.width=t.height=e,t.getContext(`2d`,{willReadFrequently:!0})}var uf=()=>{let e=new h(new Uint8Array([128,128,210,255]),1,1,f);return e.needsUpdate=!0,e},df={duneA:[0,0,.5,.5],duneB:[.5,0,1,.5],lawnA:[0,.5,.25,.75],lawnB:[.25,.5,.5,.75],turfA:[0,.75,.5,.875],turfB:[0,.875,.5,1],plumeA:[.5,.5,.75,.94],plumeB:[.75,.5,1,.94],solid:[.94,.94,1,1],shrubA:[0,0,1,.5],shrubB:[0,.5,1,1]},ep=[.97,.97],tp=(e,t=1,n=1)=>`rgba(${e.map(e=>Math.round(255*z(e*t)**(1/2.2))).join()},${n})`;function np(e,t){let n=e=>[t.x+t.out*e**1.55,t.y-t.tall*(e-t.droop*e**3)],[r,i]=[[],[]];for(let e=0;e<=11;e++){let a=e/11,[o,s]=[n(Math.max(0,a-.02)),n(Math.min(1,a+.02))],c=Math.hypot(s[0]-o[0],s[1]-o[1])||1,[l,u]=[-(s[1]-o[1])/c,(s[0]-o[0])/c],d=t.w*(a<.15?.7+a*2:(1-a)**.65*.95+.06),f=n(a);r.push([f[0]+l*d,f[1]+u*d]),i.push([f[0]-l*d,f[1]-u*d])}let a=n(.9),o=e.createLinearGradient(t.x,t.y,a[0],a[1]);t.fade?(o.addColorStop(0,tp(t.pair[0],t.lit*.5,0)),o.addColorStop(.3,tp(t.pair[0],t.lit*.8))):(o.addColorStop(0,tp(t.pair[0],t.lit*.22)),o.addColorStop(.28,tp(t.pair[0],t.lit*.72))),o.addColorStop(.6,tp(t.pair[0].map((e,n)=>(e+t.pair[1][n])/2),t.lit)),o.addColorStop(1,tp(t.pair[1],t.lit*1.08)),e.fillStyle=o,e.beginPath();for(let[t,n]of[...r,...i.reverse()].entries())e[t?`lineTo`:`moveTo`](n[0],n[1]);e.closePath(),e.fill()}function rp(e,t,[n,r,i,a],o){let[c,l]=[i-n,a-r],u=e=>[n+c*(.34+.05*e+.16*e**3),r+l*(1-.92*e+.03*e**5)];e.lineCap=`round`,e.strokeStyle=`rgb(142,130,84)`,e.lineWidth=l*.006,e.beginPath();for(let t=0;t<=14;t++)e[t?`lineTo`:`moveTo`](...u(t/14));e.stroke();let d=Array.from({length:46},(e,n)=>{let r=(n+t.range(-.4,.4))/46,i=n%2?1:-1;return{u:r,long:l*s(.42,.1,r**.85)*t.range(.7,1.08),a:i*s(.44,.12,r)*t.range(.25,1.25),fall:t.range(.16,.6)*o,lit:t.range(0,1),order:t.next()}}).sort((e,t)=>e.order-t.order);for(let n of d){let[r,i]=u(s(.5,.98,n.u)),a=e=>[r+Math.sin(n.a)*n.long*e+n.long*e*e*.24,i-Math.cos(n.a)*n.long*e*(1-.1*e)+n.fall*n.long*e**2.8];e.strokeStyle=`rgba(${[s(116,172,n.lit),s(98,154,n.lit),s(74,124,n.lit)].map(Math.round).join()},.9)`,e.lineWidth=l*.0021,e.beginPath();for(let t=0;t<=8;t++)e[t?`lineTo`:`moveTo`](...a(t/8));e.stroke();let c=Math.round(96*(n.long/(l*.3)));for(let r=0;r<c;r++){let i=.06+.94*((r+t.next())/c),[u,d]=[a(Math.max(0,i-.04)),a(Math.min(1,i+.04))],f=Math.atan2(d[1]-u[1],d[0]-u[0]),p=a(i),m=f+(r%2?1:-1)*t.range(.12,.62),h=l*t.range(.009,.021)*(.8+.3*o)*(1-.35*i),g=z(.2+.5*n.lit*(.55+.45*i)+t.range(-.16,.36));e.strokeStyle=`rgba(${[s(116,238,g),s(100,229,g),s(80,211,g)].map(Math.round).join()},${t.range(.5,.95).toFixed(2)})`,e.lineWidth=l*.0019,e.beginPath(),e.moveTo(p[0],p[1]),e.lineTo(p[0]+Math.cos(m)*h,p[1]+Math.sin(m)*h),e.stroke()}}}function ip(e,t,[n,r,i,a]){let[o,c]=[i-n,a-r],l=Array.from({length:30},(e,r)=>{let i=r/30,l=t.range(-1,1),u=(.9-.42*l*l)*s(1,.42,i)*t.range(.72,1.04);return{x:n+o*(.5+.35*l),y:a-c*Math.max(.12,u-.2),R:c*t.range(.17,.27),lit:s(.6,1,i)*t.range(.8,1.15),hue:t.next()}});for(let e=0;e<11;e++)l.push({x:n+o*(.12+.076*e),y:a-c*t.range(.08,.2),R:c*t.range(.16,.22),lit:t.range(.7,1),hue:t.next()});e.fillStyle=tp([.016,.021,.009]);for(let n of l){e.beginPath();for(let r=0;r<14;r++)e[r?`lineTo`:`moveTo`](n.x+Math.cos(r*.449)*n.R*t.range(.7,.95),n.y+n.R*.16+Math.sin(r*.449)*n.R*t.range(.56,.74));e.fill()}for(let n of l)for(let r=0;r<480;r++){let i=r/480,[a,o]=[t.range(0,6.2832),n.R*Math.sqrt(t.next())*t.range(.8,1.14)],[l,u]=[n.x+Math.cos(a)*o*1.25,n.y+Math.sin(a)*o],d=z(.5-(u-n.y)/n.R*.5),f=Math.atan2(u-n.y-n.R*.7,(l-n.x)*.8)+t.range(-1.1,1.1),p=n.lit*s(.1,1.08,d**1.7)*s(.42,1.2,i)*(t.chance(.16)?t.range(1.5,2):t.range(.55,1.2)),m=[s(.066,.145,n.hue)*p,s(.12,.165,n.hue)*p,.034*p],[h,g]=[c*t.range(.018,.034),c*t.range(.0045,.0085)],[_,v]=[Math.cos(f),Math.sin(f)];e.fillStyle=tp(m,1.55),e.beginPath();for(let[t,[n,r]]of[[0,0],[.4,.6],[.72,1],[.94,.62],[1,0],[.94,-.62],[.72,-1],[.4,-.6]].entries())e[t?`lineTo`:`moveTo`](l+_*n*h-v*r*g,u+v*n*h+_*r*g);e.fill()}}function ap(e){let t=lf(e);return function(e,t){let n=I(77),r=(n,r)=>{let i=df[n].map(e=>e*t);e.save(),e.beginPath(),e.rect(i[0],i[1],i[2]-i[0],i[3]-i[1]),e.clip(),r(i),e.restore()};for(let[t,i]of[[`duneA`,.06],[`duneB`,.2]])r(t,([t,,r,a])=>{let o=r-t,c=Array.from({length:104},(e,r)=>{let c=n.range(-1,1),l=Math.abs(c);return{x:t+o*(.5+c*.042+n.range(-.02,.02)),y:a-o*.004,tall:o*s(.95,.5,l**1.4)*n.range(.5,1),out:o*(c*n.range(.16,.44)+i*n.next()),droop:s(.02,.34,l)*n.range(.4,1.3),w:o*n.range(.0021,.0042),pair:n.pick(nf),order:r/104+n.range(-.2,.2)}}).sort((e,t)=>e.order-t.order);for(let[t,r]of c.entries())np(e,{...r,lit:s(.55,1.12,t/c.length)*n.range(.85,1.15)})});for(let[t,i,a,o]of[[`lawnA`,78,.06,.0056],[`lawnB`,68,.09,.0056]])r(t,([t,,r,c])=>{let l=r-t,u=Array.from({length:i},(e,r)=>{let u=n.range(-1,1),d=Math.abs(u);return{x:t+l*(.5+u*a+n.range(-.02,.02)),y:c-l*(.006+.07*n.next()**2),tall:l*s(.92,.36,d**1.3)*n.range(.36,1),out:l*(u*n.range(.14,.36)+n.range(-.04,.04)),droop:s(.03,.38,d)*n.range(.4,1.3),w:l*o*n.range(.65,1.2),pair:n.pick(rf),order:r/i+n.range(-.2,.2)}}).sort((e,t)=>e.order-t.order);for(let[t,r]of u.entries())np(e,{...r,lit:s(.5,1.15,t/i)*n.range(.8,1.2)})});for(let[t,i]of[`turfA`,`turfB`].entries())r(i,([r,i,a,o])=>{let[c,l,u]=[a-r,o-i,170],d=Array.from({length:u},()=>{let[e,i]=[n.chance(.5)?1:-1,n.next()**1.25],a=.5+.5*e*i,u=(.7+.3*Math.sin(a*17+t*2)*Math.sin(a*7.3+t))*(1-.86*i**1.7);return{x:r+c*s(.03,.97,a),y:o-l*.24*n.next()**1.4,tall:l*.76*u*n.range(.42,1),out:l*n.range(-.42,.42),droop:n.range(.02,.3),w:c*n.range(.0021,.0036),pair:n.pick(af),order:n.next(),fade:!0}}).sort((e,t)=>e.order-t.order);for(let[t,r]of d.entries())np(e,{...r,lit:s(.62,1.15,t/u)*n.range(.85,1.15)})});r(`plumeA`,t=>rp(e,n,t,.75)),r(`plumeB`,t=>rp(e,n,t,1.15)),e.fillStyle=`#ffffff`,e.fillRect(df.solid[0]*t,df.solid[1]*t,t,t)}(t,e),cf(t,e,(e,t)=>t>.94&&e>.94?[255,255,255]:e>.5&&t>.5?[176,150,122]:t<.5?[150,142,98]:[92,108,56])}function op(e,t,n){let[r,i,a,o]=df[t],[c,l]=[Math.cos(n.a),Math.sin(n.a)],[u,d,f,[p,m]]=[n.y??0,n.lean??0,n.dim??1,n.open??[.6,1]],[h,g,_]=n.tint??[1,1,1],v=.004,y=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([t,y])=>{let[b,x]=[n.x+c*t*n.wide-l*d*y,n.z+l*t*n.wide+c*d*y],[S,C]=[c*t*.9-l*Math.sign(d)*.3,l*t*.9+c*Math.sign(d)*.3],w=Math.hypot(S,.8,C),T=n.flip?.5-t:.5+t,E=e.vertex(b,u+y*n.tall,x,S/w,.8/w,C/w,s(r+v,a-v,T),s(o-v,i+v,y)),D=y?1:f;return e.tone(E,h*D,g*D,_*D,y?m:p),E});e.tri(y[0],y[1],y[2]),e.tri(y[0],y[2],y[3])}function sp(e,t,n){let[r,i,a,o]=df[t],[c,l]=[Math.cos(n.a),Math.sin(n.a)],u=.004,[d,f]=[-.02,-.1],p=Array.from({length:n.steps+1},(t,p)=>{let m=p/n.steps;if(p){let e=(e=>.2+2.15*e**1.15)(m-.5/n.steps);d+=Math.sin(e)*.8/n.steps,f+=Math.cos(e)*.8/n.steps}return[-.5,.5].map(t=>{let p=t*n.wide,h=s(.15,.8,m),g=Math.hypot(h,1),_=e.vertex(n.x+c*d*n.long-l*p,f*n.long,n.z+l*d*n.long+c*p,c*h/g,1/g,l*h/g,s(r+u,a-u,n.flip?.5-t:.5+t),s(o-u,i+u,m)),v=s(.56,1,Y(0,.55,m));return e.tone(_,v,v,v,s(.5,1,Y(0,.6,m))),_})});for(let t=0;t<p.length-1;t++)e.tri(p[t][0],p[t+1][0],p[t][1]),e.tri(p[t][1],p[t+1][0],p[t+1][1])}var cp=(e,t,n)=>new V(e,t,n),lp=[.36,.5,.32,.26],up=[.5,.42,.54,.46],dp=(e,t,n)=>new V(e,t,n),em=dp(0,1,0),tm=[.36,.295,.18];function nm(e,t,n){let[r,i]=n.root??[.42,0],[a,o]=[Math.cos(n.dir),Math.sin(n.dir)],c=[],l=t.range(-.5,.5),u=e=>Math.min(2.6,.05+.15*Math.min(1,n.bend)+n.bend*1.4*e**1.5),d=Math.max(1,Math.min(n.steps,Math.ceil((u(1)-u(0))/(n.steps>11?.125:.21)))),[f,p,m]=[0,0,0];for(let t=0;t<=d;t++){let h=(t/d)**.8,g=u((h+m)/2);f+=Math.sin(g)*n.tall*(h-m),p+=Math.cos(g)*n.tall*(h-m),m=h;let _=n.w*(h<.15?.45+h*3.67:(1-h)**.65*.9+(n.soft?.03:.13)),v=n.dir+Math.PI/2+l*h,[y,b]=[Math.cos(v)*_,Math.sin(v)*_],[x,S]=[n.x+a*f,n.z+o*f],C=n.base.map((e,t)=>s(s(e,n.tip[t],h**.8),tm[t],i*(1-Y(0,.34,h)))),w=s(r,1,Y(0,.4,h)),[T,E,D]=n.soft?[a*.5,.8,o*.5]:[-a*Math.cos(u(h)),Math.sin(u(h)),-o*Math.cos(u(h))],O=Math.hypot(T,E,D),k=e.vertex(x-y,p,S-b,(T-y/n.w*.3)/O,E/O,(D-b/n.w*.3)/O,...ep),A=e.vertex(x+y,p,S+b,(T+y/n.w*.3)/O,E/O,(D+b/n.w*.3)/O,...ep);e.tone(k,C[0]*w,C[1]*w,C[2]*w,w),e.tone(A,C[0]*w,C[1]*w,C[2]*w,w),c.push([k,A])}for(let t=0;t<d;t++)e.tri(c[t][0],c[t][1],c[t+1][0]),e.tri(c[t][1],c[t+1][1],c[t+1][0])}function rm(e,t,n){let r=I(e*31+7);return Array.from({length:t},(e,i)=>{let[a,o]=[i*2.4+r.range(-.6,.6),n*Math.sqrt((i+r.next())/t)];return[Math.cos(a)*o,Math.sin(a)*o]})}function im(e,t){let n=I(e),r=new U,i=rm(e,t.shoots??0,t.spread);for(let e=0;e<t.n;e++){let a=n.range(0,6.28),o=t.spread*Math.sqrt(n.next()),[s,c]=n.pick(t.colors),[l,u]=i.length?i[e%i.length]:[Math.cos(a)*o,Math.sin(a)*o];nm(r,n,{x:l+Math.cos(a)*.004,z:u+Math.sin(a)*.004,dir:a+n.range(-.5,.5),tall:n.range(...t.tall),bend:n.range(...t.bend),w:t.w*n.range(.7,1.2),steps:t.steps,base:s,tip:c,soft:!!t.cards,root:t.root})}if(t.cards){let{cells:e,n:i,wide:a,tall:o,apart:s,sink:c}=t.cards,l=n.range(0,3.14);for(let t=0;t<i;t++)op(r,e[t%e.length],{x:n.range(-s,s),y:-c,z:n.range(-s,s),a:l+t*Math.PI/i+n.range(-.2,.2),wide:a,tall:o*n.range(.86,1.06),lean:n.range(.03,.12)*o*(t%2?1:-1),flip:n.chance(.5),dim:.85})}return r}function am(e,t){let[n,r]=[new U,I(e)];for(let e=0;e<t.n;e++){let e=r.chance(.16),i=e?r.range(-2.4,2.4):r.range(-1,1)*r.range(.5,1.35),[a,o]=r.pick(nf);nm(n,r,{x:r.range(-.06,.06),z:r.range(-.16,.16),dir:i,tall:r.range(.4,.92),bend:e?r.range(.3,.8):r.range(.8,1.4),w:t.w*r.range(.7,1.2),steps:t.steps,base:a,tip:o,soft:!!t.cards,root:[.73,.52]})}if(t.cards){for(let[e,i]of[.36,-.4].entries())sp(n,e?`duneB`:`duneA`,{x:r.range(-.05,.05),z:i*-.2,a:i+r.range(-.1,.1),wide:r.range(.88,1),long:r.range(.9,1.15),steps:t.cards,flip:r.chance(.5)});op(n,`duneB`,{x:.03,y:-.04,z:0,a:1.7,wide:.52,tall:.44,lean:-.17,flip:!0,dim:.75})}return n}function om(){let[e,t]=[new U,I(12)];for(let n=0;n<3;n++)op(e,n%2?`lawnB`:`lawnA`,{x:t.range(-.03,.03),y:-.012,z:t.range(-.03,.03),a:n*1.05+t.range(-.2,.2),wide:t.range(.18,.23),tall:t.range(.12,.155),lean:t.range(.01,.035)*(n%2?1:-1),flip:t.chance(.5),dim:.85,open:[.55,1]});return e}function sm(){let[e,t]=[new U,I(8)];for(let n=0;n<4;n++)op(e,n%2?`turfB`:`turfA`,{x:t.range(-.1,.1),y:-.012,z:t.range(-.1,.1),a:n*.785+t.range(-.2,.2),wide:t.range(.44,.54),tall:t.range(.105,.135),lean:t.range(.015,.05)*(t.chance(.5)?1:-1),flip:t.chance(.5),open:[.55,1]});return e}var cm=[[[.07,.105,.033],[.2,.245,.085]],[[.095,.12,.04],[.27,.255,.115]],[[.21,.165,.085],[.4,.33,.195]]];function lm(e,t,n){let r=I(e),i=new U,a=cm;if(n)for(let e=0;e<46;e++){let e=r.range(0,6.28),t=.2*Math.sqrt(r.next()),[n,o]=r.pick(a);nm(i,r,{x:Math.cos(e)*t,z:Math.sin(e)*t,dir:e+r.range(-.4,.4),tall:r.range(.75,1.75),bend:r.range(.35,1.5),w:r.range(.007,.012),steps:7,base:n,tip:o,soft:!0})}else for(let e=0;e<3;e++)op(i,e%2?`duneB`:`duneA`,{x:r.range(-.06,.06),z:r.range(-.06,.06),a:e*1.05+r.range(-.2,.2),wide:2.1,tall:r.range(1.55,1.85),lean:r.range(.1,.25)*(e%2?1:-1),flip:r.chance(.5),tint:[.74,.98,.64],dim:.7});for(let n=0;n<t;n++){r=I(e*100+n);let t=r.range(0,6.28),a=.16*Math.sqrt(r.next()),o=r.range(1.6,2.3),s=a+o*r.range(.05,.2),c=r.range(1,1.3),l=r.range(.85,1.12);for(let e of[0,1.57])op(i,n%2?`plumeB`:`plumeA`,{x:Math.cos(t)*s,y:o-c,z:Math.sin(t)*s,a:t+e+r.range(-.3,.3),wide:c*.57,tall:c,lean:r.range(-.08,.08),flip:r.chance(.3),tint:[l*.78,l*.77,l*.75],open:[.8,1]})}return i}var um=new p;function dm(e,t,n,r,i,a){let o=a?46:32;for(let c=0;c<o;c++){let l=Math.max(0,(c+t.range(-.4,.4))/o),[u,d]=[c*2.4+t.range(-.5,.5),s(.5,.14,l)*t.range(.35,1.25)],[f,p,m]=[r*s(.56,.16,l**.85)*t.range(.72,1.08),t.range(.16,.6),t.next()],h=n(1-i*(1-l)*.82),[g,_]=[Math.sin(d)*f,Math.cos(d)*f],v=e=>dp(h.x+Math.cos(u)*g*e+.26*f*e*e,h.y+_*e*(1-.1*e)-p*f*e**2.8,h.z+Math.sin(u)*g*e),[y,b]=[Math.cos(u),Math.sin(u)],x=e=>um.setRGB(s(.17,.86,e),s(.13,.775,e),s(.082,.64,e)),S=(t,n)=>e.vertex(t.x,t.y,t.z,y,0,b,0,0,x(n)),C=dp(-Math.sin(u),0,Math.cos(u)),[w,T]=a?[4,6e-4]:[2,.0036],E=[];for(let t=0;t<=w;t++){let n=t/w,[r,i,o]=[v(n),T*(a?1-n*.5:Math.sin(Math.PI*Math.min(1,.22+n*.78))+.04),a?.12+.3*m:.3+.42*m],s=[S(r.clone().addScaledVector(C,-i),o),S(r.addScaledVector(C,i),o)];t&&(e.tri(E[0],E[1],s[0]),e.tri(E[1],s[1],s[0])),E=s}for(let n=0,r=Math.round(f*a);n<r;n++){let i=.04+.96*((n+t.next())/r),[o,s]=[v(i),v(Math.min(1,i+.05)).sub(v(Math.max(0,i-.05))).normalize()],[c,l,u]=[t.range(0,6.2832),t.range(.15,.75),t.range(.009,.019)*(1-.3*i)],[d,f]=[new V().crossVectors(s,C).normalize(),new V];f.crossVectors(s,d);let p=d.multiplyScalar(Math.cos(c)).addScaledVector(f,Math.sin(c)),h=o.clone().addScaledVector(s,Math.cos(l)*u).addScaledVector(p,Math.sin(l)*u),g=f.crossVectors(s,p).multiplyScalar(t.range(5e-4,9e-4)*Math.sqrt(640/a)),_=Math.min(1,Math.max(0,.2+.5*m*(.55+.45*i)+t.range(-.16,.36)));e.tri(S(o.clone().sub(g),_*.8),S(o.add(g),_*.8),S(h,Math.min(1,_*1.15)))}}}function eh(e,t,n){let[r,i,a]=n?[46,12,1]:[14,4,1.34],o=I(e),s=new U,c=[...cm,[[.065,.095,.036],[.165,.215,.075]]],l=rm(e,9,.18);for(let e=0;e<r;e++){let t=o.range(0,6.28),[n,r]=o.pick(c),[u,d]=l[e%l.length],[f,p]=[u*7+Math.cos(t),d*7+Math.sin(t)];nm(s,o,{x:u+Math.cos(t)*.012,z:d+Math.sin(t)*.012,dir:Math.atan2(p,f)+o.range(-.4,.4),tall:o.range(.9,1.75),bend:o.range(.5,1.6),w:o.range(.008,.014)*a,steps:i,base:n,tip:r,root:[.7,.5]})}for(let r=0;r<t;r++){o=I(e*100+r);let t=o.range(0,6.28),i=.16*Math.sqrt(o.next()),a=o.range(1.55,2.25),c=o.range(.05,.2),l=e=>dp(Math.cos(t)*(i+a*c*e**1.6),a*e,Math.sin(t)*(i+a*c*e**1.6));s.tube((n?[0,.3,.6,.8,1]:[0,.6,1]).map(l),e=>.0048*(1-e*.72),n?5:3,`#91866a`,!1);let u=o.range(.36,.52);dm(s,o,l,u,u/a,n)}return s}var th=dp(0,-.42,-.46),nh=(e,t)=>Math.abs(e)*.74-.34*e*e-.1*t*t,rh=[[.1,0],[.26,.03],[.4,.14],[.495,.3],[.53,.48],[.51,.66],[.45,.82],[.35,.945],[.235,1],[.125,.97],[.045,.875]];function ih(e,t){let n=new U,r=t?16:9,i=t?rh:rh.filter((e,t)=>t%2==0),a=e===`leaf`?[...i.map(([e,t])=>[e*1.15,nh(e,t),.5+(t-.5)*1.13]),...i.map(([e,t])=>[-e*1.15,nh(e,t),.5+(t-.5)*1.13]).reverse()]:Array.from({length:r},(e,t)=>[Math.cos(t/r*6.2832)*.68,.57,Math.sin(t/r*6.2832)*.68]),o=e===`leaf`?n.vertex(0,0,.45,0,1,0,1):n.vertex(0,.57,0,0,1,0,1),s=a.map(([e,t,r])=>n.vertex(e,t,r,0,1,0));return s.forEach((e,t)=>n.tri(o,e,s[(t+1)%s.length])),n}var ah=1.5;function*oh(e,t){let n=new ci,r=[],i=I(404),a=I(409),{quality:o}=e,c=o===`low`,l={high:1,mid:.62,low:.24}[o],u=c?[3.5,6]:[5,8.5],[d,f,p,h,g,_]=[new E,new dc,new dc,new V,new V,new V],y=(e,n)=>t.top(e,n),b=(e,t)=>_.set(y(e-.3,t)-y(e+.3,t),.6,y(e,t-.3)-y(e,t+.3)).normalize(),S=0,C=new Map,w=e=>{C.has(e)||C.set(e,e.geometry());let t=C.get(e);t.boundingSphere||t.computeBoundingSphere();let n=new m().setIndex(t.index);n.boundingSphere=t.boundingSphere;for(let[e,r]of Object.entries(t.attributes))n.setAttribute(e,r);return n},T=[],D=[],O=(e,r,i,{cast:o=!0,thin:s,shade:l,cell:m=c?[1/0,1/0]:[20,18],reach:_=0,limit:v=1/0,sparse:y,ahead:b=c}={})=>{let x=new Map;for(let t of i){let[n,r]=[Math.floor((t.z+100)/m[1]),Math.floor((t.x+62)/m[0])],i=`${n}|${r}|${(n*2+r)%e.length}`,a=x.get(i);a?a.push(t):x.set(i,[t])}for(let[i,c]of x){let m=e[Number(i.split(`|`)[2])],x=w(m),C=new Float32Array(c.flatMap(e=>e.tint??[1,1,1])),E=c.map(e=>(f.setFromUnitVectors(em,e.up??em).multiply(p.setFromAxisAngle(em,e.turn??a.next()*6.283)),d.clone().compose(g.set(e.x,(e.y??t.height(e.x,e.z))-.015,e.z),f,h.set(e.size,e.size*(e.tall??1),e.size)))),O=()=>new Float32Array(c.flatMap(e=>[t.height(e.x,e.z),(t.height(e.x+.12,e.z)-t.height(e.x-.12,e.z))/.24,(t.height(e.x,e.z+.12)-t.height(e.x,e.z-.12))/.24]));if(_){let e=s?.[Number(i.split(`|`)[2])],t=new eu(E,[`tint`,3,C],_,{geometry:x,material:r},e&&{geometry:w(e),material:r},v,y,b);if(t.near.castShadow=o,D.push({pair:t,shadow:o}),n.add(...t.meshes),l){let e=new eu(E,[`bed`,3,O()],u[1]+1.4,{geometry:w(l[1]),material:l[0]});e.near.renderOrder=6,D.push({pair:e,shadow:!1}),n.add(e.near)}S+=(e??m).triangles*c.length;continue}let k=new oe(x,r,c.length);E.forEach((e,t)=>k.setMatrixAt(t,e)),x.setAttribute(`tint`,new et(C,3)),k.receiveShadow=!0,k.computeBoundingSphere(),n.add(k);let A=null;if(s){let e=w(s[Number(i.split(`|`)[2])]);e.setAttribute(`tint`,x.getAttribute(`tint`)),A=new oe(e,r,c.length),A.instanceMatrix=k.instanceMatrix,A.boundingSphere=k.boundingSphere.clone(),A.receiveShadow=!0,A.visible=!1,n.add(A)}let j=null;if(l){let e=w(l[1]);e.setAttribute(`bed`,new et(O(),3)),j=new oe(e,l[0],c.length),j.instanceMatrix=k.instanceMatrix,j.boundingSphere=k.boundingSphere.clone(),j.renderOrder=6,n.add(j)}for(let e of[k,A,j])e&&(e.userData.later=!0);T.push({near:k,far:A,under:j,at:k.boundingSphere.center,r:k.boundingSphere.radius,shadow:o}),S+=m.triangles*c.length}},[k,A]=[{tall:[.36,.86],spread:c?.06:.09,shoots:c?0:5,colors:nf,root:[.8,.6]},{tall:[.13,.36],spread:c?.09:.17,shoots:c?0:5,colors:rf,root:c?[.6,.25]:[.86,.55]}],[j,M]=[{cells:[`duneA`,`duneB`,`duneA`],n:3,wide:1,tall:1,apart:.04,sink:.045},{cells:[`lawnA`,`lawnB`],n:4,wide:.4,tall:.36,apart:.12,sink:.012}],ee=c?[im(1,{...k,n:8,bend:[.35,1.35],w:.0045,steps:8,cards:j})]:[1,2,3].map(e=>im(e,{...k,n:o===`mid`?15:21,bend:[.35,2.1],w:o===`high`?.0036:.0042,steps:o===`mid`?6:14})),N=c?[im(4,{...A,n:9,bend:[.35,1.1],w:.004,steps:5,cards:M})]:[4,5,6].map(e=>im(e,{...A,n:16,bend:[.4,1.3],w:.0034,steps:o===`mid`?3:4})),P=c?[im(1,{...k,n:0,bend:[0,0],w:0,steps:0,cards:j})]:[1,2,3].map(e=>im(e,{...k,n:8,bend:[.35,2.1],w:.0085,steps:2})),ne=c?[im(4,{...A,n:0,bend:[0,0],w:0,steps:0,cards:M})]:[4,5,6].map(e=>im(e,{...A,n:7,bend:[.4,1.3],w:.008,steps:1})),[re,ie,ae]=[[],[],[]],F=[3,6.5].map(e=>[G.x+Math.sin(ar)*e,G.z+Math.cos(ar)*e]),se=(e,t)=>Math.hypot(e-K.x,t-K.z)<3.4||Math.hypot(e-G.x,t-G.z)<3.4||ii(F,e,t).d<.75||t>40&&ii(cr.path,e,t).d<.85?!1:!(t<-42&&ii(sr.path,e,t).d<.8),ce=(e,t,n)=>{let r=b(e,t);return y(e,t)-Math.min(1,Math.hypot(r.x,r.z)/r.y)*.05*n},le=(e,t,n)=>{let r=te(t,n,n<-50);if(r.y<1.15||r.rock>.45||r.path>.3)return;let i=x(t*.16,n*.16,5)*.65+x(t*.6,n*.6,8)*.35;if(r.grass*.75+(i-.5)*1.5<.32||!se(t,n)||n<-50&&ia(t,n)<.98&&r.y<3)return;let a=n>27||n<-46,o=e.range(.75,1.2),c={x:t,z:n,y:y(t,n),size:e.range(.8,1.35),tall:e.range(.75,1.2),tint:[o,o*e.range(.94,1.04),o*e.range(.85,1.05)]},l=Y(.8,.4,r.grass);a&&i<.62?ie.push({...c,up:b(t,n).clone(),tint:[c.tint[0]*s(1,1.6,l),c.tint[1]*s(1,1.2,l),c.tint[2]*s(1,1.3,l)]}):re.push({...c,y:ce(t,n,c.size)})};for(let e=Math.round(26e3*(c?.42:l));e>0;e--)le(i,i.range(-34,44),i.range(-96,54.6)),e%1e3==0&&(yield);let ue=I(405);for(let e=c?150:0;e>0;e--)le(ue,ue.range(7,21),ue.range(42.5,51.5));for(let e=c?420:160;e>0;e--){let[e,t]=[ue.range(0,6.283),3.4+7.5*ue.next()**1.4];le(ue,G.x+Math.cos(e)*t,G.z+Math.sin(e)*t)}let L=I(411),de=c?.42:.38;function*tt(e,t,n){for(let[r,i,a,o]of e)for(let e=r;e<i;e+=t){for(let r=a;r<o;r+=t)n(e,r);yield}}yield*tt([...un,dn],de,(e,t)=>{let[n,r,i]=[e+L.range(-.28,.28),t+L.range(-.28,.28),L.range(.78,1.12)],[a,o,l,u]=[te(n,r,!0),b(n,r).clone(),x(n*.3,r*.3,51),x(n*.45,r*.45,57)];if(!(t>50?(r>53.2||u>.6)&&o.y>.26:a.grass>.5&&a.rock<.45&&o.y>.4&&u>.16)||o.y>.85||a.path>.35||ia(n,r)<1||!se(n,r))return;let d=Math.atan2(-o.z,o.x)+L.range(-.4,.4),f=u+L.range(-.09,.09);if(c&&t<50&&f<.38&&ii(sr.path,n,r).d>3.6)return;let p=t>50&&r<53.2?.72:1,m=i*p*(c&&t<50?.84:1),h={x:n,z:r,y:y(n,r),size:(c?L.range(.66,1.52):L.range(.85,1.4))*p,tall:L.range(.75,1.1),tint:[m*s(.56,.9,l),m*s(.67,.84,l),m*s(.5,.76,l)*(c?1.2:1)]};if(L.chance(.1))re.push({...h,y:ce(n,r,h.size*.62),size:h.size*.62,up:o.lerp(em,.65).normalize(),tint:[h.tint[0]*.9,h.tint[1]*.8,h.tint[2]*.85]});else{ae.push({...h,turn:d,up:o.lerp(em,.12).normalize()});let[e,i]=[n+L.range(-.2,.2),r+L.range(-.2,.2)];c&&t<50&&f>.62&&ae.push({...h,x:e,z:i,y:y(e,i),size:h.size*L.range(.6,.95),turn:d+L.range(-.5,.5),up:o.clone()})}});let R=I(413);for(let e=1;e<sr.path.length;e++){let[[t,n],[r,i]]=[sr.path[e-1],sr.path[e]],[a,o,s]=[r-t,i-n,Math.hypot(r-t,i-n)];for(let e=0;e<s;e+=c?.36:.19)for(let r of[-1,1]){let[i,c,l]=[(e+R.range(0,.19))/s,R.chance(.45),R.range(.78,1.1)],u=r*(c?R.range(1.08,1.4):R.range(.81,1.06))/s,[d,f]=[t+a*i-o*u,n+o*i+a*u],[p,m,h]=[te(d,f,!0),b(d,f).clone(),R.chance(.66)];if(f>-49||p.y<1.6||p.rock>.5||x(d*.7,f*.7,61)<.36||ia(d,f)<1||!se(d,f))continue;let g={x:d,z:f,y:y(d,f),size:R.range(.6,1),tall:R.range(.7,1.05),tint:[l*.76,l*.8,l*.68]};c&&m.y<.84?ae.push({...g,turn:Math.atan2(-m.z,m.x)+R.range(-.5,.5),up:m.lerp(em,.2).normalize()}):h?ie.push({...g,size:g.size*1.5,up:m.lerp(em,.5).normalize()}):re.push({...g,size:g.size*.68,up:m.lerp(em,.7).normalize()})}}yield;let B=I(407);for(let e=c?120:300;e>0;e--){let[e,t,n]=[B.range(-38,3),54.3+B.range(0,1.1),B.range(.75,1.15)];(B.chance(.6)?ie:re).push({x:e,z:t,y:y(e,t),size:B.range(.8,1.35),tall:B.range(.8,1.2),tint:[n,n*B.range(.95,1.05),n*B.range(.85,1.05)]})}for(let e=0;e<Math.round(420*l);e++){let e=i.range(-42,26),t=cn(e)+i.range(13.5,23);if(!(x(t*.13,e*.13,21)<.5))for(let n=0;n<9;n++){let[n,r]=[t+i.range(-.5,.5)*(1+i.next()),e+i.range(-.5,.5)*(1+i.next())];if(!se(n,r)||n>aa(r)-.3||ui(n,r)<1.2)continue;let a=i.range(.8,1.2);re.push({x:n,z:r,y:ce(n,r,1),size:i.range(.75,1.3),tall:i.range(.8,1.2),tint:[a,a*i.range(.95,1.03),a*i.range(.85,1.05)]})}}yield;let nt=uf(),rt=ap(1024);yield;let it=(t,n)=>X(e,c?{maps:{d:rt,n:nt},by:`uv`,leaf:!0,rough:n,sway:t,tinted:!0}:{both:!0,thin:!0,rough:n,sway:t,tinted:!0}),at=it(.26,.72);O(ee,at,re,{cast:!c,thin:P,reach:{high:9,mid:7,low:4.5}[o],limit:c?60:1/0}),yield;let ot=c?[am(31,{n:11,w:.0036,steps:7,cards:9})]:[31,32,33].map(e=>am(e,{n:o===`mid`?20:30,w:.0042,steps:o===`mid`?6:16})),st=c?[am(31,{n:0,w:0,steps:0,cards:4})]:[31,32,33].map(e=>am(e,{n:12,w:.0085,steps:o===`mid`?3:4}));O(ot,at,ae,{cast:!c,thin:st,reach:{high:9,mid:7,low:3.4}[o],limit:c?34:1/0}),yield,O(N,it(.5,.75),ie,{cast:!1,thin:ne,reach:c?3.6:0,limit:c?45:1/0}),yield;{let[n,r,i]=[[],[],I(408)],[a,l]=[c?.28:.26,er[o]];yield*tt(un,a,(e,a)=>{let[o,c]=[e+i.range(-.15,.15),a+i.range(-.15,.15)],[l,u,d]=[te(o,c,!0),i.range(.78,1.12),Y(.5,.72,x(o*.35,c*.35,31))];if(l.y<1.15||l.grass<.7||l.rock>.35||l.path>.2||ia(o,c)<1||!se(o,c)||t.cover(o,c,1)<.75||t.cover(o,c,2)>.16)return;let f=b(o,c).clone();if(f.y<.8)return;let p=t.height(o,c),m=Math.max(Math.abs(t.height(o-.22,c)+t.height(o+.22,c)-2*p),Math.abs(t.height(o,c-.22)+t.height(o,c+.22)-2*p))/2>.018,h=.7+.75*x(o*.8,c*.8,47),g={x:o,z:c,size:i.range(.8,1.25),tall:i.range(.75,1.2)*h,up:f,tint:[u*s(.92,1.45,d),u*s(1,1.1,d),u*s(.95,1.1,d)]},_=Math.max(Y(.97,.75,l.grass),Y(0,.15,l.path));!m&&_<.05?n.push(g):i.chance(.92-.6*_)&&r.push({...g,tint:[g.tint[0]*1.25,g.tint[1]*1.12,g.tint[2]*1.1]})});let u=X(e,{maps:{d:rt,n:nt},by:`uv`,leaf:!0,rough:.8,sway:.7,within:l,tinted:!0});for(let[e,t]of[[sm(),n],[om(),r]])O([e],u,t,{cast:!1,reach:l+1.4,cell:[1/0,1/0]})}yield;let[ct,lt]=c?[[lm(11,7,!0)],[lm(11,7,!1)]]:[[],[]];if(!c)for(let[e,t]of[[11,7],[12,5],[13,8]])ct.push(eh(e,t,o===`mid`?200:640)),lt.push(eh(e,t,0)),yield;let H=[],ut=(e,t,n,a=!1)=>{let o=i.range(.84,1.1);H.push({x:e,z:t,y:y(e,t),size:n,tint:[o*i.range(.96,1.05),o,o*i.range(.93,1.04)]}),a&&r.push({x:e,z:t,r:.3})};for(let[e,t,n]of[[14.45,46.5,1.12],[15.1,47.5,1.05],[15.3,45.7,.95],[16.6,46.9,1.1],[17.6,48.4,1.1],[18.4,46.2,.95],[10.9,46.1,.82],[9.9,47,1],[9.2,48.9,1.05],[7.6,47.4,.9]])ut(e,t,n,!0);for(let e=0;e<Math.round(230*(c?.18:l));e++){let[e,t]=[i.range(-40,62),i.range(63.4,86)];ut(e,t,i.range(.8,1.35))}for(let e=0;e<Math.round(150*l);e++){let[e,t]=[i.range(-60,-29),i.range(53.6,70)];t>54.4&&t<63&&e>-36||te(e,t,!0).rock<.4&&ut(e,t,i.range(.8,1.3))}for(let e=0;e<Math.round(90*l)+14;e++){let e=i.range(-46,50);ut(aa(e)+i.range(1.2,9),e,i.range(.7,1.15))}for(let[e,t,n]of[[18.6,-53,.9],[18.9,-58.4,1],[15.8,-66.4,.9],[9.8,-74.6,.95],[2.4,-79,.9],[20.2,-49.2,.85],[-3.6,-86.4,.8],[-20.5,-90.4,.9]])ut(e,t,n,!0);let dt=I(406),en=(e,t,n,r)=>H.push({x:e,z:t,y:y(e,t),size:n,tint:[r*dt.range(.9,1.1),r*dt.range(.95,1.12),r*dt.range(.85,1.05)]});for(let e=46;e>-50;e-=c?2.6:1.7)en(aa(e)+dt.range(15,22),e+dt.range(-1,1),dt.range(1.05,1.6),.72),en(aa(e)+dt.range(23,32),e+dt.range(-1,1),dt.range(1.2,1.9),.62);let tn=n.children.length,nn=it(.075,.62),an=e=>c&&e.z>62;if(O(ct,nn,H.filter(e=>!an(e)),{thin:lt,reach:{high:8,mid:8,low:6}[o]}),O(lt,nn,H.filter(an),{cast:!1}),c)for(let e of n.children.slice(tn))e.receiveShadow=!1;yield;let W=function(e){let t=lf(e);return function(e,t){let n=I(78);for(let r of[0,1])e.save(),e.beginPath(),e.rect(0,r*t/2,t,t/2),e.clip(),ip(e,n,[0,r*t/2,t,(r+1)*t/2]),e.restore()}(t,e),cf(t,e,()=>[70,84,40])}(c?512:1024),on=[],sn=I(410);for(let[e,t]of[[17,4.6],[27,5.4],[40,6.5]])for(let n=56;n>-62;n-=t){let[t,r]=[aa(n)+e+sn.range(-2.4,2.4),sn.range(.72,1.1)];on.push({x:t,z:n,y:y(t,n),size:sn.range(2.3,3.4)*(1+e*.008),tall:sn.range(.72,1.15),turn:sn.range(-.35,.35),tint:[r,r*sn.range(.95,1.08),r*sn.range(.85,1.1)]})}O([function(){let[e,t]=[new U,I(9)];for(let n=0;n<3;n++)op(e,n%2?`shrubB`:`shrubA`,{x:t.range(-.15,.15),y:-.06,z:t.range(-.15,.15),a:Math.PI/2+[0,.95,-.95][n],wide:[2,1.7,1.7][n],tall:[1,.86,.92][n],flip:n>1,dim:.55,open:[.45,.95]});return e}()],X(e,{maps:{d:W,n:nt},by:`uv`,leaf:!0,rough:.85,sway:.002,tinted:!0,shy:.16}),on,{cast:!1}),yield;let ln=c?function(e){let t=lf(e);return function(e,t){let n=I(65);e.lineCap=`round`;for(let[t,r]of up.entries()){let[i,a]=[t%2*512,(t>>1)*512],[o,c]=[r-n.range(.02,.1),r-n.range(.1,.24)],l=e=>[.01+.9*e,(1-e)**2*r+2*e*(1-e)*o+e*e*c],u=(e,t)=>{let[n,r]=[e(Math.max(0,t-.04)),e(Math.min(1,t+.04))];return Math.atan2(r[1]-n[1],r[0]-n[0])},d=[{at:l,thick:1}],f=[],p=(e,t,r,i)=>{let[a,o]=e(t);f.push({x:a,y:o,a:u(e,t)+n.range(-.45,.45),long:r,lit:z((i>0?.62:.34)+n.range(-.34,.38))})};for(let e=0;e<15;e++){let t=s(.07,.95,(e+n.range(.1,.9))/15),[r,i]=l(t),a=e%2?1:-1,o=u(l,t)-a*n.range(.35,1.05),c=s(.42,.13,t)*(n.chance(.25)?n.range(.3,.5):n.range(.6,1.15)),f=a>0?n.range(-.15,.2):n.range(.05,.4),m=e=>[r+Math.cos(o)*c*e,i+Math.sin(o)*c*e+f*c*e*e];d.push({at:m,thick:.6});for(let e=.3;e<=1.01;e+=.056/c)p(m,Math.min(1,e),n.range(.055,.11),a);for(let e=Math.round(c*n.range(13,20));e>0;e--){let t=n.range(.22,.92),[r,i]=m(t),o=u(m,t)+(e%2?1:-1)*n.range(.3,.95),s=n.range(.05,.13),c=e=>[r+Math.cos(o)*s*e,i+Math.sin(o)*s*e+.25*s*e*e];d.push({at:c,thick:.36});for(let e of[.45,1])p(c,e,n.range(.05,.1),a)}}for(let e=.25;e<=1;e+=.04)p(l,Math.min(1,e),n.range(.055,.105),n.chance(.6)?1:-1);f.sort((e,t)=>e.lit-t.lit+n.range(-.25,.25)),e.save(),e.beginPath(),e.rect(i,a,512,512),e.clip(),e.strokeStyle=`#4a4036`;for(let t of d)for(let n=0;n<7;n++){e.lineWidth=s(.0085,.0028,n/6)*512*t.thick,e.beginPath();let[r,o]=[t.at(n/7),t.at((n+1)/7)];e.moveTo(i+r[0]*512,a+r[1]*512),e.lineTo(i+o[0]*512,a+o[1]*512),e.stroke()}for(let t of f){let[r,o]=n.chance(.04)?[[66,60,42],[58,52,38]]:[[24,33,24],[98,106,74]];for(let s=Math.round(4+t.long*45);s>0;s--){let s=n.range(-.18,.18),[c,l]=[t.x+Math.cos(t.a)*t.long*s,t.y+Math.sin(t.a)*t.long*s],u=t.a+n.range(-.75,.75),d=t.long*n.range(.45,.95),f=d*n.range(.45,1.25),[p,m]=[Math.cos(u)*d*.72,Math.sin(u)*d*.72],h=z(t.lit+n.range(-.14,.18));e.strokeStyle=`rgb(${r.map((e,t)=>Math.round(e+o[t]*h)).join()})`,e.lineWidth=1.3312*n.range(.8,1.25),e.beginPath(),e.moveTo(i+c*512,a+l*512),e.bezierCurveTo(i+(c+p*.45)*512,a+(l+m*.45)*512,i+(c+p*.9)*512,a+(l+m*.85+f*.3)*512,i+(c+p)*512,a+(l+m+f)*512),e.stroke()}}e.restore()}}(t,e),cf(t,e,void 0,.08)}(1024):function(e){let t=lf(e);return function(e,t){let n=I(63),r=[[[.02,lp[0]],[.42,.1],[.86,.2],8],[[.02,lp[1]],[.4,.26],[.84,.12],8],[[.02,lp[2]],[.44,.08],[.85,.32],7],[[.02,lp[3]],[.44,.08],[.86,.42],7]];e.lineCap=`round`;for(let[t,[i,a,o,c]]of r.entries()){let[r,l]=[t%2*512,(t>>1)*512],u=e=>[(1-e)**2*i[0]+2*e*(1-e)*a[0]+e*e*o[0],(1-e)**2*i[1]+2*e*(1-e)*a[1]+e*e*o[1]],d=(e,t)=>{let[n,r]=[e(Math.max(0,t-.03)),e(Math.min(1,t+.03))];return Math.atan2(r[1]-n[1],r[0]-n[0])},f=[{at:u,long:.85,thick:1,from:.12}];for(let e=0;e<c;e++){let t=s(.14,.86,(e+n.range(.1,.9))/c),[r,i]=u(t),a=d(u,t)+(e%2?n.range(.3,.75):-n.range(.25,.6)),o=n.range(.22,.42)*s(1.1,.6,t),l=n.range(.15,.5);f.push({at:e=>[r+Math.cos(a)*o*e,i+Math.sin(a)*o*e+l*o*e*e],long:o,thick:.55,from:.05})}let p=[];for(let e of f){let t=n.next();for(let r=Math.round(e.long*270);r>0;r--){let r=s(e.from,1,n.next()**.8),[i,a]=e.at(r),o=n.range(0,6.283),[c,l]=[Math.cos(o),Math.sin(o)],u=d(e.at,r)-c*n.range(.35,.85),f=n.range(.08,.2)*s(1.2,.7,r)*(c<0?1.2:.72),m=f*n.range(.4,1.15)*s(1,.55,r),[h,g]=[Math.cos(u)*f,Math.sin(u)*f];p.push({order:l+n.range(-.4,.4),dead:n.chance(.05),w:n.range(.75,1.2),tone:z(.34+t*.22+l*.16+c*.2+n.range(-.16,.22)),p:[i,a,i+h*.4,a+g*.4,i+h*.8,a+g*.8+m*.4,i+h,a+g+m]})}}p.sort((e,t)=>e.order-t.order),e.save(),e.beginPath(),e.rect(r,l,512,512),e.clip();let m=()=>{e.strokeStyle=`#51463a`;for(let t of f){e.lineWidth=3.84*t.thick,e.beginPath();for(let n=0;n<=8;n++){let[i,a]=t.at(n/8*.94);e[n?`lineTo`:`moveTo`](r+i*512,l+a*512)}e.stroke()}};m();for(let[t,n]of p.entries()){t===Math.round(p.length*.72)&&m();let i=n.p.map((e,t)=>(t%2?l:r)+e*512),[a,o]=n.dead?[[104,88,62],[48,42,34]]:[[34,42,33],[104,106,84]];e.strokeStyle=`rgb(${a.map((e,t)=>Math.round(e+o[t]*n.tone)).join()})`,e.lineWidth=1.6384*n.w,e.beginPath(),e.moveTo(i[0],i[1]),e.bezierCurveTo(i[2],i[3],i[4],i[5],i[6],i[7]),e.stroke()}e.restore()}}(t,e),cf(t,e,void 0,.12)}(1024);yield;let[tr,nr]=[X(e,{maps:e.maps.rock,by:`tri`,scale:.7,bump:2.4,rough:.95,tinted:!0,key:`bark`,extra:`{
    float split = texture2D(tMix, vec2(vAt.x*1.6, W.y*.16)).b, flake = texture2D(tMix, vec2(vAt.x*3., W.y*.9)).a;
    albedo = vTone.rgb*mix(.42, 1.3, smoothstep(.25, .75, split*.7 + flake*.35))*clamp(dot(albedo/max(vTone.rgb, vec3(.02)), vec3(7.6)), .5, 1.6);
    albedo = mix(albedo, vec3(.20, .205, .18), smoothstep(.62, .8, flake)*.35); }`}),X(e,{maps:{d:ln,n:nt},by:`uv`,leaf:!0,rough:.8,sway:.0024,tinted:!0})],rr=c?[function(e){let t=I(e),[n,r]=[new U,new U],i=t.range(.6,1.4),a=t=>cp(i*t*t+.16*Math.sin(t*5+e),8.6*t,.2*Math.sin(t*4+42));n.tube([0,.22,.45,.7,1].map(a),e=>s(.15,.012,e**.72)+.05*Math.max(0,1-e*14),5,`#675a4d`,!1);let o=(e,n,a,o,c,l)=>{let u=Math.floor(t.next()*4),[d,f,p,m]=[Math.cos(n),Math.sin(n),Math.cos(a),Math.sin(a)],h=t.chance(.5),g=cp((e.x-i*(e.y/8.6)**2)*.3+d*.3,.85,e.z*.3+f*.3).normalize(),_=[[0,0],[1,0],[1,1],[0,1]].map(([t,n])=>{let[i,a]=[(t-.01)*o,(up[u]-n)*o],[h,_,v]=[i*p-a*m*.6,i*m+a*Math.cos(c)*s(1,p,.6),a*Math.sin(c)],y=r.vertex(e.x+d*h-f*v,e.y+_,e.z+f*h+d*v,g.x,g.y,g.z,(u%2+s(.004,.996,t))/2,((u>>1)+s(.004,.996,n))/2),b=l*s(.6,1.1,t)*s(1.06,.86,n);return r.tone(y,b,b,b*.96,z(s(.4,.95,t)*l)),y});h?(r.tri(_[0],_[1],_[3]),r.tri(_[1],_[2],_[3])):(r.tri(_[0],_[3],_[1]),r.tri(_[1],_[3],_[2]))};for(let e=0;e<26;e++){let r=s(.2,.95,(e/25)**.92),i=a(r),c=e*2.4+t.range(-.5,.5),l=s(2.9,.42,r**1.05)*(t.chance(.22)?t.range(.45,.7):t.range(.78,1.28))*(1+.2*Math.cos(c)),u=t.range(.35,.8)+r*.25,d=e=>i.clone().add(cp(Math.cos(c)*Math.cos(u)*l*e,Math.sin(u)*l*e,Math.sin(c)*Math.cos(u)*l*e));(e%3||r<.6)&&n.tube([i,d(.9)],e=>s(.03,.007,e)*(1.25-r*.6),3,`#5f5347`,!1);let f=s(.8,1.06,r)*t.range(.86,1.1),p=Math.max(s(1.5,.85,r),l*.98);o(d(.16),c-t.range(.15,.5),u*t.range(.6,1),p,t.range(.1,.8),f),o(d(.2),c+t.range(.15,.55),u*t.range(.5,.95),p*t.range(.8,1),-t.range(.1,.8),f*.92),o(d(t.range(.3,.55)),c+t.range(-1,1),u*t.range(.4,1),p*.8,t.range(-.6,.6),f*.96),l>1.3&&o(d(.05),c+t.range(1.2,2.4),t.range(.3,.8),Math.max(1.4,p*.72),t.range(-.5,.5),f*.72)}for(let e=0;e<5;e++)o(a(.93-.04*e),e*1.6,1.36-.1*e,.95+.06*e,.2,1.05);return[n,r]}(21)]:[21,22,23].map(e=>function(e){let t=I(e),[n,r]=[new U,new U],i=t.range(.7,1.7),a=Array.from({length:9},(t,n)=>{let r=n/8;return cp(i*r*r+.16*Math.sin(r*5+e),8.4*r,.2*Math.sin(r*4+e*2))});n.tube([a[0],a[0].clone().lerp(a[1],.3),...a.slice(1)],e=>s(.155,.014,e**.72)+.05*Math.max(0,1-e*14),11,`#675a4d`,!1);let o=(e,n,a,o,c)=>{let l=Math.floor(t.next()*4),[u,d,f,p]=[Math.cos(n),Math.sin(n),Math.cos(a),Math.sin(a)],m=t.range(-.5,.5),h=t.range(.9,1.15),g=cp((e.x-i*(e.y/8.4)**2)*.34+u*.24,.8,e.z*.34+d*.24).normalize(),_=[[0,0],[1,0],[1,1],[0,1]].map(([t,n])=>{let[i,a]=[(t-.02)*o*h,(lp[l]-n)*o],[_,v,y]=[i*f-a*p*.4,i*p+a*Math.cos(m),a*Math.sin(m)],b=r.vertex(e.x+u*_-d*y,e.y+v,e.z+d*_+u*y,g.x,g.y,g.z,(l%2+s(.006,.994,t))/2,((l>>1)+s(.006,.994,n))/2),x=c*s(1.1,.74,n);return r.tone(b,x,x*1.01,x*.95,.4+.5*(c-.5)),b});r.tri(_[0],_[3],_[1]),r.tri(_[1],_[3],_[2])},c=e=>a[Math.min(8,Math.floor(e*8))].clone().lerp(a[Math.min(8,Math.floor(e*8)+1)],e*8%1);for(let e=0;e<32;e++){let r=s(.26,.97,(e/31)**.88),i=c(r),a=e*2.4+t.range(-.6,.6),l=s(2.7,.55,r**1.2)*(t.chance(.2)?t.range(.35,.55):t.range(.7,1.3))*(1+.3*Math.cos(a)),u=t.range(.35,.95),d=i.clone().add(cp(Math.cos(a)*l,l*u,Math.sin(a)*l)),f=i.clone().lerp(d,.5).add(cp(0,-l*.1,0)),p=e=>i.clone().multiplyScalar((1-e)**2).addScaledVector(f,2*e*(1-e)).addScaledVector(d,e*e);n.tube([0,.33,.66,1].map(p),e=>s(.032,.007,e)*(1.25-r*.6),5,`#5f5347`,!1);let m=Math.max(2,Math.round(l*3.5));for(let e=0;e<=m;e++){let i=e===m?1:s(.26,.94,(e+t.next()*.7)/m),c=p(i),l=s(.6,1,i)*s(.84,1.06,r)*t.range(.82,1.14);if(e===m){o(c.lerp(p(.94),.5),a+t.range(-.3,.3),Math.atan(u)*t.range(.7,1),.84*t.range(.8,1.15),l);continue}let d=a+(e%2?1:-1)*t.range(.5,1.25),f=t.range(.25,.62)*s(1.15,.6,i),h=c.clone().add(cp(Math.cos(d)*f,f*t.range(.15,.6),Math.sin(d)*f));n.tube([c,h],e=>s(.009,.004,e),3,`#5f5347`,!1),o(c.clone().lerp(h,.75),d+t.range(-.25,.25),t.range(.1,.6),.84*t.range(.8,1.2),l),t.chance(.62)&&o(c.clone().lerp(h,.2),d+t.range(-.9,.9),t.range(-.2,.45),.84*t.range(.75,1.05),l*.88)}}for(let e=0;e<5;e++)o(a[8].clone().add(cp(0,-.2*e,0)),e*1.7,t.range(.7,1.1),.84*.95,1.05);return[n,r]}(e)),ir=[[],[],[]],or=(e,t,n)=>{let r=i.range(.85,1.12);ir[c?0:Math.floor(i.next()*3)].push({x:e,z:t,y:y(e,t)-.1,size:n,tall:i.range(.88,1.2),turn:i.range(-1,1)*(c?1.5:.8),tint:[r,r,r*i.range(.85,1)]})};for(let e=44;e>-52;e-=c?4:2.7)or(aa(e)+i.range(4,6.6),e+i.range(-.8,.8),i.range(.72,1.05)),(!c||i.chance(.5))&&or(aa(e)+i.range(8,13),e+i.range(-1,1),i.range(.9,1.25)),c||or(aa(e)+i.range(14,22),e+i.range(-1,1),i.range(1,1.4));for(let e=-34;e<60;e+=c?7:4.4)or(e+i.range(-1.6,1.6),i.range(72,86),i.range(.8,1.15));for(let[e,t]of ir.entries()){if(!t.length)continue;let n=c?{thin:[rr[e][0]],reach:20}:{};O([rr[e][0]],tr,t,n),O([rr[e][1]],nr,t,c?{...n,thin:[rr[e][1]]}:{}),yield}let[q,J]=[[],[]],lr=new Map,[ur,dr,ei]=[new dc,new dc,new V],ti=(e,t,n,r,a,o)=>{let s=b(e,n).clone().add(dp(i.range(-.22,.22),.3,i.range(-.22,.22))).normalize();ur.setFromUnitVectors(em,s).multiply(dr.setFromAxisAngle(em,r));let c=i.range(.55,1.45);ei.set(th.x,th.y*c,th.z).multiplyScalar(a).applyQuaternion(ur),q.push({x:e-ei.x,y:t-ei.y+.015,z:n-ei.z,size:a,tall:c,turn:r,up:s,tint:[.062*o*i.range(.85,1.35),.112*o,.025*o]})},ni=(e,n,r,a,o=!1)=>{let[l,u,d]=[e,n,a],f=[],p=c?.11:.072,m=i.chance(.5)?1:-1;for(let e=0;e<r&&(d+=i.range(-.13,.13),d=s(d,a,.08),l+=Math.cos(d)*p,u+=Math.sin(d)*p,!(l-cn(u)<7.5||ii(cr.path,l,u).d<.7||ui(l,u)<.95||Math.hypot(l-K.x,u-K.z)<2.6));e+=p){let n=t.height(l,u);f.push(dp(l,n+.003,u));let a=Y(r,r-.5,e);if(m=-m,i.chance(.94)&&ti(l,n+.004,u,Math.PI/2-(d+m*i.range(.55,1.35)),i.range(.058,.088)*s(.5,1,a),i.range(.72,1.16)*s(1.3,1,a)),i.chance(.022)){let[e,t]=[i.range(.042,.056),dp(i.range(-.5,.2),1,i.range(-.4,.4)).normalize()];ei.copy(t).multiplyScalar(ah*e),J.push({x:l+ei.x,y:n+ei.y+.015,z:u+ei.z,size:e,up:t,tint:[1,1,1]})}!o&&i.chance(c?.05:.09)&&ni(l,u,i.range(.25,.9),d+m*i.range(.6,1.2),!0)}let h=c?0:Math.floor(n/12);lr.has(h)||lr.set(h,new U),f.length>2&&lr.get(h).tube(f.filter((e,t)=>t%2==0||t===f.length-1),e=>s(.0046,.002,e**2),3,i.chance(.6)?`#7a4a38`:`#6e7a3a`,!1)},ri=c?14:24;for(let e=0;e<ri;e++){let t=s(-40,31,(e+i.range(.1,.9))/ri),n=cn(t)+i.range(12.6,17.4),r=i.range(1.3,2.9);for(let e=0;e<Math.round(r/2*(c?12:o===`mid`?15:21));e++){let[e,a]=[i.range(0,6.28),r*i.next()**.8*.8];ni(n+Math.cos(e)*a,t+Math.sin(e)*a*1.3,i.range(.9,3.6),Math.PI+i.range(-1.5,1.5))}yield}let ai=new v({uniforms:{...e.uniforms},side:2,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`attribute vec3 bed; uniform vec3 uSunDir; varying vec3 W; varying float vIn;
      void main(){ vIn = uv.x;
        vec3 a = (instanceMatrix*vec4(position, 1.)).xyz, c = instanceMatrix[3].xyz;
        float high = max(a.y - bed.x - dot(a.xz - c.xz, bed.yz), 0.);
        W = a - uSunDir*high/max(uSunDir.y - dot(uSunDir.xz, bed.yz), .16);
        W.y = bed.x + dot(W.xz - c.xz, bed.yz) + .004;
        gl_Position = projectionMatrix*viewMatrix*vec4(W, 1.);
      }`,fragmentShader:`precision highp float; varying vec3 W; varying float vIn; ${e.common}
      void main(){
        // 陽光佔全部光線的幾成，影子就擋掉幾成；已經在別的影子裡的地方不再變暗
        vec3 sun = uSunC*max(uSunDir.y, 0.)*.3183;
        float near = 1. - smoothstep(${u.map(e=>e.toFixed(1)).join()}, distance(W, cameraPosition));
        gl_FragColor = vec4(1. - sun/max(uDay, sun + .0001)*.92*near*smoothstep(0., .27, vIn)*sunlitAt(W, vec3(0., 1., 0.)), 1.);
      }`});O([function(){let e=new U,t=(t,n,r)=>{let i=-Math.sign(t)*(.74-.68*Math.abs(t)),a=Math.hypot(i,1,.2*n),o=e.vertex(t,nh(t,n),n,i/a,1/a,.2*n/a,t,n);return e.tone(o,...r,1),o},n=[.02,.26,.5,.76].map(e=>t(0,e,[1.24,1.16,1.2]));for(let r of[1,-1]){let i=rh.map(([e,n])=>t(e*r,n,[.95,.98,.9])),a=(t,n,i)=>r>0?e.tri(t,n,i):e.tri(t,i,n),[o,s]=[0,0];for(;o<n.length-1||s<i.length-1;)s===i.length-1||o<n.length-1&&(o+1)/n.length<(s+1)/i.length?a(n[o],n[++o],i[s]):a(n[o],i[s+1],i[s++])}let r=[dp(0,0,.06),dp(0,-.12,-.2),th];for(let t of[dp(.026,0,0),dp(0,.026*.7,-.026*.7)]){let n=r.map(n=>[n.clone().add(t),n.clone().sub(t)].map(t=>{let n=e.vertex(t.x,t.y,t.z,0,.8,.6,9,9);return e.tone(n,1.9,1.02,1.3,.75),n}));for(let t=0;t<r.length-1;t++)e.tri(n[t][0],n[t][1],n[t+1][0]),e.tri(n[t][1],n[t+1][1],n[t+1][0])}return e}()],X(e,{both:!0,thin:!0,rough:.48,tinted:!0,coat:`vein`}),q,{cast:!1,thin:[function(){let e=new U,[t,n]=[e.vertex(0,0,0,0,1,0,9,9),e.vertex(0,0,.74,0,1,0,9,9)];for(let r of[t,n])e.tone(r,1.05,1.03,1.02,1);for(let r of[-1,1]){let[i,a,o]=[[.38,.1],[.52,.55],[.26,1]].map(([t,n])=>e.vertex(t*r,nh(t,n),n,-.5*r,.86,0,9,9));for(let t of[i,a,o])e.tone(t,.97,.99,.93,1);for(let[s,c,l]of[[t,a,i],[t,n,a],[n,o,a]])r>0?e.tri(s,c,l):e.tri(s,l,c)}return e}()],reach:{high:6,mid:5,low:4}[o],shade:[ai,ih(`leaf`,!c)],limit:c?60:1/0,sparse:c?{from:13,wide:1.75,tall:1.75}:void 0}),yield,O([function(e){let t=new U,n=[[.05,-.2,.1,.17,.04],[.08,0,.15,.12,.09],[.085,.02,.2,.03,.24],[.13,.34,.24,.035,.27],[.31,.54,.42,.11,.43],[.52,.6,.5,.17,.5],[.63,.56,.58,.25,.58]],r=e?n.filter((e,t)=>t>1&&t!==5):n,i=e?20:30,a=r.map(([e,n,r,a,o])=>Array.from({length:i+1},(c,l)=>{let u=l/i*6.2832,d=Y(.1,.6,e),f=1+.05*d*Math.cos(u*5),p=t.vertex(Math.cos(u)*e*f,n+.035*d*Math.cos(u*10+1),Math.sin(u)*e*f,-Math.cos(u)*.4,.88,-Math.sin(u)*.4),m=s(1,s(.5,1,Y(.1,.55,Math.abs(Math.sin(u*2.5)))),d);return t.tone(p,r*m,a*m*m,o*m,n<.3?.55:1),p}));for(let e=0;e<r.length-1;e++)for(let n=0;n<i;n++)t.tri(a[e][n],a[e][n+1],a[e+1][n]),t.tri(a[e][n+1],a[e+1][n+1],a[e+1][n]);return t.tube([dp(0,-.15,0),dp(.07,-.8,.03),dp(0,-1.5,0)],.035,3,`#5f7a35`,!1),t}(c)],X(e,{both:!0,thin:!0,rough:.7,tinted:!0}),J,{cast:!1,shade:[ai,ih(`bloom`,!c)],...c?{thin:[function(){let e=new U,t=e.vertex(0,.5,0,0,1,0);e.tone(t,.24,.035,.27,1);let n=Array.from({length:8},(t,n)=>{let r=e.vertex(Math.cos(n*.7854)*.6,.56,Math.sin(n*.7854)*.6,0,1,0);return e.tone(r,.5,.16,.5,1),r});return n.forEach((r,i)=>e.tri(t,n[(i+1)%8],r)),e}()],reach:5,limit:60}:{}});let oi=X(e,{rough:.8}),si=[...lr.values()].filter(e=>e.triangles).map(e=>{let t=c?rn(e.mesh(oi,!1),6,12,14):e.mesh(oi,!1);return t.geometry.computeBoundingSphere(),t.userData.later=!0,n.add(t),S+=e.triangles,{mesh:t,ball:t.geometry.boundingSphere}});return{group:n,solids:r,near:(e,t)=>{let n=!t;for(let{pair:r,shadow:i}of D)r.update(e,t),r.far&&(r.far.castShadow=n&&i);for(let{mesh:t,ball:n}of si)t.visible=Math.hypot(e.x-n.center.x,e.z-n.center.z)-n.radius<14;for(let t of T){let r=Math.hypot(e.x-t.at.x,e.z-t.at.z)-t.r,i=r<(c?2:4);t.under&&(t.under.visible=r<10),t.far&&(t.near.visible=i,t.far.visible=!i,t.far.castShadow=n&&t.shadow),t.near.castShadow=t.shadow&&(n||r<4)}},triangles:S,flowers:J.map(e=>dp(e.x,e.y??0,e.z)),dispose:()=>[ln,nt,rt,W].forEach(e=>e?.dispose())}}var sh=new Map;function ch(e,t,n,r=0){let i=I(e);sh.has(n)||sh.set(n,function(e){let t=(1+Math.sqrt(5))/2,n=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],r=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]],[i,a]=[[],[]],o=new Map,s=e=>{let t=Math.hypot(e[0],e[1],e[2]),n=e.map(e=>e/t),r=n.map(e=>Math.round(e*5e3)).join();return o.has(r)||(o.set(r,i.length),i.push(n)),o.get(r)};for(let[t,i,o]of r){let r=(r,a)=>s([0,1,2].map(s=>n[t][s]+((n[i][s]-n[t][s])*r+(n[o][s]-n[t][s])*a)/e));for(let t=0;t<e;t++)for(let n=0;n<e-t;n++)a.push(r(t,n),r(t+1,n),r(t,n+1)),n<e-t-1&&a.push(r(t+1,n),r(t+1,n+1),r(t,n+1))}return{dirs:i,index:a}}(n));let{dirs:a,index:o}=sh.get(n),c=[[i.range(-.2,.2),1,i.range(-.2,.2),1]],l=5+Math.floor(i.next()*3),u=i.range(0,6.2832);for(let e=0;e<l;e++){let t=u+(e+i.range(-.3,.3))/l*6.2832;c.push([Math.cos(t),i.chance(.3)?i.range(.35,.8):i.range(-.12,.22),Math.sin(t),i.range(.74,1)])}for(let e of c){let t=Math.hypot(e[0],e[1],e[2]);e[0]/=t,e[1]/=t,e[2]/=t}let d=i.range(7,12),f=i.range(.62,.95),p=new Float32Array(a.length*3);a.forEach(([n,i,a],o)=>{let l=0;for(let[e,t,r,o]of c)l+=Math.max(0,(n*e+Math.max(i,-.1)*t+a*r)/o)**d;let u=Math.min(1.5,l**(-1/d))*(i<0?s(1,.86,-i):1),[m,h,g]=[n*u,i*u,a*u],[_,v]=[x(m*1.5+e,h*1.5,g*1.5)-.5,x(m*4.3,h*4.3+e,g*4.3)-.5],y=1+_*.34+v*.1,b=(i>0?h*t:h*t*.55)*(1+_*.3);if(r){let t=(b+.14*m+.05*g)/r+_*1.1+40,[n,a]=[Math.floor(t),t-Math.floor(t)],o=t=>x(t*7.7+e,3.3,9.1)-.5;y+=.42*s(o(n),o(n+1),Y(.7,1,a))*(1-.7*Math.max(0,i))+(x(m*9.1,b*9.1+e,g*9.1)-.5)*.07}p[o*3]=m*y,p[o*3+1]=b,p[o*3+2]=g*y*f});let m=-t*.55*.55,h=[];for(let e=0;e<o.length;e+=3)[0,1,2].some(t=>p[o[e+t]*3+1]>m)&&h.push(o[e],o[e+1],o[e+2]);let g=[...new Set(h)],_=new Map(g.map((e,t)=>[e,t]));return{floor:m,position:Float32Array.from(g.flatMap(e=>[p[e*3],p[e*3+1],p[e*3+2]])),index:h.map(e=>_.get(e))}}function lh(e,t){let n=new Float32Array(e.length);for(let r=0;r<t.length;r+=3){let[i,a,o]=[t[r]*3,t[r+1]*3,t[r+2]*3],[s,c,l]=[e[a]-e[i],e[a+1]-e[i+1],e[a+2]-e[i+2]],[u,d,f]=[e[o]-e[i],e[o+1]-e[i+1],e[o+2]-e[i+2]],p=[c*f-l*d,l*u-s*f,s*d-c*u];for(let e of[i,a,o])for(let t=0;t<3;t++)n[e+t]+=p[t]}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2])||1;for(let r=0;r<3;r++)n[e+r]/=t}return n}var uh=-1;function*dh(e,t,n){let[r,i]=[[],[]];for(let[a,o]of e.entries()){let c=ch(a*5.17+11,o.tall/o.r,Math.max(2,Math.round(o.r*1.08/t)),o.layer/o.r),[l,u,d]=[Math.cos(o.turn),Math.sin(o.turn),n.position.length/3],f=e.filter(e=>e!==o&&e.stack===o.stack&&Math.hypot(e.x-o.x,e.z-o.z)<(e.r+o.r)*1.5),p=0;for(let e=1;e<c.position.length;e+=3)p=Math.max(p,c.position[e]);let m=[];for(let e=0;e<c.position.length;e+=3){let[t,r]=[c.position[e]*o.r,c.position[e+2]*o.r],[i,a,d]=[o.x+t*l+r*u,o.base+c.position[e+1]*o.r,o.z+r*l-t*u];m.push(i,a,d);let h=1;for(let e of f)h*=s(1,Y(.72,1.42,Math.hypot((i-e.x)/e.r,(d-e.z)/e.r,Math.max(0,a-e.base)/e.tall)),.8);let g=o.tint*s(.5,1,h);n.tone.push(g,g,g,s(.3,1,h));let _=Math.hypot(i-o.x,d-o.z),v=.75*(p-c.position[e+1])*o.r*Y(0,.45*o.r,_)/Math.max(_,.001);n.uv.push((i-o.x)*v,(d-o.z)*v)}for(let e of m)n.position.push(e);for(let e of lh(m,c.index))n.normal.push(Math.round(e*127));for(let e=0;e<c.index.length;e+=3){let t=[c.index[e],c.index[e+1],c.index[e+2]];if(!t.every(e=>m[e*3+1]<uh)){for(let e of t)r.push(d+e);i.push(o.stack)}}yield}return{index:r,stack:i}}var eg=`{
  vec3 was = normalize(vFace), dx_ = dFdx(W), dy_ = dFdy(W); float steep = 1. - abs(was.y), dist = distance(cameraPosition, W);
  // 頂面的座標：順著弧度往下披（lumps 的 uv）
  vec2 lap = W.xz + vAt, lx_ = dFdx(lap), ly_ = dFdy(lap);
  // 雜訊用斜著切的平面取，繞過稜角也不會斷開
  vec4 m2 = texture2D(tMix, W.xz*.137 + W.y*vec2(.10, -.08) + .31), m3 = texture2D(tMix, W.xz*.61 + W.y*vec2(.43, -.37));
  float k0 = texture2D(tMix, W.xz*.29 + W.y*vec2(.19, -.24) + .13).b, big = dot(texture2D(tD, W.xz*.083 + W.y*vec2(.05, -.06) + .4).rgb, vec3(7.7));
  vec3 c = albedo/max(vTone.rgb, vec3(.01)); float lum = dot(c, vec3(7.7));
  // 跟腳下的平台同一種岩面（surface.ts 的 crustAt），每一面照自己的方向貼
  vec3 w_ = pow(abs(was), vec3(6.)); w_ *= step(vec3(.08), w_/(w_.x + w_.y + w_.z)); w_ /= w_.x + w_.y + w_.z; float which_ = m2.b*.6 + m3.b*.4, h_ = 0.; vec3 b_ = vec3(0.);
  if(w_.x > 0.){ vec3 t = crustAt(vec2(W.z, -W.y), vec2(dx_.z, -dx_.y), vec2(dy_.z, -dy_.y), which_, dist); h_ += t.z*w_.x; b_ += vec3(0., t.y, -t.x)*w_.x; }
  if(w_.y > 0.){ vec3 t = crustAt(lap, lx_, ly_, which_, dist); h_ += t.z*w_.y; b_ -= vec3(t.x, 0., t.y)*w_.y; }
  if(w_.z > 0.){ vec3 t = crustAt(vec2(W.x, -W.y), vec2(dx_.x, -dx_.y), vec2(dy_.x, -dy_.y), which_, dist); h_ += t.z*w_.z; b_ += vec3(-t.x, t.y, 0.)*w_.z; }
  // 陡的那一面幾乎貼著看過去，貼圖會壓成一條一條直的紋。真的石頭這時候只看得到大塊的明暗，所以花紋與凹凸都收小
  vec3 real_ = cross(dx_, dy_); real_ = dot(real_, real_) > 0. ? normalize(real_) : was;
  float graze = 1. - .8*smoothstep(.25, .55, 1. - abs(real_.y))*(1. - smoothstep(.06, .42, abs(dot(real_, cameraPosition - W))/dist)); h_ = mix(.85, h_, graze);
  c = crustOf(h_, smoothstep(.52, .70, k0*.6 + m3.b*.4), m2.b)*mix(.75, 1.2, smoothstep(.5, 1.5, big))*mix(1., clamp(lum, .5, 1.7), .3*graze); N = normalize(mix(was, N, graze) + b_*.8*graze); gRough = mix(.95, gRough, graze);
  // 頂上曬乾了，留著一點鹽，有的地方長了一塊橘色的地衣
  c = mix(c, vec3(.20, .185, .16)*(.6 + .8*m3.a), .35*smoothstep(.55, .8, m2.b + (m3.a - .5)*.35)*smoothstep(.6, .95, W.y));
  c = mix(c, vec3(.17, .082, .030)*(.5 + m3.a), .5*smoothstep(.56, .70, k0*.6 + m3.b*.4)*smoothstep(1.0, 1.3, W.y)*smoothstep(.55, .25, steep));
  // 岩層：側面一道一道水平的溝，斷斷續續，溝的上緣朝下、下緣朝上。旁邊的石塊也在同一個高度，看得出本來是同一片
  float u = W.y*7. + m2.b*2.6 + m3.b*.9, v_ = fract(u), line = smoothstep(.72, .97, abs(v_ - .5)*2.)*(1. - smoothstep(.2, .7, fwidth(u)))*smoothstep(.10, .42, steep)*smoothstep(.36, .56, k0);
  c *= 1. - .58*line; N = normalize(N + vec3(0., (v_ > .5 ? -1. : 1.)*line*.5, 0.));
  // 裂縫
  float crack = 1. - smoothstep(0., .008 + dist*.0016, abs(k0 - .5));
  c *= 1. - .6*crack*smoothstep(.38, .56, m3.b)*(1. - smoothstep(14., 26., dist));
  // 靠近水的地方是濕的、黑的，再低一點長著青苔
  float wet_ = smoothstep(1., .42, W.y + (m3.b - .5)*.35);
  c = mix(c, c*vec3(.62, .84, .30)*1.5, .8*smoothstep(.5, .16, abs(W.y - .3))*smoothstep(.45, .7, m2.b)*(1. - steep));
  albedo = c*vTone.rgb*mix(1., .60, wet_); gRough = mix(gRough, .34, wet_*.8);
  // 泡在水裡的那一截慢慢變成海底的沙色，不然隔著清水看得到一塊藍藍的底座
  float buried = smoothstep(-.10, -.45, W.y + (m3.b - .5)*.6); albedo = mix(albedo, vec3(.111, .084, .050)*(.7 + .6*m3.a), buried); N = normalize(mix(N, vec3(0., 1., 0.), buried*.7)); }`,tg=[{stacks:[0,1],x:-11,z:18,within:26},{stacks:[2],x:-11.4,z:4.6,within:25},{stacks:[3],x:-16.4,z:-7,within:29},{stacks:[4],x:-24,z:11,within:36},{stacks:[5],x:-28.5,z:-13,within:41},{stacks:[6],x:-19.5,z:29,within:26}];function*ng(e,t,n){let r=new ci,i=[],o=e.quality===`high`,c=e.quality===`low`,{meshes:l}=t.header,d={},f=I(31),p=(e,t)=>{let n={turn:f.next()*6.28,size:1,...t},r=d[e]??=[];c&&!n.block&&(e===`pebbles`||n.y!==void 0&&n.size<.8&&r.length%2)||(r.push(n),n.block&&i.push({x:n.x,z:n.z,r:n.block}))},h={},g=(e,r)=>{let i=n.height(e.x,e.z)-(e.sink??0),a=new dc().setFromEuler(new ne(0,e.turn,0)),o=e.size;if(!r.startsWith(`bould`))return[i,a];let s=new V(n.height(e.x-o,e.z)-n.height(e.x+o,e.z),o*2,n.height(e.x,e.z-o)-n.height(e.x,e.z+o)).normalize();a.premultiply(new dc().slerp(new dc().setFromUnitVectors(new V(0,1,0),s),Math.min(.7,.26/Math.max(Math.acos(s.y),.01))));let c=(h[r]??=function(e){let t=e.getAttribute(`position`),n=Array.from({length:36},()=>[]);for(let r of new Set(Array.from(e.index.array)))n[Math.floor((Math.atan2(t.getZ(r),t.getX(r))/(Math.PI*2)+1)*36)%36].push(new V().fromBufferAttribute(t,r));return n.filter(e=>e.length).map(e=>{let t=Math.max(...e.map(e=>Math.hypot(e.x,e.z)));return e.filter(e=>Math.hypot(e.x,e.z)>t*.86).reduce((e,t)=>t.y<e.y?t:e)})}(t.geometry(l[r]))).map(t=>{let r=t.clone().multiply(new V(o,o*(e.tall??1),o)).applyQuaternion(a);return i+r.y-n.height(e.x+r.x,e.z+r.z)}).sort((e,t)=>t-e);return[i-Math.min(Math.max(0,c[Math.min(4,c.length-1)]+o*.04),o*.6),a]},_=[[-1.35,-.09],[1.95,.25]],v=e=>{let[t,r]=_.map(([t])=>n.height(e.x+Math.cos(e.turn)*t*e.size,e.z-Math.sin(e.turn)*t*e.size)),i=_[1][0]-_[0][0],a=Math.atan2(r-t,i*e.size)-Math.atan2(_[1][1]-_[0][1],i);return[t-(e.sink??0)-e.size*(Math.sin(a)*_[0][0]+Math.cos(a)*_[0][1]),new dc().setFromEuler(new ne(0,e.turn,a))]},y=[],b=(e,t,r,a=!1,o=0)=>{let s={x:e,z:t,r,tall:o||r*f.range(.45,.9),turn:f.range(0,6.28),tint:f.range(.84,1.14)};n.height(e,t)<.24||[0,1,2,3].some(i=>n.height(e+Math.cos(i*1.571)*r*.8,t+Math.sin(i*1.571)*r*.8)<-.12)||(y.push(s),a&&i.push({x:e,z:t,r:r*.85}))},x=(e,t,n,r=!1)=>{b(e,t,n,r);for(let r=0,i=f.range(0,6.28);r<3;r++,i+=f.range(1.2,2.6)){let[r,a]=[n*f.range(.3,.62),n*f.range(.85,1.3)],o=[e+Math.cos(i)*a,t+Math.sin(i)*a];dr.every(e=>ei(e,...o)>1.5)&&b(...o,r)}};for(let e=0;e<30;e++){let t=1.5+e/30*4.6,r=f.range(.28,.5),i=1.12,a=()=>[-4.2+Math.cos(t)*9.2*i,31.4+Math.sin(t)*7.4*i];for(;i>.8&&n.height(...a())<r;)i-=.02;let[o,s]=a(),c=f.range(.42,.98);i<=.8||s>41||cn(s)-o<1||x(o,s,c,!0)}for(let e=0;e<30;e++){let[e,t]=[f.range(-12,3.4),f.range(24.4,38.6)];dr.some(n=>ei(n,e,t)<1.75)||Math.hypot(e+4.7,t-33)<1.9||Math.hypot((e+4.2)/9.2,(t-31.4)/7.4)>.95||b(e,t,f.range(.1,.32))}for(let[e,t,n]of[[-9.6,30.6,.62],[-1.2,30.8,.44],[-6.2,36.6,.55],[-9.2,36,.6],[-1.6,36.9,.4],[-10.6,27.6,.7],[-3.4,26.8,.6],[1.3,33.8,.36]])x(e,t,n,!0);for(let[e,t,n]of[[-7.1,31.1,.4],[-3.4,29.4,.34],[-6.4,29.2,.3],[-3.7,31.3,.18]])b(e,t,n,!0);for(let e=0;e<40;e++){let[e,t,n]=[f.range(-12.5,3.6),f.range(24.2,38.8),f.range(.5,1.15)];dr.some(r=>ei(r,e,t)<1.35+n*.9)||Math.hypot(e+4.7,t-33)<1.7+n||Math.hypot((e+4.2)/9.2,(t-31.4)/7.4)>.97||ua.some(r=>Math.hypot(r.x-e,r.z-t)<n+.7)||b(e,t,n,!1,f.range(.09,.2))}for(let e of ua)e.kind===`rock`&&e.z>20&&b(e.x,e.z,.42);p(`cliff2`,{x:-6.6,z:-52.9,y:-.35,size:.56,tall:1.32,turn:.02,tint:.86}),p(`cliff4`,{x:-41.2,z:-78.7,y:-1.2,size:.56,tall:1.6,turn:-.56,tint:.8});for(let[e,t,n]of[[6,-51.2,.7],[12.3,-60.2,.55],[7.2,-51.6,.42]])p(`bould4`,{x:e,z:t,size:n,sink:n*.3,tint:.8,block:n*.95});for(let[e,t,n,r,i]of[[-14.2,51.6,1.1,.5,1.16],[-34.4,51.9,.9,.52,1.18]])p(`cliff2`,{x:e,z:t,y:n,size:r,tall:i,turn:Math.PI,tint:1.4,open:.85});p(`cliff2`,{x:-56,z:58.4,y:-.6,size:.62,tall:1.5,turn:-2.55,tint:.86});for(let[e,t,n,r]of[[5.4,-49.9,.9,`bould4`],[3.4,-48.9,.62,`bould3`],[-.6,-49.4,1.05,`bould4`],[-4,-48.4,.9,`bould3`],[-8.6,-49.6,1.25,`bould4`],[-13.4,-51.4,1.3,`bould3`],[-17.4,-53.6,1.4,`bould4`],[1.2,-47.4,.4,`bould4`]])p(r,{x:e,z:t,size:n,sink:n*.24,tint:t<-50?.62:.7,block:cn(t)-e<1?n*.95:void 0});p(`bould4`,{x:J.x,z:J.z,y:J.y-.67176+.03,size:.36,turn:.4,tint:.5,block:.42});for(let[e,t,n]of[[-12.6,-62.2,.3],[-7.6,-62.1,.26],[-4.4,-61.2,.22],[-13.2,-57.4,.34],[-6.8,-57.4,.28],[-1.2,-60.4,.2]])p(`bould3`,{x:e,z:t,size:n,sink:n*.25,tint:.46,block:n*1.2});for(let[e,t,n]of[[16.9,-52.2,.52],[17.6,-57.6,.8],[11.4,-61.4,.6],[7.9,-72.8,.62],[-1.6,-77.6,.5],[-8.7,-83.9,.72],[16.4,45.6,.42],[6.2,47.6,.6],[10.4,38.2,.36],[5.2,38.8,.55]])p(f.chance(.5)?`bould4`:`bould3`,{x:e,z:t,size:n,sink:n*.2,tint:.92,block:n*.95});for(let[e,t,n]of[[7.4,24.2,.8],[9.6,21.6,.55],[6.2,-46.4,.8],[2.8,-45.2,.7],[9.8,-48.4,.6],[16.9,-21.4,.42]])p(`pebbles`,{x:e,z:t,size:n,y:-.055*n,tint:.86,tall:.8});p(`trunk`,{x:16.6,z:-28.4,size:.86,sink:.09,turn:-1.04,tint:1.25,block:.36}),i.push({x:17.2,z:-27.4,r:.3},{x:16,z:-29.4,r:.3}),p(`trunk`,{x:14.5,z:14.6,size:.52,sink:.06,turn:2.35,tint:1.3,block:.3}),yield;let S=(t,n=1)=>X(e,{maps:e.maps.extra,by:`scan`,rough:.88,tide:!0,grain:.9,spin:t,moss:n,wash:[1.08,1,.86,.16]}),C={cliff2:X(e,{maps:e.maps.cliff2,by:`scan`,rough:.92,tide:!0,grain:.45,spin:c}),cliff4:X(e,{maps:e.maps.cliff4,by:`scan`,rough:.92,tide:!0,grain:.45,spin:c}),extra:S(c)},[w,T,D,O,k]=[new E,new dc,new ne,new V,new V],A=[],j=new Map,M=0,ee=Object.entries(d).flatMap(([e,t])=>[0,1,2,3,4,5].map(n=>[e,n,t.filter(t=>((e,t)=>c||t===`pebbles`?0:e.z>47?5:e.z>19?e.x<-15?0:1:e.z>-30?2:e.z>-57?3:4)(t,e)===n)]));for(let[e,i,u]of ee){if(!u.length)continue;yield;let d=l[e],f=new Float32Array(u.length*4),p=u.map((t,r)=>{let[i,a]=e===`trunk`?v(t):t.y===void 0?g(t,e):[t.y,T.setFromEuler(D.set(0,t.turn,0))],[o,c]=[t.tint??1,ia(t.x,t.z)];return f.set([o,o*.985,o*.97,c<1?s(.1,.6,c):t.open??Math.min(1,.35+.65*n.sky(t.x,t.z))],r*4),w.clone().compose(k.set(t.x,i,t.z),a,O.set(t.size,t.size*(t.tall??1),t.size))});if(e===`pebbles`){let e=t.geometry(d,o?d.index:d.indexLow),i=rn(new a(ag(an(p.map((t,n)=>({geometry:e,matrix:t,tone:f.subarray(n*4,n*4+4)}))),n),S(!0,.28)));i.castShadow=i.receiveShadow=!0,r.add(i);continue}let m=C[d.set],h=i===1||i===3||i===4||e===`trunk`;if(o&&h&&d.indexLow){let e=new eu(p,[`tone`,4,f],13,{geometry:t.geometry(d),material:m},{geometry:t.geometry(d,d.indexLow),material:m});for(let t of e.meshes)t.castShadow=!0;A.push(e),r.add(...e.meshes),M+=d.indexLow.count/3*u.length;continue}let _=t.geometry(d,(c?d.indexTiny:void 0)??(o&&h?d.index:d.indexLow??d.index));if(M+=_.index.count/3*u.length,c){j.set(m,[...j.get(m)??[],...p.map((e,t)=>({geometry:_,matrix:e,tone:f.subarray(t*4,t*4+4)}))]);continue}let y=new oe(_,m,u.length);p.forEach((e,t)=>y.setMatrixAt(t,e)),_.setAttribute(`tone`,new et(f,4)),y.castShadow=y.receiveShadow=!0,y.computeBoundingSphere(),r.add(y)}for(let[e,t]of j){yield;let n=rn(new a(an(t),e));n.castShadow=n.receiveShadow=!0,r.add(n)}yield,n.crowd(y);let N=function(e,t,n){let[r,i,a,o,c]=[[],[],[],[],[]];for(let[l,u]of e.entries()){let e=Math.min(3,(u.r>.5?0:u.r>.36?1:u.r>.13?2:3)+ +(u.tall<u.r*.3)),d=ch(l*7.31+3,u.tall/u.r,(n?[5,4,3,2]:[11,8,6,4])[e]),[f,p,m,h]=[Math.cos(u.turn),Math.sin(u.turn),t.height(u.x,u.z),Math.min(1,.35+.65*t.sky(u.x,u.z))],g=r.length/3,_=0;for(let e=1;e<d.position.length;e+=3)_=Math.max(_,d.position[e]);let v=[];for(let e=0;e<d.position.length;e+=3){let[n,r]=[d.position[e]*u.r,d.position[e+2]*u.r],[i,c]=[u.x+n*f+r*p,u.z+r*f-n*p],l=Math.min(1,Math.max(0,d.position[e+1]/d.floor));if(l>0){let e=m-t.height(i,c),n=Y(0,.3*u.r,e+d.floor*u.r),r=Y(0,.22*u.r,e),a=1+l*(.2*n+.24*r);[i,c]=[u.x+(i-u.x)*a,u.z+(c-u.z)*a]}let g=Math.max(0,m+d.floor*u.r-(t.height(i,c)-.03)),y=d.position[e+1]<=d.floor+1e-5?Math.min(m+d.position[e+1]*u.r,t.height(i,c)-.03):m+d.position[e+1]*u.r-g*l;v.push(i,y,c);let b=Y(-.06*u.r-.02,.4*u.r+.04,y-t.height(i,c)),x=u.tint*s(.62,1,b);a.push(x,x,x,h*s(.3,1,b));let S=Math.hypot(i-u.x,c-u.z),C=.75*(_-d.position[e+1])*u.r*Y(0,.45*u.r,S)/Math.max(S,.001);o.push((i-u.x)*C,(c-u.z)*C)}for(let e of v)r.push(e);for(let e of lh(v,d.index))i.push(Math.round(e*127));for(let e of d.index)c.push(g+e)}let l=new m;return l.setAttribute(`position`,new u(new Float32Array(r),3)),l.setAttribute(`normal`,new u(new Int8Array(i),3,!0)),l.setAttribute(`tone`,new u(new Float32Array(a),4)),l.setAttribute(`uv`,new u(new Float32Array(o),2)),l.setIndex(c),l}(y,n,c);yield,M+=N.index.count/3;let P=X(e,{maps:e.maps.rock,by:`tri`,scale:2.7,bump:1.1,drape:!0,key:`stone`,extra:eg}),re=rn(new a(N,P));re.castShadow=re.receiveShadow=!0,r.add(re),yield;let{geometry:ie,coarse:ae}=yield*ig(c);yield;let F=rn(new a(ie,P),10,20,1/0,ae);return F.castShadow=F.receiveShadow=!0,r.add(F),{group:r,solids:i,triangles:M,sea:F,awash:()=>rg(F,re),near:e=>A.forEach(t=>t.update(e))}}function*rg(...e){for(let{geometry:t}of e){let e=t.getAttribute(`position`);for(let t=0;t<e.count;t++)e.getY(t)>-.15&&e.getY(t)<.6&&(yield[e.getX(t),e.getZ(t)])}}function*ig(e){let t=function(){let e=I(71);return ti.flatMap((t,n)=>{let r=[],i=(i,a,o,s)=>{r.push({stack:n,base:-.55,x:t.x+Math.cos(i)*a,z:t.z+Math.sin(i)*a,r:o,tall:s- -.55,turn:.6+n*.35+e.range(-.5,.5),tint:e.range(.86,1.1),layer:e.range(.34,.52)})},a=e.range(0,6.28);i(a,t.r*.12,t.r*e.range(.56,.64),t.y),i(a+1.9+e.range(-.3,.3),t.r*.55,t.r*e.range(.42,.5),t.y*e.range(.68,.86)),i(a+4.2+e.range(-.3,.3),t.r*.58,t.r*e.range(.4,.48),t.y*e.range(.5,.7));for(let n=0;n<4;n++)i(a+.9+n*1.57+e.range(-.35,.35),t.r*e.range(.78,.98),t.r*e.range(.22,.32),Math.max(.3,t.y*e.range(.2,.46)));for(let n=0;n<6;n++)i(a+n*1.05+e.range(-.4,.4),t.r*e.range(1.02,1.32),t.r*e.range(.09,.17),e.range(.06,.38));return r})}(),n={position:[],normal:[],tone:[],uv:[]},[r,i]=[yield*dh(t,e?.25:.15,n),yield*dh(t,e?.46:.3,n)],a=e=>tg.findIndex(t=>t.stacks.includes(e)),o=new m;return o.setAttribute(`position`,new u(new Float32Array(n.position),3)),o.setAttribute(`normal`,new u(new Int8Array(n.normal),3,!0)),o.setAttribute(`tone`,new u(new Float32Array(n.tone),4)),o.setAttribute(`uv`,new u(new Float32Array(n.uv),2)),o.setIndex(r.index),{geometry:o,coarse:{index:i.index,lot:Uint8Array.from(i.stack,a),fine:Uint8Array.from(r.stack,a),lots:tg}}}function ag(e,t){let n=e.getAttribute(`position`),r=Float32Array.from({length:n.count},(e,t)=>n.getY(t));for(let e=0;e<n.count;e++)n.setY(e,r[e]+t.height(n.getX(e),n.getZ(e)));let i=e.index.array;return e.setIndex(Array.from(i).filter((e,t)=>[0,1,2].some(e=>r[i[t-t%3+e]]>-.01))),e}var og=e=>e===`low`?4:8;async function sg(e){let t=`./assets/regions/beach/`,n=new P,[r,i,a,o,s,...c]=await Promise.all([M(t,[`sand`,`rock`,`turf`,`planks`,`concrete`,`plaster`,`cliff2`,`cliff4`,`extra`,`props`],og(e)),ie(`${t}scans.bin`),ie(`${t}props.bin`),n.loadAsync(`${t}ripple-n.webp`),n.loadAsync(`${t}pits.webp`),...da.map(e=>n.loadAsync(`${t}sky-${e}.webp`))]);return{maps:r,scans:i,props:a,ripple:o,pits:s,photos:c}}var cg=async e=>{let t=[],n=b(e.app.stage.seat,t),r=await sg(e.quality);return e.progress(.5),await e.ready(),se(lg(e,r,t),24,n)};function*lg({app:e,quality:t,progress:n},{maps:r,scans:o,props:l,ripple:f,pits:y,photos:b},S){let{renderer:w}=e.stage,M=t===`low`;S.push(f,y,...b,...Object.values(r).flatMap(e=>[e.d,e.n]));for(let e of[f,y])e.wrapS=e.wrapT=k,e.flipY=!1,e.colorSpace=``,e.anisotropy=og(t),e.needsUpdate=!0;let ee=Object.fromEntries(da.map((e,t)=>[e,b[t]])),N=new ta(M?.8:.5,{high:4,mid:3,low:4}[t]);n(.58),yield;let P=new nc,ie=yield*tf(og(t),!M),se=function(e){let[t,n]=[ic.w*2,ic.d*2],r=new Uint16Array(t*n*2);for(let i=0;i<n;i++)for(let n=0;n<t;n++)r[(i*t+n)*2]=A.toHalfFloat(e.height(ic.x0+(n+.5)/2,ic.z0+(i+.5)/2)),r[(i*t+n)*2+1]=A.toHalfFloat(ac);let i=new h(r,t,n,O,le);return i.minFilter=i.magFilter=nt,i.needsUpdate=!0,i}(N);S.push(ie.mix,ie.rip,se),n(.64),yield;let ce={uWave:P.uniform,tMix:{value:ie.mix},tRip:{value:ie.rip},tPits:{value:y},tGround:{value:se},uPixel:{value:.001},uSpark:{value:0}},ue=cc(M?8:12),R=new C;S.push({dispose:()=>function(e){e.environment=null;let t=new Set;e.traverse(e=>{if(e instanceof a||e instanceof g){t.add(e.geometry);for(let n of[e.material].flat())t.add(n)}});for(let e of t)e.dispose()}(R)});let B=new io(ee,N,w,e.stage.quality.shadow,{glsl:ue,uniforms:ce});S.push(B),Object.assign(ce,B.uniforms);let it={light:B,uniforms:ce,common:ue,maps:r,quality:t},at=(e,t)=>(t.name=e,R.add(t),t);R.add(B.sun,B.sun.target,B.rim,B.rim.target,B.dome),yield;let ot=yield*ng(it,o,N);at(`stones`,ot.group),n(.72),yield;let ct=function(e,t,n){let r=new ci,i=0,o=(e,o,s,c)=>{let{xs:l,zs:d,y:f}=e,[p,h]=[l.length,d.length],[g,_]=[Math.ceil((p-1)/o),Math.ceil((h-1)/s)];for(let o=0;o<h-1;o+=_)for(let s=0;s<p-1;s+=g){let[v,y]=[Math.min(p-1,s+g),Math.min(h-1,o+_)],[b,x]=[v-s+1,y-o+1],S=[];for(let e=0;e<x-1;e++)for(let t=0;t<b-1;t++){let[n,r]=[s+t,o+e];if(c&&n>=c.i0&&n<c.i1&&r>=c.j0&&r<c.j1||d[r+1]<od.z&&Math.max(f[r*p+n],f[r*p+n+1],f[(r+1)*p+n],f[(r+1)*p+n+1])<od.y)continue;let[i,a,l,u]=[e*b+t,e*b+t+1,(e+1)*b+t,(e+1)*b+t+1];S.push(i,l,a,a,l,u)}if(!S.length)continue;let C=new Float32Array(b*x*3),w=new Float32Array(b*x*3),T=new Float32Array(b*x*4);for(let t=0;t<x;t++)for(let n=0;n<b;n++){let r=t*b+n;C.set([l[s+n],f[(o+t)*p+s+n],d[o+t]],r*3),w.set(e.normal(s+n,o+t),r*3),T.set(e.look(s+n,o+t),r*4)}let E=new m;E.setAttribute(`position`,new u(C,3)),E.setAttribute(`normal`,new u(w,3)),E.setAttribute(`tone`,new u(T,4)),E.setIndex(S);let D=n?rn(new a(E,t)):new a(E,t);D.receiveShadow=D.castShadow=!0,D.renderOrder=2,r.add(D),i+=S.length/3}};return o(e,n?1:4,n?1:8,e.hole),o(e.reef,1,1),{group:r,triangles:i}}(N,ad(it,f),M);at(`land`,ct.group),yield,at(`sea`,function(e,t,n){let r={high:.24,mid:.3,low:.52}[n],i={high:1,mid:1.3,low:2.5}[n],o={high:.13,mid:.17,low:.3}[n],c=[],l=[],d=(e,t,n)=>{let r=c.length/3,i=s(1,.25,Y(10,100,e));for(let r=0;r<n;r++)c.push(s(3,cn(-84+r*t),i)-e,0,-84+r*t);return r},f=(e,t,n)=>{for(let r=0;r<n-1;r++)l.push(e+r,e+r+1,t+r,e+r+1,t+r+1,t+r)},p=Math.floor(156/i)+1,h=d(150,i,p);for(let e=150;e>4.2;){e=Math.max(4.2,e-s(r,r*11,Y(18,150,e)));let t=d(e,i,p);f(h,t,p),h=t}let g=(p-1)*3+1,_=d(4.2-o,i/3,g);for(let e=0;e<p-1;e++){let[t,n]=[h+e,_+e*3];l.push(t,n+1,n,t,n+2,n+1,t,t+1,n+2,t+1,n+3,n+2)}for(let e=4.2-o;e>-1.3;){e-=o;let t=d(e,i/3,g);f(_,t,g),_=t}let y=new m;y.setAttribute(`position`,new u(new Float32Array(c),3)),y.setIndex(l);let b=new v({uniforms:{...e},transparent:!0,depthWrite:!0,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`
      precision highp float;
      uniform float uClock; varying vec3 vWorld;
      ${tc}
      ${sc}
      void main(){
        vec3 p = position;
        float s = offshoreAt(p.xz), ground = groundAt(p.xz);
        Sea e = seaAt(s, p.z);
        float y = e.h;
        // 快碎的浪往前傾；翻滾的地方高高低低
        p.x += e.lip*e.h*.85 + e.roll*e.h*.3;
        y += e.roll*(sin(p.z*1.9 + uClock*2.3 + p.x)*.045 + sin(p.z*5.1 + uClock*6.)*.03 + sin(p.z*9.7 - uClock*8.)*.018);
        float shallow = 0.;
        if(s < 3.) shallow = ground + washAt(-s, p.z, ground).thick*smoothstep(-1.1, -.1, s);
        // 沙灘上的薄水讓網格永遠浮在沙子上面一點，要不要畫由每個像素自己決定
        float d = distance(cameraPosition, vec3(p.x, y, p.z));
        y = s < 3. ? max(y, shallow + .006 + d*.0009) : y;
        vWorld = vec3(p.x, y, p.z);
        gl_Position = projectionMatrix*viewMatrix*vec4(vWorld, 1.);
      }`,fragmentShader:`
      precision highp float; varying vec3 vWorld;
      ${t}
      void main(){
        vec3 p = vWorld;
        vec2 coast = coastAt(p.xz);
        float s = offshoreAt(p.xz), ground = coast.x;
        Sea e = seaAt(s, p.z);
        Swash w = STILL;
        if(s < 3.) w = washAt(-s, p.z, ground);
        // 過了水線，那一層薄水由沙灘自己畫（land.ts），格子再細也畫不出水舌的邊
        float top = max(e.h - 1.5*reefAt(p.xz), ground + w.thick), deep = top - ground, stay = 1. - smoothstep(0., 1.1, -s), hem = hemAt(p.xz);
        if(deep < hem || stay <= 0.) discard;
        // 網格只到一百五十公尺，再過去是天空那一層畫的外海（openSea）。靠近邊緣就慢慢換成一樣的深水，不然會看到一條線
        float off = max(smoothstep(45., 135., s), smoothstep(16., 1., min(p.z + 84., 72. - p.z))*smoothstep(4., 14., s));
        deep = mix(deep, 30., off);
        vec3 to = cameraPosition - p; float dist = length(to); vec3 view = to/dist;
        float foot = dist*uPixel/sqrt(max(view.y, .03));
        float calm = mix(.3, 1., smoothstep(1., 42., s))*smoothstep(.0, .35, deep), lost;
        vec2 g = chopAt(p.xz, foot, calm, lost) + e.slope*(1. - off) + swellAt(p.xz, foot)*off;
        vec3 n = normalize(vec3(-g.x, 1., -g.y));
        float c = max(dot(n, view), .02), sh = farShade(p, vec3(0., 1., 0.), 0.);
        float F = fresnelAt(c, sqrt(lost));
        // 緊貼著石頭與堤防的水面，頭上的天被擋掉一半，映出來的也是黑黑的石頭。少了這一圈暗的，石頭像剪下來貼在水上
        gLee = s > .6 ? mix(.36, 1., smoothstep(.05, 1.25, coast.y)) : 1.;
        // 水的顏色：越深越看不到底；浪頭薄的地方光會透過來
        float murk = 1. - exp(-deep*.62);
        vec3 body = bodyAt(deep)*murk*mix(.55, 1., sh)*mix(.6, 1., gLee);
        float behind = pow(max(dot(-view, uSunDir), 0.), 3.);
        body += (uDay*vec3(.012, .10, .075) + uSunC*vec3(.010, .072, .052)*(.35 + 2.2*behind))*e.lip*smoothstep(.1, .5, e.h)*mix(.4, 1., sh);
        // 泡沫：剛碎的地方幾乎全白，往後拉開變成一片片的蕾絲，有的地方濃、有的地方已經散了
        vec2 drift = vec2(p.x*.82 + uClock*.12, p.z);
        float patch_ = texture2D(tMix, p.xz*.043 + .2).b;
        float dense = max(e.trail*mix(.42, 1.08, smoothstep(.3, .68, patch_))*mix(.78, 1., smoothstep(0., 7., s)), w.foam*mix(.62, 1.08, smoothstep(.3, .66, patch_)));
        // 浪打在石頭與水泥上：水一湧上來，四周翻起一圈白的，退下去剩幾片慢慢散掉
        float hit = 0.;
        if(coast.y < 3.2 && s > .6){
          float when = texture2D(tMix, p.xz*.027 + .6).b*11. + p.x*.31 - p.z*.17, ragged = texture2D(tMix, p.xz*.13 + uClock*.007).b;
          float slap = clamp(pow(.5 + .5*sin(uClock*1.05 - when), 2.)*.6 + smoothstep(.08, .5, e.h)*.7, 0., 1.), wide = mix(.4, 1.7, slap)*mix(.35, 1.6, ragged);
          hit = smoothstep(wide, wide*.12, coast.y)*mix(.5, 1., slap)*smoothstep(.6, 2., s);
          dense = max(dense, max(hit, smoothstep(3.2, .3, coast.y)*mix(.1, .62, smoothstep(.35, .7, patch_*.5 + ragged*.5))*smoothstep(.6, 2., s)));
        }
        // 翻滾的那一道：前緣像一排往前倒的棉花，後面拖得長短不一
        // 斜斜地取、再用大的雜訊推一下：直直取的話貼圖每一公尺多就重複一次，遠遠看過去像一排梳子的齒
        float r1 = texture2D(tMix, vec2(p.z*.17 + uClock*.05, uClock*.09 + p.x*.05 + p.z*.037)).b, r2 = texture2D(tMix, vec2(p.z*.71 - uClock*.11 + r1*1.9, e.back*.35 + uClock*.55 + p.z*.23)).b, r3 = texture2D(tMix, vec2(p.z*1.3 + r1*1.3, e.back*1.1 + uClock*1.4 + p.z*.41)).a;
        // 越靠岸越薄，後面很快就破成一片片
        float beachy = smoothstep(9., .5, s), toe = -1.05 + (r1 - .5)*.75 + (r2 - .5)*.55 + (r3 - .5)*.22, heel = mix(.75, .15, beachy) + (r1 - .42)*mix(3.2, 2., beachy) + (r2 - .5)*1.6;
        float roll = e.burst*smoothstep(toe - .10, toe + .10, e.back)*(1. - smoothstep(heel - .5, heel + .9, e.back));
        roll = clamp(roll*1.5, 0., 1.);
        // 一團一團的高低，光才打得出立體
        vec2 q1 = vec2(p.x - uClock*.6, p.z);
        float b0 = texture2D(tMix, q1*.37).b*.7 + texture2D(tMix, q1*.9).b*.3;
        vec2 puff = vec2(texture2D(tMix, (q1 + vec2(.12, 0.))*.37).b*.7 + texture2D(tMix, (q1 + vec2(.12, 0.))*.9).b*.3 - b0, texture2D(tMix, (q1 + vec2(0., .12))*.37).b*.7 + texture2D(tMix, (q1 + vec2(0., .12))*.9).b*.3 - b0)/.12;
        vec3 fn = normalize(vec3(-e.slope.x*.8 - puff.x*.55*roll, 1., -e.slope.y*.8 - puff.y*.55*roll));
        // 外海偶爾翻一下的小白浪
        float cap = smoothstep(.78, .9, texture2D(tMix, p.xz*.021 + uClock*vec2(.011, .002)).b)*smoothstep(25., 60., s)*(1. - off);
        // 走近了，翻滾的那一道也是一團團有洞的泡沫，不是一整塊白的
        float pile_ = max(roll*roll, hit*hit*.75);
        Froth fr = foamAt(drift, clamp(max(dense, roll*.9), 0., .97), pile_*.7, pile_*.5, 0., dist, sh, fn);
        float white = max(max(fr.a, roll*smoothstep(5., 12., dist)), s > 25. ? laceAt(p.xz*1.3, cap*.35)*.8 : 0.);
        if(fr.a < .001) fr.c = foamLit(drift, 1., sh, fn);
        float hide = smoothstep(3., 7., deep);
        // 翻過的水裡都是細泡，表面碎成無數的小面，太陽只映成柔柔的一片；當成平靜的水算，會從泡沫的洞裡透出一整塊刺眼的白
        lost += .02*clamp(max(dense, roll), 0., 1.);
        vec3 skin = mirrorAt(view, n, lost)*F*gLee + uSunC*glintAt(view, n, lost*2.)*sh;
        float A = 1. - (1. - F)*(1. - hide);
        vec3 col = body*(1. - F) + skin;
        // 泡沫的影子落在水底的沙上
        A = max(A, 1. - (1. - A)*(1. - fr.under*.32*sh*smoothstep(.9, .1, deep)));
        col = mix(col, fr.c*mix(1., .74 + .5*b0, roll), white); A = mix(A, 1., white);
        col += tearsAt(p.xz, max(max(e.fresh*max(roll, e.trail), w.fresh*.8)*mix(.3, 1., white), e.trail*fr.a*(.22 + .5*uSpark)));
        col += beamAt(p)*uLamp*vec3(1., .95, .82)*(.03 + white*.12)*20./(20. + distance(p.xz, uBeamAt.xz));
        // 站在岸上平平看過去，翻滾的浪頭最上面是一團團碎開的，不是一刀切齊。從高處看就看不出來
        float crest = mix(mix(-.85, .35, smoothstep(.36, .64, r2*.7 + r3*.3)), -.1, .55*smoothstep(10., 35., dist)), torn = 1. - roll*(1. - smoothstep(.06, .17, view.y))*smoothstep(crest - .10, crest + .16, e.back);
        // 只有夠高的地方才破得開：視線穿過去，要落在浪後面的海面上。低的地方穿過去是水底，會變成白沫中間一塊塊切平的黑洞
        torn = mix(1., torn, smoothstep(.02, .10, p.y - view.y/max(length(view.xz), .05)*(4.5 - min(e.back, 0.))));
        float air = exp(-uHaze*dist*.8);
        gl_FragColor = vec4(col*air + hazeAt(-view)*(1. - air)*A, A)*smoothstep(hem, hem + .016, deep)*stay*torn;
      }`}),x=new a(y,b);return x.frustumCulled=!1,x.renderOrder=8,{mesh:x,triangles:l.length/3}}(ce,ue,t).mesh);let lt=new nd(it,N,P);R.add(function(e){let t={high:4200,mid:2800,low:1120}[e.quality],n=I(55),r=new Float32Array(t*4);for(let e=0;e<t*4;e++)r[e]=n.next();let i=new m;i.setAttribute(`position`,new u(new Float32Array(t*3),3)),i.setAttribute(`seed`,new u(r,4));let a=new v({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`
      precision highp float;
      attribute vec4 seed; varying float vA; varying vec3 vStreak; varying vec3 W; uniform float uClock, uPixel;
      __WAVE__
      void main(){
        // 水花是一束一束噴起來的：同一束的從同一個地方、同一個時候出來，各自飛得有快有慢。每一束屬於某一道浪、某一段海灘，隔一小段時間換個地方再噴
        float tuft = floor(seed.w*${t/14}.), own = fract(seed.w*${t/14}.);
        vec3 c = fract(sin(vec3(tuft*12.9898, tuft*39.346, tuft*73.156) + vec3(1., 5., 9.))*43758.5453);
        int k = int(floor(c.x*7.999)); vec4 w = uWave[k];
        float span = .55 + c.y*.5, cycle = uClock/span + c.z*17., life = fract(cycle), turn = floor(cycle);
        vec2 h = fract(sin(vec2(turn*12.9898 + tuft*78.233, turn*39.346 + tuft*11.135))*43758.5453);
        // 只在玩家附近那一段海灘噴，遠的看不到
        float z = cameraPosition.z + (h.x - .5)*56.;
        float tau = life*span, a = w.x + lagAt(z, w.w).x + tau;
        float root = .5*(a + 2.*${Math.sqrt(10/.4455).toFixed(5)});
        float s = 0.4455*root*root - 10.;
        float cap = .62*(.25 + .0455*max(s, 0.)), H = w.y*crestAt(z, w.w);
        float brk = smoothstep(.9, 1.5, H/cap)*step(.6, a)*step(s, 60.)*smoothstep(-.2, 2.5, s);
        float crest = min(H, cap);
        // 快的少、慢的多，尾巴才拉得開
        vec3 v0 = vec3(1.2 + 2.2*own, (.7 + 2.3*seed.y*seed.y)*sqrt(crest)*1.35, (seed.z - .5)*1.5);
        vec3 p = vec3(shoreX(z) - s + (h.y - .35)*.4 + (seed.x - .5)*.25 + v0.x*tau, crest*.82 + v0.y*tau - 4.9*tau*tau, z + (seed.z - .5)*.7 + v0.z*tau);
        W = p; vA = brk*(1. - life*life)*step(-.05, p.y);
        vec4 v = viewMatrix*vec4(p, 1.);
        gl_Position = projectionMatrix*v;
        // 水滴一兩公分，飛得快，看到的是短短一條線
        vec2 way = (mat3(viewMatrix)*vec3(v0.x, v0.y - 9.8*tau, v0.z)).xy*.021;
        float one = uPixel*max(-v.z, .3), drop = mix(.007, .034, seed.y*own*own)*(1. + .8*life), fat = max(drop, one*1.15), long_ = fat + length(way);
        // 細到不滿一個像素的，畫成一個像素、淡一點。飛到眼前的不畫：一兩公分的水滴貼近了看，會變成一顆顆白色的藥丸
        vA *= min(drop/fat, 1.)*smoothstep(2., 4.5, -v.z); vStreak = vec3(way/max(length(way), 1e-4), long_/fat);
        gl_PointSize = vA > .01 ? clamp(long_/one, 1., 60.) : 0.;
        if(vA <= .01) gl_Position = vec4(2., 2., 2., 1.);
      }`.replace(`__WAVE__`,function(e){let t=e.indexOf(`uniform vec4 uWave`);return e.slice(t,e.indexOf(`struct Swash`))}(e.common)),fragmentShader:`precision highp float; varying float vA; varying vec3 vStreak; varying vec3 W; ${e.common}
      void main(){
        // 沿著飛的方向拉長，兩頭是圓的
        vec2 q = (gl_PointCoord*2. - 1.)*vec2(1., -1.); q = vec2(dot(q, vStreak.xy), dot(q, vec2(-vStreak.y, vStreak.x)))*vStreak.z;
        q.x = max(abs(q.x) - vStreak.z + 1., 0.); float d = dot(q, q); if(d > 1.) discard;
        float a = (1. - d)*vA*.8;
        float behind = pow(max(dot(normalize(W - cameraPosition), uSunDir), 0.), 8.);
        vec3 c = uDay*.95 + uSunC*behind*.35 + tearsAt(W.xz, 1.6);
        gl_FragColor = vec4(airAt(c, W)*a, a);
      }`}),o=new g(i,a);return o.frustumCulled=!1,o.renderOrder=9,o}(it),...lt.meshes),yield,at(`cave`,function(e,t,n){let r=new ci,[i,a]=e.quality===`low`?[60,28]:[84,32],o=new U,s=[],c=[],l=q.path;for(let e=0;e<=i;e++){let t=-.25+e/i*(l.length-.8),n=Math.max(0,Math.min(l.length-2,Math.floor(t))),r=t-n,[o,s]=[l[n][0]+(l[n+1][0]-l[n][0])*r,l[n][1]+(l[n+1][1]-l[n][1])*r],[u,d]=[Math.max(0,t-.5),Math.min(l.length-1.001,t+.5)],f=e=>{let t=Math.min(l.length-2,Math.floor(e));return[l[t][0]+(l[t+1][0]-l[t][0])*(e-t),l[t][1]+(l[t+1][1]-l[t][1])*(e-t)]},[p,m]=[f(u),f(d)],h=Math.hypot(m[0]-p[0],m[1]-p[1]),[g,_]=[-(m[1]-p[1])/h,(m[0]-p[0])/h],[v,y,b]=[q.half,q.floor,q.roof].map(e=>ai(e,Math.max(0,t))),x=[];for(let e=0;e<=a;e++){let t=-Math.cos(e/a*Math.PI)*1.02,n=y-.5+(b+.5)*Math.sqrt(Math.max(0,1-Math.min(1,Math.abs(t))**2))**.85,r=new V(o+g*v*t,n,s+_*v*t),i=cu(r.x,r.y,r.z),[c,l]=[t,(n-y-b*.4)/b],u=Math.hypot(c,l)||1;r.x+=c/u*g*i,r.z+=c/u*_*i,r.y+=l/u*i,x.push(r)}c.push(x)}let[d,f,p]=[new V,new V,new V],m=c.map(()=>[]);for(let e=0;e<=i;e++)for(let t=0;t<=a;t++){let n=c[e][t];d.subVectors(c[Math.min(i,e+1)][t],c[Math.max(0,e-1)][t]),f.subVectors(c[e][Math.min(a,t+1)],c[e][Math.max(0,t-1)]),p.crossVectors(d,f).normalize(),m[e].push(p.clone());let r=.09+.85*ia(n.x,n.z)**1.4;if(o.vertex(n.x,n.y,n.z,p.x,p.y,p.z,0,0,0xffffff,r*(.65+.35*z((n.y-.6)/2))),ia(n.x,n.z)>0){let e=lu(n.x,n.z);s.push((e.y-n.y)*e.up)}else s.push(te(n.x,n.z,!0).y-n.y+.3)}let h=Math.round(i*.45);for(let e of[-1,1]){let t=Array.from({length:a+1},(t,n)=>{let r=h;for(;r>0&&r<i&&s[r*(a+1)+n]>=0;)r+=e;if(s[r*(a+1)+n]>=0)return Math.abs(r-h);let[o,l]=[0,1];for(let t=0;t<12;t++){let t=(o+l)/2;d.lerpVectors(c[r-e][n],c[r][n],t),te(d.x,d.z,!0).y>d.y?o=t:l=t}return Math.abs(r-h)-1+o});for(let e=0;e<a;e++)for(let e=0;e<=a;e++)for(let n of[e-1,e+1])n>=0&&n<=a&&(t[e]=Math.min(t[e],t[n]+1.1));for(let n=0;n<=a;n++)for(let r=h+e;r>=0&&r<=i;r+=e)s[r*(a+1)+n]=t[n]-Math.abs(r-h)}for(let e=0;e<i;e++)for(let t=0;t<a;t++){let[n,r]=[e*(a+1)+t,(e+1)*(a+1)+t];o.tri(n,r,n+1),o.tri(n+1,r,r+1)}let g=o.mesh(du(X(e,{maps:e.maps.rock,by:`tri`,scale:2.4,bump:1.4,tide:!0,cave:!0,key:`cave`,extra:`
    { // 一層一層的岩層，越靠近地面越黑越濕；湊近看還有一層細的顆粒
      float warp = texture2D(tMix, W.xz*.09).b, band = texture2D(tMix, vec2(W.y*.42 + W.x*.03 + warp*.35, W.z*.05 + W.x*.05)).b;
      float seam = 1. - smoothstep(.0, .035 + fwidth(band), abs(band - .5));
      albedo *= mix(.72, 1.5, smoothstep(.2, .8, band))*mix(vec3(1.16, 1., .82), vec3(.92, 1., 1.02), warp)*1.7*(1. - .2*seam);
      Facet f = facetOf(vFace, W); vec3 t = crustAt(f.q, f.a, f.b, warp, distance(cameraPosition, W)); albedo *= clamp(mix(1., t.z, .8), .3, 2.); N = normalize(N + dentOf(f, t.xy)*.7); }`})));g.material.shadowSide=2,g.geometry.setAttribute(`cut`,new u(new Float32Array(s),1)),r.add(g);let _=new U,v=[],y=[],b=[],x=e=>{let t=function(e,t,n){let r=ii(q.path,e,n),[i,a]=[ai(q.half,r.at),ai(q.roof,r.at)],o=Math.max(0,t-ai(q.floor,r.at)),s=Math.max(.001,Math.hypot(r.d/i,(o/a)**(1/.85)));return Math.max(.001*i,Math.hypot(r.d,o))*(1-1/s)-cu(e,t,n)}(e.x,e.y,e.z);if(Math.abs(t)>1.2)return t;let n=Math.round((ii(l,e.x,e.z).at+.25)/(l.length-.8)*i),r=1/0;for(let o=Math.max(0,n-5);o<=Math.min(i,n+5);o++)for(let n=0;n<=a;n++){let i=e.distanceToSquared(c[o][n]);i>=r||(r=i,t=-d.subVectors(e,c[o][n]).dot(m[o][n]))}return t},S=(e,t)=>{let n=_.vertex(e.x,e.y,e.z,t.n.x,t.n.y,t.n.z);return _.tone(n,...t.tone),y.push(e),b.push(t),v.push(x(e)+uu),n},C=new Map,w=(e,t)=>{let r=t*n.xs.length+e;if(!C.has(r)){let[i,a,o]=[n.xs[e],n.zs[t],!n.dug(e,t)];C.set(r,S(new V(i,n.whole[r],a),{n:new V(...n.normal(e,t,o?void 0:n.whole)),tone:o?n.look(e,t):n.crown(e,t),free:+!o}))}return C.get(r)},[T,E]=e.quality===`low`?[.34,.14]:[.22,.08],O=new Map,k=(e,t)=>{let n=Math.min(e,t)*65536+Math.max(e,t);if(!O.has(n)){let[r,i]=[b[e],b[t]],[a,o,s]=[y[e].clone().lerp(y[t],.5),r.n.clone().add(i.n).normalize(),(r.free+i.free)/2];if(s){let e=lu(a.x,a.z);a.y+=(e.y-a.y)*s,o.lerp(new V(-e.dx*e.up,e.up,-e.dz*e.up),s).normalize()}O.set(n,S(a,{n:o,tone:r.tone.map((e,t)=>(e+i.tone[t])/2),free:s}))}return O.get(n)},A=(e,t)=>{let n=y[e].distanceTo(y[t]);if(n<T||Math.hypot(y[e].x-y[t].x,y[e].z-y[t].z)<T*.25)return 0;if(v[e]*v[t]<0||Math.abs(v[e])+Math.abs(v[t])<n*1.4)return n;let r=(b[e].free+b[t].free)/2;if(n<T*2.5||!r)return 0;let i=lu((y[e].x+y[t].x)/2,(y[e].z+y[t].z)/2);return Math.abs(i.y-(y[e].y+y[t].y)/2)*i.up*r>E?n:0},j=(e,t,n)=>{let[r,i,a]=[A(e,t),A(t,n),A(n,e)],o=Math.max(r,i,a);if(!o){_.tri(e,t,n);return}let s=o===r?k(e,t):o===i?k(t,n):k(n,e);o===i?(j(e,t,s),j(e,s,n)):(o===r?j(e,s,n):j(e,t,s),j(s,t,n))};for(let e=0;e<n.zs.length-1;e++)for(let t=0;t<n.xs.length-1;t++)for(let r of[[[t,e],[t,e+1],[t+1,e]],[[t+1,e],[t,e+1],[t+1,e+1]]])r.some(([e,t])=>n.dug(e,t))&&j(...r.map(([e,t])=>w(e,t)));t.side=2;let M=_.mesh(du(t,!0)),ee=new D({side:2});return ee.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float cut; centroid varying float vCut;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vCut = cut;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
centroid varying float vCut;`).replace(`#include <map_fragment>`,`if(vCut < 0.) discard;`)},M.customDepthMaterial=g.customDepthMaterial=ee,M.geometry.setAttribute(`cut`,new u(new Float32Array(v),1)),r.add(M),{group:r,triangles:o.triangles+_.triangles}}(it,ad(it,f,!0),N).group),n(.78),yield;let H=function(e,t,n){let r=new ci,o=[],{light:c,maps:l}=e,u=e.quality===`low`,f=I(9),[m,h,g,y,b,S,C]=[new U,new U,new U,new U,new U,new U,new U];g.crude=b.crude=S.crude=y.crude=C.crude=u;let w=[],T=G,D=(e,t)=>new ae(e.map(([e,t])=>new tt(e,t)),u?Math.round(t*.62):t),O=Q(T.x,T.base,T.z);m.add(D([[3.25,-.6],[3.25,.22],[3.2,.27],[2.86,.27],[2.86,.62],[2.8,.68],[2.38,.7]],64),O),m.add(D([[2.35,.68],[2.33,1.2],[2.12,4],[1.9,7],[1.72,10],[1.6,12.2],[1.62,12.45],[1.78,12.75],[2.08,13],[2.3,13.1],[2.32,13.14],[2.32,13.3],[2.28,13.34],[1.1,13.36]],64),O),m.add(D([[1.22,13.3],[1.22,14.15],[1.29,14.18],[1.29,14.25],[1.16,14.27]],40),O);for(let e=0;e<18;e++){let t=e/18*6.2832;ru(g,Z(T.x+Math.cos(t)*2.2,T.base+13.3,T.z+Math.sin(t)*2.2),Z(T.x+Math.cos(t)*2.2,T.base+14.36,T.z+Math.sin(t)*2.2),.022,`#d9dbd8`,6)}for(let e of[13.72,14.04,14.36])g.add(new re(2.2,.02,u?4:6,u?36:60).rotateX(Math.PI/2),Q(T.x,T.base+e,T.z),`#d9dbd8`);for(let e=0;e<12;e++){let t=e/12*6.2832;ru(g,Z(T.x+Math.cos(t)*1.14,T.base+14.2,T.z+Math.sin(t)*1.14),Z(T.x+Math.cos(t)*1.14,T.base+15.95,T.z+Math.sin(t)*1.14),.026,`#e8e8e4`,6)}for(let e of[14.95,15.96])g.add(new re(1.15,.035,u?4:6,u?28:48).rotateX(Math.PI/2),Q(T.x,T.base+e,T.z),`#e8e8e4`);g.add(D([[1.38,15.92],[1.38,16],[1.24,16.2],[.94,16.52],[.52,16.76],[.2,16.84],[.2,17.02],[.26,17.1],[.2,17.22],[.03,17.3],[.02,18.6],[0,18.62]],48),O,`#b9443a`),y.add(new L(.34,20,14),Q(T.x,T.lamp,T.z),`#fff0cf`,1);let k=ar,A=(e,t,n=0)=>Q(T.x+Math.sin(k)*e+Math.cos(k)*n,T.base+t,T.z+Math.cos(k)*e-Math.sin(k)*n,k);m.box(A(2.42,1.85),1.36,2.4,.5,0xffffff,.04),m.box(A(2.5,3.12),1.62,.2,.66,0xffffff,.04),g.box(A(2.68,1.72),.9,2.06,.05,`#2f6d6a`,.012);for(let e of[1.2,2.2])g.box(A(2.715,e),.62,.72,.03,`#2a615f`,.012);g.add(new L(.035,10,8),A(2.75,1.68,.34),`#c9a24a`);let M=new p(1.5,1.47,1.4);h.box(A(3.35,.13),2.1,.3,1.1,M,.03),h.box(A(3.05,.4),1.7,.3,.8,M,.03);for(let[e,t]of[[4.6,.5],[7.4,-.35],[10.1,.3]]){let n=k+t,r=e<5?2.08:e<8?1.87:1.71,i=t=>Q(T.x+Math.sin(n)*t,T.base+e,T.z+Math.cos(n)*t,n);m.box(i(r),.72,1.14,.2,0xffffff,.03),g.box(i(r+.085),.46,.86,.05,`#1c2a30`,.01),y.box(i(r+.098),.42,.82,.03,e<9?`#4a3014`:`#0c0a08`,.004),g.box(i(r+.115),.035,.86,.02,`#dcdcd6`,.004),g.box(i(r+.115),.46,.035,.02,`#dcdcd6`,.004)}o.push({x:T.x,z:T.z,r:3.3},{x:T.x+Math.sin(k)*3.4,z:T.z+Math.cos(k)*3.4,r:.8}),g.add(D([[.155,.012],[.162,.02],[.15,.05],[.062,.13],[.045,.2],[.018,.22]],22),Q(or[0],or[1],or[2]),`#24463f`),g.add(D([[.01,.122],[.055,.12],[.142,.05],[.155,.012]],22),Q(or[0],or[1],or[2]),`#cfd0c8`),ru(g,Z(or[0],or[1]+.18,or[2]),Z(T.x+Math.sin(k)*2.1,or[1]+.3,T.z+Math.cos(k)*2.1),.016,`#5c6462`,8),y.add(new L(.04,12,10),Q(or[0],or[1]+.066,or[2]),`#d8b184`,1);let ee=Q(T.x-6.4,T.base,T.z-3.2,.24),N=(e,t,n,r=new E)=>new E().multiplyMatrices(ee,r.makeTranslation(e,t,n));m.box(N(0,1.35,0),5.4,3,3.6,0xffffff,.03),m.box(N(0,2.95,0),5.9,.22,4.1,`#f2efe8`,.04);for(let e of[-1.6,1.5])g.box(N(e,1.6,1.8),.95,1,.06,`#24343a`,.01),y.box(N(e,1.6,1.82),.87,.92,.05,`#4a2f14`,.004),g.box(N(e,1.6,1.85),.04,.92,.02,`#dcdcd6`,.004),g.box(N(e,1.6,1.85),.87,.04,.02,`#dcdcd6`,.004),m.box(N(e,1.04,1.86),1.15,.08,.16,0xffffff,.02);g.box(N(0,1.1,1.8),.86,1.98,.06,`#2f6d6a`,.01);for(let[e,t]of[[-7.6,-4],[-5.6,-2.6],[-7.6,-2],[-5.2,-4.4]])o.push({x:T.x+e,z:T.z+t,r:1.7});let P=ir;for(let e=P.x0;e<P.x1+2;e+=4){let t=f.range(-.012,.012),n=f.pick([`#d6d2c8`,`#cdc9bf`,`#c6c4bb`,`#dad5c9`]);h.box(Q(e+2,P.y-.24+t,(P.z0+P.z1)/2),3.975,.48,P.z1-P.z0,n,.03),h.box(Q(e+2,(P.wall.y+P.y)/2-.1+t,(P.wall.z0+P.wall.z1)/2),3.97,P.wall.y-P.y+.3,P.wall.z1-P.wall.z0,n,.05),h.box(Q(e+2,P.wall.y+.03+t,(P.wall.z0+P.wall.z1)/2),3.97,.14,P.wall.z1-P.wall.z0+.12,`#d9d5ca`,.035),h.box(Q(e+2,-.6,(P.z0+P.wall.z1)/2+.05),4,5.3,P.wall.z1-P.z0-.3,`#b7b3a8`,.02)}h.box(Q(P.x0-.12,P.y+.12,(P.z0+P.z1)/2),.34,.34,P.z1-P.z0,`#d6d2c8`,.05);for(let e=P.x0+.4,t=0;e<P.x1;e+=.8,t++)h.box(Q(e+.4,P.y+.055,P.z0+.11),.795,.13,.22,t%2?`#3c3a36`:`#d6a83c`,.018);for(let[e,t]of[-26.2,-17.4,-8.6].entries()){let n=P.z0+.62;g.add(D([[.2,0],[.2,.05],[.13,.09],[.115,.3],[.135,.34],[.2,.38],[.21,.44],[.16,.5],[0,.52]],22),Q(t,P.y,n),`#3a3331`);for(let e=0;e<4;e++)b.add(new re(.15+e%2*.012,.022,u?4:7,u?14:26).rotateX(Math.PI/2+.07*(e%2?1:-1)),Q(t,P.y+.13+e*.042,n),`#b9a67c`);b.tube([Z(t+.1,P.y+.16,n-.13),Z(t+.3,P.y+.18,P.z0+.05),Z(t+.42,P.y+.08,P.z0-.06),Z(t+.5,P.y-.7,P.z0-.12),Z(t+.55,P.y-1.9,P.z0-.3),Z(t+.7,P.y-3.1,P.z0-.9)],.024,7,`#a8976f`),u||su(b,t+.95+e*.1,P.y,n+.12,.27,8,.02,e===1?`#4d7d86`:`#c2b083`,40+e),o.push({x:t,z:n,r:.16})}let ie=[`#d8743a`,`#e2a24a`,`#d8dcd6`,`#3f6f86`,`#d8743a`,`#caa23c`,`#d06a3c`,`#e8e2d2`];for(let e=0;e<15;e++){let[t,n]=[-14.6+e%8*.36+f.range(-.05,.05),P.z1-.2-(e>7?.3:0)+f.range(-.04,.04)],r=f.range(.13,.17);g.add(new L(r,u?10:16,u?7:12),Q(t,P.y+r*.96,n,f.range(0,6),f.range(-.6,.6)),f.pick(ie)),g.add(new re(.03,.01,u?3:5,u?7:10),Q(t,P.y+r*1.98,n,f.range(0,3)),`#59544a`)}for(let e of[-14.4,-13.6,-12.8,-12.2])o.push({x:e,z:P.z1-.35,r:.34});let F=c.uniforms.uPierLamp.value;ru(g,Z(F.x,P.y,F.z),Z(F.x,F.y+.3,F.z),.045,`#6f7a78`,10,.034),g.add(new d(.12,.14,.1,14),Q(F.x,P.y+.05,F.z),`#6a6f6b`),g.add(D([[.03,.34],[.06,.3],[.24,.12],[.255,.09],[.24,.1]],24),Q(F.x,F.y,F.z),`#4e6b63`),y.add(new L(.085,16,12),Q(F.x,F.y+.09,F.z),`#ffca80`,1),o.push({x:F.x,z:F.z,r:.14});let se=new U,ce=Z(0,0,0);for(let e of[Z(0,1,0),Z(.943,-.333,0),Z(-.471,-.333,.816),Z(-.471,-.333,-.816)]){let[t,n,r]=[ce.clone().addScaledVector(e,.12),ce.clone().addScaledVector(e,.98),ce.clone().addScaledVector(e,1.06)],a=u?7:13,o=new dc().setFromUnitVectors(Z(0,1,0),e),s=(e,t)=>new E().compose(e.clone().add(t).multiplyScalar(.5),o,Z(1,1,1)),c=new E().compose(u?n:r,o,Z(1,1,1));se.add(new d(.33,.47,.86,a,1,!0),s(t,n)).add(new i(u?.33:.27,a).rotateX(-Math.PI/2),c),u||se.add(new d(.27,.33,.08,a,1,!0),s(n,r))}se.add(new L(.47,u?6:9,u?4:7));let le=[];for(let e=-37;e<2.5;e+=1.55)for(let t=0;t<(u?2:4);t++)le.push([e+f.range(-.3,.3)+t%2*.7,[1.95,1,0,-.9][t]+f.range(-.16,.16),48.5+t*1.25+f.range(-.2,.2)]);for(let e=41.2;e<48;e+=1.5)for(let t=0;t<3;t++)le.push([-32.6-t*1.3+f.range(-.2,.2),[1.7,.7,-.4][t]+f.range(-.15,.15),e+f.range(-.3,.3)]);for(let e=-30.6;e<-20;e+=1.6)le.push([e,-.5+f.range(-.2,.2),41.6+f.range(-.3,.2)],[e+.8,.45+f.range(-.15,.15),41.9]);let[ue,de]=[new dc,new ne],R=(e,t,n)=>{if(u){let i=new U,[a,o]=[e.geometry(),new p];for(let[e,t]of n)i.add(a,e,o.setRGB(t[0],t[1],t[2]),t[3]);r.add(rn(i.mesh(t)));return}let i=new oe(e.geometry(),t,n.length);n.forEach(([e],t)=>i.setMatrixAt(t,e)),i.geometry.setAttribute(`tone`,new et(new Float32Array(n.flatMap(([,e])=>e)),4)),i.castShadow=i.receiveShadow=!0,i.computeBoundingSphere(),r.add(i)};R(se,X(e,{maps:l.concrete,by:`tri`,scale:2.2,tide:!0,bump:1.3,key:`slab`,extra:nu}),le.map(([e,t,n])=>{let r=f.range(.92,1.06),i=new E().compose(Z(e,t,n),ue.setFromEuler(de.set(f.range(0,6.28),f.range(0,6.28),f.range(0,6.28))),Z(r,r,r)),a=f.range(1.05,1.45);return[i,[a,a*.985,a*.95,.72]]}));let z=le.flatMap(([e,,t])=>[[e-.4,t],[e+.4,t],[e,t-.4],[e,t+.4]]);for(let e=P.x0;e<P.x1;e+=.4)for(let t of[P.z0,P.wall.z1])z.push([e,t]);for(let e=P.z0;e<P.wall.z1;e+=.4)z.push([P.x0,e]);let B=new U;for(let e=-60;e<80;e+=5){let t=(t,n,r,i)=>B.quad(Z(e,r,n),Z(e+5,r,n),Z(e+5,r,t),Z(e,r,t),i);t(55.2,62.6,6.36,`#7d7c78`),t(55.62,55.74,6.366,`#f4f2ea`),t(62.06,62.18,6.366,`#f4f2ea`),Math.round(e/5)%2&&t(58.83,58.97,6.366,`#e2b144`)}B.quad(Z(-60,6.36,55.2),Z(80,6.36,55.2),Z(80,5.9,55),Z(-60,5.9,55),`#8a877e`);for(let[e,t]of[[-60,11.6],[16.9,80]]){for(let n=e;n<=t;n+=2)if(g.box(Q(n,6.62,54.72),.09,.78,.13,`#a9aca8`,.01),n+2<=t)for(let[e,t]of[[6.98,54.6],[6.84,54.66],[6.7,54.6]])g.box(Q(n+1,e,t),2,.13,.035,e===6.84?`#989b98`:`#b9bcb8`,.014);for(let n=e<0?Math.max(e,1):e;n<=Math.min(t,32);n+=.7)o.push({x:n,z:54.6,r:.36})}let V=function(){let e=document.createElement(`canvas`);e.width=512,e.height=332;let t=e.getContext(`2d`);t.fillStyle=`#6b4024`,t.fillRect(0,0,512,332),t.strokeStyle=`#f3efe6`,t.lineWidth=9,t.beginPath(),t.roundRect(16,16,480,300,26),t.stroke(),t.fillStyle=`#f3efe6`,t.beginPath(),t.moveTo(74,252),t.lineTo(86,128),t.lineTo(122,128),t.lineTo(134,252),t.fill(),t.fillRect(80,110,48,12),t.fillRect(90,84,28,24),t.beginPath(),t.arc(104,84,17,Math.PI,0),t.fill(),t.textBaseline=`middle`,t.font=`700 92px "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`,t.fillText(`燈塔灣`,168,142,308),t.font=`500 40px "PingFang TC", "Noto Sans TC", sans-serif`,t.fillText(`海灘　步行可達`,172,232,300);let n=new _(e);return n.colorSpace=j,n.anisotropy=8,n}(),nt=Q(17.7,6.2,52.3,-.62);g.add(new d(.036,.036,2.7,10),new E().multiplyMatrices(nt,Q(0,1.2,0)),`#b9bcb8`),g.box(new E().multiplyMatrices(nt,Q(0,2.2,.03)),1.12,.74,.03,`#a8a9a4`,.008);let rt=new U;{let e=new E().multiplyMatrices(nt,Q(0,2.2,.049)),t=[[-.54,-.35],[.54,-.35],[.54,.35],[-.54,.35]].map(([t,n])=>Z(t,n,0).applyMatrix4(e));rt.quad(t[0],t[1],t[2],t[3],0xffffff,[0,0,1,1])}o.push({x:17.7,z:52.3,r:.12});let it=[[4.6,-55.6],[-1.4,-56.4],[-8,-56.6],[-13.4,-58.8],[-16,-62.6],[-17.4,-67],[-22,-70.6],[-28,-71],[-32.6,-73.6],[-34,-80],[-33.4,-87],[-29,-92.4]],at=[];for(let e=0;e<it.length-1;e++){let[t,n]=[it[e],it[e+1]],r=Math.max(1,Math.round(Math.hypot(n[0]-t[0],n[1]-t[1])/2.3));for(let e=0;e<r;e++){let[i,a]=[s(t[0],n[0],e/r),s(t[1],n[1],e/r)];at.push(Z(i,te(i,a,!0).y,a))}}for(let[e,t]of at.entries()){let n=Z(f.range(-.03,.03),1.02,f.range(-.03,.03)).add(t);ru(S,t.clone().setY(t.y-.4),n,.075,`#9a8a74`,10,.068);let r=at[e+1];if(r&&t.distanceTo(r)<4)for(let e of[.5,.9])b.tube(ou(t.clone().setY(t.y+e),r.clone().setY(r.y+e),.09,u?5:10),.019,6,`#b8a884`)}{let e=Q(J.x,J.y,J.z,.5),t=(t,n,r)=>Z(t,n,r).applyMatrix4(e);g.add(D([[0,0],[.082,0],[.085,.012],[.078,.05],[.045,.062],[.05,.075]],24),e,`#3f6a62`),g.add(D([[.05,.205],[.056,.212],[.05,.232],[.03,.262],[.034,.272],[.02,.285],[0,.288]],24),e,`#3f6a62`);for(let e of[-.078,.078])ru(g,t(e,.04,0),t(e*.72,.25,0),.005,`#52615c`,6);g.tube(Array.from({length:13},(e,n)=>t(Math.cos(n/12*Math.PI)*.078,.2+Math.sin(n/12*Math.PI)*.17,.012)),.0028,5,`#6a6f6b`),y.add(D([[.036,.072],[.05,.11],[.052,.14],[.044,.185],[.036,.206]],20),e,`#6e3f14`),y.add(new L(.014,10,8).scale(1,1.8,1),Q(J.x,J.y+.12,J.z),`#ffc981`,1)}let ot=new U;ot.crude=u,ru(ot,Z(0,-.2,0),Z(0,1,0),.013,0xffffff,5,.009);let st=[];for(let e=47;e>-49;){let t=aa(e)+.28,r=n.height(t,e),i=1.02+.2*x(e*.3,1,4)+f.range(-.12,.1),a=Y(.7,.86,x(e*.14,7,2))*.9,o=new E().compose(Z(t+f.range(-.03,.03),r,e),ue.setFromEuler(de.set(f.range(-.07,.07),f.range(0,6),f.range(-.05,.05)-a)),Z(1,i,1)),s=f.range(.62,1.1);st.push([o,[.46*s,.36*s,.21*s,.7]]),e-=u?.12:.062}R(ot,X(e,{rough:.85}),st);for(let e=47;e>-47;e-=2.6){let t=aa(e)+.24;ru(S,Z(t,n.height(t,e)-.3,e),Z(t+.02,n.height(t,e)+1.22,e),.036,`#8c7a5e`,7,.03);let r=aa(e-2.6)+.24;for(let i of[.35,.82])ru(S,Z(t,n.height(t,e)+i,e),Z(r,n.height(r,e-2.6)+i,e-2.6),.014,`#a08d6c`,5)}let ct=(e,t,n=1)=>lt.push([e,t,n]),lt=[];ct(`lifebuoy`,Q(-21.6,P.y+.78,P.z1-.06,Math.PI,.03)),g.box(Q(-21.6,P.y+.75,P.z1-.005),.9,1,.03,`#d7d4ca`,.01),ct(`barrel`,Q(-19.4,P.y,P.z1-.55,.4),.9),o.push({x:-19.4,z:P.z1-.55,r:.34}),iu(C,Q(-18.6,P.y,P.z1-.42,.2),`#2f5f8f`),iu(C,Q(-18.62,P.y+.235,P.z1-.42,.28),`#b8452f`),ct(`crate`,Q(-16.4,P.y,P.z1-.62,1.4),.95),o.push({x:-18.6,z:P.z1-.4,r:.3},{x:-16.4,z:P.z1-.55,r:.5}),ct(`buoy`,Q(20.6,n.height(20.6,7.4)+.24,7.4,1.1,.2,1.36,.8),.9),o.push({x:20.6,z:7.4,r:.6}),iu(C,Q(16.7,n.height(16.7,-13)-.05,-13,2.2,.1,.14),`#b8452f`),ct(`crate`,Q(17.9,n.height(17.9,-12.4)-.07,-12.4,.7,.05,.09),.9),o.push({x:17.9,z:-12.4,r:.45});let H=[`branchA`,`branchB`,`branchC`,`quiver`];for(let e=0;e<34;e++){let e=f.range(-46,26),t=sn(e)+6.5+Math.sin(e*.27)*.5+f.range(-.7,1.1),r=f.pick(H),[i,a]=[Q(0,0,0,f.range(0,6.28),r===`quiver`?1.45:f.range(-.1,.1),0,f.range(.6,1.15)),f.range(.9,1.4)];if(ui(t,e)<=1.3)continue;let o=Z(n.height(t-.4,e)-n.height(t+.4,e),.8,n.height(t,e-.4)-n.height(t,e+.4)).normalize();i.premultiply(new E().makeRotationFromQuaternion(new dc().setFromUnitVectors(Z(0,1,0),o))).setPosition(t,n.height(t,e),e),ct(r,i,a)}for(let e=0;e<26;e++){let e=f.range(-40,24),t=sn(e)+f.range(2.4,7.6),[r,i]=[Q(t,n.height(t,e)-.008,e,f.range(0,6.28),f.range(-.3,.3),f.chance(.4)?3:0,f.range(.5,1.15)),f.range(.9,1.2)];ui(t,e)>.7&&ct(`lambis`,r,i)}let ut=X(e,{maps:l.props,by:`scan`,rough:.72}),dt=[];for(let e of new Set(lt.map(e=>e[0]))){let i=lt.filter(t=>t[0]===e),a=t.header.meshes[e],o=new Float32Array(i.flatMap(([,,e])=>[e,e,e,.9])),[s,c]=[e===`lambis`,!!a.indexFar];if(u&&(s||c)){let e=i.map(([,e])=>e),c=t.geometry(a,a.indexTiny??a.indexLow),l=a.indexFar?t.geometry(a,a.indexFar,c):void 0;l&&tu(n,e,c,l);let u=new eu(e,[`tone`,4,o],s?9:7,{geometry:c,material:ut},l?{geometry:l,material:ut}:void 0);u.near.castShadow=!0,w.push(u),r.add(...u.meshes);continue}let l=t.geometry(a,i.length>4&&(u||!c)?a.indexLow??a.index:a.index);if(c&&tu(n,i.map(([,e])=>e),l),u&&au(l),u){dt.push(...i.map(([,e,t])=>({geometry:l,matrix:e,tone:[t,t,t,.9]})));continue}let d=new oe(l,ut,i.length);i.forEach(([,e],t)=>d.setMatrixAt(t,e)),l.setAttribute(`tone`,new et(o,4)),d.castShadow=d.receiveShadow=!0,d.computeBoundingSphere(),r.add(d)}if(dt.length){let t=rn(new a(an(dt),X(e,{maps:l.props,by:`scan`,rough:.72,spin:!0})));t.castShadow=t.receiveShadow=!0,r.add(t)}let en=`
    { // 白漆：底色是抹灰牆的細節，加上鹽霧、雨水往下流的痕跡與一點鐵鏽。繞一圈要剛好整數張，背面才沒有接縫
      vec3 q = W - vec3(${[T.x,T.base,T.z].map(e=>e.toFixed(2)).join()});
      float a = atan(q.z, q.x), lum = dot(albedo, vec3(.3, .6, .1))/.19;
      vec4 g = texture2D(tMix, vec2(a*1.1141, W.y*.035)), h = texture2D(tMix, vec2(a*3.1831, W.y*.09) + q.xz*vec2(.1, .05));
      float runs = smoothstep(.52, .88, g.b*.7 + h.b*.42)*(1. - smoothstep(.3, .7, abs(vFace.y)));
      vec3 c = vec3(.80, .785, .745)*mix(.8, 1.08, clamp(lum*.6, 0., 1.));
      c *= mix(vec3(1.), vec3(.74, .69, .60), runs*.6);
      float high = smoothstep(11.9, 13.1, q.y);
      if(high > 0.){
        // 陽台底下曬不到太陽，灰灰的；鐵鏽從十八根欄杆的柱腳往下滲，每一道長短不一樣
        float n_ = texture2D(tMix, vec2(a*4.4563, q.y*.31)).a, post = abs(fract(a*2.86479 + .5 + (n_ - .5)*.16) - .5)*.77, long_ = texture2D(tMix, vec2(floor(a*2.86479 + .5)*.137, .37)).b;
        c *= mix(vec3(1.), vec3(.80, .79, .74), high*smoothstep(-.2, -.7, vFace.y)*(.45 + .8*h.b));
        c = mix(c, vec3(.42, .24, .13), smoothstep(.10, .0, post)*smoothstep(13.05 - long_*1.7, 13.35, q.y)*(.25 + .6*n_));
      }
      float foot = smoothstep(1.5, .1, q.y);
      c = mix(c, c*vec3(.62, .64, .48), foot*smoothstep(.35, .7, g.b));
      albedo = c*vTone.rgb; gRough = .82; }`;r.add(rn(m.mesh(X(e,{maps:l.plaster,by:`tri`,scale:2.4,bump:.55,extra:en,key:`lime`})))),r.add(rn(h.mesh(X(e,{maps:l.concrete,by:`tri`,scale:2.6,bump:1.2,tide:!0,key:`slab`,extra:nu})))),r.add(B.mesh(X(e,{maps:l.rock,by:`tri`,scale:1.1,bump:.35,key:`road`,extra:`
    { float g = texture2D(tMix, W.xz*vec2(.02, .12)).b, k = texture2D(tMix, W.xz*2.1).a; float white_ = step(.55, vTone.r);
      vec3 tar = vec3(.115, .115, .118)*mix(.72, 1.25, g)*mix(.8, 1.25, k); float worn = smoothstep(.42, .62, texture2D(tMix, W.xz*.7).r);
      albedo = mix(tar, vTone.rgb*.8, white_*mix(1., .25, worn)); gRough = .92; }`}),!1)),r.add(rn(g.mesh(X(e,{rough:.55,coat:`metal`})))),r.add(rn(b.mesh(X(e,{rough:.95,coat:`rope`})))),r.add(rn(C.mesh(X(e,{rough:.5})))),r.add(rn(S.mesh(X(e,{maps:l.planks,by:`tri`,scale:.8,bump:.8,key:`post`,extra:`albedo = vTone.rgb*mix(.55, 1.3, clamp(dot(albedo, vec3(.33))/max(dot(vTone.rgb, vec3(.33)), .01)*3.4, 0., 1.));`})))),r.add(rn(y.mesh(X(e,{rough:.3,glow:26}),!1)));let tn=X(e,{rough:.5,key:`sign`,uniforms:{tSign:{value:V}},extra:`albedo = texture2D(tSign, vAt).rgb;`}),nn=tn.onBeforeCompile;tn.onBeforeCompile=(e,t)=>{nn.call(tn,e,t),e.fragmentShader=e.fragmentShader.replace(`varying vec4 vTone;`,`varying vec4 vTone; uniform sampler2D tSign;`)},tn.addEventListener(`dispose`,()=>V.dispose()),r.add(rt.mesh(tn));let W=new a(new d(1.12,1.12,1.72,40,1,!0),new v({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec3 W; varying vec3 vN; void main(){ vec4 a = modelMatrix*vec4(position, 1.); W = a.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*a; }`,fragmentShader:`precision highp float; varying vec3 W; varying vec3 vN; ${e.common}
      void main(){ vec3 v = normalize(cameraPosition - W), n = normalize(vN); float c = max(dot(n, v), .05), F = .04 + .9*pow(1. - c, 5.);
        gl_FragColor = vec4(airAt(skyAt(normalize(max(reflect(-v, n), vec3(-1., .01, -1.))), 0.)*F + vec3(1., .82, .5)*uLamp*.35, W) - airAt(vec3(0.), W), 1.); }`}));W.position.set(T.x,T.base+15.08,T.z),W.renderOrder=9,r.add(W);let on=function(e){let{light:t}=e,n=new d(3.4,.32,150,24,1,!0).rotateZ(-Math.PI/2).translate(75,0,0),r=n.clone().rotateY(Math.PI),i=new U;i.add(n).add(r);let o=new a(i.geometry(),new v({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,toneMapped:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec3 W; varying vec3 vN; varying float vD; void main(){ vec4 a = modelMatrix*vec4(position, 1.); W = a.xyz; vD = length(position); vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*a; }`,fragmentShader:`precision highp float; varying vec3 W; varying vec3 vN; varying float vD; ${e.common}
      void main(){
        vec3 v = normalize(cameraPosition - W);
        float soft = pow(abs(dot(normalize(vN), v)), 1.7);
        float mist = .55 + .9*texture2D(tMix, vec2(W.x*.013 + uClock*.012, W.z*.013 + W.y*.05)).b;
        float k = soft*mist*uBeam.z*(exp(-vD/42.) + .16*exp(-vD/120.))*smoothstep(1., 3., vD);
        gl_FragColor = vec4(vec3(1., .93, .76)*k*.075, 1.);
      }`}));return o.position.set(G.x,G.lamp,G.z),o.frustumCulled=!1,o.renderOrder=10,o.userData.later=!0,{mesh:o,update(e){o.rotation.y=-t.turn,o.visible=t.uniforms.uBeam.value.z>.01}}}(e);return r.add(on.mesh),r.traverse(e=>{e instanceof a&&e.updateMatrixWorld()}),{group:r,solids:o,awash:z,update:(e,t,n)=>{on.update(n);for(let e of w)e.update(n)}};function sn(e){return e>-10?8-7*((e+10)/54)**2:8-26*((-10-e)/50)**2.2}}(it,l,N);at(`builds`,H.group),oc(se,ot.awash(),H.awash),yield;let ut=function(e,t){let n=new ci,r=I(17),[i,a,o]=[new U,new U,new U],c=e.quality===`low`?26:46,[l,u,d,f]=[new V,new V,new V,new V];for(let e of[-1,1])for(let t of[!1,!0])for(let n=0;n<7;n++){let[r,a]=[n/7,(n+1)/7],o=n===2&&e===1?[.3,.44]:n===4&&e===-1?[.52,.6]:null,p=[];for(let o=0;o<=c;o++){let m=o/c,h=[];for(let[o,c]of[r,(r+a)/2,a].entries()){let r=t?-.032:.017*(1-o/2);ll(m,c,e,r,l),ll(Math.min(1,m+.01),c,e,r,u).sub(ll(Math.max(0,m-.01),c,e,r,f)),ll(m,Math.min(1,c+.02),e,r,d).sub(ll(m,Math.max(0,c-.02),e,r,f)),f.crossVectors(d,u).normalize().multiplyScalar(e*(t?-1:1));let a=t?.25+.55*c:.35+.65*Y(0,.55,c),[p,g]=ul[(n*5+(e>0?0:3))%6];h.push(i.vertex(l.x,l.y,l.z,f.x,f.y,f.z,m*4.1+n*.37,s(g,p,o/2),0xffffff,a)),i.tone(h[o],m,c,+!t,a)}p.push(h)}for(let n=0;n<c;n++)if(!(o&&n/c>o[0]&&n/c<o[1]))for(let r=0;r<2;r++){let[a,o,s,c]=[p[n][r],p[n+1][r],p[n+1][r+1],p[n][r+1]];e===1===t?(i.tri(a,o,c),i.tri(o,s,c)):(i.tri(a,c,o),i.tri(o,c,s))}if(!t&&n>0)for(let t=0;t<c;t++){if(o&&t/c>o[0]&&t/c<o[1])continue;let n=[ll(t/c,r,e,.017,new V),ll((t+1)/c,r,e,.017,new V),ll((t+1)/c,r,e,-.004,new V),ll(t/c,r,e,-.004,new V)],a=e===1?[n[0],n[1],n[2],n[3]]:[n[1],n[0],n[3],n[2]];i.quad(a[0],a[1],a[2],a[3],`#000000`,[0,0,1,.02],.2)}}let p=Array.from({length:9},(e,t)=>t/8);for(let e of[0,.045])for(let t=0;t<8;t++){let n=[ll(0,p[t],-1,0,new V),ll(0,p[t],1,0,new V),ll(0,p[t+1],1,0,new V),ll(0,p[t+1],-1,0,new V)];for(let t of n)t.z+=e;let r=e?n:[n[1],n[0],n[3],n[2]];i.quad(r[0],r[1],r[2],r[3],`#c9d4d6`,[0,p[t],1.2,p[t+1]],.7)}for(let e of[-1,1]){let t=Array.from({length:37},(t,n)=>ll(n/36,1,e,.028).add(new V(0,.012,0)));a.tube(t,.036,10,`#3f7a63`),a.tube(t.map(t=>t.clone().add(new V(-e*.052,-.009,0))),.024,6,`#8d7e66`)}a.tube(Array.from({length:22},(e,t)=>ll(t/21,0,1,0).setX(0).add(new V(0,-.035,0))),.042,6,`#6d5b49`);let m=[ll(.94,0,1,0),ll(.98,.25,1,0),ll(1,.6,1,0),ll(1,1,1,0)].map(e=>e.setX(0));m.push(m[3].clone().add(new V(0,.2,.05))),a.tube(m,.05,8,`#a34a34`);for(let e of[.1,.22,.34,.46,.58,.7,.8]){let t=Array.from({length:15},(t,n)=>{let r=n/14*2-1;return ll(e,Math.max(.02,Math.abs(r)),Math.sign(r)||1,-.055)});a.tube(t,.024,5,`#8a7961`)}let h=(e,t,n,r,i=0)=>{let o=ll(e,t,1,-.04);a.box(new E().compose(new V(0,o.y,o.z),new dc().setFromEuler(new ne(0,i,0)),new V(1,1,1)),o.x*2,.034,n,r)};h(.16,.72,.28,`#a3927a`),h(.42,.74,.25,`#94846d`,.02),h(.66,.74,.24,`#a08e74`,-.03);for(let e=0;e<5;e++)h(.86+e*.028,.93,.15,r.pick([`#8f826e`,`#9d8d75`,`#87796a`]));for(let e=-2;e<=2;e++)a.box(new E().makeTranslation(e*.2,.2,-.35+r.range(-.15,.15)),.17,.02,3.7,r.pick([`#8b7c67`,`#7e705d`,`#978670`]));a.tube([new V(-.52,.66,-1.9),new V(-.3,.72,-.4),new V(-.12,.8,1.1)],.022,7,`#a8987c`),a.box(new E().compose(new V(-.08,.82,1.42),new dc().setFromEuler(new ne(-.06,.13,.1)),new V(1,1,1)),.15,.018,.62,`#9c8a6e`);let g=Array.from({length:15},(e,t)=>new V(Math.sin(t/14*6.28)*.07,.98+Math.cos(t/14*6.28)*.07,3.6));o.tube(g,.012,6,`#5b3526`,!1);let _=new rt([new V(0,.93,3.62),new V(.05,.5,3.74),new V(.12,.2,3.7),new V(.34,.1,3.56),new V(.66,.02,3.62),new V(.9,-.06,3.3),new V(.72,-.02,2.96),new V(1.05,-.12,2.7)]);o.tube(_.getPoints(46),.015,7,`#a59674`);let v=X(e,{maps:e.maps.planks,by:`uv`,bump:1.1,both:!0,rough:.95,key:`hull`,extra:`
    { vec3 wood_ = texture2D(tD, vAt).rgb; float lum = dot(wood_, vec3(.33));
      wood_ = mix(vec3(lum), wood_, .45)*vec3(1.55, 1.38, 1.18);
      float t = vTone.r, u = vTone.g;
      vec2 q = vec2(t*6.6, u*1.1);
      float n1 = texture2D(tMix, q*vec2(.21, .5) + .13).b, n2 = texture2D(tMix, q*vec2(.62, 1.4)).r, n3 = texture2D(tMix, q*2.7).a, grain_ = texture2D(tMix, q*vec2(.55, 7.)).a;
      // 船底是褪色的紅漆，往上是藍，最上面一圈白、夾一條紅線。用刷子拉出來的線：大致是直的，手會抖一點點
      float line = u + (texture2D(tMix, vec2(t*1.9, .37)).b - .5)*.022 + (texture2D(tMix, vec2(t*8., .61)).b - .5)*.007, thin = max(fwidth(u), .0012);
      vec3 coat = vec3(.040, .20, .265);
      coat = mix(vec3(.22, .055, .035), coat, smoothstep(.40 - thin, .40 + thin, line));
      coat = mix(coat, vec3(.66, .65, .59), smoothstep(.715 - thin, .715 + thin, line));
      coat = mix(coat, vec3(.42, .07, .045), smoothstep(.80 - thin, .80 + thin, line)*(1. - smoothstep(.845 - thin, .845 + thin, line)));
      // 漆會粉化、沾上從板縫流下來的髒水
      float runs = smoothstep(.5, .8, texture2D(tMix, vec2(t*13., u*.55)).b*.65 + n3*.35);
      coat = mix(coat, vec3(dot(coat, vec3(.33)))*vec3(1.05, 1.02, .95), .16 + .2*n2)*mix(vec3(1.), vec3(.62, .53, .42), runs*.55);
      if(vTone.b < .5) coat = vec3(.20, .27, .24);
      if(vTone.r + vTone.g + vTone.b < .01) coat = vec3(.05);
      // 眼睛：白底、黑眼珠、外面一圈黑與一道紅
      vec2 e = vec2((t - .868)*6.6, (u - .60)*1.12); e.y -= e.x*.12;
      float d = length(e*vec2(.80, 1.12)), aa = max(fwidth(d), .0015);
      if(vTone.b > .5){
        coat = mix(coat, vec3(.42, .06, .04), 1. - smoothstep(.262 - aa, .262 + aa, d));
        coat = mix(coat, vec3(.02), 1. - smoothstep(.232 - aa, .232 + aa, d));
        coat = mix(coat, vec3(.76, .745, .68), 1. - smoothstep(.206 - aa, .206 + aa, d));
        float iris = length(e*vec2(.9, 1.05) - vec2(.03, .0)), ia = max(fwidth(iris), .0015);
        coat = mix(coat, vec3(.014), 1. - smoothstep(.118 - ia, .118 + ia, iris));
        coat = mix(coat, vec3(.8), 1. - smoothstep(.024 - ia, .024 + ia, length(e - vec2(.068, .042))));
      }
      coat *= mix(.72, 1.12, n1)*mix(.88, 1.08, n3);
      // 剝落：靠近船底與板縫的地方掉得多，眼睛那一塊保留得比較好
      float seam = abs(fract(u*7.) - .5)*2., range_ = distance(cameraPosition, W);
      // 順著木紋一條一條掀起來，邊緣是碎碎的，不是圓圓的一塊
      float worn = n1*.46 + n2*.26 + grain_*.22 + (n3 - .5)*.14 + .01 + smoothstep(.75, 1., seam)*.10 + smoothstep(.34, .0, u)*.16 - (1. - smoothstep(.2, .42, d))*.13;
      float soft_ = clamp(fwidth(worn), .006, .06), bare = smoothstep(.535 - soft_, .535 + soft_, worn), under_ = smoothstep(.505, .535, worn)*(1. - bare);
      vec3 grey = wood_*mix(.62, 1.05, n2);
      // 快掉的地方露出底下淡淡的底漆，深淺不一
      albedo = mix(mix(coat, vec3(.36, .34, .29), under_*smoothstep(.35, .7, n3)*.6), grey, bare);
      gRough = mix(.62, .95, bare);
      // 漆有厚度：邊緣迎光的一面亮、背光的一面暗
      if(range_ < 9.){ vec3 e0 = dFdx(W), e1 = dFdy(W), r0 = cross(e1, N), r1 = cross(N, e0); float det_ = dot(e0, r0), up_ = (1. - bare)*.0011 + n3*.0007*(1. - bare);
        N = normalize(abs(det_)*N - sign(det_)*(dFdx(up_)*r0 + dFdy(up_)*r1)*(1. - smoothstep(4., 9., range_))); }
      // 船舷的壓條擋住天光
      albedo *= mix(1., .55, smoothstep(.955, .985, u));
      float salt = smoothstep(.6, .8, n1)*smoothstep(.5, .1, u); albedo = mix(albedo, vec3(.42, .39, .33), salt*.35);
      if(vTone.b < .5) albedo *= .8; }`}),y=X(e,{maps:e.maps.planks,by:`tri`,scale:.9,bump:.8,rough:.92,key:`spar`,extra:`
    { float n = texture2D(tMix, W.xz*.9 + W.y).b, k = texture2D(tMix, (W.xz + W.y)*2.6).r; float lum = clamp(dot(albedo, vec3(.33))/max(dot(vTone.rgb, vec3(.33)), .02)*3.4, .3, 1.7);
      albedo = mix(vTone.rgb, vec3(.30, .265, .22), smoothstep(.45, .7, n*.6 + k*.4)*.75)*lum; }`}),b=[i.mesh(v),a.mesh(y),o.mesh(X(e,{rough:.95,coat:`rope`}))];e.quality===`low`&&(b[1].castShadow=!1);let x=new ci;x.add(...b);let S=t.height(K.x,K.z);x.rotation.set(-.035,K.yaw,K.list,`YXZ`),x.position.set(K.x,S-.13,K.z),n.add(x),n.updateMatrixWorld(!0);let C=[],[w,T]=[Math.sin(K.yaw),Math.cos(K.yaw)];for(let e=-2.6;e<=2.7;e+=.66)C.push({x:K.x+w*e,z:K.z+T*e,r:s(1.02,.42,Y(.6,2.9,e))});return{group:n,solids:C,triangles:i.triangles+a.triangles+o.triangles}}(it,N);at(`boat`,ut.group),n(.82),yield;let dt=yield*oh(it,N);S.push(dt),at(`plants`,dt.group),n(.94),yield;let en=function(e,t,n){let r=new ci,i=I(88),o=new U;for(let e of dr){let[t,n]=[Math.cos(e.turn),Math.sin(e.turn)],r=o.vertex(e.x,ur,e.z,0,1,0),i=Array.from({length:41},(r,i)=>{let a=i/40*6.2832,s=1.12/(1+.1*Math.sin(a*3+e.x)+.07*Math.sin(a*5+e.z*2)),[c,l]=[Math.cos(a)*s*e.rx,Math.sin(a)*s*e.rz];return o.vertex(e.x+c*t-l*n,ur,e.z+c*n+l*t,0,1,0)});for(let e=0;e<40;e++)o.tri(r,i[e+1],i[e])}let c=new a(o.geometry(),new v({uniforms:{...e.uniforms,uStir:{value:0}},transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec3 W; void main(){ W = (modelMatrix*vec4(position, 1.)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(W, 1.); }`,fragmentShader:`precision highp float; varying vec3 W; uniform float uStir; ${e.common}
      /** 平平的水是一面鏡子，靠對岸的那一段映的是岸邊的石頭，不是天空。沿著倒影的方向走到岸邊，看石頭比視線高多少。回傳石頭的顏色，a 是擋住幾成 */
      vec4 bankAt(Pool o, vec3 r, float lit){
        float flat_ = max(length(r.xz), .001); vec2 way = r.xz/flat_, dq = poolTurn(way, o.way)/o.at.zw;
        float A = dot(dq, dq), B = dot(o.q, dq), C = dot(o.q, o.q), t = (sqrt(max(B*B - A*(C - 1.), 0.)) - B)/A;
        float k = .95/poolWarp(o.q + dq*t, o.at); t = max((sqrt(max(B*B - A*(C - k*k), 0.)) - B)/A, 0.);
        float up = max(r.y, 0.)/flat_, rim = .035, high = 0.;
        // 岸是一出水就站起來的，高低圖半公尺才一格，岸邊會被抹平，所以往外多走一點看它有多高，再當作就在水邊
        for(int i = 0; i < 4; i++){ float s = .32 + .22*float(i*i), h = groundAt(W.xz + way*(t + s)) - ${ur.toFixed(3)}; if(i < 2) rim = max(rim, h); high = max(high, h/(t + s)); }
        high = max(high, rim/(t + .06));
        // 石頭凹凹凸凸，天跟石頭的交界也是
        vec2 at = vec2(dot(W.xz + way*t, vec2(-way.y, way.x)), up*(t + .2)); float rock = texture2D(tMix, at*vec2(.9, 1.6)).b, fine = texture2D(tMix, at*vec2(2.3, 3.1) + .4).a;
        high += (rock - .5)*.09;
        vec3 n = normalize(vec3(-way.x, .7, -way.y)), sky = uDay - uSunC*max(uSunDir.y, 0.)*.3183;
        vec3 c = mix(vec3(.018, .015, .012), vec3(.066, .059, .049), smoothstep(.02, .16, at.y))*mix(.45, 1.5, rock*.6 + fine*.4)*(sky*.75 + uSunC*max(dot(n, uSunDir), 0.)*.3183*lit + lampAt(W, n));
        return vec4(c, smoothstep(-.035, .035, high - up));
      }
      void main(){
        // 照水的深淺收邊：水面是一片平平的圓，直接跟石頭的網格相交會看到一段段折線
        float rim_ = smoothstep(.0, .016, poolBed(W.xz));
        if(rim_ <= 0.) discard;
        vec3 v = cameraPosition - W; float dist = length(v); v /= dist;
        // 風只吹得起一點點皺紋
        vec2 g = (texture2D(tRip, W.xz*.9 - uClock*vec2(.05, .02)).rg - .5)*.055 + (texture2D(tRip, W.zx*1.7 + uClock*vec2(.03, .06)).rg - .5)*.035;
        vec3 n = normalize(vec3(-g.x, 1., -g.y));
        float F = .02 + .98*pow(1. - max(dot(n, v), 0.), 5.), sh = sunlitAt(W, vec3(0., 1., 0.));
        vec4 bank = bankAt(poolNear(W.xz), reflect(-v, n), sh);
        vec3 c = mix(mirrorAt(v, n, .0004), bank.rgb, bank.a)*F*.94 + uSunC*min(glintAt(v, n, .0011), 60.)*sh*(1. - bank.a) + tearsAt(W.xz, .12*uSpark);
        float air = exp(-uHaze*dist);
        gl_FragColor = vec4(c*air + hazeAt(-v)*(1. - air)*F, F)*rim_;
      }`}));c.renderOrder=7,r.add(c);let l=new U;{let[e,t]=[9,8],n=e=>Math.sin(Math.PI*e**.72)**.8,r=[];for(let i=0;i<=e;i++){let a=i/e;r.push(Array.from({length:t+1},(e,r)=>{let i=r/t*6.2832,[o,c]=[Math.sin(i)*.085*n(a),Math.cos(i)*.15*n(a)],u=l.vertex(o,c,.5-a,Math.sin(i),Math.cos(i),0),d=Y(-.4,.7,Math.cos(i));return l.tone(u,s(.17,.034,d),s(.17,.04,d),s(.145,.028,d),1),u}))}for(let n=0;n<e;n++)for(let e=0;e<t;e++)l.tri(r[n][e],r[n][e+1],r[n+1][e]),l.tri(r[n][e+1],r[n+1][e+1],r[n+1][e]);l.quad($(0,.02,-.44),$(0,.15,-.68),$(0,-.13,-.68),$(0,-.02,-.44),`#4a4a38`)}let u=dr.flatMap((e,t)=>Array.from({length:[9,4,2,2][t]},()=>({p:e,a:i.range(0,6.28),rad:i.range(.25,.72),size:i.range(.032,.056),speed:i.range(.35,.8),seed:i.range(0,99),deep:i.range(.35,.72),x:0,z:0,turn:0}))),d=X(e,{both:!0,rough:.35,key:`fish`,extra:`gDeep = max(0., .66 - W.y);`}),f=d.onBeforeCompile;d.onBeforeCompile=(e,t)=>{f.call(d,e,t),e.vertexShader=e.vertexShader.replace(`attribute vec4 tone;`,`attribute vec4 tone; attribute float beat;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.x += sin(beat + position.z*5.)*.09*smoothstep(.35, -.7, position.z);`)};let p=new oe(l.geometry(),d,u.length),m=new et(new Float32Array(u.length),1);m.setUsage(de),p.geometry.setAttribute(`beat`,m),p.castShadow=e.quality!==`low`,p.frustumCulled=!1,r.add(p);let h=new U;{let[e,t]=[11,60],n=[],r=(e,t)=>{let n=Math.cos((t*5/6.2832%1+1)%1*6.2832)*.5+.5,r=s(.3,1,n**1.7),i=e/r;return{reach:r,h:.26*Math.sqrt(Math.max(0,1-i*i))*(.55+.45*n)*(1-.35*e),arm:n}};for(let i=0;i<=e;i++)n.push(Array.from({length:t},(n,a)=>{let o=a/t*6.2832,{reach:s}=r(0,o),c=i/e*s,{h:l,arm:u}=r(c,o),d=(x(Math.cos(o)*c*16,Math.sin(o)*c*16,3)-.5)*.035*(1-i/e),f=h.vertex(Math.cos(o)*c,l+d,Math.sin(o)*c,Math.cos(o)*.6*(i/e),1,Math.sin(o)*.6*(i/e)),p=(u>.86?1.25:.95)*(.82+.36*x(Math.cos(o)*c*22,Math.sin(o)*c*22,7));return h.tone(f,.52*p,.115*p,.045*p,.4+.6*(1-i/e)),f}));for(let r=0;r<e;r++)for(let e=0;e<t;e++){let i=(e+1)%t;h.tri(n[r][e],n[r][i],n[r+1][e]),h.tri(n[r][i],n[r+1][i],n[r+1][e])}}let g=h.geometry();g.computeVertexNormals();let _=X(e,{rough:.6,tinted:!0,key:`star`,extra:`if(W.y < .665){ gDeep = .66 - W.y; }`}),y=[[-5.68,30.74,.075,1,1,1],[-4.98,30.3,.055,.5,1.6,3.6],[-5.02,30.92,.062,1.2,1.25,.7],[-8.95,33.6,.06,1,.9,1]].map(([e,t,n,r,i,a],o)=>({x:e,z:t,size:n,turn:o*1.7,tint:[r,i,a]})),b=new oe(g,_,y.length);g.setAttribute(`tint`,new et(new Float32Array(y.flatMap(e=>[...e.tint])),3)),b.receiveShadow=!0,b.frustumCulled=!1,r.add(b);let S=new ci,C=[];{let t=new a(n.geometry(n.header.meshes.lambis),X(e,{maps:e.maps.props,by:`scan`,rough:.6}));(function(e,t){let n=e.getAttribute(`position`).count,r=new U;r.open=t;for(let e=0;e<n;e++)r.vertex(0,0,0,0,1,0);r.tri(0,0,0),e.setAttribute(`tone`,r.geometry().getAttribute(`tone`))})(t.geometry,1),t.scale.setScalar(.52),t.position.set(-.012,.012,0),t.rotation.set(.25,.3,.42);let r=X(e,{rough:.5,coat:`crust`}),i=new U;i.add(new L(.0085,12,9).scale(1.5,.8,1),new E().makeTranslation(.02,.011,0),`#a8492a`);for(let e of[-1,1])i.tube([$(.028,.014,e*.004),$(.033,.021,e*.0055)],9e-4,5,`#c46a40`),i.add(new L(.0017,8,6),new E().makeTranslation(.0335,.0222,e*.0058),`#0c0a09`),i.tube([$(.028,.012,e*.003),$(.045,.02,e*.012),$(.058,.017,e*.022)],4e-4,4,`#c98a5a`);S.add(t,i.mesh(r));for(let e of[-1,1])for(let t=0;t<4;t++){let n=new U,i=t===0,[a,o]=i?[.012,.011]:[.015,.02];if(n.tube([$(0,0,0),$(a*.8,.007,e*a),$(a*.8+o*.75,i?.001:-.011,e*(a+o*.65))],e=>s(i?.0026:.0019,i?.0024:5e-4,e),6,`#b8552f`),i)for(let t of[-1,1])n.tube([$(a*.8+o*.75,.001,e*(a+o*.65)),$(a*.8+o*1.5,.001+t*.0028,e*(a+o*.7)),$(a*.8+o*2.05,.001+t*6e-4,e*(a+o*.55))],e=>s(.0024,5e-4,e),6,`#c8653a`);let c=new ci;c.position.set(.02-t*.0045,.0115,e*.005),c.rotation.y=e*(t*.42-.2),c.add(n.mesh(r)),C.push({pivot:c,side:e,i:t}),S.add(c)}S.traverse(t=>{t instanceof a&&(t.receiveShadow=!0,t.castShadow=e.quality!==`low`)})}r.add(S);let w={t:0,on:1,step:0},T=dr[0],D=e=>{let t=1.24/(1+.1*Math.sin(e*3+T.x)+.07*Math.sin(e*5+T.z*2)),[n,r]=[Math.cos(e)*t*T.rx,Math.sin(e)*t*T.rz],[i,a]=[Math.cos(T.turn),Math.sin(T.turn)];return $(T.x+n*i-r*a,0,T.z+n*a+r*i)},O=new U;O.crude=e.quality===`low`;{let e=e=>.075*Math.sin(Math.PI*z(e*.96+.03))**.75,t=Array.from({length:13},(e,t)=>$(0,.012*Math.sin(t/12*3),.27-t/12*.54));O.tube(t,e,10,`#e9ebea`),O.tube([$(0,.002,.25),$(0,-.004,.315)],e=>s(.012,.003,e),6,`#e0a93a`);for(let e of[-1,1])O.add(new L(.007,6,4),new E().makeTranslation(e*.03,.018,.2),`#161616`);O.quad($(-.02,.012,-.24),$(.02,.012,-.24),$(.075,.014,-.4),$(-.075,.014,-.4),`#f1f2f0`);let n=(e,t,n,r,i,a,o,c)=>{for(let l=0;l<5;l++){let u=[l/5,(l+1)/5].map(c=>{let[l,u,d]=[e*s(t,n,c),s(a,o,c),s(r,i,c)];return[$(l,.004,u),$(l,.018,u-d*.35),$(l,-.002,u-d)]}),[d,f]=e>0?u:u.reverse();O.quad(d[0],f[0],f[1],d[1],c(l/5)),O.quad(d[1],f[1],f[2],d[2],c(l/5+.05))}};for(let e of[-1,1])n(e,.03,.34,.17,.15,.1,.16,()=>`#9aa3a8`),n(e,.34,.76,.15,.03,.16,-.01,e=>e>.62?`#23262a`:`#a3abb0`)}let k=X(e,{both:!0,thin:!0,rough:.8}),A=k.onBeforeCompile;k.onBeforeCompile=(e,t)=>{A.call(k,e,t),e.vertexShader=e.vertexShader.replace(`attribute vec4 tone;`,`attribute vec4 tone; attribute vec2 flap;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      { float w = abs(position.x), a = flap.x*smoothstep(.08, .16, w), in_ = min(w, .34), out_ = max(w - .34, 0.);
        transformed.x = sign(position.x)*(in_*cos(a) + out_*cos(a + flap.y));
        transformed.y += in_*sin(a) + out_*sin(a + flap.y); }`)};let j=Array.from({length:6},(e,t)=>({size:i.range(1.15,1.4),r:i.range(12,30),h:i.range(7,15),a:i.range(0,6.28),v:i.range(.16,.24),cx:[-6,-12,2,-18,-20,-8][t],cz:[14,-14,-30,30,-60,44][t],seed:t*7.3,at:$(0,0,0)})),M=new oe(O.geometry(),k,j.length),ee=new et(new Float32Array(j.length*2),2);ee.setUsage(de),M.geometry.setAttribute(`flap`,ee),M.frustumCulled=!1,r.add(M);let N=new U;{let e=(e,t,n)=>$(e,t,n);for(let t of[-1,1]){let n=(e,n,r,i,a)=>t>0?N.quad(e,n,r,i,a):N.quad(n,e,i,r,a);n(e(t*1.5,-.6,5),e(t*1.5,-.6,-5),e(t*1.9,1.3,-5.4),e(t*1.9,1.5,5),`#2f6f86`),n(e(t*.1,-.6,8.2),e(t*1.5,-.6,5),e(t*1.9,1.5,5),e(t*.1,2.5,9.6),`#2f6f86`),n(e(t*1.9,1.3,5),e(t*1.9,1.2,-5.4),e(t*1.92,1.5,-5.4),e(t*1.92,1.8,5),`#e6e4da`)}N.quad(e(-1.5,-.6,-5),e(1.5,-.6,-5),e(1.9,1.5,-5.4),e(-1.9,1.5,-5.4),`#28596c`),N.quad(e(-1.9,1.3,5),e(1.9,1.3,5),e(1.9,1.25,-5.4),e(-1.9,1.25,-5.4),`#8a8578`),N.box(new E().makeTranslation(0,2.5,-1.6),2.4,2.5,3.4,`#f0eee6`,.08),N.box(new E().makeTranslation(0,3.1,.14),2,.8,.06,`#22323a`,.01),N.box(new E().makeTranslation(0,3.86,-1.6),2.8,.14,3.9,`#c8503a`,.04);for(let[e,t]of[[-3.9,6.4],[4.6,5.6]])N.tube([$(0,1.2,e),$(0,t,e)],.07,6,`#d8d8d2`);N.tube([$(0,6.3,-3.9),$(0,5.5,4.6)],.03,4,`#444`)}let P=X(e,{rough:.6,both:!0,key:`ship`,extra:`gDeep = 0.;`}),re=[[-150,-30,1.2,1],[-205,34,2.4,1.1],[-122,92,.4,.9],[-260,-92,2,1.2]].map(([e,t,n,r])=>({x:e,z:t,turn:n,size:r})),ie=new oe(N.geometry(),P,re.length);ie.frustumCulled=!1,r.add(ie);let ae=new U;for(let[e]of re.entries()){for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=ae.vertex(e,0,0,t,n,0);ae.tone(r,e,t,n,1)}ae.tri(e*4,e*4+1,e*4+2),ae.tri(e*4,e*4+2,e*4+3)}let se=new a(ae.geometry(),new v({uniforms:{...e.uniforms,uAt:{value:re.map(e=>$(e.x,5.4*e.size,e.z))}},transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`attribute vec4 tone; uniform vec3 uAt[${re.length}]; varying vec2 vQ; varying float vK;
      void main(){ vec3 c = uAt[int(tone.x + .5)]; vQ = tone.yz; vK = tone.x;
        vec4 v = viewMatrix*vec4(c.x, c.y*.5, c.z, 1.); v.xy += vec2(tone.y*7., tone.z*24.); gl_Position = projectionMatrix*v; }`,fragmentShader:`precision highp float; uniform float uLamp, uClock; varying vec2 vQ; varying float vK;
      void main(){
        vec2 q = vQ*vec2(7., 24.); float on = smoothstep(.5, .95, uLamp);
        // 一排集魚燈，下面是被浪打碎的倒影
        float row = 0.; for(int i = -2; i <= 2; i++) row += exp(-dot(q - vec2(float(i)*1.3, 2.7), q - vec2(float(i)*1.3, 2.7))*5.);
        float halo = exp(-length(q - vec2(0., 2.7))*.55)*.16;
        float shake = sin(q.y*3.1 + uClock*2.1 + vK)*.5 + sin(q.y*7.3 - uClock*3.2)*.3;
        float mirror_ = exp(-pow((q.x + shake*.55)/1.6, 2.))*smoothstep(-1.4, -3., q.y)*exp((q.y + 3.)*.16)*(.5 + .5*sin(q.y*5. + uClock*3. + shake*2.));
        vec3 c = mix(vec3(.75, 1., .92), vec3(1., .86, .6), step(1.5, mod(vK, 2.) + .6));
        gl_FragColor = vec4(c*(row*2.4 + halo + max(mirror_, 0.)*.34)*on, 1.);
      }`}));se.frustumCulled=!1,se.renderOrder=11,r.add(se);let[ce,le,ue,tt,R]=[new E,new dc,new dc,new V,new V];p.visible=b.visible=S.visible=!1;for(let e of[p,b,S,se])e.userData.later=!0;let B=new V,nt=new ne,rt=0;return{group:r,update:(n,r,a)=>{let o=a.distanceTo(R.set(T.x,ur,T.z)),c=o<9;if(e.light.lively=o<5&&e.quality!==`low`,p.visible=b.visible=S.visible=c,c){rt=Math.max(0,rt-n*.7),u.forEach((e,i)=>{let a=1+rt*5;e.a+=n*e.speed*a*(.55+.45*F(r*.4,e.seed));let o=e.rad*(.85+.2*F(r*.3,e.seed+5)),[c,l]=[Math.cos(e.p.turn),Math.sin(e.p.turn)],[u,d]=[Math.cos(e.a)*o*e.p.rx,Math.sin(e.a)*o*e.p.rz],[f,h]=[e.p.x+u*c-d*l,e.p.z+u*l+d*c],g=Math.atan2(f-e.x,h-e.z);Math.hypot(f-e.x,h-e.z)>1e-5&&(e.turn=g),e.x=f,e.z=h;let _=t.height(f,h),v=s(_+.03,ur-.035,e.deep)+.008*Math.sin(r*.8+e.seed);p.setMatrixAt(i,ce.compose(R.set(f,v,h),le.setFromAxisAngle(sd,e.turn),tt.setScalar(ei(e.p,f,h)<.96?e.size:1e-4))),m.setX(i,m.getX(i)+n*(5+9*e.speed*a))}),p.instanceMatrix.needsUpdate=!0,m.needsUpdate=!0,y.forEach((e,n)=>{let i=e.turn+.09*Math.sin(r*.05+n*2),[a,o]=[e.x+.05*Math.sin(r*.013+n),e.z+.05*Math.cos(r*.011+n*3)];B.set(t.height(a-.06,o)-t.height(a+.06,o),.12,t.height(a,o-.06)-t.height(a,o+.06)).normalize(),b.setMatrixAt(n,ce.compose(R.set(a,t.height(a,o)+.002,o),le.setFromUnitVectors(sd,B).multiply(ue.setFromAxisAngle(sd,i)),tt.setScalar(e.size)))}),b.instanceMatrix.needsUpdate=!0,w.t-=n,w.t<0&&(w.on=+!w.on,w.t=w.on?i.range(2.5,6):i.range(1.5,4)),w.step+=w.on*n*.022;let e=2.1+w.step,[a,o]=[D(e),D(e+.04)];a.y=t.height(a.x,a.z),S.position.copy(a),S.rotation.y=-Math.atan2(o.z-a.z,o.x-a.x);for(let e of C){let t=w.on*Math.sin(r*11+e.i*1.6+(e.side>0?3.1:0));e.pivot.rotation.y=e.side*(e.i*.42-.2)+t*.24,e.pivot.rotation.x=e.side*Math.max(0,w.on*Math.cos(r*11+e.i*1.6+(e.side>0?3.1:0)))*-.3}}for(let[e,i]of j.entries()){i.a+=n*i.v*(.9+.2*F(r*.2,i.seed));let o=i.r*(.8+.25*F(r*.07,i.seed+3)),[s,c]=[i.cx+Math.cos(i.a)*o,i.cz+Math.sin(i.a)*o],l=cd(i.h+2.4*F(r*.13,i.seed+1),t.height(s,c)+6);i.at.set(s,cd(l,a.y+11-.9*Math.hypot(s-a.x,c-a.z)),c);let u=Y(.35,.7,F(r*.24,i.seed+9));ee.setXY(e,.16+Math.sin(r*9.5+i.seed)*.52*u,-.24+Math.sin(r*9.5+i.seed-.9)*.4*u),M.setMatrixAt(e,ce.compose(i.at,le.setFromEuler(nt.set(0,-i.a,.34+.12*F(r*.3,i.seed),`YXZ`)),tt.setScalar(i.size)))}M.instanceMatrix.needsUpdate=ee.needsUpdate=!0,re.forEach((e,t)=>{let n=.03*Math.sin(r*.9+t*2);R.set(e.x+r*.35*Math.cos(e.turn)*(t%2?1:-1),.15*Math.sin(r*.7+t),e.z),se.material.uniforms.uAt.value[t].set(R.x,5.4*e.size,R.z),ie.setMatrixAt(t,ce.compose(R,le.setFromAxisAngle(sd,e.turn).multiply(ue.setFromAxisAngle($(0,0,1),n)),tt.setScalar(e.size)))}),ie.instanceMatrix.needsUpdate=!0,se.visible=e.light.lampK.value>.45},startle:(e,t)=>{Math.hypot(e-T.x,t-T.z)<3.4&&(rt=1)},gull:j[0].at,pool:$(T.x,ur,T.z)}}(it,N,l);at(`life`,en.group);let tn=st(B,new V(rr.x,rr.y,rr.z),rr.yaw);S.push(tn),at(`taxi`,tn.group);let nn=M?at(`taxi far`,function(e){let t=new U,n=Q(rr.x,rr.y,rr.z,rr.yaw);for(let[e,r,i,a,o,s]of[[.2,.03,1.5,.24,3.9,`#141413`],[.59,.03,1.66,.62,4.26,`#e2a20f`],[1.1,.2,1.36,.38,2,`#1b1f1f`],[1.33,.24,1.24,.08,1.3,`#e2a20f`],[1.45,-.05,.36,.11,.14,`#fff1c4`]])t.box(new E().multiplyMatrices(n,Q(0,e,r)),i,a,o,s,.03);return t.mesh(X(e,{rough:.5}))}(it)):null;nn&&(nn.visible=!1,nn.userData.later=!0),yield;let W=[...ot.solids,...H.solids,...ut.solids,...dt.solids],{rounds:on}=function(e,t){let[n,r]=[Math.ceil((tr.x1-tr.x0)/.6)+2,Math.ceil((tr.z1-tr.z0)/.6)+2],i=(e,t)=>[tr.x0+(e-.5)*.6,tr.z0+(t-.5)*.6],a=new Uint8Array(n*r);for(let t=0;t<r;t++)for(let r=0;r<n;r++){let[o,s]=i(r,t);a[t*n+r]=+!!oa(e,o,s)}let o=(e,r)=>{let[o,s]=i(e,r);return a[r*n+e]===1&&t.every(e=>Math.hypot(e.x-o,e.z-s)>e.r+.252)},s=new Uint8Array(n*r),c=[Math.round((nr.x-tr.x0)/.6+.5),Math.round((nr.z-tr.z0)/.6+.5)],l=[c[1]*n+c[0]];s[l[0]]=1;let u=new Set;for(let e=0;e<l.length;e++){let[t,i]=[l[e]%n,Math.floor(l[e]/n)];for(let e=-1;e<=1;e++)for(let c=-1;c<=1;c++){let[d,f]=[t+c,i+e];if(d<0||f<0||d>=n||f>=r)continue;let p=f*n+d;a[p]||u.add(p),c&&e||!s[p]&&o(d,f)&&(s[p]=1,l.push(p))}}return{rounds:[...u].map(e=>{let[t,r]=i(e%n,Math.floor(e/n));return{x:t,z:r,r:.4}}),reach:(e,t)=>{let[r,i]=[Math.round((e-tr.x0)/.6+.5),Math.round((t-tr.z0)/.6+.5)];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)if(s[(i+e)*n+r+t])return!0;return!1},area:l.length*.6*.6}}(N,W),sn=new V(8,.2,2),ln=[{at:sn,cue:`sea`,far:7},{at:new V(G.x,20,G.z),cue:`lighthouse`,far:160},{at:new V(K.x,1.2,K.z),cue:`boat`,far:11},{at:new V(-6,.9,30),cue:`rocks`,far:9},{at:en.pool,cue:`pool`,far:3.6},{at:new V(-30,2.6,47),cue:`pier`,far:12},{at:new V(-16,1.6,-59),cue:`cave`,far:14},{at:new V(27,4,2),cue:`dune`,far:10},{at:en.gull,cue:`gull`,far:34},...dt.flowers.filter((e,t)=>t%9==0).map(e=>({at:e,cue:`flower`,far:4}))],un=M?[ct.group,ot.sea]:[],dn=e=>un.forEach(t=>t.traverse(t=>{t.castShadow=e}));dn(!1),n(1);let er=0,sr=0;return{id:`beach`,name:`燈塔灣`,waves:P,cab:tn,scene:R,light:B,bounds:tr,solids:[...on,...W],start:nr,spots:la(N),nooks:ua,sights:ln,lines:ld,ground:(e,t)=>N.ground(e,t),tread:(e,t)=>sa(N,e,t,P.edge(t)),sound:new rd(e.sound,P),update(t,n,r){er=n,P.update(Math.min(t,.1)),B.spin(t,er),function(t){ce.uPixel.value=2*Math.tan(t.fov*Math.PI/360)/(e.stage.inner.y*t.zoom)}(r),sr+=(1-ia(r.position.x,r.position.z)-sr)*Math.min(1,t*1.6),B.adapt=1+(.7+.35*B.lampK.value)*sr,H.update(t,er,r.position),en.update(t,er,r.position),tn.update(t),nn&&(nn.visible=Math.hypot(r.position.x-rr.x,r.position.z-rr.z)>(nn.visible?58:62),tn.group.visible=!nn.visible);let i=(r.getWorldDirection(dl),{yaw:Math.atan2(-dl.x,-dl.z),wide:Math.atan(Math.tan(r.fov*Math.PI/360)*r.aspect)});dt.near(r.position,i),ot.near(r.position),lt.update(r.position,er),en.startle(r.position.x,r.position.z);let a=Math.min(36,Math.max(-48,r.position.z));sn.set(cn(a)+Math.max(-.5,P.edge(a)),.12,a),B.stale&&(dt.near(r.position),dn(!0),B.stale=!T.whole(()=>B.rebuild(R)),dn(!1),dt.near(r.position,i))},spark(e){ce.uSpark.value=B.spark=e},dispose:()=>c(S)}}var ug=({app:e,root:t,walker:n,region:r})=>{let{cab:i}=r;return{tap(a,o){if(n.locked)return!0;let s=it(a,o,n.camera);if(!i.hit(s))return!1;let c=at(s,r.ground);if(c&&c.distanceTo(s.origin)<i.group.position.distanceTo(s.origin)-3)return!1;i.hail(),ot(e.sound);let l=t.querySelector(`.roam-home`);return l?.classList.remove(`call`),l?.offsetWidth,l?.classList.add(`call`),e.toast(l?`要回去的時候，按左上角的「${l.getAttribute(`aria-label`)}」。`:`司機在這裡等我們。`,3200),!0}}};export{ug as extra,cg as open,lg as raising};