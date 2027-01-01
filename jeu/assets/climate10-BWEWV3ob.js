import{V as b,e as s}from"./three.core-DkPaGrwO.js";const t={value:new b},m={value:0},h={value:1.07};function M(e){e.uniforms.biome10=t,e.fragmentShader=`uniform vec3 biome10;
`+e.fragmentShader}const g=`
 vec3 seasonalTurf(vec3 albedo,float lay){
   vec3 base=albedo*mix(vec3(.89,1.065,.9),vec3(1.),1.-biome10.x);
   base*=mix(vec3(1.),vec3(1.33,.77,.55),biome10.y);
   return mix(base,vec3(.68,.739,.798)*(.83+.21*min(1.,albedo.g*2.)),biome10.z*lay);
 }`;function w(e,r,i){const a={printemps:[1,0,0],ete:[0,0,0],automne:[0,1,0],hiver:[0,0,1]},n=new b().fromArray(a[i.season]??a.ete);t.value.copy(n),m.value=r.value;let l=1;return(u,o)=>{n.fromArray(a[i.season]??a.ete),t.value.lerp(n,1-Math.exp(-o*2.35));const f=r.value-m.value;m.value+=s.clamp(f,-o*.056,o*.32);const c=u.position.x-965,v=u.position.z+338.6,p=.51*c-.86*v,x=s.smoothstep(p,-1,7)*(1-s.smoothstep(p,36,44))*(1-s.smoothstep(Math.abs(.86*c+.51*v),6,8));l+=(1+.39*x-.048*t.value.z-l)*(1-Math.exp(-o*2.15)),e.toneMappingExposure=h.value*l}}export{t as b,M as c,h as e,w as s,g as t,m as w};
