import{h as d,e as x}from"./three.core-DkPaGrwO.js";const Z={value:0},M={value:new d},c={trim:[67,78],roof:[127,141],trees:[91,102],branches:[80,91],grass:[21,46],road:[87,99],ground:[64,104]},v=new Map([c.trim,c.roof,c.trees,c.branches].map(e=>[e,new d(...e)])),f={value:1},y={value:1};function X(e){return v.get(e)?.y??e[1]}function w(e,n,t){const a=e==="eco"?.64:e==="fluide"?.82:e==="auto"?n:1,l=f.value,s=x.clamp(a-l,-t*.32,t*.32);if(s!==0){f.value=l+s;for(const[i,r]of v)r.set(...i).multiplyScalar(f.value)}}function I(e,n,{far:t=!1,centre:a=!1,ready:l=null}={}){const s=!t&&!a&&!e.transparent&&!e.alphaTest&&!e.alphaMap&&!e.isMeshDepthMaterial;s&&(e.alphaToCoverage=!0);const i=e.onBeforeCompile,r=e.customProgramCacheKey();return e.customProgramCacheKey=()=>r+"-coverage18-"+[t,a,s].join("/"),e.onBeforeCompile=function(o,u){i.call(this,o,u),o.uniforms.uViewXZ=M,o.uniforms.uLoaded=l??{value:1},s&&(o.uniforms.uSoft=y),o.uniforms.uInterval={value:v.get(n)??new d(...n)},o.vertexShader=`varying vec2 vDetailXZ;
`+(a?`uniform vec2 uViewXZ,uInterval;uniform float uLoaded;
`:"")+o.vertexShader.replace("#include <project_vertex>",`
      vec4 detailPos=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        detailPos=${a?"instanceMatrix[3]":"instanceMatrix*detailPos"};
      #endif
      vDetailXZ=(modelMatrix*detailPos).xz;
      #include <project_vertex>
      ${a?`// Un arbre entier est du même côté du fondu : écarter ses triangles avant leurs pixels.
      float seen18=(1.-smoothstep(uInterval.x,uInterval.y,distance(vDetailXZ,uViewXZ)))*uLoaded;
      if(${t?"seen18>=1.":"seen18<=0."})gl_Position=vec4(0.,0.,2.,1.);`:""}`),o.fragmentShader=`
      varying vec2 vDetailXZ;
      uniform vec2 uViewXZ,uInterval;
      uniform float uLoaded${s?",uSoft":""};
      `+o.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      float detailAlpha=(1.-smoothstep(uInterval.x,uInterval.y,distance(vDetailXZ,uViewXZ)))*uLoaded;
      ${s?`if(detailAlpha<.01)discard;
      diffuseColor.a*=mix(1.,detailAlpha,uSoft);`:""}
      float threshold=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
      if(${t?"threshold<detailAlpha":s?"uSoft<.5&&threshold>=detailAlpha":"threshold>=detailAlpha"}) discard;`)},e}function _(){let e,n,t,a=0,l=0;return(s,i,r)=>{const o=(r-t)*.001,u=s-e,p=i-n;if(!(o>0)||o>.5||Math.hypot(u,p)>10)a=l=0;else{const m=1-Math.exp(-o*5);a+=(u/o-a)*m,l+=(p/o-l)*m}t=r,e=s,n=i;const h=Math.min(3.5,30/Math.max(.01,Math.hypot(a,l)));return{x:s+h*a,z:i+h*l}}}function g(e,n,t){return Math.hypot(Math.max(0,e.x0-n,n-e.x1),Math.max(0,e.z0-t,t-e.z1))}function b(e,n,t,a,l=g(e,n,t)){return a&&l>70?Math.min(l,g(e,a.x,a.z)+5):l}function C(e,n,t=.65){return Math.min(1,e+Math.max(0,Math.min(.05,n))/t)}export{g as a,Z as b,I as c,X as d,C as e,f,b as l,M as o,_ as p,c as r,y as s,w as t};
