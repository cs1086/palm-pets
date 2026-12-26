import{Pi as e,Vn as t,ti as n}from"./index-DPr9mxmn.js";function r(r){let i=r.keep(new e(1,r.low?24:44,r.low?14:26)),a=i.getAttribute(`position`);for(let e=0;e<a.count;e++){let[t,n,r]=[a.getX(e),a.getY(e),a.getZ(e)],i=1.45*(.62+.38*n-.16*n*n)*(1+.035*Math.cos(Math.atan2(r,t)*10));a.setXYZ(e,t*.0033*i,n*.0062,r*.0019*i)}i.rotateX(Math.PI/2),i.computeVertexNormals();let o=r.keep(new n({roughness:.5,envMapIntensity:.8}));return o.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vHusk; varying vec2 vOwn;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vHusk = position;
        // 每顆的運氣跟著編號走，不能跟著位置走：飛的時候花紋會一直變
        vOwn = vec2(fract(float(gl_InstanceID)*.618), length(instanceMatrix[0].xyz));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vHusk; varying vec2 vOwn; ${t}`).replace(`#include <color_fragment>`,`#include <color_fragment>
        // 繞著長軸的方向，與從尖端（-1）到圓端（1）的位置
        vec2 around = normalize(vec2(vHusk.x/.0033, vHusk.y/.0019) + 1e-6);
        float along = vHusk.z/.0062, turn = atan(around.y, around.x);
        vec3 fine = vec3(around*10. + vOwn.x*9., along*2.4);
        // 太遠看不清楚的纖維要抹平，不然會閃
        float blur = length(fwidth(fine.xy));
        float fibre = mix(grit(fine), .5, smoothstep(.4, 1.2, blur));
        float thread = mix(grit(fine*vec3(3.3, 3.3, 2.) + 7.), .5, smoothstep(.12, .36, blur));
        float wave = sin(turn*8. + sin(along*3. + turn)*.5)*.5 + .5;
        float stripe = smoothstep(.68, .95, wave + (fibre - .5)*.55 + (thread - .5)*.3);
        float ends = smoothstep(.86, .96, along)*.65 + (1. - smoothstep(-.95, -.82, along))*.4;
        diffuseColor.rgb = mix(mix(vec3(.023, .018, .015), vec3(.29, .25, .2), stripe*.85), vec3(.39, .32, .216), ends)*(.66 + .68*thread)*(.84 + .3*vOwn.x);
        float huskHeight = ((fibre - .5)*.07 + (thread - .5)*.035 + stripe*.02)*.001*vOwn.y;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = .42 + .24*thread;`).replace(`#include <normal_fragment_maps>`,`normal = gritBump(normal, huskHeight, 1.);`)},{shape:i,shell:o}}export{r as t};