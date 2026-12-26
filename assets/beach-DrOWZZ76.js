import{$i as i,Ar as oe,Br as sa,Ei as dc,Fr as e,Gi as a,Gs as o,Hn as s,Hr as c,Hs as l,Ji as u,Js as d,Ki as f,Kr as p,Ks as m,Lr as h,Ni as g,Or as _,Qr as v,Ri as y,Rr as b,Si as x,Ti as S,Tr as C,Ur as w,Vr as T,Ws as E,Xr as D,Yi as O,Yr as k,Zr as A,_i as j,ar as M,ci as N,dr as P,ei as F,fr as ee,gr as te,hi as I,hr as ne,ir as L,kr as re,lr as ie,na as ae,oi as t,pi as se,pr as ce,qi as le,qr as ue,qs as R,qt as de,ta as z,ui as et,vr as B,wi as tt,wr as nt,xr as rt,zi as it}from"./index-DKZYFqiL.js";import{c as at,n as ot}from"./touch-D53XIyHS.js";import{n as st}from"./hum-CgNddLJH.js";import{t as ct}from"./taxi-B9DFQdsD.js";var lt=new B,V=new f,H=class{p=[];n=[];t=[];c=[];i=[];open=1;crude=!1;get triangles(){return this.i.length/3}vertex(e,t,n,r,i,a,o=0,s=0,c=0xffffff,l=this.open){return this.p.push(e,t,n),this.n.push(r,i,a),this.t.push(o,s),lt.set(c),this.c.push(lt.r,lt.g,lt.b,l),this.p.length/3-1}tone(e,t,n,r,i){this.c.splice(e*4,4,t,n,r,i)}tri(e,t,n){this.i.push(e,t,n)}sides(e){return this.crude?Math.max(3,Math.round(e*.6)):e}quad(e,t,n,r,i=0xffffff,a=[0,0,1,1],o=this.open){V.subVectors(t,e).cross(new f().subVectors(r,e)).normalize();let{x:s,y:c,z:l}=V,u=typeof o==`number`?[o,o,o,o]:o,d=[this.vertex(e.x,e.y,e.z,s,c,l,a[0],a[1],i,u[0]),this.vertex(t.x,t.y,t.z,s,c,l,a[2],a[1],i,u[1]),this.vertex(n.x,n.y,n.z,s,c,l,a[2],a[3],i,u[2]),this.vertex(r.x,r.y,r.z,s,c,l,a[0],a[3],i,u[3])];this.i.push(d[0],d[1],d[2],d[0],d[2],d[3])}add(e,t=new k,n=0xffffff,r=this.open){let i=this.p.length/3,[a,o,s]=[e.getAttribute(`position`),e.getAttribute(`normal`),e.getAttribute(`uv`)],c=new k().copy(t).invert().transpose();for(let e=0;e<a.count;e++)V.fromBufferAttribute(a,e).applyMatrix4(t),this.p.push(V.x,V.y,V.z),V.fromBufferAttribute(o,e).transformDirection(c),this.n.push(V.x,V.y,V.z),this.t.push(s?.getX(e)??0,s?.getY(e)??0),lt.set(n),this.c.push(lt.r,lt.g,lt.b,r);let l=t.determinant()<0,u=(e,t,n)=>l?this.i.push(e,n,t):this.i.push(e,t,n);if(e.index)for(let t=0;t<e.index.count;t+=3)u(i+e.index.getX(t),i+e.index.getX(t+1),i+e.index.getX(t+2));else for(let e=0;e<a.count;e+=3)u(i+e,i+e+1,i+e+2);return this}box(e,t,n,r,i=0xffffff,a=Math.min(t,n,r)*.08){return this.add(function(e,t,n,r){let i=new ee,[a,o]=[[],[]],s=[e/2,t/2,n/2],c=Math.min(r,s[0]*.98,s[1]*.98,s[2]*.98),l=(e,t)=>e.map((e,n)=>e*(s[n]-(n===t?0:c))),u=e=>{let[t,n,r]=e.map(e=>new f(...e)),i=new f().subVectors(n,t).cross(new f().subVectors(r,t)).normalize(),s=e.reduce((e,t)=>e.add(new f(...t)),new f),c=i.dot(s)<0?[...e].reverse():e;i.dot(s)<0&&i.negate();for(let e=1;e<c.length-1;e++)for(let t of[c[0],c[e],c[e+1]])a.push(...t),o.push(i.x,i.y,i.z)};for(let e=0;e<3;e++)for(let t of[-1,1]){let[n,r]=[(e+1)%3,(e+2)%3];u([[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,a])=>{let o=[0,0,0];return o[e]=t,o[n]=i,o[r]=a,l(o,e)}))}if(c>1e-5){for(let e=0;e<3;e++)for(let t of[-1,1])for(let n of[-1,1]){let[r,i]=[(e+1)%3,(e+2)%3],a=(a,o)=>{let s=[0,0,0];return s[e]=a,s[r]=t,s[i]=n,l(s,o)};u([a(-1,r),a(1,r),a(1,i),a(-1,i)])}for(let e of[-1,1])for(let t of[-1,1])for(let n of[-1,1])u([l([e,t,n],0),l([e,t,n],1),l([e,t,n],2)])}return i.setAttribute(`position`,new P(new Float32Array(a),3)),i.setAttribute(`normal`,new P(new Float32Array(o),3)),i}(t,n,r,this.crude?0:a),e,i)}tube(e,t,n,r=0xffffff,i=!0){let a=this.sides(n),o=e.length,s=new f,c=new f(0,1,0),l=new f,u=[];for(let n=0;n<o;n++){s.subVectors(e[Math.min(o-1,n+1)],e[Math.max(0,n-1)]).normalize(),n===0&&c.set(+(Math.abs(s.y)>.9),Math.abs(s.y)>.9?0:1,0),c.addScaledVector(s,-c.dot(s)).normalize(),l.crossVectors(s,c);let i=typeof t==`number`?t:t(n/(o-1));u.push(this.p.length/3);for(let t=0;t<=a;t++){let o=t/a*Math.PI*2,[s,u]=[Math.cos(o),Math.sin(o)];V.set(0,0,0).addScaledVector(c,s).addScaledVector(l,u);let{x:d,y:f,z:p}=V;this.vertex(e[n].x+d*i,e[n].y+f*i,e[n].z+p*i,d,f,p,t/a,n,r)}}for(let e=0;e<o-1;e++)for(let t=0;t<a;t++){let[n,r]=[u[e]+t,u[e+1]+t];this.i.push(n,n+1,r,n+1,r+1,r)}if(i)for(let[t,n]of[[0,-1],[o-1,1]]){s.subVectors(e[Math.min(o-1,t+1)],e[Math.max(0,t-1)]).normalize().multiplyScalar(n);let i=this.vertex(e[t].x,e[t].y,e[t].z,s.x,s.y,s.z,.5,.5,r),c=this.p.length/3;for(let e=0;e<=a;e++){let n=(u[t]+e)*3;this.vertex(this.p[n],this.p[n+1],this.p[n+2],s.x,s.y,s.z,.5,.5,r)}for(let e=0;e<a;e++)n<0?this.i.push(i,c+e+1,c+e):this.i.push(i,c+e,c+e+1)}return this}geometry(){let e=new ee;return e.setAttribute(`position`,new P(new Float32Array(this.p),3)),e.setAttribute(`normal`,new P(new Float32Array(this.n),3)),e.setAttribute(`uv`,new P(new Float32Array(this.t),2)),e.setAttribute(`tone`,new P(new Float32Array(this.c),4)),e.setIndex(this.i),e}mesh(e,t=!0){let n=new D(this.geometry(),e);return n.castShadow=t,n.receiveShadow=!0,n}},[ut,dt,U,en]=[new e,new k,new f,new f],tn=1.3;function nn(e,t=10,n=20,r=1/0,i){let a=e.geometry,[o,s]=[a.getAttribute(`position`),a.index.array],c=s.length/3,l=e=>{let[r,i]=[Math.floor(o.getZ(e)/t)+64,Math.min(63,Math.max(0,Math.floor(o.getX(e)/n)+32))];return r*64+(r&1?63-i:i)},u=Int32Array.from({length:c},(e,t)=>l(s[t*3])),d=Uint32Array.from(u.keys()).sort((e,t)=>u[e]-u[t]||e-t),p=e.material.side===0&&c>300&&c<(i?12e4:6e4),m=p?c*3:0,h=o.count>65535?new Uint32Array(m+c*3):new Uint16Array(m+c*3),g=[],_=new Float32Array(p?c*4:0),v=(e,t,n,r,i)=>{V.fromBufferAttribute(o,n),U.fromBufferAttribute(o,r).sub(V).cross(en.fromBufferAttribute(o,i).sub(V)).normalize(),e.set([U.x,U.y,U.z,U.dot(V)],t*4)};d.forEach((e,t)=>{t&&u[e]===u[d[t-1]]||g.push({start:m+t*3,end:0,a:t*3,b:0,box:new ie,far:[]});let n=g[g.length-1];n.end=m+t*3+3,n.b=t*3+3;for(let r=0;r<3;r++)h[t*3+r]=h[m+t*3+r]=s[e*3+r],n.box.expandByPoint(V.fromBufferAttribute(o,s[e*3+r]));p&&v(_,t,s[e*3],s[e*3+1],s[e*3+2])});let y=p?i:void 0,b=new Float32Array(y?y.index.length/3*4:0),x=y?Uint8Array.from(d,e=>y.fine[e]):null;if(y)for(let e=0;e<y.index.length/3;e++){let[t,n,r]=[y.index[e*3],y.index[e*3+1],y.index[e*3+2]];v(b,e,t,n,r);let i=l(t),a=g.find(e=>u[d[(e.start-m)/3]]===i)??g[0];a.far.push(e);for(let e of[t,n,r])a.box.expandByPoint(V.fromBufferAttribute(o,e))}let S=new P(h,1);p&&S.setUsage(re),a.setIndex(S);let C=new f(1/0,0,0),w=({x:e,y:t,z:n})=>{if(Math.hypot(e-C.x,t-C.y,n-C.z)<tn)return;C.set(e,t,n);let r=0,i=y?.lots.map(t=>Math.hypot(e-t.x,n-t.z)>t.within);for(let a of g){if(a.a=r,i)for(let o of a.far){let a=o*4;!i[y.lot[o]]||b[a]*e+b[a+1]*t+b[a+2]*n<b[a+3]-tn||(h[r++]=y.index[o*3],h[r++]=y.index[o*3+1],h[r++]=y.index[o*3+2])}for(let o=a.start;o<a.end;o+=3){let a=(o-m)/3*4;i&&i[x[a/4]]||_[a]*e+_[a+1]*t+_[a+2]*n<_[a+3]-tn||(h[r++]=h[o],h[r++]=h[o+1],h[r++]=h[o+2])}a.b=r}S.clearUpdateRanges(),S.addUpdateRange(0,r),S.needsUpdate=!0},T=(e,t,n=1/0)=>{ut.setFromProjectionMatrix(dt.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let[r,i]=[1/0,0];V.setFromMatrixPosition(e.matrixWorld),p&&!t&&w(V);for(let e of g)if(ut.intersectsBox(e.box)&&e.box.distanceToPoint(V)<n){let[n,a]=t?[e.start,e.end]:[e.a,e.b];if(n>=a)continue;r=Math.min(r,n),i=Math.max(i,a)}r<i?a.setDrawRange(r,i-r):a.setDrawRange(0,-1)},E=()=>a.setDrawRange(m,c*3);return E(),e.onBeforeRender=(e,t,n)=>T(n,!1,r),e.onBeforeShadow=(e,t,n,r)=>T(r,!0),e.onAfterRender=e.onAfterShadow=E,e}function rn(e){let t=new Map;for(let{geometry:n}of e)if(!t.has(n)){let e=[...new Set(Array.from(n.index.array))];t.set(n,{used:e,to:new Map(e.map((e,t)=>[e,t]))})}let n=e.reduce((e,n)=>e+t.get(n.geometry).used.length,0),[r,i,a,o,s]=[new Float32Array(n*3),new Int8Array(n*3),new Float32Array(n*2),new Float32Array(n*4),new Int16Array(n*4)],c=new Uint32Array(e.reduce((e,t)=>e+t.geometry.index.count,0)),[l,u,d]=[new se,new f,new k],[p,m]=[0,0];for(let{geometry:n,matrix:f,tone:h}of e){let{used:e,to:g}=t.get(n),[_,v,y]=[n.getAttribute(`position`),n.getAttribute(`normal`),n.getAttribute(`uv`)];f.decompose(V,l,u),d.copy(f).invert().transpose();let b=[l.x,l.y,l.z,l.w].map(e=>Math.round(e*32767));for(let[t,n]of e.entries())V.fromBufferAttribute(_,n).applyMatrix4(f).toArray(r,(p+t)*3),V.fromBufferAttribute(v,n).transformDirection(d).multiplyScalar(127).round().toArray(i,(p+t)*3),a.set([y.getX(n),y.getY(n)],(p+t)*2),o.set(h,(p+t)*4),s.set(b,(p+t)*4);for(let e of n.index.array)c[m++]=g.get(e)+p;p+=e.length}let h=new ee;return h.setAttribute(`position`,new P(r,3)),h.setAttribute(`normal`,new P(i,3,!0)),h.setAttribute(`uv`,new P(a,2)),h.setAttribute(`tone`,new P(o,4)),h.setAttribute(`spin`,new P(s,4,!0)),h.setIndex(new P(c,1)),h}var W=(e,t,n,r)=>o(e*n+r*1.7,t*n-r*.9,r+.37)*2-1,an=(e,t,n,r)=>1-Math.abs(W(e,t,n,r)),on=(e,t,n)=>{let r=l(.5+.5*(e-t)/n);return E(t,e,r)+n*r*(1-r)};function sn(e){return e>-10?8-7*((e+10)/54)**2:8-26*((-10-e)/50)**2.2}var cn=e=>12.6+1.4*Math.sin(e*.083+1.1)+.7*Math.sin(e*.21),ln=[[-33,20,-93,-61],[8,20,-61,-46],[4,32,36,54]],un=[-38,13,50.4,54.3],dn={low:5.4,mid:11,high:11},er={x0:-37,x1:31.5,z0:-93,z1:53},tr={x:14,z:51,yaw:.27},nr={x:14.3,y:6.36,z:56.35,yaw:Math.PI/2+.03},rr={x0:-31,x1:.6,z0:42.6,z1:46.4,y:2.5,wall:{z0:46.4,z1:47.2,y:3.5}},G={x:-17.5,z:-82.5,r:2.35,base:9.3,lamp:24.2},ir=Math.atan2(4.3,4.1),ar=[G.x+Math.sin(ir)*3.02,G.base+3.62,G.z+Math.cos(ir)*3.02],K={x:13.6,z:-10.2,yaw:-.52,length:6.6,beam:2.1,list:.3},q={path:[[7.4,-54.2],[3.6,-56.6],[-2.6,-58.9],[-9.4,-60.2],[-15.6,-59.6],[-20.5,-57.8]],floor:[1.25,1.2,1,.78,.2,-.7],half:[2.7,2.3,2.05,2.5,3,3.6],roof:[4.4,3.7,3.1,3.5,4.5,5.6]},J={x:-11.1,y:1.34,z:-61.9},or={path:[[8.5,-44],[13.2,-51.5],[15.2,-58.5],[12.6,-65],[4.5,-71],[-5,-75.8],[-13,-78.2]],y:[1,2,3.9,5.9,7.7,8.9,9.3]},sr={path:[[14,51.5],[12.6,46.5],[9,40.5],[7.6,34.5],[8.6,28]],y:[6.25,5.2,2.95,1.45,.95]},cr={path:[[12.6,46.5],[6.5,44.8],[2.4,44.4],[2.2,39.5],[.6,35]],y:[5.2,3.1,2.5,1.55,.86]},lr=.66,ur=[{x:-5.3,z:30.6,rx:1.25,rz:.86,turn:.4,deep:.34},{x:-8.6,z:33.4,rx:.8,rz:.55,turn:-.5,deep:.22},{x:-2.7,z:33.8,rx:.62,rz:.5,turn:.9,deep:.18},{x:-7.4,z:27.9,rx:.5,rz:.72,turn:.2,deep:.2}];function dr(e,t,n){let[r,i]=[Math.cos(e.turn),Math.sin(e.turn)],[a,o]=[t-e.x,n-e.z],[s,c]=[(a*r+o*i)/e.rx,(-a*i+o*r)/e.rz],l=Math.atan2(c,s);return Math.hypot(s,c)*(1+.1*Math.sin(l*3+e.x)+.07*Math.sin(l*5+e.z*2))}var ei=[{x:-8,z:15.5,r:4,y:1.5},{x:-14,z:20.5,r:3.4,y:1.1},{x:-11.4,z:4.6,r:4.4,y:2.2},{x:-16.4,z:-7,r:5,y:2.9},{x:-24,z:11,r:3.8,y:1.3},{x:-28.5,z:-13,r:4.4,y:1.9},{x:-19.5,z:29,r:4,y:.9}],ti=[[5.6,-51.2],[-1,-51.9],[-8,-52.4],[-14,-54.2],[-17.4,-58],[-17.6,-63.5],[-21,-67.5],[-28,-67.2],[-36,-69.5],[-43,-75],[-46,-83],[-43,-92],[-34,-99],[-20,-103],[-4,-101],[12,-97],[30,-95],[70,-104],[90,-80],[70,-60],[30,-56],[14,-61],[8,-60.4],[6.6,-55.8]];function ni(e,t){let n=1e18,r=!1;for(let i=0,a=ti.length-1;i<ti.length;a=i++){let[o,s]=ti[i],[c,u]=ti[a],[d,f]=[c-o,u-s],p=l(((e-o)*d+(t-s)*f)/(d*d+f*f)),[m,h]=[e-o-d*p,t-s-f*p];n=Math.min(n,m*m+h*h),s>t!=u>t&&e<(c-o)*(t-s)/(u-s)+o&&(r=!r)}return r?Math.sqrt(n):-Math.sqrt(n)}function ri(e,t,n){let r=1e18,i=0,a=0;for(let o=0;o<e.length-1;o++){let[s,c]=e[o],[u,d]=[e[o+1][0]-s,e[o+1][1]-c],f=l(((t-s)*u+(n-c)*d)/(u*u+d*d)),[p,m]=[t-s-u*f,n-c-d*f],h=p*p+m*m;h<r&&(r=h,i=o+f,a=Math.sign(u*m-d*p))}return{d:Math.sqrt(r),at:i,side:a}}var ii=(e,t)=>{let n=Math.min(e.length-2,Math.floor(t)),r=t-n;return E(e[n],e[n+1],r*r*(3-2*r))},ai=[],oi={y:0,rock:0,grass:0,path:0};function si(e,t,n=!1){let r=sn(t)-e,i=0,a=0,s=0,c;if(r>0)c=r<12?-.06*r:-.72-.042*(r-12);else{let n=-r;c=.085*n-.062*on(0,n-6.5,1.2)+.1*Math.exp(-(((n-7.4)/1.7)**2))+.05*Math.sin(t*.38+.6*Math.sin(t*.11))*Math.exp(-(((n-4.6)/2.6)**2));let i=n-cn(t),o=R(35,22,t)*R(-51,-38,t);if(i>-3&&o>0){let n=2.7+1.15*W(e*.5,t,.075,11),r=R(-.8,6.6,i+1.3*W(e,t,.19,5)),s=o*(n*r-.9*R(8,15,i)*r+.36*W(e,t,.24,7)*r);c+=s,a=Math.max(a,o*R(1.5,9,i+3.4*W(e,t,.22,8)))}a=Math.max(a,R(7,13,i)*(1-o))}let u=l((t+2.2*W(e,0,.09,3)-30.5)/22),d=6.3*E(u,u*u*(3-2*u),.55),f=2.5*R(35.5,41.5,t)*R(-3.4,.6,e),p=R(9.6,3.2,e),m=E(d,f,p);if((m=Math.max(m,6.3*R(50.6,54.2,t+.5*W(e,t,.6,13))))>0){let n=p*R(49.5,51.5,t)*(1-R(54,55,t));c=E(c,Math.max(0,c*.35),l(m/3))+m,e<4&&t>40&&(c=E(Math.min(c,E(2.5,6.4,R(50,52,t))),c,R(1,4,e))),a=Math.max(a,R(.35,1.5,m+.5*W(e,t,.33,17))*(1-.9*p)),i=Math.max(i,n),i=Math.max(i,p*R(.3,1.1,m)*.65*R(5,1,e)*(1-R(53.4,54.6,t)));let r=R(53.2,54.6,t);if(r>0&&(c=E(c,6.3+.4*Math.max(0,t-63.4)*(.75+.5*o(e*.05,3,t*.06))+.5*R(63,65,t)*W(e,t,.3,19),r)),t>54.6&&(a=1),e<-30){let n=Math.exp(-(((e+47)/11)**2)-((t-66)/20)**2);c+=6.8*n*R(48.5,56,t);let r=R(-52+3*W(e,t,.12,23),-62,e+.16*(t-60));r>0&&(c=E(c,-4,r**1.6),i=Math.max(i,R(.45,.72,r)),a*=1-R(.48,.75,r))}}if(e<9&&e>-18&&t>20&&t<46){let n=Math.hypot((e+4.2)/9.2,(t-31.4)/7.4)+.15*W(e,t,.33,21)+.05*W(e,t,1.1,22),o=R(1.06,.8,n);if(i=Math.max(i,R(1.2,1.02,n)*R(-1.5,.5,r)),o>0){let n=.7+.15*W(e,t,.5,31)+.13*(an(e,t,.9,33)-.5)+.05*W(e,t,2.3,35)+.05*(an(e,t,1.9,37)-.55);for(let r of ur){let i=dr(r,e,t);i>1.7||(n=i<1?.7100000000000001-r.deep*(1-i**3)-.05*R(1,.8,i):E(Math.max(n,.7100000000000001),n,R(1.05,1.7,i)))}c=E(c,Math.max(n,c*.6+n*.4),o),i=Math.max(i,R(.25,.7,o)),a*=1-o}}for(let n of ei){let r=Math.hypot(e-n.x,t-n.z)/n.r;if(r>1.7)continue;let a=r+.22*W(e,t,.42,41)+.1*W(e,t,1.3,42);if(a>1.35)continue;let o=E(-2.4,n.y-3,R(1.3,.35,a))+.5*(an(e,t,.55,43)-.45)*R(1.2,.6,a);o>c&&(c=o,i=1)}if(t<-42){let r=ni(e,t),o=E(2.5,13,R(5,15,e)),s=R(6,10.5,e),u=r+(s<1?(1-s)*(.9*W(e,t,.28,51)+.45*W(e,t,.8,52)):0)+(s>0?s*1.4*W(e,t,.12,53):0),d=l((u+.6)/o);if(d>0){let n=9.1-2*R(-6,26,e)*R(-95,-60,t)+.45*W(e,t,.11,55)+.7*R(0,9,r)-.9*R(-60,-52,t),o=E(1-(1-d)**1.8,d*d*(3-2*d),R(4,14,e)),s=E(Math.min(c,1),n,o);s>c&&(c=s);let l=(1-R(.93,1,d))*R(10.2,5.8,e);i=Math.max(i*(1-d),l),a=Math.max(a,E(R(.86,1,d+.12*W(e,t,.5,57)),R(.04,.3,d),R(6.4,9.6,e)))}if(!n&&t<-50&&t>-66&&e<12&&e>-26){let n=ri(q.path,e,t),r=ii(q.half,n.at),o=R(r+1.75,r+.62,n.d);if(o>0){let s=ii(q.floor,n.at)+.07*W(e,t,.9,61)+.26*R(r*.6,r,n.d)**2;c=E(c,Math.min(c,s),o),i=E(i,.25+.75*R(.45,.8,n.d/r+.3*W(e,t,.7,63)),o),a*=1-o}}}t<-43&&(i=Math.max(i,R(1,-7,e)*R(-43,-48,t)*R(3.2,1.2,c)));for(let n of[sr,cr,or]){if(!(n===or?t<-41&&e>-17&&e<20:t>26&&e>-3&&e<18))continue;let r=ri(n.path,e,t),a=R(2.6,.85,r.d);if(a<=0)continue;c=E(c,ii(n.y,r.at),a);let o=R(1.25,.45,r.d+.32*W(e,t,.8,71));s=Math.max(s,o),i*=1-a*.8}if(t<-70&&e<0){let n=Math.hypot(e-G.x,t-G.z),r=R(9.5,5.5,n);c=E(c,G.base,r)}for(let r of ai){if(n&&r.id===`cave`)continue;let i=Math.hypot(e-r.x,t-r.z);i<r.r*1.9&&(c=E(c,r.y,R(r.r*1.9,r.r,i)))}return oi.y=c,oi.rock=l(i),oi.grass=l(a),oi.path=l(s),oi}var ci={stop:[11,47.9,.86],dune:[25.4,1.2,.35],shore:[15.2,1.6,Math.PI/2],rocks:[-4.7,32.4,.25],boat:[15.55,-9.1,1.05],pier:[-27.4,43.9,Math.PI/2],lighthouse:[-14.2,-79.3,.9],cave:[-9.2,-60,1.45]};for(let[e,[t,n]]of Object.entries(ci))e!==`pier`&&ai.push({id:e,x:t,z:n,r:1,y:si(t,n).y});var li=(e,t)=>Math.min(...Object.values(ci).map(([n,r])=>Math.hypot(e-n,t-r))),ui=(e,t,n=0)=>e>rr.x0+n&&e<rr.x1+.5&&t>rr.z0+n&&t<rr.wall.z0-n*.4,di=class{xs;zs;y;tag;constructor(e,t,n){this.xs=e,this.zs=t;let[r,i]=[e.length,t.length];this.y=new Float32Array(r*i),this.tag=new Float32Array(r*i*4);for(let a=0;a<i;a++)for(let o=0;o<r;o++){let[s,c]=[e[o],t[a]],l=si(s,c),u=a*r+o,d=n?R(0,.7,Math.min(s-e[0],e[r-1]-s,c-t[0],t[i-1]-c)):1;this.y[u]=n&&d<1?E(n.height(s,c),l.y,d):l.y,this.tag.set([l.rock,l.grass,l.path,1],u*4)}}height(e,t){return this.blend(this.y,1,0,e,t)}cover(e,t,n){return this.blend(this.tag,4,n,e,t)}normal(e,t,n=this.y){let{xs:r,zs:i}=this,[a,o]=[r.length,i.length],[s,c,l,u]=[Math.max(0,e-1),Math.min(a-1,e+1),Math.max(0,t-1),Math.min(o-1,t+1)],d=(n[t*a+c]-n[t*a+s])/(r[c]-r[s]),f=(n[u*a+e]-n[l*a+e])/(i[u]-i[l]),p=Math.hypot(d,1,f);return[-d/p,1/p,-f/p]}look(e,t){let n=(t*this.xs.length+e)*4,[r,i,a,o]=this.tag.subarray(n,n+4),s=ra(this.xs[e],this.zs[t]);return[r,i,a,s<1?E(.09,Math.max(.5,o),s):o]}blend(e,t,n,r,i){let{xs:a,zs:o}=this,s=na(a,r),c=na(o,i),u=l((r-a[s])/(a[s+1]-a[s])),d=l((i-o[c])/(o[c+1]-o[c])),f=a.length,[p,m]=[(c*f+s)*t+n,f*t],[h,g,_,v]=[e[p],e[p+t],e[p+m],e[p+m+t]];return u+d<1?h+(g-h)*u+(_-h)*d:v+(_-v)*(1-u)+(g-v)*(1-d)}has(e,t){let{xs:n,zs:r}=this;return e>n[0]&&e<n[n.length-1]&&t>r[0]&&t<r[r.length-1]}},ea=class extends di{reef;hole;whole;constructor(e,t=3){super(ta(-20,33,-64,92,e),ta(-96,56,-116,96,e));let[n,r,i,a]=[na(this.xs,-12.4),na(this.xs,2.6),na(this.zs,24.6),na(this.zs,38.1)];this.hole={i0:n,i1:r,j0:i,j1:a};let o=(e,n,r)=>Float32Array.from({length:(r-n)*t+1},(i,a)=>{let o=Math.min(r-1,n+Math.floor(a/t));return E(e[o],e[o+1],(a-(o-n)*t)/t)});this.reef=new di(o(this.xs,n,r),o(this.zs,i,a),this),this.whole=this.y.slice();for(let[e,t]of this.zs.entries())if(t<-50&&t>-66)for(let[n,r]of this.xs.entries())r<12&&r>-26&&(this.whole[e*this.xs.length+n]=si(r,t,!0).y);this.open(this),this.open(this.reef)}open(e){let{xs:t,zs:n,y:r,tag:i}=e,a=t.length;for(let o=0;o<n.length;o++)for(let s=0;s<a;s++){let c=o*a+s;i[c*4+3]=this.bright(t[s],n[o],r[c],e===this&&this.seam(s,o)?this.whole:this.y)}}bright(e,t,n,r){let i=0;for(let a=0;a<8;a++){let[o,s]=[Math.cos(a*Math.PI/4),Math.sin(a*Math.PI/4)],c=0;for(let i of[.7,1.6,3.6,8])c=Math.max(c,(this.blend(r,1,0,e+o*i,t+s*i)-n)/i);i+=1-c/Math.hypot(1,c)}return(i/8)**1.2}crowd(e){let{xs:t,zs:n,tag:r}=this.reef;for(let{x:i,z:a,r:o}of e){let e=o*1.3+.12;for(let s=na(n,a-e);s<n.length&&n[s]<a+e;s++)for(let c=na(t,i-e);c<t.length&&t[c]<i+e;c++)r[(s*t.length+c)*4+3]*=E(.42,1,R(o*.72,e,Math.hypot(t[c]-i,n[s]-a)))}}height(e,t){return this.reef?.has(e,t)?this.reef.height(e,t):super.height(e,t)}dug(e,t){let n=t*this.xs.length+e;return this.whole[n]-this.y[n]>1e-4}crown(e,t){let[n,r]=[this.xs[e],this.zs[t]],{rock:i,grass:a,path:o}=si(n,r,!0);return[i,a,o,this.bright(n,r,this.whole[t*this.xs.length+e],this.whole)]}seam(e,t){if(this.dug(e,t)||!(this.dug(e-1,t)||this.dug(e+1,t)||this.dug(e,t-1)||this.dug(e,t+1)))return!1;let n=ri(q.path,this.xs[e],this.zs[t]);return n.d>ii(q.half,n.at)}normal(e,t,n=this.seam(e,t)?this.whole:this.y){return super.normal(e,t,n)}top(e,t){let n=this.height(e,t);if(t>-49||t<-67||e>13||e<-27)return n;let r=this.blend(this.whole,1,0,e,t),i=ri(q.path,e,t);return i.d>ii(q.half,i.at)||r-ii(q.floor,i.at)>ii(q.roof,i.at)?r:n}ground(e,t){return ui(e,t)?rr.y:this.height(e,t)}sky(e,t){let[n,r]=[na(this.xs,e),na(this.zs,t)];return this.tag[(r*this.xs.length+n)*4+3]}};function ta(e,t,n,r,i){let a=[],o=Math.round((t-e)/i);for(let n=0;n<=o;n++)a.push(e+(t-e)*n/o);for(let e=t,n=i;e<r;)a.push(e+=n*=1.17);for(let t=e,r=i;t>n;)a.unshift(t-=r*=1.17);return Float32Array.from(a)}function na(e,t){let n=0,r=e.length-2;for(;n<r;){let i=n+r+1>>1;e[i]<=t?n=i:r=i-1}return n}function ra(e,t){if(t>-50||t<-66||e>9||e<-23)return 1;let n=ri(q.path,e,t);if(n.d>ii(q.half,n.at)+.6)return 1;let r=Math.min(n.at-.75,(4.35-n.at)*1.1);return 1-R(-.1,1.5,r)}var ia=e=>30.2+.9*Math.sin(e*.11+.8)-7.5*R(-38,-47,e)+.4*Math.sin(e*.31);function aa(e,t,n){if(t<er.x0||t>er.x1||n<er.z0||n>er.z1)return!1;if(ui(t,n))return ui(t,n,.22);if(n>40&&t<.9)return!1;let r=e.height(t,n);if(Math.hypot(e.height(t+.45,n)-e.height(t-.45,n),e.height(t,n+.45)-e.height(t,n-.45))/.9>.95)return!1;if(n<-50&&n>-66&&t<8&&t>-26){let e=ri(q.path,t,n),i=ii(q.half,e.at);if(e.d<i+.4)return e.d<i-.45&&r>.42}return n<-61||n<-52&&t<6?t>17.5&&n<-61?!1:r>3&&ni(t,n)>(t<6?2.6:-6)&&t>-33&&n>-93:t>ia(n)-.55?!1:n>23&&n<43&&t<3.6?r>.42&&ur.every(e=>dr(e,t,n)>1.06)&&Math.hypot((t+4.2)/9.2,(n-31.4)/7.4)<.98:t-sn(n)>.05&&r>-.05}function oa(e,t,n,r){if(ui(t,n))return`stone`;let i=si(t,n);if(i.path>.5)return n>26||n<-44?`dirt`:`sand`;if(i.rock>.5)return`stone`;if(i.grass>.5)return`grass`;let a=t-sn(n);return a<3.4||a<r||ra(t,n)<.99&&e.height(t,n)<.7?`wet`:`sand`}var n=(e,t,n,r,i,a)=>({id:e,name:t,x:n,z:r,reach:i,tags:a}),ca=[n(`stop`,`濱海公路旁`,13.6,50,3.6,[`high`,`view`]),n(`dune`,`沙丘`,25.6,2.6,3.4,[`high`,`view`,`shelter`]),n(`shore`,`浪邊`,14.6,1.6,3.4,[`water`,`view`]),n(`rocks`,`礁岩水窪`,-4.4,33.6,2.6,[`water`,`food`]),n(`boat`,`擱淺的漁船`,14.6,-8.2,4,[`dark`,`shelter`,`food`]),n(`pier`,`堤防`,-25.8,44.4,3,[`water`,`view`]),n(`lighthouse`,`燈塔下`,-13.2,-78.4,3.4,[`high`,`view`]),n(`cave`,`海蝕洞`,-7.6,-59.8,2.8,[`water`,`dark`,`shelter`])],la=e=>ca.map(t=>{let[n,r,i]=ci[t.id];return{...t,perch:{x:n,y:e.ground(n,r),z:r,yaw:i}}}),ua=[{x:20.6,z:13.4,out:[19.7,13.1],kind:`sand`},{x:21.6,z:-13.2,out:[20.7,-12.9],kind:`sand`},{x:26.8,z:11.6,out:[26,11.1],kind:`leaf`},{x:17.6,z:41.2,out:[16.9,40.6],kind:`leaf`},{x:21.4,z:30.2,out:[20.6,29.7],kind:`leaf`},{x:1.3,z:28.4,out:[1.9,27.8],kind:`rock`},{x:-.6,z:36.4,out:[-.7,35.5],kind:`rock`},{x:15.7,z:-11.6,out:[16.7,-11.1],kind:`sand`},{x:17,z:-31,out:[16.2,-30.6],kind:`sand`},{x:1.4,z:-59.6,out:[1.2,-58.7],kind:`rock`},{x:7.6,z:-71.4,out:[7,-70.6],kind:`leaf`},{x:-7.6,z:-82.4,out:[-7.8,-81.5],kind:`leaf`}],da=[`day`,`late`,`sunset`,`dusk`,`dawn`,`night`],eo={day:.595,late:.596,sunset:.613,dusk:.606,dawn:.596,night:.6},to=[{h:0,sky:`night`,skyK:.05,skyTint:`#8fa9e6`,sun:`#a9c0f2`,sunK:.62,az:-146,el:15,exposure:1.42,tint:`#f7f8ff`,haze:.0042,lamp:1},{h:4.7,sky:`night`,skyK:.055,skyTint:`#93abe4`,sun:`#a9c0f2`,sunK:.5,az:-154,el:13,exposure:1.42,tint:`#f7f8ff`,haze:.005,lamp:.95},{h:5.6,sky:`dawn`,skyK:.2,skyTint:`#a9bdf0`,sun:`#ffc3a0`,sunK:.16,az:96,el:6,exposure:1.2,tint:`#f8f7ff`,haze:.006,lamp:.6},{h:6.6,sky:`dawn`,skyK:.66,skyTint:`#e9ecff`,sun:`#ffcf9c`,sunK:4.6,az:84,el:10,exposure:.84,tint:`#fffaf5`,haze:.0052,lamp:.06},{h:9,sky:`day`,skyK:.86,skyTint:`#ffffff`,sun:`#fff1da`,sunK:9.6,az:48,el:42,exposure:.5,tint:`#fdfdff`,haze:.0026,lamp:0},{h:12,sky:`day`,skyK:.95,skyTint:`#ffffff`,sun:`#fff6e8`,sunK:11.2,az:-12,el:54,exposure:.45,tint:`#ffffff`,haze:.0022,lamp:0},{h:15,sky:`day`,skyK:.9,skyTint:`#fffdf8`,sun:`#ffefd2`,sunK:10.4,az:-62,el:44,exposure:.5,tint:`#fffefb`,haze:.0024,lamp:0},{h:16.4,sky:`late`,skyK:.62,skyTint:`#fff8ee`,sun:`#ffdeb4`,sunK:8.8,az:-108,el:15,exposure:.66,tint:`#fffbf4`,haze:.0032,lamp:.02},{h:17.1,sky:`sunset`,skyK:.5,skyTint:`#fff0e2`,sun:`#ffca90`,sunK:6.2,az:-136,el:7.5,exposure:.84,tint:`#fffaf4`,haze:.0042,lamp:.25},{h:17.6,sky:`sunset`,skyK:.32,skyTint:`#ffd9c4`,sun:`#ffae70`,sunK:2.6,az:-146,el:3.6,exposure:1.02,tint:`#fff8f3`,haze:.0048,lamp:.6},{h:18.2,sky:`dusk`,skyK:.14,skyTint:`#b9bcf6`,sun:`#b7bff0`,sunK:.2,az:-148,el:15,exposure:1.2,tint:`#fbf8ff`,haze:.005,lamp:.95},{h:19.2,sky:`night`,skyK:.056,skyTint:`#8fa9e6`,sun:`#a9c0f2`,sunK:.55,az:-142,el:14,exposure:1.4,tint:`#f7f8ff`,haze:.0044,lamp:1},{h:24,sky:`night`,skyK:.05,skyTint:`#8fa9e6`,sun:`#a9c0f2`,sunK:.62,az:-146,el:15,exposure:1.42,tint:`#f7f8ff`,haze:.0042,lamp:1}],no=`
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
`,io=class{sun=new _;rim=new _;level=new B;catchlight=new B;lampK={value:0};spark=0;adapt=1;bright=1;get exposure(){return this.bright*this.adapt}tint=new B;toSun=new f(0,1,0);dome;uniforms;turn=.6;skies;pixels;grid;renderer;far=new _;hour=-1;stale=!0;pmrem=null;env=null;chore=null;sh=Array.from({length:9},()=>[0,0,0]);mean=new B;bounce=new B;constructor(e,t,n,r,i){this.skies=e,this.grid=t,this.renderer=n,this.pixels={};for(let t of da){let n=e[t];n.colorSpace=``,n.wrapS=x,n.flipY=!1,n.generateMipmaps=!0,n.minFilter=ue,n.magFilter=p,n.needsUpdate=!0,this.pixels[t]=ao(n.image)}let a=this.sun.shadow;this.sun.castShadow=!0,a.mapSize.set(r,r),a.camera.near=1,a.camera.far=74,a.bias=-6e-4,a.normalBias=.022,a.radius=r>1024?2.2:1.3,a.autoUpdate=!1;let o=a.camera;o.left=o.bottom=-15,o.right=o.top=15,o.updateProjectionMatrix(),this.far.castShadow=!0,this.far.shadow.mapSize.set(r,r),this.far.shadow.bias=-8e-4,this.far.shadow.normalBias=.1,this.far.shadow.radius=1.4;let s=this.far.shadow.camera;s.left=-74,s.right=74,s.bottom=-74,s.top=74,s.near=1,s.far=260,s.updateProjectionMatrix(),this.uniforms={tSkyA:{value:null},tSkyB:{value:null},uGainA:{value:new B},uGainB:{value:new B},uHazeC:{value:new B},uSunC:{value:new B},uTurn:{value:new le(0,0,0,0)},uSunDir:{value:this.toSun},uHaze:{value:.003},uLamp:this.lampK,uBeam:{value:new le(1,0,0,0)},uBeamAt:{value:new f(G.x,G.lamp,G.z)},tFar:{value:null},uFarAt:{value:new k},uFarOn:{value:0},uNearAt:{value:new le(0,0,0,13)},uDay:{value:new B},uPierLamp:{value:new f(rr.x0+1.1,rr.y+3.05,rr.z0+.7)},uClock:{value:0}},this.dome=new D(new g(1,48,32),new dc({side:1,depthWrite:!1,toneMapped:!1,uniforms:{...this.uniforms,...i.uniforms,uDisc:{value:1},uBake:{value:0},uGround:{value:new B}},vertexShader:`varying vec3 vD; void main(){ vD = mat3(modelMatrix)*position; gl_Position = (projectionMatrix*viewMatrix*vec4(cameraPosition + normalize(vD)*20., 1.)).xyww; gl_Position.z *= .999999; }`,fragmentShader:`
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
        }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=5,this.dome.castShadow=this.dome.receiveShadow=!1}stir=!1;lively=!1;shotAt=new f(1e9,0,0);shotSun=new f;beat=0;follow(e,t){this.rim.position.copy(e).add(lo.set(-t.x*.6-t.z*.5,.7,-t.z*.6+t.x*.5).multiplyScalar(-3)).setY(e.y+2.4),this.rim.target.position.copy(e),this.rim.target.updateMatrixWorld();let{shadow:n,target:r}=this.sun,i=es.copy(e).addScaledVector(t,7).setY(e.y-1.2);if(i.distanceToSquared(this.shotAt)<1.2&&this.shotSun.distanceToSquared(this.toSun)<1e-7){!this.stir&&!this.lively?this.beat=0:this.beat++%(n.mapSize.x>1024?1:2)==0&&(n.needsUpdate=!0);return}this.shotAt.copy(i),this.shotSun.copy(this.toSun),n.needsUpdate=!0;let a=30/n.mapSize.x;lo.crossVectors(this.toSun,co).normalize(),uo.crossVectors(lo,this.toSun);let o=Math.round(i.dot(lo)/a)*a-i.dot(lo),s=Math.round(i.dot(uo)/a)*a-i.dot(uo);r.position.copy(i).addScaledVector(lo,o).addScaledVector(uo,s),this.sun.position.copy(r.position).addScaledVector(this.toSun,40),r.updateMatrixWorld(),this.uniforms.uNearAt.value.set(r.position.x,r.position.y,r.position.z,13.4)}spin(e,t){this.turn+=e*.42;let n=l((this.lampK.value-.35)/.4);this.uniforms.uBeam.value.set(Math.cos(this.turn),Math.sin(this.turn),n,0),this.uniforms.uClock.value=t}setHour(e,t=!1){if(!t&&Math.abs(e-this.hour)<.12)return!1;this.hour=e,this.stale=!0;let n=0;for(;n<to.length-2&&e>=to[n+1].h;)n++;let r=to[n],i=to[n+1],a=l((e-r.h)/(i.h-r.h)),o=e=>E(r[e],i[e],a),s=Math.abs(r.az-i.az)>90,c=(s?a<.5?r.az:i.az:E(r.az,i.az,a))*Math.PI/180,u=o(`el`)*Math.PI/180;this.toSun.set(Math.sin(c)*Math.cos(u),Math.sin(u),Math.cos(c)*Math.cos(u)),this.sun.color.set(r.sun).lerp(ts.set(i.sun),a),this.sun.intensity=o(`sunK`)*(s?Math.abs(a*2-1):1),this.bright=o(`exposure`),this.tint.set(r.tint).lerp(ts.set(i.tint),a),this.lampK.value=o(`lamp`);let d=this.uniforms;d.tSkyA.value=this.skies[r.sky],d.tSkyB.value=this.skies[i.sky],d.uGainA.value.set(r.skyTint).multiplyScalar(r.skyK),d.uGainB.value.set(i.skyTint).multiplyScalar(i.skyK);let f=c/(Math.PI*2);return d.uTurn.value.set(eo[r.sky]-f,eo[i.sky]-f,a,(r.sky===`night`?1-a:0)+(i.sky===`night`?a:0)),d.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity),d.uHaze.value=o(`haze`),this.gather(r,i,a),this.rim.color.copy(this.sun.color).lerp(ts.set(`#ffffff`),.4),this.rim.intensity=this.sun.intensity*.1+.42*this.lampK.value,this.catchlight.copy(this.mean).multiplyScalar(1.5).add(ts.set(`#cfe0ff`).multiplyScalar(.5*this.lampK.value)),!0}gather(e,t,n){let r=[12,32],i=this.sh;for(let e of i)e.fill(0);let a=new B,o=0;this.mean.setRGB(0,0,0);let s=(e,t,n,r,a)=>{let{x:o,y:s,z:c}=e,l=[.282095,.488603*s,.488603*c,.488603*o,1.092548*o*s,1.092548*s*c,.315392*(3*c*c-1),1.092548*o*c,.546274*(o*o-s*s)];for(let e=0;e<9;e++)i[e][0]+=t*l[e]*a,i[e][1]+=n*l[e]*a,i[e][2]+=r*l[e]*a};for(let i=0;i<r[0];i++){let c=(i+.5)/r[0]*(Math.PI/2),l=Math.cos(Math.PI/2-c)*(Math.PI/2/r[0])*(Math.PI*2/r[1]);for(let i=0;i<r[1];i++){let u=(i+.5)/r[1]*Math.PI*2;es.set(Math.sin(c)*Math.sin(u),Math.cos(c),Math.sin(c)*Math.cos(u)),this.sky(es,e,t,n,a),a.r=Math.min(a.r,8),a.g=Math.min(a.g,8),a.b=Math.min(a.b,8),s(es,a.r,a.g,a.b,l),this.mean.r+=a.r*l*es.y,this.mean.g+=a.g*l*es.y,this.mean.b+=a.b*l*es.y,o+=l*es.y}}this.mean.multiplyScalar(1/o);let c=Math.max(0,this.toSun.y)*this.sun.intensity*.3183;this.bounce.setRGB((this.mean.r+this.sun.color.r*c)*.3,(this.mean.g+this.sun.color.g*c)*.27,(this.mean.b+this.sun.color.b*c)*.215);for(let e=0;e<6;e++)for(let t=0;t<12;t++){let n=Math.PI/2+(e+.5)/6*(Math.PI/2),r=(t+.5)/12*Math.PI*2,i=Math.PI/2/6*Math.sin(n)*(Math.PI*2/12);s(es.set(Math.sin(n)*Math.sin(r),Math.cos(n),Math.sin(n)*Math.cos(r)),this.bounce.r,this.bounce.g,this.bounce.b,i)}this.dome.material.uniforms.uGround.value.copy(this.bounce),this.uniforms.uDay.value.copy(this.mean).add(ts.copy(this.sun.color).multiplyScalar(c))}sky(e,t,n,r,i){let a=this.uniforms,o=a.uTurn.value;i.setRGB(0,0,0);for(let[s,c,u,d]of[[t.sky,o.x,a.uGainA.value,1-r],[n.sky,o.y,a.uGainB.value,r]]){let t=Math.floor(((Math.atan2(e.x,e.z)/(Math.PI*2)+c)%1+1)%1*64),n=(Math.min(15,Math.floor((1-Math.sqrt(Math.asin(l(e.y,0,1))/(Math.PI/2)))*16))*64+t)*3;i.r+=this.pixels[s][n]*u.r*d,i.g+=this.pixels[s][n+1]*u.g*d,i.b+=this.pixels[s][n+2]*u.b*d}}rebuild(e){let{renderer:t}=this;this.stale=!1,this.pmrem??=new L(t);let n=new S,r=this.dome.material.uniforms,i=this.dome.parent;r.uBake.value=1,n.add(this.dome);let a=t.getRenderTarget(),o=this.pmrem.fromScene(n,0,.1,100);t.setRenderTarget(a),r.uBake.value=0,i?.add(this.dome),this.env?.dispose(),this.env=o,e.environment=o.texture;let{far:s}=this;s.position.copy(oo).addScaledVector(this.toSun,130),s.target.position.copy(oo),s.updateMatrixWorld(),s.target.updateMatrixWorld(),e.updateMatrixWorld();let{shadowMap:c}=t,l=c.autoUpdate;this.chore??={scene:new S,plate:new D(new N,new A),tiny:new u(1,1)};let{chore:d}=this;d.plate.frustumCulled=!1,d.plate.onBeforeRender=()=>{c.autoUpdate=!0,c.render([s],e,so),c.autoUpdate=l},d.scene.add(d.plate),t.setRenderTarget(d.tiny),t.render(d.scene,so),t.setRenderTarget(a);let f=s.shadow.map;this.uniforms.tFar.value=f?f.depthTexture??f.texture:null,this.uniforms.uFarAt.value.copy(s.shadow.matrix),this.uniforms.uFarOn.value=+!!f}openAt(e){let t=ra(e.x,e.z);return t>.98?this.grid.sky(e.x,e.z):E(.09,Math.max(.5,this.grid.sky(e.x,e.z)),t)}mouths(e){let t=1-ra(e.x,e.z);if(t<=0)return ns.setRGB(0,0,0);let n=(t,n,r,i,a)=>{lo.subVectors(t,e);let o=lo.lengthSq();return l((lo.x*n+lo.z*r)/Math.sqrt(o))*i/(Math.PI*(o+a))},[r,i]=[n(rs,-.939,.345,24,9)*.88,n(is,.846,.534,14,6)*.88],a=this.uniforms.uDay.value,o=this.lampK.value*(1-.45*this.spark)*.47*t/(1+((e.x-J.x)**2+(e.y-J.y)**2+(e.z-J.z)**2)*.035);return ns.setRGB(a.r*(.92*r+1.08*i),a.g*(r+i),a.b*(1.06*r+.88*i)).multiplyScalar(t*(1+1.6*l((this.lampK.value-.5)*2))),ns.add(ts.setRGB(o,o*.6,o*.3))}read(e){let t=ra(e.x,e.z),n=this.openAt(e),r=t<.5?0:1;if(this.toSun.y>.01)for(let t=1.2;t<60&&r>0;t*=1.25){let[n,i,a]=[e.x+this.toSun.x*t,e.y+this.toSun.y*t,e.z+this.toSun.z*t];if(i>26)break;(a<-50&&a>-66&&n<9&&n>-23?si(n,a,!0).y:this.grid.height(n,a))>i&&(r=0)}let i=this.lamps(e),a=this.mouths(e),[o,s,c]=this.sh[0],l=[o*.2821*n+i.x+a.r,s*.2821*n+i.y+a.g,c*.2821*n+i.z+a.b];return{rgb:l,level:l[0]*.21+l[1]*.72+l[2]*.07,sun:r}}lamps(e){let t=this.uniforms.uBeam.value,[n,r]=[e.x-G.x,e.z-G.z],i=Math.hypot(n,r)||1,a=Math.exp(-(1-Math.abs((n*t.x+r*t.y)/i))/.0016)*t.z*.2*(i>9),o=this.lampK.value*1.6/(1+e.distanceToSquared(this.uniforms.uPierLamp.value)*.62),s=this.lampK.value*.95/(1+((e.x-ar[0])**2+(e.y-ar[1])**2+(e.z-ar[2])**2)*.75),c=1-ra(e.x,e.z),l=c>0?c*this.lampK.value*.66*(1-.8*this.spark)/(.5+((e.x-J.x)**2+(e.y-J.y)**2+(e.z-J.z)**2)*.62):0;return es.set(a*(1-c)+o+s+l,a*.94*(1-c)+o*.66+s*.6+l*.56,a*.8*(1-c)+o*.33+s*.27+l*.22)}ambient(e,t){let n=this.openAt(e);t.clear();for(let e=0;e<9;e++)t.c[e].set(this.sh[e][0],this.sh[e][1],this.sh[e][2]).multiplyScalar(n);t.c[0].addScaledVector(this.lamps(e),3.545);let r=this.mouths(e);t.c[0].addScaledVector(es.set(r.r,r.g,r.b),3.545),t.c[3].addScaledVector(es,-1.4),t.c[1].addScaledVector(es,.5)}dispose(){for(let e of Object.values(this.skies))e.dispose();this.env?.dispose(),this.pmrem?.dispose(),this.chore?.tiny.dispose(),this.chore?.plate.geometry.dispose(),this.chore?.plate.material.dispose(),this.dome.geometry.dispose(),this.dome.material.dispose(),this.sun.dispose(),this.sun.shadow.map?.dispose(),this.far.shadow.map?.dispose(),this.far.dispose()}};function ao(e){let t=document.createElement(`canvas`);t.width=64,t.height=16;let n=t.getContext(`2d`,{willReadFrequently:!0});n.drawImage(e,0,0,64,16);let r=n.getImageData(0,0,64,16).data,i=new Float32Array(3072);for(let e=0;e<1024;e++)for(let t=0;t<3;t++){let n=(r[e*4+t]/255)**2.2;i[e*3+t]=n/Math.max(1-n,.06)}return i}var oo=new f(-6,3,-22),so=new t,co=new f(0,1,0),lo=new f,uo=new f,es=new f,ts=new B,ns=new B,rs=new f(-19.6,2,-58.1),is=new f(6.6,2.7,-54.7),as=.4455,os=Math.sqrt(10/as),ss=e=>2*(Math.sqrt((Math.max(e,-9)+10)/as)-os),cs=(e,t)=>.5*Math.sin(.047*e+6.3*t)+.27*Math.sin(.113*e+17*t)+.1*Math.sin(.31*e+29*t),ls=(e,t)=>1+.2*Math.sin(.41*e+23*t)+.13*Math.sin(.97*e+51*t)+.05*Math.sin(2.3*e+77*t),us=6.9,ds=e=>e/(1+(e/us)**8)**.125,ec=e=>1.36*Math.sqrt(Math.max(e,.05)),tc=`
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
`,nc=class{uniform={value:Array.from({length:8},()=>new le(99,0,0,0))};list=[];swell=1;r;count=0;constructor(e=5){this.r=m(e);let t=-15;for(let e=0;e<8;e++)this.list.push(this.next(t+=this.gap()));this.write()}gap(){return this.r.range(6,7.6)}next(e){let t=(.5+.5*Math.sin(this.count++*.93))**1.5,n=l(t*.82+this.r.range(0,.25));return{a:e,h:E(.42,.94,n)*this.swell,run:E(2.1,6.3,n**1.15)*this.r.range(.9,1.08),seed:this.r.next()}}update(e){for(let t of this.list)t.a-=e;for(;this.list[3].a<0&&this.list[4].a<3.2;)this.list.shift(),this.list.push(this.next(this.list[this.list.length-1].a+this.gap()));this.write()}write(){for(let[e,t]of this.list.entries())this.uniform.value[e].set(t.a,t.h,t.run,t.seed)}edge(e){let t=-1.5;for(let n of this.list){let r=-(n.a+cs(e,n.seed));if(r<=0)continue;let i=ds(n.run*ls(e,n.seed)),a=ec(i),o=r<a?i*(1-(1-r/a)**2):i*(1-((r-a)/(a*1.45))**2);t=Math.max(t,o)}return t}wash(e,t){let[n,r]=[0,0];for(let i of this.list){let a=-(i.a+cs(t,i.seed));if(a<=0||a>26)continue;let o=ds(i.run*ls(t,i.seed)),s=ec(o),c=l(a/s),u=Math.max(a-s,0),d=u/(s*1.45),f=R(0,.45,a),p=Math.max(-1.5,d>0?o*(1-d*d):o*(1-(1-c)**2))-e;if(p<=0||d>=1.2){d>0&&(r=Math.max(r,.74*Math.exp(-u/3-(o-e-.03)**2/.0016))),d>0&&e<o&&(r=Math.max(r,.36*Math.exp(-Math.max(u-s*1.45*Math.sqrt(l(1-e/o)),0)/1.5)));continue}let m=d>0?.005*Math.max(1-d,0):E(.05,.005,R(0,.8,c))*f,h=Math.min(p/E(E(.26,.09,c),.9,R(0,.3,d)),1);n=Math.max(n,m*(1-(1-h)**2)*(1+1.6*l(1-e/(.6*o+.01))));let g=(E(1,.8,c)-.3*R(.6,3.6,p)-.2*Math.exp(-((p-.2)**2)*39))*E(.84,1,R(.45,.8,i.h))*f;r=Math.max(r,E(g,.62*(1-Math.min(d*1.05,1))**1.4,R(0,.4,d)))}return{thick:n,foam:r}}hear(e){let[t,n,r]=[0,0,0];for(let i of this.list){let a=i.a+cs(e,i.seed),o=l((i.h-.35)/.6,.15,1),s=ss(Math.max(3,(i.h/.62/.95-.25)/.0455));if(a>0)t=Math.max(t,o*R(s+.4,s-.7,a)*(.55+.45*R(0,s*.5,a)));else{let[s,c]=[ec(ds(i.run*ls(e,i.seed))),-a];t=Math.max(t,o*.55*Math.exp(-c*1.6)),n=Math.max(n,o*R(-.1,.3,c)*(1-R(s*.45,s*1.05,c))),r=Math.max(r,o*R(s*.5,s*1.1,c)*(1-R(s*1.5,s*2.4,c)))}}return{roar:t,rush:n,fizz:r}}},rc=e=>Number.isInteger(e)?`${e}.`:e.toFixed(4),ic={x0:-64,z0:-118,w:97,d:196},ac=4;function oc(e,...t){let[n,r,i]=[ic.w*2,ic.d*2,e.image.data],a=new Float32Array(n*r).fill(8);for(let e of t)for(let[t,i]of e){let[e,o]=[Math.floor((t-ic.x0)*2),Math.floor((i-ic.z0)*2)];e>=0&&o>=0&&e<n&&o<r&&(a[o*n+e]=0)}for(let e=0;e<r;e++){let t=sn(ic.z0+(e+.5)/2);for(let r=0;r<n;r++)t-(ic.x0+(r+.5)/2)>1.5&&C.fromHalfFloat(i[(e*n+r)*2])>-.05&&(a[e*n+r]=0)}let o=(e,t,n)=>{a[t]+n<a[e]&&(a[e]=a[t]+n)};for(let e of[1,-1])for(let t=1;t<r-1;t++)for(let i=1;i<n-1;i++){let a=e>0?t*n+i:n*r-1-t*n-i;o(a,a-e,1),o(a,a-e*n,1),o(a,a-e*(n+1),1.414),o(a,a-e*(n-1),1.414)}for(let e=0;e<n*r;e++)i[e*2+1]=C.toHalfFloat(a[e]/2);e.needsUpdate=!0}var sc=`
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
const vec4 CHOP[${e}] = vec4[${e}](${function(e){let t=m(77);return Array.from({length:e},(n,r)=>{let i=E(.35,1.25,r/11),a=t.range(-i,i)+.12,o=Math.PI*2/(9.5*.73**r);return[Math.cos(a)*o,Math.sin(a)*o,Math.sqrt(9.81*o)*t.range(.92,1.08),E(.05,.075,Math.sin(r/(e-1)*Math.PI))]})}(e).map(e=>`vec4(${e.map(rc).join()})`).join()});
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
const vec4 POOL[${ur.length}] = vec4[${ur.length}](${ur.map(e=>`vec4(${[e.x,e.z,e.rx,e.rz].map(e=>e.toFixed(3)).join()})`).join()});
const vec3 POOL_WAY[${ur.length}] = vec3[${ur.length}](${ur.map(e=>`vec3(${[Math.cos(e.turn),Math.sin(e.turn),e.deep].map(e=>e.toFixed(4)).join()})`).join()});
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
  for(int i = 0; i < ${ur.length}; i++){ vec2 d = p - POOL[i].xy; float l = dot(d, d); if(l < least){ least = l; o.at = POOL[i]; o.way = POOL_WAY[i]; } }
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
float poolDeep(vec3 p){ return p.y > ${(lr+.04).toFixed(3)} || p.y < .1 ? 0. : poolBed(p.xz); }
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
  d = vec3(${ar.map(e=>e.toFixed(3)).join()}) - p; r2 = dot(d, d);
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
`,r=`directLight.color *= poolAt(`,el=M.lights_fragment_begin.replace(`i < NUM_DIR_LIGHTS`,`i < 1`).replace(r,`directLight.color *= gSun; ${r}`).replace(/directLight\.color \*= (\( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]+);/,`gNear = $1; directLight.color *= gNear;`);if(!el.includes(`*= gSun`)||!el.includes(`*= gNear`))throw Error(`光源片段改版了，影子接不上`);var tl=e=>e.quality===`low`?M.shadowmap_pars_fragment.replace(/float phi = interleavedGradientNoise[^;]+;\s*shadow = \([\s\S]*?\) \* 0\.2;/,`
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
`;function Y(e,t){let n=new F({roughness:t.rough??1,metalness:t.metal??0,side:t.both||t.leaf?2:0}),r=t.by??`uv`;(t.leaf||t.both||r===`scan`)&&(n.shadowSide=2),t.leaf&&t.maps&&(n.map=t.maps.d,n.alphaTest=.22,n.alphaToCoverage=!0,n.blending=5,n.blendSrc=201,n.blendDst=n.blendSrcAlpha=200,n.blendDstAlpha=201);let i={uRough:{value:t.rough??1},uRelief:{value:t.bump??1},uTile:{value:1/(t.scale??2)},uSway:{value:t.sway??0},uWithin:{value:t.within??0},uShine:{value:t.glow??0},uGrain:{value:t.grain??0},uShy:{value:t.shy??0},uMoss:{value:t.moss??1},uWash:{value:t.wash??[1,1,1,1]},uCoat:{value:lc[t.coat??`plain`]}};n.onBeforeCompile=n=>{Object.assign(n.uniforms,e.uniforms,i,t.uniforms,{tD:{value:t.maps?.d??null},tN:{value:t.maps?.n??null}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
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
        gl_FragColor.a = gCover;`:``}`)};let a=`beach|${r}|${[t.maps,t.both,t.leaf,t.thin,t.tinted,t.sway,t.tide,t.cave,t.grain,t.spin,t.drape].map(e=>+!!e).join(``)}|${t.key??``}`;return n.customProgramCacheKey=()=>a,n}var{length:il,beam:al}=K,ol=e=>.7+.1*(1-e)**2+.56*e**3.2,sl=e=>.08*(1-e)**2+.62*R(.62,1.04,e)**1.6,cl=e=>al/2*(e<.42?E(.8,1,R(0,.42,e)):Math.max(.018,Math.max(0,1-((e-.42)/.58)**2.5)**.85));function X(e,t,n,r,i=new f){let a=R(.55,1,e),o=cl(e)*t**E(.5,.86,a),s=E(sl(e),ol(e),t**E(1.9,1.12,a)),c=(e-.5)*il+.5*a*a*t,l=Math.atan2(ol(e)-sl(e),cl(e))*t;return i.set(n*(o+Math.sin(l+.35)*r),s-Math.cos(l+.35)*r*.4,c)}var ll=[[.142,.262],[.31,.432],[.486,.598],[.644,.76],[.808,.924],[.974,1.092]],ul=new f,dl=class{near;far;put;count;own;reach;limit;sparse;ahead;at={x:1e9,z:1e9,yaw:0,wide:0};constructor(e,t,n,r,i,a=1/0,o,s=!1){this.count=e.length,this.own=t,this.reach=n,this.limit=a,this.sparse=o,this.ahead=s,this.put=new Float32Array(e.length*16),e.forEach((e,t)=>e.toArray(this.put,t*16));let l=({geometry:n,material:r})=>{let i=new c(n,r,e.length);return e.forEach((e,t)=>i.setMatrixAt(t,e)),i.instanceMatrix.setUsage(re),n.setAttribute(t[0],new sa(t[2].slice(),t[1]).setUsage(re)),i.computeBoundingSphere(),i.receiveShadow=!0,i.userData.later=!0,i};this.near=l(r),this.far=i?l(i):null}get meshes(){return this.far?[this.near,this.far]:[this.near]}update(e,t){let[n,r]=this.ahead&&t?[t.yaw,t.wide]:[this.at.yaw,Math.PI];if(!(Math.abs(Math.sin((n-this.at.yaw)/2))>.09||Math.abs(r-this.at.wide)>.02)&&Math.hypot(e.x-this.at.x,e.z-this.at.z)<1.3)return;Object.assign(this.at,{x:e.x,z:e.z,yaw:n,wide:r});let[i,a]=[-Math.sin(n),-Math.cos(n)],{put:o,own:[s,c,l],sparse:u}=this,d=[0,0];for(let t=0;t<this.count;t++){let[n,f]=[o[t*16+12]-e.x,o[t*16+14]-e.z],p=Math.hypot(n,f),m=p<this.reach?0:1;if(m&&r<2.6&&n*i+f*a<p*Math.cos(Math.min(r+.35+5/p,Math.PI)))continue;let h=m?this.far:this.near,g=u&&p>u.from;if(!h||p>this.limit||g&&t%3)continue;let _=d[m]++,v=h.instanceMatrix.array;if(v.set(o.subarray(t*16,t*16+16),_*16),g)for(let e=0;e<11;e++)v[_*16+e]*=e>3&&e<7?u.tall:u.wide;h.geometry.getAttribute(s).array.set(l.subarray(t*c,(t+1)*c),_*c)}for(let[e,t]of this.meshes.entries()){t.count=d[e],t.visible=d[e]>0;for(let[n,r]of[[t.instanceMatrix,16],[t.geometry.getAttribute(s),c]])n.clearUpdateRanges(),n.addUpdateRange(0,d[e]*r),n.needsUpdate=!0}}},Z=(e,t,n)=>new f(e,t,n),Q=(e,t,n,r=0,i=0,a=0,o=1)=>new k().compose(Z(e,t,n),new se().setFromEuler(new oe(i,r,a,`YXZ`)),Z(o,o,o));function eu(e,t,...n){let r=n.map(e=>({at:e.getAttribute(`position`),used:new Set(e.index.array)})),i=new f;for(let n of t){let t=-1/0;for(let{at:a,used:o}of r){let r=1/0;for(let t of o)i.fromBufferAttribute(a,t).applyMatrix4(n),r=Math.min(r,i.y-e.height(i.x,i.z));t=Math.max(t,r)}n.elements[13]-=t+.012}}var tu=`{ vec4 g = texture2D(tMix, W.xz*.09), h = texture2D(tMix, vec2(W.x*.31, W.y*.05 + W.z*.05));
  albedo *= mix(.72, 1.28, g.b)*1.25; float runs = smoothstep(.55, .8, h.b)*(1. - abs(N.y)); albedo *= mix(vec3(1.), vec3(.55, .5, .42), runs*.7); }`;function nu(e,t,n,r,i,a=8,o=r){let s=new f().subVectors(n,t),c=s.length(),l=new se().setFromUnitVectors(Z(0,1,0),s.normalize());e.add(new rt(o,r,c,e.sides(a),1,e.crude),new k().compose(new f().addVectors(t,n).multiplyScalar(.5),l,Z(1,1,1)),i)}function ru(e,t,n){let[r,i,a]=[.52,.25,.36],o=(r,i,a,o,s,c,l=0,u=0)=>e.box(new k().multiplyMatrices(t,Q(r,i,a,0,u,l)),o,s,c,n,.003);for(let e of[-1,1])for(let t of[-1,1])o(e*(r-.015)/2,i/2,t*(a-.015)/2,.026,i,.026,-e*.06,t*.06);for(let[e,t,n]of[[.012,.024,.012],[i*.52,.014,.008],[i-.014,.03,.02]]){let s=.03*(1-e/i);for(let i of[-1,1])o(0,e,i*(a-s)/2,r-s,t,n),o(i*(r-s)/2,e,0,n,t,a-s)}for(let e=1;e<12;e++)for(let t of[-1,1])o((e/12-.5)*(r-.03),i/2,t*(a-.015)/2,.009,i-.03,.005,0,t*.06);for(let e=1;e<8;e++)for(let t of[-1,1])o(t*(r-.015)/2,i/2,(e/8-.5)*(a-.03),.005,i-.03,.009,-t*.06);for(let e=1;e<9;e++)o((e/9-.5)*(r-.03),.012,0,.012,.006,a-.03);for(let e=1;e<6;e++)o(0,.012,(e/6-.5)*(a-.03),r-.03,.006,.012)}function iu(e){let[t,n]=[e.getAttribute(`position`),e.index.array],r=Float32Array.from({length:t.count*3},(e,n)=>t.getComponent(Math.floor(n/3),n%3)),i=function(e,t){let n=new Map,r=Array.from({length:e.length/3},(t,r)=>{let i=[0,1,2].map(t=>Math.round(e[r*3+t]*1e3)).join();return n.has(i)||n.set(i,r),n.get(i)}),i=e=>{for(;r[e]!==e;)e=r[e]=r[r[e]];return e};for(let e=0;e<t.length;e+=3)for(let n of[1,2])r[i(t[e+n])]=i(t[e]);return Array.from({length:t.length/3},(e,n)=>i(t[n*3]))}(r,n),a=new Map;for(let[e,t]of i.entries()){a.has(t)||a.set(t,new ie);for(let i=0;i<3;i++)a.get(t).expandByPoint(Z(0,0,0).fromArray(r,n[e*3+i]*3))}let o=new f,s=i.flatMap((e,t)=>Math.max(...a.get(e).getSize(o).toArray())<.035?[]:[n[t*3],n[t*3+1],n[t*3+2]]);s.length&&e.setIndex(s)}var au=(e,t,n,r=10)=>Array.from({length:r+1},(i,a)=>{let o=a/r;return new f().lerpVectors(e,t,o).setY(E(e.y,t.y,o)-n*4*o*(1-o))});function ou(e,t,n,r,i,a,o,s,c){let l=m(c),u=[],d=a*18;for(let e=0;e<=d;e++){let a=e/18*6.2832,s=Math.floor(e/18),c=i*(1-s%4*.13)+l.range(-.008,.008);u.push(Z(t+Math.cos(a)*c,n+o*(.9+1.55*Math.floor(s/4))+.006*Math.sin(a*3+s),r+Math.sin(a)*c))}u.push(Z(t+i*1.5,n+o,r+.1),Z(t+i*2.1,n+o,r-.12),Z(t+i*2.9,n+o,r+.02)),e.tube(u,o,7,s)}var su=(e,t,n)=>((o(e*.6,t*.6,n*.6)-.5)*.9+(o(e*1.7+9,t*1.5,n*1.7)-.5)*.42)*.62+Math.sin(t*3.1+o(e*.4,1,n*.4)*5)*.07;function cu(e,t){let[n,r]=[(si(e+.25,t,!0).y-si(e-.25,t,!0).y)*2,(si(e,t+.25,!0).y-si(e,t-.25,!0).y)*2];return{...si(e,t,!0),dx:n,dz:r,up:1/Math.hypot(n,1,r)}}var lu=.16;function uu(e,t=!1){let n=e.onBeforeCompile,r=e.customProgramCacheKey();return e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.vertexShader=r.vertexShader.replace(`attribute vec4 tone;`,`attribute vec4 tone; attribute float cut; centroid varying float vCut;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vCut = cut;`),r.fragmentShader=r.fragmentShader.replace(`varying vec3 vFace;`,`varying vec3 vFace; centroid varying float vCut;`).replace(`N = `,`if(vCut${t?` + clamp((texture2D(tMix, vec2(W.z + W.x*.4, W.y)*.43).b - .5)*.3, -.07, .1)`:``} < 0.) discard; N = `)},e.customProgramCacheKey=()=>`${r}|cut${t?2:1}`,e}var du=90,ed=10,td=class{meshes;at=new sa(new Float32Array(360),4);how=new sa(new Float32Array(360),4);ring=new sa(new Float32Array(40),4);born=new Float64Array(du).fill(-1e9);next=0;nextRing=0;left=!1;last=new f(1e9,0,0);grid;waves;constructor(e,t,n){this.grid=t,this.waves=n;for(let e of[this.at,this.how,this.ring])e.setUsage(re);let r=new ee;r.setAttribute(`position`,new P(new Float32Array([-1,0,-1,-1,0,1,1,0,1,1,0,-1]),3)),r.setIndex([0,1,2,0,2,3]);let i=new T;i.setAttribute(`position`,r.getAttribute(`position`)),i.setIndex(r.index),i.setAttribute(`at`,this.at),i.setAttribute(`how`,this.how);let a=new D(i,new dc({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`${sc} attribute vec4 at, how; varying vec2 q; varying vec4 vHow; varying vec3 W; varying float vTurn;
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
        }`})),o=new T;o.setAttribute(`position`,r.getAttribute(`position`)),o.setIndex(r.index),o.setAttribute(`at`,this.ring);let s=new D(o,new dc({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`${sc} attribute vec4 at; varying vec2 q; varying float vT; varying vec3 W; uniform float uClock; void main(){ vec2 p = position.xz*.62; float c = cos(at.y), s = sin(at.y); q = vec2(p.x*c - p.y*s, p.x*s + p.y*c); vT = uClock - at.w; W = vec3(at.x + p.x, 0., at.z + p.y); W.y = groundAt(W.xz) + .016; gl_Position = projectionMatrix*viewMatrix*vec4(W, 1.); }`,fragmentShader:`precision highp float; varying vec2 q; varying float vT; varying vec3 W; ${e.common}
        void main(){ float r = length(q); if(vT > 3.5 || vT < 0. || r > .62) discard;
          // 踩下去擠到沙裡的水，亮的是一粒一粒的夜光蟲：腳印的形狀最亮，往外東一塊西一塊，很快就暗掉
          float big = texture2D(tMix, W.xz*.9).b - .5, small_ = texture2D(tMix, W.xz*2.9 + .3).a, e = length(q/vec2(.10, .19)) + big*1.5 + (small_ - .5)*.7;
          float come = smoothstep(r - .06, r + .10, vT*1.6), foot = (1. - smoothstep(.55, 1.35, e))*exp(-vT*.9), spill = exp(-max(e - .8, 0.)*1.5)*exp(-vT*1.9)*.55;
          float speck = .30 + 1.5*smoothstep(.45, .80, small_)*smoothstep(.30, .55, texture2D(tMix, W.zx*4.7).b);
          gl_FragColor = vec4(vec3(.012, .125, .31)*(foot + spill)*come*speck*smoothstep(.72, 1., uLamp)*.8*(1. - smoothstep(.36, .60, r)), 1.); }`}));this.meshes=[a,s];for(let e of this.meshes)e.frustumCulled=!1,e.renderOrder=6}update(e,t){let{last:n,grid:r}=this,[i,a]=[e.x-n.x,e.z-n.z],o=Math.hypot(i,a);if(o>3)n.set(e.x,0,e.z);else if(o>.6){let o=Math.atan2(i,a);this.left=!this.left;let s=this.left?-1:1,[c,l]=[e.x+Math.cos(o)*.1*s,e.z-Math.sin(o)*.1*s],u=oa(r,c,l,this.waves.edge(l));if(u===`sand`||u===`wet`){let e=+(u===`wet`),n=this.next++%du,i=r.height(c,l);this.at.setXYZW(n,c,i,l,o+.12*s),this.how.setXYZW(n,i,s,e,1),this.born[n]=t,this.at.needsUpdate=this.how.needsUpdate=!0,e&&(this.ring.setXYZW(this.nextRing++%ed,c,o+.12*s,l,t),this.ring.needsUpdate=!0)}n.set(e.x,0,e.z)}let s=!1;for(let e=0;e<Math.min(this.next,du);e++){let n=this.how.getW(e);if(n<=0)continue;let[r,i]=[this.at.getX(e),this.at.getZ(e)],a=this.waves.edge(i)>r-sn(i)?Math.max(0,n-.045):t-this.born[e]>100?Math.max(0,n-.0015):n;a!==n&&(this.how.setW(e,a),s=!0)}s&&(this.how.needsUpdate=!0)}},nd=class{sound;waves;inner=null;bus=null;layers=null;boat=null;sources=[];time=0;drip=2;live=!1;constructor(e,t){this.sound=e,this.waves=t}start(){let e=this.sound;if(!e.ctx||!e.out||!e.noise)return!1;let t=this.inner={ctx:e.ctx,out:e.out,noise:e.noise},{ctx:n}=t;this.bus=n.createGain(),this.bus.gain.value=0,this.bus.connect(t.out);let r=(e,r,i,a=1)=>{let o=n.createBufferSource();o.buffer=t.noise,o.loop=!0,o.playbackRate.value=a;let s=n.createBiquadFilter();s.type=e,s.frequency.value=r,s.Q.value=i;let c=n.createGain();c.gain.value=0;let l=n.createStereoPanner();return o.connect(s).connect(c).connect(l).connect(this.bus),o.start(0,Math.random()*1.5),this.sources.push(o),{gain:c,tone:s,pan:l}};this.layers={roar:r(`lowpass`,520,.4,.8),thump:r(`lowpass`,110,.8,.6),rush:r(`bandpass`,1500,.35),fizz:r(`highpass`,3800,.3,1.1),far:r(`lowpass`,300,.3,.55),wind:r(`bandpass`,360,.9,.7),grass:r(`bandpass`,5200,.7,1.2),cave:r(`bandpass`,190,3.2,.5)};let[i,a,o,s,c,l]=[n.createBufferSource(),n.createOscillator(),n.createGain(),n.createBiquadFilter(),n.createGain(),n.createStereoPanner()];i.buffer=t.noise,i.loop=!0,i.playbackRate.value=.7,a.frequency.value=7.3,o.gain.value=.5,s.type=`bandpass`,s.frequency.value=105,s.Q.value=1.1;let u=n.createGain();u.gain.value=.5,a.connect(o).connect(u.gain),i.connect(s).connect(u),u.connect(c).connect(l).connect(this.bus),l.pan.value=-.5,c.gain.value=0;for(let e of[i,a])e.start();return this.boat={gain:c,stop:[i,a]},this.live=!0,!0}update(e,t,n,r){if(!this.sound.ready||!this.live&&!this.start())return;let{ctx:i}=this.inner,a=this.layers;this.time+=e;let o=i.currentTime,s=(e,t,n=0)=>{e.gain.gain.setTargetAtTime(t,o,.09),e.pan.pan.setTargetAtTime(l(n,-.85,.85),o,.12)};this.bus.gain.setTargetAtTime(1,o,.6);let c=l(n.z,-48,38),u=n.x-sn(c),f=Math.hypot(Math.max(0,u),n.z-c),p=[Math.min(-1,sn(c)-n.x),c-n.z],m=Math.hypot(p[0],p[1]),h=(p[0]/m*Math.cos(r)-p[1]/m*Math.sin(r))*.7,g=1/(1+(f/9)**1.5),_=1-ra(n.x,n.z),v=this.waves.hear(c);s(a.roar,(.03+.2*v.roar)*g*(1+_*.4),h),a.roar.tone.frequency.setTargetAtTime((260+1100*v.roar)*(.45+.55*g),o,.12),s(a.thump,.34*v.roar**2*g*g,h),s(a.rush,.115*v.rush*g**1.4,h*.7),a.rush.tone.frequency.setTargetAtTime(900+1500*v.rush,o,.2),s(a.fizz,.034*v.fizz*g**2,h*.5),s(a.far,.055+.02*d(this.time*.11,3),h*.5);let y=R(1.5,9,n.z<-60||n.z>45?9:2),b=l(.5+.5*d(this.time*.23,7))*(.5+.5*y)*(1-_*.8);s(a.wind,.05*b,.3*d(this.time*.1,2)),a.wind.tone.frequency.setTargetAtTime(240+330*b,o,.4);let x=+(u>13||n.z>40||n.z<-60);s(a.grass,.013*b*x),s(a.cave,.16*_*(.4+.6*v.roar)),this.boat.gain.gain.setTargetAtTime(.05*l(.3+d(this.time*.05,11))*(1-_),o,1),this.drip-=e,this.drip<0&&(this.drip=.7+Math.random()*2.6,_>.35&&this.drop(_))}drop(e){let{ctx:t}=this.inner,n=900+Math.random()*1100,r=Math.random()*1.4-.7;for(let[i,a]of[0,.11,.24,.39].entries()){let o=t.currentTime+.02+a,s=t.createOscillator(),c=t.createGain(),l=t.createStereoPanner();l.pan.value=r*(i%2?-.6:1),s.frequency.setValueAtTime(n,o),s.frequency.exponentialRampToValueAtTime(n*1.7,o+.05),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(.03*e*.45**i,o+.004),c.gain.exponentialRampToValueAtTime(1e-4,o+.1),s.connect(c).connect(l).connect(this.bus),s.start(o),s.stop(o+.12),s.onended=()=>l.disconnect()}}stop(){if(!this.live||!this.inner)return;let{ctx:e}=this.inner;this.live=!1;let{bus:t,sources:n,boat:r}=this;t.gain.cancelScheduledValues(e.currentTime),t.gain.setTargetAtTime(0,e.currentTime,.15);let i=[...n,...r?.stop??[]];for(let t of i)t.stop(e.currentTime+.9);i[i.length-1].onended=()=>t.disconnect(),this.sources=[],this.layers=this.boat=this.bus=null}},rd=ln.map(e=>e.map(e=>e.toFixed(1))).map(([e,t,n,r])=>`min(min(p.x - (${e}), ${t} - p.x), min(p.y - (${n}), ${r} - p.y))`).reduce((e,t)=>`max(${e}, ${t})`);function id(e,t,n=!1){let{maps:r}=e,i=new F({roughness:1});return i.onBeforeCompile=i=>{Object.assign(i.uniforms,e.uniforms,{tSandD:{value:r.sand.d},tSandN:{value:r.sand.n},tRockD:{value:r.rock.d},tTurfD:{value:r.turf.d},tTurfN:{value:r.turf.n},tWind:{value:t},uLawn:{value:dn[e.quality]}}),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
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
            float lush = (1. - smoothstep(uLawn - 2.2, uLawn, length(eye.xz)))*smoothstep(.45, .6, vTone.y)*(1. - smoothstep(.12, .24, vTone.z))*(1. - smoothstep(.32, .42, steep))*smoothstep(-.6, .4, ${rd});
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
        gl_FragColor = vec4(mix(airAt(outgoingLight, W), outgoingLight, denAt(W, gOpen)), 1.); }`)},i.customProgramCacheKey=()=>n?`beach-roof`:`beach-land`,i}var ad={z:-71,y:-.5},$=(e,t,n)=>new f(e,t,n),od=$(0,1,0),sd=(e,t)=>Math.max(e,t)+1.2*Math.log1p(Math.exp(-Math.abs(e-t)/1.2)),cd={start:[[`happy`,`你聞到了嗎？鹹鹹的。`],[`calm`,`那邊白白尖尖的，是燈塔。`],[`happy`,`好大一碗水喔。`],[`calm`,`風把我的鬍鬚都往後吹了。`]],stroll:[[`calm`,`沙子好細，掉進指縫裡癢癢的。`],[`happy`,`我想在這裡挖一個洞，再挖一個。`],[`calm`,`浪好像在數數，一、二、三。`],[`happy`,`太陽曬得背暖暖的。`],[`calm`,`你走慢一點，我在看。`],[`whisper`,`噓，聽，遠遠有船的聲音。`],[`happy`,`我的耳朵裡都是風。`],[`calm`,`這裡的味道跟家裡的木屑差好多。`]],night:[[`whisper`,`你看海，好像有一點點藍。`],[`whisper`,`燈塔在找誰嗎？`],[`calm`,`晚上的沙子涼涼的。`],[`whisper`,`星星掉到水裡了。`]],sea:[[`scared`,`水來了水來了，你抱緊我。`],[`happy`,`牠又退回去了，嘿嘿。`],[`happy`,`再靠近一點點，一點點就好。`],[`calm`,`泡泡破掉的聲音好好聽。`]],lighthouse:[[`proud`,`我如果站到那上面，一定看得到家。`],[`calm`,`它白白的，好像牛奶盒。`]],boat:[[`calm`,`那艘船有眼睛，它在看哪裡？`],[`calm`,`船睡著了，我們小聲一點。`]],rocks:[[`calm`,`石頭黑黑的，摸起來一定很粗。`],[`happy`,`水窪裡有東西在動。`]],pool:[[`whisper`,`有小魚。你看牠的影子。`],[`happy`,`那顆星星是活的耶。`]],pier:[[`calm`,`那些大石頭有四隻腳。`],[`calm`,`這條繩子比我粗好多。`]],cave:[[`whisper`,`裡面有聲音，是海在打呼。`],[`calm`,`牆壁上有光在游泳。`]],dune:[[`happy`,`草一直在跟我們揮手。`],[`calm`,`沙子自己在走路。`]],flower:[[`happy`,`紫色的小喇叭。`],[`calm`,`那個葉子長得像馬蹄。`]],gull:[[`scared`,`那隻鳥很大，我先躲進你手心。`],[`calm`,`海鳥飛得好慢，好像掛在天上。`]]};function ld(e,t){let n=m(e),r=Float32Array.from({length:t*t},()=>n.next()),i=e=>e*e*(3-2*e);return(e,n)=>{let[a,o]=[e*t,n*t],[s,c]=[Math.floor(a),Math.floor(o)],[l,u]=[i(a-s),i(o-c)],d=(e,n)=>r[((c+n)%t+t)%t*t+((s+e)%t+t)%t];return(d(0,0)*(1-l)+d(1,0)*l)*(1-u)+(d(0,1)*(1-l)+d(1,1)*l)*u}}function ud(e,t,n,r){let i=m(e),a=Array.from({length:t*t},()=>{let[e,t,a,o,s,c]=[i.range(.1,.9),i.range(.1,.9),i.range(n,r),i.range(.45,1),i.range(.7,1),i.range(0,3.14)];return{x:e,y:t,k:o,ax:Math.cos(c)/s/a,ay:Math.sin(c)/s/a,bx:-Math.sin(c)/a,by:Math.cos(c)/a}});return(e,n)=>{let[r,i]=[e*t,n*t],[o,s]=[Math.floor(r),Math.floor(i)],c=0;for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let l=a[((s+e)%t+t)%t*t+((o+n)%t+t)%t],[u,d]=[o+n+l.x-r,s+e+l.y-i],f=1-(u*l.ax+d*l.ay)**2-(u*l.bx+d*l.by)**2;f*l.k>c&&(c=f*l.k)}return c}}function dd(e,t,n){let r=new nt(e,t,t,I);return r.wrapS=r.wrapT=x,r.magFilter=p,r.minFilter=ue,r.generateMipmaps=!0,r.anisotropy=n,r.needsUpdate=!0,r}function*ef(e,t){let n=t?512:256,[r,i,a,o]=[ld(3,5),ld(4,5),ld(5,13),ld(6,13)],[s,c,u]=[ud(41,6,.5,1),ud(42,13,.4,.95),ud(43,27,.3,.8)],[d,f,p,h,g,_]=[ld(11,4),ld(12,9),ld(13,19),ld(14,41),ld(15,83),ld(16,31)],v=new Float32Array(n*n),y=new Float32Array(n*n),b=new Float32Array(n*n);for(let e=0;e<n*n;e++){let[t,l]=[e%n,Math.floor(e/n)];!t&&l%16==0&&(yield);let[m,x]=[t/n,l/n],S=m+(r(m,x)-.5)*.12+(a(m,x)-.5)*.05,C=x+(i(m,x)-.5)*.12+(o(m,x)-.5)*.05,w=d(m,x)*.5+f(m,x)*.27+p(m,x)*.15+h(m,x)*.08;y[e]=w,b[e]=g(m,x)*.5+_(m,x)*.5,v[e]=(d(m,x)*.5+f(m,x)*.32+p(m,x)*.18)*.9-s(S,C)*.8-c(S,C)*.5-u(S,C)*.3}yield;let x=m(21),S=Array.from({length:15},()=>{let[e,t]=[Math.round(x.range(-6.4,6.4)),Math.round(x.range(-6.4,6.4))],n=Math.max(1,Math.hypot(e,t));return{kx:e,ky:t,ph:x.range(0,6.28),a:.62/n**1.25}}),C=new Float32Array(65536),w=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++)for(let n of S){let r=Math.cos((n.kx*t+n.ky*e)/256*6.2832+n.ph)*n.a;C[e*256+t]+=r*n.kx,w[e*256+t]+=r*n.ky}yield;let T=new Float32Array(n*n),E=n*2,D=(e,t)=>(e%t+t)%t;for(let e=0;e<E;e++)for(let t=0;t<E;t++){let[r,i]=[t/E*256,e/E*256],[a,o]=[Math.floor(r),Math.floor(i)],[s,c]=[r-a,i-o],[l,u,d,f]=[a,(a+1)%256,o*256,(o+1)%256*256],p=e=>(e[d+l]*(1-s)+e[d+u]*s)*(1-c)+(e[f+l]*(1-s)+e[f+u]*s)*c,m=D((t/E+p(C)*.0205)*n,n),h=D((e/E+p(w)*.0205)*n,n),[g,_]=[Math.floor(m),Math.floor(h)],[v,y]=[m-g,h-_],[b,x,S]=[(g+1)%n,_*n,(_+1)%n*n];T[x+g]+=(1-v)*(1-y),T[x+b]+=v*(1-y),T[S+g]+=(1-v)*y,T[S+b]+=v*y}yield;let O=function(e){let t=Array.from(e.keys()).sort((t,n)=>e[t]-e[n]),n=new Float32Array(e.length);for(let e=0;e<t.length;e++)n[t[e]]=e/t.length;return n}(v);yield;let k=new Uint8Array(n*n*4);for(let e=0;e<n*n;e++){let[t,r]=[e%n,Math.floor(e/n)],i=(T[e]*2+T[r*n+(t+1)%n]+T[(r+1)%n*n+t]+T[r*n+(t+n-1)%n]+T[(r+n-1)%n*n+t])/6/4;k[e*4]=O[e]*255,k[e*4+1]=l(i/5)*255,k[e*4+2]=l((y[e]-.5)*1.5+.5)*255,k[e*4+3]=l((b[e]-.5)*1.4+.5)*255}yield;let A=new Uint8Array(262144),j=Array.from({length:46},(e,t)=>{let n=3*1.055**t,r=x.range(-1.25,1.25);return{kx:Math.round(Math.cos(r)*n),ky:Math.round(Math.sin(r)*n),ph:x.range(0,6.28),a:x.range(.6,1.2)/n**1.12}}),M=Float32Array.from({length:256},(e,t)=>Math.cos(t/256*Math.PI*2)),N=function(){let e=[[13,.62,1],[24,.8,.66],[47,.96,.4]].map(([e,t,n],r)=>{let i=m(31+r);return{n:e,tall:n,dots:Array.from({length:e*e},()=>({x:i.range(.25,.75),y:i.range(.25,.75),r:i.chance(t)?i.range(.36,.72):0,id:i.next()}))}});return(t,n)=>{let[r,i,a]=[0,0,.5];for(let{n:o,tall:s,dots:c}of e){let[e,l]=[t*o,n*o],[u,d]=[Math.floor(e),Math.floor(l)];for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let f=c[(d+t+o)%o*o+(u+n+o)%o],p=1-((u+n+f.x-e)**2+(d+t+f.y-l)**2)/(f.r*f.r||1e-6);if(p<=0)continue;let m=Math.sqrt(p)*s*(.55+.45*f.r/.72);m>r&&([r,i,a]=[m,p,f.id])}}return[i,a]}}();for(let e=0;e<65536;e++){let[t,n]=[e%256,Math.floor(e/256)];!t&&n%16==0&&(yield);let[r,i]=[0,0];for(let e of j){let a=M[e.kx*t+e.ky*n+(e.ph/6.2832*256|0)&255]*e.a;r+=a*e.kx,i+=a*e.ky}let a=e*4;A[a]=l(r*.085+.5)*255,A[a+1]=l(i*.085+.5)*255;let[o,s]=N(t/256,n/256);A[a+2]=o*255,A[a+3]=s*255}return{mix:dd(k,n,e),rip:dd(A,256,e)}}var tf=[[[.2,.175,.085],[.36,.32,.17]],[[.12,.135,.052],[.215,.235,.095]],[[.27,.215,.12],[.46,.385,.24]],[[.095,.115,.047],[.17,.2,.09]]],nf=[[[.05,.072,.022],[.135,.175,.055]],[[.06,.08,.024],[.18,.195,.068]],[[.042,.062,.021],[.105,.145,.05]],[[.13,.115,.055],[.3,.255,.135]]],rf=[[[.07,.094,.026],[.18,.21,.062]],[[.082,.104,.03],[.235,.24,.085]],[[.058,.082,.024],[.135,.175,.05]],[[.15,.128,.06],[.36,.31,.165]],[[.11,.108,.042],[.29,.265,.115]]],af=[76,84,62];function of(e,t,n,r){let i=t>>1,a=new Uint8Array(i*i*4);for(let o=0;o<i;o++)for(let s=0;s<i;s++){let[c,l,u,d,f]=[0,0,0,0,0];for(let n=0;n<4;n++){let r=((o*2+(n>>1))*t+s*2+(n&1))*4,i=e[r+3];c+=e[r]*i,l+=e[r+1]*i,u+=e[r+2]*i,d+=i,f=Math.max(f,i)}let p=(o*i+s)*4;d<8?(a.set(n(s/i,o/i),p),a[p+3]=d/4):(a[p]=c/d,a[p+1]=l/d,a[p+2]=u/d,a[p+3]=d/4+(f-d/4)*r)}return a}function sf(e,t,n=()=>af,r=.3){let i=[{data:new Uint8Array(e.getImageData(0,0,t,t).data),width:t,height:t}];for(let e=t;e>1;e>>=1)i.push({data:of(i[i.length-1].data,e,n,r),width:e>>1,height:e>>1});for(let e=0,r=i[0].data;e<r.length;e+=4)r[e+3]<8&&r.set(n(e/4%t/t,Math.floor(e/4/t)/t),e);let a=new nt(i[0].data,t,t,I);return a.mipmaps=i,a.colorSpace=tt,a.anisotropy=4,a.generateMipmaps=!1,a.minFilter=ue,a.magFilter=p,a.needsUpdate=!0,a}function cf(e){let t=document.createElement(`canvas`);return t.width=t.height=e,t.getContext(`2d`,{willReadFrequently:!0})}var lf=()=>{let e=new nt(new Uint8Array([128,128,210,255]),1,1,I);return e.needsUpdate=!0,e},uf={duneA:[0,0,.5,.5],duneB:[.5,0,1,.5],lawnA:[0,.5,.25,.75],lawnB:[.25,.5,.5,.75],turfA:[0,.75,.5,.875],turfB:[0,.875,.5,1],plumeA:[.5,.5,.75,.94],plumeB:[.75,.5,1,.94],solid:[.94,.94,1,1],shrubA:[0,0,1,.5],shrubB:[0,.5,1,1]},df=[.97,.97],ep=(e,t=1,n=1)=>`rgba(${e.map(e=>Math.round(255*l(e*t)**(1/2.2))).join()},${n})`;function tp(e,t){let n=e=>[t.x+t.out*e**1.55,t.y-t.tall*(e-t.droop*e**3)],[r,i]=[[],[]];for(let e=0;e<=11;e++){let a=e/11,[o,s]=[n(Math.max(0,a-.02)),n(Math.min(1,a+.02))],c=Math.hypot(s[0]-o[0],s[1]-o[1])||1,[l,u]=[-(s[1]-o[1])/c,(s[0]-o[0])/c],d=t.w*(a<.15?.7+a*2:(1-a)**.65*.95+.06),f=n(a);r.push([f[0]+l*d,f[1]+u*d]),i.push([f[0]-l*d,f[1]-u*d])}let a=n(.9),o=e.createLinearGradient(t.x,t.y,a[0],a[1]);t.fade?(o.addColorStop(0,ep(t.pair[0],t.lit*.5,0)),o.addColorStop(.3,ep(t.pair[0],t.lit*.8))):(o.addColorStop(0,ep(t.pair[0],t.lit*.22)),o.addColorStop(.28,ep(t.pair[0],t.lit*.72))),o.addColorStop(.6,ep(t.pair[0].map((e,n)=>(e+t.pair[1][n])/2),t.lit)),o.addColorStop(1,ep(t.pair[1],t.lit*1.08)),e.fillStyle=o,e.beginPath();for(let[t,n]of[...r,...i.reverse()].entries())e[t?`lineTo`:`moveTo`](n[0],n[1]);e.closePath(),e.fill()}function np(e,t,[n,r,i,a],o){let[s,c]=[i-n,a-r],u=e=>[n+s*(.34+.05*e+.16*e**3),r+c*(1-.92*e+.03*e**5)];e.lineCap=`round`,e.strokeStyle=`rgb(142,130,84)`,e.lineWidth=c*.006,e.beginPath();for(let t=0;t<=14;t++)e[t?`lineTo`:`moveTo`](...u(t/14));e.stroke();let d=Array.from({length:46},(e,n)=>{let r=(n+t.range(-.4,.4))/46,i=n%2?1:-1;return{u:r,long:c*E(.42,.1,r**.85)*t.range(.7,1.08),a:i*E(.44,.12,r)*t.range(.25,1.25),fall:t.range(.16,.6)*o,lit:t.range(0,1),order:t.next()}}).sort((e,t)=>e.order-t.order);for(let n of d){let[r,i]=u(E(.5,.98,n.u)),a=e=>[r+Math.sin(n.a)*n.long*e+n.long*e*e*.24,i-Math.cos(n.a)*n.long*e*(1-.1*e)+n.fall*n.long*e**2.8];e.strokeStyle=`rgba(${[E(116,172,n.lit),E(98,154,n.lit),E(74,124,n.lit)].map(Math.round).join()},.9)`,e.lineWidth=c*.0021,e.beginPath();for(let t=0;t<=8;t++)e[t?`lineTo`:`moveTo`](...a(t/8));e.stroke();let s=Math.round(96*(n.long/(c*.3)));for(let r=0;r<s;r++){let i=.06+.94*((r+t.next())/s),[u,d]=[a(Math.max(0,i-.04)),a(Math.min(1,i+.04))],f=Math.atan2(d[1]-u[1],d[0]-u[0]),p=a(i),m=f+(r%2?1:-1)*t.range(.12,.62),h=c*t.range(.009,.021)*(.8+.3*o)*(1-.35*i),g=l(.2+.5*n.lit*(.55+.45*i)+t.range(-.16,.36));e.strokeStyle=`rgba(${[E(116,238,g),E(100,229,g),E(80,211,g)].map(Math.round).join()},${t.range(.5,.95).toFixed(2)})`,e.lineWidth=c*.0019,e.beginPath(),e.moveTo(p[0],p[1]),e.lineTo(p[0]+Math.cos(m)*h,p[1]+Math.sin(m)*h),e.stroke()}}}function rp(e,t,[n,r,i,a]){let[o,s]=[i-n,a-r],c=Array.from({length:30},(e,r)=>{let i=r/30,c=t.range(-1,1),l=(.9-.42*c*c)*E(1,.42,i)*t.range(.72,1.04);return{x:n+o*(.5+.35*c),y:a-s*Math.max(.12,l-.2),R:s*t.range(.17,.27),lit:E(.6,1,i)*t.range(.8,1.15),hue:t.next()}});for(let e=0;e<11;e++)c.push({x:n+o*(.12+.076*e),y:a-s*t.range(.08,.2),R:s*t.range(.16,.22),lit:t.range(.7,1),hue:t.next()});e.fillStyle=ep([.016,.021,.009]);for(let n of c){e.beginPath();for(let r=0;r<14;r++)e[r?`lineTo`:`moveTo`](n.x+Math.cos(r*.449)*n.R*t.range(.7,.95),n.y+n.R*.16+Math.sin(r*.449)*n.R*t.range(.56,.74));e.fill()}for(let n of c)for(let r=0;r<480;r++){let i=r/480,[a,o]=[t.range(0,6.2832),n.R*Math.sqrt(t.next())*t.range(.8,1.14)],[c,u]=[n.x+Math.cos(a)*o*1.25,n.y+Math.sin(a)*o],d=l(.5-(u-n.y)/n.R*.5),f=Math.atan2(u-n.y-n.R*.7,(c-n.x)*.8)+t.range(-1.1,1.1),p=n.lit*E(.1,1.08,d**1.7)*E(.42,1.2,i)*(t.chance(.16)?t.range(1.5,2):t.range(.55,1.2)),m=[E(.066,.145,n.hue)*p,E(.12,.165,n.hue)*p,.034*p],[h,g]=[s*t.range(.018,.034),s*t.range(.0045,.0085)],[_,v]=[Math.cos(f),Math.sin(f)];e.fillStyle=ep(m,1.55),e.beginPath();for(let[t,[n,r]]of[[0,0],[.4,.6],[.72,1],[.94,.62],[1,0],[.94,-.62],[.72,-1],[.4,-.6]].entries())e[t?`lineTo`:`moveTo`](c+_*n*h-v*r*g,u+v*n*h+_*r*g);e.fill()}}function ip(e){let t=cf(e);return function(e,t){let n=m(77),r=(n,r)=>{let i=uf[n].map(e=>e*t);e.save(),e.beginPath(),e.rect(i[0],i[1],i[2]-i[0],i[3]-i[1]),e.clip(),r(i),e.restore()};for(let[t,i]of[[`duneA`,.06],[`duneB`,.2]])r(t,([t,,r,a])=>{let o=r-t,s=Array.from({length:104},(e,r)=>{let s=n.range(-1,1),c=Math.abs(s);return{x:t+o*(.5+s*.042+n.range(-.02,.02)),y:a-o*.004,tall:o*E(.95,.5,c**1.4)*n.range(.5,1),out:o*(s*n.range(.16,.44)+i*n.next()),droop:E(.02,.34,c)*n.range(.4,1.3),w:o*n.range(.0021,.0042),pair:n.pick(tf),order:r/104+n.range(-.2,.2)}}).sort((e,t)=>e.order-t.order);for(let[t,r]of s.entries())tp(e,{...r,lit:E(.55,1.12,t/s.length)*n.range(.85,1.15)})});for(let[t,i,a,o]of[[`lawnA`,78,.06,.0056],[`lawnB`,68,.09,.0056]])r(t,([t,,r,s])=>{let c=r-t,l=Array.from({length:i},(e,r)=>{let l=n.range(-1,1),u=Math.abs(l);return{x:t+c*(.5+l*a+n.range(-.02,.02)),y:s-c*(.006+.07*n.next()**2),tall:c*E(.92,.36,u**1.3)*n.range(.36,1),out:c*(l*n.range(.14,.36)+n.range(-.04,.04)),droop:E(.03,.38,u)*n.range(.4,1.3),w:c*o*n.range(.65,1.2),pair:n.pick(nf),order:r/i+n.range(-.2,.2)}}).sort((e,t)=>e.order-t.order);for(let[t,r]of l.entries())tp(e,{...r,lit:E(.5,1.15,t/i)*n.range(.8,1.2)})});for(let[t,i]of[`turfA`,`turfB`].entries())r(i,([r,i,a,o])=>{let[s,c,l]=[a-r,o-i,170],u=Array.from({length:l},()=>{let[e,i]=[n.chance(.5)?1:-1,n.next()**1.25],a=.5+.5*e*i,l=(.7+.3*Math.sin(a*17+t*2)*Math.sin(a*7.3+t))*(1-.86*i**1.7);return{x:r+s*E(.03,.97,a),y:o-c*.24*n.next()**1.4,tall:c*.76*l*n.range(.42,1),out:c*n.range(-.42,.42),droop:n.range(.02,.3),w:s*n.range(.0021,.0036),pair:n.pick(rf),order:n.next(),fade:!0}}).sort((e,t)=>e.order-t.order);for(let[t,r]of u.entries())tp(e,{...r,lit:E(.62,1.15,t/l)*n.range(.85,1.15)})});r(`plumeA`,t=>np(e,n,t,.75)),r(`plumeB`,t=>np(e,n,t,1.15)),e.fillStyle=`#ffffff`,e.fillRect(uf.solid[0]*t,uf.solid[1]*t,t,t)}(t,e),sf(t,e,(e,t)=>t>.94&&e>.94?[255,255,255]:e>.5&&t>.5?[176,150,122]:t<.5?[150,142,98]:[92,108,56])}function ap(e,t,n){let[r,i,a,o]=uf[t],[s,c]=[Math.cos(n.a),Math.sin(n.a)],[l,u,d,[f,p]]=[n.y??0,n.lean??0,n.dim??1,n.open??[.6,1]],[m,h,g]=n.tint??[1,1,1],_=.004,v=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([t,v])=>{let[y,b]=[n.x+s*t*n.wide-c*u*v,n.z+c*t*n.wide+s*u*v],[x,S]=[s*t*.9-c*Math.sign(u)*.3,c*t*.9+s*Math.sign(u)*.3],C=Math.hypot(x,.8,S),w=n.flip?.5-t:.5+t,T=e.vertex(y,l+v*n.tall,b,x/C,.8/C,S/C,E(r+_,a-_,w),E(o-_,i+_,v)),D=v?1:d;return e.tone(T,m*D,h*D,g*D,v?p:f),T});e.tri(v[0],v[1],v[2]),e.tri(v[0],v[2],v[3])}function op(e,t,n){let[r,i,a,o]=uf[t],[s,c]=[Math.cos(n.a),Math.sin(n.a)],l=.004,[u,d]=[-.02,-.1],f=Array.from({length:n.steps+1},(t,f)=>{let p=f/n.steps;if(f){let e=(e=>.2+2.15*e**1.15)(p-.5/n.steps);u+=Math.sin(e)*.8/n.steps,d+=Math.cos(e)*.8/n.steps}return[-.5,.5].map(t=>{let f=t*n.wide,m=E(.15,.8,p),h=Math.hypot(m,1),g=e.vertex(n.x+s*u*n.long-c*f,d*n.long,n.z+c*u*n.long+s*f,s*m/h,1/h,c*m/h,E(r+l,a-l,n.flip?.5-t:.5+t),E(o-l,i+l,p)),_=E(.56,1,R(0,.55,p));return e.tone(g,_,_,_,E(.5,1,R(0,.6,p))),g})});for(let t=0;t<f.length-1;t++)e.tri(f[t][0],f[t+1][0],f[t][1]),e.tri(f[t][1],f[t+1][0],f[t+1][1])}var sp=(e,t,n)=>new f(e,t,n),cp=[.36,.5,.32,.26],lp=[.5,.42,.54,.46],up=(e,t,n)=>new f(e,t,n),dp=up(0,1,0),em=[.36,.295,.18];function tm(e,t,n){let[r,i]=n.root??[.42,0],[a,o]=[Math.cos(n.dir),Math.sin(n.dir)],s=[],c=t.range(-.5,.5),l=e=>Math.min(2.6,.05+.15*Math.min(1,n.bend)+n.bend*1.4*e**1.5),u=Math.max(1,Math.min(n.steps,Math.ceil((l(1)-l(0))/(n.steps>11?.125:.21)))),[d,f,p]=[0,0,0];for(let t=0;t<=u;t++){let m=(t/u)**.8,h=l((m+p)/2);d+=Math.sin(h)*n.tall*(m-p),f+=Math.cos(h)*n.tall*(m-p),p=m;let g=n.w*(m<.15?.45+m*3.67:(1-m)**.65*.9+(n.soft?.03:.13)),_=n.dir+Math.PI/2+c*m,[v,y]=[Math.cos(_)*g,Math.sin(_)*g],[b,x]=[n.x+a*d,n.z+o*d],S=n.base.map((e,t)=>E(E(e,n.tip[t],m**.8),em[t],i*(1-R(0,.34,m)))),C=E(r,1,R(0,.4,m)),[w,T,D]=n.soft?[a*.5,.8,o*.5]:[-a*Math.cos(l(m)),Math.sin(l(m)),-o*Math.cos(l(m))],O=Math.hypot(w,T,D),k=e.vertex(b-v,f,x-y,(w-v/n.w*.3)/O,T/O,(D-y/n.w*.3)/O,...df),A=e.vertex(b+v,f,x+y,(w+v/n.w*.3)/O,T/O,(D+y/n.w*.3)/O,...df);e.tone(k,S[0]*C,S[1]*C,S[2]*C,C),e.tone(A,S[0]*C,S[1]*C,S[2]*C,C),s.push([k,A])}for(let t=0;t<u;t++)e.tri(s[t][0],s[t][1],s[t+1][0]),e.tri(s[t][1],s[t+1][1],s[t+1][0])}function nm(e,t,n){let r=m(e*31+7);return Array.from({length:t},(e,i)=>{let[a,o]=[i*2.4+r.range(-.6,.6),n*Math.sqrt((i+r.next())/t)];return[Math.cos(a)*o,Math.sin(a)*o]})}function rm(e,t){let n=m(e),r=new H,i=nm(e,t.shoots??0,t.spread);for(let e=0;e<t.n;e++){let a=n.range(0,6.28),o=t.spread*Math.sqrt(n.next()),[s,c]=n.pick(t.colors),[l,u]=i.length?i[e%i.length]:[Math.cos(a)*o,Math.sin(a)*o];tm(r,n,{x:l+Math.cos(a)*.004,z:u+Math.sin(a)*.004,dir:a+n.range(-.5,.5),tall:n.range(...t.tall),bend:n.range(...t.bend),w:t.w*n.range(.7,1.2),steps:t.steps,base:s,tip:c,soft:!!t.cards,root:t.root})}if(t.cards){let{cells:e,n:i,wide:a,tall:o,apart:s,sink:c}=t.cards,l=n.range(0,3.14);for(let t=0;t<i;t++)ap(r,e[t%e.length],{x:n.range(-s,s),y:-c,z:n.range(-s,s),a:l+t*Math.PI/i+n.range(-.2,.2),wide:a,tall:o*n.range(.86,1.06),lean:n.range(.03,.12)*o*(t%2?1:-1),flip:n.chance(.5),dim:.85})}return r}function im(e,t){let[n,r]=[new H,m(e)];for(let e=0;e<t.n;e++){let e=r.chance(.16),i=e?r.range(-2.4,2.4):r.range(-1,1)*r.range(.5,1.35),[a,o]=r.pick(tf);tm(n,r,{x:r.range(-.06,.06),z:r.range(-.16,.16),dir:i,tall:r.range(.4,.92),bend:e?r.range(.3,.8):r.range(.8,1.4),w:t.w*r.range(.7,1.2),steps:t.steps,base:a,tip:o,soft:!!t.cards,root:[.73,.52]})}if(t.cards){for(let[e,i]of[.36,-.4].entries())op(n,e?`duneB`:`duneA`,{x:r.range(-.05,.05),z:i*-.2,a:i+r.range(-.1,.1),wide:r.range(.88,1),long:r.range(.9,1.15),steps:t.cards,flip:r.chance(.5)});ap(n,`duneB`,{x:.03,y:-.04,z:0,a:1.7,wide:.52,tall:.44,lean:-.17,flip:!0,dim:.75})}return n}function am(){let[e,t]=[new H,m(12)];for(let n=0;n<3;n++)ap(e,n%2?`lawnB`:`lawnA`,{x:t.range(-.03,.03),y:-.012,z:t.range(-.03,.03),a:n*1.05+t.range(-.2,.2),wide:t.range(.18,.23),tall:t.range(.12,.155),lean:t.range(.01,.035)*(n%2?1:-1),flip:t.chance(.5),dim:.85,open:[.55,1]});return e}function om(){let[e,t]=[new H,m(8)];for(let n=0;n<4;n++)ap(e,n%2?`turfB`:`turfA`,{x:t.range(-.1,.1),y:-.012,z:t.range(-.1,.1),a:n*.785+t.range(-.2,.2),wide:t.range(.44,.54),tall:t.range(.105,.135),lean:t.range(.015,.05)*(t.chance(.5)?1:-1),flip:t.chance(.5),open:[.55,1]});return e}var sm=[[[.07,.105,.033],[.2,.245,.085]],[[.095,.12,.04],[.27,.255,.115]],[[.21,.165,.085],[.4,.33,.195]]];function cm(e,t,n){let r=m(e),i=new H,a=sm;if(n)for(let e=0;e<46;e++){let e=r.range(0,6.28),t=.2*Math.sqrt(r.next()),[n,o]=r.pick(a);tm(i,r,{x:Math.cos(e)*t,z:Math.sin(e)*t,dir:e+r.range(-.4,.4),tall:r.range(.75,1.75),bend:r.range(.35,1.5),w:r.range(.007,.012),steps:7,base:n,tip:o,soft:!0})}else for(let e=0;e<3;e++)ap(i,e%2?`duneB`:`duneA`,{x:r.range(-.06,.06),z:r.range(-.06,.06),a:e*1.05+r.range(-.2,.2),wide:2.1,tall:r.range(1.55,1.85),lean:r.range(.1,.25)*(e%2?1:-1),flip:r.chance(.5),tint:[.74,.98,.64],dim:.7});for(let n=0;n<t;n++){r=m(e*100+n);let t=r.range(0,6.28),a=.16*Math.sqrt(r.next()),o=r.range(1.6,2.3),s=a+o*r.range(.05,.2),c=r.range(1,1.3),l=r.range(.85,1.12);for(let e of[0,1.57])ap(i,n%2?`plumeB`:`plumeA`,{x:Math.cos(t)*s,y:o-c,z:Math.sin(t)*s,a:t+e+r.range(-.3,.3),wide:c*.57,tall:c,lean:r.range(-.08,.08),flip:r.chance(.3),tint:[l*.78,l*.77,l*.75],open:[.8,1]})}return i}var lm=new B;function um(e,t,n,r,i,a){let o=a?46:32;for(let s=0;s<o;s++){let c=Math.max(0,(s+t.range(-.4,.4))/o),[l,u]=[s*2.4+t.range(-.5,.5),E(.5,.14,c)*t.range(.35,1.25)],[d,p,m]=[r*E(.56,.16,c**.85)*t.range(.72,1.08),t.range(.16,.6),t.next()],h=n(1-i*(1-c)*.82),[g,_]=[Math.sin(u)*d,Math.cos(u)*d],v=e=>up(h.x+Math.cos(l)*g*e+.26*d*e*e,h.y+_*e*(1-.1*e)-p*d*e**2.8,h.z+Math.sin(l)*g*e),[y,b]=[Math.cos(l),Math.sin(l)],x=e=>lm.setRGB(E(.17,.86,e),E(.13,.775,e),E(.082,.64,e)),S=(t,n)=>e.vertex(t.x,t.y,t.z,y,0,b,0,0,x(n)),C=up(-Math.sin(l),0,Math.cos(l)),[w,T]=a?[4,6e-4]:[2,.0036],D=[];for(let t=0;t<=w;t++){let n=t/w,[r,i,o]=[v(n),T*(a?1-n*.5:Math.sin(Math.PI*Math.min(1,.22+n*.78))+.04),a?.12+.3*m:.3+.42*m],s=[S(r.clone().addScaledVector(C,-i),o),S(r.addScaledVector(C,i),o)];t&&(e.tri(D[0],D[1],s[0]),e.tri(D[1],s[1],s[0])),D=s}for(let n=0,r=Math.round(d*a);n<r;n++){let i=.04+.96*((n+t.next())/r),[o,s]=[v(i),v(Math.min(1,i+.05)).sub(v(Math.max(0,i-.05))).normalize()],[c,l,u]=[t.range(0,6.2832),t.range(.15,.75),t.range(.009,.019)*(1-.3*i)],[d,p]=[new f().crossVectors(s,C).normalize(),new f];p.crossVectors(s,d);let h=d.multiplyScalar(Math.cos(c)).addScaledVector(p,Math.sin(c)),g=o.clone().addScaledVector(s,Math.cos(l)*u).addScaledVector(h,Math.sin(l)*u),_=p.crossVectors(s,h).multiplyScalar(t.range(5e-4,9e-4)*Math.sqrt(640/a)),y=Math.min(1,Math.max(0,.2+.5*m*(.55+.45*i)+t.range(-.16,.36)));e.tri(S(o.clone().sub(_),y*.8),S(o.add(_),y*.8),S(g,Math.min(1,y*1.15)))}}}function dm(e,t,n){let[r,i,a]=n?[46,12,1]:[14,4,1.34],o=m(e),s=new H,c=[...sm,[[.065,.095,.036],[.165,.215,.075]]],l=nm(e,9,.18);for(let e=0;e<r;e++){let t=o.range(0,6.28),[n,r]=o.pick(c),[u,d]=l[e%l.length],[f,p]=[u*7+Math.cos(t),d*7+Math.sin(t)];tm(s,o,{x:u+Math.cos(t)*.012,z:d+Math.sin(t)*.012,dir:Math.atan2(p,f)+o.range(-.4,.4),tall:o.range(.9,1.75),bend:o.range(.5,1.6),w:o.range(.008,.014)*a,steps:i,base:n,tip:r,root:[.7,.5]})}for(let r=0;r<t;r++){o=m(e*100+r);let t=o.range(0,6.28),i=.16*Math.sqrt(o.next()),a=o.range(1.55,2.25),c=o.range(.05,.2),l=e=>up(Math.cos(t)*(i+a*c*e**1.6),a*e,Math.sin(t)*(i+a*c*e**1.6));s.tube((n?[0,.3,.6,.8,1]:[0,.6,1]).map(l),e=>.0048*(1-e*.72),n?5:3,`#91866a`,!1);let u=o.range(.36,.52);um(s,o,l,u,u/a,n)}return s}var eh=up(0,-.42,-.46),th=(e,t)=>Math.abs(e)*.74-.34*e*e-.1*t*t,nh=[[.1,0],[.26,.03],[.4,.14],[.495,.3],[.53,.48],[.51,.66],[.45,.82],[.35,.945],[.235,1],[.125,.97],[.045,.875]];function rh(e,t){let n=new H,r=t?16:9,i=t?nh:nh.filter((e,t)=>t%2==0),a=e===`leaf`?[...i.map(([e,t])=>[e*1.15,th(e,t),.5+(t-.5)*1.13]),...i.map(([e,t])=>[-e*1.15,th(e,t),.5+(t-.5)*1.13]).reverse()]:Array.from({length:r},(e,t)=>[Math.cos(t/r*6.2832)*.68,.57,Math.sin(t/r*6.2832)*.68]),o=e===`leaf`?n.vertex(0,0,.45,0,1,0,1):n.vertex(0,.57,0,0,1,0,1),s=a.map(([e,t,r])=>n.vertex(e,t,r,0,1,0));return s.forEach((e,t)=>n.tri(o,e,s[(t+1)%s.length])),n}var ih=1.5;function*ah(e,t){let n=new h,r=[],i=m(404),a=m(409),{quality:s}=e,u=s===`low`,d={high:1,mid:.62,low:.24}[s],p=u?[3.5,6]:[5,8.5],[g,_,v,y,b,x]=[new k,new se,new se,new f,new f,new f],S=(e,n)=>t.top(e,n),C=(e,t)=>x.set(S(e-.3,t)-S(e+.3,t),.6,S(e,t-.3)-S(e,t+.3)).normalize(),w=0,T=new Map,D=e=>{T.has(e)||T.set(e,e.geometry());let t=T.get(e);t.boundingSphere||t.computeBoundingSphere();let n=new ee().setIndex(t.index);n.boundingSphere=t.boundingSphere;for(let[e,r]of Object.entries(t.attributes))n.setAttribute(e,r);return n},O=[],A=[],j=(e,r,i,{cast:o=!0,thin:s,shade:l,cell:d=u?[1/0,1/0]:[20,18],reach:f=0,limit:m=1/0,sparse:h,ahead:x=u}={})=>{let S=new Map;for(let t of i){let[n,r]=[Math.floor((t.z+100)/d[1]),Math.floor((t.x+62)/d[0])],i=`${n}|${r}|${(n*2+r)%e.length}`,a=S.get(i);a?a.push(t):S.set(i,[t])}for(let[i,u]of S){let d=e[Number(i.split(`|`)[2])],S=D(d),C=new Float32Array(u.flatMap(e=>e.tint??[1,1,1])),T=u.map(e=>(_.setFromUnitVectors(dp,e.up??dp).multiply(v.setFromAxisAngle(dp,e.turn??a.next()*6.283)),g.clone().compose(b.set(e.x,(e.y??t.height(e.x,e.z))-.015,e.z),_,y.set(e.size,e.size*(e.tall??1),e.size)))),E=()=>new Float32Array(u.flatMap(e=>[t.height(e.x,e.z),(t.height(e.x+.12,e.z)-t.height(e.x-.12,e.z))/.24,(t.height(e.x,e.z+.12)-t.height(e.x,e.z-.12))/.24]));if(f){let e=s?.[Number(i.split(`|`)[2])],t=new dl(T,[`tint`,3,C],f,{geometry:S,material:r},e&&{geometry:D(e),material:r},m,h,x);if(t.near.castShadow=o,A.push({pair:t,shadow:o}),n.add(...t.meshes),l){let e=new dl(T,[`bed`,3,E()],p[1]+1.4,{geometry:D(l[1]),material:l[0]});e.near.renderOrder=6,A.push({pair:e,shadow:!1}),n.add(e.near)}w+=(e??d).triangles*u.length;continue}let k=new c(S,r,u.length);T.forEach((e,t)=>k.setMatrixAt(t,e)),S.setAttribute(`tint`,new sa(C,3)),k.receiveShadow=!0,k.computeBoundingSphere(),n.add(k);let j=null;if(s){let e=D(s[Number(i.split(`|`)[2])]);e.setAttribute(`tint`,S.getAttribute(`tint`)),j=new c(e,r,u.length),j.instanceMatrix=k.instanceMatrix,j.boundingSphere=k.boundingSphere.clone(),j.receiveShadow=!0,j.visible=!1,n.add(j)}let M=null;if(l){let e=D(l[1]);e.setAttribute(`bed`,new sa(E(),3)),M=new c(e,l[0],u.length),M.instanceMatrix=k.instanceMatrix,M.boundingSphere=k.boundingSphere.clone(),M.renderOrder=6,n.add(M)}for(let e of[k,j,M])e&&(e.userData.later=!0);O.push({near:k,far:j,under:M,at:k.boundingSphere.center,r:k.boundingSphere.radius,shadow:o}),w+=d.triangles*u.length}},[M,N]=[{tall:[.36,.86],spread:u?.06:.09,shoots:u?0:5,colors:tf,root:[.8,.6]},{tall:[.13,.36],spread:u?.09:.17,shoots:u?0:5,colors:nf,root:u?[.6,.25]:[.86,.55]}],[P,F]=[{cells:[`duneA`,`duneB`,`duneA`],n:3,wide:1,tall:1,apart:.04,sink:.045},{cells:[`lawnA`,`lawnB`],n:4,wide:.4,tall:.36,apart:.12,sink:.012}],te=u?[rm(1,{...M,n:8,bend:[.35,1.35],w:.0045,steps:8,cards:P})]:[1,2,3].map(e=>rm(e,{...M,n:s===`mid`?15:21,bend:[.35,2.1],w:s===`high`?.0036:.0042,steps:s===`mid`?6:14})),I=u?[rm(4,{...N,n:9,bend:[.35,1.1],w:.004,steps:5,cards:F})]:[4,5,6].map(e=>rm(e,{...N,n:16,bend:[.4,1.3],w:.0034,steps:s===`mid`?3:4})),ne=u?[rm(1,{...M,n:0,bend:[0,0],w:0,steps:0,cards:P})]:[1,2,3].map(e=>rm(e,{...M,n:8,bend:[.35,2.1],w:.0085,steps:2})),L=u?[rm(4,{...N,n:0,bend:[0,0],w:0,steps:0,cards:F})]:[4,5,6].map(e=>rm(e,{...N,n:7,bend:[.4,1.3],w:.008,steps:1})),[re,ie,ae]=[[],[],[]],oe=[3,6.5].map(e=>[G.x+Math.sin(ir)*e,G.z+Math.cos(ir)*e]),ce=(e,t)=>Math.hypot(e-K.x,t-K.z)<3.4||Math.hypot(e-G.x,t-G.z)<3.4||ri(oe,e,t).d<.75||t>40&&ri(sr.path,e,t).d<.85?!1:!(t<-42&&ri(or.path,e,t).d<.8),le=(e,t,n)=>{let r=C(e,t);return S(e,t)-Math.min(1,Math.hypot(r.x,r.z)/r.y)*.05*n},ue=(e,t,n)=>{let r=si(t,n,n<-50);if(r.y<1.15||r.rock>.45||r.path>.3)return;let i=o(t*.16,n*.16,5)*.65+o(t*.6,n*.6,8)*.35;if(r.grass*.75+(i-.5)*1.5<.32||!ce(t,n)||n<-50&&ra(t,n)<.98&&r.y<3)return;let a=n>27||n<-46,s=e.range(.75,1.2),c={x:t,z:n,y:S(t,n),size:e.range(.8,1.35),tall:e.range(.75,1.2),tint:[s,s*e.range(.94,1.04),s*e.range(.85,1.05)]},l=R(.8,.4,r.grass);a&&i<.62?ie.push({...c,up:C(t,n).clone(),tint:[c.tint[0]*E(1,1.6,l),c.tint[1]*E(1,1.2,l),c.tint[2]*E(1,1.3,l)]}):re.push({...c,y:le(t,n,c.size)})};for(let e=Math.round(26e3*(u?.42:d));e>0;e--)ue(i,i.range(-34,44),i.range(-96,54.6)),e%1e3==0&&(yield);let de=m(405);for(let e=u?150:0;e>0;e--)ue(de,de.range(7,21),de.range(42.5,51.5));for(let e=u?420:160;e>0;e--){let[e,t]=[de.range(0,6.283),3.4+7.5*de.next()**1.4];ue(de,G.x+Math.cos(e)*t,G.z+Math.sin(e)*t)}let z=m(411),et=u?.42:.38;function*B(e,t,n){for(let[r,i,a,o]of e)for(let e=r;e<i;e+=t){for(let r=a;r<o;r+=t)n(e,r);yield}}yield*B([...ln,un],et,(e,t)=>{let[n,r,i]=[e+z.range(-.28,.28),t+z.range(-.28,.28),z.range(.78,1.12)],[a,s,c,l]=[si(n,r,!0),C(n,r).clone(),o(n*.3,r*.3,51),o(n*.45,r*.45,57)];if(!(t>50?(r>53.2||l>.6)&&s.y>.26:a.grass>.5&&a.rock<.45&&s.y>.4&&l>.16)||s.y>.85||a.path>.35||ra(n,r)<1||!ce(n,r))return;let d=Math.atan2(-s.z,s.x)+z.range(-.4,.4),f=l+z.range(-.09,.09);if(u&&t<50&&f<.38&&ri(or.path,n,r).d>3.6)return;let p=t>50&&r<53.2?.72:1,m=i*p*(u&&t<50?.84:1),h={x:n,z:r,y:S(n,r),size:(u?z.range(.66,1.52):z.range(.85,1.4))*p,tall:z.range(.75,1.1),tint:[m*E(.56,.9,c),m*E(.67,.84,c),m*E(.5,.76,c)*(u?1.2:1)]};if(z.chance(.1))re.push({...h,y:le(n,r,h.size*.62),size:h.size*.62,up:s.lerp(dp,.65).normalize(),tint:[h.tint[0]*.9,h.tint[1]*.8,h.tint[2]*.85]});else{ae.push({...h,turn:d,up:s.lerp(dp,.12).normalize()});let[e,i]=[n+z.range(-.2,.2),r+z.range(-.2,.2)];u&&t<50&&f>.62&&ae.push({...h,x:e,z:i,y:S(e,i),size:h.size*z.range(.6,.95),turn:d+z.range(-.5,.5),up:s.clone()})}});let tt=m(413);for(let e=1;e<or.path.length;e++){let[[t,n],[r,i]]=[or.path[e-1],or.path[e]],[a,s,c]=[r-t,i-n,Math.hypot(r-t,i-n)];for(let e=0;e<c;e+=u?.36:.19)for(let r of[-1,1]){let[i,l,u]=[(e+tt.range(0,.19))/c,tt.chance(.45),tt.range(.78,1.1)],d=r*(l?tt.range(1.08,1.4):tt.range(.81,1.06))/c,[f,p]=[t+a*i-s*d,n+s*i+a*d],[m,h,g]=[si(f,p,!0),C(f,p).clone(),tt.chance(.66)];if(p>-49||m.y<1.6||m.rock>.5||o(f*.7,p*.7,61)<.36||ra(f,p)<1||!ce(f,p))continue;let _={x:f,z:p,y:S(f,p),size:tt.range(.6,1),tall:tt.range(.7,1.05),tint:[u*.76,u*.8,u*.68]};l&&h.y<.84?ae.push({..._,turn:Math.atan2(-h.z,h.x)+tt.range(-.5,.5),up:h.lerp(dp,.2).normalize()}):g?ie.push({..._,size:_.size*1.5,up:h.lerp(dp,.5).normalize()}):re.push({..._,size:_.size*.68,up:h.lerp(dp,.7).normalize()})}}yield;let nt=m(407);for(let e=u?120:300;e>0;e--){let[e,t,n]=[nt.range(-38,3),54.3+nt.range(0,1.1),nt.range(.75,1.15)];(nt.chance(.6)?ie:re).push({x:e,z:t,y:S(e,t),size:nt.range(.8,1.35),tall:nt.range(.8,1.2),tint:[n,n*nt.range(.95,1.05),n*nt.range(.85,1.05)]})}for(let e=0;e<Math.round(420*d);e++){let e=i.range(-42,26),t=sn(e)+i.range(13.5,23);if(!(o(t*.13,e*.13,21)<.5))for(let n=0;n<9;n++){let[n,r]=[t+i.range(-.5,.5)*(1+i.next()),e+i.range(-.5,.5)*(1+i.next())];if(!ce(n,r)||n>ia(r)-.3||li(n,r)<1.2)continue;let a=i.range(.8,1.2);re.push({x:n,z:r,y:le(n,r,1),size:i.range(.75,1.3),tall:i.range(.8,1.2),tint:[a,a*i.range(.95,1.03),a*i.range(.85,1.05)]})}}yield;let rt=lf(),it=ip(1024);yield;let at=(t,n)=>Y(e,u?{maps:{d:it,n:rt},by:`uv`,leaf:!0,rough:n,sway:t,tinted:!0}:{both:!0,thin:!0,rough:n,sway:t,tinted:!0}),ot=at(.26,.72);j(te,ot,re,{cast:!u,thin:ne,reach:{high:9,mid:7,low:4.5}[s],limit:u?60:1/0}),yield;let st=u?[im(31,{n:11,w:.0036,steps:7,cards:9})]:[31,32,33].map(e=>im(e,{n:s===`mid`?20:30,w:.0042,steps:s===`mid`?6:16})),ct=u?[im(31,{n:0,w:0,steps:0,cards:4})]:[31,32,33].map(e=>im(e,{n:12,w:.0085,steps:s===`mid`?3:4}));j(st,ot,ae,{cast:!u,thin:ct,reach:{high:9,mid:7,low:3.4}[s],limit:u?34:1/0}),yield,j(I,at(.5,.75),ie,{cast:!1,thin:L,reach:u?3.6:0,limit:u?45:1/0}),yield;{let[n,r,i]=[[],[],m(408)],[a,c]=[u?.28:.26,dn[s]];yield*B(ln,a,(e,a)=>{let[s,c]=[e+i.range(-.15,.15),a+i.range(-.15,.15)],[l,u,d]=[si(s,c,!0),i.range(.78,1.12),R(.5,.72,o(s*.35,c*.35,31))];if(l.y<1.15||l.grass<.7||l.rock>.35||l.path>.2||ra(s,c)<1||!ce(s,c)||t.cover(s,c,1)<.75||t.cover(s,c,2)>.16)return;let f=C(s,c).clone();if(f.y<.8)return;let p=t.height(s,c),m=Math.max(Math.abs(t.height(s-.22,c)+t.height(s+.22,c)-2*p),Math.abs(t.height(s,c-.22)+t.height(s,c+.22)-2*p))/2>.018,h=.7+.75*o(s*.8,c*.8,47),g={x:s,z:c,size:i.range(.8,1.25),tall:i.range(.75,1.2)*h,up:f,tint:[u*E(.92,1.45,d),u*E(1,1.1,d),u*E(.95,1.1,d)]},_=Math.max(R(.97,.75,l.grass),R(0,.15,l.path));!m&&_<.05?n.push(g):i.chance(.92-.6*_)&&r.push({...g,tint:[g.tint[0]*1.25,g.tint[1]*1.12,g.tint[2]*1.1]})});let l=Y(e,{maps:{d:it,n:rt},by:`uv`,leaf:!0,rough:.8,sway:.7,within:c,tinted:!0});for(let[e,t]of[[om(),n],[am(),r]])j([e],l,t,{cast:!1,reach:c+1.4,cell:[1/0,1/0]})}yield;let[lt,V]=u?[[cm(11,7,!0)],[cm(11,7,!1)]]:[[],[]];if(!u)for(let[e,t]of[[11,7],[12,5],[13,8]])lt.push(dm(e,t,s===`mid`?200:640)),V.push(dm(e,t,0)),yield;let ut=[],dt=(e,t,n,a=!1)=>{let o=i.range(.84,1.1);ut.push({x:e,z:t,y:S(e,t),size:n,tint:[o*i.range(.96,1.05),o,o*i.range(.93,1.04)]}),a&&r.push({x:e,z:t,r:.3})};for(let[e,t,n]of[[14.45,46.5,1.12],[15.1,47.5,1.05],[15.3,45.7,.95],[16.6,46.9,1.1],[17.6,48.4,1.1],[18.4,46.2,.95],[10.9,46.1,.82],[9.9,47,1],[9.2,48.9,1.05],[7.6,47.4,.9]])dt(e,t,n,!0);for(let e=0;e<Math.round(230*(u?.18:d));e++){let[e,t]=[i.range(-40,62),i.range(63.4,86)];dt(e,t,i.range(.8,1.35))}for(let e=0;e<Math.round(150*d);e++){let[e,t]=[i.range(-60,-29),i.range(53.6,70)];t>54.4&&t<63&&e>-36||si(e,t,!0).rock<.4&&dt(e,t,i.range(.8,1.3))}for(let e=0;e<Math.round(90*d)+14;e++){let e=i.range(-46,50);dt(ia(e)+i.range(1.2,9),e,i.range(.7,1.15))}for(let[e,t,n]of[[18.6,-53,.9],[18.9,-58.4,1],[15.8,-66.4,.9],[9.8,-74.6,.95],[2.4,-79,.9],[20.2,-49.2,.85],[-3.6,-86.4,.8],[-20.5,-90.4,.9]])dt(e,t,n,!0);let U=m(406),en=(e,t,n,r)=>ut.push({x:e,z:t,y:S(e,t),size:n,tint:[r*U.range(.9,1.1),r*U.range(.95,1.12),r*U.range(.85,1.05)]});for(let e=46;e>-50;e-=u?2.6:1.7)en(ia(e)+U.range(15,22),e+U.range(-1,1),U.range(1.05,1.6),.72),en(ia(e)+U.range(23,32),e+U.range(-1,1),U.range(1.2,1.9),.62);let tn=n.children.length,rn=at(.075,.62),W=e=>u&&e.z>62;if(j(lt,rn,ut.filter(e=>!W(e)),{thin:V,reach:{high:8,mid:8,low:6}[s]}),j(V,rn,ut.filter(W),{cast:!1}),u)for(let e of n.children.slice(tn))e.receiveShadow=!1;yield;let an=function(e){let t=cf(e);return function(e,t){let n=m(78);for(let r of[0,1])e.save(),e.beginPath(),e.rect(0,r*t/2,t,t/2),e.clip(),rp(e,n,[0,r*t/2,t,(r+1)*t/2]),e.restore()}(t,e),sf(t,e,()=>[70,84,40])}(u?512:1024),on=[],cn=m(410);for(let[e,t]of[[17,4.6],[27,5.4],[40,6.5]])for(let n=56;n>-62;n-=t){let[t,r]=[ia(n)+e+cn.range(-2.4,2.4),cn.range(.72,1.1)];on.push({x:t,z:n,y:S(t,n),size:cn.range(2.3,3.4)*(1+e*.008),tall:cn.range(.72,1.15),turn:cn.range(-.35,.35),tint:[r,r*cn.range(.95,1.08),r*cn.range(.85,1.1)]})}j([function(){let[e,t]=[new H,m(9)];for(let n=0;n<3;n++)ap(e,n%2?`shrubB`:`shrubA`,{x:t.range(-.15,.15),y:-.06,z:t.range(-.15,.15),a:Math.PI/2+[0,.95,-.95][n],wide:[2,1.7,1.7][n],tall:[1,.86,.92][n],flip:n>1,dim:.55,open:[.45,.95]});return e}()],Y(e,{maps:{d:an,n:rt},by:`uv`,leaf:!0,rough:.85,sway:.002,tinted:!0,shy:.16}),on,{cast:!1}),yield;let er=u?function(e){let t=cf(e);return function(e,t){let n=m(65);e.lineCap=`round`;for(let[t,r]of lp.entries()){let[i,a]=[t%2*512,(t>>1)*512],[o,s]=[r-n.range(.02,.1),r-n.range(.1,.24)],c=e=>[.01+.9*e,(1-e)**2*r+2*e*(1-e)*o+e*e*s],u=(e,t)=>{let[n,r]=[e(Math.max(0,t-.04)),e(Math.min(1,t+.04))];return Math.atan2(r[1]-n[1],r[0]-n[0])},d=[{at:c,thick:1}],f=[],p=(e,t,r,i)=>{let[a,o]=e(t);f.push({x:a,y:o,a:u(e,t)+n.range(-.45,.45),long:r,lit:l((i>0?.62:.34)+n.range(-.34,.38))})};for(let e=0;e<15;e++){let t=E(.07,.95,(e+n.range(.1,.9))/15),[r,i]=c(t),a=e%2?1:-1,o=u(c,t)-a*n.range(.35,1.05),s=E(.42,.13,t)*(n.chance(.25)?n.range(.3,.5):n.range(.6,1.15)),l=a>0?n.range(-.15,.2):n.range(.05,.4),f=e=>[r+Math.cos(o)*s*e,i+Math.sin(o)*s*e+l*s*e*e];d.push({at:f,thick:.6});for(let e=.3;e<=1.01;e+=.056/s)p(f,Math.min(1,e),n.range(.055,.11),a);for(let e=Math.round(s*n.range(13,20));e>0;e--){let t=n.range(.22,.92),[r,i]=f(t),o=u(f,t)+(e%2?1:-1)*n.range(.3,.95),s=n.range(.05,.13),c=e=>[r+Math.cos(o)*s*e,i+Math.sin(o)*s*e+.25*s*e*e];d.push({at:c,thick:.36});for(let e of[.45,1])p(c,e,n.range(.05,.1),a)}}for(let e=.25;e<=1;e+=.04)p(c,Math.min(1,e),n.range(.055,.105),n.chance(.6)?1:-1);f.sort((e,t)=>e.lit-t.lit+n.range(-.25,.25)),e.save(),e.beginPath(),e.rect(i,a,512,512),e.clip(),e.strokeStyle=`#4a4036`;for(let t of d)for(let n=0;n<7;n++){e.lineWidth=E(.0085,.0028,n/6)*512*t.thick,e.beginPath();let[r,o]=[t.at(n/7),t.at((n+1)/7)];e.moveTo(i+r[0]*512,a+r[1]*512),e.lineTo(i+o[0]*512,a+o[1]*512),e.stroke()}for(let t of f){let[r,o]=n.chance(.04)?[[66,60,42],[58,52,38]]:[[24,33,24],[98,106,74]];for(let s=Math.round(4+t.long*45);s>0;s--){let s=n.range(-.18,.18),[c,u]=[t.x+Math.cos(t.a)*t.long*s,t.y+Math.sin(t.a)*t.long*s],d=t.a+n.range(-.75,.75),f=t.long*n.range(.45,.95),p=f*n.range(.45,1.25),[m,h]=[Math.cos(d)*f*.72,Math.sin(d)*f*.72],g=l(t.lit+n.range(-.14,.18));e.strokeStyle=`rgb(${r.map((e,t)=>Math.round(e+o[t]*g)).join()})`,e.lineWidth=1.3312*n.range(.8,1.25),e.beginPath(),e.moveTo(i+c*512,a+u*512),e.bezierCurveTo(i+(c+m*.45)*512,a+(u+h*.45)*512,i+(c+m*.9)*512,a+(u+h*.85+p*.3)*512,i+(c+m)*512,a+(u+h+p)*512),e.stroke()}}e.restore()}}(t,e),sf(t,e,void 0,.08)}(1024):function(e){let t=cf(e);return function(e,t){let n=m(63),r=[[[.02,cp[0]],[.42,.1],[.86,.2],8],[[.02,cp[1]],[.4,.26],[.84,.12],8],[[.02,cp[2]],[.44,.08],[.85,.32],7],[[.02,cp[3]],[.44,.08],[.86,.42],7]];e.lineCap=`round`;for(let[t,[i,a,o,s]]of r.entries()){let[r,c]=[t%2*512,(t>>1)*512],u=e=>[(1-e)**2*i[0]+2*e*(1-e)*a[0]+e*e*o[0],(1-e)**2*i[1]+2*e*(1-e)*a[1]+e*e*o[1]],d=(e,t)=>{let[n,r]=[e(Math.max(0,t-.03)),e(Math.min(1,t+.03))];return Math.atan2(r[1]-n[1],r[0]-n[0])},f=[{at:u,long:.85,thick:1,from:.12}];for(let e=0;e<s;e++){let t=E(.14,.86,(e+n.range(.1,.9))/s),[r,i]=u(t),a=d(u,t)+(e%2?n.range(.3,.75):-n.range(.25,.6)),o=n.range(.22,.42)*E(1.1,.6,t),c=n.range(.15,.5);f.push({at:e=>[r+Math.cos(a)*o*e,i+Math.sin(a)*o*e+c*o*e*e],long:o,thick:.55,from:.05})}let p=[];for(let e of f){let t=n.next();for(let r=Math.round(e.long*270);r>0;r--){let r=E(e.from,1,n.next()**.8),[i,a]=e.at(r),o=n.range(0,6.283),[s,c]=[Math.cos(o),Math.sin(o)],u=d(e.at,r)-s*n.range(.35,.85),f=n.range(.08,.2)*E(1.2,.7,r)*(s<0?1.2:.72),m=f*n.range(.4,1.15)*E(1,.55,r),[h,g]=[Math.cos(u)*f,Math.sin(u)*f];p.push({order:c+n.range(-.4,.4),dead:n.chance(.05),w:n.range(.75,1.2),tone:l(.34+t*.22+c*.16+s*.2+n.range(-.16,.22)),p:[i,a,i+h*.4,a+g*.4,i+h*.8,a+g*.8+m*.4,i+h,a+g+m]})}}p.sort((e,t)=>e.order-t.order),e.save(),e.beginPath(),e.rect(r,c,512,512),e.clip();let m=()=>{e.strokeStyle=`#51463a`;for(let t of f){e.lineWidth=3.84*t.thick,e.beginPath();for(let n=0;n<=8;n++){let[i,a]=t.at(n/8*.94);e[n?`lineTo`:`moveTo`](r+i*512,c+a*512)}e.stroke()}};m();for(let[t,n]of p.entries()){t===Math.round(p.length*.72)&&m();let i=n.p.map((e,t)=>(t%2?c:r)+e*512),[a,o]=n.dead?[[104,88,62],[48,42,34]]:[[34,42,33],[104,106,84]];e.strokeStyle=`rgb(${a.map((e,t)=>Math.round(e+o[t]*n.tone)).join()})`,e.lineWidth=1.6384*n.w,e.beginPath(),e.moveTo(i[0],i[1]),e.bezierCurveTo(i[2],i[3],i[4],i[5],i[6],i[7]),e.stroke()}e.restore()}}(t,e),sf(t,e,void 0,.12)}(1024);yield;let[tr,nr]=[Y(e,{maps:e.maps.rock,by:`tri`,scale:.7,bump:2.4,rough:.95,tinted:!0,key:`bark`,extra:`{
    float split = texture2D(tMix, vec2(vAt.x*1.6, W.y*.16)).b, flake = texture2D(tMix, vec2(vAt.x*3., W.y*.9)).a;
    albedo = vTone.rgb*mix(.42, 1.3, smoothstep(.25, .75, split*.7 + flake*.35))*clamp(dot(albedo/max(vTone.rgb, vec3(.02)), vec3(7.6)), .5, 1.6);
    albedo = mix(albedo, vec3(.20, .205, .18), smoothstep(.62, .8, flake)*.35); }`}),Y(e,{maps:{d:er,n:rt},by:`uv`,leaf:!0,rough:.8,sway:.0024,tinted:!0})],rr=u?[function(e){let t=m(e),[n,r]=[new H,new H],i=t.range(.6,1.4),a=t=>sp(i*t*t+.16*Math.sin(t*5+e),8.6*t,.2*Math.sin(t*4+42));n.tube([0,.22,.45,.7,1].map(a),e=>E(.15,.012,e**.72)+.05*Math.max(0,1-e*14),5,`#675a4d`,!1);let o=(e,n,a,o,s,c)=>{let u=Math.floor(t.next()*4),[d,f,p,m]=[Math.cos(n),Math.sin(n),Math.cos(a),Math.sin(a)],h=t.chance(.5),g=sp((e.x-i*(e.y/8.6)**2)*.3+d*.3,.85,e.z*.3+f*.3).normalize(),_=[[0,0],[1,0],[1,1],[0,1]].map(([t,n])=>{let[i,a]=[(t-.01)*o,(lp[u]-n)*o],[h,_,v]=[i*p-a*m*.6,i*m+a*Math.cos(s)*E(1,p,.6),a*Math.sin(s)],y=r.vertex(e.x+d*h-f*v,e.y+_,e.z+f*h+d*v,g.x,g.y,g.z,(u%2+E(.004,.996,t))/2,((u>>1)+E(.004,.996,n))/2),b=c*E(.6,1.1,t)*E(1.06,.86,n);return r.tone(y,b,b,b*.96,l(E(.4,.95,t)*c)),y});h?(r.tri(_[0],_[1],_[3]),r.tri(_[1],_[2],_[3])):(r.tri(_[0],_[3],_[1]),r.tri(_[1],_[3],_[2]))};for(let e=0;e<26;e++){let r=E(.2,.95,(e/25)**.92),i=a(r),s=e*2.4+t.range(-.5,.5),c=E(2.9,.42,r**1.05)*(t.chance(.22)?t.range(.45,.7):t.range(.78,1.28))*(1+.2*Math.cos(s)),l=t.range(.35,.8)+r*.25,u=e=>i.clone().add(sp(Math.cos(s)*Math.cos(l)*c*e,Math.sin(l)*c*e,Math.sin(s)*Math.cos(l)*c*e));(e%3||r<.6)&&n.tube([i,u(.9)],e=>E(.03,.007,e)*(1.25-r*.6),3,`#5f5347`,!1);let d=E(.8,1.06,r)*t.range(.86,1.1),f=Math.max(E(1.5,.85,r),c*.98);o(u(.16),s-t.range(.15,.5),l*t.range(.6,1),f,t.range(.1,.8),d),o(u(.2),s+t.range(.15,.55),l*t.range(.5,.95),f*t.range(.8,1),-t.range(.1,.8),d*.92),o(u(t.range(.3,.55)),s+t.range(-1,1),l*t.range(.4,1),f*.8,t.range(-.6,.6),d*.96),c>1.3&&o(u(.05),s+t.range(1.2,2.4),t.range(.3,.8),Math.max(1.4,f*.72),t.range(-.5,.5),d*.72)}for(let e=0;e<5;e++)o(a(.93-.04*e),e*1.6,1.36-.1*e,.95+.06*e,.2,1.05);return[n,r]}(21)]:[21,22,23].map(e=>function(e){let t=m(e),[n,r]=[new H,new H],i=t.range(.7,1.7),a=Array.from({length:9},(t,n)=>{let r=n/8;return sp(i*r*r+.16*Math.sin(r*5+e),8.4*r,.2*Math.sin(r*4+e*2))});n.tube([a[0],a[0].clone().lerp(a[1],.3),...a.slice(1)],e=>E(.155,.014,e**.72)+.05*Math.max(0,1-e*14),11,`#675a4d`,!1);let o=(e,n,a,o,s)=>{let c=Math.floor(t.next()*4),[l,u,d,f]=[Math.cos(n),Math.sin(n),Math.cos(a),Math.sin(a)],p=t.range(-.5,.5),m=t.range(.9,1.15),h=sp((e.x-i*(e.y/8.4)**2)*.34+l*.24,.8,e.z*.34+u*.24).normalize(),g=[[0,0],[1,0],[1,1],[0,1]].map(([t,n])=>{let[i,a]=[(t-.02)*o*m,(cp[c]-n)*o],[g,_,v]=[i*d-a*f*.4,i*f+a*Math.cos(p),a*Math.sin(p)],y=r.vertex(e.x+l*g-u*v,e.y+_,e.z+u*g+l*v,h.x,h.y,h.z,(c%2+E(.006,.994,t))/2,((c>>1)+E(.006,.994,n))/2),b=s*E(1.1,.74,n);return r.tone(y,b,b*1.01,b*.95,.4+.5*(s-.5)),y});r.tri(g[0],g[3],g[1]),r.tri(g[1],g[3],g[2])},s=e=>a[Math.min(8,Math.floor(e*8))].clone().lerp(a[Math.min(8,Math.floor(e*8)+1)],e*8%1);for(let e=0;e<32;e++){let r=E(.26,.97,(e/31)**.88),i=s(r),a=e*2.4+t.range(-.6,.6),c=E(2.7,.55,r**1.2)*(t.chance(.2)?t.range(.35,.55):t.range(.7,1.3))*(1+.3*Math.cos(a)),l=t.range(.35,.95),u=i.clone().add(sp(Math.cos(a)*c,c*l,Math.sin(a)*c)),d=i.clone().lerp(u,.5).add(sp(0,-c*.1,0)),f=e=>i.clone().multiplyScalar((1-e)**2).addScaledVector(d,2*e*(1-e)).addScaledVector(u,e*e);n.tube([0,.33,.66,1].map(f),e=>E(.032,.007,e)*(1.25-r*.6),5,`#5f5347`,!1);let p=Math.max(2,Math.round(c*3.5));for(let e=0;e<=p;e++){let i=e===p?1:E(.26,.94,(e+t.next()*.7)/p),s=f(i),c=E(.6,1,i)*E(.84,1.06,r)*t.range(.82,1.14);if(e===p){o(s.lerp(f(.94),.5),a+t.range(-.3,.3),Math.atan(l)*t.range(.7,1),.84*t.range(.8,1.15),c);continue}let u=a+(e%2?1:-1)*t.range(.5,1.25),d=t.range(.25,.62)*E(1.15,.6,i),m=s.clone().add(sp(Math.cos(u)*d,d*t.range(.15,.6),Math.sin(u)*d));n.tube([s,m],e=>E(.009,.004,e),3,`#5f5347`,!1),o(s.clone().lerp(m,.75),u+t.range(-.25,.25),t.range(.1,.6),.84*t.range(.8,1.2),c),t.chance(.62)&&o(s.clone().lerp(m,.2),u+t.range(-.9,.9),t.range(-.2,.45),.84*t.range(.75,1.05),c*.88)}}for(let e=0;e<5;e++)o(a[8].clone().add(sp(0,-.2*e,0)),e*1.7,t.range(.7,1.1),.84*.95,1.05);return[n,r]}(e)),ar=[[],[],[]],q=(e,t,n)=>{let r=i.range(.85,1.12);ar[u?0:Math.floor(i.next()*3)].push({x:e,z:t,y:S(e,t)-.1,size:n,tall:i.range(.88,1.2),turn:i.range(-1,1)*(u?1.5:.8),tint:[r,r,r*i.range(.85,1)]})};for(let e=44;e>-52;e-=u?4:2.7)q(ia(e)+i.range(4,6.6),e+i.range(-.8,.8),i.range(.72,1.05)),(!u||i.chance(.5))&&q(ia(e)+i.range(8,13),e+i.range(-1,1),i.range(.9,1.25)),u||q(ia(e)+i.range(14,22),e+i.range(-1,1),i.range(1,1.4));for(let e=-34;e<60;e+=u?7:4.4)q(e+i.range(-1.6,1.6),i.range(72,86),i.range(.8,1.15));for(let[e,t]of ar.entries()){if(!t.length)continue;let n=u?{thin:[rr[e][0]],reach:20}:{};j([rr[e][0]],tr,t,n),j([rr[e][1]],nr,t,u?{...n,thin:[rr[e][1]]}:{}),yield}let[J,cr]=[[],[]],lr=new Map,[ur,dr,ei]=[new se,new se,new f],ti=(e,t,n,r,a,o)=>{let s=C(e,n).clone().add(up(i.range(-.22,.22),.3,i.range(-.22,.22))).normalize();ur.setFromUnitVectors(dp,s).multiply(dr.setFromAxisAngle(dp,r));let c=i.range(.55,1.45);ei.set(eh.x,eh.y*c,eh.z).multiplyScalar(a).applyQuaternion(ur),J.push({x:e-ei.x,y:t-ei.y+.015,z:n-ei.z,size:a,tall:c,turn:r,up:s,tint:[.062*o*i.range(.85,1.35),.112*o,.025*o]})},ni=(e,n,r,a,o=!1)=>{let[s,c,l]=[e,n,a],d=[],f=u?.11:.072,p=i.chance(.5)?1:-1;for(let e=0;e<r&&(l+=i.range(-.13,.13),l=E(l,a,.08),s+=Math.cos(l)*f,c+=Math.sin(l)*f,!(s-sn(c)<7.5||ri(sr.path,s,c).d<.7||li(s,c)<.95||Math.hypot(s-K.x,c-K.z)<2.6));e+=f){let n=t.height(s,c);d.push(up(s,n+.003,c));let a=R(r,r-.5,e);if(p=-p,i.chance(.94)&&ti(s,n+.004,c,Math.PI/2-(l+p*i.range(.55,1.35)),i.range(.058,.088)*E(.5,1,a),i.range(.72,1.16)*E(1.3,1,a)),i.chance(.022)){let[e,t]=[i.range(.042,.056),up(i.range(-.5,.2),1,i.range(-.4,.4)).normalize()];ei.copy(t).multiplyScalar(ih*e),cr.push({x:s+ei.x,y:n+ei.y+.015,z:c+ei.z,size:e,up:t,tint:[1,1,1]})}!o&&i.chance(u?.05:.09)&&ni(s,c,i.range(.25,.9),l+p*i.range(.6,1.2),!0)}let m=u?0:Math.floor(n/12);lr.has(m)||lr.set(m,new H),d.length>2&&lr.get(m).tube(d.filter((e,t)=>t%2==0||t===d.length-1),e=>E(.0046,.002,e**2),3,i.chance(.6)?`#7a4a38`:`#6e7a3a`,!1)},ii=u?14:24;for(let e=0;e<ii;e++){let t=E(-40,31,(e+i.range(.1,.9))/ii),n=sn(t)+i.range(12.6,17.4),r=i.range(1.3,2.9);for(let e=0;e<Math.round(r/2*(u?12:s===`mid`?15:21));e++){let[e,a]=[i.range(0,6.28),r*i.next()**.8*.8];ni(n+Math.cos(e)*a,t+Math.sin(e)*a*1.3,i.range(.9,3.6),Math.PI+i.range(-1.5,1.5))}yield}let ai=new dc({uniforms:{...e.uniforms},side:2,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`attribute vec3 bed; uniform vec3 uSunDir; varying vec3 W; varying float vIn;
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
        float near = 1. - smoothstep(${p.map(e=>e.toFixed(1)).join()}, distance(W, cameraPosition));
        gl_FragColor = vec4(1. - sun/max(uDay, sun + .0001)*.92*near*smoothstep(0., .27, vIn)*sunlitAt(W, vec3(0., 1., 0.)), 1.);
      }`});j([function(){let e=new H,t=(t,n,r)=>{let i=-Math.sign(t)*(.74-.68*Math.abs(t)),a=Math.hypot(i,1,.2*n),o=e.vertex(t,th(t,n),n,i/a,1/a,.2*n/a,t,n);return e.tone(o,...r,1),o},n=[.02,.26,.5,.76].map(e=>t(0,e,[1.24,1.16,1.2]));for(let r of[1,-1]){let i=nh.map(([e,n])=>t(e*r,n,[.95,.98,.9])),a=(t,n,i)=>r>0?e.tri(t,n,i):e.tri(t,i,n),[o,s]=[0,0];for(;o<n.length-1||s<i.length-1;)s===i.length-1||o<n.length-1&&(o+1)/n.length<(s+1)/i.length?a(n[o],n[++o],i[s]):a(n[o],i[s+1],i[s++])}let r=[up(0,0,.06),up(0,-.12,-.2),eh];for(let t of[up(.026,0,0),up(0,.026*.7,-.026*.7)]){let n=r.map(n=>[n.clone().add(t),n.clone().sub(t)].map(t=>{let n=e.vertex(t.x,t.y,t.z,0,.8,.6,9,9);return e.tone(n,1.9,1.02,1.3,.75),n}));for(let t=0;t<r.length-1;t++)e.tri(n[t][0],n[t][1],n[t+1][0]),e.tri(n[t][1],n[t+1][1],n[t+1][0])}return e}()],Y(e,{both:!0,thin:!0,rough:.48,tinted:!0,coat:`vein`}),J,{cast:!1,thin:[function(){let e=new H,[t,n]=[e.vertex(0,0,0,0,1,0,9,9),e.vertex(0,0,.74,0,1,0,9,9)];for(let r of[t,n])e.tone(r,1.05,1.03,1.02,1);for(let r of[-1,1]){let[i,a,o]=[[.38,.1],[.52,.55],[.26,1]].map(([t,n])=>e.vertex(t*r,th(t,n),n,-.5*r,.86,0,9,9));for(let t of[i,a,o])e.tone(t,.97,.99,.93,1);for(let[s,c,l]of[[t,a,i],[t,n,a],[n,o,a]])r>0?e.tri(s,c,l):e.tri(s,l,c)}return e}()],reach:{high:6,mid:5,low:4}[s],shade:[ai,rh(`leaf`,!u)],limit:u?60:1/0,sparse:u?{from:13,wide:1.75,tall:1.75}:void 0}),yield,j([function(e){let t=new H,n=[[.05,-.2,.1,.17,.04],[.08,0,.15,.12,.09],[.085,.02,.2,.03,.24],[.13,.34,.24,.035,.27],[.31,.54,.42,.11,.43],[.52,.6,.5,.17,.5],[.63,.56,.58,.25,.58]],r=e?n.filter((e,t)=>t>1&&t!==5):n,i=e?20:30,a=r.map(([e,n,r,a,o])=>Array.from({length:i+1},(s,c)=>{let l=c/i*6.2832,u=R(.1,.6,e),d=1+.05*u*Math.cos(l*5),f=t.vertex(Math.cos(l)*e*d,n+.035*u*Math.cos(l*10+1),Math.sin(l)*e*d,-Math.cos(l)*.4,.88,-Math.sin(l)*.4),p=E(1,E(.5,1,R(.1,.55,Math.abs(Math.sin(l*2.5)))),u);return t.tone(f,r*p,a*p*p,o*p,n<.3?.55:1),f}));for(let e=0;e<r.length-1;e++)for(let n=0;n<i;n++)t.tri(a[e][n],a[e][n+1],a[e+1][n]),t.tri(a[e][n+1],a[e+1][n+1],a[e+1][n]);return t.tube([up(0,-.15,0),up(.07,-.8,.03),up(0,-1.5,0)],.035,3,`#5f7a35`,!1),t}(u)],Y(e,{both:!0,thin:!0,rough:.7,tinted:!0}),cr,{cast:!1,shade:[ai,rh(`bloom`,!u)],...u?{thin:[function(){let e=new H,t=e.vertex(0,.5,0,0,1,0);e.tone(t,.24,.035,.27,1);let n=Array.from({length:8},(t,n)=>{let r=e.vertex(Math.cos(n*.7854)*.6,.56,Math.sin(n*.7854)*.6,0,1,0);return e.tone(r,.5,.16,.5,1),r});return n.forEach((r,i)=>e.tri(t,n[(i+1)%8],r)),e}()],reach:5,limit:60}:{}});let oi=Y(e,{rough:.8}),ci=[...lr.values()].filter(e=>e.triangles).map(e=>{let t=u?nn(e.mesh(oi,!1),6,12,14):e.mesh(oi,!1);return t.geometry.computeBoundingSphere(),t.userData.later=!0,n.add(t),w+=e.triangles,{mesh:t,ball:t.geometry.boundingSphere}});return{group:n,solids:r,near:(e,t)=>{let n=!t;for(let{pair:r,shadow:i}of A)r.update(e,t),r.far&&(r.far.castShadow=n&&i);for(let{mesh:t,ball:n}of ci)t.visible=Math.hypot(e.x-n.center.x,e.z-n.center.z)-n.radius<14;for(let t of O){let r=Math.hypot(e.x-t.at.x,e.z-t.at.z)-t.r,i=r<(u?2:4);t.under&&(t.under.visible=r<10),t.far&&(t.near.visible=i,t.far.visible=!i,t.far.castShadow=n&&t.shadow),t.near.castShadow=t.shadow&&(n||r<4)}},triangles:w,flowers:cr.map(e=>up(e.x,e.y??0,e.z)),dispose:()=>[er,rt,it,an].forEach(e=>e?.dispose())}}var oh=new Map;function sh(e,t,n,r=0){let i=m(e);oh.has(n)||oh.set(n,function(e){let t=(1+Math.sqrt(5))/2,n=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],r=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]],[i,a]=[[],[]],o=new Map,s=e=>{let t=Math.hypot(e[0],e[1],e[2]),n=e.map(e=>e/t),r=n.map(e=>Math.round(e*5e3)).join();return o.has(r)||(o.set(r,i.length),i.push(n)),o.get(r)};for(let[t,i,o]of r){let r=(r,a)=>s([0,1,2].map(s=>n[t][s]+((n[i][s]-n[t][s])*r+(n[o][s]-n[t][s])*a)/e));for(let t=0;t<e;t++)for(let n=0;n<e-t;n++)a.push(r(t,n),r(t+1,n),r(t,n+1)),n<e-t-1&&a.push(r(t+1,n),r(t+1,n+1),r(t,n+1))}return{dirs:i,index:a}}(n));let{dirs:a,index:s}=oh.get(n),c=[[i.range(-.2,.2),1,i.range(-.2,.2),1]],l=5+Math.floor(i.next()*3),u=i.range(0,6.2832);for(let e=0;e<l;e++){let t=u+(e+i.range(-.3,.3))/l*6.2832;c.push([Math.cos(t),i.chance(.3)?i.range(.35,.8):i.range(-.12,.22),Math.sin(t),i.range(.74,1)])}for(let e of c){let t=Math.hypot(e[0],e[1],e[2]);e[0]/=t,e[1]/=t,e[2]/=t}let d=i.range(7,12),f=i.range(.62,.95),p=new Float32Array(a.length*3);a.forEach(([n,i,a],s)=>{let l=0;for(let[e,t,r,o]of c)l+=Math.max(0,(n*e+Math.max(i,-.1)*t+a*r)/o)**d;let u=Math.min(1.5,l**(-1/d))*(i<0?E(1,.86,-i):1),[m,h,g]=[n*u,i*u,a*u],[_,v]=[o(m*1.5+e,h*1.5,g*1.5)-.5,o(m*4.3,h*4.3+e,g*4.3)-.5],y=1+_*.34+v*.1,b=(i>0?h*t:h*t*.55)*(1+_*.3);if(r){let t=(b+.14*m+.05*g)/r+_*1.1+40,[n,a]=[Math.floor(t),t-Math.floor(t)],s=t=>o(t*7.7+e,3.3,9.1)-.5;y+=.42*E(s(n),s(n+1),R(.7,1,a))*(1-.7*Math.max(0,i))+(o(m*9.1,b*9.1+e,g*9.1)-.5)*.07}p[s*3]=m*y,p[s*3+1]=b,p[s*3+2]=g*y*f});let h=-t*.55*.55,g=[];for(let e=0;e<s.length;e+=3)[0,1,2].some(t=>p[s[e+t]*3+1]>h)&&g.push(s[e],s[e+1],s[e+2]);let _=[...new Set(g)],v=new Map(_.map((e,t)=>[e,t]));return{floor:h,position:Float32Array.from(_.flatMap(e=>[p[e*3],p[e*3+1],p[e*3+2]])),index:g.map(e=>v.get(e))}}function ch(e,t){let n=new Float32Array(e.length);for(let r=0;r<t.length;r+=3){let[i,a,o]=[t[r]*3,t[r+1]*3,t[r+2]*3],[s,c,l]=[e[a]-e[i],e[a+1]-e[i+1],e[a+2]-e[i+2]],[u,d,f]=[e[o]-e[i],e[o+1]-e[i+1],e[o+2]-e[i+2]],p=[c*f-l*d,l*u-s*f,s*d-c*u];for(let e of[i,a,o])for(let t=0;t<3;t++)n[e+t]+=p[t]}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2])||1;for(let r=0;r<3;r++)n[e+r]/=t}return n}var lh=-1;function*uh(e,t,n){let[r,i]=[[],[]];for(let[a,o]of e.entries()){let s=sh(a*5.17+11,o.tall/o.r,Math.max(2,Math.round(o.r*1.08/t)),o.layer/o.r),[c,l,u]=[Math.cos(o.turn),Math.sin(o.turn),n.position.length/3],d=e.filter(e=>e!==o&&e.stack===o.stack&&Math.hypot(e.x-o.x,e.z-o.z)<(e.r+o.r)*1.5),f=0;for(let e=1;e<s.position.length;e+=3)f=Math.max(f,s.position[e]);let p=[];for(let e=0;e<s.position.length;e+=3){let[t,r]=[s.position[e]*o.r,s.position[e+2]*o.r],[i,a,u]=[o.x+t*c+r*l,o.base+s.position[e+1]*o.r,o.z+r*c-t*l];p.push(i,a,u);let m=1;for(let e of d)m*=E(1,R(.72,1.42,Math.hypot((i-e.x)/e.r,(u-e.z)/e.r,Math.max(0,a-e.base)/e.tall)),.8);let h=o.tint*E(.5,1,m);n.tone.push(h,h,h,E(.3,1,m));let g=Math.hypot(i-o.x,u-o.z),_=.75*(f-s.position[e+1])*o.r*R(0,.45*o.r,g)/Math.max(g,.001);n.uv.push((i-o.x)*_,(u-o.z)*_)}for(let e of p)n.position.push(e);for(let e of ch(p,s.index))n.normal.push(Math.round(e*127));for(let e=0;e<s.index.length;e+=3){let t=[s.index[e],s.index[e+1],s.index[e+2]];if(!t.every(e=>p[e*3+1]<lh)){for(let e of t)r.push(u+e);i.push(o.stack)}}yield}return{index:r,stack:i}}var dh=`{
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
  float buried = smoothstep(-.10, -.45, W.y + (m3.b - .5)*.6); albedo = mix(albedo, vec3(.111, .084, .050)*(.7 + .6*m3.a), buried); N = normalize(mix(N, vec3(0., 1., 0.), buried*.7)); }`,eg=[{stacks:[0,1],x:-11,z:18,within:26},{stacks:[2],x:-11.4,z:4.6,within:25},{stacks:[3],x:-16.4,z:-7,within:29},{stacks:[4],x:-24,z:11,within:36},{stacks:[5],x:-28.5,z:-13,within:41},{stacks:[6],x:-19.5,z:29,within:26}];function*tg(e,t,n){let r=new h,i=[],a=e.quality===`high`,o=e.quality===`low`,{meshes:s}=t.header,l={},u=m(31),d=(e,t)=>{let n={turn:u.next()*6.28,size:1,...t},r=l[e]??=[];o&&!n.block&&(e===`pebbles`||n.y!==void 0&&n.size<.8&&r.length%2)||(r.push(n),n.block&&i.push({x:n.x,z:n.z,r:n.block}))},p={},g=(e,r)=>{let i=n.height(e.x,e.z)-(e.sink??0),a=new se().setFromEuler(new oe(0,e.turn,0)),o=e.size;if(!r.startsWith(`bould`))return[i,a];let c=new f(n.height(e.x-o,e.z)-n.height(e.x+o,e.z),o*2,n.height(e.x,e.z-o)-n.height(e.x,e.z+o)).normalize();a.premultiply(new se().slerp(new se().setFromUnitVectors(new f(0,1,0),c),Math.min(.7,.26/Math.max(Math.acos(c.y),.01))));let l=(p[r]??=function(e){let t=e.getAttribute(`position`),n=Array.from({length:36},()=>[]);for(let r of new Set(Array.from(e.index.array)))n[Math.floor((Math.atan2(t.getZ(r),t.getX(r))/(Math.PI*2)+1)*36)%36].push(new f().fromBufferAttribute(t,r));return n.filter(e=>e.length).map(e=>{let t=Math.max(...e.map(e=>Math.hypot(e.x,e.z)));return e.filter(e=>Math.hypot(e.x,e.z)>t*.86).reduce((e,t)=>t.y<e.y?t:e)})}(t.geometry(s[r]))).map(t=>{let r=t.clone().multiply(new f(o,o*(e.tall??1),o)).applyQuaternion(a);return i+r.y-n.height(e.x+r.x,e.z+r.z)}).sort((e,t)=>t-e);return[i-Math.min(Math.max(0,l[Math.min(4,l.length-1)]+o*.04),o*.6),a]},_=[[-1.35,-.09],[1.95,.25]],v=e=>{let[t,r]=_.map(([t])=>n.height(e.x+Math.cos(e.turn)*t*e.size,e.z-Math.sin(e.turn)*t*e.size)),i=_[1][0]-_[0][0],a=Math.atan2(r-t,i*e.size)-Math.atan2(_[1][1]-_[0][1],i);return[t-(e.sink??0)-e.size*(Math.sin(a)*_[0][0]+Math.cos(a)*_[0][1]),new se().setFromEuler(new oe(0,e.turn,a))]},y=[],b=(e,t,r,a=!1,o=0)=>{let s={x:e,z:t,r,tall:o||r*u.range(.45,.9),turn:u.range(0,6.28),tint:u.range(.84,1.14)};n.height(e,t)<.24||[0,1,2,3].some(i=>n.height(e+Math.cos(i*1.571)*r*.8,t+Math.sin(i*1.571)*r*.8)<-.12)||(y.push(s),a&&i.push({x:e,z:t,r:r*.85}))},x=(e,t,n,r=!1)=>{b(e,t,n,r);for(let r=0,i=u.range(0,6.28);r<3;r++,i+=u.range(1.2,2.6)){let[r,a]=[n*u.range(.3,.62),n*u.range(.85,1.3)],o=[e+Math.cos(i)*a,t+Math.sin(i)*a];ur.every(e=>dr(e,...o)>1.5)&&b(...o,r)}};for(let e=0;e<30;e++){let t=1.5+e/30*4.6,r=u.range(.28,.5),i=1.12,a=()=>[-4.2+Math.cos(t)*9.2*i,31.4+Math.sin(t)*7.4*i];for(;i>.8&&n.height(...a())<r;)i-=.02;let[o,s]=a(),c=u.range(.42,.98);i<=.8||s>41||sn(s)-o<1||x(o,s,c,!0)}for(let e=0;e<30;e++){let[e,t]=[u.range(-12,3.4),u.range(24.4,38.6)];ur.some(n=>dr(n,e,t)<1.75)||Math.hypot(e+4.7,t-33)<1.9||Math.hypot((e+4.2)/9.2,(t-31.4)/7.4)>.95||b(e,t,u.range(.1,.32))}for(let[e,t,n]of[[-9.6,30.6,.62],[-1.2,30.8,.44],[-6.2,36.6,.55],[-9.2,36,.6],[-1.6,36.9,.4],[-10.6,27.6,.7],[-3.4,26.8,.6],[1.3,33.8,.36]])x(e,t,n,!0);for(let[e,t,n]of[[-7.1,31.1,.4],[-3.4,29.4,.34],[-6.4,29.2,.3],[-3.7,31.3,.18]])b(e,t,n,!0);for(let e=0;e<40;e++){let[e,t,n]=[u.range(-12.5,3.6),u.range(24.2,38.8),u.range(.5,1.15)];ur.some(r=>dr(r,e,t)<1.35+n*.9)||Math.hypot(e+4.7,t-33)<1.7+n||Math.hypot((e+4.2)/9.2,(t-31.4)/7.4)>.97||ua.some(r=>Math.hypot(r.x-e,r.z-t)<n+.7)||b(e,t,n,!1,u.range(.09,.2))}for(let e of ua)e.kind===`rock`&&e.z>20&&b(e.x,e.z,.42);d(`cliff2`,{x:-6.6,z:-52.9,y:-.35,size:.56,tall:1.32,turn:.02,tint:.86}),d(`cliff4`,{x:-41.2,z:-78.7,y:-1.2,size:.56,tall:1.6,turn:-.56,tint:.8});for(let[e,t,n]of[[6,-51.2,.7],[12.3,-60.2,.55],[7.2,-51.6,.42]])d(`bould4`,{x:e,z:t,size:n,sink:n*.3,tint:.8,block:n*.95});for(let[e,t,n,r,i]of[[-14.2,51.6,1.1,.5,1.16],[-34.4,51.9,.9,.52,1.18]])d(`cliff2`,{x:e,z:t,y:n,size:r,tall:i,turn:Math.PI,tint:1.4,open:.85});d(`cliff2`,{x:-56,z:58.4,y:-.6,size:.62,tall:1.5,turn:-2.55,tint:.86});for(let[e,t,n,r]of[[5.4,-49.9,.9,`bould4`],[3.4,-48.9,.62,`bould3`],[-.6,-49.4,1.05,`bould4`],[-4,-48.4,.9,`bould3`],[-8.6,-49.6,1.25,`bould4`],[-13.4,-51.4,1.3,`bould3`],[-17.4,-53.6,1.4,`bould4`],[1.2,-47.4,.4,`bould4`]])d(r,{x:e,z:t,size:n,sink:n*.24,tint:t<-50?.62:.7,block:sn(t)-e<1?n*.95:void 0});d(`bould4`,{x:J.x,z:J.z,y:J.y-.67176+.03,size:.36,turn:.4,tint:.5,block:.42});for(let[e,t,n]of[[-12.6,-62.2,.3],[-7.6,-62.1,.26],[-4.4,-61.2,.22],[-13.2,-57.4,.34],[-6.8,-57.4,.28],[-1.2,-60.4,.2]])d(`bould3`,{x:e,z:t,size:n,sink:n*.25,tint:.46,block:n*1.2});for(let[e,t,n]of[[16.9,-52.2,.52],[17.6,-57.6,.8],[11.4,-61.4,.6],[7.9,-72.8,.62],[-1.6,-77.6,.5],[-8.7,-83.9,.72],[16.4,45.6,.42],[6.2,47.6,.6],[10.4,38.2,.36],[5.2,38.8,.55]])d(u.chance(.5)?`bould4`:`bould3`,{x:e,z:t,size:n,sink:n*.2,tint:.92,block:n*.95});for(let[e,t,n]of[[7.4,24.2,.8],[9.6,21.6,.55],[6.2,-46.4,.8],[2.8,-45.2,.7],[9.8,-48.4,.6],[16.9,-21.4,.42]])d(`pebbles`,{x:e,z:t,size:n,y:-.055*n,tint:.86,tall:.8});d(`trunk`,{x:16.6,z:-28.4,size:.86,sink:.09,turn:-1.04,tint:1.25,block:.36}),i.push({x:17.2,z:-27.4,r:.3},{x:16,z:-29.4,r:.3}),d(`trunk`,{x:14.5,z:14.6,size:.52,sink:.06,turn:2.35,tint:1.3,block:.3}),yield;let S=(t,n=1)=>Y(e,{maps:e.maps.extra,by:`scan`,rough:.88,tide:!0,grain:.9,spin:t,moss:n,wash:[1.08,1,.86,.16]}),C={cliff2:Y(e,{maps:e.maps.cliff2,by:`scan`,rough:.92,tide:!0,grain:.45,spin:o}),cliff4:Y(e,{maps:e.maps.cliff4,by:`scan`,rough:.92,tide:!0,grain:.45,spin:o}),extra:S(o)},[w,T,O,A,j]=[new k,new se,new oe,new f,new f],M=[],N=new Map,F=0,te=Object.entries(l).flatMap(([e,t])=>[0,1,2,3,4,5].map(n=>[e,n,t.filter(t=>((e,t)=>o||t===`pebbles`?0:e.z>47?5:e.z>19?e.x<-15?0:1:e.z>-30?2:e.z>-57?3:4)(t,e)===n)]));for(let[e,i,l]of te){if(!l.length)continue;yield;let u=s[e],d=new Float32Array(l.length*4),f=l.map((t,r)=>{let[i,a]=e===`trunk`?v(t):t.y===void 0?g(t,e):[t.y,T.setFromEuler(O.set(0,t.turn,0))],[o,s]=[t.tint??1,ra(t.x,t.z)];return d.set([o,o*.985,o*.97,s<1?E(.1,.6,s):t.open??Math.min(1,.35+.65*n.sky(t.x,t.z))],r*4),w.clone().compose(j.set(t.x,i,t.z),a,A.set(t.size,t.size*(t.tall??1),t.size))});if(e===`pebbles`){let e=t.geometry(u,a?u.index:u.indexLow),i=nn(new D(ig(rn(f.map((t,n)=>({geometry:e,matrix:t,tone:d.subarray(n*4,n*4+4)}))),n),S(!0,.28)));i.castShadow=i.receiveShadow=!0,r.add(i);continue}let p=C[u.set],m=i===1||i===3||i===4||e===`trunk`;if(a&&m&&u.indexLow){let e=new dl(f,[`tone`,4,d],13,{geometry:t.geometry(u),material:p},{geometry:t.geometry(u,u.indexLow),material:p});for(let t of e.meshes)t.castShadow=!0;M.push(e),r.add(...e.meshes),F+=u.indexLow.count/3*l.length;continue}let h=t.geometry(u,(o?u.indexTiny:void 0)??(a&&m?u.index:u.indexLow??u.index));if(F+=h.index.count/3*l.length,o){N.set(p,[...N.get(p)??[],...f.map((e,t)=>({geometry:h,matrix:e,tone:d.subarray(t*4,t*4+4)}))]);continue}let _=new c(h,p,l.length);f.forEach((e,t)=>_.setMatrixAt(t,e)),h.setAttribute(`tone`,new sa(d,4)),_.castShadow=_.receiveShadow=!0,_.computeBoundingSphere(),r.add(_)}for(let[e,t]of N){yield;let n=nn(new D(rn(t),e));n.castShadow=n.receiveShadow=!0,r.add(n)}yield,n.crowd(y);let I=function(e,t,n){let[r,i,a,o,s]=[[],[],[],[],[]];for(let[c,l]of e.entries()){let e=Math.min(3,(l.r>.5?0:l.r>.36?1:l.r>.13?2:3)+ +(l.tall<l.r*.3)),u=sh(c*7.31+3,l.tall/l.r,(n?[5,4,3,2]:[11,8,6,4])[e]),[d,f,p,m]=[Math.cos(l.turn),Math.sin(l.turn),t.height(l.x,l.z),Math.min(1,.35+.65*t.sky(l.x,l.z))],h=r.length/3,g=0;for(let e=1;e<u.position.length;e+=3)g=Math.max(g,u.position[e]);let _=[];for(let e=0;e<u.position.length;e+=3){let[n,r]=[u.position[e]*l.r,u.position[e+2]*l.r],[i,s]=[l.x+n*d+r*f,l.z+r*d-n*f],c=Math.min(1,Math.max(0,u.position[e+1]/u.floor));if(c>0){let e=p-t.height(i,s),n=R(0,.3*l.r,e+u.floor*l.r),r=R(0,.22*l.r,e),a=1+c*(.2*n+.24*r);[i,s]=[l.x+(i-l.x)*a,l.z+(s-l.z)*a]}let h=Math.max(0,p+u.floor*l.r-(t.height(i,s)-.03)),v=u.position[e+1]<=u.floor+1e-5?Math.min(p+u.position[e+1]*l.r,t.height(i,s)-.03):p+u.position[e+1]*l.r-h*c;_.push(i,v,s);let y=R(-.06*l.r-.02,.4*l.r+.04,v-t.height(i,s)),b=l.tint*E(.62,1,y);a.push(b,b,b,m*E(.3,1,y));let x=Math.hypot(i-l.x,s-l.z),S=.75*(g-u.position[e+1])*l.r*R(0,.45*l.r,x)/Math.max(x,.001);o.push((i-l.x)*S,(s-l.z)*S)}for(let e of _)r.push(e);for(let e of ch(_,u.index))i.push(Math.round(e*127));for(let e of u.index)s.push(h+e)}let c=new ee;return c.setAttribute(`position`,new P(new Float32Array(r),3)),c.setAttribute(`normal`,new P(new Int8Array(i),3,!0)),c.setAttribute(`tone`,new P(new Float32Array(a),4)),c.setAttribute(`uv`,new P(new Float32Array(o),2)),c.setIndex(s),c}(y,n,o);yield,F+=I.index.count/3;let ne=Y(e,{maps:e.maps.rock,by:`tri`,scale:2.7,bump:1.1,drape:!0,key:`stone`,extra:dh}),L=nn(new D(I,ne));L.castShadow=L.receiveShadow=!0,r.add(L),yield;let{geometry:re,coarse:ie}=yield*rg(o);yield;let ae=nn(new D(re,ne),10,20,1/0,ie);return ae.castShadow=ae.receiveShadow=!0,r.add(ae),{group:r,solids:i,triangles:F,sea:ae,awash:()=>ng(ae,L),near:e=>M.forEach(t=>t.update(e))}}function*ng(...e){for(let{geometry:t}of e){let e=t.getAttribute(`position`);for(let t=0;t<e.count;t++)e.getY(t)>-.15&&e.getY(t)<.6&&(yield[e.getX(t),e.getZ(t)])}}function*rg(e){let t=function(){let e=m(71);return ei.flatMap((t,n)=>{let r=[],i=(i,a,o,s)=>{r.push({stack:n,base:-.55,x:t.x+Math.cos(i)*a,z:t.z+Math.sin(i)*a,r:o,tall:s- -.55,turn:.6+n*.35+e.range(-.5,.5),tint:e.range(.86,1.1),layer:e.range(.34,.52)})},a=e.range(0,6.28);i(a,t.r*.12,t.r*e.range(.56,.64),t.y),i(a+1.9+e.range(-.3,.3),t.r*.55,t.r*e.range(.42,.5),t.y*e.range(.68,.86)),i(a+4.2+e.range(-.3,.3),t.r*.58,t.r*e.range(.4,.48),t.y*e.range(.5,.7));for(let n=0;n<4;n++)i(a+.9+n*1.57+e.range(-.35,.35),t.r*e.range(.78,.98),t.r*e.range(.22,.32),Math.max(.3,t.y*e.range(.2,.46)));for(let n=0;n<6;n++)i(a+n*1.05+e.range(-.4,.4),t.r*e.range(1.02,1.32),t.r*e.range(.09,.17),e.range(.06,.38));return r})}(),n={position:[],normal:[],tone:[],uv:[]},[r,i]=[yield*uh(t,e?.25:.15,n),yield*uh(t,e?.46:.3,n)],a=e=>eg.findIndex(t=>t.stacks.includes(e)),o=new ee;return o.setAttribute(`position`,new P(new Float32Array(n.position),3)),o.setAttribute(`normal`,new P(new Int8Array(n.normal),3,!0)),o.setAttribute(`tone`,new P(new Float32Array(n.tone),4)),o.setAttribute(`uv`,new P(new Float32Array(n.uv),2)),o.setIndex(r.index),{geometry:o,coarse:{index:i.index,lot:Uint8Array.from(i.stack,a),fine:Uint8Array.from(r.stack,a),lots:eg}}}function ig(e,t){let n=e.getAttribute(`position`),r=Float32Array.from({length:n.count},(e,t)=>n.getY(t));for(let e=0;e<n.count;e++)n.setY(e,r[e]+t.height(n.getX(e),n.getZ(e)));let i=e.index.array;return e.setIndex(Array.from(i).filter((e,t)=>[0,1,2].some(e=>r[i[t-t%3+e]]>-.01))),e}var ag=e=>e===`low`?4:8;async function og(e){let t=`./assets/regions/beach/`,n=new y,[r,i,a,o,c,...l]=await Promise.all([s(t,[`sand`,`rock`,`turf`,`planks`,`concrete`,`plaster`,`cliff2`,`cliff4`,`extra`,`props`],ag(e)),de(`${t}scans.bin`),de(`${t}props.bin`),n.loadAsync(`${t}ripple-n.webp`),n.loadAsync(`${t}pits.webp`),...da.map(e=>n.loadAsync(`${t}sky-${e}.webp`))]);return{maps:r,scans:i,props:a,ripple:o,pits:c,photos:l}}var sg=async e=>{let t=[],n=z(e.app.stage.seat,t),r=await og(e.quality);return e.progress(.5),await e.ready(),ae(cg(e,r,t),24,n)};function*cg({app:e,quality:t,progress:n},{maps:r,scans:s,props:u,ripple:_,pits:y,photos:T},A){let{renderer:M}=e.stage,N=t===`low`;A.push(_,y,...T,...Object.values(r).flatMap(e=>[e.d,e.n]));for(let e of[_,y])e.wrapS=e.wrapT=x,e.flipY=!1,e.colorSpace=``,e.anisotropy=ag(t),e.needsUpdate=!0;let F=Object.fromEntries(da.map((e,t)=>[e,T[t]])),I=new ea(N?.8:.5,{high:4,mid:3,low:4}[t]);n(.58),yield;let L=new nc,ie=yield*ef(ag(t),!N),ae=function(e){let[t,n]=[ic.w*2,ic.d*2],r=new Uint16Array(t*n*2);for(let i=0;i<n;i++)for(let n=0;n<t;n++)r[(i*t+n)*2]=C.toHalfFloat(e.height(ic.x0+(n+.5)/2,ic.z0+(i+.5)/2)),r[(i*t+n)*2+1]=C.toHalfFloat(ac);let i=new nt(r,t,n,j,b);return i.minFilter=i.magFilter=p,i.needsUpdate=!0,i}(I);A.push(ie.mix,ie.rip,ae),n(.64),yield;let le={uWave:L.uniform,tMix:{value:ie.mix},tRip:{value:ie.rip},tPits:{value:y},tGround:{value:ae},uPixel:{value:.001},uSpark:{value:0}},ue=cc(N?8:12),de=new S;A.push({dispose:()=>function(e){e.environment=null;let t=new Set;e.traverse(e=>{if(e instanceof D||e instanceof et){t.add(e.geometry);for(let n of[e.material].flat())t.add(n)}});for(let e of t)e.dispose()}(de)});let z=new io(F,I,M,e.stage.quality.shadow,{glsl:ue,uniforms:le});A.push(z),Object.assign(le,z.uniforms);let at={light:z,uniforms:le,common:ue,maps:r,quality:t},ot=(e,t)=>(t.name=e,de.add(t),t);de.add(z.sun,z.sun.target,z.rim,z.rim.target,z.dome),yield;let st=yield*tg(at,s,I);ot(`stones`,st.group),n(.72),yield;let lt=function(e,t,n){let r=new h,i=0,a=(e,a,o,s)=>{let{xs:c,zs:l,y:u}=e,[d,f]=[c.length,l.length],[p,m]=[Math.ceil((d-1)/a),Math.ceil((f-1)/o)];for(let a=0;a<f-1;a+=m)for(let o=0;o<d-1;o+=p){let[h,g]=[Math.min(d-1,o+p),Math.min(f-1,a+m)],[_,v]=[h-o+1,g-a+1],y=[];for(let e=0;e<v-1;e++)for(let t=0;t<_-1;t++){let[n,r]=[o+t,a+e];if(s&&n>=s.i0&&n<s.i1&&r>=s.j0&&r<s.j1||l[r+1]<ad.z&&Math.max(u[r*d+n],u[r*d+n+1],u[(r+1)*d+n],u[(r+1)*d+n+1])<ad.y)continue;let[i,c,f,p]=[e*_+t,e*_+t+1,(e+1)*_+t,(e+1)*_+t+1];y.push(i,f,c,c,f,p)}if(!y.length)continue;let b=new Float32Array(_*v*3),x=new Float32Array(_*v*3),S=new Float32Array(_*v*4);for(let t=0;t<v;t++)for(let n=0;n<_;n++){let r=t*_+n;b.set([c[o+n],u[(a+t)*d+o+n],l[a+t]],r*3),x.set(e.normal(o+n,a+t),r*3),S.set(e.look(o+n,a+t),r*4)}let C=new ee;C.setAttribute(`position`,new P(b,3)),C.setAttribute(`normal`,new P(x,3)),C.setAttribute(`tone`,new P(S,4)),C.setIndex(y);let w=n?nn(new D(C,t)):new D(C,t);w.receiveShadow=w.castShadow=!0,w.renderOrder=2,r.add(w),i+=y.length/3}};return a(e,n?1:4,n?1:8,e.hole),a(e.reef,1,1),{group:r,triangles:i}}(I,id(at,_),N);ot(`land`,lt.group),yield,ot(`sea`,function(e,t,n){let r={high:.24,mid:.3,low:.52}[n],i={high:1,mid:1.3,low:2.5}[n],a={high:.13,mid:.17,low:.3}[n],o=[],s=[],c=(e,t,n)=>{let r=o.length/3,i=E(1,.25,R(10,100,e));for(let r=0;r<n;r++)o.push(E(3,sn(-84+r*t),i)-e,0,-84+r*t);return r},l=(e,t,n)=>{for(let r=0;r<n-1;r++)s.push(e+r,e+r+1,t+r,e+r+1,t+r+1,t+r)},u=Math.floor(156/i)+1,d=c(150,i,u);for(let e=150;e>4.2;){e=Math.max(4.2,e-E(r,r*11,R(18,150,e)));let t=c(e,i,u);l(d,t,u),d=t}let f=(u-1)*3+1,p=c(4.2-a,i/3,f);for(let e=0;e<u-1;e++){let[t,n]=[d+e,p+e*3];s.push(t,n+1,n,t,n+2,n+1,t,t+1,n+2,t+1,n+3,n+2)}for(let e=4.2-a;e>-1.3;){e-=a;let t=c(e,i/3,f);l(p,t,f),p=t}let m=new ee;m.setAttribute(`position`,new P(new Float32Array(o),3)),m.setIndex(s);let h=new dc({uniforms:{...e},transparent:!0,depthWrite:!0,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`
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
      }`}),g=new D(m,h);return g.frustumCulled=!1,g.renderOrder=8,{mesh:g,triangles:s.length/3}}(le,ue,t).mesh);let V=new td(at,I,L);de.add(function(e){let t={high:4200,mid:2800,low:1120}[e.quality],n=m(55),r=new Float32Array(t*4);for(let e=0;e<t*4;e++)r[e]=n.next();let i=new ee;i.setAttribute(`position`,new P(new Float32Array(t*3),3)),i.setAttribute(`seed`,new P(r,4));let a=new dc({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`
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
      }`}),o=new et(i,a);return o.frustumCulled=!1,o.renderOrder=9,o}(at),...V.meshes),yield,ot(`cave`,function(e,t,n){let r=new h,[i,a]=e.quality===`low`?[60,28]:[84,32],o=new H,s=[],c=[],u=q.path;for(let e=0;e<=i;e++){let t=-.25+e/i*(u.length-.8),n=Math.max(0,Math.min(u.length-2,Math.floor(t))),r=t-n,[o,s]=[u[n][0]+(u[n+1][0]-u[n][0])*r,u[n][1]+(u[n+1][1]-u[n][1])*r],[l,d]=[Math.max(0,t-.5),Math.min(u.length-1.001,t+.5)],p=e=>{let t=Math.min(u.length-2,Math.floor(e));return[u[t][0]+(u[t+1][0]-u[t][0])*(e-t),u[t][1]+(u[t+1][1]-u[t][1])*(e-t)]},[m,h]=[p(l),p(d)],g=Math.hypot(h[0]-m[0],h[1]-m[1]),[_,v]=[-(h[1]-m[1])/g,(h[0]-m[0])/g],[y,b,x]=[q.half,q.floor,q.roof].map(e=>ii(e,Math.max(0,t))),S=[];for(let e=0;e<=a;e++){let t=-Math.cos(e/a*Math.PI)*1.02,n=b-.5+(x+.5)*Math.sqrt(Math.max(0,1-Math.min(1,Math.abs(t))**2))**.85,r=new f(o+_*y*t,n,s+v*y*t),i=su(r.x,r.y,r.z),[c,l]=[t,(n-b-x*.4)/x],u=Math.hypot(c,l)||1;r.x+=c/u*_*i,r.z+=c/u*v*i,r.y+=l/u*i,S.push(r)}c.push(S)}let[d,p,m]=[new f,new f,new f],g=c.map(()=>[]);for(let e=0;e<=i;e++)for(let t=0;t<=a;t++){let n=c[e][t];d.subVectors(c[Math.min(i,e+1)][t],c[Math.max(0,e-1)][t]),p.subVectors(c[e][Math.min(a,t+1)],c[e][Math.max(0,t-1)]),m.crossVectors(d,p).normalize(),g[e].push(m.clone());let r=.09+.85*ra(n.x,n.z)**1.4;if(o.vertex(n.x,n.y,n.z,m.x,m.y,m.z,0,0,0xffffff,r*(.65+.35*l((n.y-.6)/2))),ra(n.x,n.z)>0){let e=cu(n.x,n.z);s.push((e.y-n.y)*e.up)}else s.push(si(n.x,n.z,!0).y-n.y+.3)}let _=Math.round(i*.45);for(let e of[-1,1]){let t=Array.from({length:a+1},(t,n)=>{let r=_;for(;r>0&&r<i&&s[r*(a+1)+n]>=0;)r+=e;if(s[r*(a+1)+n]>=0)return Math.abs(r-_);let[o,l]=[0,1];for(let t=0;t<12;t++){let t=(o+l)/2;d.lerpVectors(c[r-e][n],c[r][n],t),si(d.x,d.z,!0).y>d.y?o=t:l=t}return Math.abs(r-_)-1+o});for(let e=0;e<a;e++)for(let e=0;e<=a;e++)for(let n of[e-1,e+1])n>=0&&n<=a&&(t[e]=Math.min(t[e],t[n]+1.1));for(let n=0;n<=a;n++)for(let r=_+e;r>=0&&r<=i;r+=e)s[r*(a+1)+n]=t[n]-Math.abs(r-_)}for(let e=0;e<i;e++)for(let t=0;t<a;t++){let[n,r]=[e*(a+1)+t,(e+1)*(a+1)+t];o.tri(n,r,n+1),o.tri(n+1,r,r+1)}let y=o.mesh(uu(Y(e,{maps:e.maps.rock,by:`tri`,scale:2.4,bump:1.4,tide:!0,cave:!0,key:`cave`,extra:`
    { // 一層一層的岩層，越靠近地面越黑越濕；湊近看還有一層細的顆粒
      float warp = texture2D(tMix, W.xz*.09).b, band = texture2D(tMix, vec2(W.y*.42 + W.x*.03 + warp*.35, W.z*.05 + W.x*.05)).b;
      float seam = 1. - smoothstep(.0, .035 + fwidth(band), abs(band - .5));
      albedo *= mix(.72, 1.5, smoothstep(.2, .8, band))*mix(vec3(1.16, 1., .82), vec3(.92, 1., 1.02), warp)*1.7*(1. - .2*seam);
      Facet f = facetOf(vFace, W); vec3 t = crustAt(f.q, f.a, f.b, warp, distance(cameraPosition, W)); albedo *= clamp(mix(1., t.z, .8), .3, 2.); N = normalize(N + dentOf(f, t.xy)*.7); }`})));y.material.shadowSide=2,y.geometry.setAttribute(`cut`,new P(new Float32Array(s),1)),r.add(y);let b=new H,x=[],S=[],C=[],w=e=>{let t=function(e,t,n){let r=ri(q.path,e,n),[i,a]=[ii(q.half,r.at),ii(q.roof,r.at)],o=Math.max(0,t-ii(q.floor,r.at)),s=Math.max(.001,Math.hypot(r.d/i,(o/a)**(1/.85)));return Math.max(.001*i,Math.hypot(r.d,o))*(1-1/s)-su(e,t,n)}(e.x,e.y,e.z);if(Math.abs(t)>1.2)return t;let n=Math.round((ri(u,e.x,e.z).at+.25)/(u.length-.8)*i),r=1/0;for(let o=Math.max(0,n-5);o<=Math.min(i,n+5);o++)for(let n=0;n<=a;n++){let i=e.distanceToSquared(c[o][n]);i>=r||(r=i,t=-d.subVectors(e,c[o][n]).dot(g[o][n]))}return t},T=(e,t)=>{let n=b.vertex(e.x,e.y,e.z,t.n.x,t.n.y,t.n.z);return b.tone(n,...t.tone),S.push(e),C.push(t),x.push(w(e)+lu),n},E=new Map,D=(e,t)=>{let r=t*n.xs.length+e;if(!E.has(r)){let[i,a,o]=[n.xs[e],n.zs[t],!n.dug(e,t)];E.set(r,T(new f(i,n.whole[r],a),{n:new f(...n.normal(e,t,o?void 0:n.whole)),tone:o?n.look(e,t):n.crown(e,t),free:+!o}))}return E.get(r)},[O,k]=e.quality===`low`?[.34,.14]:[.22,.08],A=new Map,j=(e,t)=>{let n=Math.min(e,t)*65536+Math.max(e,t);if(!A.has(n)){let[r,i]=[C[e],C[t]],[a,o,s]=[S[e].clone().lerp(S[t],.5),r.n.clone().add(i.n).normalize(),(r.free+i.free)/2];if(s){let e=cu(a.x,a.z);a.y+=(e.y-a.y)*s,o.lerp(new f(-e.dx*e.up,e.up,-e.dz*e.up),s).normalize()}A.set(n,T(a,{n:o,tone:r.tone.map((e,t)=>(e+i.tone[t])/2),free:s}))}return A.get(n)},M=(e,t)=>{let n=S[e].distanceTo(S[t]);if(n<O||Math.hypot(S[e].x-S[t].x,S[e].z-S[t].z)<O*.25)return 0;if(x[e]*x[t]<0||Math.abs(x[e])+Math.abs(x[t])<n*1.4)return n;let r=(C[e].free+C[t].free)/2;if(n<O*2.5||!r)return 0;let i=cu((S[e].x+S[t].x)/2,(S[e].z+S[t].z)/2);return Math.abs(i.y-(S[e].y+S[t].y)/2)*i.up*r>k?n:0},N=(e,t,n)=>{let[r,i,a]=[M(e,t),M(t,n),M(n,e)],o=Math.max(r,i,a);if(!o){b.tri(e,t,n);return}let s=o===r?j(e,t):o===i?j(t,n):j(n,e);o===i?(N(e,t,s),N(e,s,n)):(o===r?N(e,s,n):N(e,t,s),N(s,t,n))};for(let e=0;e<n.zs.length-1;e++)for(let t=0;t<n.xs.length-1;t++)for(let r of[[[t,e],[t,e+1],[t+1,e]],[[t+1,e],[t,e+1],[t+1,e+1]]])r.some(([e,t])=>n.dug(e,t))&&N(...r.map(([e,t])=>D(e,t)));t.side=2;let F=b.mesh(uu(t,!0)),ee=new v({side:2});return ee.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float cut; centroid varying float vCut;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vCut = cut;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
centroid varying float vCut;`).replace(`#include <map_fragment>`,`if(vCut < 0.) discard;`)},F.customDepthMaterial=y.customDepthMaterial=ee,F.geometry.setAttribute(`cut`,new P(new Float32Array(x),1)),r.add(F),{group:r,triangles:o.triangles+b.triangles}}(at,id(at,_,!0),I).group),n(.78),yield;let ut=function(e,t,n){let r=new h,i=[],{light:s,maps:l}=e,u=e.quality===`low`,d=m(9),[f,p,_,v,y,b,x]=[new H,new H,new H,new H,new H,new H,new H];_.crude=y.crude=b.crude=v.crude=x.crude=u;let S=[],C=G,T=(e,t)=>new w(e.map(([e,t])=>new a(e,t)),u?Math.round(t*.62):t),O=Q(C.x,C.base,C.z);f.add(T([[3.25,-.6],[3.25,.22],[3.2,.27],[2.86,.27],[2.86,.62],[2.8,.68],[2.38,.7]],64),O),f.add(T([[2.35,.68],[2.33,1.2],[2.12,4],[1.9,7],[1.72,10],[1.6,12.2],[1.62,12.45],[1.78,12.75],[2.08,13],[2.3,13.1],[2.32,13.14],[2.32,13.3],[2.28,13.34],[1.1,13.36]],64),O),f.add(T([[1.22,13.3],[1.22,14.15],[1.29,14.18],[1.29,14.25],[1.16,14.27]],40),O);for(let e=0;e<18;e++){let t=e/18*6.2832;nu(_,Z(C.x+Math.cos(t)*2.2,C.base+13.3,C.z+Math.sin(t)*2.2),Z(C.x+Math.cos(t)*2.2,C.base+14.36,C.z+Math.sin(t)*2.2),.022,`#d9dbd8`,6)}for(let e of[13.72,14.04,14.36])_.add(new it(2.2,.02,u?4:6,u?36:60).rotateX(Math.PI/2),Q(C.x,C.base+e,C.z),`#d9dbd8`);for(let e=0;e<12;e++){let t=e/12*6.2832;nu(_,Z(C.x+Math.cos(t)*1.14,C.base+14.2,C.z+Math.sin(t)*1.14),Z(C.x+Math.cos(t)*1.14,C.base+15.95,C.z+Math.sin(t)*1.14),.026,`#e8e8e4`,6)}for(let e of[14.95,15.96])_.add(new it(1.15,.035,u?4:6,u?28:48).rotateX(Math.PI/2),Q(C.x,C.base+e,C.z),`#e8e8e4`);_.add(T([[1.38,15.92],[1.38,16],[1.24,16.2],[.94,16.52],[.52,16.76],[.2,16.84],[.2,17.02],[.26,17.1],[.2,17.22],[.03,17.3],[.02,18.6],[0,18.62]],48),O,`#b9443a`),v.add(new g(.34,20,14),Q(C.x,C.lamp,C.z),`#fff0cf`,1);let A=ir,j=(e,t,n=0)=>Q(C.x+Math.sin(A)*e+Math.cos(A)*n,C.base+t,C.z+Math.cos(A)*e-Math.sin(A)*n,A);f.box(j(2.42,1.85),1.36,2.4,.5,0xffffff,.04),f.box(j(2.5,3.12),1.62,.2,.66,0xffffff,.04),_.box(j(2.68,1.72),.9,2.06,.05,`#2f6d6a`,.012);for(let e of[1.2,2.2])_.box(j(2.715,e),.62,.72,.03,`#2a615f`,.012);_.add(new g(.035,10,8),j(2.75,1.68,.34),`#c9a24a`);let M=new B(1.5,1.47,1.4);p.box(j(3.35,.13),2.1,.3,1.1,M,.03),p.box(j(3.05,.4),1.7,.3,.8,M,.03);for(let[e,t]of[[4.6,.5],[7.4,-.35],[10.1,.3]]){let n=A+t,r=e<5?2.08:e<8?1.87:1.71,i=t=>Q(C.x+Math.sin(n)*t,C.base+e,C.z+Math.cos(n)*t,n);f.box(i(r),.72,1.14,.2,0xffffff,.03),_.box(i(r+.085),.46,.86,.05,`#1c2a30`,.01),v.box(i(r+.098),.42,.82,.03,e<9?`#4a3014`:`#0c0a08`,.004),_.box(i(r+.115),.035,.86,.02,`#dcdcd6`,.004),_.box(i(r+.115),.46,.035,.02,`#dcdcd6`,.004)}i.push({x:C.x,z:C.z,r:3.3},{x:C.x+Math.sin(A)*3.4,z:C.z+Math.cos(A)*3.4,r:.8}),_.add(T([[.155,.012],[.162,.02],[.15,.05],[.062,.13],[.045,.2],[.018,.22]],22),Q(ar[0],ar[1],ar[2]),`#24463f`),_.add(T([[.01,.122],[.055,.12],[.142,.05],[.155,.012]],22),Q(ar[0],ar[1],ar[2]),`#cfd0c8`),nu(_,Z(ar[0],ar[1]+.18,ar[2]),Z(C.x+Math.sin(A)*2.1,ar[1]+.3,C.z+Math.cos(A)*2.1),.016,`#5c6462`,8),v.add(new g(.04,12,10),Q(ar[0],ar[1]+.066,ar[2]),`#d8b184`,1);let N=Q(C.x-6.4,C.base,C.z-3.2,.24),P=(e,t,n,r=new k)=>new k().multiplyMatrices(N,r.makeTranslation(e,t,n));f.box(P(0,1.35,0),5.4,3,3.6,0xffffff,.03),f.box(P(0,2.95,0),5.9,.22,4.1,`#f2efe8`,.04);for(let e of[-1.6,1.5])_.box(P(e,1.6,1.8),.95,1,.06,`#24343a`,.01),v.box(P(e,1.6,1.82),.87,.92,.05,`#4a2f14`,.004),_.box(P(e,1.6,1.85),.04,.92,.02,`#dcdcd6`,.004),_.box(P(e,1.6,1.85),.87,.04,.02,`#dcdcd6`,.004),f.box(P(e,1.04,1.86),1.15,.08,.16,0xffffff,.02);_.box(P(0,1.1,1.8),.86,1.98,.06,`#2f6d6a`,.01);for(let[e,t]of[[-7.6,-4],[-5.6,-2.6],[-7.6,-2],[-5.2,-4.4]])i.push({x:C.x+e,z:C.z+t,r:1.7});let F=rr;for(let e=F.x0;e<F.x1+2;e+=4){let t=d.range(-.012,.012),n=d.pick([`#d6d2c8`,`#cdc9bf`,`#c6c4bb`,`#dad5c9`]);p.box(Q(e+2,F.y-.24+t,(F.z0+F.z1)/2),3.975,.48,F.z1-F.z0,n,.03),p.box(Q(e+2,(F.wall.y+F.y)/2-.1+t,(F.wall.z0+F.wall.z1)/2),3.97,F.wall.y-F.y+.3,F.wall.z1-F.wall.z0,n,.05),p.box(Q(e+2,F.wall.y+.03+t,(F.wall.z0+F.wall.z1)/2),3.97,.14,F.wall.z1-F.wall.z0+.12,`#d9d5ca`,.035),p.box(Q(e+2,-.6,(F.z0+F.wall.z1)/2+.05),4,5.3,F.wall.z1-F.z0-.3,`#b7b3a8`,.02)}p.box(Q(F.x0-.12,F.y+.12,(F.z0+F.z1)/2),.34,.34,F.z1-F.z0,`#d6d2c8`,.05);for(let e=F.x0+.4,t=0;e<F.x1;e+=.8,t++)p.box(Q(e+.4,F.y+.055,F.z0+.11),.795,.13,.22,t%2?`#3c3a36`:`#d6a83c`,.018);for(let[e,t]of[-26.2,-17.4,-8.6].entries()){let n=F.z0+.62;_.add(T([[.2,0],[.2,.05],[.13,.09],[.115,.3],[.135,.34],[.2,.38],[.21,.44],[.16,.5],[0,.52]],22),Q(t,F.y,n),`#3a3331`);for(let e=0;e<4;e++)y.add(new it(.15+e%2*.012,.022,u?4:7,u?14:26).rotateX(Math.PI/2+.07*(e%2?1:-1)),Q(t,F.y+.13+e*.042,n),`#b9a67c`);y.tube([Z(t+.1,F.y+.16,n-.13),Z(t+.3,F.y+.18,F.z0+.05),Z(t+.42,F.y+.08,F.z0-.06),Z(t+.5,F.y-.7,F.z0-.12),Z(t+.55,F.y-1.9,F.z0-.3),Z(t+.7,F.y-3.1,F.z0-.9)],.024,7,`#a8976f`),u||ou(y,t+.95+e*.1,F.y,n+.12,.27,8,.02,e===1?`#4d7d86`:`#c2b083`,40+e),i.push({x:t,z:n,r:.16})}let ee=[`#d8743a`,`#e2a24a`,`#d8dcd6`,`#3f6f86`,`#d8743a`,`#caa23c`,`#d06a3c`,`#e8e2d2`];for(let e=0;e<15;e++){let[t,n]=[-14.6+e%8*.36+d.range(-.05,.05),F.z1-.2-(e>7?.3:0)+d.range(-.04,.04)],r=d.range(.13,.17);_.add(new g(r,u?10:16,u?7:12),Q(t,F.y+r*.96,n,d.range(0,6),d.range(-.6,.6)),d.pick(ee)),_.add(new it(.03,.01,u?3:5,u?7:10),Q(t,F.y+r*1.98,n,d.range(0,3)),`#59544a`)}for(let e of[-14.4,-13.6,-12.8,-12.2])i.push({x:e,z:F.z1-.35,r:.34});let I=s.uniforms.uPierLamp.value;nu(_,Z(I.x,F.y,I.z),Z(I.x,I.y+.3,I.z),.045,`#6f7a78`,10,.034),_.add(new rt(.12,.14,.1,14),Q(I.x,F.y+.05,I.z),`#6a6f6b`),_.add(T([[.03,.34],[.06,.3],[.24,.12],[.255,.09],[.24,.1]],24),Q(I.x,I.y,I.z),`#4e6b63`),v.add(new g(.085,16,12),Q(I.x,I.y+.09,I.z),`#ffca80`,1),i.push({x:I.x,z:I.z,r:.14});let ne=new H,L=Z(0,0,0);for(let e of[Z(0,1,0),Z(.943,-.333,0),Z(-.471,-.333,.816),Z(-.471,-.333,-.816)]){let[t,n,r]=[L.clone().addScaledVector(e,.12),L.clone().addScaledVector(e,.98),L.clone().addScaledVector(e,1.06)],i=u?7:13,a=new se().setFromUnitVectors(Z(0,1,0),e),o=(e,t)=>new k().compose(e.clone().add(t).multiplyScalar(.5),a,Z(1,1,1)),s=new k().compose(u?n:r,a,Z(1,1,1));ne.add(new rt(.33,.47,.86,i,1,!0),o(t,n)).add(new te(u?.33:.27,i).rotateX(-Math.PI/2),s),u||ne.add(new rt(.27,.33,.08,i,1,!0),o(n,r))}ne.add(new g(.47,u?6:9,u?4:7));let re=[];for(let e=-37;e<2.5;e+=1.55)for(let t=0;t<(u?2:4);t++)re.push([e+d.range(-.3,.3)+t%2*.7,[1.95,1,0,-.9][t]+d.range(-.16,.16),48.5+t*1.25+d.range(-.2,.2)]);for(let e=41.2;e<48;e+=1.5)for(let t=0;t<3;t++)re.push([-32.6-t*1.3+d.range(-.2,.2),[1.7,.7,-.4][t]+d.range(-.15,.15),e+d.range(-.3,.3)]);for(let e=-30.6;e<-20;e+=1.6)re.push([e,-.5+d.range(-.2,.2),41.6+d.range(-.3,.2)],[e+.8,.45+d.range(-.15,.15),41.9]);let[ie,ae]=[new se,new oe],le=(e,t,n)=>{if(u){let i=new H,[a,o]=[e.geometry(),new B];for(let[e,t]of n)i.add(a,e,o.setRGB(t[0],t[1],t[2]),t[3]);r.add(nn(i.mesh(t)));return}let i=new c(e.geometry(),t,n.length);n.forEach(([e],t)=>i.setMatrixAt(t,e)),i.geometry.setAttribute(`tone`,new sa(new Float32Array(n.flatMap(([,e])=>e)),4)),i.castShadow=i.receiveShadow=!0,i.computeBoundingSphere(),r.add(i)};le(ne,Y(e,{maps:l.concrete,by:`tri`,scale:2.2,tide:!0,bump:1.3,key:`slab`,extra:tu}),re.map(([e,t,n])=>{let r=d.range(.92,1.06),i=new k().compose(Z(e,t,n),ie.setFromEuler(ae.set(d.range(0,6.28),d.range(0,6.28),d.range(0,6.28))),Z(r,r,r)),a=d.range(1.05,1.45);return[i,[a,a*.985,a*.95,.72]]}));let ue=re.flatMap(([e,,t])=>[[e-.4,t],[e+.4,t],[e,t-.4],[e,t+.4]]);for(let e=F.x0;e<F.x1;e+=.4)for(let t of[F.z0,F.wall.z1])ue.push([e,t]);for(let e=F.z0;e<F.wall.z1;e+=.4)ue.push([F.x0,e]);let de=new H;for(let e=-60;e<80;e+=5){let t=(t,n,r,i)=>de.quad(Z(e,r,n),Z(e+5,r,n),Z(e+5,r,t),Z(e,r,t),i);t(55.2,62.6,6.36,`#7d7c78`),t(55.62,55.74,6.366,`#f4f2ea`),t(62.06,62.18,6.366,`#f4f2ea`),Math.round(e/5)%2&&t(58.83,58.97,6.366,`#e2b144`)}de.quad(Z(-60,6.36,55.2),Z(80,6.36,55.2),Z(80,5.9,55),Z(-60,5.9,55),`#8a877e`);for(let[e,t]of[[-60,11.6],[16.9,80]]){for(let n=e;n<=t;n+=2)if(_.box(Q(n,6.62,54.72),.09,.78,.13,`#a9aca8`,.01),n+2<=t)for(let[e,t]of[[6.98,54.6],[6.84,54.66],[6.7,54.6]])_.box(Q(n+1,e,t),2,.13,.035,e===6.84?`#989b98`:`#b9bcb8`,.014);for(let n=e<0?Math.max(e,1):e;n<=Math.min(t,32);n+=.7)i.push({x:n,z:54.6,r:.36})}let z=function(){let e=document.createElement(`canvas`);e.width=512,e.height=332;let t=e.getContext(`2d`);t.fillStyle=`#6b4024`,t.fillRect(0,0,512,332),t.strokeStyle=`#f3efe6`,t.lineWidth=9,t.beginPath(),t.roundRect(16,16,480,300,26),t.stroke(),t.fillStyle=`#f3efe6`,t.beginPath(),t.moveTo(74,252),t.lineTo(86,128),t.lineTo(122,128),t.lineTo(134,252),t.fill(),t.fillRect(80,110,48,12),t.fillRect(90,84,28,24),t.beginPath(),t.arc(104,84,17,Math.PI,0),t.fill(),t.textBaseline=`middle`,t.font=`700 92px "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`,t.fillText(`燈塔灣`,168,142,308),t.font=`500 40px "PingFang TC", "Noto Sans TC", sans-serif`,t.fillText(`海灘　步行可達`,172,232,300);let n=new ce(e);return n.colorSpace=tt,n.anisotropy=8,n}(),et=Q(17.7,6.2,52.3,-.62);_.add(new rt(.036,.036,2.7,10),new k().multiplyMatrices(et,Q(0,1.2,0)),`#b9bcb8`),_.box(new k().multiplyMatrices(et,Q(0,2.2,.03)),1.12,.74,.03,`#a8a9a4`,.008);let nt=new H;{let e=new k().multiplyMatrices(et,Q(0,2.2,.049)),t=[[-.54,-.35],[.54,-.35],[.54,.35],[-.54,.35]].map(([t,n])=>Z(t,n,0).applyMatrix4(e));nt.quad(t[0],t[1],t[2],t[3],0xffffff,[0,0,1,1])}i.push({x:17.7,z:52.3,r:.12});let at=[[4.6,-55.6],[-1.4,-56.4],[-8,-56.6],[-13.4,-58.8],[-16,-62.6],[-17.4,-67],[-22,-70.6],[-28,-71],[-32.6,-73.6],[-34,-80],[-33.4,-87],[-29,-92.4]],ot=[];for(let e=0;e<at.length-1;e++){let[t,n]=[at[e],at[e+1]],r=Math.max(1,Math.round(Math.hypot(n[0]-t[0],n[1]-t[1])/2.3));for(let e=0;e<r;e++){let[i,a]=[E(t[0],n[0],e/r),E(t[1],n[1],e/r)];ot.push(Z(i,si(i,a,!0).y,a))}}for(let[e,t]of ot.entries()){let n=Z(d.range(-.03,.03),1.02,d.range(-.03,.03)).add(t);nu(b,t.clone().setY(t.y-.4),n,.075,`#9a8a74`,10,.068);let r=ot[e+1];if(r&&t.distanceTo(r)<4)for(let e of[.5,.9])y.tube(au(t.clone().setY(t.y+e),r.clone().setY(r.y+e),.09,u?5:10),.019,6,`#b8a884`)}{let e=Q(J.x,J.y,J.z,.5),t=(t,n,r)=>Z(t,n,r).applyMatrix4(e);_.add(T([[0,0],[.082,0],[.085,.012],[.078,.05],[.045,.062],[.05,.075]],24),e,`#3f6a62`),_.add(T([[.05,.205],[.056,.212],[.05,.232],[.03,.262],[.034,.272],[.02,.285],[0,.288]],24),e,`#3f6a62`);for(let e of[-.078,.078])nu(_,t(e,.04,0),t(e*.72,.25,0),.005,`#52615c`,6);_.tube(Array.from({length:13},(e,n)=>t(Math.cos(n/12*Math.PI)*.078,.2+Math.sin(n/12*Math.PI)*.17,.012)),.0028,5,`#6a6f6b`),v.add(T([[.036,.072],[.05,.11],[.052,.14],[.044,.185],[.036,.206]],20),e,`#6e3f14`),v.add(new g(.014,10,8).scale(1,1.8,1),Q(J.x,J.y+.12,J.z),`#ffc981`,1)}let st=new H;st.crude=u,nu(st,Z(0,-.2,0),Z(0,1,0),.013,0xffffff,5,.009);let ct=[];for(let e=47;e>-49;){let t=ia(e)+.28,r=n.height(t,e),i=1.02+.2*o(e*.3,1,4)+d.range(-.12,.1),a=R(.7,.86,o(e*.14,7,2))*.9,s=new k().compose(Z(t+d.range(-.03,.03),r,e),ie.setFromEuler(ae.set(d.range(-.07,.07),d.range(0,6),d.range(-.05,.05)-a)),Z(1,i,1)),c=d.range(.62,1.1);ct.push([s,[.46*c,.36*c,.21*c,.7]]),e-=u?.12:.062}le(st,Y(e,{rough:.85}),ct);for(let e=47;e>-47;e-=2.6){let t=ia(e)+.24;nu(b,Z(t,n.height(t,e)-.3,e),Z(t+.02,n.height(t,e)+1.22,e),.036,`#8c7a5e`,7,.03);let r=ia(e-2.6)+.24;for(let i of[.35,.82])nu(b,Z(t,n.height(t,e)+i,e),Z(r,n.height(r,e-2.6)+i,e-2.6),.014,`#a08d6c`,5)}let lt=(e,t,n=1)=>V.push([e,t,n]),V=[];lt(`lifebuoy`,Q(-21.6,F.y+.78,F.z1-.06,Math.PI,.03)),_.box(Q(-21.6,F.y+.75,F.z1-.005),.9,1,.03,`#d7d4ca`,.01),lt(`barrel`,Q(-19.4,F.y,F.z1-.55,.4),.9),i.push({x:-19.4,z:F.z1-.55,r:.34}),ru(x,Q(-18.6,F.y,F.z1-.42,.2),`#2f5f8f`),ru(x,Q(-18.62,F.y+.235,F.z1-.42,.28),`#b8452f`),lt(`crate`,Q(-16.4,F.y,F.z1-.62,1.4),.95),i.push({x:-18.6,z:F.z1-.4,r:.3},{x:-16.4,z:F.z1-.55,r:.5}),lt(`buoy`,Q(20.6,n.height(20.6,7.4)+.24,7.4,1.1,.2,1.36,.8),.9),i.push({x:20.6,z:7.4,r:.6}),ru(x,Q(16.7,n.height(16.7,-13)-.05,-13,2.2,.1,.14),`#b8452f`),lt(`crate`,Q(17.9,n.height(17.9,-12.4)-.07,-12.4,.7,.05,.09),.9),i.push({x:17.9,z:-12.4,r:.45});let ut=[`branchA`,`branchB`,`branchC`,`quiver`];for(let e=0;e<34;e++){let e=d.range(-46,26),t=sn(e)+6.5+Math.sin(e*.27)*.5+d.range(-.7,1.1),r=d.pick(ut),[i,a]=[Q(0,0,0,d.range(0,6.28),r===`quiver`?1.45:d.range(-.1,.1),0,d.range(.6,1.15)),d.range(.9,1.4)];if(li(t,e)<=1.3)continue;let o=Z(n.height(t-.4,e)-n.height(t+.4,e),.8,n.height(t,e-.4)-n.height(t,e+.4)).normalize();i.premultiply(new k().makeRotationFromQuaternion(new se().setFromUnitVectors(Z(0,1,0),o))).setPosition(t,n.height(t,e),e),lt(r,i,a)}for(let e=0;e<26;e++){let e=d.range(-40,24),t=sn(e)+d.range(2.4,7.6),[r,i]=[Q(t,n.height(t,e)-.008,e,d.range(0,6.28),d.range(-.3,.3),d.chance(.4)?3:0,d.range(.5,1.15)),d.range(.9,1.2)];li(t,e)>.7&&lt(`lambis`,r,i)}let dt=Y(e,{maps:l.props,by:`scan`,rough:.72}),U=[];for(let e of new Set(V.map(e=>e[0]))){let i=V.filter(t=>t[0]===e),a=t.header.meshes[e],o=new Float32Array(i.flatMap(([,,e])=>[e,e,e,.9])),[s,l]=[e===`lambis`,!!a.indexFar];if(u&&(s||l)){let e=i.map(([,e])=>e),c=t.geometry(a,a.indexTiny??a.indexLow),l=a.indexFar?t.geometry(a,a.indexFar,c):void 0;l&&eu(n,e,c,l);let u=new dl(e,[`tone`,4,o],s?9:7,{geometry:c,material:dt},l?{geometry:l,material:dt}:void 0);u.near.castShadow=!0,S.push(u),r.add(...u.meshes);continue}let d=t.geometry(a,i.length>4&&(u||!l)?a.indexLow??a.index:a.index);if(l&&eu(n,i.map(([,e])=>e),d),u&&iu(d),u){U.push(...i.map(([,e,t])=>({geometry:d,matrix:e,tone:[t,t,t,.9]})));continue}let f=new c(d,dt,i.length);i.forEach(([,e],t)=>f.setMatrixAt(t,e)),d.setAttribute(`tone`,new sa(o,4)),f.castShadow=f.receiveShadow=!0,f.computeBoundingSphere(),r.add(f)}if(U.length){let t=nn(new D(rn(U),Y(e,{maps:l.props,by:`scan`,rough:.72,spin:!0})));t.castShadow=t.receiveShadow=!0,r.add(t)}let en=`
    { // 白漆：底色是抹灰牆的細節，加上鹽霧、雨水往下流的痕跡與一點鐵鏽。繞一圈要剛好整數張，背面才沒有接縫
      vec3 q = W - vec3(${[C.x,C.base,C.z].map(e=>e.toFixed(2)).join()});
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
      albedo = c*vTone.rgb; gRough = .82; }`;r.add(nn(f.mesh(Y(e,{maps:l.plaster,by:`tri`,scale:2.4,bump:.55,extra:en,key:`lime`})))),r.add(nn(p.mesh(Y(e,{maps:l.concrete,by:`tri`,scale:2.6,bump:1.2,tide:!0,key:`slab`,extra:tu})))),r.add(de.mesh(Y(e,{maps:l.rock,by:`tri`,scale:1.1,bump:.35,key:`road`,extra:`
    { float g = texture2D(tMix, W.xz*vec2(.02, .12)).b, k = texture2D(tMix, W.xz*2.1).a; float white_ = step(.55, vTone.r);
      vec3 tar = vec3(.115, .115, .118)*mix(.72, 1.25, g)*mix(.8, 1.25, k); float worn = smoothstep(.42, .62, texture2D(tMix, W.xz*.7).r);
      albedo = mix(tar, vTone.rgb*.8, white_*mix(1., .25, worn)); gRough = .92; }`}),!1)),r.add(nn(_.mesh(Y(e,{rough:.55,coat:`metal`})))),r.add(nn(y.mesh(Y(e,{rough:.95,coat:`rope`})))),r.add(nn(x.mesh(Y(e,{rough:.5})))),r.add(nn(b.mesh(Y(e,{maps:l.planks,by:`tri`,scale:.8,bump:.8,key:`post`,extra:`albedo = vTone.rgb*mix(.55, 1.3, clamp(dot(albedo, vec3(.33))/max(dot(vTone.rgb, vec3(.33)), .01)*3.4, 0., 1.));`})))),r.add(nn(v.mesh(Y(e,{rough:.3,glow:26}),!1)));let tn=Y(e,{rough:.5,key:`sign`,uniforms:{tSign:{value:z}},extra:`albedo = texture2D(tSign, vAt).rgb;`}),W=tn.onBeforeCompile;tn.onBeforeCompile=(e,t)=>{W.call(tn,e,t),e.fragmentShader=e.fragmentShader.replace(`varying vec4 vTone;`,`varying vec4 vTone; uniform sampler2D tSign;`)},tn.addEventListener(`dispose`,()=>z.dispose()),r.add(nt.mesh(tn));let an=new D(new rt(1.12,1.12,1.72,40,1,!0),new dc({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec3 W; varying vec3 vN; void main(){ vec4 a = modelMatrix*vec4(position, 1.); W = a.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*a; }`,fragmentShader:`precision highp float; varying vec3 W; varying vec3 vN; ${e.common}
      void main(){ vec3 v = normalize(cameraPosition - W), n = normalize(vN); float c = max(dot(n, v), .05), F = .04 + .9*pow(1. - c, 5.);
        gl_FragColor = vec4(airAt(skyAt(normalize(max(reflect(-v, n), vec3(-1., .01, -1.))), 0.)*F + vec3(1., .82, .5)*uLamp*.35, W) - airAt(vec3(0.), W), 1.); }`}));an.position.set(C.x,C.base+15.08,C.z),an.renderOrder=9,r.add(an);let on=function(e){let{light:t}=e,n=new rt(3.4,.32,150,24,1,!0).rotateZ(-Math.PI/2).translate(75,0,0),r=n.clone().rotateY(Math.PI),i=new H;i.add(n).add(r);let a=new D(i.geometry(),new dc({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,toneMapped:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec3 W; varying vec3 vN; varying float vD; void main(){ vec4 a = modelMatrix*vec4(position, 1.); W = a.xyz; vD = length(position); vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*a; }`,fragmentShader:`precision highp float; varying vec3 W; varying vec3 vN; varying float vD; ${e.common}
      void main(){
        vec3 v = normalize(cameraPosition - W);
        float soft = pow(abs(dot(normalize(vN), v)), 1.7);
        float mist = .55 + .9*texture2D(tMix, vec2(W.x*.013 + uClock*.012, W.z*.013 + W.y*.05)).b;
        float k = soft*mist*uBeam.z*(exp(-vD/42.) + .16*exp(-vD/120.))*smoothstep(1., 3., vD);
        gl_FragColor = vec4(vec3(1., .93, .76)*k*.075, 1.);
      }`}));return a.position.set(G.x,G.lamp,G.z),a.frustumCulled=!1,a.renderOrder=10,a.userData.later=!0,{mesh:a,update(e){a.rotation.y=-t.turn,a.visible=t.uniforms.uBeam.value.z>.01}}}(e);return r.add(on.mesh),r.traverse(e=>{e instanceof D&&e.updateMatrixWorld()}),{group:r,solids:i,awash:ue,update:(e,t,n)=>{on.update(n);for(let e of S)e.update(n)}};function sn(e){return e>-10?8-7*((e+10)/54)**2:8-26*((-10-e)/50)**2.2}}(at,u,I);ot(`builds`,ut.group),oc(ae,st.awash(),ut.awash),yield;let dt=function(e,t){let n=new h,r=m(17),[i,a,o]=[new H,new H,new H],s=e.quality===`low`?26:46,[c,l,u,d]=[new f,new f,new f,new f];for(let e of[-1,1])for(let t of[!1,!0])for(let n=0;n<7;n++){let[r,a]=[n/7,(n+1)/7],o=n===2&&e===1?[.3,.44]:n===4&&e===-1?[.52,.6]:null,p=[];for(let o=0;o<=s;o++){let f=o/s,m=[];for(let[o,s]of[r,(r+a)/2,a].entries()){let r=t?-.032:.017*(1-o/2);X(f,s,e,r,c),X(Math.min(1,f+.01),s,e,r,l).sub(X(Math.max(0,f-.01),s,e,r,d)),X(f,Math.min(1,s+.02),e,r,u).sub(X(f,Math.max(0,s-.02),e,r,d)),d.crossVectors(u,l).normalize().multiplyScalar(e*(t?-1:1));let a=t?.25+.55*s:.35+.65*R(0,.55,s),[p,h]=ll[(n*5+(e>0?0:3))%6];m.push(i.vertex(c.x,c.y,c.z,d.x,d.y,d.z,f*4.1+n*.37,E(h,p,o/2),0xffffff,a)),i.tone(m[o],f,s,+!t,a)}p.push(m)}for(let n=0;n<s;n++)if(!(o&&n/s>o[0]&&n/s<o[1]))for(let r=0;r<2;r++){let[a,o,s,c]=[p[n][r],p[n+1][r],p[n+1][r+1],p[n][r+1]];e===1===t?(i.tri(a,o,c),i.tri(o,s,c)):(i.tri(a,c,o),i.tri(o,c,s))}if(!t&&n>0)for(let t=0;t<s;t++){if(o&&t/s>o[0]&&t/s<o[1])continue;let n=[X(t/s,r,e,.017,new f),X((t+1)/s,r,e,.017,new f),X((t+1)/s,r,e,-.004,new f),X(t/s,r,e,-.004,new f)],a=e===1?[n[0],n[1],n[2],n[3]]:[n[1],n[0],n[3],n[2]];i.quad(a[0],a[1],a[2],a[3],`#000000`,[0,0,1,.02],.2)}}let p=Array.from({length:9},(e,t)=>t/8);for(let e of[0,.045])for(let t=0;t<8;t++){let n=[X(0,p[t],-1,0,new f),X(0,p[t],1,0,new f),X(0,p[t+1],1,0,new f),X(0,p[t+1],-1,0,new f)];for(let t of n)t.z+=e;let r=e?n:[n[1],n[0],n[3],n[2]];i.quad(r[0],r[1],r[2],r[3],`#c9d4d6`,[0,p[t],1.2,p[t+1]],.7)}for(let e of[-1,1]){let t=Array.from({length:37},(t,n)=>X(n/36,1,e,.028).add(new f(0,.012,0)));a.tube(t,.036,10,`#3f7a63`),a.tube(t.map(t=>t.clone().add(new f(-e*.052,-.009,0))),.024,6,`#8d7e66`)}a.tube(Array.from({length:22},(e,t)=>X(t/21,0,1,0).setX(0).add(new f(0,-.035,0))),.042,6,`#6d5b49`);let g=[X(.94,0,1,0),X(.98,.25,1,0),X(1,.6,1,0),X(1,1,1,0)].map(e=>e.setX(0));g.push(g[3].clone().add(new f(0,.2,.05))),a.tube(g,.05,8,`#a34a34`);for(let e of[.1,.22,.34,.46,.58,.7,.8]){let t=Array.from({length:15},(t,n)=>{let r=n/14*2-1;return X(e,Math.max(.02,Math.abs(r)),Math.sign(r)||1,-.055)});a.tube(t,.024,5,`#8a7961`)}let _=(e,t,n,r,i=0)=>{let o=X(e,t,1,-.04);a.box(new k().compose(new f(0,o.y,o.z),new se().setFromEuler(new oe(0,i,0)),new f(1,1,1)),o.x*2,.034,n,r)};_(.16,.72,.28,`#a3927a`),_(.42,.74,.25,`#94846d`,.02),_(.66,.74,.24,`#a08e74`,-.03);for(let e=0;e<5;e++)_(.86+e*.028,.93,.15,r.pick([`#8f826e`,`#9d8d75`,`#87796a`]));for(let e=-2;e<=2;e++)a.box(new k().makeTranslation(e*.2,.2,-.35+r.range(-.15,.15)),.17,.02,3.7,r.pick([`#8b7c67`,`#7e705d`,`#978670`]));a.tube([new f(-.52,.66,-1.9),new f(-.3,.72,-.4),new f(-.12,.8,1.1)],.022,7,`#a8987c`),a.box(new k().compose(new f(-.08,.82,1.42),new se().setFromEuler(new oe(-.06,.13,.1)),new f(1,1,1)),.15,.018,.62,`#9c8a6e`);let v=Array.from({length:15},(e,t)=>new f(Math.sin(t/14*6.28)*.07,.98+Math.cos(t/14*6.28)*.07,3.6));o.tube(v,.012,6,`#5b3526`,!1);let y=new ne([new f(0,.93,3.62),new f(.05,.5,3.74),new f(.12,.2,3.7),new f(.34,.1,3.56),new f(.66,.02,3.62),new f(.9,-.06,3.3),new f(.72,-.02,2.96),new f(1.05,-.12,2.7)]);o.tube(y.getPoints(46),.015,7,`#a59674`);let b=Y(e,{maps:e.maps.planks,by:`uv`,bump:1.1,both:!0,rough:.95,key:`hull`,extra:`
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
      if(vTone.b < .5) albedo *= .8; }`}),x=Y(e,{maps:e.maps.planks,by:`tri`,scale:.9,bump:.8,rough:.92,key:`spar`,extra:`
    { float n = texture2D(tMix, W.xz*.9 + W.y).b, k = texture2D(tMix, (W.xz + W.y)*2.6).r; float lum = clamp(dot(albedo, vec3(.33))/max(dot(vTone.rgb, vec3(.33)), .02)*3.4, .3, 1.7);
      albedo = mix(vTone.rgb, vec3(.30, .265, .22), smoothstep(.45, .7, n*.6 + k*.4)*.75)*lum; }`}),S=[i.mesh(b),a.mesh(x),o.mesh(Y(e,{rough:.95,coat:`rope`}))];e.quality===`low`&&(S[1].castShadow=!1);let C=new h;C.add(...S);let w=t.height(K.x,K.z);C.rotation.set(-.035,K.yaw,K.list,`YXZ`),C.position.set(K.x,w-.13,K.z),n.add(C),n.updateMatrixWorld(!0);let T=[],[D,O]=[Math.sin(K.yaw),Math.cos(K.yaw)];for(let e=-2.6;e<=2.7;e+=.66)T.push({x:K.x+D*e,z:K.z+O*e,r:E(1.02,.42,R(.6,2.9,e))});return{group:n,solids:T,triangles:i.triangles+a.triangles+o.triangles}}(at,I);ot(`boat`,dt.group),n(.82),yield;let U=yield*ah(at,I);A.push(U),ot(`plants`,U.group),n(.94),yield;let en=function(e,t,n){let r=new h,i=m(88),a=new H;for(let e of ur){let[t,n]=[Math.cos(e.turn),Math.sin(e.turn)],r=a.vertex(e.x,lr,e.z,0,1,0),i=Array.from({length:41},(r,i)=>{let o=i/40*6.2832,s=1.12/(1+.1*Math.sin(o*3+e.x)+.07*Math.sin(o*5+e.z*2)),[c,l]=[Math.cos(o)*s*e.rx,Math.sin(o)*s*e.rz];return a.vertex(e.x+c*t-l*n,lr,e.z+c*n+l*t,0,1,0)});for(let e=0;e<40;e++)a.tri(r,i[e+1],i[e])}let s=new D(a.geometry(),new dc({uniforms:{...e.uniforms,uStir:{value:0}},transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec3 W; void main(){ W = (modelMatrix*vec4(position, 1.)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(W, 1.); }`,fragmentShader:`precision highp float; varying vec3 W; uniform float uStir; ${e.common}
      /** 平平的水是一面鏡子，靠對岸的那一段映的是岸邊的石頭，不是天空。沿著倒影的方向走到岸邊，看石頭比視線高多少。回傳石頭的顏色，a 是擋住幾成 */
      vec4 bankAt(Pool o, vec3 r, float lit){
        float flat_ = max(length(r.xz), .001); vec2 way = r.xz/flat_, dq = poolTurn(way, o.way)/o.at.zw;
        float A = dot(dq, dq), B = dot(o.q, dq), C = dot(o.q, o.q), t = (sqrt(max(B*B - A*(C - 1.), 0.)) - B)/A;
        float k = .95/poolWarp(o.q + dq*t, o.at); t = max((sqrt(max(B*B - A*(C - k*k), 0.)) - B)/A, 0.);
        float up = max(r.y, 0.)/flat_, rim = .035, high = 0.;
        // 岸是一出水就站起來的，高低圖半公尺才一格，岸邊會被抹平，所以往外多走一點看它有多高，再當作就在水邊
        for(int i = 0; i < 4; i++){ float s = .32 + .22*float(i*i), h = groundAt(W.xz + way*(t + s)) - ${lr.toFixed(3)}; if(i < 2) rim = max(rim, h); high = max(high, h/(t + s)); }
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
      }`}));s.renderOrder=7,r.add(s);let u=new H;{let[e,t]=[9,8],n=e=>Math.sin(Math.PI*e**.72)**.8,r=[];for(let i=0;i<=e;i++){let a=i/e;r.push(Array.from({length:t+1},(e,r)=>{let i=r/t*6.2832,[o,s]=[Math.sin(i)*.085*n(a),Math.cos(i)*.15*n(a)],c=u.vertex(o,s,.5-a,Math.sin(i),Math.cos(i),0),l=R(-.4,.7,Math.cos(i));return u.tone(c,E(.17,.034,l),E(.17,.04,l),E(.145,.028,l),1),c}))}for(let n=0;n<e;n++)for(let e=0;e<t;e++)u.tri(r[n][e],r[n][e+1],r[n+1][e]),u.tri(r[n][e+1],r[n+1][e+1],r[n+1][e]);u.quad($(0,.02,-.44),$(0,.15,-.68),$(0,-.13,-.68),$(0,-.02,-.44),`#4a4a38`)}let p=ur.flatMap((e,t)=>Array.from({length:[9,4,2,2][t]},()=>({p:e,a:i.range(0,6.28),rad:i.range(.25,.72),size:i.range(.032,.056),speed:i.range(.35,.8),seed:i.range(0,99),deep:i.range(.35,.72),x:0,z:0,turn:0}))),_=Y(e,{both:!0,rough:.35,key:`fish`,extra:`gDeep = max(0., .66 - W.y);`}),v=_.onBeforeCompile;_.onBeforeCompile=(e,t)=>{v.call(_,e,t),e.vertexShader=e.vertexShader.replace(`attribute vec4 tone;`,`attribute vec4 tone; attribute float beat;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.x += sin(beat + position.z*5.)*.09*smoothstep(.35, -.7, position.z);`)};let y=new c(u.geometry(),_,p.length),b=new sa(new Float32Array(p.length),1);b.setUsage(re),y.geometry.setAttribute(`beat`,b),y.castShadow=e.quality!==`low`,y.frustumCulled=!1,r.add(y);let x=new H;{let[e,t]=[11,60],n=[],r=(e,t)=>{let n=Math.cos((t*5/6.2832%1+1)%1*6.2832)*.5+.5,r=E(.3,1,n**1.7),i=e/r;return{reach:r,h:.26*Math.sqrt(Math.max(0,1-i*i))*(.55+.45*n)*(1-.35*e),arm:n}};for(let i=0;i<=e;i++)n.push(Array.from({length:t},(n,a)=>{let s=a/t*6.2832,{reach:c}=r(0,s),l=i/e*c,{h:u,arm:d}=r(l,s),f=(o(Math.cos(s)*l*16,Math.sin(s)*l*16,3)-.5)*.035*(1-i/e),p=x.vertex(Math.cos(s)*l,u+f,Math.sin(s)*l,Math.cos(s)*.6*(i/e),1,Math.sin(s)*.6*(i/e)),m=(d>.86?1.25:.95)*(.82+.36*o(Math.cos(s)*l*22,Math.sin(s)*l*22,7));return x.tone(p,.52*m,.115*m,.045*m,.4+.6*(1-i/e)),p}));for(let r=0;r<e;r++)for(let e=0;e<t;e++){let i=(e+1)%t;x.tri(n[r][e],n[r][i],n[r+1][e]),x.tri(n[r][i],n[r+1][i],n[r+1][e])}}let S=x.geometry();S.computeVertexNormals();let C=Y(e,{rough:.6,tinted:!0,key:`star`,extra:`if(W.y < .665){ gDeep = .66 - W.y; }`}),w=[[-5.68,30.74,.075,1,1,1],[-4.98,30.3,.055,.5,1.6,3.6],[-5.02,30.92,.062,1.2,1.25,.7],[-8.95,33.6,.06,1,.9,1]].map(([e,t,n,r,i,a],o)=>({x:e,z:t,size:n,turn:o*1.7,tint:[r,i,a]})),T=new c(S,C,w.length);S.setAttribute(`tint`,new sa(new Float32Array(w.flatMap(e=>[...e.tint])),3)),T.receiveShadow=!0,T.frustumCulled=!1,r.add(T);let O=new h,A=[];{let t=new D(n.geometry(n.header.meshes.lambis),Y(e,{maps:e.maps.props,by:`scan`,rough:.6}));(function(e,t){let n=e.getAttribute(`position`).count,r=new H;r.open=t;for(let e=0;e<n;e++)r.vertex(0,0,0,0,1,0);r.tri(0,0,0),e.setAttribute(`tone`,r.geometry().getAttribute(`tone`))})(t.geometry,1),t.scale.setScalar(.52),t.position.set(-.012,.012,0),t.rotation.set(.25,.3,.42);let r=Y(e,{rough:.5,coat:`crust`}),i=new H;i.add(new g(.0085,12,9).scale(1.5,.8,1),new k().makeTranslation(.02,.011,0),`#a8492a`);for(let e of[-1,1])i.tube([$(.028,.014,e*.004),$(.033,.021,e*.0055)],9e-4,5,`#c46a40`),i.add(new g(.0017,8,6),new k().makeTranslation(.0335,.0222,e*.0058),`#0c0a09`),i.tube([$(.028,.012,e*.003),$(.045,.02,e*.012),$(.058,.017,e*.022)],4e-4,4,`#c98a5a`);O.add(t,i.mesh(r));for(let e of[-1,1])for(let t=0;t<4;t++){let n=new H,i=t===0,[a,o]=i?[.012,.011]:[.015,.02];if(n.tube([$(0,0,0),$(a*.8,.007,e*a),$(a*.8+o*.75,i?.001:-.011,e*(a+o*.65))],e=>E(i?.0026:.0019,i?.0024:5e-4,e),6,`#b8552f`),i)for(let t of[-1,1])n.tube([$(a*.8+o*.75,.001,e*(a+o*.65)),$(a*.8+o*1.5,.001+t*.0028,e*(a+o*.7)),$(a*.8+o*2.05,.001+t*6e-4,e*(a+o*.55))],e=>E(.0024,5e-4,e),6,`#c8653a`);let s=new h;s.position.set(.02-t*.0045,.0115,e*.005),s.rotation.y=e*(t*.42-.2),s.add(n.mesh(r)),A.push({pivot:s,side:e,i:t}),O.add(s)}O.traverse(t=>{t instanceof D&&(t.receiveShadow=!0,t.castShadow=e.quality!==`low`)})}r.add(O);let j={t:0,on:1,step:0},M=ur[0],N=e=>{let t=1.24/(1+.1*Math.sin(e*3+M.x)+.07*Math.sin(e*5+M.z*2)),[n,r]=[Math.cos(e)*t*M.rx,Math.sin(e)*t*M.rz],[i,a]=[Math.cos(M.turn),Math.sin(M.turn)];return $(M.x+n*i-r*a,0,M.z+n*a+r*i)},P=new H;P.crude=e.quality===`low`;{let e=e=>.075*Math.sin(Math.PI*l(e*.96+.03))**.75,t=Array.from({length:13},(e,t)=>$(0,.012*Math.sin(t/12*3),.27-t/12*.54));P.tube(t,e,10,`#e9ebea`),P.tube([$(0,.002,.25),$(0,-.004,.315)],e=>E(.012,.003,e),6,`#e0a93a`);for(let e of[-1,1])P.add(new g(.007,6,4),new k().makeTranslation(e*.03,.018,.2),`#161616`);P.quad($(-.02,.012,-.24),$(.02,.012,-.24),$(.075,.014,-.4),$(-.075,.014,-.4),`#f1f2f0`);let n=(e,t,n,r,i,a,o,s)=>{for(let c=0;c<5;c++){let l=[c/5,(c+1)/5].map(s=>{let[c,l,u]=[e*E(t,n,s),E(a,o,s),E(r,i,s)];return[$(c,.004,l),$(c,.018,l-u*.35),$(c,-.002,l-u)]}),[u,d]=e>0?l:l.reverse();P.quad(u[0],d[0],d[1],u[1],s(c/5)),P.quad(u[1],d[1],d[2],u[2],s(c/5+.05))}};for(let e of[-1,1])n(e,.03,.34,.17,.15,.1,.16,()=>`#9aa3a8`),n(e,.34,.76,.15,.03,.16,-.01,e=>e>.62?`#23262a`:`#a3abb0`)}let F=Y(e,{both:!0,thin:!0,rough:.8}),ee=F.onBeforeCompile;F.onBeforeCompile=(e,t)=>{ee.call(F,e,t),e.vertexShader=e.vertexShader.replace(`attribute vec4 tone;`,`attribute vec4 tone; attribute vec2 flap;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      { float w = abs(position.x), a = flap.x*smoothstep(.08, .16, w), in_ = min(w, .34), out_ = max(w - .34, 0.);
        transformed.x = sign(position.x)*(in_*cos(a) + out_*cos(a + flap.y));
        transformed.y += in_*sin(a) + out_*sin(a + flap.y); }`)};let te=Array.from({length:6},(e,t)=>({size:i.range(1.15,1.4),r:i.range(12,30),h:i.range(7,15),a:i.range(0,6.28),v:i.range(.16,.24),cx:[-6,-12,2,-18,-20,-8][t],cz:[14,-14,-30,30,-60,44][t],seed:t*7.3,at:$(0,0,0)})),I=new c(P.geometry(),F,te.length),ne=new sa(new Float32Array(te.length*2),2);ne.setUsage(re),I.geometry.setAttribute(`flap`,ne),I.frustumCulled=!1,r.add(I);let L=new H;{let e=(e,t,n)=>$(e,t,n);for(let t of[-1,1]){let n=(e,n,r,i,a)=>t>0?L.quad(e,n,r,i,a):L.quad(n,e,i,r,a);n(e(t*1.5,-.6,5),e(t*1.5,-.6,-5),e(t*1.9,1.3,-5.4),e(t*1.9,1.5,5),`#2f6f86`),n(e(t*.1,-.6,8.2),e(t*1.5,-.6,5),e(t*1.9,1.5,5),e(t*.1,2.5,9.6),`#2f6f86`),n(e(t*1.9,1.3,5),e(t*1.9,1.2,-5.4),e(t*1.92,1.5,-5.4),e(t*1.92,1.8,5),`#e6e4da`)}L.quad(e(-1.5,-.6,-5),e(1.5,-.6,-5),e(1.9,1.5,-5.4),e(-1.9,1.5,-5.4),`#28596c`),L.quad(e(-1.9,1.3,5),e(1.9,1.3,5),e(1.9,1.25,-5.4),e(-1.9,1.25,-5.4),`#8a8578`),L.box(new k().makeTranslation(0,2.5,-1.6),2.4,2.5,3.4,`#f0eee6`,.08),L.box(new k().makeTranslation(0,3.1,.14),2,.8,.06,`#22323a`,.01),L.box(new k().makeTranslation(0,3.86,-1.6),2.8,.14,3.9,`#c8503a`,.04);for(let[e,t]of[[-3.9,6.4],[4.6,5.6]])L.tube([$(0,1.2,e),$(0,t,e)],.07,6,`#d8d8d2`);L.tube([$(0,6.3,-3.9),$(0,5.5,4.6)],.03,4,`#444`)}let ie=Y(e,{rough:.6,both:!0,key:`ship`,extra:`gDeep = 0.;`}),ae=[[-150,-30,1.2,1],[-205,34,2.4,1.1],[-122,92,.4,.9],[-260,-92,2,1.2]].map(([e,t,n,r])=>({x:e,z:t,turn:n,size:r})),ce=new c(L.geometry(),ie,ae.length);ce.frustumCulled=!1,r.add(ce);let le=new H;for(let[e]of ae.entries()){for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=le.vertex(e,0,0,t,n,0);le.tone(r,e,t,n,1)}le.tri(e*4,e*4+1,e*4+2),le.tri(e*4,e*4+2,e*4+3)}let ue=new D(le.geometry(),new dc({uniforms:{...e.uniforms,uAt:{value:ae.map(e=>$(e.x,5.4*e.size,e.z))}},transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`attribute vec4 tone; uniform vec3 uAt[${ae.length}]; varying vec2 vQ; varying float vK;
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
      }`}));ue.frustumCulled=!1,ue.renderOrder=11,r.add(ue);let[de,z,et,B,tt]=[new k,new se,new se,new f,new f];y.visible=T.visible=O.visible=!1;for(let e of[y,T,O,ue])e.userData.later=!0;let nt=new f,rt=new oe,it=0;return{group:r,update:(n,r,a)=>{let o=a.distanceTo(tt.set(M.x,lr,M.z)),s=o<9;if(e.light.lively=o<5&&e.quality!==`low`,y.visible=T.visible=O.visible=s,s){it=Math.max(0,it-n*.7),p.forEach((e,i)=>{let a=1+it*5;e.a+=n*e.speed*a*(.55+.45*d(r*.4,e.seed));let o=e.rad*(.85+.2*d(r*.3,e.seed+5)),[s,c]=[Math.cos(e.p.turn),Math.sin(e.p.turn)],[l,u]=[Math.cos(e.a)*o*e.p.rx,Math.sin(e.a)*o*e.p.rz],[f,p]=[e.p.x+l*s-u*c,e.p.z+l*c+u*s],m=Math.atan2(f-e.x,p-e.z);Math.hypot(f-e.x,p-e.z)>1e-5&&(e.turn=m),e.x=f,e.z=p;let h=t.height(f,p),g=E(h+.03,lr-.035,e.deep)+.008*Math.sin(r*.8+e.seed);y.setMatrixAt(i,de.compose(tt.set(f,g,p),z.setFromAxisAngle(od,e.turn),B.setScalar(dr(e.p,f,p)<.96?e.size:1e-4))),b.setX(i,b.getX(i)+n*(5+9*e.speed*a))}),y.instanceMatrix.needsUpdate=!0,b.needsUpdate=!0,w.forEach((e,n)=>{let i=e.turn+.09*Math.sin(r*.05+n*2),[a,o]=[e.x+.05*Math.sin(r*.013+n),e.z+.05*Math.cos(r*.011+n*3)];nt.set(t.height(a-.06,o)-t.height(a+.06,o),.12,t.height(a,o-.06)-t.height(a,o+.06)).normalize(),T.setMatrixAt(n,de.compose(tt.set(a,t.height(a,o)+.002,o),z.setFromUnitVectors(od,nt).multiply(et.setFromAxisAngle(od,i)),B.setScalar(e.size)))}),T.instanceMatrix.needsUpdate=!0,j.t-=n,j.t<0&&(j.on=+!j.on,j.t=j.on?i.range(2.5,6):i.range(1.5,4)),j.step+=j.on*n*.022;let e=2.1+j.step,[a,o]=[N(e),N(e+.04)];a.y=t.height(a.x,a.z),O.position.copy(a),O.rotation.y=-Math.atan2(o.z-a.z,o.x-a.x);for(let e of A){let t=j.on*Math.sin(r*11+e.i*1.6+(e.side>0?3.1:0));e.pivot.rotation.y=e.side*(e.i*.42-.2)+t*.24,e.pivot.rotation.x=e.side*Math.max(0,j.on*Math.cos(r*11+e.i*1.6+(e.side>0?3.1:0)))*-.3}}for(let[e,i]of te.entries()){i.a+=n*i.v*(.9+.2*d(r*.2,i.seed));let o=i.r*(.8+.25*d(r*.07,i.seed+3)),[s,c]=[i.cx+Math.cos(i.a)*o,i.cz+Math.sin(i.a)*o],l=sd(i.h+2.4*d(r*.13,i.seed+1),t.height(s,c)+6);i.at.set(s,sd(l,a.y+11-.9*Math.hypot(s-a.x,c-a.z)),c);let u=R(.35,.7,d(r*.24,i.seed+9));ne.setXY(e,.16+Math.sin(r*9.5+i.seed)*.52*u,-.24+Math.sin(r*9.5+i.seed-.9)*.4*u),I.setMatrixAt(e,de.compose(i.at,z.setFromEuler(rt.set(0,-i.a,.34+.12*d(r*.3,i.seed),`YXZ`)),B.setScalar(i.size)))}I.instanceMatrix.needsUpdate=ne.needsUpdate=!0,ae.forEach((e,t)=>{let n=.03*Math.sin(r*.9+t*2);tt.set(e.x+r*.35*Math.cos(e.turn)*(t%2?1:-1),.15*Math.sin(r*.7+t),e.z),ue.material.uniforms.uAt.value[t].set(tt.x,5.4*e.size,tt.z),ce.setMatrixAt(t,de.compose(tt,z.setFromAxisAngle(od,e.turn).multiply(et.setFromAxisAngle($(0,0,1),n)),B.setScalar(e.size)))}),ce.instanceMatrix.needsUpdate=!0,ue.visible=e.light.lampK.value>.45},startle:(e,t)=>{Math.hypot(e-M.x,t-M.z)<3.4&&(it=1)},gull:te[0].at,pool:$(M.x,lr,M.z)}}(at,I,u);ot(`life`,en.group);let tn=ct(z,new f(nr.x,nr.y,nr.z),nr.yaw);A.push(tn),ot(`taxi`,tn.group);let W=N?ot(`taxi far`,function(e){let t=new H,n=Q(nr.x,nr.y,nr.z,nr.yaw);for(let[e,r,i,a,o,s]of[[.2,.03,1.5,.24,3.9,`#141413`],[.59,.03,1.66,.62,4.26,`#e2a20f`],[1.1,.2,1.36,.38,2,`#1b1f1f`],[1.33,.24,1.24,.08,1.3,`#e2a20f`],[1.45,-.05,.36,.11,.14,`#fff1c4`]])t.box(new k().multiplyMatrices(n,Q(0,e,r)),i,a,o,s,.03);return t.mesh(Y(e,{rough:.5}))}(at)):null;W&&(W.visible=!1,W.userData.later=!0),yield;let an=[...st.solids,...ut.solids,...dt.solids,...U.solids],{rounds:on}=function(e,t){let[n,r]=[Math.ceil((er.x1-er.x0)/.6)+2,Math.ceil((er.z1-er.z0)/.6)+2],i=(e,t)=>[er.x0+(e-.5)*.6,er.z0+(t-.5)*.6],a=new Uint8Array(n*r);for(let t=0;t<r;t++)for(let r=0;r<n;r++){let[o,s]=i(r,t);a[t*n+r]=+!!aa(e,o,s)}let o=(e,r)=>{let[o,s]=i(e,r);return a[r*n+e]===1&&t.every(e=>Math.hypot(e.x-o,e.z-s)>e.r+.252)},s=new Uint8Array(n*r),c=[Math.round((tr.x-er.x0)/.6+.5),Math.round((tr.z-er.z0)/.6+.5)],l=[c[1]*n+c[0]];s[l[0]]=1;let u=new Set;for(let e=0;e<l.length;e++){let[t,i]=[l[e]%n,Math.floor(l[e]/n)];for(let e=-1;e<=1;e++)for(let c=-1;c<=1;c++){let[d,f]=[t+c,i+e];if(d<0||f<0||d>=n||f>=r)continue;let p=f*n+d;a[p]||u.add(p),c&&e||!s[p]&&o(d,f)&&(s[p]=1,l.push(p))}}return{rounds:[...u].map(e=>{let[t,r]=i(e%n,Math.floor(e/n));return{x:t,z:r,r:.4}}),reach:(e,t)=>{let[r,i]=[Math.round((e-er.x0)/.6+.5),Math.round((t-er.z0)/.6+.5)];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)if(s[(i+e)*n+r+t])return!0;return!1},area:l.length*.6*.6}}(I,an),cn=new f(8,.2,2),ln=[{at:cn,cue:`sea`,far:7},{at:new f(G.x,20,G.z),cue:`lighthouse`,far:160},{at:new f(K.x,1.2,K.z),cue:`boat`,far:11},{at:new f(-6,.9,30),cue:`rocks`,far:9},{at:en.pool,cue:`pool`,far:3.6},{at:new f(-30,2.6,47),cue:`pier`,far:12},{at:new f(-16,1.6,-59),cue:`cave`,far:14},{at:new f(27,4,2),cue:`dune`,far:10},{at:en.gull,cue:`gull`,far:34},...U.flowers.filter((e,t)=>t%9==0).map(e=>({at:e,cue:`flower`,far:4}))],un=N?[lt.group,st.sea]:[],dn=e=>un.forEach(t=>t.traverse(t=>{t.castShadow=e}));dn(!1),n(1);let or=0,sr=0;return{id:`beach`,name:`燈塔灣`,waves:L,cab:tn,scene:de,light:z,bounds:er,solids:[...on,...an],start:tr,spots:la(I),nooks:ua,sights:ln,lines:cd,ground:(e,t)=>I.ground(e,t),tread:(e,t)=>oa(I,e,t,L.edge(t)),sound:new nd(e.sound,L),update(t,n,r){or=n,L.update(Math.min(t,.1)),z.spin(t,or),function(t){le.uPixel.value=2*Math.tan(t.fov*Math.PI/360)/(e.stage.inner.y*t.zoom)}(r),sr+=(1-ra(r.position.x,r.position.z)-sr)*Math.min(1,t*1.6),z.adapt=1+(.7+.35*z.lampK.value)*sr,ut.update(t,or,r.position),en.update(t,or,r.position),tn.update(t),W&&(W.visible=Math.hypot(r.position.x-nr.x,r.position.z-nr.z)>(W.visible?58:62),tn.group.visible=!W.visible);let i=(r.getWorldDirection(ul),{yaw:Math.atan2(-ul.x,-ul.z),wide:Math.atan(Math.tan(r.fov*Math.PI/360)*r.aspect)});U.near(r.position,i),st.near(r.position),V.update(r.position,or),en.startle(r.position.x,r.position.z);let a=Math.min(36,Math.max(-48,r.position.z));cn.set(sn(a)+Math.max(-.5,L.edge(a)),.12,a),z.stale&&(U.near(r.position),dn(!0),z.stale=!O.whole(()=>z.rebuild(de)),dn(!1),U.near(r.position,i))},spark(e){le.uSpark.value=z.spark=e},dispose:()=>i(A)}}var lg=({app:e,root:t,walker:n,region:r})=>{let{cab:i}=r;return{tap(a,o){if(n.locked)return!0;let s=at(a,o,n.camera);if(!i.hit(s))return!1;let c=ot(s,r.ground);if(c&&c.distanceTo(s.origin)<i.group.position.distanceTo(s.origin)-3)return!1;i.hail(),st(e.sound);let l=t.querySelector(`.roam-home`);return l?.classList.remove(`call`),l?.offsetWidth,l?.classList.add(`call`),e.toast(l?`要回去的時候，按左上角的「${l.getAttribute(`aria-label`)}」。`:`司機在這裡等我們。`,3200),!0}}};export{lg as extra,sg as open,cg as raising};