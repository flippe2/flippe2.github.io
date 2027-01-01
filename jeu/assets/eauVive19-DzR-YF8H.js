import{M as l,a as o,P as i}from"./three.core-DkPaGrwO.js";const r={value:0};function m(a){r.value=(r.value+a)%(200*Math.PI)}const c=`
vec4 clapotis(vec2 q,float t){
  float a=sin(q.x*15.+t*1.7+1.6*sin(q.y*7.-t*.8));
  float b=sin(q.y*18.-t*1.4+1.5*sin(q.x*9.+t*.9));
  float c=sin((q.x-q.y)*11.+t*1.1);
  vec2 w=fwidth(q);
  float near=1.-smoothstep(.04,.17,w.x+w.y);
  float swell=.5+.25*(sin(q.x*5.2-t*1.9+1.3*sin(q.y*3.1+t*.7))+sin(q.y*5.9+t*1.6+1.2*sin(q.x*2.7-t*.6)));
  float far=1.-smoothstep(.3,.8,w.x+w.y);
  return vec4(near*(a+.4*c),near*(b-.4*c),near*a*b+far*(1.-.45*near)*(2.6*swell-1.3),
    near*pow(1.-.5*abs(a+b),9.)*(.62+.38*c)*(.35+.65*swell)+far*(1.-.7*near)*.5*swell*swell);
}
`;function f(a){return a.onBeforeCompile=e=>{e.uniforms.uClapotis=r,e.vertexShader=`varying vec2 vClapotis;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vClapotis=(modelMatrix*vec4(transformed,1.)).xz;`),e.fragmentShader=`uniform float uClapotis; varying vec2 vClapotis;
`+c+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 eau=clapotis(vClapotis,uClapotis);
      diffuseColor.rgb=diffuseColor.rgb*(1.+.1*eau.z)+.24*eau.w*vec3(.62,.86,.92);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      normal=normalize(normal+.075*(viewMatrix*vec4(eau.x,0.,eau.y,0.)).xyz);`)},a}const n=new Map;function v(a,e,s=155){n.has(e)||n.set(e,f(new l({color:e,roughness:.2,metalness:.08})));const t=new o(a,n.get(e));return t.name="Eau",t.receiveShadow=!0,t.userData.detailRange=s,t}const p=(a,e)=>new i(a,e).rotateX(-Math.PI/2);export{c as C,p as f,f as r,v as s,m as t};
