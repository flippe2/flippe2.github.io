import{P as b,o as O,J as P,D as p,b as u,r as S,e as d}from"./three.core-DkPaGrwO.js";function R(v,l){const y=new b(2,2).rotateX(-Math.PI/2),M=new O({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-4,polygonOffsetFactor:-1,vertexShader:`varying vec2 coord; varying float opacity;
      void main(){
        coord=uv*2.-1.;
        opacity=instanceColor.r;
        gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 coord; varying float opacity;
      void main(){
        float k=max(0.,1.-dot(coord,coord));
        gl_FragColor=vec4(.028,.023,.032,opacity*k*k);
      }`}),t=new P(y,M,192);t.instanceMatrix.setUsage(p),t.setColorAt(0,new u(0)),t.instanceColor.setUsage(p),t.count=0,t.visible=!1,t.name="Ombres au sol",t.frustumCulled=!1,v.add(t);const f=new S,h=new u,c=l.walkAt??l.surfaceAt;let a=0;function C(e,s,g,o,n,m){if(a>=192||m<.009)return;const r=Math.cos(g),i=Math.sin(g),x=c(e,s),k=d.clamp((c(e+o*r,s-o*i)-c(e-o*r,s+o*i))*.5,-o*.19,o*.19),A=d.clamp((c(e+n*i,s+n*r)-c(e-n*i,s-n*r))*.5,-n*.19,n*.19);f.set(r*o,0,i*n,e,k,1,A,x+.019,-i*o,0,r*n,s,0,0,0,1),t.setMatrixAt(a,f),t.setColorAt(a++,h.setRGB(m,0,0))}function U(){if(t.count=a,t.visible=a>0,a)for(const e of[t.instanceMatrix,t.instanceColor])e.clearUpdateRanges(),e.addUpdateRange(0,a*e.itemSize),e.needsUpdate=!0;a=0}return{mark:C,finish:U}}export{R as g};
